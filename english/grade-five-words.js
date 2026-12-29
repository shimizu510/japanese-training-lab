import {question} from './material.js?v=grade5-session-parity';

// Independent selection against Eiken Grade 5 scenarios and MEXT elementary English.
const topics = [
  ['自己紹介・人', `
name|名前
first name|名（下の名前）
last name|姓（名字）
age|年齢
birthday|誕生日
address|住所
America|アメリカ
Canada|カナダ
Canadian|カナダ人の
boy|男の子
Mr.|〜さん（男性の姓の前）
Ms.|〜さん（女性の姓の前）
Mrs.|〜さん（既婚女性の姓の前）
girl|女の子
child|子ども
baby|赤ちゃん
man|男性
woman|女性
person|一人の人
people|人々
friend|友達
classmate|クラスメート
neighbor|近所の人
student|生徒
teacher|先生
doctor|医師
nurse|看護師
cook|料理人
driver|運転手
singer|歌手
player|選手
worker|働く人
farmer|農家の人
`],
  ['家族・家', `
family|家族
parent|親
mother|母
father|父
brother|兄・弟
sister|姉・妹
grandmother|祖母
grandfather|祖父
uncle|おじ
aunt|おば
cousin|いとこ
son|息子
daughter|娘
home|自宅
house|一軒の家
room|部屋
kitchen|台所
bathroom|浴室
bedroom|寝室
door|ドア
window|窓
wall|壁
floor|床
bed|ベッド
living room|居間
table|テーブル
chair|いす
clock|時計
garden|庭
yard|家の敷地にある庭
family photo|家族の写真
box|箱
key|鍵
`],
  ['学校と教科', `
school|学校
class|授業
classroom|教室
lesson|レッスン
desk|机
book|本
notebook|ノート
page|ページ
pen|ペン
pencil|鉛筆
eraser|消しゴム
ruler|定規
bag|かばん
paper|紙
question|質問
answer|答え
test|テスト
homework|宿題
English|英語
Japanese|日本語
math|数学
science|理科
art|美術
music|音楽
subject|教科
letter|手紙
word|単語
story|物語
dictionary|辞書
textbook|教科書
pencil case|筆箱
music room|音楽室
French|フランス語
Chinese|中国語
Korean|韓国語
workbook|問題集
`],
  ['食事と飲み物', `
breakfast|朝食
lunch|昼食
dinner|夕食
meal|食事
lunch box|弁当箱
school lunch|学校給食
food|食べ物
rice|ご飯
bread|パン
egg|卵
meat|肉
fish|魚
chicken|鶏肉
beef|牛肉
pork|豚肉
soup|スープ
salad|サラダ
sandwich|サンドイッチ
pizza|ピザ
cake|ケーキ
cookie|クッキー
apple pie|アップルパイ
ice cream|アイスクリーム
chocolate|チョコレート
water|水
milk|牛乳
juice|ジュース
tea|お茶
coffee|コーヒー
sugar|砂糖
salt|塩
fruit|果物
vegetable|野菜
`],
  ['果物・野菜・食卓', `
apple|りんご
orange|オレンジ
banana|バナナ
lemon|レモン
grape|ぶどう
strawberry|いちご
peach|桃
pear|洋なし
watermelon|スイカ
melon|メロン
potato|じゃがいも
tomato|トマト
onion|玉ねぎ
carrot|にんじん
cabbage|キャベツ
corn|とうもろこし
pasta|パスタ
cheese|チーズ
butter|バター
yogurt|ヨーグルト
cup|カップ
glass|グラス
bottle|びん
plate|皿
bowl|深めの器
fork|フォーク
spoon|スプーン
knife|ナイフ
`],
  ['服・持ち物・色', `
clothes|衣服
shirt|シャツ
T-shirt|Tシャツ
coat|コート
cap|つばのある帽子
baseball cap|野球帽
jacket|ジャケット
dress|ワンピース
skirt|スカート
pants|ズボン
sock|靴下
shoe|靴
hat|帽子
glove|手袋
umbrella|傘
watch|腕時計
camera|カメラ
phone|電話
computer|コンピューター
color|色
red|赤
blue|青
yellow|黄色
green|緑
white|白
black|黒
brown|茶色
pink|ピンク
purple|紫
gray|灰色
`],
  ['町・買い物・交通', `
town|町
city|都市
country|国
street|通り
road|道路
park|公園
library|図書館
hospital|病院
station|駅
store|店
supermarket|スーパーマーケット
restaurant|レストラン
hotel|ホテル
museum|博物館
zoo|動物園
bank|銀行
bus ticket|バスの切符
taxi|タクシー
shopping mall|ショッピングモール
post office|郵便局
bus stop|バス停
airport|空港
ticket|切符
map|地図
car|自動車
bus|バス
train|電車
bike|自転車
bicycle|自転車
plane|飛行機
boat|小型の船
ship|大型の船
money|お金
dollar|ドル
yen|円
price|値段
bookstore|書店
building|建物
bench|ベンチ
shop|小売店
gift|贈り物
`],
  ['休日・スポーツ・音楽', `
hobby|趣味
sport|スポーツ
game|試合
team|チーム
club|クラブ
ball|ボール
soccer|サッカー
baseball|野球
basketball|バスケットボール
tennis|テニス
volleyball|バレーボール
swimming|水泳
pool|プール
swimming pool|水泳用プール
movie|映画
picture|絵
photo|写真
song|歌
piano|ピアノ
guitar|ギター
violin|バイオリン
trumpet|トランペット
party|パーティー
trip|旅行
vacation|休暇
festival|祭り
newspaper|新聞
magazine|雑誌
racket|ラケット
skating|スケート
skiing|スキー
softball|ソフトボール
picnic|ピクニック
TV|テレビ
video game|テレビゲーム・ビデオゲーム
`],
  ['自然・動物・天気', `
animal|動物
pet|ペット
doghouse|犬小屋
dog|犬
cat|猫
bird|鳥
rabbit|ウサギ
horse|馬
cow|牛
pig|ブタ
sheep|ヒツジ
duck|アヒル
monkey|サル
lion|ライオン
elephant|ゾウ
bear|クマ
panda|パンダ
tiger|トラ
tree|木
flower|花
grass|草
mountain|山
river|川
lake|湖
sea|海
beach|浜辺
sky|空
sun|太陽
moon|月（天体）
star|星
weather|天気
rain|雨
snow|雪
wind|風
cloud|雲
`],
  ['曜日・月・季節と時刻', `
Monday|月曜日
Tuesday|火曜日
Wednesday|水曜日
Thursday|木曜日
Friday|金曜日
Saturday|土曜日
Sunday|日曜日
January|1月
February|2月
March|3月
April|4月
May|5月
June|6月
July|7月
August|8月
September|9月
October|10月
November|11月
December|12月
spring|春
summer|夏
fall|秋
autumn|秋
winter|冬
morning|朝
afternoon|午後
evening|夕方・晩
night|夜
noon|正午
a.m.|午前
p.m.|午後（時刻表記）
midnight|真夜中
weekend|週末
holiday|休日
day|日
week|週
month|月（期間）
year|年
time|時間
calendar|カレンダー
hour|1時間
half|半分
quarter|4分の1
minute|分
meter|メートル
`],
  ['数・順番', `
zero|0
one|1
two|2
three|3
four|4
five|5
six|6
seven|7
eight|8
nine|9
ten|10
eleven|11
twelve|12
thirteen|13
fourteen|14
fifteen|15
sixteen|16
seventeen|17
eighteen|18
nineteen|19
twenty|20
thirty|30
forty|40
fifty|50
sixty|60
seventy|70
eighty|80
ninety|90
hundred|100
thousand|1,000
first|第1の
second|第2の／秒（時間）
third|第3の
fourth|第4の
fifth|第5の
sixth|第6の
seventh|第7の
eighth|第8の
ninth|第9の
tenth|第10の
eleventh|第11の
twelfth|第12の
thirteenth|第13の
fourteenth|第14の
fifteenth|第15の
sixteenth|第16の
seventeenth|第17の
eighteenth|第18の
nineteenth|第19の
twentieth|第20の
twenty-first|第21の
twenty-second|第22の
twenty-third|第23の
twenty-fourth|第24の
twenty-fifth|第25の
twenty-sixth|第26の
twenty-seventh|第27の
twenty-eighth|第28の
twenty-ninth|第29の
thirtieth|第30の
thirty-first|第31の
`],
  ['基本動詞・動作と気持ち', `
be|〜である
have|持っている
do|する
can|〜できる
go|行く
come|来る
get|手に入れる
give|あげる
take|取る
bring|持ってくる
make|作る
use|使う
keep|保つ
put|置く
open|開ける
close|閉める
start|始める
finish|終える
help|手伝う
need|必要とする
want|欲しい
like|好きである
love|大好きである
know|知っている
think|思う
understand|理解する
remember|覚えている
find|見つける
choose|選ぶ
try|試す
arrive|到着する
leave|出発する・去る
`],
  ['基本動詞・会話と学習', `
eat|食べる
drink|飲む
sleep|眠る
wake|目が覚める
sing|歌う
speak|話す
say|言う
tell|伝える
talk|会話する
ask|尋ねる
call|電話をかける
see|見える
look|目を向ける
hear|聞こえる
listen|耳を傾ける
watch TV|テレビを見る
read|読む
write|書く
learn|学ぶ
study|勉強する
teach|教える
draw|線で描く
paint|絵の具で描く
show|見せる
spell|つづる
repeat|繰り返す
practice|練習する
check|確認する
`],
  ['基本動詞・移動と生活', `
walk|歩く
run|走る
jump|跳ぶ
swim|泳ぐ
ride|乗る
drive|運転する
fly|飛ぶ
stand|立つ
sit|座る
stop|止まる
wait|待つ
stay|滞在する
live|住む
move|動く
carry|運ぶ
buy|買う
sell|売る
pay|支払う
wear|身に着けている
wash|洗う
clean|掃除する
work|働く
meet|会う
visit|訪ねる
play|遊ぶ
enjoy|楽しむ
dance|踊る
catch|捕る
throw|投げる
cut|切る
grow|育つ
turn|向きを変える
borrow|借りる
lend|貸す
`],
  ['様子・気持ち・天気', `
big|大きい
small|小さい
tall|背が高い
short|短い
long|長い
old|古い
new|新しい
young|若い
good|よい
bad|悪い
happy|うれしい
sad|悲しい
tired|疲れた
hungry|空腹の
thirsty|のどが渇いた
busy|忙しい
free|暇な
fine|元気な
sick|具合が悪い
easy|簡単な
difficult|難しい
interesting|興味深い
fun|楽しい
favorite|お気に入りの
beautiful|美しい
cute|かわいい
nice|すてきな
kind|親切な
strong|強い
weak|弱い
fast|速い
slow|遅い
right|正しい
wrong|間違った
different|異なる
same|同じ
hot|暑い
cold|寒い
warm|暖かい
cool|涼しい
sunny|晴れた
cloudy|曇った
rainy|雨の
snowy|雪の
delicious|おいしい
sweet|甘い
angry|怒った
popular|人気のある
sorry|申し訳なく思う
sure|確信している
`],
  ['時・頻度・量', `
now|今
today|今日
tomorrow|明日
yesterday|昨日
then|そのとき
early|早く
late|遅れて
always|いつも
usually|たいてい
often|よく
next|次の
last|前回の・最後の
sometimes|ときどき
never|一度も〜ない
again|もう一度
soon|もうすぐ
together|一緒に
alone|ひとりで
well|上手に
very|とても
too|〜も（文末）
only|〜だけ
really|本当に
much|多くの（数えられない名詞に）
many|多くの（数えられる名詞に）
some|いくつかの
all|すべての
every|どの〜も
both|両方
here|ここに
there|そこに
inside|内側に
outside|外で
up|上へ
down|下へ
`],
  ['代名詞・疑問詞・つなぎ言葉', `
I|私は
me|私を・私に
my|私の
mine|私のもの
you|あなた（は・を・に）
your|あなたの
yours|あなたのもの
he|彼は
him|彼を・彼に
his|彼の
she|彼女は
her|彼女の
hers|彼女のもの
we|私たちは
us|私たちを・私たちに
our|私たちの
ours|私たちのもの
they|彼らは
them|彼らを・彼らに
their|彼らの
theirs|彼らのもの
it|それは
one of|〜のうちの1つ
its|それの
this|これ
that|あれ
these|これら
those|あれら
who|誰
what|何
when|いつ
where|どこ
which|どちら
whose|誰の
why|なぜ
how|どのように
and|そして
or|または
but|しかし
because|〜だから
if|もし〜なら
not|〜ではない（否定）
a|ある1つの（子音で始まる音の前）
an|ある1つの（母音で始まる音の前）
the|その（特定のものを指す）
so|だから
can't|〜できない
don't|〜しない（I・youなど）
doesn't|〜しない（he・sheなど）
isn't|〜ではない（is の否定）
aren't|〜ではない（are の否定）
`],
  ['前置詞・位置', `
in|〜の中に
on|〜の上に（接して）
at|〜で（地点）
under|〜の下に
over|〜の上方に
above|〜より高いところに
behind|〜の後ろに
near|〜の近くに
between|〜の間に（2つ）
to|〜へ
from|〜から
into|〜の中へ
out of|〜の外へ
for|〜のために
with|〜と一緒に
without|〜なしで
about|〜について
of|〜の
by|〜のそばに
before|〜より前に
after|〜のあとに
until|〜まで（継続）
around|〜の周りに
across|〜を横切って
through|〜を通り抜けて
left|左
straight|まっすぐ
next to|〜の隣に
in front of|〜の前に
`],
  ['日常の熟語', `
get up|起きる
wake up|目を覚ます
go to bed|寝る
go to school|学校へ行く
go home|家に帰る
come home|帰宅して来る
take a bath|お風呂に入る
brush your teeth|歯を磨く
wash your hands|手を洗う
put on|着る（動作）
take off|脱ぐ
eat breakfast|朝食を食べる
have lunch|昼食をとる
make dinner|夕飯を作る
do homework|宿題をする
read a book|本を読む
listen to music|音楽を聴く
play soccer|サッカーをする
play tennis|テニスをする
play the piano|ピアノを弾く
ride a bike|自転車に乗る
go shopping|買い物に行く
look at|〜を見る
look for|〜を探す
wait for|〜を待つ
talk about|〜について話す
live with|〜と住む
take a picture|写真を撮る
have fun|楽しむ
run fast|速く走る
sit down|座る
stand up|立ち上がる
go hiking|ハイキングに行く
go jogging|ジョギングに行く
go swimming|泳ぎに行く
get to|〜に着く
come in|中に入る
come back|戻ってくる
have breakfast|朝食をとる
`],
  ['時刻・道案内・生活の表現', `
after school|放課後に
before lunch|昼食前に
every day|毎日
every week|毎週
every weekend|毎週末
every morning|毎朝
in the morning|朝に
in the afternoon|午後に
at night|夜に
on Sunday|日曜日に
on the weekend|週末に
at home|家で
at school|学校で
in the park|公園で
by bus|バスで
by train|電車で
on foot|徒歩で
turn left|左に曲がる
turn right|右に曲がる
go straight|直進する
on your left|あなたの左側に
on your right|あなたの右側に
for lunch|昼食に
a lot of|たくさんの
a little|少し
very much|とても（感謝・好みの強調）
of course|もちろん
what time|何時
o'clock|ちょうど〜時
next Friday|次の金曜日
how many|いくつ
how much|いくら
how old|何歳
`],
  ['あいさつ・会話表現', `
hello|こんにちは
good morning|おはようございます
good afternoon|こんにちは（午後のあいさつ）
good evening|こんばんは
good night|おやすみなさい
goodbye|さようなら
see you|またね
see you tomorrow|また明日
thank you|ありがとう
thank you very much|本当にありがとうございます
you're welcome|どういたしまして
excuse me|すみません（呼びかけ）
I'm sorry|ごめんなさい
I see|なるほど
nice to meet you|はじめまして
how are you|お元気ですか
I'm fine|元気です
here you are|はい、どうぞ
good job|よくできました
I don't know|わかりません
can I have|〜をもらってもいいですか
I'd like|〜が欲しいです
I'm from|私は〜出身です
what about you|あなた（は・を・に）どうですか
just a minute|少々お待ちください
all right|わかりました
no problem|問題ありません
please|お願いします
yes|はい
no|いいえ
let's go|行きましょう
can I help you|ご用件をうかがいましょうか
may I come in|入ってもいいですか
happy birthday|誕生日おめでとう
good luck|がんばってね（幸運を祈る）
I do, too|私もそうです
that's right|そのとおりです
that's OK|大丈夫です・気にしないで
have a nice day|よい一日を
`],
  ['体・健康・身のまわり', `
body|体
head|頭
face|顔
hair|髪
eye|目
ear|耳
nose|鼻
mouth|口
tooth|歯
hand|手
finger|指
arm|腕
leg|脚
foot|足
back|背中
heart|心臓
cold medicine|かぜ薬
bus driver|バスの運転手
help your mother|お母さんを手伝う
open your book|本を開く
`],
].map(([title, rows]) => ({
  title,
  words: rows.trim().split('\n').map(row => row.split('|')),
}));

