// Each row gives the phrase, its meaning, an example and its translation.
export const lessons = [
  {
    title: '放課後の予定',
    theme: '主語がひとりのときの動詞',
    words: [
      ['after school','放課後に','I read after school.','私は放課後に本を読みます。'],
      ['play soccer','サッカーをする','We play soccer.','私たちはサッカーをします。'],
      ['in the park','公園で','I run in the park.','私は公園で走ります。'],
      ['read a book','本を読む','I read a book.','私は本を読みます。'],
      ['at home','家で','We study at home.','私たちは家で勉強します。'],
      ['friend','友達','Ben is my friend.','ベンは私の友達です。'],
      ['with','〜と一緒に','I play with Ben.','私はベンと遊びます。'],
      ['Monday','月曜日','I swim on Monday.','私は月曜日に泳ぎます。']
    ],
    grammar: [
      ['Mia (     ) soccer after school.', 'plays','play','playing',"played", '主語の Mia は she に置き換えられるので、現在の習慣を表す play に s を付けます。'],
      ['I (     ) a book at home.', 'read','reads','reading',"reading aloud", '主語が I のときは、動詞に s を付けません。'],
      ['Ben (     ) with his friends.', 'runs','run','running',"is run", 'Ben はひとりなので、現在の習慣を表す run は runs になります。']
    ],
    passage: 'Mia plays soccer in the park with her friends after school. Ben reads a book at home.',
    reading: [
      ['ミアはどこでサッカーをしますか。','公園','家','学校',"庭", 'in the park が場所を表します。放課後、ミアは友達と公園でサッカーをします。'],
      ['ベンは家で何をしますか。','本を読む','サッカーをする','友達と走る',"泳ぐ", 'Ben reads a book at home. は「ベンは家で本を読みます」という意味です。']
    ],
    review: ['放課後に泳ぐのはケンです。','Ken swims after school.','Ken swim after school.','Ken swims before school.',"Ken swims on Sundays.", 'Ken には swims を使い、「放課後に」は after school で表します。']
  },
  {
    title: '朝の習慣',
    theme: '時刻と疑問文',
    words: [
      ['get up','起きる','I get up at six.','私は6時に起きます。'],
      ['eat breakfast','朝食を食べる','We eat breakfast at seven.','私たちは7時に朝食を食べます。'],
      ['go to school','学校へ行く','I go to school by bus.','私はバスで学校へ行きます。'],
      ['every morning','毎朝','I run every morning.','私は毎朝走ります。'],
      ['early','早く','I get up early.','私は早く起きます。'],
      ['by bus','バスで','We go there by bus.','私たちはバスでそこへ行きます。'],
      ['milk','牛乳','I drink milk.','私は牛乳を飲みます。'],
      ['what time','何時','What time is it?','何時ですか。']
    ],
    grammar: [
      ['What time (     ) you get up?', 'do','does','are',"have", '一般動詞の疑問文では、主語が you なら do を使います。'],
      ['(     ) Lisa eat breakfast?', 'Does','Do','Is',"Has", '主語が Lisa なので Does で始め、続く動詞は原形の eat にします。'],
      ['I get up (     ) seven.', 'at','on','by bus',"in", '「7時に」のように時刻を表すときは at を使います。']
    ],
    passage: 'Lisa gets up at six every morning. She eats breakfast at seven. She goes to school by bus at eight.',
    reading: [
      ['リサが朝食を食べるのは何時ですか。','7時','6時','8時',"9時", 'eats breakfast at seven から、朝食は7時だと分かります。'],
      ['リサはどうやって学校へ行きますか。','バスで','徒歩で','自転車で',"電車で", 'She goes to school by bus は「彼女はバスで学校に行きます」という意味です。']
    ],
    review: ['あなたは何時に起きますか。','What time do you get up?','What time does you get up?','What time do you eat breakfast?',"When does she get up?", 'What time で時刻を尋ね、you には do、起きるには get up を使います。']
  },
  {
    title: '週末の買い物',
    theme: '複数形と値段の尋ね方',
    words: [
      ['go shopping','買い物に行く','We go shopping on Saturday.','私たちは土曜日に買い物に行きます。'],
      ['buy','買う','I buy a pen.','私はペンを買います。'],
      ['apple','りんご','I want an apple.','私はりんごが欲しいです。'],
      ['bread','パン','We buy bread.','私たちはパンを買います。'],
      ['store','店','This is a small store.','ここは小さな店です。'],
      ['how much','いくら','How much is this bag?','このかばんはいくらですか。'],
      ['Saturday','土曜日','I work on Saturday.','私は土曜日に働きます。'],
      ['dollar','ドル','It is one dollar.','それは1ドルです。']
    ],
    grammar: [
      ['I buy two (     ).','apples','apple','an apple',"a apple", '2個なので apple に s を付けて apples にします。'],
      ['How much (     ) this bag?','is','are','do',"has", 'this bag は1つのかばんを指すので is で値段を尋ねます。'],
      ['How much (     ) these pens?','are','is','does',"am", 'these pens は複数なので are を使います。']
    ],
    passage: 'On Saturday, Tom goes shopping with his sister. He buys two apples for three dollars. His sister buys bread.',
    reading: [
      ['トムがりんご2個に払う金額はいくらですか。','3ドル','2ドル','6ドル',"5ドル", 'two apples for three dollars は「りんご2個で3ドル」という意味です。'],
      ['トムの姉妹が買うものは何ですか。','パン','りんご','牛乳',"チーズ", 'His sister buys bread. の主語はトムの姉妹、買うものはパンです。']
    ],
    review: ['このりんごは1個いくらですか。','How much is this apple?','How much are these apples?','How many apples?',"How much is this bag?", '1個を指す this apple と is を使い、How much で値段を尋ねます。']
  },
  {
    title: "家族とペット",
    theme: "be動詞と所有格",
    words: [
      ["mother", "母", "My mother is a teacher.", "私の母は先生です。"],
      ["father", "父", "My father likes music.", "私の父は音楽が好きです。"],
      ["sister", "姉・妹", "My sister is ten.", "私の姉は10歳です。"],
      ["brother", "兄・弟", "My brother is at home.", "私の弟は家にいます。"],
      ["cat", "猫", "This is my cat.", "これは私の猫です。"],
      ["small", "小さい", "It is a small dog.", "それは小さな犬です。"],
      ["family", "家族", "I love my family.", "私は家族が大好きです。"],
      ["live with", "〜と住む", "I live with my family.", "私は家族と住んでいます。"]
    ],
    grammar: [
      ["My sister (     ) ten.", "is", "am", "are", "be", "My sister は she に置き換えられるので is を使います。"],
      ["(     ) name is Ken.", "His", "He", "Him", "She", "「彼の名前」には所有格の His を使います。"],
      ["I (     ) in this photo.", "am", "is", "are", "be", "主語が I のときは am を使います。"]
    ],
    passage: "I live with my mother and my brother Ken. Ken has a small cat. Its name is Mimi.",
    reading: [
      ["ケンは話し手とどのような関係ですか。", "兄弟", "父親", "先生", "おじ", "my brother Ken は「私の兄弟のケン」です。"],
      ["ミミは何ですか。", "猫", "犬", "鳥", "ウサギ", "a small cat の名前が Mimi です。"]
    ],
    review: ["これは私の猫です。", "This is my cat.", "This is his cat.", "These are my cats.", "It is your cat.", "my cat で「私の猫」を表します。"],
  },
  {
    title: "教室の持ち物",
    theme: "this・that・these・those",
    words: [
      ["pencil", "鉛筆", "This is my pencil.", "これは私の鉛筆です。"],
      ["eraser", "消しゴム", "I have an eraser.", "私は消しゴムを持っています。"],
      ["desk", "机", "The pen is on the desk.", "ペンは机の上にあります。"],
      ["chair", "いす", "This chair is blue.", "このいすは青いです。"],
      ["notebook", "ノート", "I need a notebook.", "私はノートが必要です。"],
      ["bag", "かばん", "My bag is red.", "私のかばんは赤いです。"],
      ["open your book", "本を開く", "Please open your book.", "本を開いてください。"],
      ["on the desk", "机の上に", "The book is on the desk.", "本は机の上にあります。"]
    ],
    grammar: [
      ["(     ) are my pencils.", "These", "This", "That", "They is", "近くにある複数の物には These を使います。"],
      ["That (     ) my bag.", "is", "am", "are", "be", "That が指す物は1つなので is を使います。"],
      ["遠くの複数のいすを指す表現を選ぼう。", "Those chairs", "These chairs", "This chair", "That chair", "遠くにある複数の物には Those を使います。"]
    ],
    passage: "This is my classroom. My bag is on my chair. These two notebooks on the desk are for English class.",
    reading: [
      ["かばんはどこにありますか。", "いすの上", "机の上", "机の下", "かばんの中", "My bag is on my chair. に場所が書いてあります。"],
      ["英語の授業用のノートは何冊ありますか。", "2冊", "1冊", "3冊", "4冊", "These two notebooks が「この2冊のノート」です。"]
    ],
    review: ["これらは私の鉛筆です。", "These are my pencils.", "This is my pencil.", "Those are her pencils.", "These are my erasers.", "近くにある複数の鉛筆には These are を使います。"],
  },
  {
    title: "好きな食べ物",
    theme: "like と否定文",
    words: [
      ["rice", "ご飯", "I eat rice for lunch.", "私は昼食にご飯を食べます。"],
      ["banana", "バナナ", "I like bananas.", "私はバナナが好きです。"],
      ["egg", "卵", "I want an egg.", "私は卵が1つ欲しいです。"],
      ["salad", "サラダ", "We have salad for lunch.", "私たちは昼食にサラダを食べます。"],
      ["juice", "ジュース", "She drinks juice.", "彼女はジュースを飲みます。"],
      ["lunch", "昼食", "Lunch is at noon.", "昼食は正午です。"],
      ["fruit", "果物", "I eat fruit every day.", "私は毎日果物を食べます。"],
      ["for lunch", "昼食に", "I have soup for lunch.", "私は昼食にスープを食べます。"]
    ],
    grammar: [
      ["I (     ) like eggs.", "do not", "does not", "am not", "is not", "主語が I の一般動詞の否定には do not を使います。"],
      ["Aya does not (     ) salad.", "like", "likes", "liking", "liked", "does not の後は動詞の原形 like です。"],
      ["We (     ) juice.", "like", "likes", "liking", "liked", "主語が We のとき、現在の一般動詞には原形を使います。"]
    ],
    passage: "Aya likes bananas, but she does not like eggs. Today she has rice and salad for lunch. She drinks juice.",
    reading: [
      ["アヤはどの食べ物が好きですか。", "バナナ", "卵", "本文では分からない", "サラダ", "Aya likes bananas と書いてあります。"],
      ["今日アヤが飲むものは何ですか。", "ジュース", "水", "牛乳", "お茶", "She drinks juice. が飲み物を伝えています。"]
    ],
    review: ["彼は卵が好きではありません。", "He does not like eggs.", "He does not likes eggs.", "He likes eggs.", "She does not like eggs.", "He には does not を使い、その後に like を置きます。"],
  },
  {
    title: "できること",
    theme: "can と can’t",
    words: [
      ["swim", "泳ぐ", "I can swim.", "私は泳げます。"],
      ["run fast", "速く走る", "Ken can run fast.", "ケンは速く走れます。"],
      ["sing", "歌う", "We sing together.", "私たちは一緒に歌います。"],
      ["dance", "踊る", "She can dance.", "彼女は踊れます。"],
      ["cook", "料理する", "I cook with my dad.", "私は父と料理します。"],
      ["ride a bike", "自転車に乗る", "I ride a bike to school.", "私は自転車で学校へ行きます。"],
      ["well", "上手に", "Mina can sing well.", "ミナは歌が上手です。"],
      ["help", "手伝う", "Can you help me?", "手伝ってくれますか。"]
    ],
    grammar: [
      ["Ken can (     ) fast.", "run", "runs", "running", "ran", "can の後は動詞の原形 run です。"],
      ["(     ) you swim?", "Can", "Are", "Does", "Is", "できるか尋ねる文では Can を主語 you の前に置きます。"],
      ["Can she dance? — Yes, she (     ).", "can", "is", "does", "has", "Can の質問には Yes, she can. と答えられます。"]
    ],
    passage: "Mina can sing well. She cannot dance. Her friend Leo can dance, and he can help Mina.",
    reading: [
      ["ミナは何が得意ですか。", "歌うこと", "踊ること", "料理すること", "自転車に乗ること", "Mina can sing well. は歌が上手だという意味です。"],
      ["誰がミナを手伝えますか。", "レオ", "ケン", "ミナの父", "エミ", "he は直前に出てきた Leo を指します。"]
    ],
    review: ["私は自転車に乗れません。", "I cannot ride a bike.", "I can ride a bike.", "I am not a bike.", "I cannot swim.", "cannot を動詞の前に置くと「できない」になります。"],
  },
  {
    title: "天気と服",
    theme: "天気を表す It",
    words: [
      ["sunny", "晴れた", "It is sunny today.", "今日は晴れです。"],
      ["rainy", "雨の", "It is rainy today.", "今日は雨です。"],
      ["cold", "寒い", "It is cold outside.", "外は寒いです。"],
      ["hot", "暑い", "It is hot today.", "今日は暑いです。"],
      ["coat", "コート", "I wear a coat.", "私はコートを着ます。"],
      ["umbrella", "傘", "Take your umbrella.", "傘を持っていってください。"],
      ["outside", "外で", "We play outside.", "私たちは外で遊びます。"],
      ["put on", "身に着ける", "Put on your coat.", "コートを着てください。"]
    ],
    grammar: [
      ["(     ) is sunny today.", "It", "I", "They", "He", "天気を表す文の主語には It を使います。"],
      ["Is it cold? — Yes, it (     ).", "is", "does", "can", "has", "Is it の質問には Yes, it is. と答えます。"],
      ["It (     ) not hot today.", "is", "am", "are", "does", "主語の It に続く be動詞は is です。"]
    ],
    passage: "It is rainy and cold today. Emi puts on her coat. She takes an umbrella to school.",
    reading: [
      ["今日の天気はどうですか。", "雨で寒い", "晴れて暑い", "晴れて寒い", "雪で寒い", "rainy and cold は「雨で寒い」です。"],
      ["エミは学校に何を持っていきますか。", "傘", "帽子", "手袋", "本", "takes an umbrella to school に持ち物が書いてあります。"]
    ],
    review: ["今日は晴れています。", "It is sunny today.", "It is rainy today.", "We are sunny today.", "It is sunny tomorrow.", "天気を表す It is に sunny を続けます。"],
  },
  {
    title: "町で道を聞く",
    theme: "場所を表す前置詞",
    words: [
      ["station", "駅", "This is the station.", "ここは駅です。"],
      ["library", "図書館", "I read in the library.", "私は図書館で本を読みます。"],
      ["park", "公園", "We play in the park.", "私たちは公園で遊びます。"],
      ["hospital", "病院", "The hospital is near here.", "病院はこの近くです。"],
      ["next to", "〜の隣に", "The store is next to the park.", "店は公園の隣にあります。"],
      ["in front of", "〜の前に", "I am in front of the station.", "私は駅の前にいます。"],
      ["near", "〜の近くに", "I live near the school.", "私は学校の近くに住んでいます。"],
      ["turn left", "左に曲がる", "Turn left here.", "ここで左に曲がってください。"]
    ],
    grammar: [
      ["The library is next (     ) the park.", "to", "at", "on", "by", "next to のまとまりで「〜の隣に」です。"],
      ["(     ) is the station? — It is near here.", "Where", "When", "Who", "What", "場所を尋ねる疑問詞は Where です。"],
      ["The bus is in front (     ) the school.", "of", "to", "with", "by", "in front of で「〜の前に」を表します。"]
    ],
    passage: "Meet me in front of the station at ten. We can go to the library together. The library is next to the park.",
    reading: [
      ["どこで待ち合わせますか。", "駅の前", "公園の中", "図書館の中", "病院の隣", "Meet me in front of the station が集合場所を示しています。"],
      ["公園の隣にあるのは何ですか。", "図書館", "病院", "学校", "駅", "The library is next to the park. が建物の位置を示しています。"]
    ],
    review: ["駅はこの近くです。", "The station is near here.", "The station is in the park.", "The station is far from here.", "The park is near here.", "near here で「この近くに」を表します。"],
  },
  {
    title: "放課後のクラブ",
    theme: "曜日と頻度",
    words: [
      ["club", "クラブ", "I am in the music club.", "私は音楽クラブに入っています。"],
      ["practice", "練習する", "We practice after school.", "私たちは放課後に練習します。"],
      ["Tuesday", "火曜日", "We meet on Tuesday.", "私たちは火曜日に集まります。"],
      ["Friday", "金曜日", "I play tennis on Friday.", "私は金曜日にテニスをします。"],
      ["sometimes", "ときどき", "I sometimes play tennis.", "私はときどきテニスをします。"],
      ["usually", "たいてい", "I usually walk to school.", "私はたいてい歩いて学校へ行きます。"],
      ["play tennis", "テニスをする", "We play tennis together.", "私たちは一緒にテニスをします。"],
      ["every week", "毎週", "We meet every week.", "私たちは毎週集まります。"]
    ],
    grammar: [
      ["We practice (     ) Friday.", "on", "at", "by", "from", "曜日の前には on を使います。"],
      ["「毎週」に当たる表現を選ぼう。", "every week", "every day", "every morning", "this week", "week は週なので every week は「毎週」です。"],
      ["「私はたいてい歩いて学校に行く」に合う語を選ぼう。 I (     ) walk to school.", "usually", "never", "today", "always", "usually は「たいてい」を表します。"]
    ],
    passage: "The tennis club meets on Tuesday and Friday. We usually practice outside. On rainy days, we play in the school gym.",
    reading: [
      ["クラブは何曜日に集まりますか。", "火曜日と金曜日", "月曜日と金曜日", "火曜日と木曜日", "水曜日と金曜日", "Tuesday and Friday が活動する曜日です。"],
      ["雨の日はどこでテニスをしますか。", "学校の体育館", "公園", "教室", "駅の前", "school gym は「学校の体育館」です。"]
    ],
    review: ["私たちは金曜日にテニスをします。", "We play tennis on Friday.", "We play tennis on Tuesday.", "We play tennis every morning.", "We watch tennis on Friday.", "「金曜日に」は on Friday です。"],
  },
  {
    title: "今、何をしている？",
    theme: "現在進行形",
    words: [
      ["now", "今", "I am reading now.", "私は今読書中です。"],
      ["study", "勉強する", "I study English.", "私は英語を勉強します。"],
      ["write", "書く", "I write my name.", "私は自分の名前を書きます。"],
      ["listen to music", "音楽を聴く", "I listen to music at home.", "私は家で音楽を聴きます。"],
      ["watch TV", "テレビを見る", "We watch TV together.", "私たちは一緒にテレビを見ます。"],
      ["picture", "絵", "This is my picture.", "これは私の絵です。"],
      ["letter", "手紙", "I write a letter.", "私は手紙を書きます。"],
      ["room", "部屋", "She is in her room.", "彼女は自分の部屋にいます。"]
    ],
    grammar: [
      ["I am (     ) English now.", "studying", "study", "studies", "studied", "今していることは am と動詞の ing形で表せます。"],
      ["He (     ) writing a letter.", "is", "am", "are", "be", "主語が He なら is writing になります。"],
      ["(     ) they watching TV?", "Are", "Do", "Is", "Am", "they の進行形を質問するときは Are they で始めます。"]
    ],
    passage: "It is Sunday afternoon. Lou is writing a letter in his room. His sister is listening to music. Their father is watching TV.",
    reading: [
      ["ルーは今何をしていますか。", "手紙を書いている", "音楽を聴いている", "テレビを見ている", "宿題をしている", "Lou is writing a letter に行動が書いてあります。"],
      ["テレビを見ているのは誰ですか。", "二人の父", "ルー", "ルーの姉妹", "ルーの母", "Their father is watching TV. が該当する文です。"]
    ],
    review: ["彼女は今、音楽を聴いています。", "She is listening to music now.", "She is watching TV now.", "She listens to music every day.", "She is listening to music at night.", "is listening と now で今していることを表します。"],
  },
  {
    title: "庭にあるもの",
    theme: "there is・there are",
    words: [
      ["garden", "庭", "We have a garden.", "私たちには庭があります。"],
      ["flower", "花", "This flower is yellow.", "この花は黄色です。"],
      ["bird", "鳥", "A bird is in the tree.", "鳥が木の中にいます。"],
      ["window", "窓", "Open the window, please.", "窓を開けてください。"],
      ["bench", "ベンチ", "I sit on the bench.", "私はベンチに座ります。"],
      ["under", "〜の下に", "The ball is under the desk.", "ボールは机の下にあります。"],
      ["behind", "〜の後ろに", "The cat is behind the door.", "猫はドアの後ろにいます。"],
      ["two birds", "2羽の鳥", "I see two birds.", "私は2羽の鳥を見ます。"]
    ],
    grammar: [
      ["There (     ) a bench in the garden.", "is", "am", "are", "be", "ベンチが1台なので There is を使います。"],
      ["There (     ) two birds in the tree.", "are", "is", "am", "am not", "2羽と複数なので There are を使います。"],
      ["「机の下に」に合う表現を選ぼう。", "under the desk", "on the desk", "behind the desk", "next to the desk", "under は「〜の下に」です。"]
    ],
    passage: "There is a bench in our garden. There are two birds under the bench. I can see them from my window.",
    reading: [
      ["庭にベンチは何台ありますか。", "1台", "2台", "3台", "4台", "a bench がベンチ1台を表します。"],
      ["鳥はどこにいますか。", "ベンチの下", "窓の後ろ", "ベンチの上", "木の中", "under the bench は「ベンチの下に」です。"]
    ],
    review: ["庭には花が2本あります。", "There are two flowers in the garden.", "There is a flower in the garden.", "There are two birds in the garden.", "There are two trees in the garden.", "two flowers は複数なので There are を使います。"],
  }
];

