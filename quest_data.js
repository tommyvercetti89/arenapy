// Arena Yolu verisi: 8 bölüm, her bölümde bir rakip.
// Adım türleri:
//   teach  ders kartı
//   pick   şıklı hamle
//   fill   boşluğa uygun parçayı koy (out: beklenen çıktı)
//   order  satırları sırala (pre: sabit ilk satırlar, cases: sıralamanın tek olduğunu kanıtlayan durumlar)
//   trace  değişkenin son değerini yaz
//   code   son vuruş, gerçek kod yazma (tests: set ile verilen değişkenler, expr, want)
// Bütün cevaplar tests/test_data.py içinde gerçek Python ile doğrulanır.

const QUEST_CHAPTERS = [
  {
    id: "variables",
    rival: { name: tx("Etiketçi", "Labeler"), color: "yellow", look: 1 },
    title: tx("Değişkenler", "Variables"),
    taunt: tx("Kutu sanıyorsun ama ben etiketim!", "You think I'm a box, but I'm a label!"),
    steps: [
      {
        t: "teach",
        title: tx("Değişken bir etikettir", "A variable is a label"),
        text: tx("x = 5 yazınca Python 5 değerini oluşturur ve üstüne x etiketini yapıştırır. y = x dediğinde y etiketi de aynı değere yapışır. Sonra x'i başka bir değere taşırsan y yerinde kalır.", "x = 5 creates the value 5 and sticks the label x on it. y = x sticks the label y on the same value. If you later move x to another value, y stays where it is."),
        code: `x = 5
y = x
x = 8
print(x, y)   # 8 5`
      },
      {
        t: "trace",
        code: `a = 3
b = a
a = a + 4`,
        asks: [["a", "7"], ["b", "3"]],
        why: tx("Üçüncü satırda önce sağ taraf hesaplanır: 3 + 4 = 7. a etiketi 7'ye taşınır, b eski 3'te kalır.", "On line three the right side comes first: 3 + 4 = 7. The label a moves to 7 and b stays on the old 3.")
      },
      {
        t: "pick",
        code: `x = 10
x = x - 3
x = x * 2
print(x)`,
        ask: ASK_OUTPUT,
        options: ["14", "4", "20", "17"],
        answer: 0,
        why: tx("Satırlar yukarıdan aşağı çalışır: 10, sonra 7, sonra 14.", "Lines run top to bottom: 10, then 7, then 14.")
      },
      {
        t: "teach",
        title: tx("Kısa yazım", "The short form"),
        text: tx("x = x + 2 yerine x += 2 yazabilirsin. Aynı kısaltma -=, *= ve //= için de var.", "Instead of x = x + 2 you can write x += 2. The same short form exists for -=, *= and //=."),
        code: `score = 10
score += 5    # 15
score *= 2    # 30`
      },
      {
        t: "fill",
        code: `score = 10
score ___ 5
print(score)`,
        out: "15",
        tokens: ["=", "+=", "==", "-="],
        answer: "+=",
        why: tx("= değeri 5 yapardı, -= ise yine 5 bırakırdı. == atama değil karşılaştırmadır, score 10 kalırdı.", "= would set it to 5, and -= would also leave 5. == compares instead of assigning, so score would stay 10.")
      },
      {
        t: "teach",
        title: tx("Takas", "Swapping"),
        text: tx("İki değişkenin değerini değiştirirken biri kaybolabilir. Ya geçici bir değişken kullanırsın ya da Python'ın tek satırlık takasını: a, b = b, a. Sağ taraf bütünüyle hesaplanır, sonra dağıtılır.", "When you swap two variables, one value can get lost. Either use a temporary variable or Python's one-line swap: a, b = b, a. The right side is fully computed first, then handed out."),
        code: `a, b = 1, 2
a, b = b, a
print(a, b)   # 2 1`
      },
      {
        t: "order",
        ask: tx("Geçici değişkenle takas yap. Çıktı 2 1 olsun.", "Swap using a temporary variable. The output should be 2 1."),
        pre: `a, b = 1, 2`,
        lines: ["t = a", "a = b", "b = t", "print(a, b)"],
        cases: [{ out: "2 1" }],
        why: tx("a'nın üstüne yazmadan önce eski değerini t ile saklamak gerekir.", "You have to save the old value of a in t before overwriting it.")
      },
      {
        t: "pick",
        code: `a, b = 1, 2
a = b
b = a
print(a, b)`,
        ask: ASK_OUTPUT,
        options: ["2 1", "1 2", "2 2", "1 1"],
        answer: 2,
        why: tx("a = b satırında a'nın 1 değeri kaybolur. Sonraki satır b'ye zaten 2 olan a'yı verir.", "The line a = b loses the 1. The next line gives b the value of a, which is already 2.")
      },
      {
        t: "code",
        ask: tx("side değişkeni hazır geliyor, karenin kenarı. Alanı area, çevreyi perimeter adıyla hesapla.", "side is given: the side of a square. Compute the area as area and the perimeter as perimeter."),
        starter: tx("# side hazır geliyor\narea =\nperimeter = ", "# side is given\narea =\nperimeter = "),
        solution: `area = side * side
perimeter = 4 * side`,
        hint: tx("Alan kenar çarpı kenar, çevre 4 çarpı kenar.", "Area is side times side, perimeter is 4 times side."),
        tests: [
          { set: { side: "3" }, expr: "(area, perimeter)", want: "(9, 12)" },
          { set: { side: "10" }, expr: "(area, perimeter)", want: "(100, 40)" }
        ]
      }
    ]
  },
  {
    id: "types",
    rival: { name: tx("Şekilsiz", "Shapeless"), color: "blue", look: 2 },
    title: tx("Tipler ve işlemler", "Types and operators"),
    taunt: tx("5 miyim, \"5\" mi? Bil bakalım.", "Am I 5 or \"5\"? Take a guess."),
    steps: [
      {
        t: "teach",
        title: tx("Her değerin bir tipi var", "Every value has a type"),
        text: tx("5 bir int, 2.5 bir float, \"5\" bir str, True bir bool'dur. Aynı işaret farklı tiplerde farklı iş yapar: + sayıları toplar, string'leri uç uca ekler.", "5 is an int, 2.5 a float, \"5\" a str and True a bool. The same sign does different jobs for different types: + adds numbers and joins strings."),
        code: `print(5 + 3)       # 8
print("5" + "3")   # 53
print("ha" * 3)    # hahaha`
      },
      {
        t: "pick",
        code: `print("3" * 2 + "1")`,
        ask: ASK_OUTPUT,
        options: ["7", "331", "61", tx("Hata verir", "Raises an error")],
        answer: 1,
        why: tx("\"3\" * 2 metni iki kez yazar: \"33\". Sonra \"1\" eklenir.", "\"3\" * 2 repeats the text: \"33\". Then \"1\" is joined to it.")
      },
      {
        t: "teach",
        title: tx("Dönüştürme", "Converting"),
        text: tx("Klavyeden ya da dosyadan gelen sayı genellikle string'dir. Hesap yapmak için int() veya float() ile çevirirsin, yazıyla birleştirmek için str() kullanırsın.", "Numbers from the keyboard or a file usually arrive as strings. Convert them with int() or float() to calculate, and with str() to join them with text."),
        code: `age = "20"
print(int(age) + 1)        # 21
print("Age: " + str(21))`
      },
      {
        t: "fill",
        code: `age = "20"
print(___(age) + 1)`,
        out: "21",
        tokens: ["str", "len", "int", "type"],
        answer: "int",
        why: tx("len(\"20\") 2 olduğu için 3 yazardı. str ve type ise 1 ile toplanamaz.", "len(\"20\") is 2, so it would print 3. The results of str and type cannot be added to 1.")
      },
      {
        t: "teach",
        title: tx("Üç bölme", "Three divisions"),
        text: tx("/ ondalıklı sonuç verir, // kaç tam kez sığdığını, % ise kalanı söyler. // ve % birlikte çok iş görür: dakikayı saate çevirmek, sayının tek mi çift mi olduğuna bakmak gibi.", "/ gives a decimal result, // tells how many whole times it fits, and % gives the remainder. // and % work well together: minutes into hours, or checking odd and even."),
        code: `print(17 / 5)    # 3.4
print(17 // 5)   # 3
print(17 % 5)    # 2`
      },
      {
        t: "trace",
        code: `a = 23 // 4
b = 23 % 4
c = a * 4 + b`,
        asks: [["a", "5"], ["b", "3"], ["c", "23"]],
        why: tx("4, 23'e 5 kez sığar ve 3 artar. 5 * 4 + 3 yine 23'ü verir, bu eşitlik her sayıda tutar.", "4 fits into 23 five times with 3 left over. 5 * 4 + 3 gives 23 again, and that always holds.")
      },
      {
        t: "pick",
        code: `print(____)`,
        ask: tx("Hangisi tam olarak 5 YAZMAZ?", "Which one does NOT print exactly 5?"),
        options: ["10 // 2", "int(\"5\")", "len(\"abcde\")", "10 / 2"],
        answer: 3,
        why: tx("/ her zaman float verir, ekranda 5.0 görünür.", "/ always gives a float, so the screen shows 5.0.")
      },
      {
        t: "order",
        ask: tx("Metin olarak gelen 135 dakikayı saat ve dakikaya çevir. Çıktı 2 15 olsun.", "Turn 135 minutes, given as text, into hours and minutes. The output should be 2 15."),
        pre: "",
        lines: ["text = \"135\"", "total = int(text)", "hours = total // 60", "print(hours, total - hours * 60)"],
        cases: [{ out: "2 15" }],
        why: tx("Her satır bir öncekinin ürettiği isme ihtiyaç duyar. Sırayı belirleyen budur.", "Each line needs the name made by the one before it. That decides the order.")
      },
      {
        t: "code",
        ask: tx("seconds hazır geliyor. Kaç tam dakika ettiğini minutes, artan saniyeyi rest adıyla bul.", "seconds is given. Find the whole minutes as minutes and the leftover seconds as rest."),
        starter: tx("# seconds hazır geliyor\nminutes =\nrest = ", "# seconds is given\nminutes =\nrest = "),
        solution: `minutes = seconds // 60
rest = seconds % 60`,
        hint: tx("Tam kez için //, kalan için % kullan. Bir dakika 60 saniye.", "Use // for whole times and % for the remainder. A minute is 60 seconds."),
        tests: [
          { set: { seconds: "135" }, expr: "(minutes, rest)", want: "(2, 15)" },
          { set: { seconds: "59" }, expr: "(minutes, rest)", want: "(0, 59)" },
          { set: { seconds: "600" }, expr: "(minutes, rest)", want: "(10, 0)" }
        ]
      }
    ]
  },
  {
    id: "conditions",
    rival: { name: tx("Kararsız", "Waverer"), color: "green", look: 3 },
    title: tx("Koşullar", "Conditions"),
    taunt: tx("Evet mi, hayır mı, yoksa elif mi?", "Yes, no, or maybe elif?"),
    steps: [
      {
        t: "teach",
        title: tx("İlk doğru dal kazanır", "The first true branch wins"),
        text: tx("Python if ve elif satırlarına yukarıdan aşağı bakar. Doğru olan ilk dalı çalıştırır ve geri kalanına hiç bakmaz. Bu yüzden dar koşulu geniş koşuldan önce yazman gerekir.", "Python checks if and elif lines from top to bottom. It runs the first true branch and never looks at the rest. That is why the narrow condition goes before the wide one."),
        code: `score = 72
if score >= 85:
    print("A")
elif score >= 70:
    print("B")   # B
else:
    print("C")`
      },
      {
        t: "pick",
        code: `score = 95
if score >= 50:
    print("C")
elif score >= 90:
    print("A")
else:
    print("F")`,
        ask: ASK_OUTPUT,
        options: ["A", "C", "C A", "F"],
        answer: 1,
        why: tx("95, 50'den büyük olduğu için ilk dal çalışır. elif'e sıra gelmez. Kimse A alamaz, çünkü geniş koşul üstte.", "95 is above 50, so the first branch runs and the elif is never checked. Nobody can get an A here, because the wide condition is on top.")
      },
      {
        t: "trace",
        code: `x = 7
r = 0
if x > 5:
    r += 1
if x > 6:
    r += 1
elif x > 1:
    r += 10`,
        asks: [["r", "2"]],
        why: tx("İki ayrı if var, ikisi de doğru. elif ikinci if'e bağlıdır ve o doğru olduğu için atlanır.", "There are two separate ifs and both are true. The elif belongs to the second one, which was true, so it is skipped.")
      },
      {
        t: "teach",
        title: tx("and, or, not", "and, or, not"),
        text: tx("and için ikisi de doğru olmalı, or için biri yeter, not tersine çevirir. Aralık kontrolünü 18 <= age < 65 diye de yazabilirsin.", "and needs both to be true, or needs one, and not flips the result. You can also write a range check as 18 <= age < 65."),
        code: `age = 70
print(age >= 18 and age < 65)   # False
print(age >= 18 or age < 65)    # True
print(18 <= age < 65)           # False`
      },
      {
        t: "fill",
        code: `age = 70
if age >= 18 ___ age < 65:
    print("in")
else:
    print("out")`,
        out: "out",
        tokens: ["or", "and", "not", "if"],
        answer: "and",
        why: tx("or ile 70 de içeride sayılırdı, çünkü age >= 18 tek başına yeterdi.", "With or, 70 would count as in, because age >= 18 would be enough on its own.")
      },
      {
        t: "teach",
        title: tx("Boş olan yanlış sayılır", "Empty means false"),
        text: tx("if satırı yalnızca True ve False ile çalışmaz. 0, \"\", [] ve None yanlış sayılır, geri kalan hemen her şey doğru sayılır. \"0\" dolu bir string olduğu için doğrudur.", "An if does not need an exact True or False. 0, \"\", [] and None count as false, and almost everything else counts as true. \"0\" is a non-empty string, so it is true."),
        code: `name = ""
if name:
    print("hi")
else:
    print("empty")   # empty`
      },
      {
        t: "pick",
        code: `if x % 2:
    print("ok")`,
        ask: tx("x hangisiyken ok yazar?", "For which x does it print ok?"),
        options: ["4", "0", "7", "10"],
        answer: 2,
        why: tx("Çift sayılarda x % 2 sıfırdır ve sıfır yanlış sayılır. 7'de kalan 1'dir ve doğru sayılır.", "For even numbers x % 2 is zero, which counts as false. For 7 the remainder is 1, which counts as true.")
      },
      {
        t: "order",
        ask: tx("Not hesaplayıcıyı kur: 85 ve üstü A, 70 ve üstü B, gerisi C.", "Build the grader: 85 and up is A, 70 and up is B, the rest is C."),
        pre: `score = 72`,
        lines: ["if score >= 85:", "    print(\"A\")", "elif score >= 70:", "    print(\"B\")", "else:", "    print(\"C\")"],
        cases: [
          { pre: "score = 90", out: "A" },
          { pre: "score = 72", out: "B" },
          { pre: "score = 10", out: "C" }
        ],
        why: tx("Her koşulun hemen altında kendi bloğu durur ve en yüksek sınır en üsttedir.", "Each condition has its own block right below it, and the highest limit is on top.")
      },
      {
        t: "code",
        ask: tx("n hazır geliyor. result değişkeni: n hem 3'e hem 5'e bölünüyorsa \"FizzBuzz\", yalnızca 3'e bölünüyorsa \"Fizz\", yalnızca 5'e bölünüyorsa \"Buzz\", hiçbiri değilse n'nin kendisi olsun.", "n is given. Set result to \"FizzBuzz\" if n divides by both 3 and 5, \"Fizz\" if only by 3, \"Buzz\" if only by 5, otherwise to n itself."),
        starter: tx("# n hazır geliyor\nif n % 3 == 0:\n    result = \"Fizz\"\n", "# n is given\nif n % 3 == 0:\n    result = \"Fizz\"\n"),
        solution: `if n % 15 == 0:
    result = "FizzBuzz"
elif n % 3 == 0:
    result = "Fizz"
elif n % 5 == 0:
    result = "Buzz"
else:
    result = n`,
        hint: tx("En dar koşul en üste gelmeli. 15, hem Fizz hem Buzz dalına uyar, bu yüzden önce onu yakala.", "The narrowest condition goes on top. 15 fits both the Fizz and the Buzz branch, so catch it first."),
        tests: [
          { set: { n: "9" }, expr: "result", want: "'Fizz'" },
          { set: { n: "10" }, expr: "result", want: "'Buzz'" },
          { set: { n: "30" }, expr: "result", want: "'FizzBuzz'" },
          { set: { n: "7" }, expr: "result", want: "7" }
        ]
      }
    ]
  },
  {
    id: "loops",
    rival: { name: tx("Fırıldak", "Spinner"), color: "red", look: 4 },
    title: tx("Döngüler", "Loops"),
    taunt: tx("Dönüyorum, dönüyorum, duramıyorum!", "Spinning, spinning, can't stop!"),
    steps: [
      {
        t: "teach",
        title: tx("for ve range", "for and range"),
        text: tx("range(1, 5) sırayla 1, 2, 3, 4 verir. Bitiş sayısı hiçbir zaman dahil değildir. Üçüncü sayı adımdır: range(0, 10, 5) 0 ve 5 verir.", "range(1, 5) gives 1, 2, 3, 4. The stop number is never included. A third number is the step: range(0, 10, 5) gives 0 and 5."),
        code: `for i in range(1, 5):
    print(i, end=" ")   # 1 2 3 4`
      },
      {
        t: "fill",
        code: `for i in range(___):
    print(i, end=" ")`,
        out: "2 4 6",
        tokens: ["2, 6, 2", "2, 7, 2", "0, 7, 2", "2, 7"],
        answer: "2, 7, 2",
        why: tx("Bitiş hariç olduğu için 6'yı görmek istiyorsan bitiş 6'dan büyük olmalı.", "The stop is excluded, so to see 6 the stop must be greater than 6.")
      },
      {
        t: "trace",
        code: `total = 0
for i in range(1, 5):
    total += i`,
        asks: [["total", "10"], ["i", "4"]],
        why: tx("1 + 2 + 3 + 4 = 10. i döngüden sonra da son değeriyle, 4 olarak kalır.", "1 + 2 + 3 + 4 = 10. After the loop i is still around with its last value, 4.")
      },
      {
        t: "teach",
        title: tx("while: koşul doğru oldukça", "while: as long as it is true"),
        text: tx("Kaç tur döneceğini bilmiyorsan while kullanırsın. Koşulu bir gün yanlış yapacak bir satır gövdede mutlaka bulunmalı, yoksa döngü hiç bitmez.", "Use while when you do not know the number of rounds. Something in the body has to make the condition false at some point, or the loop never ends."),
        code: `n = 20
while n > 1:
    n //= 2
    print(n, end=" ")   # 10 5 2 1`
      },
      {
        t: "pick",
        code: `n = 40
steps = 0
while n > 1:
    n //= 2
    steps += 1
print(steps)`,
        ask: ASK_OUTPUT,
        options: ["4", "5", "6", "20"],
        answer: 1,
        why: tx("40, 20, 10, 5, 2, 1. Beş kez ikiye bölündü.", "40, 20, 10, 5, 2, 1. It was halved five times.")
      },
      {
        t: "pick",
        code: `n = 10
while n != 0:
    n -= 3`,
        ask: tx("Bu döngü neden bitmez?", "Why does this loop never end?"),
        options: [
          tx("n -= 3 while içinde çalışmaz", "n -= 3 does not run inside while"),
          tx("n 0'ın üstünden atlar: 1'den -2'ye geçer", "n jumps over 0, from 1 to -2"),
          tx("while yalnızca artan sayılarla biter", "while only ends with increasing numbers"),
          tx("n != 0 geçerli bir koşul değildir", "n != 0 is not a valid condition")
        ],
        answer: 1,
        why: tx("10, 7, 4, 1, -2... Tam 0 olmadığı için koşul hep doğru kalır. n > 0 yazmak daha güvenlidir.", "10, 7, 4, 1, -2... It is never exactly 0, so the condition stays true. Writing n > 0 is safer.")
      },
      {
        t: "teach",
        title: tx("Biriktirici kalıbı", "The accumulator pattern"),
        text: tx("Döngüden önce boş bir toplam kur, her turda üstüne ekle, döngü bitince kullan. break döngüyü hemen bitirir, continue bu turun kalanını atlar.", "Set up an empty total before the loop, add to it on every round, use it after the loop. break ends the loop at once, continue skips the rest of this round."),
        code: `total = 0
for n in [1, 2, 3, 4]:
    if n == 3:
        continue
    total += n
print(total)   # 7`
      },
      {
        t: "order",
        ask: tx("Çift sayıları topla. Çıktı 6 olsun.", "Add up the even numbers. The output should be 6."),
        pre: "",
        lines: ["total = 0", "for n in [1, 2, 3, 4]:", "    if n % 2 == 0:", "        total += n", "print(total)"],
        cases: [{ out: "6" }],
        why: tx("total döngüden önce kurulur, döngüden sonra yazdırılır. Girintiler hangi satırın kime ait olduğunu söyler.", "total is set up before the loop and printed after it. The indentation tells which line belongs where.")
      },
      {
        t: "code",
        ask: tx("n hazır geliyor. 1'den n'e kadar (n dahil) 3'e bölünen sayıların toplamını total adıyla bul.", "n is given. Find the sum of the numbers from 1 to n (included) that divide by 3, as total."),
        starter: tx("# n hazır geliyor\ntotal = 0\nfor i in range(1, n):\n    ", "# n is given\ntotal = 0\nfor i in range(1, n):\n    "),
        solution: `total = 0
for i in range(1, n + 1):
    if i % 3 == 0:
        total += i`,
        hint: tx("range bitişi dahil etmez, n'i de görmek için n + 1 gerekir.", "range excludes the stop, so you need n + 1 to reach n."),
        tests: [
          { set: { n: "10" }, expr: "total", want: "18" },
          { set: { n: "3" }, expr: "total", want: "3" },
          { set: { n: "2" }, expr: "total", want: "0" }
        ]
      }
    ]
  },
  {
    id: "strings",
    rival: { name: tx("Makas", "Snipper"), color: "blue", look: 5 },
    title: tx("String'ler ve dilimleme", "Strings and slicing"),
    taunt: tx("Kelimelerini ortadan keserim!", "I'll snip your words in half!"),
    steps: [
      {
        t: "teach",
        title: tx("İndeksler sıfırdan başlar", "Indexes start at zero"),
        text: tx("İlk harf s[0], ikinci harf s[1]. Eksi sayılar sondan sayar: s[-1] son harftir. Olmayan bir indeks IndexError verir.", "The first letter is s[0], the second s[1]. Negative numbers count from the end: s[-1] is the last letter. A missing index raises IndexError."),
        code: `s = "python"
print(s[0], s[-1])   # p n`
      },
      {
        t: "teach",
        title: tx("Dilim: başlangıç, bitiş, adım", "Slice: start, stop, step"),
        text: tx("s[1:3] indeks 1 ve 2'yi alır, 3'ü almaz. Boş bıraktığın taraf uca kadar gider. Adım -1 olursa tersten okur.", "s[1:3] takes indexes 1 and 2 but not 3. A side you leave empty runs to the edge. A step of -1 reads backwards."),
        code: `s = "python"
print(s[1:3])    # yt
print(s[:2])     # py
print(s[::-1])   # nohtyp`
      },
      {
        t: "trace",
        code: `s = "kaplan"
a = s[0]
b = s[2:5]
c = s[-2:]`,
        asks: [["a", "k"], ["b", "pla"], ["c", "an"]],
        why: tx("k0 a1 p2 l3 a4 n5. 2:5 dilimi 2, 3, 4'ü alır. -2: ise son iki harftir.", "k0 a1 p2 l3 a4 n5. The slice 2:5 takes 2, 3, 4. -2: is the last two letters.")
      },
      {
        t: "fill",
        code: `s = "arena"
print(s[___])`,
        out: "anera",
        tokens: [":-1", "::1", "::-1", "-1"],
        answer: "::-1",
        why: tx(":-1 son harfi atar, -1 yalnızca son harfi verir, ::1 ise hiçbir şeyi değiştirmez.", ":-1 drops the last letter, -1 gives only the last letter, and ::1 changes nothing.")
      },
      {
        t: "teach",
        title: tx("String değişmez", "Strings do not change"),
        text: tx("upper(), replace(), strip() gibi metotlar string'i değiştirmez, yenisini döndürür. Sonucu saklamak istiyorsan bir isme atarsın.", "Methods like upper(), replace() and strip() do not change the string; they return a new one. Assign the result to a name if you want to keep it."),
        code: tx("s = \"ali\"\ns.upper()       # kaybolur\ns = s.upper()   # saklanır\nprint(s)        # ALI", "s = \"ali\"\ns.upper()       # lost\ns = s.upper()   # kept\nprint(s)        # ALI")
      },
      {
        t: "pick",
        code: `s = "arena"
s.replace("a", "o")
print(s)`,
        ask: ASK_OUTPUT,
        options: ["oreno", "orena", "None", "arena"],
        answer: 3,
        why: tx("replace yeni bir string üretti ama kimse onu saklamadı. s hâlâ arena.", "replace made a new string but nobody kept it. s is still arena.")
      },
      {
        t: "pick",
        code: tx("# s: boş olmayan bir string", "# s: any non-empty string"),
        ask: tx("Hangisi her zaman s'nin aynısını verir?", "Which one always gives back s?"),
        options: ["s[::-1]", "s[1:] + s[0]", "s[:2] + s[2:]", "s[0] + s[-1]"],
        answer: 2,
        why: tx("Kesim noktası iki dilimde de aynıysa hiçbir harf kaybolmaz ve hiçbiri iki kez alınmaz.", "When both slices share the same cut point, no letter is lost and none is taken twice.")
      },
      {
        t: "order",
        ask: tx("Kelimenin tersten de aynı okunduğunu bul. Çıktı True olsun.", "Check that the word reads the same backwards. The output should be True."),
        pre: "",
        lines: ["word = \"Kayak\"", "word = word.lower()", "back = word[::-1]", "print(word == back)"],
        cases: [{ out: "True" }],
        why: tx("Küçük harfe çevirme, ters çevirmeden önce gelmeli. Yoksa kayaK ile kayak karşılaştırılır.", "Lowercasing has to come before reversing. Otherwise kayaK would be compared with kayak.")
      },
      {
        t: "code",
        ask: tx("text hazır geliyor, en az iki harfli. İlk ve son harf kalsın, aradaki her harf yerine * koy ve sonucu hidden adıyla sakla. python için p****n.", "text is given with at least two letters. Keep the first and last letter, replace every letter between with *, and store it as hidden. python becomes p****n."),
        starter: tx("# text hazır geliyor\nhidden = text[0] + ", "# text is given\nhidden = text[0] + "),
        solution: `hidden = text[0] + "*" * (len(text) - 2) + text[-1]`,
        hint: tx("\"*\" * 4 dört yıldız üretir. Aradaki harf sayısı len(text) - 2.", "\"*\" * 4 makes four stars. The number of letters between is len(text) - 2."),
        tests: [
          { set: { text: "'python'" }, expr: "hidden", want: "'p****n'" },
          { set: { text: "'ada'" }, expr: "hidden", want: "'a*a'" },
          { set: { text: "'ok'" }, expr: "hidden", want: "'ok'" }
        ]
      }
    ]
  },
  {
    id: "lists",
    rival: { name: tx("Kopyacı", "Copycat"), color: "yellow", look: 6 },
    title: tx("Listeler ve referanslar", "Lists and references"),
    taunt: tx("Hangimiz gerçek, hangimiz kopya?", "Which of us is real, and which is the copy?"),
    steps: [
      {
        t: "teach",
        title: tx("Liste değişebilir", "Lists can change"),
        text: tx("String'in tersine liste yerinde değişir. append sona ekler, pop sondan çıkarıp verir, nums[0] = 9 ilk elemanı değiştirir. Bu metotların çoğu None döndürür, sonucu listenin kendisindedir.", "Unlike strings, lists change in place. append adds to the end, pop removes the last item and hands it over, nums[0] = 9 replaces the first. Most of these methods return None; the result is the list itself."),
        code: `nums = [3, 1]
nums.append(2)   # [3, 1, 2]
nums.sort()      # [1, 2, 3]
last = nums.pop()
print(nums, last)   # [1, 2] 3`
      },
      {
        t: "pick",
        code: `nums = [3, 1, 2]
x = nums.sort()
print(x)`,
        ask: ASK_OUTPUT,
        options: ["[1, 2, 3]", "[3, 1, 2]", "None", "1"],
        answer: 2,
        why: tx("sort listeyi yerinde sıralar ve None döndürür. Sıralı yeni bir liste istiyorsan sorted(nums) kullan.", "sort works in place and returns None. Use sorted(nums) if you want a new sorted list.")
      },
      {
        t: "teach",
        title: tx("İki isim, tek liste", "Two names, one list"),
        text: tx("b = a kopya yapmaz, aynı listeye ikinci bir etiket yapıştırır. b üzerinden yaptığın değişiklik a'da da görünür. Ayrı bir liste için a[:] ya da a.copy() yazarsın.", "b = a does not copy; it sticks a second label on the same list. Changes made through b show up in a. For a separate list write a[:] or a.copy()."),
        code: `a = [1, 2]
b = a
c = a[:]
b.append(3)
print(a, c)   # [1, 2, 3] [1, 2]`
      },
      {
        t: "trace",
        code: `a = [1, 2]
b = a
b.append(3)
c = a[:]
c.append(4)
x = len(a)
y = len(c)`,
        asks: [["x", "3"], ["y", "4"]],
        why: tx("b, a ile aynı listedir, 3 a'ya da eklenir. c ayrı bir kopya olduğu için 4 yalnızca c'ye gider.", "b is the same list as a, so 3 goes into a too. c is a separate copy, so 4 goes only into c.")
      },
      {
        t: "fill",
        code: `a = [1, 2]
b = ___
b.append(3)
print(a)`,
        out: "[1, 2]",
        tokens: ["a", "(a)", "a[:]", "[a][0]"],
        answer: "a[:]",
        why: tx("Parantez kopya çıkarmaz. [a][0] ise a'yı bir listeye koyup geri alır, yine aynı nesnedir. Yalnızca dilim yeni liste üretir.", "Parentheses do not copy. [a][0] puts a into a list and takes it back out, still the same object. Only the slice makes a new list.")
      },
      {
        t: "pick",
        code: `row = [0]
grid = [row, row]
grid[0].append(1)
print(grid)`,
        ask: ASK_OUTPUT,
        options: ["[[0, 1], [0]]", "[[0, 1], [0, 1]]", "[[0], [0]]", "[[0], [0, 1]]"],
        answer: 1,
        why: tx("grid içinde iki ayrı satır yok, aynı row iki kez duruyor.", "grid does not hold two separate rows; it holds the same row twice.")
      },
      {
        t: "teach",
        title: tx("Liste üreteci", "List comprehension"),
        text: tx("Bir listeden yenisini tek satırda kurabilirsin. Sırayla oku: her n için, koşul tutuyorsa, şunu listeye koy.", "You can build a new list from another in one line. Read it in order: for every n, if the condition holds, put this in the list."),
        code: `nums = [1, 2, 3, 4]
print([n * 10 for n in nums if n > 2])
# [30, 40]`
      },
      {
        t: "pick",
        code: `print([n * 2 for n in range(5) if n % 2])`,
        ask: ASK_OUTPUT,
        options: ["[2, 6]", "[0, 4, 8]", "[1, 3]", "[2, 4, 6, 8]"],
        answer: 0,
        why: tx("Koşul önce eler: 1 ve 3 kalır. Sonra her biri 2 ile çarpılır.", "The condition filters first, leaving 1 and 3. Then each one is doubled.")
      },
      {
        t: "order",
        ask: tx("4'ten büyük sayıları yeni listeye topla. Çıktı [5, 8] olsun.", "Collect the numbers above 4 into a new list. The output should be [5, 8]."),
        pre: `nums = [5, 2, 8]`,
        lines: ["big = []", "for n in nums:", "    if n > 4:", "        big.append(n)", "print(big)"],
        cases: [{ out: "[5, 8]" }],
        why: tx("Yine biriktirici kalıbı: önce boş kap, sonra döngü, en son sonuç.", "The accumulator pattern again: an empty container, then the loop, then the result.")
      },
      {
        t: "code",
        ask: tx("nums hazır geliyor. Tekrarları at ama ilk görülme sırasını koru, sonucu result listesine koy. [3, 1, 3, 2, 1] için [3, 1, 2].", "nums is given. Drop the duplicates but keep the order of first appearance, and store it in result. [3, 1, 3, 2, 1] becomes [3, 1, 2]."),
        starter: tx("# nums hazır geliyor\nresult = []\nfor n in nums:\n    ", "# nums is given\nresult = []\nfor n in nums:\n    "),
        solution: `result = []
for n in nums:
    if n not in result:
        result.append(n)`,
        hint: tx("Bir elemanı eklemeden önce result içinde olup olmadığına bak: n not in result.", "Before adding an item, check whether it is already in result: n not in result."),
        tests: [
          { set: { nums: "[3, 1, 3, 2, 1]" }, expr: "result", want: "[3, 1, 2]" },
          { set: { nums: "[]" }, expr: "result", want: "[]" },
          { set: { nums: "[7, 7, 7]" }, expr: "result", want: "[7]" }
        ]
      }
    ]
  },
  {
    id: "dicts",
    rival: { name: tx("Anahtarcı", "Keykeeper"), color: "green", look: 7 },
    title: tx("Sözlükler ve kümeler", "Dictionaries and sets"),
    taunt: tx("Anahtarın yoksa kapı da yok!", "No key, no door!"),
    steps: [
      {
        t: "teach",
        title: tx("Anahtarla bulmak", "Finding by key"),
        text: tx("Sözlük değerleri sıra numarasıyla değil anahtarla saklar. d[\"x\"] değeri okur, d[\"x\"] = 5 ekler ya da günceller. Olmayan anahtar KeyError verir, d.get(\"x\", 0) ise hata yerine 0 döndürür.", "A dictionary stores values by key, not by position. d[\"x\"] reads, d[\"x\"] = 5 adds or updates. A missing key raises KeyError, while d.get(\"x\", 0) returns 0 instead."),
        code: `stock = {"tea": 3}
stock["milk"] = 1
print(stock["tea"])           # 3
print(stock.get("sugar", 0))  # 0`
      },
      {
        t: "trace",
        code: `d = {"a": 1}
d["b"] = 5
d["a"] += 2
x = d["a"]
y = len(d)`,
        asks: [["x", "3"], ["y", "2"]],
        why: tx("d[\"a\"] += 2 yeni anahtar açmaz, var olanı günceller. Sözlükte yalnızca a ve b var.", "d[\"a\"] += 2 updates an existing key instead of adding one. The dictionary holds only a and b.")
      },
      {
        t: "fill",
        code: `stock = {"tea": 3}
print(stock.___("milk", 0))`,
        out: "0",
        tokens: ["keys", "items", "update", "get"],
        answer: "get",
        why: tx("get, anahtar yoksa ikinci değeri verir ve sözlüğü değiştirmez.", "get gives the second value when the key is missing and leaves the dictionary unchanged.")
      },
      {
        t: "pick",
        code: `d = {"a": 1}
print(1 in d, "a" in d)`,
        ask: ASK_OUTPUT,
        options: ["True True", "False True", "True False", "False False"],
        answer: 1,
        why: tx("in, sözlükte anahtarlara bakar. 1 bir değerdir, anahtar değil.", "in looks at the keys of a dictionary. 1 is a value, not a key.")
      },
      {
        t: "teach",
        title: tx("Sayma kalıbı", "The counting pattern"),
        text: tx("Bir şeyin kaç kez geçtiğini bulmak için get çok işe yarar: anahtar yoksa 0'dan başla, varsa üstüne 1 ekle.", "get is handy for counting: start from 0 if the key is missing, otherwise add 1 to what is there."),
        code: `counts = {}
for ch in "abba":
    counts[ch] = counts.get(ch, 0) + 1
print(counts)   # {'a': 2, 'b': 2}`
      },
      {
        t: "order",
        ask: tx("e harfi kaç kez geçiyor? Çıktı 3 olsun.", "How many times does e appear? The output should be 3."),
        pre: `counts = {}`,
        lines: ["for ch in \"kelebek\":", "    old = counts.get(ch, 0)", "    counts[ch] = old + 1", "print(counts[\"e\"])"],
        cases: [{ out: "3" }],
        why: tx("Önce eski sayıyı oku, sonra bir fazlasını yaz. Sonuç döngü bitince okunur.", "Read the old count first, then write one more. The result is read after the loop.")
      },
      {
        t: "teach",
        title: tx("Küme: tekrarsız topluluk", "Sets: no duplicates"),
        text: tx("Küme her elemanı bir kez tutar. & ortakları, | hepsini, - yalnızca solda olanları verir. Sıra saklamaz, bu yüzden indeksle okunmaz.", "A set holds each item once. & gives the common ones, | all of them, and - only those on the left. It keeps no order, so you cannot index it."),
        code: `a = {1, 2, 3}
b = {3, 4}
print(a & b, a - b)   # {3} {1, 2}`
      },
      {
        t: "pick",
        code: `nums = [4, 4, 2, 4, 2]
print(len(nums) - len(set(nums)))`,
        ask: ASK_OUTPUT,
        options: ["2", "5", "3", "0"],
        answer: 2,
        why: tx("Listede 5, kümede 2 eleman var. Aradaki 3 fark fazladan tekrar sayısıdır.", "The list has 5 items, the set 2. The difference, 3, is the number of extra repeats.")
      },
      {
        t: "code",
        ask: tx("words hazır geliyor, bir kelime listesi. Her kelimenin kaç kez geçtiğini counts sözlüğünde topla.", "words is given, a list of words. Count how many times each word appears in a dictionary named counts."),
        starter: tx("# words hazır geliyor\ncounts = {}\n", "# words is given\ncounts = {}\n"),
        solution: `counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1`,
        hint: tx("Sayma kalıbının aynısı: counts[w] = counts.get(w, 0) + 1.", "It is the counting pattern: counts[w] = counts.get(w, 0) + 1."),
        tests: [
          { set: { words: "['a', 'b', 'a']" }, expr: "counts", want: "{'a': 2, 'b': 1}" },
          { set: { words: "[]" }, expr: "counts", want: "{}" },
          { set: { words: "['x', 'x', 'x']" }, expr: "counts", want: "{'x': 3}" }
        ]
      }
    ]
  },
  {
    id: "functions",
    rival: { name: tx("Yankı", "Echo"), color: "red", look: 8 },
    title: tx("Fonksiyonlar", "Functions"),
    taunt: tx("Beni çağır, ama dönerim sanma!", "Call me, but don't expect a return!"),
    steps: [
      {
        t: "teach",
        title: tx("return ile print farklıdır", "return is not print"),
        text: tx("print ekrana yazar ve biter. return değeri çağırana geri verir, sen de o değerle hesap yapabilirsin. return yazmayan fonksiyon None döndürür.", "print shows something on the screen and that is it. return hands the value back to the caller, who can keep calculating with it. A function without return gives None."),
        code: `def double(n):
    return n * 2

x = double(4) + 1
print(x)   # 9`
      },
      {
        t: "pick",
        code: `def double(n):
    n * 2

print(double(4))`,
        ask: ASK_OUTPUT,
        options: ["8", "4", "None", tx("Hata verir", "Raises an error")],
        answer: 2,
        why: tx("Çarpım yapılıyor ama sonuç geri verilmiyor. return olmadığı için None döner.", "The multiplication happens but the result is not handed back. Without return it gives None.")
      },
      {
        t: "fill",
        code: `def area(w, h):
    ___ w * h

print(area(3, 4) + 1)`,
        out: "13",
        tokens: ["print", "pass", "return", "yield"],
        answer: "return",
        why: tx("Sonuca 1 eklenebilmesi için fonksiyonun bir sayı geri vermesi gerekir.", "The function has to hand back a number so that 1 can be added to it.")
      },
      {
        t: "teach",
        title: tx("Parametreler", "Parameters"),
        text: tx("Parametreye varsayılan değer verebilirsin, çağıran yazmazsa o kullanılır. İsimle çağırınca sıranın önemi kalmaz.", "A parameter can have a default, used when the caller leaves it out. When you call by name, the order does not matter."),
        code: `def add(a, b=10):
    return a + b

print(add(1))          # 11
print(add(b=2, a=5))   # 7`
      },
      {
        t: "trace",
        code: `def sub(a, b=10):
    return a - b

x = sub(15)
y = sub(5, 2)
z = sub(b=x, a=y)`,
        asks: [["x", "5"], ["y", "3"], ["z", "-2"]],
        why: tx("x = 15 - 10, y = 5 - 2. Son çağrı isimle yapıldığı için z = y - x = 3 - 5.", "x = 15 - 10, y = 5 - 2. The last call uses names, so z = y - x = 3 - 5.")
      },
      {
        t: "teach",
        title: tx("İçerideki içeride kalır", "What is inside stays inside"),
        text: tx("Fonksiyonun içinde atanan isim o fonksiyona aittir, dışarıdaki aynı isimli değişkene dokunmaz. Değeri dışarı çıkarmanın yolu return'dür.", "A name assigned inside a function belongs to that function and does not touch an outer variable with the same name. return is how a value gets out."),
        code: `x = 1
def f():
    x = 5
    return x

print(f(), x)   # 5 1`
      },
      {
        t: "pick",
        code: `score = 10
def bonus():
    score = 50

bonus()
print(score)`,
        ask: ASK_OUTPUT,
        options: ["50", "10", "60", "None"],
        answer: 1,
        why: tx("bonus içindeki score ayrı bir etikettir ve fonksiyon bitince kaybolur.", "The score inside bonus is a separate label and disappears when the function ends.")
      },
      {
        t: "pick",
        code: `def f(n):
    return n * n - 1

print(f(f(2)))`,
        ask: ASK_OUTPUT,
        options: ["3", "9", "8", "15"],
        answer: 2,
        why: tx("Önce içteki: f(2) = 3. Sonra dıştaki: f(3) = 8.", "The inner call first: f(2) = 3. Then the outer one: f(3) = 8.")
      },
      {
        t: "order",
        ask: tx("En büyük sayıyı bulan fonksiyonu kur. Hepsi negatifken de çalışsın.", "Build the function that finds the largest number, even when all are negative."),
        pre: "",
        lines: ["def biggest(nums):", "    best = nums[0]", "    for n in nums:", "        if n > best:", "            best = n", "    return best", "print(biggest([-5, -2, -9]))"],
        cases: [{ out: "-2" }],
        why: tx("best listeden bir elemanla başlar, 0 ile değil. return döngüyle aynı hizada durur, yani döngü bitince çalışır.", "best starts with an item from the list, not with 0. return lines up with the loop, so it runs after the loop is done.")
      },
      {
        t: "code",
        ask: tx("is_prime(n) fonksiyonunu yaz. n asalsa True, değilse False döndürsün. 1 asal değildir.", "Write is_prime(n). Return True if n is prime and False otherwise. 1 is not prime."),
        starter: `def is_prime(n):
    `,
        solution: `def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True`,
        hint: tx("2'den n'e kadar dene. Bölen birini bulursan hemen False dön. return True döngünün içinde değil, sonrasında olmalı.", "Try 2 up to n. If one divides n, return False at once. return True belongs after the loop, not inside it."),
        tests: [
          { expr: "is_prime(13)", want: "True" },
          { expr: "is_prime(9)", want: "False" },
          { expr: "is_prime(2)", want: "True" },
          { expr: "is_prime(1)", want: "False" },
          { expr: "is_prime(35)", want: "False" }
        ]
      }
    ]
  }
];