// Register this set last to preserve the saved IDs of existing sets.
const starter = {
  title: '最初の一歩・I am と be動詞',
  words: [
    ['am', 'I と組み合わせる be動詞'],
    ['is', 'he・she・it などと組み合わせる be動詞'],
    ['are', 'you・we・they などと組み合わせる be動詞'],
    ['I am', '私は〜です'],
    ['you are', 'あなたは〜です'],
    ['he is', '彼は〜です'],
    ['she is', '彼女は〜です'],
    ['it is', 'それは〜です'],
    ['we are', '私たちは〜です'],
    ['they are', '彼らは〜です'],
    ["I'm", 'I am の短縮形'],
    ["you're", 'you are の短縮形'],
  ],
};
export const wordTopics = [starter, ...topics];

const setSize = 12;
export const wordSets = [];
for (const topic of [...topics, starter]) {
  topic.sets = [];
  const sets = Math.ceil(topic.words.length / setSize);
  for (let i = 0; i < sets; i++) {
    const start = Math.floor(i * topic.words.length / sets);
    const end = Math.floor((i + 1) * topic.words.length / sets);
    const set = {
      title: topic.title + ' ' + (topic.sets.length + 1),
      words: topic.words.slice(start, end),
      topicWords: topic.words,
      unit: wordSets.length,
    };
    topic.sets.push(set);
    wordSets.push(set);
  }
}

