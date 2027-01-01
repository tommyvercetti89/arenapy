const ERR = { tr: "Hata verir", en: "Raises an error" };

const QUESTIONS = {
  beginner: [
    {
      code: `x = "Python"
print(x[1] + x[-1])`,
      options: ["Pn", "yn", "Po", "Py"],
      answer: 1,
      explanation: {
        tr: `İndeksleme 0'dan başlar. x[1] ikinci karakter olan "y", x[-1] ise son karakter olan "n"dir. Toplama string'leri birleştirir: "yn".`,
        en: `Indexing starts at 0. x[1] is the second character "y" and x[-1] is the last character "n". The + operator joins them: "yn".`
      }
    },
    {
      code: `print(type(5 / 2))`,
      options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "SyntaxError"],
      answer: 1,
      explanation: {
        tr: `Bölme operatörü (/) sonuç tam sayı çıksa bile her zaman float döndürür. 5 / 2 = 2.5 olduğu için tip float'tır. Tam sayı bölmesi için // kullanılır.`,
        en: `The division operator (/) always returns a float, even when the result is a whole number. 5 / 2 = 2.5, so the type is float. Use // for integer division.`
      }
    },
    {
      code: `print(len("Merhaba"))`,
      options: ["6", "7", "8", ERR],
      answer: 1,
      explanation: {
        tr: `len() bir string'deki karakter sayısını verir. "Merhaba" 7 harflidir, bu yüzden çıktı 7'dir.`,
        en: `len() returns the number of characters in a string. "Merhaba" has 7 letters, so the output is 7.`
      }
    },
    {
      code: `a = 10
b = 3
print(a // b)`,
      options: ["3.33", "3", "4", "1"],
      answer: 1,
      explanation: {
        tr: `// taban bölmedir. 10 / 3 = 3.33... olduğundan tabanı 3'tür. Ondalıklı sonuç için / operatörü kullanılır.`,
        en: `// is floor division. Since 10 / 3 = 3.33..., it rounds down to 3. Use / for a decimal result.`
      }
    },
    {
      code: `print(bool(""))`,
      options: ["True", "False", ERR, "None"],
      answer: 1,
      explanation: {
        tr: `Boş string falsy bir değerdir; bool("") False döner. İçinde en az bir karakter bulunan string'ler ise True'dur.`,
        en: `An empty string is falsy, so bool("") returns False. Any string with at least one character is True.`
      }
    },
    {
      code: `x = [1, 2, 3]
print(x[-1])`,
      options: ["1", "2", "3", ERR],
      answer: 2,
      explanation: {
        tr: `Negatif indeksler sondan sayar. x[-1] listenin son elemanını verir: 3.`,
        en: `Negative indexes count from the end. x[-1] returns the last element of the list: 3.`
      }
    },
    {
      code: `print("5" + "3")`,
      options: ["8", "53", "35", ERR],
      answer: 1,
      explanation: {
        tr: `İki string + operatörüyle birleştirilir; sayısal toplama yapılmaz. Sayı gibi toplamak için int("5") + int("3") yazmak gerekir.`,
        en: `The + operator concatenates the two strings instead of adding numbers. To add them numerically you would need int("5") + int("3").`
      }
    },
    {
      code: `print(2 ** 3)`,
      options: ["6", "8", "9", "23"],
      answer: 1,
      explanation: {
        tr: `** üs alma operatörüdür. 2 ** 3 = 2 × 2 × 2 = 8'dir.`,
        en: `** is the exponentiation operator. 2 ** 3 = 2 × 2 × 2 = 8.`
      }
    },
    {
      code: `x = 5
if x > 3:
    print("A")
else:
    print("B")`,
      options: ["A", "B", "AB", ERR],
      answer: 0,
      explanation: {
        tr: `5 > 3 koşulu True olduğu için if bloğu çalışır ve "A" yazdırılır. else bloğu tamamen atlanır.`,
        en: `Since 5 > 3 is True, the if block runs and prints "A". The else block is skipped entirely.`
      }
    },
    {
      code: `print(list(range(3)))`,
      options: ["[1, 2, 3]", "[0, 1, 2]", "[0, 1, 2, 3]", "[3]"],
      answer: 1,
      explanation: {
        tr: `range(3) 0'dan başlar ve 3'ü dahil etmez: 0, 1, 2. list() bunu listeye çevirir.`,
        en: `range(3) starts at 0 and stops before 3: 0, 1, 2. list() turns it into a list.`
      }
    },
    {
      code: `print("Py" * 3)`,
      options: ["PyPyPy", "Py3", "Py Py Py", ERR],
      answer: 0,
      explanation: {
        tr: `Bir string ile bir tam sayıyı çarpmak, string'i o kadar kez tekrarlar: "PyPyPy".`,
        en: `Multiplying a string by an integer repeats it that many times: "PyPyPy".`
      }
    },
    {
      code: `x = (1, 2, 3)
x[0] = 5`,
      q: "run",
      options: ["(5, 2, 3)", "(1, 2, 3)", "TypeError", "None"],
      answer: 2,
      explanation: {
        tr: `Tuple'lar immutable'dır (değiştirilemez). Eleman atamaya çalışmak TypeError hatası verir. Değiştirilebilir versiyon için liste olan [1, 2, 3] kullanılır.`,
        en: `Tuples are immutable. Assigning to an element raises a TypeError. Use a list ([1, 2, 3]) if you need mutability.`
      }
    },
    {
      code: `print(10 % 3)`,
      options: ["3", "1", "0", "3.33"],
      answer: 1,
      explanation: {
        tr: `% mod operatörüdür; bölümden kalanı verir. 10'un 3'e bölümünden kalan 1'dir.`,
        en: `% is the modulo operator; it returns the remainder of the division. 10 divided by 3 leaves a remainder of 1.`
      }
    },
    {
      code: `print(3 == 3.0)`,
      options: ["True", "False", ERR, "None"],
      answer: 0,
      explanation: {
        tr: `== operatörü değerleri karşılaştırır. 3 ile 3.0 değerce eşittir, bu yüzden True döner. Tip karşılaştırması için type() kullanılır.`,
        en: `== compares values. 3 and 3.0 are equal in value, so it returns True. Use type() if you need to compare types.`
      }
    },
    {
      code: `x = "5"
y = int(x) + 2
print(y)`,
      options: ["52", "7", "\"52\"", ERR],
      answer: 1,
      explanation: {
        tr: `int("5") string'i 5 tam sayısına çevirir. 5 + 2 = 7 olduğu için çıktı 7'dir.`,
        en: `int("5") converts the string to the integer 5. 5 + 2 = 7, so the output is 7.`
      }
    },
    {
      code: `print("ab" * 2)`,
      options: ["abab", "ab2", "ab ab", ERR],
      answer: 0,
      explanation: {
        tr: `String çarpı tam sayı, string'i o kadar kez tekrarlar: "abab".`,
        en: `A string multiplied by an integer repeats the string that many times: "abab".`
      }
    },
    {
      code: `print(7 / 1)`,
      options: ["7", "7.0", "1", ERR],
      answer: 1,
      explanation: {
        tr: `/ operatörü her zaman float döndürür; sonuç 7.0'dır. Tam sayı sonuç için // kullanılır.`,
        en: `/ always returns a float, so the result is 7.0. Use // for an integer result.`
      }
    },
    {
      code: `print(2 + 3 * 4)`,
      options: ["20", "14", "24", "9"],
      answer: 1,
      explanation: {
        tr: `İşlem önceliği: önce çarpma yapılır, 3 * 4 = 12; sonra 2 + 12 = 14.`,
        en: `Operator precedence: multiplication comes first, 3 * 4 = 12, then 2 + 12 = 14.`
      }
    },
    {
      code: `x = True
print(x + x)`,
      options: ["True", "2", "TrueTrue", ERR],
      answer: 1,
      explanation: {
        tr: `True sayısal olarak 1'dir; 1 + 1 = 2.`,
        en: `True is numerically 1, so True + True = 1 + 1 = 2.`
      }
    },
    {
      code: `print(int(3.9))`,
      options: ["3", "4", "3.9", ERR],
      answer: 0,
      explanation: {
        tr: `int() yuvarlamaz; ondalık kısmı atar (sıfıra doğru kırpar): 3.`,
        en: `int() does not round; it truncates the decimal part (toward zero): 3.`
      }
    },
    {
      code: `print("hello".replace("l", "L"))`,
      options: ["heLlo", "heLLo", "hello", ERR],
      answer: 1,
      explanation: {
        tr: `replace() tüm eşleşmeleri değiştirir: iki 'l' de 'L' olur → heLLo.`,
        en: `replace() replaces all occurrences: both 'l' characters become 'L' → heLLo.`
      }
    },
    {
      code: `x = 3
x += 2
print(x)`,
      options: ["3", "5", "32", ERR],
      answer: 1,
      explanation: {
        tr: `x += 2 ifadesi x = x + 2 demektir: 3 + 2 = 5.`,
        en: `x += 2 means x = x + 2: 3 + 2 = 5.`
      }
    },
    {
      code: `print(list("abc"))`,
      options: ["'abc'", "['a', 'b', 'c']", "['abc']", ERR],
      answer: 1,
      explanation: {
        tr: `list() bir string'i karakterlerine ayırır.`,
        en: `list() splits the string into its characters.`
      }
    },
    {
      code: `print(bool(0))`,
      options: ["True", "False", "0", ERR],
      answer: 1,
      explanation: {
        tr: `0 falsy bir değerdir; bool(0) False döner.`,
        en: `0 is falsy, so bool(0) returns False.`
      }
    },
    {
      code: `print(min(3, 1, 2))`,
      options: ["3", "2", "1", ERR],
      answer: 2,
      explanation: {
        tr: `min() verilen değerlerin en küçüğünü döndürür.`,
        en: `min() returns the smallest of the given values.`
      }
    },
    {
      code: `x = 4
x = x * 2
print(x)`,
      options: ["4", "8", "6", ERR],
      answer: 1,
      explanation: {
        tr: `x önce 4 olur, sonra x = x * 2 ile 8 olur ve ekrana 8 yazılır.`,
        en: `x becomes 4, then x = x * 2 makes it 8, so 8 is printed.`
      }
    },
    {
      code: `print("hello"[-2])`,
      options: ["h", "e", "l", "o"],
      answer: 2,
      explanation: {
        tr: `Negatif indeksler sondan sayar: -1 'o', -2 ise 'l'dir.`,
        en: `Negative indexes count from the end: -1 is 'o', so -2 is 'l'.`
      }
    },
    {
      code: `print(9 // 2)`,
      options: ["4", "4.5", "5", "1"],
      answer: 0,
      explanation: {
        tr: `// tam sayı bölmedir; 9 / 2 = 4.5 olduğundan tabanı 4'tür.`,
        en: `// is integer (floor) division; 9 / 2 = 4.5, floored to 4.`
      }
    },
    {
      code: `print(type("5"))`,
      options: ["<class 'int'>", "<class 'str'>", "<class 'float'>", ERR],
      answer: 1,
      explanation: {
        tr: `Tırnak içindeki 5 bir string'dir; tipi str'dir. Sayıya çevirmek için int("5") gerekir.`,
        en: `"5" in quotes is a string, so its type is str. Use int("5") to convert it to a number.`
      }
    },
    {
      code: `x = [1, 2, 3]
print(len(x))`,
      options: ["2", "3", "4", ERR],
      answer: 1,
      explanation: {
        tr: `len() listedeki eleman sayısını verir: 3.`,
        en: `len() returns the number of items in the list: 3.`
      }
    },
    {
      code: `x = 10
print(x > 5)`,
      options: ["True", "False", "10", ERR],
      answer: 0,
      explanation: {
        tr: `10 > 5 karşılaştırması doğru olduğu için True yazdırılır.`,
        en: `The comparison 10 > 5 is true, so True is printed.`
      }
    },
    {
      code: `print("a" + "b" * 2)`,
      options: ["ab2", "abb", "aab", ERR],
      answer: 1,
      explanation: {
        tr: `Önce çarpma yapılır: "b" * 2 = "bb"; sonra "a" + "bb" = "abb".`,
        en: `Multiplication happens first: "b" * 2 = "bb", then "a" + "bb" = "abb".`
      }
    },
    {
      code: `total = 0
for i in range(3):
    total += i
print(total)`,
      options: ["3", "6", "2", ERR],
      answer: 0,
      explanation: {
        tr: `Döngü i = 0, 1, 2 değerlerini alır; toplam 0 + 1 + 2 = 3 olur.`,
        en: `The loop runs for i = 0, 1, 2; the total becomes 0 + 1 + 2 = 3.`
      }
    },
    {
      code: `print(abs(-7))`,
      options: ["7", "-7", "0", ERR],
      answer: 0,
      explanation: {
        tr: `abs() mutlak değeri verir: |-7| = 7.`,
        en: `abs() returns the absolute value: |-7| = 7.`
      }
    },
    {
      code: `t = (1, 2)
print(t[0])`,
      options: ["1", "2", "(1, 2)", ERR],
      answer: 0,
      explanation: {
        tr: `Tuple'larda da indeksleme vardır; t[0] ilk elemanı verir: 1.`,
        en: `Tuples support indexing; t[0] returns the first element: 1.`
      }
    },
    {
      code: `d = {"x": 1}
print(d["x"])`,
      options: ["1", "x", "{'x': 1}", ERR],
      answer: 0,
      explanation: {
        tr: `Sözlükten anahtarla değer okunur: d["x"] → 1.`,
        en: `A dictionary value is read by its key: d["x"] → 1.`
      }
    },
    {
      code: `print(bool([]))`,
      options: ["True", "False", "[]", ERR],
      answer: 1,
      explanation: {
        tr: `Boş liste falsy'dir; bool([]) False döner.`,
        en: `An empty list is falsy, so bool([]) returns False.`
      }
    },
    {
      code: `print("A-B".split("-")[0])`,
      options: ["A", "AB", "B", ERR],
      answer: 0,
      explanation: {
        tr: `split("-") → ["A", "B"]; [0] ilk elemanı verir: "A".`,
        en: `split("-") gives ["A", "B"]; index [0] returns "A".`
      }
    },
    {
      code: `print(not True)`,
      options: ["True", "False", ERR, "None"],
      answer: 1,
      explanation: {
        tr: `not operatörü değeri tersine çevirir: not True → False.`,
        en: `The not operator flips the value: not True → False.`
      }
    }
  ],

  intermediate: [
    {
      code: `x = [1, 2, 3, 4]
print(x[1:3])`,
      options: ["[2, 3]", "[1, 2, 3]", "[2, 3, 4]", "[1, 2]"],
      answer: 0,
      explanation: {
        tr: `Dilimlemede başlangıç indeksi dahil, bitiş indeksi hariçtir. x[1:3] indeks 1 ve 2'yi alır: [2, 3].`,
        en: `In slicing the start index is included and the stop index is excluded. x[1:3] takes indexes 1 and 2: [2, 3].`
      }
    },
    {
      code: `print("Python"[::-1])`,
      options: ["Python", "nohtyP", "Pytho", ERR],
      answer: 1,
      explanation: {
        tr: `Adım değerini -1 yapmak string'i tersten okur: "nohtyP".`,
        en: `A step of -1 reads the string backwards: "nohtyP".`
      }
    },
    {
      code: `a = [1, 2, 3]
b = a
b.append(4)
print(a)`,
      options: ["[1, 2, 3]", "[1, 2, 3, 4]", "[4]", ERR],
      answer: 1,
      explanation: {
        tr: `b = a yeni bir liste oluşturmaz; iki isim de aynı nesneyi gösterir. b üzerinden yapılan ekleme a'da da görünür. Gerçek kopya için a[:] veya a.copy() kullanılır.`,
        en: `b = a does not create a new list; both names refer to the same object. The append through b is visible in a. Use a[:] or a.copy() for a real copy.`
      }
    },
    {
      code: `print(0.1 + 0.2 == 0.3)`,
      options: ["True", "False", "0.3", ERR],
      answer: 1,
      explanation: {
        tr: `Ondalıklı sayılar ikili sistemde tam temsil edilemez. 0.1 + 0.2 = 0.30000000000000004 olur ve 0.3'e eşit değildir. Yaklaşık karşılaştırma için math.isclose() kullanılır.`,
        en: `Decimal numbers cannot be represented exactly in binary. 0.1 + 0.2 = 0.30000000000000004, which is not equal to 0.3. Use math.isclose() for approximate comparison.`
      }
    },
    {
      code: `x = {1, 2, 2, 3}
print(len(x))`,
      options: ["4", "3", "2", ERR],
      answer: 1,
      explanation: {
        tr: `set tekrarlı elemanları saklamaz: {1, 2, 2, 3} → {1, 2, 3}. Bu yüzden len değeri 3'tür.`,
        en: `A set does not keep duplicate elements: {1, 2, 2, 3} becomes {1, 2, 3}. So len is 3.`
      }
    },
    {
      code: `print([x * 2 for x in range(3)])`,
      options: ["[0, 2, 4]", "[2, 4, 6]", "[0, 1, 2]", "[0, 2]"],
      answer: 0,
      explanation: {
        tr: `range(3) → 0, 1, 2. Liste üreteci her elemanı 2 ile çarpar: [0, 2, 4].`,
        en: `range(3) yields 0, 1, 2. The comprehension multiplies each by 2: [0, 2, 4].`
      }
    },
    {
      code: `def f(x, y=2):
    return x * y
print(f(3))`,
      options: ["3", "6", "5", ERR],
      answer: 1,
      explanation: {
        tr: `y parametresinin varsayılan değeri 2'dir. f(3) çağrısı 3 * 2 = 6 döndürür.`,
        en: `The default value of y is 2. Calling f(3) returns 3 * 2 = 6.`
      }
    },
    {
      code: `print(sorted("cbad"))`,
      options: ["['c', 'b', 'a', 'd']", "['a', 'b', 'c', 'd']", "'abcd'", ERR],
      answer: 1,
      explanation: {
        tr: `sorted() string'i karakter listesine çevirip alfabetik sıralar. Girdi değişmez, yeni bir liste döner.`,
        en: `sorted() turns the string into a list of characters and sorts it alphabetically. The input is unchanged; a new list is returned.`
      }
    },
    {
      code: `t = (1,)
print(type(t))`,
      options: ["<class 'int'>", "<class 'tuple'>", "<class 'list'>", "SyntaxError"],
      answer: 1,
      explanation: {
        tr: `Tek elemanlı tuple için virgül şarttır: (1,) tuple'dır, (1) ise sadece int'tir.`,
        en: `A single-element tuple needs a trailing comma: (1,) is a tuple, while (1) is just an int.`
      }
    },
    {
      code: `x = [1, 2, 3]
y = x[:]
y.append(4)
print(x)`,
      options: ["[1, 2, 3, 4]", "[1, 2, 3]", "[4]", ERR],
      answer: 1,
      explanation: {
        tr: `x[:] sığ bir kopya oluşturur. y'ye eleman eklemek x'i etkilemez.`,
        en: `x[:] creates a shallow copy. Appending to y does not affect x.`
      }
    },
    {
      code: `print(bool([0]))`,
      options: ["True", "False", "[0]", ERR],
      answer: 0,
      explanation: {
        tr: `Boş olmayan her liste truthy'dir; içindeki 0 değeri bunu değiştirmez. Boş liste [] olsaydı False dönerdi.`,
        en: `Any non-empty list is truthy; the 0 inside does not change that. An empty list [] would be False.`
      }
    },
    {
      code: `print("a,b,c".split(",")[1])`,
      options: ["a", "b", "c", ERR],
      answer: 1,
      explanation: {
        tr: `split(",") → ["a", "b", "c"]. [1] indeksi ikinci elemanı verir: "b".`,
        en: `split(",") gives ["a", "b", "c"]. Index [1] returns the second element: "b".`
      }
    },
    {
      code: `d = {"a": 1, "b": 2}
print(d.get("c", 0))`,
      options: ["None", "0", "KeyError", "\"c\""],
      answer: 1,
      explanation: {
        tr: `get() anahtar yoksa ikinci argümandaki varsayılan değeri döndürür. d["c"] şeklinde doğrudan erişim KeyError verirdi.`,
        en: `get() returns the default value (the second argument) when the key is missing. Direct access with d["c"] would raise a KeyError.`
      }
    },
    {
      code: `for i in range(2, 10, 3):
    print(i, end=" ")`,
      options: ["2 5 8", "2 4 6 8", "3 6 9", "2 5 8 10"],
      answer: 0,
      explanation: {
        tr: `range(başlangıç, bitiş, adım): 2'den başlar, 3'er artırır, 10'u dahil etmez → 2 5 8.`,
        en: `range(start, stop, step): starts at 2, increases by 3, stops before 10 → 2 5 8.`
      }
    },
    {
      code: `print("Hello".upper().lower())`,
      options: ["HELLO", "hello", "Hello", ERR],
      answer: 1,
      explanation: {
        tr: `upper() büyük harfe çevirir, ardından lower() küçük harfe indirir; zincirin sonucu "hello" olur.`,
        en: `upper() makes it uppercase, then lower() makes it lowercase again; the chained result is "hello".`
      }
    },
    {
      code: `nums = [3, 1, 2]
print(nums.sort())`,
      options: ["[1, 2, 3]", "None", "[3, 2, 1]", ERR],
      answer: 1,
      explanation: {
        tr: `sort() listeyi yerinde sıralar ve geriye None döndürür. Bu yüzden ekrana None yazılır. Yeni sıralı liste için sorted(nums) kullanılır.`,
        en: `sort() sorts the list in place and returns None, so None is printed. Use sorted(nums) to get a new sorted list.`
      }
    },
    {
      code: `print(bool("False"))`,
      options: ["True", "False", ERR, "\"False\""],
      answer: 0,
      explanation: {
        tr: `Boş olmayan her string truthy'dir. "False" kelimesinin özel bir anlamı yoktur: bool("") False, bool("False") ise True'dur.`,
        en: `Any non-empty string is truthy. The word "False" has no special meaning: bool("") is False while bool("False") is True.`
      }
    },
    {
      code: `print("Python".find("t"))`,
      options: ["1", "2", "3", "-1"],
      answer: 1,
      explanation: {
        tr: `"Python" içinde P(0) y(1) t(2). find() harfin indeksini verir: 2. Bulamazsa -1 döner.`,
        en: `In "Python", P(0) y(1) t(2). find() returns the index of the letter: 2. It returns -1 if not found.`
      }
    },
    {
      code: `print([1, 2] + [3])`,
      options: ["[1, 2, 3]", "[1, 2, [3]]", "6", ERR],
      answer: 0,
      explanation: {
        tr: `Listeler + operatörüyle birleştirilir; sayısal toplama yapılmaz.`,
        en: `Lists are concatenated with the + operator; this is not numeric addition.`
      }
    },
    {
      code: `d = {"a": 1}
d["b"] = 2
print(len(d))`,
      options: ["1", "2", "3", ERR],
      answer: 1,
      explanation: {
        tr: `Sözlüğe yeni bir anahtar eklendi; eleman sayısı 2 oldu.`,
        en: `A new key was added to the dictionary, so it has 2 items.`
      }
    },
    {
      code: `print("a-b-c".split("-"))`,
      options: ["['a', 'b', 'c']", "['a-b-c']", "'abc'", ERR],
      answer: 0,
      explanation: {
        tr: `split("-") string'i tire işaretlerinden böler ve liste döndürür.`,
        en: `split("-") splits the string at the hyphens and returns a list.`
      }
    },
    {
      code: `print(tuple([1, 2]))`,
      options: ["(1, 2)", "[1, 2]", "{1, 2}", ERR],
      answer: 0,
      explanation: {
        tr: `tuple() listeyi demete çevirir; çıktıda parantezle gösterilir.`,
        en: `tuple() converts the list into a tuple, displayed with parentheses.`
      }
    },
    {
      code: `print(5 in [1, 3, 5])`,
      options: ["True", "False", "5", ERR],
      answer: 0,
      explanation: {
        tr: `in operatörü üyelik kontrolü yapar; 5 listede olduğu için True.`,
        en: `The in operator checks membership; 5 is in the list, so True.`
      }
    },
    {
      code: `x = "Hello"
print(x[0] + x[-1])`,
      options: ["Ho", "He", "lo", "H"],
      answer: 0,
      explanation: {
        tr: `x[0] ilk karakter 'H', x[-1] son karakter 'o' → "Ho".`,
        en: `x[0] is the first character 'H' and x[-1] is the last 'o' → "Ho".`
      }
    },
    {
      code: `print(sorted([3, 1, 2])[0])`,
      options: ["3", "1", "2", ERR],
      answer: 1,
      explanation: {
        tr: `sorted() → [1, 2, 3]. [0] ilk elemanı verir: 1.`,
        en: `sorted() gives [1, 2, 3]. Index [0] returns the first element: 1.`
      }
    },
    {
      code: `print(1.5 + 1.5)`,
      options: ["3", "3.0", "3.5", ERR],
      answer: 1,
      explanation: {
        tr: `İki float'ın toplamı yine float'tır: 3.0.`,
        en: `The sum of two floats is a float again: 3.0.`
      }
    },
    {
      code: `nums = [1, 2, 3]
nums[0] = 9
print(nums)`,
      options: ["[1, 2, 3]", "[9, 2, 3]", "(9, 2, 3)", ERR],
      answer: 1,
      explanation: {
        tr: `Listeler değiştirilebilir (mutable); indekse atama yapılabilir.`,
        en: `Lists are mutable, so assignment to an index works.`
      }
    },
    {
      code: `print([0] * 4)`,
      options: ["[0, 0, 0, 0]", "[0, 4]", "[4]", ERR],
      answer: 0,
      explanation: {
        tr: `Liste çarpı tam sayı, listeyi tekrarlar: dört sıfırlı liste oluşur.`,
        en: `A list multiplied by an integer repeats it: a list of four zeros.`
      }
    },
    {
      code: `print("Python".lower().startswith("py"))`,
      options: ["True", "False", ERR, "\"py\""],
      answer: 0,
      explanation: {
        tr: `lower() → "python"; startswith("py") baş harfleri kontrol eder → True.`,
        en: `lower() gives "python"; startswith("py") checks the beginning → True.`
      }
    },
    {
      code: `d = {"a": 1, "b": 2}
print(list(d.keys()))`,
      options: ["['a', 'b']", "[1, 2]", "{'a', 'b'}", ERR],
      answer: 0,
      explanation: {
        tr: `keys() anahtarları verir; list() bunu listeye çevirir: ['a', 'b'].`,
        en: `keys() returns the keys; list() converts them: ['a', 'b'].`
      }
    },
    {
      code: `print({1, 2} & {2, 3})`,
      options: ["{2}", "{1, 2, 3}", "{1, 3}", ERR],
      answer: 0,
      explanation: {
        tr: `& kesişim operatörüdür; iki kümede ortak olan eleman 2'dir.`,
        en: `& is the intersection operator; the shared element is 2.`
      }
    },
    {
      code: `def f(x):
    return x + 1
print(f(4))`,
      options: ["4", "5", "6", ERR],
      answer: 1,
      explanation: {
        tr: `f(4) çağrısı 4 + 1 = 5 döndürür.`,
        en: `f(4) returns 4 + 1 = 5.`
      }
    },
    {
      code: `nums = [3, 1, 2]
nums.sort()
print(nums[0])`,
      options: ["3", "1", "2", ERR],
      answer: 1,
      explanation: {
        tr: `sort() listeyi yerinde sıralar: [1, 2, 3]; ilk eleman 1'dir.`,
        en: `sort() sorts the list in place: [1, 2, 3]; the first element is 1.`
      }
    },
    {
      code: `print(",".join(["a", "b"]))`,
      options: ["a,b", "a b", "ab", ERR],
      answer: 0,
      explanation: {
        tr: `join() liste elemanlarını ayraçla birleştirir: "a" + "," + "b" = "a,b".`,
        en: `join() concatenates the items with the separator: "a,b".`
      }
    },
    {
      code: `print(int("7") * 2)`,
      options: ["77", "14", "\"14\"", ERR],
      answer: 1,
      explanation: {
        tr: `int("7") = 7; 7 * 2 = 14.`,
        en: `int("7") = 7; 7 * 2 = 14.`
      }
    },
    {
      code: `a, b = (1, 2)
print(a, b)`,
      options: ["1 2", "(1, 2)", "2 1", ERR],
      answer: 0,
      explanation: {
        tr: `Tuple açılımı (unpacking) ile a = 1, b = 2 olur; print ikisini boşlukla yazar.`,
        en: `Tuple unpacking sets a = 1 and b = 2; print writes both separated by a space.`
      }
    },
    {
      code: `x = 5
print("big" if x > 3 else "small")`,
      options: ["big", "small", "True", ERR],
      answer: 0,
      explanation: {
        tr: `Koşullu ifade: x > 3 doğru olduğundan "big" seçilir.`,
        en: `Conditional expression: since x > 3 is true, "big" is chosen.`
      }
    },
    {
      code: `print(list(range(1, 4)))`,
      options: ["[1, 2, 3]", "[1, 2, 3, 4]", "[0, 1, 2]", ERR],
      answer: 0,
      explanation: {
        tr: `range(1, 4) 1'den başlar, 4'ü dahil etmez: 1, 2, 3.`,
        en: `range(1, 4) starts at 1 and stops before 4: 1, 2, 3.`
      }
    },
    {
      code: `print(max([4, 9, 2]))`,
      options: ["4", "9", "2", ERR],
      answer: 1,
      explanation: {
        tr: `max() listedeki en büyük değeri verir: 9.`,
        en: `max() returns the largest value in the list: 9.`
      }
    },
    {
      code: `d = {"a": 1}
d.update({"b": 2})
print(len(d))`,
      options: ["1", "2", "3", ERR],
      answer: 1,
      explanation: {
        tr: `update() yeni anahtar ekler; sözlükte 2 eleman olur.`,
        en: `update() adds the new key, so the dictionary has 2 items.`
      }
    },
    {
      code: `print([1, 2] * 2)`,
      options: ["[1, 2, 1, 2]", "[2, 4]", "[[1, 2], [1, 2]]", ERR],
      answer: 0,
      explanation: {
        tr: `Liste çarpımı elemanları değil listeyi tekrarlar: [1, 2, 1, 2].`,
        en: `List multiplication repeats the list itself: [1, 2, 1, 2].`
      }
    }
  ],

  advanced: [
    {
      code: `funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])`,
      options: ["[0, 1, 2]", "[2, 2, 2]", "[0, 0, 0]", ERR],
      answer: 1,
      explanation: {
        tr: `Lambda'lar i değişkenini çağrı anında okur (late binding). Döngü bittiğinde i = 2 olduğu için üç fonksiyon da 2 döndürür. Çözüm: lambda i=i: i yazmak.`,
        en: `Lambdas look up i at call time (late binding). When the loop ends i = 2, so all three functions return 2. Fix it with lambda i=i: i.`
      }
    },
    {
      code: `def f(x, lst=[]):
    lst.append(x)
    return lst
f(1)
print(f(2))`,
      options: ["[2]", "[1, 2]", "[1]", ERR],
      answer: 1,
      explanation: {
        tr: `Varsayılan liste fonksiyon tanımlanırken bir kez oluşturulur ve çağrılar arasında paylaşılır. İlk çağrı listeyi [1] yapar, ikinci çağrı aynı listeye 2 ekler → [1, 2]. Doğru kalıp: lst=None.`,
        en: `The default list is created once, when the function is defined, and shared across calls. The first call makes it [1] and the second appends 2 to the same list → [1, 2]. Correct pattern: lst=None.`
      }
    },
    {
      code: `x = 10
def f():
    print(x)
    x = 5
f()`,
      q: "run",
      options: ["10", "5", "UnboundLocalError", "None"],
      answer: 2,
      explanation: {
        tr: `Fonksiyon içinde x'e atama varsa, Python x'i yerel değişken kabul eder. print(x) atamadan önce çalıştığı için UnboundLocalError oluşur.`,
        en: `Because x is assigned inside the function, Python treats it as a local variable. print(x) runs before the assignment, so an UnboundLocalError is raised.`
      }
    },
    {
      code: `print(1 < 2 < 3)`,
      options: ["True", "False", ERR, "1"],
      answer: 0,
      explanation: {
        tr: `Python zincirleme karşılaştırmayı destekler. 1 < 2 < 3 ifadesi aslında (1 < 2) and (2 < 3) anlamına gelir → True.`,
        en: `Python supports chained comparisons. 1 < 2 < 3 means (1 < 2) and (2 < 3) → True.`
      }
    },
    {
      code: `a = [1, 2, 3]
print(a.pop())`,
      options: ["1", "3", "[1, 2]", ERR],
      answer: 1,
      explanation: {
        tr: `pop() son elemanı listeden çıkarır ve döndürür: 3. İlk elemanı çıkarmak için pop(0) kullanılır.`,
        en: `pop() removes and returns the last element: 3. Use pop(0) to remove the first one.`
      }
    },
    {
      code: `print(isinstance(True, int))`,
      options: ["True", "False", ERR, "None"],
      answer: 0,
      explanation: {
        tr: `bool, int'in alt sınıfıdır; True sayısal olarak 1 gibi davranır. Bu yüzden isinstance(True, int) True döner ve True + 1 = 2 olur.`,
        en: `bool is a subclass of int; True behaves like the number 1. That is why isinstance(True, int) is True and True + 1 = 2.`
      }
    },
    {
      code: `print(list(zip([1, 2], "ab")))`,
      options: ["[(1, 2), ('a', 'b')]", "[(1, 'a'), (2, 'b')]", "[1, 'a', 2, 'b']", ERR],
      answer: 1,
      explanation: {
        tr: `zip elemanları sırayla eşleştirip tuple üretir: (1, 'a') ve (2, 'b').`,
        en: `zip pairs the elements in order and produces tuples: (1, 'a') and (2, 'b').`
      }
    },
    {
      code: `g = (x * x for x in range(3))
print(next(g), sum(g))`,
      options: ["0 5", "0 9", "1 5", ERR],
      answer: 0,
      explanation: {
        tr: `next(g) ilk elemanı (0² = 0) tüketir. Kalan elemanlar 1² ve 2² olur; sum(g) bunları toplar → 1 + 4 = 5. Generator tek kullanımlıktır.`,
        en: `next(g) consumes the first element (0² = 0). The remaining elements are 1² and 2², and sum(g) adds them → 1 + 4 = 5. Generators can only be consumed once.`
      }
    },
    {
      code: `a = [1, 2]
b = [1, 2]
print(a == b, a is b)`,
      options: ["True True", "True False", "False True", "False False"],
      answer: 1,
      explanation: {
        tr: `== içerik eşitliğine bakar, is ise iki değişkenin aynı nesne olup olmadığına. İki farklı liste aynı içeriğe sahip olduğundan sırasıyla True ve False döner.`,
        en: `== checks value equality while is checks identity (whether they are the same object). Two different lists with the same contents give True and False.`
      }
    },
    {
      code: `def f(a, b, *, c):
    return a + b + c
print(f(1, 2, 3))`,
      q: "run",
      options: ["6", "TypeError", "(1, 2, 3)", "None"],
      answer: 1,
      explanation: {
        tr: `Yıldız (*) işaretinden sonraki parametreler yalnızca anahtar kelimeyle verilebilir. f(1, 2, 3) TypeError verir; doğrusu f(1, 2, c=3).`,
        en: `Parameters after the asterisk (*) can only be passed as keyword arguments. f(1, 2, 3) raises a TypeError; the correct call is f(1, 2, c=3).`
      }
    },
    {
      code: `print({1, 2} | {2, 3})`,
      options: ["{1, 2, 3}", "{2}", "{1, 3}", ERR],
      answer: 0,
      explanation: {
        tr: `| küme birleşimi operatörüdür. Ortak eleman (2) bir kez yer alır → {1, 2, 3}.`,
        en: `| is the set union operator. The shared element (2) appears only once → {1, 2, 3}.`
      }
    },
    {
      code: `s = "abc"
s[0] = "A"`,
      q: "run",
      options: ["\"Abc\"", "TypeError", "\"abc\"", "None"],
      answer: 1,
      explanation: {
        tr: `String'ler immutable'dır; indeksle atama yapılamaz. Yeni string oluşturmak gerekir: "A" + s[1:].`,
        en: `Strings are immutable; you cannot assign to an index. Build a new string instead: "A" + s[1:].`
      }
    },
    {
      code: `print(0.3 - 0.1)`,
      options: ["0.2", "0.19999999999999998", "0.1", ERR],
      answer: 1,
      explanation: {
        tr: `Float sayılar ikili sistemde kesin gösterilemez; 0.3 - 0.1 sonucu 0.2'ye çok yakın ama tam değildir. Bu yüzden float karşılaştırmalarında == risklidir.`,
        en: `Floats cannot be stored exactly in binary; 0.3 - 0.1 is very close to 0.2 but not exactly equal. That is why == is risky with floats.`
      }
    },
    {
      code: `print(max("python"))`,
      options: ["p", "y", "o", "n"],
      answer: 1,
      explanation: {
        tr: `max(), karakterleri Unicode kod numaralarına göre karşılaştırır. "python" içindeki en büyük harf y'dir (kodu 121). print() string'i tırnaksız yazar.`,
        en: `max() compares characters by their Unicode code points. The largest character in "python" is y (code 121). print() shows a string without quotes.`
      }
    },
    {
      code: `x = [[0] * 3] * 3
x[0][0] = 1
print(x)`,
      options: ["[[1, 0, 0], [0, 0, 0], [0, 0, 0]]", "[[1, 0, 0], [1, 0, 0], [1, 0, 0]]", "[[1, 1, 1], [1, 1, 1], [1, 1, 1]]", ERR],
      answer: 1,
      explanation: {
        tr: `Dıştaki * 3 yeni satırlar üretmez, aynı iç listeye üç referans koyar. Üç satır tek bir nesne olduğu için birini değiştirmek hepsini değiştirir. Doğru yol: [[0] * 3 for _ in range(3)].`,
        en: `The outer * 3 does not create new rows; it stores three references to the same inner list. All three rows are one object, so changing one changes all. The correct way: [[0] * 3 for _ in range(3)].`
      }
    },
    {
      code: `print(list(enumerate("ab")))`,
      options: ["[(0, 'a'), (1, 'b')]", "[(1, 'a'), (2, 'b')]", "[('a', 0), ('b', 1)]", ERR],
      answer: 0,
      explanation: {
        tr: `enumerate her elemanı indeksiyle birlikte tuple olarak verir; varsayılan başlangıç değeri 0'dır.`,
        en: `enumerate yields each element together with its index as a tuple; the default start is 0.`
      }
    },
    {
      code: `print(2 ** 3 ** 2)`,
      options: ["64", "512", "36", ERR],
      answer: 1,
      explanation: {
        tr: `** sağdan sola değerlendirilir: 3 ** 2 = 9, sonra 2 ** 9 = 512. 64 için (2 ** 3) ** 2 yazmak gerekir.`,
        en: `** is evaluated right to left: 3 ** 2 = 9, then 2 ** 9 = 512. You would need (2 ** 3) ** 2 for 64.`
      }
    },
    {
      code: `print([1, 2, 3, 4][::2])`,
      options: ["[1, 3]", "[2, 4]", "[1, 2]", "[4, 3]"],
      answer: 0,
      explanation: {
        tr: `[::2] baştan başlayıp ikişer atlar: indeks 0 ve 2 → [1, 3].`,
        en: `[::2] starts at the beginning and steps by two: indexes 0 and 2 → [1, 3].`
      }
    },
    {
      code: `def f():
    return
print(f())`,
      options: ["0", "None", ERR, "''"],
      answer: 1,
      explanation: {
        tr: `Değersiz return None döndürür; print(None) ekrana "None" yazar.`,
        en: `A bare return yields None; print(None) shows "None".`
      }
    },
    {
      code: `x = "5"
y = 5
print(x * 2, y * 2)`,
      options: ["55 10", "10 10", "55 55", ERR],
      answer: 0,
      explanation: {
        tr: `String çarpımı tekrarlar ("55"), sayı çarpımı çarpar (10).`,
        en: `String multiplication repeats ("55") while number multiplication multiplies (10).`
      }
    },
    {
      code: `def f(lst):
    lst = lst + [4]
x = [1, 2, 3]
f(x)
print(x)`,
      options: ["[1, 2, 3, 4]", "[1, 2, 3]", "[4]", ERR],
      answer: 1,
      explanation: {
        tr: `lst + [4] yeni bir liste oluşturur ve yalnızca yerel isme bağlanır; dıştaki liste değişmez. append kullanılsaydı değişirdi.`,
        en: `lst + [4] creates a new list bound only to the local name; the outer list is unchanged. Using append would have changed it.`
      }
    },
    {
      code: `a = (1, 2)
a += (3,)
print(a)`,
      options: ["(1, 2, 3)", "(1, 2)", ERR, "TypeError"],
      answer: 0,
      explanation: {
        tr: `tuple'da += yeni bir demet oluşturup a'yı ona bağlar; değiştirme değil yeniden atama olduğu için hata vermez.`,
        en: `+= on a tuple builds a new tuple and rebinds a; it works because it is not mutating the original tuple.`
      }
    },
    {
      code: `print(bool(" "), bool(""))`,
      options: ["True False", "False True", "False False", "True True"],
      answer: 0,
      explanation: {
        tr: `Boşluk içeren string truthy'dir; tamamen boş string falsy'dir.`,
        en: `A string containing a space is truthy while a completely empty string is falsy.`
      }
    },
    {
      code: `print([1, 2, 3].index(2))`,
      options: ["2", "1", "0", ERR],
      answer: 1,
      explanation: {
        tr: `index() değerin ilk bulunduğu konumun indeksini verir; 2 değeri indeks 1'dedir.`,
        en: `index() returns the position of the first match; the value 2 is at index 1.`
      }
    },
    {
      code: `def f(n):
    return [n] + f(n + 1) if n <= 3 else []
print(f(1))`,
      options: ["[1, 2, 3]", "[1, 2]", "[1, 2, 3, 4]", ERR],
      answer: 0,
      explanation: {
        tr: `n = 1, 2, 3 için [n] eklenir; n = 4'te koşul yanlış olur ve boş liste döner → [1] + [2] + [3] = [1, 2, 3].`,
        en: `The function prepends n for 1, 2 and 3; when n = 4 the condition is false and it returns an empty list → [1] + [2] + [3] = [1, 2, 3].`
      }
    },
    {
      code: `print(sum([1, 2, 3], 10))`,
      options: ["6", "16", "10", ERR],
      answer: 1,
      explanation: {
        tr: `sum(iterable, start) başlangıç değerini de ekler: 10 + 1 + 2 + 3 = 16.`,
        en: `sum(iterable, start) includes the starting value: 10 + 1 + 2 + 3 = 16.`
      }
    },
    {
      code: `def f(a, b):
    return a - b
print(f(b=1, a=3))`,
      options: ["2", "-2", "4", ERR],
      answer: 0,
      explanation: {
        tr: `Argümanlar isimle verildiği için sıra önemli değil: a = 3, b = 1 → 3 - 1 = 2.`,
        en: `Arguments are passed by name, so order does not matter: a = 3, b = 1 → 3 - 1 = 2.`
      }
    },
    {
      code: `print(0 == False)`,
      options: ["True", "False", "0", ERR],
      answer: 0,
      explanation: {
        tr: `Python'da False sayısal olarak 0'a eşittir; 0 == False → True.`,
        en: `In Python, False equals 0 numerically, so 0 == False is True.`
      }
    },
    {
      code: `print("abc".find("z"))`,
      options: ["-1", "0", "2", ERR],
      answer: 0,
      explanation: {
        tr: `find(), karakter bulunamazsa -1 döndürür.`,
        en: `find() returns -1 when the character is not found.`
      }
    },
    {
      code: `print(sum(x * 2 for x in [1, 2]))`,
      options: ["6", "3", "12", ERR],
      answer: 0,
      explanation: {
        tr: `Üreteç 2 ve 4 değerlerini üretir; sum bunları toplar: 6.`,
        en: `The generator yields 2 and 4; sum adds them: 6.`
      }
    },
    {
      code: `x = 1
def f():
    return x + 1
print(f())`,
      options: ["1", "2", ERR, "None"],
      answer: 1,
      explanation: {
        tr: `Fonksiyon içinde atama olmadığı için x global değişkenden okunur: 1 + 1 = 2.`,
        en: `Since x is not assigned inside the function, it is read from the global scope: 1 + 1 = 2.`
      }
    },
    {
      code: `print(7 % 4)`,
      options: ["3", "1", "1.75", "2"],
      answer: 0,
      explanation: {
        tr: `7'nin 4'e bölümünden kalan 3'tür.`,
        en: `The remainder of 7 divided by 4 is 3.`
      }
    },
    {
      code: `a, *b = [1, 2, 3]
print(b)`,
      options: ["[2, 3]", "[1, 2, 3]", "2", ERR],
      answer: 0,
      explanation: {
        tr: `Yıldızlı isim kalan tüm elemanları liste olarak toplar: [2, 3].`,
        en: `The starred name collects the remaining items into a list: [2, 3].`
      }
    },
    {
      code: `d = dict(a=1)
print(d["a"])`,
      options: ["1", "{'a': 1}", ERR, "None"],
      answer: 0,
      explanation: {
        tr: `dict(a=1) anahtar-değer çiftinden sözlük oluşturur; d["a"] → 1.`,
        en: `dict(a=1) builds a dictionary from keyword arguments; d["a"] → 1.`
      }
    },
    {
      code: `print(False or "x")`,
      options: ["x", "True", "False", ERR],
      answer: 0,
      explanation: {
        tr: `or operatörü ilk truthy değeri döndürür; False falsy olduğundan "x" döner.`,
        en: `or returns the first truthy value; since False is falsy, "x" is returned.`
      }
    },
    {
      code: `x = {1, 2}
x.add(3)
print(len(x))`,
      options: ["2", "3", "4", ERR],
      answer: 1,
      explanation: {
        tr: `add() kümeye eleman ekler; küme {1, 2, 3} olur ve len 3'tür.`,
        en: `add() inserts an element; the set becomes {1, 2, 3} and len is 3.`
      }
    },
    {
      code: `print(2.5 + 0.5)`,
      options: ["3", "3.0", "3.5", ERR],
      answer: 1,
      explanation: {
        tr: `İki float'ın toplamı float'tır: 3.0.`,
        en: `The sum of two floats is a float: 3.0.`
      }
    },
    {
      code: `print(all([1, 2]))`,
      options: ["True", "False", "2", ERR],
      answer: 0,
      explanation: {
        tr: `all() tüm elemanlar truthy ise True döner; 1 ve 2 truthy'dir.`,
        en: `all() returns True when every element is truthy; 1 and 2 are truthy.`
      }
    },
    {
      code: `class Dog:
    pass
d = Dog()
print(type(d).__name__)`,
      options: ["Dog", "object", "type", ERR],
      answer: 0,
      explanation: {
        tr: `d bir Dog nesnesidir; type(d).__name__ sınıfın adını verir: "Dog".`,
        en: `d is a Dog instance; type(d).__name__ returns the class name: "Dog".`
      }
    },
    {
      code: `name = "Py"
print(f"Hi {name}")`,
      options: ["Hi Py", "Hi {name}", "Hi name", ERR],
      answer: 0,
      explanation: {
        tr: `f-string süslü parantez içindeki değişkeni değeriyle değiştirir: "Hi Py".`,
        en: `An f-string replaces the expression in braces with its value: "Hi Py".`
      }
    }
  ],

  expert: [
    {
      code: `def f(n):
    if n <= 1:
        return n
    return f(n - 1) + f(n - 2)
print(f(6))`,
      options: ["5", "8", "13", ERR],
      answer: 1,
      explanation: {
        tr: `Fonksiyon Fibonacci dizisini üretir: f(0) = 0, f(1) = 1 ve her adım önceki iki değerin toplamıdır. Dizi 0, 1, 1, 2, 3, 5, 8... olduğundan f(6) = 8'dir.`,
        en: `The function generates the Fibonacci sequence: f(0) = 0, f(1) = 1, and each step is the sum of the previous two. The sequence is 0, 1, 1, 2, 3, 5, 8..., so f(6) = 8.`
      }
    },
    {
      code: `print([x if x % 2 else -x for x in range(5)])`,
      options: ["[0, -1, 2, -3, 4]", "[0, 1, -2, 3, -4]", "[1, -2, 3, -4, 5]", ERR],
      answer: 1,
      explanation: {
        tr: `Koşullu ifade x if x % 2 else -x: tek sayılar olduğu gibi kalır, çift sayılar negatiflenir. 0'ın negatifi de 0'dır → [0, 1, -2, 3, -4].`,
        en: `Conditional expression x if x % 2 else -x: odd numbers stay the same and even numbers are negated. The negation of 0 is still 0 → [0, 1, -2, 3, -4].`
      }
    },
    {
      code: `x = [1, 2, 3]
print(x[True] + x[False])`,
      options: ["3", "2", "4", ERR],
      answer: 0,
      explanation: {
        tr: `bool değerler int gibi kullanılabilir: True = 1, False = 0. x[True] + x[False] → x[1] + x[0] = 2 + 1 = 3.`,
        en: `Booleans can be used as ints: True = 1 and False = 0. x[True] + x[False] → x[1] + x[0] = 2 + 1 = 3.`
      }
    },
    {
      code: `print(sorted([1, 2, 3], reverse=True)[-1])`,
      options: ["1", "3", "2", ERR],
      answer: 0,
      explanation: {
        tr: `sorted(..., reverse=True) → [3, 2, 1]. [-1] son elemanı verir: 1, yani listenin en küçük değeri.`,
        en: `sorted(..., reverse=True) gives [3, 2, 1]. [-1] returns the last element: 1, the smallest value in the list.`
      }
    },
    {
      code: `def foo():
    try:
        return 1
    finally:
        print("B")
print(foo())`,
      q: "screen",
      options: [{ tr: "Önce B, sonra 1", en: "B first, then 1" }, { tr: "Önce 1, sonra B", en: "1 first, then B" }, { tr: "Sadece 1", en: "Only 1" }, ERR],
      answer: 0,
      skipAuto: true,
      explanation: {
        tr: `finally bloğu return gerçekleşmeden önce çalışır. Önce "B" yazdırılır, ardından dönüş değeri olan 1 ekrana basılır.`,
        en: `The finally block runs before the return completes. It prints "B", then the return value 1 is printed.`
      }
    },
    {
      code: `print(list(map(lambda x: x + 1, filter(lambda x: x % 2 == 0, range(6)))))`,
      options: ["[1, 3, 5]", "[0, 2, 4]", "[1, 2, 3, 4, 5]", "[2, 4, 6]"],
      answer: 0,
      explanation: {
        tr: `filter çift sayıları seçer (0, 2, 4); map her birine 1 ekler → [1, 3, 5].`,
        en: `filter selects the even numbers (0, 2, 4); map adds 1 to each → [1, 3, 5].`
      }
    },
    {
      code: `class A:
    def hi(self): return "A"
class B(A):
    def hi(self): return "B"
class C(A):
    def hi(self): return "C"
class D(B, C):
    pass
print(D().hi())`,
      options: ["A", "B", "C", ERR],
      answer: 1,
      explanation: {
        tr: `D'nin yöntem arama sırası (MRO) D → B → C → A şeklindedir. İlk bulunan hi() B'de tanımlı olduğu için "B" döner.`,
        en: `The method resolution order (MRO) of D is D → B → C → A. The first hi() found is B's, so "B" is returned.`
      }
    },
    {
      code: `print(1 == True + 1)`,
      options: ["True", "False", "2", ERR],
      answer: 1,
      explanation: {
        tr: `True sayısal olarak 1'dir; önce toplama yapılır: True + 1 = 2. 1 == 2 ifadesi False verir.`,
        en: `True is numerically 1, and the addition happens first: True + 1 = 2. The expression 1 == 2 is False.`
      }
    },
    {
      code: `x = 5
x = x + 1 if x > 3 else x - 1
print(x)`,
      options: ["4", "5", "6", ERR],
      answer: 2,
      explanation: {
        tr: `Koşullu ifade x > 3 doğru olduğu için x + 1 seçer: 5 + 1 = 6 atanır.`,
        en: `Since x > 3 is True, the conditional expression picks x + 1: 5 + 1 = 6.`
      }
    },
    {
      code: `print(~5)`,
      options: ["-5", "-6", "4", "6"],
      answer: 1,
      explanation: {
        tr: `~ bit düzeyinde DEĞİL operatörüdür ve ~x = -(x + 1) kuralına uyar: ~5 = -6.`,
        en: `~ is the bitwise NOT operator and follows the rule ~x = -(x + 1): ~5 = -6.`
      }
    },
    {
      code: `print(5 // 2, -5 // 2, -5 % 2)`,
      options: ["2 -3 1", "2 -2 -1", "2 -3 -1", "2 3 1"],
      answer: 0,
      explanation: {
        tr: `// tabana yuvarlar: -5 // 2 = -3'tür (-2.5'in tabanı). % ise bölenin işaretini alır: -5 = 2 * (-3) + 1 olduğundan -5 % 2 = 1. Çıktı: "2 -3 1".`,
        en: `// rounds down: -5 // 2 = -3 (the floor of -2.5). % takes the sign of the divisor: since -5 = 2 * (-3) + 1, -5 % 2 = 1. Output: "2 -3 1".`
      }
    },
    {
      code: `d = {}
print(d.setdefault("a", []).append(1))`,
      options: ["[1]", "None", "1", ERR],
      answer: 1,
      explanation: {
        tr: `setdefault("a", []) anahtarı oluşturup listeyi döndürür; append() listeyi yerinde değiştirir ama geriye None döndürür. Bu yüzden ekrana None yazılır.`,
        en: `setdefault("a", []) creates the key, stores the list and returns it; append() modifies the list in place but returns None. So None is printed.`
      }
    },
    {
      code: `class Counter:
    count = 0
    def __init__(self):
        Counter.count += 1
Counter()
Counter()
print(Counter.count)`,
      options: ["0", "1", "2", ERR],
      answer: 2,
      explanation: {
        tr: `count bir sınıf değişkenidir ve her nesne oluşturulduğunda __init__ içinden artırılır. İki nesne oluşturulduğu için değer 2 olur.`,
        en: `count is a class variable and it is incremented through __init__ each time an object is created. Two objects → 2.`
      }
    },
    {
      code: `x = [3, 1, 4, 1, 5]
x.remove(1)
print(x)`,
      options: ["[3, 4, 5]", "[3, 4, 1, 5]", "[3, 1, 4, 5]", ERR],
      answer: 1,
      explanation: {
        tr: `remove(1) yalnızca ilk eşleşen elemanı siler. Listede kalan diğer 1 yerinde durur → [3, 4, 1, 5].`,
        en: `remove(1) deletes only the first matching element. The other 1 stays in the list → [3, 4, 1, 5].`
      }
    },
    {
      code: `try:
    print(1 / 0)
except ZeroDivisionError:
    print("X")
finally:
    print("Y")`,
      q: "screen",
      options: [{ tr: "Önce X, sonra Y", en: "X first, then Y" }, { tr: "Önce Y, sonra X", en: "Y first, then X" }, { tr: "Sadece X", en: "Only X" }, { tr: "Hata verir, program çöker", en: "Raises an error and the program crashes" }],
      answer: 0,
      skipAuto: true,
      explanation: {
        tr: `1 / 0 ZeroDivisionError fırlatır; except bloğu "X" yazar, ardından finally bloğu her durumda çalışıp "Y" yazar.`,
        en: `1 / 0 raises a ZeroDivisionError; the except block prints "X", then the finally block always runs and prints "Y".`
      }
    },
    {
      code: `print([i for i in "hello" if i not in "lo"])`,
      options: ["['h', 'e']", "['h', 'e', 'l', 'l', 'o']", "['l', 'o']", ERR],
      answer: 0,
      explanation: {
        tr: `Koşul, "lo" içinde bulunmayan karakterleri seçer. "hello" harflerinden "lo" dışında kalanlar: 'h' ve 'e'.`,
        en: `The condition keeps the characters that are not in "lo". From the letters of "hello", the ones outside "lo" are 'h' and 'e'.`
      }
    },
    {
      code: `x = [1, 2, 3]
print(x[-1:-4:-1])`,
      options: ["[3, 2, 1]", "[1, 2, 3]", "[]", ERR],
      answer: 0,
      explanation: {
        tr: `Negatif adımla dilimleme sondan başa ilerler: indeks -1, -2, -3 → [3, 2, 1].`,
        en: `With a negative step the slice walks from the end backwards: indexes -1, -2, -3 → [3, 2, 1].`
      }
    },
    {
      code: `def f(a, b=[]):
    b = b + [a]
    return b
print(f(1), f(2))`,
      options: ["[1] [2]", "[1] [1, 2]", "[1, 2] [1, 2]", ERR],
      answer: 0,
      explanation: {
        tr: `b = b + [a] yeni bir liste oluşturur; varsayılan liste hiç büyümez. Bu yüzden her çağrı yalnızca kendi elemanını içerir. b.append(a) olsaydı paylaşılan liste büyürdü.`,
        en: `b = b + [a] creates a new list, so the default list never grows. Each call keeps only its own element. Using b.append(a) would grow the shared default list.`
      }
    },
    {
      code: `print(sorted(["banana", "apple", "cherry"], key=len))`,
      options: ["['apple', 'banana', 'cherry']", "['banana', 'cherry', 'apple']", "['apple', 'cherry', 'banana']", ERR],
      answer: 0,
      explanation: {
        tr: `key=len uzunluğa göre sıralar. apple 5 harf; banana ve cherry 6 harftir, eşitlikte özgün sıra korunur → ['apple', 'banana', 'cherry'].`,
        en: `key=len sorts by length. apple has 5 letters; banana and cherry both have 6 and keep their original order → ['apple', 'banana', 'cherry'].`
      }
    },
    {
      code: `class A:
    x = 1
class B(A):
    pass
B.x = 2
print(A.x)`,
      options: ["1", "2", ERR, "None"],
      answer: 0,
      explanation: {
        tr: `B.x = 2 üst sınıfı değiştirmez; B üzerinde yeni bir sınıf özniteliği oluşturur. A.x hâlâ 1'dir.`,
        en: `B.x = 2 does not modify the parent class; it creates a new class attribute on B. A.x is still 1.`
      }
    },
    {
      code: `print(list(range(5, 0, -2)))`,
      options: ["[5, 3, 1]", "[5, 4, 3, 2, 1]", "[4, 2, 0]", ERR],
      answer: 0,
      explanation: {
        tr: `5'ten başlar, 2 azalarak ilerler ve 0'ı dahil etmez → 5, 3, 1.`,
        en: `Starts at 5, steps down by 2 and stops before 0 → 5, 3, 1.`
      }
    },
    {
      code: `def f(x):
    yield x
    yield x * 2
print(list(f(3)))`,
      options: ["[3, 6]", "[3, 3, 6]", "6", ERR],
      answer: 0,
      explanation: {
        tr: `Fonksiyon iki değer üreten bir generator'dır; list() tüm değerleri toplar: [3, 6].`,
        en: `The function is a generator yielding two values; list() collects them: [3, 6].`
      }
    },
    {
      code: `a = [1, 2, 3]
b = a
a = a + [4]
print(b)`,
      options: ["[1, 2, 3]", "[1, 2, 3, 4]", "[4]", ERR],
      answer: 0,
      explanation: {
        tr: `a = a + [4] yeni bir liste oluşturup a'yı ona bağlar; b hâlâ eski listeyi gösterir. a.append(4) olsaydı b de değişirdi.`,
        en: `a = a + [4] creates a new list and rebinds a; b still points to the old list. a.append(4) would have changed b as well.`
      }
    },
    {
      code: `print(all([True, 1, "a"]), any([0, "", False]))`,
      options: ["True False", "False True", "True True", "False False"],
      answer: 0,
      explanation: {
        tr: `all() tüm değerler truthy ise True döner. any() en az bir truthy arar; buradaki değerlerin hepsi falsy → False.`,
        en: `all() is True when everything is truthy. any() requires at least one truthy value; here all are falsy → False.`
      }
    },
    {
      code: `d = {1: "a", True: "b"}
print(len(d))`,
      options: ["1", "2", "0", ERR],
      answer: 0,
      explanation: {
        tr: `Python'da 1 ve True aynı hash değerine sahiptir ve eşit sayılır; bu yüzden ikinci anahtar birincisini günceller ve sözlükte tek eleman kalır.`,
        en: `In Python 1 and True have the same hash and compare equal, so the second key updates the first and the dictionary keeps a single item.`
      }
    },
    {
      code: `def f():
    try:
        return "try"
    finally:
        return "finally"
print(f())`,
      options: ["try", "finally", ERR, "None"],
      answer: 1,
      explanation: {
        tr: `finally bloğundaki return, try bloğundakine üstün gelir; bu yüzden "finally" döner. İyi bir pratik değildir.`,
        en: `A return inside finally overrides the return from try, so "finally" is returned. This is why it is considered bad practice.`
      }
    },
    {
      code: `print(-2 ** 2)`,
      options: ["4", "-4", "0", ERR],
      answer: 1,
      explanation: {
        tr: `Üs alma tekli eksiden önce gelir: -(2 ** 2) = -(4) = -4.`,
        en: `Exponentiation binds tighter than unary minus: -(2 ** 2) = -4.`
      }
    },
    {
      code: `print([1, 2, 3][::-1][0])`,
      options: ["3", "1", "2", ERR],
      answer: 0,
      explanation: {
        tr: `[::-1] listeyi ters çevirir: [3, 2, 1]; [0] ilk elemanı verir: 3.`,
        en: `[::-1] reverses the list to [3, 2, 1]; [0] returns the first element: 3.`
      }
    },
    {
      code: `d = {"a": 1}
print("a" in d, 1 in d)`,
      options: ["True False", "True True", "False False", "False True"],
      answer: 0,
      explanation: {
        tr: `in operatörü sözlükte anahtarlara bakar; "a" anahtar, 1 ise değerdir → True False.`,
        en: `The in operator checks keys, not values: "a" is a key, 1 is a value → True False.`
      }
    },
    {
      code: `import copy
a = [[1]]
b = copy.deepcopy(a)
a[0][0] = 9
print(b)`,
      options: ["[[1]]", "[[9]]", "[[1], [9]]", ERR],
      answer: 0,
      explanation: {
        tr: `deepcopy iç içe nesneleri de kopyalar; a'yı değiştirmek b'yi etkilemez: [[1]].`,
        en: `deepcopy copies nested objects too; changing a does not affect b: [[1]].`
      }
    },
    {
      code: `def outer():
    x = 1
    def inner():
        return x + 1
    return inner
print(outer()())`,
      options: ["1", "2", ERR, "None"],
      answer: 1,
      explanation: {
        tr: `inner, x değişkenini kapatma (closure) olarak yakalar; outer()() → 2.`,
        en: `inner closes over x; outer()() → 2.`
      }
    },
    {
      code: `try:
    int("a")
except ValueError:
    print("V")`,
      options: ["V", "a", "ValueError", ERR],
      answer: 0,
      explanation: {
        tr: `int("a") ValueError fırlatır; except bloğu "V" yazar.`,
        en: `int("a") raises a ValueError; the except block prints "V".`
      }
    },
    {
      code: `def g():
    for i in range(3):
        yield i * 10
print(list(g()))`,
      options: ["[0, 10, 20]", "[0, 1, 2]", "[10, 20, 30]", ERR],
      answer: 0,
      explanation: {
        tr: `Generator 0, 10 ve 20 üretir; list() hepsini toplar.`,
        en: `The generator yields 0, 10 and 20; list() collects them.`
      }
    },
    {
      code: `class A:
    def hi(self):
        return "A"
class B(A):
    def hi(self):
        return super().hi() + "B"
print(B().hi())`,
      options: ["AB", "A", "B", ERR],
      answer: 0,
      explanation: {
        tr: `super().hi() üst sınıfın metodunu çağırır: "A" + "B" = "AB".`,
        en: `super().hi() calls the parent method: "A" + "B" = "AB".`
      }
    },
    {
      code: `print(1 < 2 == True)`,
      options: ["True", "False", "2", ERR],
      answer: 1,
      explanation: {
        tr: `Zincir: (1 < 2) and (2 == True). 2 == True yanlış olduğundan sonuç False.`,
        en: `Chained: (1 < 2) and (2 == True). Since 2 == True is false, the result is False.`
      }
    },
    {
      code: `print(6 & 3)`,
      options: ["2", "3", "7", "18"],
      answer: 0,
      explanation: {
        tr: `& bit düzeyinde VE'dir: 110 & 011 = 010 = 2.`,
        en: `& is bitwise AND: 110 & 011 = 010 = 2.`
      }
    },
    {
      code: `print({x: x ** 2 for x in range(2)})`,
      options: ["{0: 0, 1: 1}", "[0, 1]", "{0, 1}", ERR],
      answer: 0,
      explanation: {
        tr: `Sözlük üreteci x → x² eşlemesi kurar: {0: 0, 1: 1}.`,
        en: `The dict comprehension maps x → x²: {0: 0, 1: 1}.`
      }
    },
    {
      code: `print([x + y for x in [1] for y in [10, 20]])`,
      options: ["[11, 21]", "[1, 10, 20]", "[11, 12]", ERR],
      answer: 0,
      explanation: {
        tr: `İç içe döngü: x = 1 sabit; 1 + 10 = 11 ve 1 + 20 = 21.`,
        en: `Nested loops: x = 1; 1 + 10 = 11 and 1 + 20 = 21.`
      }
    },
    {
      code: `def outer():
    x = 0
    def inner():
        nonlocal x
        x += 1
        return x
    inner()
    return x
print(outer())`,
      options: ["0", "1", "2", ERR],
      answer: 1,
      explanation: {
        tr: `nonlocal, dıştaki x'i değiştirmeyi sağlar; inner() x'i 1 yapar ve outer 1 döndürür.`,
        en: `nonlocal lets inner modify the outer x; after inner() the value is 1.`
      }
    },
    {
      code: `print(chr(65))`,
      options: ["A", "65", "B", ERR],
      answer: 0,
      explanation: {
        tr: `chr() Unicode kod noktasını karaktere çevirir: 65 → "A".`,
        en: `chr() converts a code point to a character: 65 → "A".`
      }
    }
  ]
};

