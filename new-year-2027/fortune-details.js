// Each pair is English | Japanese. Overall messages are grouped by rank.
// For each topic, the two comments for ★1 come first and the two for ★5 come last.
const overallFortunes = {
  great: [
    'Take the first step while your idea feels fresh.|思いつきが新鮮なうちに、一歩踏み出しましょう。',
    'A warm greeting can open a new door.|明るい挨拶が、新しいご縁の扉を開きます。',
    'Make room for the opportunity you have been waiting for.|待ち望んでいた機会のために、予定に余白を。',
    'Share a little of what is going well for you.|うまくいったことを、周りの人と分かち合いましょう。',
    'Say yes to a plan that makes you curious.|心が弾む誘いには、思い切って応えてみましょう。',
    'Give a favorite idea a place on your calendar.|温めてきた考えを、今日の予定に入れてみて。',
    'Let others see the work you are proud of.|自信のある成果を、誰かに見てもらいましょう。',
    'A small act of courage can carry you far.|小さな勇気が、思った以上に遠くまで運んでくれます。',
    'Welcome good news and thank those who helped.|嬉しい報せを受け取ったら、支えてくれた人に感謝を。',
    'Use your momentum to finish something meaningful.|勢いに乗って、大切なことを一つ仕上げましょう。',
  ],
  good: [
    'A familiar routine can bring a welcome surprise.|いつもの習慣の中に、嬉しい発見がありそう。',
    'Build on what went well yesterday.|昨日うまくいったことを、今日も一つ続けましょう。',
    'A small promise kept invites trust.|小さな約束を守ることが、信頼につながります。',
    'Take the opportunity that fits your pace.|自分の歩幅に合う機会を選びましょう。',
    'Ask a friend for a fresh perspective.|友人のひと言に、新しい見方が見つかりそう。',
    'Put a little extra care into your next step.|次の一歩に、いつもより少し丁寧さを。',
    'A simple plan can pull the day together.|簡単な計画を一つ立てると、動きやすくなります。',
    'Make time for something you have missed.|しばらく遠ざかっていた楽しみに、時間を使ってみて。',
    'Progress comes from showing up consistently.|顔を出し続けることが、着実な前進につながります。',
    'Give a good idea time to take shape.|良い考えが形になるまで、少し時間をあげましょう。',
  ],
  middle: [
    'Choose one thing and give it your full attention.|一つだけ選び、気持ちを込めて取り組みましょう。',
    'A change of scenery may clear your head.|場所を変えると、気持ちが整理できそう。',
    'Keep what works and adjust what feels heavy.|続けやすいものを残し、負担になるものを整えて。',
    'Try the next small step before deciding the whole route.|先のことを決める前に、次の一歩を試しましょう。',
    'A quiet conversation may answer a nagging question.|落ち着いて話すと、気になっていたことが見えてきそう。',
    'The easiest task may unlock the next one.|取りかかりやすいことから始めると、次も進みます。',
    'Notice what has improved since you started.|始めた頃と比べて、良くなったところを見つけましょう。',
    'Leave time to revise your first plan.|最初の計画を見直せるよう、時間に余裕を。',
    'Today favors a steady effort and a little patience.|根気よく続けることが、今日の味方です。',
    'It may help to put your thoughts on paper.|考えていることを紙に書くと、糸口が見つかりそう。',
  ],
  little: [
    'A small success deserves to be celebrated.|小さな成功にも、きちんと喜びを。',
    'A tidy corner can make the day feel lighter.|身の回りを一か所片づけると、気分も軽くなりそう。',
    'Start with the person who makes you feel at ease.|安心して話せる人に、まず声をかけてみて。',
    'Do one thing you can finish without rushing.|急がず終えられることを、一つ選びましょう。',
    'A short pause can help you hear your own wishes.|少し休むと、自分の願いに耳を傾けられます。',
    'Take satisfaction in a job done with care.|丁寧にできたことを、今日の手応えに。',
    'A friendly note can brighten an ordinary day.|短い便りが、何気ない一日を明るくしてくれます。',
    'Keep your plans light enough to enjoy them.|楽しめるくらいの軽い予定が、今日は心地よさそう。',
    'Pick something you can make a little better.|ほんの少し良くできそうなことを選びましょう。',
    'A familiar place can offer a fresh detail.|見慣れた場所にも、新しい発見がありそう。',
  ],
  future: [
    'Let a modest beginning set up a better tomorrow.|控えめな始まりが、明日の楽しみにつながります。',
    'Leave a little space for things to settle.|物事が落ち着くまで、少し余白を取りましょう。',
    'A stronger foundation will make the next step easier.|土台を整えると、次の一歩が楽になります。',
    'Notice one good thing that is already within reach.|すぐ手が届くところにある、良いことを一つ見つけて。',
    'Patience gives a small opportunity time to grow.|小さな機会が育つまで、焦らず待ちましょう。',
    'Set down one task and return with a clearer mind.|一つだけ手を離し、気持ちを整えてから戻りましょう。',
    'Give the plans that matter room to develop.|大事な計画ほど、育つ時間を取りましょう。',
    'You may find a better pace on the second try.|二度目には、もっと無理のない歩幅が見つかりそう。',
    'A kind gesture can turn the day around.|ちょっとした親切が、一日の流れを変えることも。',
    'Finish the preparation and let tomorrow come.|今できる準備を終えたら、明日を楽しみに。',
  ],
};

