const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
const OUTPUT_LIMIT = 100000;
const MEMORY_LIMIT = 256 * 1024 * 1024;

const BLOCKED_ROOTS = [
  "js",
  "pyodide",
  "pyodide_js",
  "_pyodide",
  "micropip",
  "ctypes",
  "importlib",
  "_frozen_importlib",
  "_frozen_importlib_external",
  "imp",
  "urllib",
  "http",
  "socket",
  "ssl",
  "ftplib",
  "smtplib",
  "poplib",
  "imaplib",
  "telnetlib",
  "xmlrpc",
  "webbrowser",
  "requests",
  "aiohttp"
];

importScripts(PYODIDE_URL);

let readyPromise = null;
let namespace = null;
let outputLength = 0;
let halted = false;

function post(message) {
  self.postMessage(message);
}

function pushOutput(text) {
  if (halted) {
    return;
  }
  outputLength += text.length;
  if (outputLength > OUTPUT_LIMIT) {
    halted = true;
    post({ type: "limit" });
    self.close();
    return;
  }
  post({ type: "output", text });
}

function guardedImportSource() {
  const blockedJson = JSON.stringify(BLOCKED_ROOTS);
  return `
import builtins as _builtins
import sys as _sys

_BLOCKED = set(${blockedJson})

_real_import = _builtins.__import__

def _guarded_import(name, globals=None, locals=None, fromlist=(), level=0):
    if level == 0 and name.split(".")[0] in _BLOCKED:
        raise ImportError("'" + name + "' ArenaPy kod modunda guvenlik nedeniyle devre disi")
    return _real_import(name, globals, locals, fromlist, level)

def _no_input(*args, **kwargs):
    raise OSError("input() ArenaPy kod modunda devre disi")

_user_builtins = dict(vars(_builtins))
_user_builtins["__import__"] = _guarded_import
_user_builtins["input"] = _no_input

_user_globals = {"__name__": "__main__", "__builtins__": _user_builtins}

class _BlockFinder:
    def find_spec(self, fullname, path=None, target=None):
        if fullname.split(".")[0] in _BLOCKED:
            raise ImportError("'" + fullname + "' ArenaPy kod modunda guvenlik nedeniyle devre disi")
        return None

_sys.meta_path.insert(0, _BlockFinder())

for _name in list(_sys.modules.keys()):
    if _name.split(".")[0] in _BLOCKED:
        _sys.modules[_name] = None

_BLOCKED_EVENTS = (
    "os.system", "os.exec", "os.spawn", "os.posix_spawn",
    "os.fork", "os.forkpty", "subprocess.Popen"
)

def _audit(event, args):
    if event == "import":
        name = args[0] if args else ""
        if isinstance(name, str) and name.split(".")[0] in _BLOCKED:
            raise RuntimeError("'" + name + "' ArenaPy kod modunda guvenlik nedeniyle devre disi")
    elif event in _BLOCKED_EVENTS:
        raise RuntimeError(event + " ArenaPy kod modunda guvenlik nedeniyle devre disi")

_sys.addaudithook(_audit)
`;
}

function lockdownGlobals() {
  const names = [
    "fetch",
    "XMLHttpRequest",
    "WebSocket",
    "EventSource",
    "importScripts",
    "indexedDB",
    "caches",
    "BroadcastChannel",
    "SharedWorker",
    "Worker",
    "WebTransport"
  ];
  names.forEach((name) => {
    try {
      Object.defineProperty(self, name, {
        value: undefined,
        writable: false,
        configurable: false
      });
    } catch (e) {
      try {
        self[name] = undefined;
      } catch (e2) {
        // ignore
      }
    }
  });

  try {
    Object.defineProperty(self.navigator, "sendBeacon", {
      value: undefined,
      writable: false,
      configurable: false
    });
  } catch (e) {
    // ignore
  }
}

function ensureReady() {
  if (!readyPromise) {
    readyPromise = (async () => {
      const py = await globalThis.loadPyodide();
      try {
        py.setMemoryLimit(MEMORY_LIMIT);
      } catch (e) {
        // memory limit is best-effort
      }
      py.setStdout({ batched: pushOutput });
      py.setStderr({ batched: pushOutput });
      py.runPython(guardedImportSource());
      namespace = py.globals.get("_user_globals");
      lockdownGlobals();
      post({ type: "ready" });
      return py;
    })().catch((error) => {
      readyPromise = null;
      namespace = null;
      throw error;
    });
  }
  return readyPromise;
}

self.onmessage = (event) => {
  const data = event.data || {};
  if (data.type !== "run") {
    return;
  }

  ensureReady()
    .then((py) => {
      post({ type: "started" });
      halted = false;
      outputLength = 0;

      let result = null;
      try {
        const value = py.runPython(data.code, { globals: namespace });
        if (value !== undefined && value !== null) {
          result = String(value);
          if (result.length > 4000) {
            result = result.slice(0, 4000) + "...";
          }
        }
      } catch (error) {
        const message = error && error.message ? error.message : String(error);
        post({ type: "error", message });
        return;
      }

      post({ type: "done", result });
    })
    .catch((error) => {
      const message = error && error.message ? error.message : String(error);
      post({ type: "error", message });
    });
};