const TOPIC_LABELS = {
  "variables": { tr: "Değişkenler", en: "Variables" },
  "strings": { tr: "String'ler", en: "Strings" },
  "lists": { tr: "Listeler", en: "Lists" },
  "tuples": { tr: "Demetler", en: "Tuples" },
  "dicts": { tr: "Sözlükler", en: "Dictionaries" },
  "sets": { tr: "Kümeler", en: "Sets" },
  "types": { tr: "Tipler ve Doğruluk", en: "Types and Truthiness" },
  "operators": { tr: "Operatörler", en: "Operators" },
  "floats": { tr: "Ondalık Sayılar", en: "Floats" },
  "conditions": { tr: "Koşullar", en: "Conditions" },
  "loops": { tr: "Döngüler", en: "Loops" },
  "functions": { tr: "Fonksiyonlar", en: "Functions" },
  "scope": { tr: "Kapsam", en: "Scope" },
  "references": { tr: "Referanslar", en: "References" },
  "classes": { tr: "Sınıflar", en: "Classes" },
  "errors": { tr: "Hata Yönetimi", en: "Error Handling" },
  "generators": { tr: "Generator'lar", en: "Generators" },
  "builtins": { tr: "Gömülü Fonksiyonlar", en: "Built-in Functions" }
};