const fortuneTopics = [
  ['Wishes|願望', [
    'Narrow your request.|願いを一つに絞りましょう。',
    'Give a big wish time.|大きな願いは時間をかけて。',
    'Write down the first step.|最初の一歩を書き出しましょう。',
    'Free up time for what matters.|大切な願いのために時間を空けて。',
    'Ask for one piece of advice.|詳しい人に一つ助言を求めて。',
    'Start with something you can do today.|今日できることから始めましょう。',
    'An old idea is worth revisiting.|以前の考えを温め直す好機。',
    'Put a date on your plan.|計画に日付を入れてみましょう。',
    'Share your wish with a trusted ally.|信頼できる人に願いを話してみて。',
    'Act on the wish you are ready for.|準備ができた願いには、思い切って一歩。',
  ]],
  ['Someone you await|待人', [
    'Allow for a delayed reply.|返事が遅れても、ゆとりを持って。',
    'Go about your day while you wait.|待ちながら、いつもの予定を進めましょう。',
    'Confirm the meeting time.|会う時刻をもう一度確かめて。',
    'Keep the next invitation simple.|次に誘うときは、短く気軽に。',
    'A brief greeting can help.|短い挨拶で、会話のきっかけができそう。',
    'Pick a time that suits you both.|お互いに都合の良い時間を選んで。',
    'Make room for a welcome visitor.|嬉しい訪れのために、予定に余白を。',
    'A familiar face could brighten the day.|懐かしい顔に元気をもらえそう。',
    'Send the invitation you have in mind.|思い浮かべていた誘いを、伝えてみましょう。',
    'A reunion may start with a simple hello.|久しぶりの再会は、ひと言の挨拶から。',
  ]],
  ['Love|恋愛', [
    'Avoid rushing a reply.|返事は急がなくても大丈夫。',
    'Give each other a little space.|お互いに少し余裕を持ちましょう。',
    'Ask before assuming.|決めつける前に、気持ちを聞いてみて。',
    'Choose a calm moment to talk.|落ち着いたときに話しましょう。',
    'Share something you genuinely enjoy.|好きなことを一つ、素直に話してみて。',
    'Thank them for something specific.|嬉しかったことを具体的に伝えましょう。',
    'An easy outing can deepen a bond.|気軽なお出かけで距離が縮まりそう。',
    'Speak honestly about a small wish.|小さな願いを素直に伝えると良さそう。',
    'Make time for someone you care about.|大切な人と会う時間を作ってみましょう。',
    'A warm invitation could be well received.|心を込めた誘いが、喜ばれそう。',
  ]],
  ['Money|金運', [
    'Pause before an impulse buy.|衝動買いの前に、ひと呼吸。',
    'Check the total before paying.|支払う前に、合計を確かめましょう。',
    'Review one regular expense.|毎月の支出を一つ見直して。',
    'Keep your receipts together.|レシートをまとめておきましょう。',
    'Set aside a little for a goal.|目的を決めて、少し取り分けて。',
    'Compare prices before choosing.|いくつか値段を比べてから選びましょう。',
    'A planned treat can be satisfying.|予定していた小さなご褒美に満足できそう。',
    'Make good use of something you own.|手持ちのものに、思わぬ使い道が見つかりそう。',
    'A useful bargain may turn up.|欲しかった品を、納得のいく価格で見つけられそう。',
    'Put a small windfall toward something meaningful.|小さな臨時収入は、大切なことに使うと吉。',
  ]],
  ['Study|学問', [
    'Review the basics before adding more.|新しいことの前に、基礎を復習して。',
    'Make the task smaller.|課題を小さく分けて取り組みましょう。',
    'Mark one question to ask later.|聞きたいことを一つメモして。',
    'Review a mistake with fresh eyes.|間違えたところを、気持ちを新たに見直しましょう。',
    'Try explaining a concept aloud.|覚えたことを、声に出して説明してみて。',
    'Spend ten minutes on a weak spot.|苦手なところに10分だけ向き合いましょう。',
    'Join a short study session with a friend.|友人と短い勉強会をすると進みそう。',
    'Practice a question you have been avoiding.|後回しにしていた問題を試す好機。',
    'Put your understanding to use in a new question.|身についた知識を、新しい問題で試しましょう。',
    'An idea you struggled with may finally click.|難しかったことが、すっと分かる瞬間がありそう。',
  ]],
  ['Lost items|失物', [
    'Search slowly in good light.|明るいところで、落ち着いて探しましょう。',
    'Wait before buying a replacement.|買い直す前に、もう一度探す時間を。',
    'Retrace your last stop.|最後に立ち寄った場所を思い出して。',
    'Check a bag you rarely use.|ふだん使わない鞄も確認してみて。',
    'Ask the last place you visited.|最後に訪れた場所に問い合わせてみましょう。',
    'Look through coat pockets.|上着のポケットに手がかりがありそう。',
    'Look near the entrance again.|玄関近くを、もう一度見てみましょう。',
    'A second pair of eyes may help.|誰かと一緒に探すと見落としに気づきそう。',
    'Try the last place you used it.|最後に使った場所が有力です。',
    'Tidying a familiar spot may reveal it.|よく使う場所を片づけると、ひょっこり出てくるかも。',
  ]],
  ['Travel|旅行', [
    'Allow for changes in the schedule.|予定の変更に備えて、時間に余裕を。',
    'Double-check what you need to carry.|持ち物を出発前にもう一度確認して。',
    'Look up the return route.|帰り道を先に調べておきましょう。',
    'Start with a short outing.|まずは近場へのお出かけが良さそう。',
    'Choose a route with a good place to rest.|ひと休みできる場所のある道を選んで。',
    'Leave room for a short detour.|小さな寄り道ができる予定にしてみて。',
    'Visit somewhere you have been curious about.|気になっていた場所へ足を運ぶ好機。',
    'An early start may bring a pleasant discovery.|早めに出ると、嬉しい発見がありそう。',
    'Try a walk with a view.|景色の良い場所への散歩が楽しめそう。',
    'A trip with a friend could become a favorite memory.|友人とのお出かけが、良い思い出になりそう。',
  ]],
  ['Work|仕事', [
    'Leave time to review a difficult task.|難しい仕事は、見直しの時間を取って。',
    'Ask for clarity before starting.|始める前に、曖昧な点を確認しましょう。',
    'Sort your tasks by importance.|優先順位を整理して進めましょう。',
    'Set an achievable goal for the day.|今日中にできる目標を一つ決めて。',
    'A clear update keeps everyone aligned.|進み具合を一言伝えると、足並みが揃います。',
    'Make the next handoff easy.|あとを引き継ぐ人が動きやすいように整えて。',
    'Offer your idea at the next meeting.|次の打ち合わせで、考えを一つ出してみましょう。',
    'Pick up a task that shows your strengths.|得意なことを活かせる仕事に手を挙げて。',
    'Show the progress you are proud of.|手応えのある成果を見せる好機。',
    'Use a good moment to start something worthwhile.|良い流れに乗って、価値のある仕事を始めましょう。',
  ]],
  ['Business|商売', [
    'Check the terms before making a promise.|約束する前に、条件を確認して。',
    'Keep stock and spending in proportion.|仕入れと支出のバランスを見直しましょう。',
    'Start by listening to one customer.|まずはお客さん一人の声を聞いて。',
    'Review what sold recently.|最近よく売れたものを振り返ってみて。',
    'Make the price and offer easy to understand.|価格と内容を分かりやすく伝えましょう。',
    'Thank the people who return.|また来てくれたお客さんに感謝を。',
    'Try a small change in how you present your work.|見せ方を一つ変えると、反応が得られそう。',
    'Follow up on a promising conversation.|手応えのあった話には、もう一度連絡を。',
    'Introduce an offer you have prepared carefully.|丁寧に準備した提案を出す好機。',
    'Build on demand for a favorite product.|好評の品を軸に、新しい機会を考えてみて。',
  ]],
  ['Matchmaking|縁談', [
    'Give introductions time to settle.|紹介を受けたら、急がず時間をかけて。',
    'Be clear about what you are comfortable with.|無理のない条件を先に伝えましょう。',
    'A short first meeting can feel easier.|初対面は短い時間からが気楽です。',
    'Invite a trusted person to help with introductions.|頼れる人に紹介の相談をしてみて。',
    'Talk about what makes everyday life pleasant.|何気ない日常の楽しみを話してみましょう。',
    'Look for shared priorities.|大切にすることが重なるか、聞いてみて。',
    'A familiar gathering could bring a new connection.|なじみの集まりから、新しいご縁がありそう。',
    'Say yes to an introduction that feels right.|心に合う紹介なら、会ってみるのも吉。',
    'An open conversation can deepen a new connection.|率直に話すと、新しいご縁が深まりそう。',
    'Make a little room for a promising meeting.|良さそうな出会いに、時間を取ってみましょう。',
  ]],
  ['Moving|転居', [
    'Avoid deciding under time pressure.|急かされる条件では、ひと呼吸置いて。',
    'Check the costs you may have missed.|見落とした費用がないか確認して。',
    'Compare what you need with what you want.|譲れない条件と希望を分けてみましょう。',
    'Walk around the area at a familiar hour.|ふだん外出する時間帯に、周辺を歩いてみて。',
    'Plan how to move one room at a time.|部屋ごとに荷造りを計画しましょう。',
    'A short list of priorities will guide you.|短い優先順位のリストが判断の助けになります。',
    'Ask a local person about daily life there.|近くの人に、日常の暮らしを聞いてみて。',
    'Revisit a place that felt welcoming.|居心地が良かった場所を、もう一度見てみましょう。',
    'A place that suits your routine may turn up.|暮らし方に合う場所が見つかりそう。',
    'Take the next step on a well-checked choice.|確認を重ねた候補なら、次の一歩へ。',
  ]],
  ['Disagreements|争事', [
    'Step away before giving a sharp reply.|きつい返事をする前に、少し席を外して。',
    'Take time to separate facts from worries.|事実と心配を分けて考えましょう。',
    'Find out what the other person needs.|相手が何を求めているのか、聞いてみて。',
    'Choose a private moment to speak.|落ち着いて話せる場を選びましょう。',
    'Agree on one small point first.|まずは小さな一点で合意を。',
    'Describe what would help you both.|お互いに助かる方法を言葉にしてみて。',
    'A shared goal can put a disagreement in perspective.|共通の目標を確かめると、見え方が変わりそう。',
    'Make a practical offer to move forward.|前へ進める具体的な案を、一つ出してみて。',
    'A calm discussion could bring a fair agreement.|落ち着いた話し合いから、納得できる着地がありそう。',
    'Lead with the point you share.|一致しているところから話を始めると吉。',
  ]],
  ['Well-being|健康', [
    'Keep one part of the day free to rest.|一日のどこかに、休む時間を確保して。',
    'Let a tiring task wait if you can.|疲れる作業は、余裕があるときに回しましょう。',
    'End the day a little earlier.|今日は少し早めに一日を切り上げて。',
    'Give yourself a quiet moment between tasks.|作業の合間に、静かな時間を。',
    'Make room for a regular meal break.|食事のための時間をきちんと取りましょう。',
    'Take a short break before stretching your schedule.|予定を詰める前に、小休止を。',
    'Enjoy a gentle outing at your own pace.|自分の歩幅で、気軽なお出かけを。',
    'Fresh air and a familiar walk may lift your mood.|外の空気と、慣れた道の散歩で気分が変わりそう。',
    'Make time for a routine that leaves you refreshed.|気分がすっきりする習慣に、時間を使って。',
    'Enjoy a day with a good balance of activity and rest.|動く時間と休む時間の両方を楽しんで。',
  ]],
  ['Childbirth wishes|出産', [
    'May you have someone to lean on when plans change.|予定が変わっても、頼れる人がそばにいますように。',
    'May you find some quiet time for yourself.|心を休められる時間が見つかりますように。',
    'May help be close when you ask for it.|声をかけたとき、力になってくれる人がいますように。',
    'May the people around you share the preparations.|周りの人と、準備を分け合えますように。',
    'May you have peace of mind as the day approaches.|その日を迎えるまで、少しでも穏やかに過ごせますように。',
    'May familiar voices bring you comfort.|聞き慣れた声が、安心を運んでくれますように。',
    'May the people you trust bring gentle encouragement.|信頼する人から、やさしい励ましが届きますように。',
    'May each small preparation bring a little relief.|小さな準備を終えるたび、気持ちがほぐれますように。',
    'May your family welcome the new arrival in warmth.|あたたかな気持ちで、新しい家族を迎えられますように。',
    'Wishing you and your family a safe and peaceful welcome.|ご家族で、無事に穏やかな日を迎えられますように。',
  ]],
];

