const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
const OUTPUT_LIMIT = 100000;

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
let pyRun = null;
let pyCheck = null;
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

// "batched" satır sonlarını attığı için çıktı bayt bayt okunup olduğu gibi aktarılır.
function streamWriter() {
  const decoder = new TextDecoder("utf-8");
  return {
    write: (buffer) => {
      pushOutput(decoder.decode(buffer, { stream: true }));
      return buffer.length;
    }
  };
}

function guardedImportSource() {
  const blockedJson = JSON.stringify(BLOCKED_ROOTS);
  return `
import ast as _ast
import builtins as _builtins
import io as _io
import json as _json
import linecache as _linecache
import sys as _sys
import traceback as _traceback

_LANG = "tr"

def _blocked_text(name):
    if _LANG == "en":
        return "'" + name + "' is disabled in ArenaPy for security"
    return "'" + name + "' ArenaPy'de güvenlik nedeniyle kapalı"

_BLOCKED = set(${blockedJson})

_real_import = _builtins.__import__

def _guarded_import(name, globals=None, locals=None, fromlist=(), level=0):
    if level == 0 and name.split(".")[0] in _BLOCKED:
        raise ImportError(_blocked_text(name))
    return _real_import(name, globals, locals, fromlist, level)

def _no_input(*args, **kwargs):
    raise OSError("input() is disabled in ArenaPy" if _LANG == "en" else "input() ArenaPy'de kapalı")

_user_builtins = dict(vars(_builtins))
_user_builtins["__import__"] = _guarded_import
_user_builtins["input"] = _no_input

_FILE = "kod.py"

def _fresh_globals():
    return {"__name__": "__main__", "__builtins__": dict(_user_builtins)}

def _execute(code, scope):
    _linecache.cache[_FILE] = (len(code), None, code.splitlines(True), _FILE)
    tree = _ast.parse(code, _FILE)
    last = None
    if tree.body and isinstance(tree.body[-1], _ast.Expr):
        last = _ast.Expression(tree.body.pop().value)
    exec(compile(tree, _FILE, "exec"), scope)
    if last is not None:
        return eval(compile(last, _FILE, "eval"), scope)
    return None

def _error_text(error):
    tb = error.__traceback__
    while tb is not None and tb.tb_frame.f_code.co_filename != _FILE:
        tb = tb.tb_next
    lines = _traceback.format_exception(type(error), error, tb)
    return "".join(lines).rstrip()

def _run_user(code, lang):
    global _LANG
    _LANG = lang
    try:
        value = _execute(code, _fresh_globals())
        return _json.dumps({"ok": True, "result": None if value is None else str(value)[:4000]})
    except SystemExit:
        return _json.dumps({"ok": True, "result": None})
    except BaseException as error:
        return _json.dumps({"ok": False, "message": _error_text(error)})
    finally:
        _sys.stdout.flush()
        _sys.stderr.flush()

def _check_user(code, tests_json, lang):
    """Kodu her test için temiz bir alanda çalıştırır ve beklenen değerle karşılaştırır."""
    global _LANG
    _LANG = lang
    for index, test in enumerate(_json.loads(tests_json)):
        scope = _fresh_globals()
        for name, literal in test.get("set", {}).items():
            scope[name] = _ast.literal_eval(literal)
        real_out = _sys.stdout
        _sys.stdout = _io.StringIO()
        try:
            _execute(code, scope)
            got = eval(compile(test["expr"], "<test>", "eval"), scope)
            want = _ast.literal_eval(test["want"])
            if type(got) is not type(want) or got != want:
                return _json.dumps({"ok": False, "index": index, "got": repr(got)[:200]})
        except BaseException as error:
            return _json.dumps({"ok": False, "index": index, "error": _traceback.format_exception_only(type(error), error)[-1].strip()[:300]})
        finally:
            _sys.stdout = real_out
    return _json.dumps({"ok": True})

class _BlockFinder:
    def find_spec(self, fullname, path=None, target=None):
        if fullname.split(".")[0] in _BLOCKED:
            raise ImportError(_blocked_text(fullname))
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
            raise RuntimeError(_blocked_text(name))
    elif event in _BLOCKED_EVENTS:
        raise RuntimeError(_blocked_text(event))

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
      py.setStdout(streamWriter());
      py.setStderr(streamWriter());
      py.runPython(guardedImportSource());
      pyRun = py.globals.get("_run_user");
      pyCheck = py.globals.get("_check_user");
      lockdownGlobals();
      post({ type: "ready" });
      return py;
    })().catch((error) => {
      readyPromise = null;
      pyRun = null;
      pyCheck = null;
      throw error;
    });
  }
  return readyPromise;
}

self.onmessage = (event) => {
  const data = event.data || {};
  if (data.type !== "run" && data.type !== "check") {
    return;
  }
  const lang = data.lang === "en" ? "en" : "tr";

  ensureReady()
    .then(() => {
      post({ type: "started" });
      halted = false;
      outputLength = 0;

      if (data.type === "check") {
        post({ type: "checked", ...JSON.parse(pyCheck(data.code, JSON.stringify(data.tests), lang)) });
        return;
      }

      const outcome = JSON.parse(pyRun(data.code, lang));
      if (outcome.ok) {
        post({ type: "done", result: outcome.result });
      } else {
        post({ type: "error", message: outcome.message });
      }
    })
    .catch((error) => {
      const message = error && error.message ? error.message : String(error);
      post({ type: "failed", message });
    });
};