const usage = {
  "am": "I am a student. は「私は生徒です」。主語が I のときは am を使います。",
  "is": "She is my friend. は「彼女は私の友達です」。she には is を使います。",
  "are": "You are kind. は「あなたは親切です」。you には are を使います。",
  "I am": "I am happy. は「私はうれしいです」。会話では I’m と短く言えます。",
  "you're": "You’re kind. は You are kind. と同じ意味です。",

  "a": "a book は「1冊の本」。文字ではなく、次の単語の最初の音で a / an を選びます。",
  "an": "an apple は「りんご1個」。apple は母音の音で始まります。",
  "the": "the door は会話の相手にもどのドアか分かるときに使います。",
  "get up": "I get up at seven. は「私は7時に起きます」。",
  "wake up": "wake up は目が覚めること、get up は起き上がることを表します。",
  "look at": "Look at the sky. は「空を見て」です。",
  "look for": "I am looking for my pen. は「ペンを探しています」。",
  "listen to music": "何を聴くのかを listen の後に続けるときは to を使います。",
  "play the piano": "楽器を演奏する play では、ここでは the piano と言います。",
  "play soccer": "競技名の前には通常 the を入れず、play soccer と言います。",
  "how many": "How many books? のように、数えられるものの数を聞きます。",
  "how much": "値段のほか、How much water? のように量を聞くときにも使います。",
  "by bus": "交通手段を by bus と言うとき、bus の前に a や the は付けません。",
  "on foot": "「徒歩で」は by foot ではなく on foot が一般的です。",
  "on Sunday": "曜日には on、具体的な時刻には at を使います。",
  "at night": "朝は in the morning、夜は at night と言います。",
  "before lunch": "before が後ろの出来事よりも前の時点を示します。",
  "every day": "I walk every day. は「私は毎日歩きます」。every と day は別々に書きます。",
  "in front of": "in front of the store は「店の前に」です。",
  "next to": "隣にあるものを next to の直後に置きます。",
  "second": "the second floor では「2階」、ten seconds では「10秒」です。",
  "his": "his bag は「彼のかばん」。his だけで「彼のもの」も表せます。",
  "my": "my pen は「私のペン」。my の後に名詞を置きます。",
  "mine": "This pen is mine. は「このペンは私のものです」。",
  "your": "your book は「あなたの本」。your の後に名詞を置きます。",
  "yours": "Is this yours? は「これはあなたのものですか」。",
  "her": "her bag の her は「彼女の」。I know her. では「彼女を」です。",
  "many": "many books のように数えられる名詞の複数形に付きます。",
  "much": "much water のように数えられない名詞に付きます。",
  "I do, too": "相手が一般動詞で伝えた行動や好みに「私も」と応じる表現です。",
  "here you are": "相手に物を渡すときの「はい、どうぞ」です。",
  "excuse me": "道を尋ねたり、知らない人に声をかけたりするときに使います。",
};