const TOPICS = {
  beginner: ["strings", "types", "builtins", "operators", "types", "lists", "strings", "operators", "conditions", "loops", "strings", "tuples", "operators", "types", "types", "strings", "operators", "operators", "types", "types", "strings", "operators", "lists", "types", "builtins", "variables", "strings", "operators", "types", "lists", "conditions", "strings", "loops", "builtins", "tuples", "dicts", "types", "strings", "conditions"],
  intermediate: ["lists", "strings", "references", "floats", "sets", "lists", "functions", "builtins", "tuples", "references", "types", "strings", "dicts", "loops", "strings", "lists", "types", "strings", "lists", "dicts", "strings", "tuples", "operators", "strings", "builtins", "floats", "lists", "lists", "strings", "dicts", "sets", "functions", "lists", "strings", "types", "tuples", "conditions", "loops", "builtins", "dicts", "lists"],
  advanced: ["functions", "functions", "scope", "conditions", "lists", "types", "builtins", "generators", "references", "functions", "sets", "strings", "floats", "builtins", "references", "builtins", "operators", "lists", "functions", "types", "references", "tuples", "types", "lists", "functions", "builtins", "functions", "types", "strings", "generators", "scope", "operators", "lists", "dicts", "conditions", "sets", "floats", "builtins", "classes", "strings"],
  expert: ["functions", "lists", "types", "builtins", "errors", "builtins", "classes", "types", "conditions", "operators", "operators", "dicts", "classes", "lists", "errors", "lists", "lists", "functions", "builtins", "classes", "loops", "generators", "references", "builtins", "dicts", "errors", "operators", "lists", "dicts", "references", "functions", "errors", "generators", "classes", "types", "operators", "dicts", "lists", "scope", "builtins"]
};