// Version 1. Keep these draw weights and message positions for existing shared cards.
const fortuneWeights = { great: 17, good: 35, middle: 8, little: 4, future: 6 };
const starWeights = {
  great: [4, 8, 21, 32, 35],
  good: [5, 12, 28, 33, 22],
  middle: [7, 17, 34, 29, 13],
  little: [8, 22, 35, 25, 10],
  future: [10, 25, 35, 22, 8],
};

function fortunePick(weights, fraction) {
  let remaining = fraction * weights.reduce((sum, weight) => sum + weight, 0);
  return weights.findIndex(weight => (remaining -= weight) < 0);
}

function fortuneReading(rank, ticket) {
  let state = (ticket ^ 0x9e3779b9) >>> 0;
  const sample = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 0x100000000;
  };
  const summary = overallFortunes[rank][Math.floor(sample() * 10)];
  const topics = fortuneTopics.map(([title, messages]) => {
    const stars = fortunePick(starWeights[rank], sample()) + 1;
    return { title, stars, message: messages[(stars - 1) * 2 + Math.floor(sample() * 2)] };
  });
  return { summary, topics };
}

function makeAnnualFortune() {
  const fortune = Object.keys(fortuneWeights)[fortunePick(Object.values(fortuneWeights), Math.random())];
  return { fortune, ticket: Math.floor(Math.random() * 0x100000000) };
}