// Shared Japanese lesson sprites, matched to exact English headwords.
const illustrations = {
  "Sunday": "BasicWordImages/core089",
  "animal": "BasicWordImages/core002",
  "apple": "BasicWordImages/ringo",
  "aunt": "BasicWordImages/core313",
  "bank": "BasicWordImages/core052",
  "bathroom": "BasicWordImages/core133",
  "bear": "BasicWordImages/kuma",
  "bed": "N5VocabularyImages/1f6cf",
  "beef": "N5VocabularyImages/sf_n5_046",
  "bicycle": "N5VocabularyImages/sf_n5_096",
  "bird": "BasicWordImages/tori",
  "black": "N5VocabularyImages/sf_n5_059",
  "blue": "BasicWordImages/core014",
  "book": "N5VocabularyImages/1f4d6",
  "box": "N5VocabularyImages/1f4e6",
  "boy": "BasicWordImages/core130",
  "bread": "BasicWordImages/pan",
  "breakfast": "BasicWordImages/core003",
  "brown": "N5VocabularyImages/sf_n5_163",
  "building": "N5VocabularyImages/1f3e2",
  "butter": "N5VocabularyImages/sf_n5_237",
  "calendar": "N5VocabularyImages/1f4c5",
  "camera": "N5VocabularyImages/sf_n5_032",
  "car": "BasicWordImages/kuruma",
  "cat": "BasicWordImages/neko",
  "chair": "BasicWordImages/core149",
  "classroom": "BasicWordImages/core043",
  "clothes": "N5VocabularyImages/sf_n5_267",
  "country": "BasicWordImages/core061",
  "cup": "N5VocabularyImages/2615",
  "desk": "N5VocabularyImages/1fa91",
  "dictionary": "N5VocabularyImages/1f4d5",
  "doctor": "BasicWordImages/core049",
  "dog": "BasicWordImages/inu",
  "ear": "N5VocabularyImages/1f442",
  "early": "N5VocabularyImages/1f305",
  "egg": "BasicWordImages/tamago",
  "eight": "N5VocabularyImages/sf_n5_239",
  "father": "BasicWordImages/otousan",
  "fish": "BasicWordImages/sakana",
  "five": "N5VocabularyImages/35-20e3",
  "flower": "BasicWordImages/hana",
  "food": "BasicWordImages/core180",
  "foot": "BasicWordImages/core051",
  "fork": "N5VocabularyImages/1f374",
  "four": "N5VocabularyImages/sf_n5_089",
  "friend": "BasicWordImages/core244",
  "fruit": "BasicWordImages/core095",
  "garden": "N5VocabularyImages/1f337",
  "girl": "BasicWordImages/core171",
  "green": "N5VocabularyImages/1f7e9",
  "guitar": "N5VocabularyImages/sf_n5_041",
  "half": "N5VocabularyImages/sf_n5_251",
  "hand": "N5VocabularyImages/sf_n5_175",
  "head": "BasicWordImages/core069",
  "home": "BasicWordImages/core264",
  "homework": "N5VocabularyImages/1f4dd",
  "hospital": "BasicWordImages/core166",
  "hotel": "BasicWordImages/core182",
  "house": "BasicWordImages/ie",
  "hundred": "N5VocabularyImages/sf_n5_259",
  "kitchen": "N5VocabularyImages/1f373",
  "knife": "N5VocabularyImages/sf_n5_199",
  "letter": "N5VocabularyImages/2709",
  "library": "BasicWordImages/core158",
  "many": "BasicWordImages/core076",
  "meat": "BasicWordImages/core233",
  "meter": "N5VocabularyImages/1f4cf",
  "milk": "BasicWordImages/core086",
  "money": "BasicWordImages/core292",
  "mother": "BasicWordImages/okaasan",
  "mountain": "BasicWordImages/yama",
  "name": "N5VocabularyImages/sf_n5_205",
  "next": "N5VocabularyImages/23ed",
  "nine": "N5VocabularyImages/39-20e3",
  "one": "BasicWordImages/core165",
  "paper": "N5VocabularyImages/1f4c4",
  "pen": "N5VocabularyImages/sf_n5_279",
  "pencil": "BasicWordImages/core286",
  "pet": "N5VocabularyImages/1f43e",
  "pork": "N5VocabularyImages/1f969",
  "post office": "BasicWordImages/core206",
  "rain": "BasicWordImages/ame",
  "red": "BasicWordImages/core033",
  "restaurant": "N5VocabularyImages/1f37d",
  "river": "BasicWordImages/kawa",
  "salt": "BasicWordImages/core131",
  "seven": "N5VocabularyImages/37-20e3",
  "shirt": "N5VocabularyImages/1f455",
  "six": "N5VocabularyImages/36-20e3",
  "skirt": "N5VocabularyImages/sf_n5_114",
  "sky": "BasicWordImages/core062",
  "snow": "BasicWordImages/yuki",
  "spoon": "N5VocabularyImages/sf_n5_121",
  "station": "BasicWordImages/core015",
  "student": "BasicWordImages/core179",
  "study": "N5VocabularyImages/1f4da",
  "sugar": "N5VocabularyImages/1f9c2",
  "swimming pool": "N5VocabularyImages/1f3ca",
  "table": "N5VocabularyImages/1f6cb",
  "taxi": "N5VocabularyImages/1f695",
  "teacher": "BasicWordImages/sensei",
  "ten": "N5VocabularyImages/1f51f",
  "test": "N5VocabularyImages/1f4dd",
  "that": "N5VocabularyImages/1f449",
  "this": "N5VocabularyImages/1f447",
  "thousand": "N5VocabularyImages/sf_n5_129",
  "three": "N5VocabularyImages/33-20e3",
  "together": "BasicWordImages/core189",
  "tooth": "N5VocabularyImages/1f9b7",
  "town": "BasicWordImages/core190",
  "two": "N5VocabularyImages/32-20e3",
  "umbrella": "BasicWordImages/kasa",
  "vegetable": "BasicWordImages/core269",
  "warm": "BasicWordImages/core060",
  "water": "BasicWordImages/mizu",
  "weak": "N5VocabularyImages/sf_n5_351",
  "weather": "BasicWordImages/core212",
  "when": "BasicWordImages/core181",
  "white": "N5VocabularyImages/sf_n5_111",
  "window": "BasicWordImages/core125",
  "yellow": "N5VocabularyImages/sf_n5_039",
  "you": "BasicWordImages/anata",
  "young": "N5VocabularyImages/1f9d2",
  "zero": "N5VocabularyImages/30-20e3"
};

export function vocabularyItems(words, topicWords = words, starterSet = false) {
  return words.map(([word, meaning, example, translation]) => {
    const index = topicWords.findIndex(([entry]) => word === entry);
    const neighbors = topicWords.slice(index + 1).concat(topicWords.slice(0, index));
    const different = neighbors.filter(([, label]) => label !== meaning);
    const distractors = [...new Set(different.map(([, label]) => label))].slice(0, 3);
    const instruction = starterSet && (word.includes("'") || ['am', 'is', 'are'].includes(word))
      ? 'この形の説明を選ぼう' : '日本語の意味を選ぼう';
    const explanation = usage[word] || (example ? example + '\n' + translation : word + ' は「' + meaning + '」です。');
    const reading = question('単語・熟語', '日本語に合う英語のつづりを選ぼう',
      meaning, '', [word, ...different.slice(0, 3).map(([entry]) => entry), explanation]);
    reading.answerAudio = word;
    return {
      id:word,
      introduction:{stage:'単語の紹介', instruction:meaning, body:word, audio:word, explanation, image:illustrations[word], introduction:true},
      meaning:question('単語・熟語', instruction, word, word, [meaning, ...distractors, explanation]),
      reading,
    };
  });
}
