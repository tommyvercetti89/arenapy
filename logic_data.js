// Mantık Testi verisi.
// Her kavramın iki "ikiz" sorusu vardır: aynı fikir, farklı yüz. Ezber birini çözer, mantık ikisini de.
// skill: trace (izleme), reverse (tersine düşünme), general (genelleme), cause (neden), equiv (denklik)
// Her cevap tests/test_data.py içinde gerçek Python ile doğrulanır.

const tx = (tr, en) => ({ tr, en });

const LOGIC_SKILLS = {
  trace: tx("Adım adım izleme", "Step-by-step tracing"),
  reverse: tx("Sonuçtan geriye gitme", "Working backwards"),
  general: tx("Genelleme", "Generalizing"),
  cause: tx("Nedeni açıklama", "Explaining the cause"),
  equiv: tx("Denklik ve onarım", "Equivalence and repair")
};

const ASK_OUTPUT = tx("Bu kod ne yazdırır?", "What does this code print?");

const LOGIC_CONCEPTS = [
  {
    id: "short_circuit",
    chapter: "conditions",
    title: tx("and / or ne döndürür?", "What do and / or return?"),
    twins: [
      {
        skill: "trace",
        code: `def f(x):
    print(x, end=" ")
    return x

print(f(0) or f(3) and f(0) or f(7))`,
        ask: ASK_OUTPUT,
        options: ["0 3 0 7 7", "0 3 0 7 True", "0 3 7 7", "0 7 7"],
        answer: 0,
        why: tx("and, or'dan önce gruplanır: f(0) or (f(3) and f(0)) or f(7). 0 yanlış sayılır, parantez içi 3 ve 0'ı dener ve 0 verir, sıra f(7)'ye gelir. or, True değil kararı veren değerin kendisini döndürür: 7.", "and binds tighter than or: f(0) or (f(3) and f(0)) or f(7). 0 is falsy, the group tries 3 then 0 and gives 0, so f(7) runs. or returns the deciding value itself, 7, not True.")
      },
      {
        skill: "reverse",
        code: `r = a and b
print(r == [])   # True`,
        ask: tx("r boş liste çıktı. a ve b hangisi OLAMAZ?", "r turned out to be an empty list. Which pair is IMPOSSIBLE?"),
        options: ["a = 0, b = []", "a = [], b = 0", "a = 5, b = []", "a = [], b = 5"],
        answer: 0,
        why: tx("and soldan ilk yanlış değeri döndürür. a = 0 ise r doğrudan 0 olur, b'ye hiç bakılmaz. Diğer üç çiftte karar veren değer boş listedir.", "and returns the first falsy value from the left. With a = 0, r is 0 and b is never looked at. In the other three pairs the deciding value is the empty list.")
      }
    ]
  },
  {
    id: "default_arg",
    chapter: "functions",
    title: tx("Varsayılan parametre", "Default parameters"),
    twins: [
      {
        skill: "trace",
        code: `def add(x, box=[]):
    box = box + [x]
    return box

add(1)
add(2)
print(add(3))`,
        ask: ASK_OUTPUT,
        options: ["[1, 2, 3]", "[3]", "[2, 3]", "[]"],
        answer: 1,
        why: tx("box + [x] her seferinde yeni bir liste üretir ve box adını ona bağlar. Paylaşılan varsayılan liste hep boş kalır. Ünlü [1, 2, 3] tuzağı ancak liste yerinde değiştirilirse çalışır.", "box + [x] builds a new list and rebinds box to it. The shared default list stays empty. The famous [1, 2, 3] trap needs the list to be changed in place.")
      },
      {
        skill: "equiv",
        code: `def add(x, box=[]):
    ________
    return box

add(1)
add(2)
print(add(3))   # [1, 2, 3]`,
        ask: tx("Çıktının [1, 2, 3] olması için boşluğa hangisi gelmeli?", "Which line makes the output [1, 2, 3]?"),
        options: ["box = [*box, x]", "box = box.copy() + [x]", "box += [x]", "box = box + [x]"],
        answer: 2,
        why: tx("Listelerde += nesneyi yerinde büyütür, yani fonksiyona ait tek varsayılan liste değişir. Diğer üçü yeni liste kurduğu için her çağrı sıfırdan başlar.", "For lists, += grows the object in place, so the function's single default list changes. The other three build a new list, so every call starts fresh.")
      }
    ]
  },
  {
    id: "late_binding",
    chapter: "functions",
    title: tx("İsim ne zaman okunur?", "When is a name read?"),
    twins: [
      {
        skill: "trace",
        code: `fs = []
for i in range(3):
    fs.append(lambda n, i=i: n + i)

print([f(10) for f in fs])`,
        ask: ASK_OUTPUT,
        options: ["[12, 12, 12]", "[10, 11, 12]", "[10, 10, 10]", "[13, 13, 13]"],
        answer: 1,
        why: tx("i=i varsayılanı, lambda oluşturulduğu anda hesaplanıp saklanır. Her fonksiyon kendi 0, 1, 2 değerini taşır. i=i olmasaydı hepsi döngü sonundaki 2'yi okur ve 12 verirdi.", "The default i=i is evaluated and stored when the lambda is created, so each function carries its own 0, 1, 2. Without it, all would read the final 2 and give 12.")
      },
      {
        skill: "cause",
        code: `x = 1
f = lambda: x
g = lambda x=x: x
x = 3
print(f(), g())   # 3 1`,
        ask: tx("f() 3, g() 1 verdi. Fark neden?", "f() gave 3 and g() gave 1. Why the difference?"),
        options: [
          tx("Gövdedeki isim çağrıda, varsayılan değer tanımda okunur", "Names in the body are read at call time, defaults at definition time"),
          tx("g sonra tanımlandığı için eski x'i kopyaladı", "g was defined later, so it copied the old x"),
          tx("f global değişkeni değiştirebilir, g değiştiremez", "f can modify the global variable, g cannot"),
          tx("lambda, parametresi olan her ismi sabit yapar", "lambda turns every parameter into a constant")
        ],
        answer: 0,
        why: tx("f'nin gövdesindeki x her çağrıda yeniden aranır ve o anki 3 bulunur. g'nin x=x varsayılanı ise tanım satırı çalışırken 1 olarak saklanmıştır.", "The x in f's body is looked up at every call and finds the current 3. g's default x=x was stored as 1 when the definition line ran.")
      }
    ]
  },
  {
    id: "alias_argument",
    chapter: "lists",
    title: tx("Fonksiyona liste vermek", "Passing a list to a function"),
    twins: [
      {
        skill: "trace",
        code: `def f(a):
    a.append(4)
    a = [0]
    a.append(5)

x = [1]
f(x)
print(x)`,
        ask: ASK_OUTPUT,
        options: ["[1]", "[0, 5]", "[1, 4]", "[1, 4, 5]"],
        answer: 2,
        why: tx("İlk append dışarıdaki listeye dokunur. a = [0] ise yalnızca fonksiyonun içindeki a adını yeni bir listeye taşır; sonraki append o yeni listeye gider.", "The first append touches the outer list. a = [0] only moves the local name a to a new list, and the next append goes there.")
      },
      {
        skill: "general",
        code: `def main():
    x = [1, 2]
    f(x)
    print(x)`,
        ask: tx("f sıradan bir fonksiyon ama içini görmüyorsun. main() hangisini ASLA yazdıramaz?", "f is an ordinary function you cannot see. Which one can main() NEVER print?"),
        options: ["[]", "[1, 2]", "[9, 9, 9]", "(1, 2)"],
        answer: 3,
        why: tx("f, x'in gösterdiği listeyi boşaltabilir, doldurabilir ya da hiç dokunmaz. Ama main içindeki x adını başka bir nesneye bağlayamaz, bu yüzden x bir liste olarak kalır.", "f can empty the list x refers to, fill it or leave it alone. It cannot rebind the name x inside main, so x remains a list.")
      }
    ]
  },
  {
    id: "slicing",
    chapter: "strings",
    title: tx("Dilimlemenin sınırları", "The edges of a slice"),
    twins: [
      {
        skill: "reverse",
        code: `s = "abcdef"
print(s[____])   # edc`,
        ask: tx("Çıktının edc olması için boşluğa ne gelmeli?", "What goes in the blank to print edc?"),
        options: ["2:5:-1", "4:2:-1", "4:1:-1", "5:2:-1"],
        answer: 2,
        why: tx("Adım -1 iken başlangıç yine dahil, bitiş yine hariçtir: 4, 3, 2 alınır, 1'de durulur. 2:5:-1 ise geriye giderken ileride bir bitiş aradığı için boş string verir.", "With step -1 the start is still included and the stop still excluded: 4, 3, 2, stopping at 1. 2:5:-1 walks backwards towards a stop that lies ahead, so it is empty.")
      },
      {
        skill: "general",
        code: tx("# s: herhangi bir string\n# n: herhangi bir tam sayı", "# s: any string\n# n: any integer"),
        ask: tx("Hangisi her s ve her n için True olur?", "Which one is True for every s and every n?"),
        options: ["len(s[:n]) == n", "s[:n] + s[n:] == s", "s[n:] == s[-n:]", "s[n] == s[n:][0]"],
        answer: 1,
        why: tx("Dilimler sınırı aşınca hata vermez, kırpılır. Kesim noktası nerede olursa olsun iki parça birleşince s geri gelir, n negatifken de. Diğerleri n çok büyük, sıfır ya da negatif olunca bozulur.", "Slices never fail past the edge, they are clipped. Wherever the cut falls, the two parts rebuild s, even for negative n. The others break for large, zero or negative n.")
      }
    ]
  },
  {
    id: "nested_list",
    chapter: "lists",
    title: tx("Liste içinde liste", "Lists inside lists"),
    twins: [
      {
        skill: "trace",
        code: `g = [[0] * 2] * 2
g[0] = [5, 5]
g[1][0] = 1
print(g)`,
        ask: ASK_OUTPUT,
        options: ["[[1, 5], [1, 5]]", "[[5, 5], [1, 0]]", "[[1, 0], [1, 0]]", "[[5, 5], [5, 5]]"],
        answer: 1,
        why: tx("Başta iki satır aynı nesnedir, ama g[0] = [5, 5] ilk satıra yepyeni bir liste koyar ve ortaklık biter. g[1][0] = 1 artık yalnızca eski listeyi değiştirir.", "Both rows start as one object, but g[0] = [5, 5] puts a brand new list in the first slot and the sharing ends. g[1][0] = 1 now changes only the old list.")
      },
      {
        skill: "general",
        code: `a = [[0] * 3 for _ in range(4)]
b = [[0] * 3] * 4`,
        ask: tx("Atamalar bitince a ile b'nin içinde, dış listeler dahil, toplam kaç ayrı liste nesnesi var?", "After both lines, how many distinct list objects do a and b hold in total, outer lists included?"),
        options: ["10", "8", "7", "2"],
        answer: 2,
        why: tx("a: 1 dış liste ve döngünün ürettiği 4 ayrı satır, 5 eder. b: 1 dış liste ve dört kez gösterilen tek satır, 2 eder. Toplam 7.", "a: 1 outer list plus 4 separate rows made by the loop, that is 5. b: 1 outer list plus a single row referenced four times, that is 2. Total 7.")
      }
    ]
  },
  {
    id: "generator",
    chapter: "loops",
    title: tx("Üreteçler tembeldir", "Generators are lazy"),
    twins: [
      {
        skill: "trace",
        code: `g = (n * n for n in range(4))
print(4 in g, list(g))`,
        ask: ASK_OUTPUT,
        options: ["True [0, 1, 4, 9]", "True [9]", "True []", "False [9]"],
        answer: 1,
        why: tx("4 in g, 4'ü bulana kadar 0, 1 ve 4'ü tüketir ve orada durur. list(g) kaldığı yerden devam eder, geriye bir tek 9 vardır.", "4 in g consumes 0, 1 and 4 until it finds a match, then stops. list(g) continues from there and only 9 is left.")
      },
      {
        skill: "cause",
        code: `data = [1, 2]
g = (x * m for x in data)
m = 10
data = [5, 6]
print(list(g))   # [10, 20]`,
        ask: tx("Çıktı neden [10, 20]?", "Why is the output [10, 20]?"),
        options: [
          tx("Bütün sonuçlar g satırında hesaplanıp saklandı", "All results were computed and stored on the g line"),
          tx("data g kurulurken, m ise eleman üretilirken okunur", "data is read when g is created, m when an element is produced"),
          tx("İki isim de list(g) çalışınca okunur", "Both names are read when list(g) runs"),
          tx("Parantez içinde isimler hiç değişmez", "Names never change inside parentheses")
        ],
        answer: 1,
        why: tx("En dıştaki for'un kaynağı üreteç kurulurken alınır, bu yüzden eski [1, 2] kullanılır. x * m ise eleman istendiğinde hesaplanır. Zaten g satırında m henüz yoktu; her şey orada hesaplansaydı NameError çıkardı.", "The source of the outermost for is taken when the generator is created, so the old [1, 2] is used. x * m is computed on demand. m did not exist on the g line, so eager evaluation would have raised NameError.")
      }
    ]
  },
  {
    id: "chained_compare",
    chapter: "conditions",
    title: tx("Zincir karşılaştırma", "Chained comparisons"),
    twins: [
      {
        skill: "trace",
        code: `print(3 > 2 == True, (3 > 2) == True)`,
        ask: ASK_OUTPUT,
        options: ["True True", "False False", "True False", "False True"],
        answer: 3,
        why: tx("Parantezsiz hâli zincirdir: (3 > 2) and (2 == True). 2, True'ya eşit olmadığı için False çıkar. Parantez zinciri kırar ve True == True kalır.", "Without parentheses it is a chain: (3 > 2) and (2 == True). 2 is not equal to True, so it is False. Parentheses break the chain and leave True == True.")
      },
      {
        skill: "equiv",
        code: `if a < b > c:
    print("ok")`,
        ask: tx("Hangi koşul bütün a, b, c sayıları için aynı sonucu verir?", "Which condition gives the same result for all numbers a, b, c?"),
        options: ["a < c", "(a < b) > c", "a < b and b > c", "a < b or b > c"],
        answer: 2,
        why: tx("Python zinciri komşu çiftlere böler ve and ile bağlar. b iki kez kullanılır ama a ile c hiç karşılaştırılmaz.", "Python splits the chain into neighbouring pairs joined with and. b is used twice, while a and c are never compared.")
      }
    ]
  },
  {
    id: "negation",
    chapter: "conditions",
    title: tx("Koşulu tersine çevirmek", "Negating a condition"),
    twins: [
      {
        skill: "equiv",
        code: `if not (x > 3 or y == 0):
    print("ok")`,
        ask: tx("Bu koşul hangisiyle aynıdır?", "Which condition is the same as this one?"),
        options: ["x <= 3 or y != 0", "x <= 3 and y != 0", "x < 3 and y != 0", "not x > 3 or y == 0"],
        answer: 1,
        why: tx("not içeri girerken iki parçayı da tersine çevirir ve or'u and yapar. x > 3'ün tersi x <= 3'tür; x = 3 bu yüzden sağlamalı, x < 3 onu dışarıda bırakır.", "Moving not inside flips both parts and turns or into and. The opposite of x > 3 is x <= 3, so x = 3 must pass, and x < 3 would miss it.")
      },
      {
        skill: "reverse",
        code: `if x != 1 or x != 2:
    print("A")
else:
    print("B")`,
        ask: tx("x hangi tam sayıyken B yazar?", "For which integer x does it print B?"),
        options: [
          tx("Yalnızca 1 ve 2 iken", "Only for 1 and 2"),
          tx("1 ve 2 dışındaki her sayıda", "For every number except 1 and 2"),
          tx("Yalnızca 0 iken", "Only for 0"),
          tx("Hiçbir zaman", "Never")
        ],
        answer: 3,
        why: tx("B için iki koşul da yanlış olmalı: x hem 1 hem 2 olmalı. Böyle bir sayı yok. x = 1 iken bile x != 2 doğrudur. Yazanın aklındaki büyük ihtimalle and idi.", "B needs both conditions to be false, so x would have to be 1 and 2 at once. No such number exists. Even for x = 1, x != 2 is true. The author probably meant and.")
      }
    ]
  },
  {
    id: "loop_bounds",
    chapter: "loops",
    title: tx("Döngü nerede biter?", "Where does a loop end?"),
    twins: [
      {
        skill: "general",
        code: tx("# başta n < 10\nwhile n < 10:\n    n += 3", "# initially n < 10\nwhile n < 10:\n    n += 3"),
        ask: tx("n başta 10'dan küçük herhangi bir tam sayı. Döngü bitince hangisi her zaman doğrudur?", "n starts as any integer below 10. What is always true after the loop?"),
        options: ["n == 10", "n == 12", "10 <= n <= 12", "n % 3 == 0"],
        answer: 2,
        why: tx("Döngü n < 10 yanlış olunca biter, yani n en az 10'dur. Son adımdan önce n en çok 9'du, 3 eklenince en çok 12 olur. Tam değer başlangıca bağlıdır.", "The loop ends when n < 10 is false, so n is at least 10. Before the last step n was at most 9, so it ends at most at 12. The exact value depends on the start.")
      },
      {
        skill: "reverse",
        code: `count = 0
for i in range(2, b, 3):
    count += 1
print(count)   # 4`,
        ask: tx("Çıktı 4 ise b en fazla kaç olabilir?", "The output is 4. What is the largest possible b?"),
        options: ["11", "12", "13", "14"],
        answer: 3,
        why: tx("i sırasıyla 2, 5, 8, 11 olur. Beşinci değer 14 olurdu. Bitiş hariç tutulduğu için b = 14 hâlâ dört tur verir, b = 15 beşinci turu açar.", "i takes 2, 5, 8, 11. The fifth value would be 14. The stop is excluded, so b = 14 still gives four rounds and b = 15 opens a fifth.")
      }
    ]
  },
  {
    id: "mutate_while_iterating",
    chapter: "lists",
    title: tx("Gezerken silmek", "Removing while iterating"),
    twins: [
      {
        skill: "trace",
        code: `x = [1, 2, 3, 4, 5]
for n in x:
    if n < 4:
        x.remove(n)
print(x)`,
        ask: ASK_OUTPUT,
        options: ["[4, 5]", "[2, 4, 5]", "[1, 3, 5]", "[2, 3, 4, 5]"],
        answer: 1,
        why: tx("Döngü sırayı indeksle tutar. 1 silinince liste sola kayar, 2 indeks 0'a gelir ve sıra indeks 1'e geçtiği için hiç kontrol edilmez. Ardından 3 silinir.", "The loop keeps an index. Removing 1 shifts the list left, 2 lands on index 0, and the loop moves on to index 1, so 2 is never checked. Then 3 is removed.")
      },
      {
        skill: "reverse",
        code: `for n in x:
    if n < 4:
        x.remove(n)`,
        ask: tx("Amaç 4'ten küçükleri silmek. Kod hatalı ama hangi listede şans eseri doğru sonuç verir?", "The goal is to remove everything below 4. The code is buggy, but for which list does it get lucky?"),
        options: ["[1, 2, 5, 6]", "[5, 1, 2]", "[1, 1, 5]", "[1, 5, 2, 6]"],
        answer: 3,
        why: tx("Hata yalnızca silinecek iki eleman yan yanaysa ortaya çıkar, çünkü atlanan eleman silinenin hemen sağındakidir. [1, 5, 2, 6] içinde atlananlar 5 ve 6, yani zaten kalması gerekenler.", "The bug only shows when two elements to remove are adjacent, because the skipped one sits right after the removed one. In [1, 5, 2, 6] the skipped ones are 5 and 6, which should stay anyway.")
      }
    ]
  },
  {
    id: "sorting",
    chapter: "lists",
    title: tx("Kararlı sıralama", "Stable sorting"),
    twins: [
      {
        skill: "trace",
        code: `w = ["bb", "a", "cc", "d"]
w.sort(key=len, reverse=True)
print(w)`,
        ask: ASK_OUTPUT,
        options: ["['cc', 'bb', 'd', 'a']", "['bb', 'cc', 'a', 'd']", "['a', 'd', 'bb', 'cc']", "['d', 'cc', 'bb', 'a']"],
        answer: 1,
        why: tx("Uzunlukları eşit elemanlar baştaki sıralarını korur, reverse=True bunu bozmaz. reverse yalnızca karşılaştırmayı çevirir, listeyi baştan sona ters döndürmez.", "Items with equal length keep their original order, and reverse=True does not break that. It flips the comparison; it does not reverse the whole list.")
      },
      {
        skill: "equiv",
        code: tx("# p = [(isim, puan), ...]\n# puan azalan, eşitlikte isim A-Z", "# p = [(name, score), ...]\n# score descending, ties A-Z"),
        ask: tx("Hangisi her listede bu sırayı verir?", "Which one gives this order for every list?"),
        options: [
          "sorted(p, key=lambda t: -t[1])",
          "sorted(p, key=lambda t: (t[1], t[0]), reverse=True)",
          "sorted(p, key=lambda t: (-t[1], t[0]))",
          "sorted(p, reverse=True)"
        ],
        answer: 2,
        why: tx("Yönler farklı olduğu için reverse tek başına yetmez, çünkü ismi de Z-A yapar. Sayıyı eksiyle çevirmek yalnızca puanı azalan yapar, isim artan kalır. Yalnız -t[1] ise eşitlikte girdi sırasını bırakır.", "The directions differ, so reverse alone fails because it also makes names Z-A. Negating the number flips only the score while names stay ascending. Using only -t[1] leaves ties in input order.")
      }
    ]
  },
  {
    id: "dict_keys",
    chapter: "dicts",
    title: tx("Sözlük anahtarları", "Dictionary keys"),
    twins: [
      {
        skill: "trace",
        code: `d = {1: "a"}
d[True] = "b"
d["1"] = "c"
d[1.0] = "d"
print(len(d), d[1])`,
        ask: ASK_OUTPUT,
        options: ["4 a", "2 d", "3 b", "1 d"],
        answer: 1,
        why: tx("1, True ve 1.0 birbirine eşittir ve hash'leri aynıdır, bu yüzden tek anahtar sayılırlar ve son yazılan kalır. \"1\" ise string olduğu için ayrı bir anahtardır.", "1, True and 1.0 are equal and share a hash, so they count as one key and the last write wins. \"1\" is a string, so it is a separate key.")
      },
      {
        skill: "general",
        code: `d = {}
d[k] = "ok"`,
        ask: tx("Hangi k TypeError verir?", "Which k raises TypeError?"),
        options: ["None", "(1, (2, 3))", "(1, [2, 3])", "frozenset({1, 2})"],
        answer: 2,
        why: tx("Demet değiştirilemez ama hash'i içindekilerden hesaplanır. İçinde liste varsa hash alınamaz. Kural 'demet olur, liste olmaz' değil, 'en içe kadar hash'lenebilir olmalı'dır.", "A tuple is immutable, but its hash is computed from its contents. With a list inside, it cannot be hashed. The real rule is that it must be hashable all the way down.")
      }
    ]
  },
  {
    id: "floor_mod",
    chapter: "types",
    title: tx("Negatif sayılarda // ve %", "// and % with negatives"),
    twins: [
      {
        skill: "reverse",
        code: `print(a % 5)   # 3`,
        ask: tx("a hangisi olabilir?", "Which value can a have?"),
        options: ["-3", "-8", "7", "-7"],
        answer: 3,
        why: tx("Python'da % sonucu bölenin işaretini alır ve a = 5 * (a // 5) + a % 5 eşitliği hep tutar. -7 = 5 * (-2) + 3 olduğundan kalan 3'tür. -3 ve -8 ise 2 verir.", "In Python the result of % takes the sign of the divisor, and a = 5 * (a // 5) + a % 5 always holds. -7 = 5 * (-2) + 3, so the remainder is 3. Both -3 and -8 give 2.")
      },
      {
        skill: "general",
        code: tx("# a ve b tam sayı, b != 0", "# a and b are integers, b != 0"),
        ask: tx("Hangisi bütün a ve b'ler için True olur?", "Which one is True for all a and b?"),
        options: ["a % b >= 0", "a // b == int(a / b)", "(a // b) * b + a % b == a", "-a // b == -(a // b)"],
        answer: 2,
        why: tx("// ve % birbirini tamamlayacak şekilde tanımlıdır. 7 % -5 = -3 ilkini, -7 // 2 = -4 ama int(-3.5) = -3 ikincisini, a = 7 ve b = 2 sonuncusunu çürütür.", "// and % are defined to complete each other. 7 % -5 = -3 breaks the first, -7 // 2 = -4 versus int(-3.5) = -3 breaks the second, and a = 7, b = 2 breaks the last.")
      }
    ]
  },
  {
    id: "recursion",
    chapter: "functions",
    title: tx("Özyineleme", "Recursion"),
    twins: [
      {
        skill: "trace",
        code: `def f(n):
    if n == 0:
        return ""
    return f(n // 2) + str(n % 2)

print(f(6))`,
        ask: ASK_OUTPUT,
        options: ["011", "110", "0110", "6"],
        answer: 1,
        why: tx("Önce en derine inilir: f(6), f(3), f(1), f(0). Dönerken sırayla 1, 1, 0 eklenir. Fonksiyon sayıyı ikili yazar. str önce gelseydi sıra ters olurdu.", "It goes deepest first: f(6), f(3), f(1), f(0). On the way back it appends 1, 1, 0. The function writes the number in binary. With str first, the order would flip.")
      },
      {
        skill: "general",
        code: `def f(n):
    if n == 0:
        return 0
    return 1 + f(n - 2)`,
        ask: tx("Özyineleme sınırını aşacak kadar büyük sayıları saymazsak f hangi tam sayılarda sonuç verir?", "Ignoring numbers too large for the recursion limit, for which integers does f return?"),
        options: [
          tx("Sıfır ve pozitif çift sayılarda", "Zero and positive even numbers"),
          tx("Bütün çift sayılarda", "All even numbers"),
          tx("Sıfır ve bütün pozitif sayılarda", "Zero and all positive numbers"),
          tx("Yalnızca 0 ve 2'de", "Only 0 and 2")
        ],
        answer: 0,
        why: tx("Durma koşulu tam olarak 0'a basmayı ister. Tek sayılar 1'den -1'e atlar ve 0'ı kaçırır, negatif sayılar ise 0'dan uzaklaşır.", "The base case needs to land exactly on 0. Odd numbers jump from 1 to -1 and miss it, and negative numbers move away from it.")
      }
    ]
  },
  {
    id: "scope",
    chapter: "functions",
    title: tx("Kapsam", "Scope"),
    twins: [
      {
        skill: "trace",
        code: `x = 1
def f():
    x = 2
    def g():
        global x
        x = 3
    g()
    return x

print(f(), x)`,
        ask: ASK_OUTPUT,
        options: ["3 3", "3 1", "2 1", "2 3"],
        answer: 3,
        why: tx("global, aradaki f'nin x'ini atlayıp en dıştaki x'e bağlanır. f'nin kendi x'i 2 kalır, dıştaki 3 olur. nonlocal yazılsaydı cevap 3 1 olurdu.", "global skips f's x and binds to the outermost one. f's own x stays 2 while the module's becomes 3. With nonlocal the answer would be 3 1.")
      },
      {
        skill: "cause",
        code: `total = 0
def add(n):
    if n > 100:
        total = n
    print(total)

add(5)   # UnboundLocalError`,
        ask: tx("n = 5 iken if bloğu hiç çalışmıyor. Yine de neden hata çıkıyor?", "With n = 5 the if block never runs. Why is there still an error?"),
        options: [
          tx("if çalışmayınca Python total'ı siler", "Python deletes total when the if does not run"),
          tx("Fonksiyonlar global değişkenleri okuyamaz", "Functions cannot read global variables"),
          tx("Fonksiyonda atama varsa o isim her satırda yereldir", "An assignment makes the name local in the whole function"),
          tx("total int olduğu için değiştirilemez", "total is an int, so it cannot be changed")
        ],
        answer: 2,
        why: tx("Bir ismin yerel olup olmadığı çalışırken değil, fonksiyon derlenirken belirlenir. Gövdenin herhangi bir yerinde total = ... varsa total bütün gövdede yereldir. Atama çalışmadığı için de değeri yoktur.", "Whether a name is local is decided when the function is compiled, not while it runs. If total = ... appears anywhere in the body, total is local throughout it. Since the assignment did not run, it has no value.")
      }
    ]
  },
  {
    id: "immutability",
    chapter: "strings",
    title: tx("Değişen ve değişmeyen nesneler", "Mutable and immutable objects"),
    twins: [
      {
        skill: "trace",
        code: `s = " Ada "
s.strip()
s.upper()
s += "!"
print(len(s))`,
        ask: ASK_OUTPUT,
        options: ["3", "4", "5", "6"],
        answer: 3,
        why: tx("strip() ve upper() s'yi değiştirmez, yeni string döndürür. Dönen değer bir yere atanmadığı için kaybolur. s hâlâ 5 karakterdir, ünlemle 6 olur.", "strip() and upper() do not change s; they return new strings. Those are not assigned anywhere, so they are lost. s still has 5 characters, 6 with the exclamation mark.")
      },
      {
        skill: "cause",
        code: `a = (1,)
b = a
a += (2,)

p = [1]
q = p
p += [2]

print(b, q)   # (1,) [1, 2]`,
        ask: tx("İki yerde de += var. Neden q değişti de b değişmedi?", "Both use +=. Why did q change but not b?"),
        options: [
          tx("b = a demeti kopyalar, q = p listeyi kopyalamaz", "b = a copies the tuple, q = p does not copy the list"),
          tx("Liste yerinde büyür, demette yeni nesne oluşur", "The list grows in place, the tuple gets a new object"),
          tx("Demetlerde += hiçbir şey yapmaz", "+= does nothing for tuples"),
          tx("Tek elemanlı demet aslında int'tir", "A one-element tuple is really an int")
        ],
        answer: 1,
        why: tx("Atama hiçbir zaman kopyalamaz, iki durumda da iki isim tek nesneyi gösterir. Liste += ile yerinde büyüdüğü için q da görür. Demet büyüyemez, a yeni bir demete geçer ve b eskisinde kalır.", "Assignment never copies; in both cases two names point to one object. The list grows in place with +=, so q sees it. A tuple cannot grow, so a moves to a new one and b keeps the old.")
      }
    ]
  },
  {
    id: "try_finally",
    chapter: "conditions",
    title: tx("try / else / finally", "try / else / finally"),
    twins: [
      {
        skill: "trace",
        code: `def f():
    n = 1
    try:
        return n
    finally:
        n = 99

print(f())`,
        ask: ASK_OUTPUT,
        options: ["99", "1", "None", "1 99"],
        answer: 1,
        why: tx("return n, dönecek değeri (1) hesaplayıp kenara koyar, sonra finally çalışır. n adının sonradan 99'a bağlanması kenardaki değeri değiştirmez. finally içinde return olsaydı durum değişirdi.", "return n evaluates the value (1) and sets it aside, then finally runs. Rebinding n to 99 does not touch the value already set aside. A return inside finally would change that.")
      },
      {
        skill: "general",
        code: `def f(x):
    try:
        y = 10 / x
    except ZeroDivisionError:
        return "A"
    else:
        return "B"
    finally:
        print("C")`,
        ask: tx("f(x) hangi durumda C yazmaz?", "When does f(x) not print C?"),
        options: [
          tx("x = 0 iken, çünkü except döner", "When x = 0, because except returns"),
          tx("x = 5 iken, çünkü else döner", "When x = 5, because else returns"),
          tx("x = \"a\" iken, çünkü TypeError yakalanmaz", "When x = \"a\", because TypeError is not caught"),
          tx("Üçünde de C yazar", "It prints C in all three")
        ],
        answer: 3,
        why: tx("finally fonksiyondan çıkmadan önceki son duraktır. return ile çıkılsa da, yakalanmayan bir hata yukarı fırlasa da çalışır.", "finally is the last stop before leaving the function. It runs whether you leave with a return or with an uncaught error.")
      }
    ]
  },
  {
    id: "class_attribute",
    chapter: "functions",
    title: tx("Sınıf mı nesne mi?", "Class or instance?"),
    twins: [
      {
        skill: "trace",
        code: `class A:
    n = 0

a, b = A(), A()
a.n += 1
A.n = 5
print(a.n, b.n)`,
        ask: ASK_OUTPUT,
        options: ["1 5", "5 5", "6 5", "1 0"],
        answer: 0,
        why: tx("a.n += 1 değeri sınıftan okur (0) ama sonucu a'nın kendisine yazar. Artık a'nın kendi n'si var ve sınıftaki değişimi görmez. b'nin kendi n'si olmadığı için sınıftaki 5'i okur.", "a.n += 1 reads from the class (0) but writes the result on a itself. Now a has its own n and ignores the class change. b has no own n, so it reads 5 from the class.")
      },
      {
        skill: "equiv",
        code: `class Box:
    items = []
    def add(self, x):
        ________`,
        ask: tx("Her kutu kendi elemanlarını biriktirsin, diğer kutuları etkilemesin. Hangisi olur?", "Each box should collect its own items without affecting others. Which line works?"),
        options: [
          "self.items.append(x)",
          "self.items += [x]",
          "self.items = self.items + [x]",
          "Box.items = Box.items + [x]"
        ],
        answer: 2,
        why: tx("Yeni liste üretip self'e yazmak kutuya kendi listesini verir. append ortak listeyi değiştirir. += daha sinsidir: önce ortak listeyi yerinde büyütür, sonra aynı listeyi self'e bağlar.", "Building a new list and storing it on self gives the box its own list. append changes the shared one. += is sneakier: it grows the shared list in place first, then binds that same list to self.")
      }
    ]
  },
  {
    id: "truthiness",
    chapter: "conditions",
    title: tx("Doğru sayılan değerler", "Truthy values"),
    twins: [
      {
        skill: "cause",
        code: `x = 5
if x == 1 or 2:
    print("ok")   # ok`,
        ask: tx("x 5 olduğu hâlde neden ok yazıyor?", "x is 5, so why does it print ok?"),
        options: [
          tx("x hem 1 ile hem 2 ile karşılaştırılıyor", "x is compared with both 1 and 2"),
          tx("2 == True olduğu için", "Because 2 == True"),
          tx("(x == 1) or 2 diye okunur, 2 de doğru sayılır", "It reads as (x == 1) or 2, and 2 is truthy"),
          tx("or iki taraf da yanlışsa True verir", "or gives True when both sides are false")
        ],
        answer: 2,
        why: tx("or'un sağındaki 2 tek başına bir koşuldur ve sıfırdan farklı her sayı doğru sayılır. Blok x ne olursa olsun çalışır. Doğru sayılmak True'ya eşit olmak değildir: 2 == True False verir. İstenen x in (1, 2) idi.", "The 2 to the right of or is a condition by itself, and every non-zero number is truthy. The block runs for any x. Truthy does not mean equal to True: 2 == True is False. The intent was x in (1, 2).")
      },
      {
        skill: "reverse",
        code: `def price(p=None):
    return p or 100`,
        ask: tx("Hangi çağrı, verilen fiyatı sessizce yok sayar?", "Which call silently ignores the given price?"),
        options: ["price(-1)", "price(0)", "price(0.01)", "price(\"0\")"],
        answer: 1,
        why: tx("or, None ile 0'ı ayırt etmez, ikisi de yanlış sayılır. Bedava ürün 100 olur. Doğrusu: 100 if p is None else p. \"0\" ise dolu bir string olduğu için doğru sayılır.", "or does not tell None from 0, both are falsy. A free item becomes 100. Correct: 100 if p is None else p. \"0\" is a non-empty string, so it is truthy.")
      }
    ]
  },
  {
    id: "edge_cases",
    chapter: "loops",
    title: tx("Kodu bozan girdi", "The input that breaks it"),
    twins: [
      {
        skill: "reverse",
        code: `def biggest(nums):
    best = 0
    for n in nums:
        if n > best:
            best = n
    return best`,
        ask: tx("Fonksiyon en büyük sayıyı bulmalı. Hangi girdi hatasını ortaya çıkarır?", "The function should find the largest number. Which input exposes its bug?"),
        options: ["[3, 3]", "[0, 5]", "[-4, -2]", "[9]"],
        answer: 2,
        why: tx("best = 0 gizli bir varsayımdır: listede en az bir sıfır ya da pozitif sayı olduğunu sanır. Hepsi negatifse listede bile olmayan 0 döner. best = nums[0] ile başlamak gerekir.", "best = 0 hides an assumption that the list has at least one zero or positive number. If all are negative it returns 0, which is not even in the list. Start with best = nums[0].")
      },
      {
        skill: "reverse",
        code: `def second(nums):
    return sorted(nums)[-2]`,
        ask: tx("Fonksiyon en büyük ikinci FARKLI sayıyı bulmalı. Hangi girdide yanlış sonuç verir?", "The function should find the second largest DISTINCT number. Which input gives a wrong result?"),
        options: ["[5, 1, 5]", "[1, 1, 5]", "[2, 9, 4]", "[3, 1]"],
        answer: 0,
        why: tx("En büyük sayı tekrar ediyorsa sondan ikinci eleman da odur: [1, 5, 5] için 5 döner, beklenen 1'dir. [1, 1, 5] içinde tekrar eden en büyük değil, bu yüzden sonuç doğru çıkar.", "If the largest number repeats, the second from the end is the same number: [1, 5, 5] gives 5 instead of 1. In [1, 1, 5] the repeated one is not the largest, so the result is right.")
      }
    ]
  },
  {
    id: "loop_variable",
    chapter: "loops",
    title: tx("Döngü değişkeni", "The loop variable"),
    twins: [
      {
        skill: "trace",
        code: `for i in range(3):
    i += 5
    print(i, end=" ")`,
        ask: ASK_OUTPUT,
        options: ["5", "5 6 7", "5 10 15", "0 1 2"],
        answer: 1,
        why: tx("for her turda sıradaki değeri range'den alıp i'ye yeniden yazar. i'yi değiştirmek döngünün gidişini etkilemez. while ile yazılsaydı etkilerdi.", "for takes the next value from range and writes it to i on every round. Changing i does not affect the loop's progress. With while, it would.")
      },
      {
        skill: "cause",
        code: `i = 0
while i < 5:
    if i == 2:
        continue
    print(i)
    i += 1`,
        ask: tx("Kod 0 ve 1 yazdıktan sonra takılıyor. Neden?", "The code prints 0 and 1, then hangs. Why?"),
        options: [
          tx("continue döngüyü en baştan, i = 0 ile başlatıyor", "continue restarts the loop with i = 0"),
          tx("continue, i += 1'i atlıyor ve i hep 2 kalıyor", "continue skips i += 1, so i stays 2"),
          tx("print(2) yazılamadığı için bekliyor", "It is waiting because print(2) is blocked"),
          tx("while içinde continue kullanılamaz", "continue cannot be used inside while")
        ],
        answer: 1,
        why: tx("continue doğrudan koşul kontrolüne döner, altındaki satırlar çalışmaz. i artık büyümez ve aynı tur sonsuza kadar döner. for döngüsünde bu olmazdı, çünkü sayaç gövdeye bağlı değildir.", "continue jumps straight to the condition and the lines below do not run. i never grows and the same round repeats forever. A for loop would be fine, since its counter does not depend on the body.")
      }
    ]
  },
  {
    id: "for_else",
    chapter: "loops",
    title: tx("Döngüdeki else", "else on a loop"),
    twins: [
      {
        skill: "trace",
        code: `for n in [4, 6, 9, 2]:
    if n % 2:
        break
else:
    n = 0
print(n)`,
        ask: ASK_OUTPUT,
        options: ["0", "2", "4", "9"],
        answer: 3,
        why: tx("9 tek olduğu için break çalışır ve döngünün else'i atlanır. n son değeri olan 9'da kalır. else yalnızca break olmadan biten döngüde çalışır.", "9 is odd, so break runs and the loop's else is skipped. n keeps its last value, 9. The else runs only when the loop ends without break.")
      },
      {
        skill: "reverse",
        code: `for n in data:
    if n < 0:
        break
else:
    print("ok")`,
        ask: tx("Hangi data ile ok yazar?", "Which data prints ok?"),
        options: ["[3, -2]", "[]", "[-1, 5]", "[0, 7, -5]"],
        answer: 1,
        why: tx("Boş listede döngü hiç dönmez ama break de çalışmaz, yani döngü normal bitmiştir ve else çalışır. Diğer üç listede negatif bir sayı break'i tetikler.", "With an empty list the loop never turns, but break never runs either, so it ended normally and else runs. The other three lists contain a negative number that triggers break.")
      }
    ]
  },
  {
    id: "shallow_copy",
    chapter: "lists",
    title: tx("Yüzeysel kopya", "Shallow copies"),
    twins: [
      {
        skill: "reverse",
        code: `a = [1, [2, 3]]
b = a[:]
________`,
        ask: tx("Hangi satır a'yı da değiştirir?", "Which line also changes a?"),
        options: ["b.append(4)", "b[0] = 9", "b[1] = [9]", "b[1].append(4)"],
        answer: 3,
        why: tx("a[:] dış listeyi kopyalar, iç liste ortak kalır. İlk üç satır yalnızca b'nin kendi yuvalarıyla oynar. Dördüncüsü ortak iç listenin içine girip onu değiştirir.", "a[:] copies the outer list while the inner one stays shared. The first three only change b's own slots. The fourth reaches inside the shared inner list and changes it.")
      },
      {
        skill: "general",
        code: tx("# a: boş olmayan bir liste\nb = a[:]", "# a: any non-empty list\nb = a[:]"),
        ask: tx("Hemen ardından hangisi kesinlikle True olur?", "Right after this, which one is certainly True?"),
        options: ["a is b", "a[0] is b[0]", "a[0] is not b[0]", "id(a) == id(b)"],
        answer: 1,
        why: tx("Yeni bir dış liste oluşur, bu yüzden a ile b ayrı nesnelerdir. Elemanlar ise kopyalanmaz, iki listenin yuvaları aynı nesneleri gösterir.", "A new outer list is created, so a and b are separate objects. The elements are not copied; the slots of both lists point to the same objects.")
      }
    ]
  },
  {
    id: "tuple_assignment",
    chapter: "variables",
    title: tx("Çoklu atama", "Multiple assignment"),
    twins: [
      {
        skill: "trace",
        code: `a, b = 1, 2
a, b = b, a + b
a, b = b, a + b
print(a, b)`,
        ask: ASK_OUTPUT,
        options: ["3 5", "4 8", "3 6", "2 3"],
        answer: 0,
        why: tx("Sağ taraf eski değerlerle bütünüyle hesaplanır, sonra dağıtılır. (1, 2), (2, 3), (3, 5): Fibonacci böyle ilerler.", "The right side is fully computed with the old values, then assigned. (1, 2), (2, 3), (3, 5): this is how Fibonacci advances.")
      },
      {
        skill: "equiv",
        code: `a, b = b, a + b`,
        ask: tx("Hangisi tam olarak aynı işi yapar?", "Which one does exactly the same thing?"),
        options: ["a = b\nb = a + b", "b = a + b\na = b", "t = b\na = b\nb = a + t", "t = a\na = b\nb = t + b"],
        answer: 3,
        why: tx("Satırlar sırayla çalışınca a'nın eski değeri kaybolur. Onu saklamak gerekir: t = a. Üçüncü seçenek yanlış değeri, zaten kaybolmayacak olan b'yi saklar.", "Run one after another, the lines lose the old value of a. It has to be saved: t = a. The third option saves the wrong value, b, which was not about to be lost.")
      }
    ]
  }
];