function browserAnnualFortune(year) {
  // The December trial used a 2027 key before the real New Year.
  const key = 'dramap.annualFortune.' + year + '.v2';
  try {
    const legacy = 'dramap.annualFortune.2027.v1';
    const raw = localStorage.getItem(key) ?? (year === 2026 ? localStorage.getItem(legacy) : null);
    const saved = JSON.parse(raw);
    if (saved && Object.hasOwn(fortuneWeights, saved.fortune) &&
        Number.isInteger(saved.ticket) && saved.ticket >= 0 && saved.ticket <= 0xffffffff) {
      if (year === 2026 && !localStorage.getItem(key)) {
        localStorage.setItem(key, raw);
      }
      return saved;
    }
  } catch {}
  const result = makeAnnualFortune();
  try { localStorage.setItem(key, JSON.stringify(result)); } catch {}
  return result;
}

function dailyFortune(date) {
  const day = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  let ticket = Math.imul(day ^ 0x23b789de, 0x45d9f3b);
  ticket = Math.imul(ticket ^ (ticket >>> 16), 0x45d9f3b) >>> 0;
  const fraction = ((ticket ^ (ticket >>> 16)) >>> 0) / 0x100000000;
  const fortune = Object.keys(fortuneWeights)[fortunePick(Object.values(fortuneWeights), fraction)];
  return { fortune, ticket };
}