export const subjects = { integrated:'総合学習', vocabulary:'単語・熟語', grammar:'文法', reading:'読解' };
export const groups = ['ABCDEF','GHIJKL','MNOPQR','STUVWXYZ'];
// Keep the missing letter, the spoken word and the example together.
const examples = {
  a: ['apple', 'りんご', 'I eat an apple.', 'msz'],
  b: ['ball', 'ボール', 'I kick the ball.', 'kpz'],
  c: ['cat', '猫', 'I see a cat.', 'vlz'],
  d: ['dog', '犬', 'This is my dog.', 'xqz'],
  e: ['egg', '卵', 'I eat an egg.', 'oiz'],
  f: ['fish', '魚', 'I see a fish.', 'kzq'],
  g: ['girl', '女の子', 'The girl can swim.', 'ptz'],
  h: ['hat', '帽子', 'I wear a hat.', 'vzq'],
  i: ['ink', 'インク', 'The ink is blue.', 'oaz'],
  j: ['juice', 'ジュース', 'I drink juice.', 'gsz'],
  k: ['kite', 'たこ（空に飛ばすもの）', 'I fly a kite.', 'zpq'],
  l: ['lion', 'ライオン', 'The lion is big.', 'nmz'],
  m: ['moon', '月（空に見える天体）', 'I see the moon.', 'fgz'],
  n: ['nose', '鼻', 'Touch your nose.', 'tkz'],
  o: ['orange', 'オレンジ', 'I eat an orange.', 'eiz'],
  p: ['pen', 'ペン', 'I have a pen.', 'jlz'],
  q: ['queen', '女王', 'The queen has a crown.', 'cgz'],
  r: ['rabbit', 'ウサギ', 'The rabbit can jump.', 'lwz'],
  s: ['sun', '太陽', 'The sun is bright.', 'zkq'],
  t: ['tree', '木', 'I see a tree.', 'dpz'],
  u: ['umbrella', '傘', 'I have an umbrella.', 'aez'],
  v: ['violin', 'バイオリン', 'I play the violin.', 'bfz'],
  w: ['water', '水', 'I drink water.', 'vjz'],
  x: ['box', '箱', 'Open the box.', 'kzq'],
  y: ['yellow', '黄色', 'The sun is yellow.', 'dgz'],
  z: ['zebra', 'シマウマ', 'I see a zebra.', 'sjq']
};

