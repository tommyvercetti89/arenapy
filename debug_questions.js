const DEBUG_QUESTIONS = {
  beginner: [
    {
      code: `x = 5
if x > 3
    print("A")`,
      options: [{ tr: "if satırının sonunda iki nokta üst üste (:) eksik", en: "The if line is missing a colon (:) at the end" }, { tr: "x değeri yanlış atanmış", en: "x is assigned the wrong value" }, { tr: "print girintisi fazla", en: "The print line is indented too much" }, { tr: "> yerine < kullanılmalıydı", en: "It should use < instead of >" }],
      answer: 0,
      bugError: "SyntaxError",
      explanation: {
        tr: `Python'da if, for, while gibi blok başlatan satırlar iki nokta üst üste ile bitmelidir. Doğrusu: if x > 3:`,
        en: `Lines that start a block (if, for, while...) must end with a colon in Python. Correct form: if x > 3:`
      }
    },
    {
      code: `for i in range(3):
print(i)`,
      options: [{ tr: "print satırı girintilenmemiş", en: "The print line is not indented" }, { tr: "range(3) yanlış aralık verir", en: "range(3) gives the wrong range" }, { tr: "for yerine while kullanılmalı", en: "It should use while instead of for" }, { tr: "i değişkeni tanımlanmamış", en: "The variable i is not defined" }],
      answer: 0,
      bugError: "IndentationError",
      explanation: {
        tr: `Döngü gövdesi girintili olmalıdır. print satırına 4 boşluk eklenmeli: for bloğunun içinde olmalı.`,
        en: `The loop body must be indented. The print line needs 4 spaces so it is inside the for block.`
      }
    },
    {
      code: `name = "Ada"
print(nmae)`,
      options: [{ tr: "nmae yazım hatası; name olmalı", en: "Typo: nmae should be name" }, { tr: "print içinde tırnak eksik", en: "print is missing quotes" }, { tr: "Değişken adı sayı ile başlamalı", en: "The variable name must start with a number" }, { tr: "name değeri string olamaz", en: "name cannot be a string" }],
      answer: 0,
      bugError: "NameError",
      explanation: {
        tr: `Değişken adı yanlış yazılmış: tanımlanan name, kullanılan nmae. NameError tam olarak bunu söyler.`,
        en: `The variable is misspelled: defined as name but used as nmae. NameError means exactly this.`
      }
    },
    {
      code: `print("Merhaba"`,
      options: [{ tr: "Parantez kapatılmamış", en: "The parenthesis is never closed" }, { tr: "Tırnak eksik", en: "A quote is missing" }, { tr: "print yerine echo olmalı", en: "It should use echo instead of print" }, { tr: "String çok uzun", en: "The string is too long" }],
      answer: 0,
      bugError: "SyntaxError",
      explanation: {
        tr: `print( çağrısının kapanış parantezi yok. Doğrusu: print("Merhaba")`,
        en: `The print( call has no closing parenthesis. Correct form: print("Merhaba")`
      }
    },
    {
      code: `x = 5
if x = 5:
    print("ok")`,
      options: [{ tr: "Karşılaştırma için == kullanılmalı, = atama yapar", en: "Use == for comparison; = assigns" }, { tr: "5 tırnak içinde olmalı", en: "5 must be in quotes" }, { tr: "if bloğu girintilenmemiş", en: "The if block is not indented" }, { tr: "x değişkeni yeniden tanımlanmalı", en: "x must be redefined" }],
      answer: 0,
      bugError: "SyntaxError",
      explanation: {
        tr: `Koşulda atama operatörü (=) değil karşılaştırma operatörü (==) kullanılır. Doğrusu: if x == 5:`,
        en: `A condition needs the comparison operator (==), not assignment (=). Correct form: if x == 5:`
      }
    },
    {
      code: `age = 10
print("Yaş: " + age)`,
      options: [{ tr: "age, str(age) ile string'e çevrilmeli", en: "age must be converted with str(age)" }, { tr: "print içinde virgül kullanılmalı", en: "print should use a comma" }, { tr: "age float olmalı", en: "age should be a float" }, { tr: "Tırnaklar çift olmalı", en: "Quotes must be double" }],
      answer: 0,
      bugError: "TypeError",
      explanation: {
        tr: `String ile int + operatörüyle birleştirilemez. Doğrusu: print("Yaş: " + str(age)) ya da print("Yaş:", age)`,
        en: `A string cannot be added to an int. Correct form: print("Age: " + str(age)) or print("Age:", age)`
      }
    },
    {
      code: `x = [1, 2, 3]
print(x[3])`,
      options: [{ tr: "x[3] yok; son eleman x[2] ya da x[-1]", en: "x[3] does not exist; the last element is x[2] or x[-1]" }, { tr: "Liste önce sort edilmeli", en: "The list must be sorted first" }, { tr: "print yerine len kullanılmalı", en: "It should use len instead of print" }, { tr: "Liste boş tanımlanmış", en: "The list is defined empty" }],
      answer: 0,
      bugError: "IndexError",
      explanation: {
        tr: `İndeksler 0'dan başlar; 3 elemanlı listenin indeksleri 0, 1, 2'dir. x[3] IndexError verir.`,
        en: `Indexes start at 0; a 3-element list has indexes 0, 1, 2. x[3] raises IndexError.`
      }
    },
    {
      code: `total = 0
for i in range(1, 5):
    total += i
print(total)`,
      options: [{ tr: "range(1, 5) 5'i içermez; range(1, 6) olmalı", en: "range(1, 5) excludes 5; it should be range(1, 6)" }, { tr: "total önce 1 yapılmalı", en: "total should start at 1" }, { tr: "+= yerine = kullanılmalı", en: "It should use = instead of +=" }, { tr: "i yerine total yazılmalı", en: "It should print total instead of i" }],
      answer: 0,
      bugOutput: "10",
      explanation: {
        tr: `range bitiş değerini dahil etmez: 1+2+3+4 = 10. 1'den 5'e kadar toplamak için range(1, 6) gerekir.`,
        en: `range excludes the stop value: 1+2+3+4 = 10. Use range(1, 6) to sum 1 through 5.`
      }
    },
    {
      code: `print(int("3.5"))`,
      options: [{ tr: "int() ondalıklı string çeviremez; float kullanılmalı", en: "int() cannot parse a decimal string; use float" }, { tr: "Tırnaklar kaldırılmalı", en: "The quotes should be removed" }, { tr: "3.5 tam sayı değil", en: "3.5 is not an integer" }, { tr: "int yerine round kullanılmalı", en: "Use round instead of int" }],
      answer: 0,
      bugError: "ValueError",
      explanation: {
        tr: `int("3.5") ValueError verir çünkü string ondalık içeriyor. Doğrusu: int(float("3.5")) ya da float("3.5").`,
        en: `int("3.5") raises ValueError because the string contains a decimal. Use int(float("3.5")) or float("3.5").`
      }
    },
    {
      code: `print("Merhaba)`,
      options: [{ tr: "String kapatılmamış; kapanış tırnağı eksik", en: "The string is not closed; a closing quote is missing" }, { tr: "print küçük harfle yazılmalı", en: "print should be lowercase" }, { tr: "Fazladan parantez var", en: "There is an extra parenthesis" }, { tr: "String içinde boşluk olmamalı", en: "The string must not contain spaces" }],
      answer: 0,
      bugError: "SyntaxError",
      explanation: {
        tr: `Açılan tırnak kapatılmadığı için sözdizimi hatası oluşur. Doğrusu: print("Merhaba")`,
        en: `The opened quote is never closed, causing a syntax error. Correct form: print("Merhaba")`
      }
    }
  ],

  intermediate: [
    {
      code: `def add(item, items=[]):
    items.append(item)
    return items
print(add(1))
print(add(2))`,
      options: [{ tr: "Varsayılan liste çağrılar arasında paylaşılıyor; items=None kullanılmalı", en: "The default list is shared between calls; use items=None" }, { tr: "append yerine add kullanılmalı", en: "append should be add" }, { tr: "return ifadesi yanlış yerde", en: "The return statement is in the wrong place" }, { tr: "Fonksiyon iki parametre alamaz", en: "A function cannot take two parameters" }],
      answer: 0,
      bugOutput: "[1]\n[1, 2]",
      explanation: {
        tr: `Varsayılan liste fonksiyon tanımlanırken bir kez oluşturulur ve paylaşılır; ikinci çağrı [1, 2] döndürür. Doğrusu: def add(item, items=None): ile içeride items = [] if items is None else items.`,
        en: `The default list is created once and shared; the second call returns [1, 2]. Correct form: def add(item, items=None): and inside items = [] if items is None else items.`
      }
    },
    {
      code: `average = 7 // 2
print("Ortalama:", average)`,
      options: [{ tr: "// tam sayı bölme yapar; ondalık sonuç için / gerekli", en: "// is floor division; use / for a decimal result" }, { tr: "7 ve 2 yer değiştirmeli", en: "7 and 2 are swapped" }, { tr: "print içinde virgül olmamalı", en: "print should not use a comma" }, { tr: "average string olmalı", en: "average should be a string" }],
      answer: 0,
      bugOutput: "Ortalama: 3",
      explanation: {
        tr: `// operatörü sonucu alta yuvarlar (3). 3.5 için tek / kullanılmalıdır.`,
        en: `The // operator rounds down (3). Use a single / for 3.5.`
      }
    },
    {
      code: `s = "abc"
s[0] = "A"
print(s)`,
      options: [{ tr: "String'ler değiştirilemez; yeni string oluşturulmalı", en: "Strings are immutable; build a new string instead" }, { tr: "İndeks 1'den başlar", en: "Indexes start at 1" }, { tr: "s listeye çevrilmeli", en: "s should be converted to a list" }, { tr: "Tırnaklar tek olmalı", en: "Quotes should be single" }],
      answer: 0,
      bugError: "TypeError",
      explanation: {
        tr: `String'de indekse atama yapılamaz. Doğrusu: s = "A" + s[1:] şeklinde yeni string üretmek.`,
        en: `You cannot assign to a string index. Correct form: build a new string, e.g. s = "A" + s[1:].`
      }
    },
    {
      code: `a = [1, 2, 3]
b = a
b.append(4)
print(a)`,
      options: [{ tr: "b = a kopya oluşturmaz; b = a[:] kullanılmalı", en: "b = a does not copy; use b = a[:]" }, { tr: "append yerine push gerekli", en: "append should be push" }, { tr: "Liste önce boşaltılmalı", en: "The list should be emptied first" }, { tr: "print(b) yazılmalıydı", en: "It should print b" }],
      answer: 0,
      bugOutput: "[1, 2, 3, 4]",
      explanation: {
        tr: `b = a aynı listeyi gösterir; b'ye eklenen a'da görünür. Kopya için b = a[:] ya da a.copy().`,
        en: `b = a points to the same list; appending via b is visible in a. Copy with b = a[:] or a.copy().`
      }
    },
    {
      code: `def square(x):
    x * x
print(square(4))`,
      options: [{ tr: "return eksik; fonksiyon None döndürür", en: "The return statement is missing; the function returns None" }, { tr: "x * x yerine x ** 2 olmalı", en: "x * x should be x ** 2" }, { tr: "print fonksiyon içine alınmalı", en: "print should be inside the function" }, { tr: "square(4) yanlış argüman", en: "square(4) passes the wrong argument" }],
      answer: 0,
      bugOutput: "None",
      explanation: {
        tr: `Değer hesaplanıyor ama döndürülmüyor; return olmadığı için None yazılır. Doğrusu: return x * x.`,
        en: `The value is computed but not returned; without return it prints None. Correct form: return x * x.`
      }
    },
    {
      code: `d = {"a": 1}
print(d["b"])`,
      options: [{ tr: "Anahtar yok; d.get(\"b\") ya da önce kontrol gerekli", en: "The key is missing; use d.get(\"b\") or check first" }, { tr: "Sözlüklerde indeks kullanılamaz", en: "Dictionaries cannot use indexes" }, { tr: "Değerler string olmalı", en: "Values must be strings" }, { tr: "d listeye çevrilmeli", en: "d should be converted to a list" }],
      answer: 0,
      bugError: "KeyError",
      explanation: {
        tr: `"b" anahtarı sözlükte yok; köşeli parantez erişimi KeyError verir. get() varsayılan değerle güvenli okur.`,
        en: `The key "b" does not exist; bracket access raises KeyError. get() reads safely with a default.`
      }
    },
    {
      code: `count = 0
def increment():
    count += 1
increment()
print(count)`,
      options: [{ tr: "Fonksiyon içinde global count bildirilmeli", en: "The function must declare global count" }, { tr: "count başlangıçta 1 olmalı", en: "count should start at 1" }, { tr: "increment çağrısı yanlış yerde", en: "The increment call is in the wrong place" }, { tr: "print fonksiyonu döndürmeli", en: "The function should return print" }],
      answer: 0,
      bugError: "UnboundLocalError",
      explanation: {
        tr: `count += 1 atama sayıldığı için count yerel kabul edilir ve atamadan önce okunamaz. Çözüm: global count ya da fonksiyonun değeri döndürmesi.`,
        en: `count += 1 counts as assignment, so count is treated as local and read before assignment. Fix: global count, or return the value from the function.`
      }
    },
    {
      code: `nums = [10, 20, 30, 40]
first_two = nums[0:3]
print(first_two)`,
      options: [{ tr: "Dilimlemede bitiş hariçtir; nums[0:2] olmalı", en: "Slicing excludes the stop; use nums[0:2]" }, { tr: "nums[0:3] üç eleman almaz", en: "nums[0:3] does not take three elements" }, { tr: "İlk iki eleman nums[1:2]", en: "The first two are nums[1:2]" }, { tr: "Liste önce sıralanmalı", en: "The list must be sorted first" }],
      answer: 0,
      bugOutput: "[10, 20, 30]",
      explanation: {
        tr: `Dilimleme bitiş indeksini dahil etmez; [0:3] 0, 1 ve 2'yi alır. İlk iki eleman için nums[0:2] veya nums[:2].`,
        en: `Slicing excludes the stop index; [0:3] takes 0, 1 and 2. Use nums[0:2] or nums[:2] for the first two.`
      }
    },
    {
      code: `flag = "False"
if flag:
    print("Çalıştı")`,
      options: [{ tr: "\"False\" string'i truthy'dir; bool değeri kullanılmalı", en: "\"False\" is a truthy string; use a boolean value" }, { tr: "if yerine while kullanılmalı", en: "Use while instead of if" }, { tr: "print girintisi eksik", en: "The print indentation is missing" }, { tr: "flag None olmalı", en: "flag should be None" }],
      answer: 0,
      bugOutput: "Çalıştı",
      explanation: {
        tr: `Boş olmayan her string doğrudur kabul edilir; "False" yazısı özel değildir. Doğrusu: flag = False.`,
        en: `Any non-empty string is truthy; the word "False" is not special. Correct form: flag = False.`
      }
    },
    {
      code: `point = (3, 4)
point[0] = 5
print(point)`,
      options: [{ tr: "Tuple değiştirilemez; liste kullanılmalı", en: "Tuples are immutable; use a list" }, { tr: "İndeks 1'den başlar", en: "Indexes start at 1" }, { tr: "Parantez yerine köşeli parantez gerekli", en: "Square brackets are required" }, { tr: "point yeniden tanımlanmalı", en: "point must be redefined" }],
      answer: 0,
      bugError: "TypeError",
      explanation: {
        tr: `Tuple'lar immutable'dır; eleman atanamaz. Değiştirilebilir yapı için point = [3, 4].`,
        en: `Tuples are immutable; elements cannot be assigned. Use point = [3, 4] if mutability is needed.`
      }
    }
  ],

  advanced: [
    {
      code: `funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])`,
      options: [{ tr: "Lambda i'yi çağrı anında okur; lambda i=i: i olmalı", en: "Lambdas read i at call time; use lambda i=i: i" }, { tr: "range(3) yanlış aralık", en: "range(3) is the wrong range" }, { tr: "Liste yerine tuple gerekli", en: "A tuple is needed instead of a list" }, { tr: "f() yerine f yazılmalı", en: "It should be f instead of f()" }],
      answer: 0,
      bugOutput: "[2, 2, 2]",
      explanation: {
        tr: `Tüm lambda'lar aynı i değişkenini paylaşır; döngü bitince i = 2 olur. Varsayılan parametre ile bağlamak gerekir: lambda i=i: i.`,
        en: `All lambdas share the same i; after the loop i = 2. Bind it with a default parameter: lambda i=i: i.`
      }
    },
    {
      code: `nums = [3, 1, 2]
nums = nums.sort()
print(nums)`,
      options: [{ tr: "sort() None döndürür; ayrı satırda nums.sort() yazılmalı", en: "sort() returns None; call nums.sort() on its own line" }, { tr: "sort() listeyi değiştirmez", en: "sort() does not modify the list" }, { tr: "sorted() çalışmaz", en: "sorted() does not work" }, { tr: "Liste önce kopyalanmalı", en: "The list must be copied first" }],
      answer: 0,
      bugOutput: "None",
      explanation: {
        tr: `sort() listeyi yerinde sıralar ve None döndürür; dönüş None'a atandığı için nums artık None. Doğrusu: nums.sort() tek başına ya da nums = sorted(nums).`,
        en: `sort() sorts in place and returns None; nums is now None. Use nums.sort() alone or nums = sorted(nums).`
      }
    },
    {
      code: `s = "hello"
print(s[:-1])`,
      options: [{ tr: "Ters çevirmek için s[::-1] gerekli", en: "Use s[::-1] to reverse" }, { tr: "Önce upper() çağrılmalı", en: "upper() should be called first" }, { tr: "s[1:] yazılmalı", en: "It should be s[1:]" }, { tr: "String'ler dilimlenemez", en: "Strings cannot be sliced" }],
      answer: 0,
      bugOutput: "hell",
      explanation: {
        tr: `[:-1] son karakteri atar, ters çevirmez. Ters çevirmek için adım -1 olmalı: s[::-1].`,
        en: `[:-1] drops the last character, it does not reverse. Use a step of -1: s[::-1].`
      }
    },
    {
      code: `price = 0.1 + 0.2
if price == 0.3:
    print("Eşit")
else:
    print("Eşit değil")`,
      options: [{ tr: "Float karşılaştırması hassas; math.isclose kullanılmalı", en: "Float comparison is inexact; use math.isclose" }, { tr: "0.3 yerine 0.30 yazılmalı", en: "0.3 should be written as 0.30" }, { tr: "== yerine = kullanılmalı", en: "= should replace ==" }, { tr: "price string olmalı", en: "price should be a string" }],
      answer: 0,
      bugOutput: "Eşit değil",
      explanation: {
        tr: `0.1 + 0.2 = 0.30000000000000004 olduğundan 0.3'e eşit değildir. Yaklaşık karşılaştırma için math.isclose(price, 0.3).`,
        en: `0.1 + 0.2 = 0.30000000000000004, so it is not equal to 0.3. Use math.isclose(price, 0.3).`
      }
    },
    {
      code: `name = "Ada"
print("Merhaba {name}")`,
      options: [{ tr: "f-string öneki eksik; f\"Merhaba {name}\" olmalı", en: "The f prefix is missing; use f\"Hello {name}\"" }, { tr: "Süslü parantezler kaldırılmalı", en: "The braces should be removed" }, { tr: "name format() içinde verilmeli", en: "name should be passed to format()" }, { tr: "print yerine echo kullanılmalı", en: "Use echo instead of print" }],
      answer: 0,
      bugOutput: "Merhaba {name}",
      explanation: {
        tr: `Parantez içi ifadenin çalışması için string'in f ile başlaması gerekir: f"Merhaba {name}".`,
        en: `The string must start with f for the braces to be evaluated: f"Hello {name}".`
      }
    },
    {
      code: `total = 0
for x in [1, 2, 3]:
    total = x
print(total)`,
      options: [{ tr: "Toplamak için total += x yazılmalı", en: "Use total += x to accumulate" }, { tr: "total 1'den başlamalı", en: "total should start at 1" }, { tr: "Liste yanlış sıralanmış", en: "The list is in the wrong order" }, { tr: "print döngü içine alınmalı", en: "print should be inside the loop" }],
      answer: 0,
      bugOutput: "3",
      explanation: {
        tr: `total = x her adımda önceki değeri ezer; son değer 3 kalır. Biriktirmek için total += x.`,
        en: `total = x overwrites the previous value each step; only 3 remains. Accumulate with total += x.`
      }
    },
    {
      code: `a = [1, 2]
a.append([3, 4])
print(a)`,
      options: [{ tr: "Elemanları eklemek için extend gerekli", en: "Use extend to add the elements" }, { tr: "append iki eleman alamaz", en: "append cannot take two elements" }, { tr: "Köşeli parantezler gereksiz", en: "The square brackets are unnecessary" }, { tr: "a yeniden tanımlanmalı", en: "a must be redefined" }],
      answer: 0,
      bugOutput: "[1, 2, [3, 4]]",
      explanation: {
        tr: `append tek bir nesne ekler; [3, 4] iç içe liste olur. [1, 2, 3, 4] için a.extend([3, 4]) kullanılmalı.`,
        en: `append adds a single object, making [3, 4] a nested list. Use a.extend([3, 4]) for [1, 2, 3, 4].`
      }
    },
    {
      code: `age = 70
if age > 18 or age < 65:
    print("Uygun")
else:
    print("Uygun değil")`,
      options: [{ tr: "Koşullar 'and' ile birleştirilmeli", en: "The conditions must be joined with and" }, { tr: "> yerine >= kullanılmalı", en: "Use >= instead of >" }, { tr: "else bloğu gereksiz", en: "The else block is unnecessary" }, { tr: "age string olmalı", en: "age should be a string" }],
      answer: 0,
      bugOutput: "Uygun",
      explanation: {
        tr: `or her koşuldan biri yeterli olunca doğru olur; 70 yaşında age < 65 yanlış olsa da age > 18 doğrudur. İkisinin birlikte olması için and gerekir.`,
        en: `or is true if either side is true; at 70, age < 65 is false but age > 18 is true. Use and to require both.`
      }
    },
    {
      code: `d = {"a": 1, "b": 2}
for key in d:
    if key == "a":
        del d[key]
print(d)`,
      options: [{ tr: "Döngü sırasında sözlük değiştirilemez; list(d) kopyasında dönülmeli", en: "A dict cannot change size during iteration; loop over list(d)" }, { tr: "del yerine pop kullanılmalı", en: "Use pop instead of del" }, { tr: "if yerine while gerekli", en: "while is required instead of if" }, { tr: "Sözlük boş tanımlanmalı", en: "The dictionary should start empty" }],
      answer: 0,
      bugError: "RuntimeError",
      explanation: {
        tr: `Yineleme sürerken eleman silmek RuntimeError verir. Çözüm: for key in list(d): ya da silinecekleri sonradan silmek.`,
        en: `Removing items while iterating raises RuntimeError. Fix: for key in list(d): or delete after collecting keys.`
      }
    },
    {
      code: `def countdown(n):
    print(n)
    countdown(n - 1)
countdown(3)`,
      options: [{ tr: "Durdurma koşulu yok; n <= 0 kontrolü gerekli", en: "There is no stop condition; add a n <= 0 check" }, { tr: "print kaldırılmalı", en: "print should be removed" }, { tr: "n += 1 yapılmalı", en: "n += 1 is needed" }, { tr: "Fonksiyon return etmiyor", en: "The function does not return" }],
      answer: 0,
      bugError: "RecursionError",
      explanation: {
        tr: `n sonsuza kadar azalır ve giderek artan çağrılar RecursionError verir. Başa if n <= 0: return eklenmeli.`,
        en: `n decreases forever and the growing call stack raises RecursionError. Add if n <= 0: return at the top.`
      }
    }
  ],

  expert: [
    {
      code: `import copy
a = [[1, 2], [3, 4]]
b = copy.copy(a)
b[0][0] = 99
print(a)`,
      options: [{ tr: "copy.copy sığ kopyadır; deepcopy kullanılmalı", en: "copy.copy is shallow; use deepcopy" }, { tr: "copy modülü import edilmemeli", en: "The copy module should not be imported" }, { tr: "b bağımsız zaten, hata yok", en: "b is already independent; there is no bug" }, { tr: "a önce tuple'a çevrilmeli", en: "a should be converted to a tuple" }],
      answer: 0,
      bugOutput: "[[99, 2], [3, 4]]",
      explanation: {
        tr: `copy.copy iç listeleri paylaşır; b[0] üzerinden yapılan değişiklik a'da görünür. Bağımsız kopya için copy.deepcopy(a).`,
        en: `copy.copy shares the inner lists; changing via b[0] affects a. Use copy.deepcopy(a) for a fully independent copy.`
      }
    },
    {
      code: `def f():
    try:
        return 1
    finally:
        return 2
print(f())`,
      options: [{ tr: "finally içindeki return, try'ın return'ünü ezer", en: "The return in finally overrides the return in try" }, { tr: "try bloğu return edemez", en: "try blocks cannot return" }, { tr: "finally her zaman çalışır ama değeri değiştirmez", en: "finally always runs but cannot change the value" }, { tr: "İki return sözdizimi hatasıdır", en: "Two returns are a syntax error" }],
      answer: 0,
      bugOutput: "2",
      explanation: {
        tr: `finally bloğu return gerçekleşmeden çalışır ve buradaki return öncekini geçersiz kılar; sonuç 2 olur. finally içinde return kaçınılması gereken bir kalıptır.`,
        en: `The finally block runs before the return completes and its return overrides the earlier one; the result is 2. Avoid return inside finally.`
      }
    },
    {
      code: `class Dog:
    tricks = []
    def add(self, t):
        self.tricks.append(t)
d1 = Dog()
d2 = Dog()
d1.add("otur")
print(d2.tricks)`,
      options: [{ tr: "tricks sınıf değişkeni; __init__ içinde self.tricks = [] olmalı", en: "tricks is a class attribute; set self.tricks = [] in __init__" }, { tr: "add metodu static olmalı", en: "add should be a static method" }, { tr: "d2 oluşturulmamalı", en: "d2 should not be created" }, { tr: "append yerine add kullanılmalı", en: "append should be add" }],
      answer: 0,
      bugOutput: "['otur']",
      explanation: {
        tr: `tricks sınıf düzeyinde tanımlı olduğundan tüm köpekler aynı listeyi paylaşır. __init__ içinde self.tricks = [] ile her nesneye kendi listesi verilir.`,
        en: `tricks is defined on the class, so all dogs share one list. Give each instance its own list via self.tricks = [] in __init__.`
      }
    },
    {
      code: `d = {}
counts = d.setdefault("x", 0)
counts += 1
print(d)`,
      options: [{ tr: "setdefault değerin kopyasını döndürür; d[\"x\"] += 1 kullanılmalı", en: "setdefault returns the value; use d[\"x\"] += 1" }, { tr: "setdefault anahtar oluşturmaz", en: "setdefault does not create the key" }, { tr: "0 yerine 1 verilmeli", en: "0 should be passed instead of 1" }, { tr: "print d değil counts yazmalı", en: "print should show counts, not d" }],
      answer: 0,
      bugOutput: "{'x': 0}",
      explanation: {
        tr: `Küçük int'ler üzerinde += yeni değer üretir; sözlükteki değer güncellenmez. Doğrusu: d["x"] += 1 veya d["x"] = counts.`,
        en: `+= on an int creates a new value; the dictionary keeps 0. Use d["x"] += 1 or d["x"] = counts.`
      }
    },
    {
      code: `g = (x for x in [1, 2, 3])
print(sum(g), sum(g))`,
      options: [{ tr: "Generator tek kullanımlıktır; ikinci sum 0 verir", en: "A generator is single-use; the second sum is 0" }, { tr: "sum yerine total kullanılmalı", en: "total should be used instead of sum" }, { tr: "Generator listeye çevrilmeli", en: "The generator should be converted to a list" }, { tr: "print iki değeri yazdıramaz", en: "print cannot output two values" }],
      answer: 0,
      bugOutput: "6 0",
      explanation: {
        tr: `İlk sum(g) tüm elemanları tüketir; ikinci çağrı boş kalan generator'da 0 döndürür. Gerekirse bir kez list(g) yapılmalı.`,
        en: `The first sum(g) consumes everything; the second call returns 0. Convert once with list(g) if needed again.`
      }
    },
    {
      code: `print(0.1 * 3 == 0.3)`,
      options: [{ tr: "Float çarpımı hassas değil; isclose kullanılmalı", en: "Float multiplication is inexact; use isclose" }, { tr: "0.1 yerine 1/10 yazılmalı", en: "Write 1/10 instead of 0.1" }, { tr: "== her zaman True verir", en: "== always returns True" }, { tr: "3 yerine 3.0 yazılmalı", en: "Write 3.0 instead of 3" }],
      answer: 0,
      bugOutput: "False",
      explanation: {
        tr: `0.1 * 3 = 0.30000000000000004 olduğundan False döner. Yaklaşık eşitlik için math.isclose(0.1 * 3, 0.3).`,
        en: `0.1 * 3 = 0.30000000000000004, so it is False. Use math.isclose(0.1 * 3, 0.3).`
      }
    },
    {
      code: `print(-7 // 2)`,
      options: [{ tr: "// negatifte tabana yuvarlar; sıfıra doğru kırpmak için int(-7 / 2)", en: "// rounds toward the floor for negatives; use int(-7 / 2) to truncate toward zero" }, { tr: "-7 // 2 = -3 olmalı", en: "-7 // 2 should be -3" }, { tr: "Negatif sayılarda // kullanılamaz", en: "// cannot be used with negatives" }, { tr: "Sonuç float olmalı", en: "The result should be a float" }],
      answer: 0,
      bugOutput: "-4",
      explanation: {
        tr: `// her zaman tabana (küçük olana) yuvarlar: -3.5 tabanı -4'tür. Sıfıra doğru kırpmak için int(-7 / 2) kullanılır.`,
        en: `// always floors: the floor of -3.5 is -4. Use int(-7 / 2) to truncate toward zero.`
      }
    },
    {
      code: `a = b = [1, 2]
a.append(3)
print(b)`,
      options: [{ tr: "Zincir atama aynı listeye iki referans verir; ayrı kopya gerekli", en: "Chained assignment gives two references to one list; copy separately" }, { tr: "append b'yi etkilemez", en: "append cannot affect b" }, { tr: "Zincir atama sözdizimi hatalı", en: "Chained assignment is a syntax error" }, { tr: "b tuple olmalı", en: "b should be a tuple" }],
      answer: 0,
      bugOutput: "[1, 2, 3]",
      explanation: {
        tr: `a = b = [1, 2] tek liste oluşturur; iki isim de onu gösterir. Bağımsız listeler için a = [1, 2]; b = a.copy() yazılmalı.`,
        en: `a = b = [1, 2] creates one list referenced twice. For independent lists use a = [1, 2]; b = a.copy().`
      }
    },
    {
      code: `def make_counter():
    count = 0
    def inc():
        count += 1
        return count
    return inc
c = make_counter()
print(c(), c())`,
      options: [{ tr: "inc içinde nonlocal count bildirilmeli", en: "inc must declare nonlocal count" }, { tr: "count global yapılmalı", en: "count should be global" }, { tr: "inc parametre almalı", en: "inc should take a parameter" }, { tr: "return inc yerine return inc() gerekli", en: "return inc() is required instead of return inc" }],
      answer: 0,
      bugError: "UnboundLocalError",
      explanation: {
        tr: `count += 1 atama olduğundan count inc içinde yerel sayılır ve okunmadan önce atanamaz. Çözüm: nonlocal count satırı.`,
        en: `count += 1 is an assignment, so count is local to inc and read before assignment. Fix: add nonlocal count.`
      }
    },
    {
      code: `words = ["bbb", "a", "cc"]
print(sorted(words, key=len(words)))`,
      options: [{ tr: "key=len(words) fonksiyon değil sayı verir; key=len olmalı", en: "key=len(words) passes a number, not a function; use key=len" }, { tr: "sorted yerine sort gerekli", en: "Use sort instead of sorted" }, { tr: "Liste string içermemeli", en: "The list must not contain strings" }, { tr: "key parametresi kullanılamaz", en: "The key parameter cannot be used" }],
      answer: 0,
      bugError: "TypeError",
      explanation: {
        tr: `key bir fonksiyon bekler; len(words) ise 3 sayısını verir ve TypeError oluşur. Doğrusu: key=len.`,
        en: `key expects a function; len(words) evaluates to the number 3 and raises TypeError. Correct: key=len.`
      }
    }
  ]
};

const DEBUG_TOPICS = {
  beginner: ["conditions", "loops", "variables", "strings", "conditions", "types", "lists", "loops", "types", "strings"],
  intermediate: ["functions", "operators", "strings", "references", "functions", "dicts", "scope", "lists", "types", "tuples"],
  advanced: ["functions", "lists", "strings", "floats", "strings", "loops", "lists", "conditions", "dicts", "functions"],
  expert: ["references", "errors", "classes", "dicts", "generators", "floats", "operators", "references", "scope", "builtins"]
};