export function question(stage, instruction, body, audio, [answer, ...choices]) {
  const explanation = choices.pop();
  const options = [answer, ...choices];
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return {stage, instruction, body, audio, options, correct:options.indexOf(answer), explanation};
}

export function alphabet(unit) {
  return [...groups[unit]].flatMap(letter => {
    const i = letter.charCodeAt(0) - 65;
    const lower = letter.toLowerCase();
    const [word, meaning, sentence, distractors] = examples[lower];
    const alternatives = [25, 1, 2].map(offset => String.fromCharCode(97 + (i + offset) % 26));
    const gap = question('単語の中の文字',`「${meaning}」の空欄を埋めよう`,word.replace(lower,'_'), '',
      [lower,...distractors,`${word} の空欄には ${lower} が入ります。`]);
    gap.answerAudio = word + '. ' + sentence;
    return [
      question('大文字と小文字','同じ文字の小文字を選ぼう',letter,letter,
        [lower,...alternatives,`${letter} の小文字は ${lower} です。例：${word}`]),
      gap
    ];
  });
}

export function gradeFive(unit, mode) {
  const {words, grammar, passage, reading, review} = lessons[unit];
  const sections = {
    vocabulary: words.map(([word,meaning,example,translation],i) =>
      question('単語・熟語','日本語の意味を選ぼう',word,word,
        [meaning,words[(i+1)%words.length][1],words[(i+3)%words.length][1],words[(i+5)%words.length][1],example+'\n'+translation])),
    grammar: grammar.map(([body,...answers]) => question('文法',body.includes('(     )') ? '空欄に入る表現を選ぼう' : '当てはまる表現を選ぼう',body,'',answers)),
    reading: reading.map(([instruction,...answers]) => question('読解',instruction,passage,'',answers))
  };
  if (mode !== 'integrated') return sections[mode];
  return [...sections.vocabulary, ...sections.grammar, ...sections.reading,
    question('まとめ','日本語に合う英文を選ぼう',review[0],'',review.slice(1))];
}
