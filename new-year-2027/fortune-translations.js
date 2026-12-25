// Ordered by the original 2027 reading IDs. Translations do not change the draw.
const fortuneTranslations = {
  ko: {
    overall: [
      '생각이 생생할 때 첫발을 내디뎌요.|밝은 인사가 새로운 인연을 열어요.|기다리던 기회를 위해 시간을 비워 두세요.|잘된 일을 주변 사람과 나눠요.|마음이 설레는 제안에 응해 보세요.|오랫동안 품은 생각을 일정에 넣어 보세요.|자신 있는 성과를 누군가에게 보여 주세요.|작은 용기가 멀리 데려다줄 거예요.|좋은 소식이 오면 도와준 사람에게 감사하세요.|지금의 기세로 소중한 일을 하나 마무리해요.',
      '익숙한 일상에서 반가운 발견을 할 수 있어요.|어제 잘된 일 하나를 오늘도 이어가세요.|작은 약속을 지키면 신뢰가 쌓여요.|자신의 속도에 맞는 기회를 골라요.|친구의 한마디에서 새로운 시각을 얻을 수 있어요.|다음 한 걸음에 조금 더 정성을 들여요.|간단한 계획 하나면 하루가 정리돼요.|한동안 잊었던 즐거움에 시간을 내 보세요.|꾸준히 참여하면 조금씩 앞으로 나아가요.|좋은 생각이 형태를 갖출 시간을 주세요.',
      '한 가지를 골라 온전히 집중해요.|장소를 바꾸면 생각이 맑아질 수 있어요.|잘되는 것은 남기고 부담스러운 것은 조정해요.|전체를 정하기 전에 다음 한 걸음부터 시험해요.|차분한 대화에서 궁금했던 답을 찾을 수 있어요.|가장 쉬운 일이 다음 일을 풀어 줄 수 있어요.|시작할 때보다 나아진 점을 찾아보세요.|첫 계획을 고칠 여유를 남겨 두세요.|오늘은 꾸준함과 약간의 인내가 힘이 돼요.|생각을 종이에 적으면 실마리가 보일 수 있어요.',
      '작은 성공도 기뻐할 만해요.|주변 한 곳을 정리하면 마음이 가벼워져요.|편하게 이야기할 수 있는 사람에게 먼저 말을 걸어요.|서두르지 않고 끝낼 일 하나를 골라요.|잠깐 쉬면 자신이 바라는 것이 들려요.|정성껏 한 일에서 만족을 느껴 보세요.|짧은 안부가 평범한 하루를 밝힐 수 있어요.|즐길 수 있을 만큼 가볍게 계획해요.|조금 더 좋게 만들 수 있는 일을 골라요.|익숙한 장소에서도 새로움을 발견할 수 있어요.',
      '소박한 시작이 더 좋은 내일을 만들어요.|일이 가라앉도록 잠시 여유를 두세요.|기초를 다지면 다음 발걸음이 쉬워져요.|지금 손에 닿는 좋은 것 하나를 찾아봐요.|작은 기회가 자라도록 기다려 주세요.|일 하나를 내려놓고 맑은 마음으로 돌아오세요.|중요한 계획이 자랄 시간을 주세요.|두 번째 시도에서 편한 속도를 찾을 수 있어요.|작은 친절이 하루의 흐름을 바꾸기도 해요.|지금 할 수 있는 준비를 마치고 내일을 기대해요.',
    ],
    titles: '소원|기다리는 사람|연애|금전운|학업|잃어버린 물건|여행|일|사업|인연|이사|다툼|건강|출산 기원',
    topics: [
      '소원을 하나로 좁혀 보세요.|큰 소원에는 시간을 들이세요.|첫걸음을 적어 보세요.|중요한 소원을 위해 시간을 비워요.|잘 아는 사람에게 조언을 하나 구해요.|오늘 할 수 있는 일부터 시작해요.|예전 생각을 다시 살펴보세요.|계획에 날짜를 정해 보세요.|믿을 만한 사람에게 소원을 말해 봐요.|준비된 소원에는 용기 내 한 걸음.',
      '답장이 늦어도 여유를 가져요.|기다리는 동안 평소 일정을 이어가세요.|만날 시간을 다시 확인해요.|다음 초대는 짧고 가볍게.|짧은 인사가 대화의 시작이 돼요.|서로 편한 시간을 골라요.|반가운 방문을 위해 여유를 남겨요.|익숙한 얼굴이 하루를 밝힐 수 있어요.|마음에 둔 초대를 건네 보세요.|다시 만나는 일은 짧은 인사에서 시작돼요.',
      '답을 재촉하지 마세요.|서로에게 여유를 주세요.|짐작하기 전에 물어봐요.|차분한 때를 골라 이야기해요.|진심으로 좋아하는 것을 나눠요.|고마웠던 일을 구체적으로 전해요.|가벼운 나들이가 사이를 가깝게 해요.|작은 바람을 솔직하게 전해 보세요.|소중한 사람을 만날 시간을 내요.|따뜻한 초대가 반가움을 줄 수 있어요.',
      '충동구매 전에 잠깐 멈춰요.|결제 전 합계를 확인해요.|정기 지출 하나를 점검해요.|영수증을 한곳에 모아요.|목표를 위해 조금씩 따로 모아 봐요.|고르기 전에 가격을 비교해요.|계획한 작은 보상을 즐겨요.|이미 가진 물건의 새 쓰임을 찾아요.|필요한 물건을 좋은 가격에 만날 수 있어요.|뜻밖의 작은 수입은 의미 있는 곳에 써요.',
      '새것을 배우기 전에 기초를 복습해요.|과제를 작은 단위로 나눠요.|나중에 물어볼 질문 하나를 적어요.|틀린 부분을 새로운 눈으로 살펴봐요.|배운 개념을 소리 내 설명해요.|약한 부분에 10분만 써 보세요.|친구와 짧은 공부 시간을 가져요.|미뤘던 문제를 풀어 보기에 좋아요.|배운 것을 새 문제에 적용해요.|어려웠던 내용이 문득 이해될 수 있어요.',
      '밝은 곳에서 천천히 찾아요.|다시 사기 전에 한 번 더 찾아요.|마지막에 들른 곳을 떠올려요.|잘 쓰지 않는 가방도 확인해요.|마지막으로 방문한 곳에 문의해요.|겉옷 주머니를 살펴봐요.|현관 근처를 다시 확인해요.|다른 사람과 함께 찾으면 놓친 것을 볼 수 있어요.|마지막 사용 장소가 유력해요.|익숙한 곳을 정리하다 나올 수 있어요.',
      '일정이 바뀔 여유를 둬요.|준비물을 출발 전에 다시 확인해요.|돌아오는 길을 미리 찾아요.|가까운 곳부터 가볍게 다녀와요.|쉴 곳이 있는 길을 골라요.|잠깐 돌아갈 여유를 남겨요.|궁금했던 장소를 가 볼 때예요.|일찍 나서면 반가운 발견을 할 수 있어요.|경치 좋은 곳을 걸어 봐요.|친구와의 여행이 좋은 추억이 될 수 있어요.',
      '어려운 일은 검토 시간을 남겨요.|시작 전 애매한 점을 물어봐요.|일의 우선순위를 정해요.|오늘 할 수 있는 목표 하나를 골라요.|진행 상황을 짧게 알리면 협력이 쉬워요.|다음 사람이 이어받기 쉽게 정리해요.|다음 회의에서 생각 하나를 말해 봐요.|잘하는 일을 맡아 보세요.|자신 있는 성과를 보여 주기 좋아요.|좋은 흐름을 타고 보람 있는 일을 시작해요.',
      '약속 전에 조건을 확인해요.|재고와 비용의 균형을 점검해요.|고객 한 사람의 의견을 먼저 들어요.|최근 잘 팔린 것을 살펴봐요.|가격과 내용을 알기 쉽게 안내해요.|다시 찾아온 손님에게 감사해요.|소개 방법을 조금 바꿔 봐요.|가능성이 보인 대화에 다시 연락해요.|정성껏 마련한 제안을 내놓기 좋아요.|인기 상품을 바탕으로 새 기회를 생각해요.',
      '소개를 받아도 서두르지 마세요.|편안한 조건을 먼저 말해요.|첫 만남은 짧게 잡아 봐요.|믿을 만한 사람에게 소개를 부탁해요.|일상의 작은 즐거움을 이야기해요.|서로 중요하게 생각하는 것을 물어요.|익숙한 모임에서 새 인연이 생길 수 있어요.|마음에 드는 소개라면 만나 봐요.|솔직한 대화가 새로운 인연을 깊게 해요.|기대되는 만남에 시간을 내 보세요.',
      '재촉받는 상황에서는 잠깐 멈춰요.|놓친 비용이 없는지 확인해요.|필수 조건과 바라는 점을 나눠 정리해요.|평소 외출하는 시간에 동네를 걸어 봐요.|방 하나씩 짐을 쌀 계획을 세워요.|중요한 조건을 짧게 적어 두세요.|그곳에 사는 사람에게 일상을 물어봐요.|마음이 편했던 곳을 다시 찾아요.|생활 방식에 맞는 곳을 찾을 수 있어요.|충분히 확인한 후보라면 다음 단계로 가요.',
      '날카롭게 답하기 전에 자리를 잠깐 피해요.|사실과 걱정을 구분해 생각해요.|상대가 원하는 것을 들어요.|조용히 말할 수 있는 시간을 골라요.|작은 한 가지부터 합의해요.|서로에게 도움이 될 일을 말해요.|공통 목표를 확인하면 관점이 바뀔 수 있어요.|앞으로 나아갈 구체적인 안을 내요.|차분한 대화에서 공정한 합의를 찾을 수 있어요.|공감하는 지점부터 이야기해요.',
      '하루 중 쉴 시간을 비워 둬요.|힘든 일은 여유가 있을 때로 미뤄요.|오늘은 조금 일찍 하루를 마쳐요.|일 사이에 조용한 시간을 가져요.|식사 시간을 따로 확보해요.|일정을 더 넣기 전에 잠시 쉬어요.|자기 속도에 맞춰 가볍게 외출해요.|익숙한 길의 신선한 공기가 기분을 바꿔요.|상쾌한 기분을 주는 습관에 시간을 써요.|움직임과 쉼의 균형을 즐겨요.',
      '계획이 바뀌어도 의지할 사람이 곁에 있기를 바라요.|마음을 쉬게 할 조용한 시간이 있기를 바라요.|도움이 필요할 때 가까운 사람이 함께하기를 바라요.|주변 사람과 준비를 나눌 수 있기를 바라요.|그날까지 평온한 마음으로 지내기를 바라요.|익숙한 목소리가 위안을 주기를 바라요.|믿는 사람의 따뜻한 응원이 닿기를 바라요.|작은 준비마다 마음이 한결 편해지기를 바라요.|가족이 따뜻하게 새 식구를 맞이하기를 바라요.|가족 모두 안전하고 평온하게 맞이하기를 바라요.',
    ],
  },
  zh: {
    overall: [
      '趁想法还新鲜，迈出第一步吧。|一句热情的问候能打开新的机会。|为期待已久的机会留点时间。|把顺利的事和身边的人分享。|让你好奇的邀请，不妨答应。|把酝酿已久的想法写进日程。|把值得自豪的成果展示给别人。|一点勇气，可能带你走得更远。|听到好消息时，记得感谢帮助过你的人。|趁势完成一件对你重要的事。',
      '熟悉的日常也能带来惊喜。|把昨天做得好的一件事继续下去。|守住小约定，就能积累信任。|选择符合自己节奏的机会。|朋友的一句话，可能带来新的角度。|下一步再多花一点心思。|一份简单的计划能让一天更有条理。|为久违的乐趣留点时间。|持续投入，就会稳步向前。|给好想法一点成形的时间。',
      '选一件事，专心去做。|换个环境，思路可能会更清晰。|留下有效的做法，调整让你吃力的部分。|先试下一小步，再决定整条路。|平静地聊一聊，也许能解开疑问。|从最容易的一件事做起，也许就能推进下一件。|看看自己从开始以来的进步。|给修改最初计划留些时间。|今天适合稳步努力，稍有耐心。|把想法写下来，或许能找到线索。',
      '小小的成功也值得庆祝。|整理一个角落，心情会轻松一些。|先和让你安心的人打个招呼。|选一件可以从容完成的事。|歇一小会儿，就更容易听见自己的心愿。|为自己认真完成的事感到满足。|一句友好的问候能点亮平常的一天。|别把计划排得太满，给自己留点乐趣。|挑一件可以做得更好一点的事。|熟悉的地方，也会有新的发现。',
      '平实的开始能为明天做好准备。|留一点空当，让事情慢慢安定下来。|打牢基础，下一步会更轻松。|找一件就在手边的好事。|让小机会有时间慢慢成长。|先放下一件事，理清思路再回来。|给重要的计划留出发展的空间。|再试一次，也许就能找到适合的节奏。|一点善意也能改变一天的走向。|做好眼前的准备，安心迎接明天。',
    ],
    titles: '愿望|等待的人|恋爱|财运|学业|失物|旅行|工作|生意|缘分|搬家|争执|健康|平安生产祈愿',
    topics: [
      '先把愿望缩小到一个。|大的愿望值得慢慢来。|写下可以迈出的第一步。|为重要的愿望腾出时间。|请熟悉情况的人给一条建议。|从今天能做的事开始。|可以重新看看过去的想法。|试着给计划定个日期。|把愿望告诉信任的人。|准备好了，就勇敢迈一步。',
      '回复来得慢，也留点耐心。|等待时继续过好自己的日常。|再确认一下见面的时间。|下次邀请简短轻松一些。|一句问候能打开话题。|选一个双方方便的时间。|为可能到来的客人留些余裕。|熟悉的面孔可能会点亮今天。|把想好的邀请发出去吧。|久别重逢也可以从一句问候开始。',
      '别急着催对方回答。|给彼此一点空间。|先开口询问，再判断。|找个平静的时候聊聊。|分享一件自己真正喜欢的事。|具体说说对方做的哪件事让你开心。|轻松出门走走，可能拉近距离。|诚实说出一个小心愿。|为在乎的人留点时间。|诚心邀请，也许会有温暖的回应。',
      '冲动消费前先停一下。|付款前确认一下总额。|检查一笔固定支出。|把收据放在一起。|为一个目标存一点钱。|挑选前先比较一下价格。|可以享受计划好的小奖励。|给已有的东西找个新用法。|需要的物品可能遇到合适的价格。|小小的意外收入可以用在有意义的事上。',
      '学新内容前，先复习基础。|把任务拆成更小的部分。|记下一个之后想问的问题。|换个角度看自己做错的地方。|试着把学到的概念讲出来。|花十分钟补一个薄弱点。|和朋友一起短时间学习。|可以试试一直搁置的题目。|用学过的知识做一道新题。|难懂的内容也许会突然想通。',
      '在光线好的地方慢慢找。|重新购买之前，再找一遍。|回想最后停留的地方。|检查一下不常用的包。|向最后到访的地方问问。|看看外套口袋。|再找一遍门口附近。|请别人一起找，可能看见遗漏之处。|优先看看最后使用它的地方。|整理常用的地方时，也许就能找到。',
      '给行程变化留些余地。|出发前再核对携带物品。|先查好返回路线。|从附近的短途出行开始。|挑一条方便休息的路线。|留出绕道看一看的时间。|适合去看看好奇已久的地方。|早一点出发，也许会有惊喜。|去风景好的地方走一走。|与朋友出游可能会留下喜欢的回忆。',
      '给难任务留出复核时间。|开始前把不清楚的地方问明白。|给任务排好优先顺序。|定一个当天能完成的目标。|简单同步进度有助于合作。|把交接材料整理得便于接手。|下次开会时提一个想法。|试着接手能发挥你长处的工作。|适合展示自己满意的进展。|趁好时机开始一件值得做的事。',
      '承诺前先核对条款。|检查库存与开支是否相称。|先听听一位顾客的意见。|回顾一下最近畅销的东西。|把报价和方案说得清楚些。|感谢愿意再次光顾的人。|小幅调整展示方式，看看反响。|跟进一次有希望的谈话。|适合提出认真准备的方案。|从受欢迎的商品里寻找新机会。',
      '有人介绍时，不妨慢一点。|先说清楚自己能接受的条件。|第一次见面可以安排得短一点。|请信任的人帮忙牵线。|聊聊日常生活中喜欢的事。|听听彼此看重什么。|熟悉的聚会也许会带来新缘分。|觉得合适的介绍，可以答应见面。|坦诚对话能让新缘分更深。|为期待的见面留一点时间。',
      '时间很紧时先别急着决定。|核对可能遗漏的费用。|把必要条件和理想条件分开。|在平时出门的时段到附近走走。|按房间安排打包。|列一张简短的优先清单。|问问当地人平常怎么生活。|再去看看让你觉得舒适的地方。|可能遇到适合自己生活节奏的住处。|候选地点核实充分后，就可以迈出下一步。',
      '话要说重时，先离开片刻。|把事实与担忧分开考虑。|先听听对方需要什么。|选个安静的时机再谈。|先达成一项小共识。|说一说什么做法能帮助双方。|找到共同目标，争执也许会更清楚。|提出一个能继续推进的做法。|冷静谈谈，或能找到公平的解决办法。|从彼此认同的地方说起。',
      '留一段时间好好休息。|有条件的话，把费力的事往后放。|今天早点结束一天的活动。|在两件事之间留点安静的时间。|给吃饭留出固定的休息时间。|加安排之前先休息一下。|按自己的节奏轻松出门走走。|熟悉的路和新鲜空气或许能提振心情。|安排一点让自己神清气爽的活动。|在活动与休息之间找到舒服的平衡。',
      '愿计划有变时，身边也有人可以依靠。|愿你有安静歇息的时间。|愿你开口时，帮助就在近处。|愿身边的人与你分担准备工作。|愿你平静地迎接那一天。|愿熟悉的声音带来安心。|愿你收到信任之人的温柔鼓励。|愿每完成一点准备，心里就多一分踏实。|愿家人在温暖中迎来新的成员。|愿你和家人平安、从容地迎接新生命。',
    ],
  },
  id: {
    overall: [
      'Ambil langkah pertama selagi idenya segar.|Sapaan hangat bisa membuka kesempatan baru.|Sisakan waktu untuk kesempatan yang sudah ditunggu.|Bagikan kabar baik dengan orang di sekitarmu.|Terima undangan yang membuatmu penasaran.|Masukkan ide kesukaanmu ke dalam jadwal.|Tunjukkan hasil kerja yang kamu banggakan.|Sedikit keberanian bisa membawamu jauh.|Saat kabar baik datang, ucapkan terima kasih kepada yang membantu.|Manfaatkan semangatmu untuk menuntaskan hal yang berarti.',
      'Rutinitas yang akrab bisa membawa kejutan menyenangkan.|Lanjutkan satu hal yang berjalan baik kemarin.|Menepati janji kecil menumbuhkan kepercayaan.|Pilih peluang yang sesuai dengan ritmemu.|Minta sudut pandang baru dari teman.|Beri perhatian lebih pada langkah berikutnya.|Satu rencana sederhana bisa menata harimu.|Luangkan waktu untuk hal menyenangkan yang sudah lama terlewat.|Ketekunan membawa kemajuan.|Beri waktu agar ide yang baik menjadi nyata.',
      'Pilih satu hal dan berikan perhatian penuh.|Suasana baru bisa menjernihkan pikiran.|Pertahankan yang berhasil dan sesuaikan yang terasa berat.|Coba satu langkah kecil sebelum menentukan seluruh arah.|Percakapan tenang bisa menjawab rasa ingin tahu.|Tugas termudah bisa membuka jalan untuk tugas berikutnya.|Perhatikan kemajuan sejak kamu memulai.|Sisakan waktu untuk memperbaiki rencana awal.|Hari ini cocok untuk usaha yang konsisten dan sabar.|Coba tuangkan pikiranmu di kertas.',
      'Keberhasilan kecil pun layak dirayakan.|Sudut yang rapi bisa membuat hari terasa ringan.|Mulailah dari orang yang membuatmu nyaman.|Pilih satu hal yang bisa diselesaikan tanpa tergesa.|Istirahat sejenak agar keinginanmu lebih jelas.|Nikmati hasil pekerjaan yang kamu kerjakan dengan teliti.|Pesan ramah dapat mencerahkan hari biasa.|Buat rencana yang cukup ringan untuk dinikmati.|Pilih hal yang bisa kamu perbaiki sedikit saja.|Tempat yang akrab pun bisa menawarkan penemuan baru.',
      'Awal yang sederhana dapat menyiapkan hari esok yang lebih baik.|Beri ruang agar keadaan menjadi tenang.|Dasar yang kuat mempermudah langkah berikutnya.|Sadari satu hal baik yang sudah dalam jangkauan.|Beri waktu agar kesempatan kecil tumbuh.|Letakkan satu beban, lalu kembali dengan pikiran yang jernih.|Beri ruang bagi rencana penting untuk berkembang.|Percobaan kedua bisa membantumu menemukan ritme yang nyaman.|Kebaikan kecil dapat mengubah arah hari.|Selesaikan persiapan yang bisa dilakukan dan sambut hari esok.',
    ],
    titles: 'Harapan|Orang yang dinanti|Asmara|Keuangan|Belajar|Barang hilang|Perjalanan|Pekerjaan|Usaha|Jodoh|Pindah rumah|Perselisihan|Kesehatan|Doa persalinan',
    topics: [
      'Fokus pada satu harapan.|Beri waktu untuk harapan besar.|Tuliskan langkah pertama.|Sisakan waktu untuk harapan yang penting.|Mintalah satu saran dari orang yang berpengalaman.|Mulai dari yang bisa dilakukan hari ini.|Pertimbangkan kembali ide lama.|Tentukan tanggal untuk rencanamu.|Ceritakan keinginanmu kepada orang yang dipercaya.|Ambil langkah berani saat persiapannya cukup.',
      'Beri kelonggaran jika balasan terlambat.|Jalani hari seperti biasa sambil menunggu.|Konfirmasi kembali waktu pertemuan.|Sampaikan undangan berikutnya dengan singkat dan santai.|Sapaan singkat bisa memulai percakapan.|Pilih waktu yang nyaman bagi kalian berdua.|Sisakan ruang untuk kunjungan yang menyenangkan.|Wajah yang akrab bisa mencerahkan hari.|Sampaikan undangan yang sudah kamu pikirkan.|Pertemuan kembali bisa berawal dari satu sapaan.',
      'Jangan buru-buru meminta jawaban.|Beri ruang untuk satu sama lain.|Tanyakan sebelum berasumsi.|Pilih saat yang tenang untuk berbincang.|Bagikan hal yang benar-benar kamu sukai.|Sebutkan hal spesifik yang membuatmu berterima kasih.|Jalan-jalan santai bisa membuat kalian lebih dekat.|Ungkapkan harapan kecil secara jujur.|Luangkan waktu untuk orang yang kamu sayangi.|Undangan yang hangat bisa disambut dengan baik.',
      'Berhenti sejenak sebelum belanja impulsif.|Periksa jumlah total sebelum membayar.|Tinjau satu pengeluaran rutin.|Simpan kuitansi di satu tempat.|Sisihkan sedikit untuk suatu tujuan.|Bandingkan harga sebelum memilih.|Nikmati hadiah kecil yang telah direncanakan.|Cari manfaat baru dari barang yang sudah ada.|Barang yang dibutuhkan mungkin ada dengan harga yang pas.|Gunakan rezeki tambahan kecil untuk sesuatu yang berarti.',
      'Ulangi dasar-dasarnya sebelum belajar yang baru.|Bagi tugas menjadi bagian kecil.|Catat satu pertanyaan untuk nanti.|Tinjau kesalahan dengan sudut pandang baru.|Coba jelaskan konsepnya dengan suara keras.|Luangkan sepuluh menit untuk bagian yang sulit.|Belajar sebentar bersama teman.|Coba soal yang selama ini kamu tunda.|Terapkan pemahamanmu pada soal baru.|Hal yang sulit mungkin akhirnya terasa jelas.',
      'Cari perlahan di tempat terang.|Cari sekali lagi sebelum membeli pengganti.|Ingat kembali tempat terakhir yang kamu singgahi.|Periksa juga tas yang jarang digunakan.|Hubungi tempat terakhir yang kamu datangi.|Periksa saku jaket.|Cari sekali lagi di dekat pintu masuk.|Orang lain mungkin melihat bagian yang terlewat.|Coba tempat terakhir kamu menggunakan barang itu.|Merapikan tempat yang akrab bisa membantu menemukannya.',
      'Beri kelonggaran jika jadwal berubah.|Periksa barang bawaan sebelum berangkat.|Cari tahu rute pulang lebih dulu.|Mulai dari perjalanan singkat.|Pilih rute dengan tempat istirahat yang nyaman.|Luangkan waktu untuk mampir sebentar.|Kunjungi tempat yang membuatmu penasaran.|Berangkat lebih awal mungkin membawa penemuan menyenangkan.|Coba berjalan di tempat dengan pemandangan indah.|Perjalanan bersama teman bisa menjadi kenangan favorit.',
      'Sisakan waktu untuk meninjau tugas sulit.|Tanyakan hal yang belum jelas sebelum mulai.|Urutkan tugas berdasarkan kepentingannya.|Tentukan satu sasaran yang bisa dicapai hari ini.|Kabar singkat tentang kemajuan memudahkan kerja sama.|Permudah orang yang akan melanjutkan pekerjaanmu.|Ajukan satu ide dalam pertemuan berikutnya.|Ambil tugas yang memanfaatkan keahlianmu.|Tunjukkan kemajuan yang kamu banggakan.|Manfaatkan suasana baik untuk memulai pekerjaan yang berarti.',
      'Periksa syarat sebelum membuat janji.|Seimbangkan persediaan dan pengeluaran.|Mulailah dengan mendengarkan satu pelanggan.|Tinjau barang yang laku belakangan ini.|Sampaikan harga dan penawaran dengan jelas.|Ucapkan terima kasih kepada pelanggan yang kembali.|Coba sedikit perubahan dalam cara mengenalkan produk.|Lanjutkan percakapan yang menjanjikan.|Ajukan penawaran yang telah dipersiapkan.|Cari peluang baru dari barang yang disukai pelanggan.',
      'Beri waktu setelah dikenalkan dengan seseorang.|Sampaikan hal yang membuatmu nyaman sejak awal.|Pertemuan pertama yang singkat bisa terasa ringan.|Minta bantuan kenalan yang kamu percaya.|Bicarakan kegembiraan dalam keseharian.|Cari hal yang penting bagi kalian berdua.|Pertemuan yang biasa bisa mempertemukanmu dengan orang baru.|Terima perkenalan yang terasa cocok.|Percakapan terbuka bisa mempererat hubungan baru.|Luangkan waktu untuk pertemuan yang menjanjikan.',
      'Jangan memutuskan saat terburu-buru.|Periksa biaya yang mungkin terlewat.|Pisahkan kebutuhan dari keinginan.|Jelajahi lingkungan pada jam biasa kamu keluar rumah.|Rencanakan pindahan satu ruangan demi satu.|Daftar prioritas yang ringkas akan menuntunmu.|Tanya warga setempat tentang keseharian di sana.|Kunjungi kembali tempat yang terasa nyaman.|Kamu mungkin menemukan tempat yang cocok dengan rutinitasmu.|Lanjutkan pilihan yang sudah diperiksa dengan baik.',
      'Menjauh sejenak sebelum memberi jawaban tajam.|Pisahkan fakta dari kekhawatiran.|Dengarkan apa yang dibutuhkan orang lain.|Pilih waktu di mana kalian bisa berbicara dengan tenang.|Sepakati satu hal kecil lebih dulu.|Jelaskan apa yang dapat membantu kedua pihak.|Tujuan bersama dapat memberi sudut pandang baru.|Ajukan langkah praktis agar bisa maju.|Diskusi yang tenang bisa menghasilkan kesepakatan adil.|Mulailah dari hal yang sama-sama disetujui.',
      'Sisakan sebagian hari untuk beristirahat.|Tunda pekerjaan yang melelahkan jika memungkinkan.|Akhiri kegiatan hari ini sedikit lebih awal.|Luangkan waktu tenang di sela tugas.|Sediakan waktu makan yang teratur.|Beristirahat sejenak sebelum menambah jadwal.|Nikmati kegiatan ringan sesuai ritmemu.|Udara segar dan jalan yang akrab bisa memperbaiki suasana hati.|Luangkan waktu untuk kebiasaan yang menyegarkan.|Nikmati keseimbangan antara bergerak dan beristirahat.',
      'Semoga ada yang bisa diandalkan saat rencana berubah.|Semoga ada waktu tenang untuk dirimu sendiri.|Semoga bantuan dekat saat kamu membutuhkannya.|Semoga orang di sekitarmu ikut membantu persiapan.|Semoga hatimu tenteram menjelang hari itu.|Semoga suara yang akrab memberi rasa nyaman.|Semoga orang yang kamu percaya memberi semangat.|Semoga tiap persiapan kecil membuatmu lebih lega.|Semoga keluarga menyambut anggota baru dengan hangat.|Semoga kamu dan keluarga menyambut hari itu dengan aman dan damai.',
    ],
  },
};

const extraFortuneReadings = {
  vi: vietnameseFortuneReadings,
  th: thaiFortuneReadings,
  de: germanFortuneReadings,
  'zh-Hant': traditionalChineseFortuneReadings,
};

function translatedFortuneReading(rank, reading, language) {
  const translation = fortuneTranslations[language] ?? europeanFortuneReadings[language] ?? extraFortuneReadings[language];
  if (!translation) {
    const select = pair => pair.split('|')[language === 'ja' ? 1 : 0];
    return { summary: select(reading.summary), topics: reading.topics.map(topic => ({
      title: select(topic.title), stars: topic.stars, message: select(topic.message),
    })) };
  }
  const rankIndex = Object.keys(overallFortunes).indexOf(rank);
  const summary = translation.overall[rankIndex].split('|')[overallFortunes[rank].indexOf(reading.summary)];
  const titles = translation.titles.split('|');
  return { summary, topics: reading.topics.map((topic, index) => ({
    title: titles[index],
    stars: topic.stars,
    message: translation.topics[index].split('|')[fortuneTopics[index][1].indexOf(topic.message)],
  })) };
}

const fortuneInterface = {
  'Sheep': ['양', '小羊', 'Domba'],
  'Sakura': ['벚꽃', '樱花', 'Sakura'],
  'A little magic, a lot of happiness!': ['작은 마법, 큰 행복!', '一点魔法，满满幸福！', 'Sedikit keajaiban, banyak kebahagiaan!'],
  'May your 2027 bloom with love and happiness.': ['2027년이 사랑과 행복으로 피어나기를.', '愿你的2027年开满爱与幸福。', 'Semoga 2027-mu dipenuhi cinta dan kebahagiaan.'],
  '大吉 · Great luck': ['대길', '大吉', 'Sangat beruntung'],
  '吉 · Good luck': ['길', '吉', 'Beruntung'],
  '中吉 · Moderate luck': ['중길', '中吉', 'Cukup beruntung'],
  '小吉 · A little luck': ['소길', '小吉', 'Sedikit keberuntungan'],
  '末吉 · Luck ahead': ['말길', '末吉', 'Keberuntungan menyusul'],
  'TikTok and DraMap': ['TikTok과 DraMap', 'TikTok与DraMap', 'TikTok dan DraMap'],
  'Talk on TikTok': ['TikTok에서 만나요', 'TikTok见', 'Temui di TikTok'],
  'Learn in App': ['앱에서 배우기', '在应用中学习', 'Belajar di aplikasi'],
  'Save this fortune in DraMap ♡': ['DraMap에 이 운세 저장 ♡', '在DraMap保存这份运势 ♡', 'Simpan ramalan di DraMap ♡'],
  'If DraMap doesn’t open, try Safari or Chrome.': ['DraMap이 열리지 않으면 Safari 또는 Chrome에서 열어 보세요.', '若无法打开DraMap，请试用Safari或Chrome。', 'Jika DraMap tidak terbuka, coba Safari atau Chrome.'],
  'Need DraMap? Install or update it here.': ['DraMap 설치 또는 업데이트', '安装或更新DraMap', 'Instal atau perbarui DraMap di sini.'],
  'Get DraMap': ['DraMap 다운로드', '下载DraMap', 'Unduh DraMap'],
  '2027 New Year Fortune': ['2027년 신년 운세', '2027年新年签', 'Ramalan Tahun Baru 2027'],
  'Open January 1–5, 2027.': ['2027년 1월 1~5일에 열려요.', '2027年1月1日至5日开放。', 'Dibuka pada 1–5 Januari 2027.'],
  'The New Year event has ended.': ['신년 이벤트가 끝났어요.', '新年活动已结束。', 'Acara Tahun Baru telah berakhir.'],
  "Today's fortune": ['오늘의 운세', '今日运势', 'Ramalan hari ini'],
  'Saved to your profile': ['프로필에 저장했어요', '已保存到个人主页', 'Tersimpan di profilmu'],
  'See all 14 fortunes': ['운세 14가지 모두 보기', '查看全部14项运势', 'Lihat semua 14 aspek'],
  'See details': ['자세히 보기', '查看详情', 'Lihat detail'],
  'Stars: {n}/5': ['별점 {n}/5', '星级 {n}/5', 'Bintang {n}/5'],
  'Send it in your name ♡': ['내 이름으로 보내기 ♡', '以你的名字送出 ♡', 'Kirim dengan namamu ♡'],
  'Your name (optional)': ['이름 (선택 사항)', '你的名字（选填）', 'Namamu (opsional)'],
  'Send via LINE': ['LINE으로 보내기', '通过LINE发送', 'Kirim lewat LINE'],
  'Other apps': ['다른 앱으로 보내기', '其他应用', 'Aplikasi lain'],
  'Copy message': ['메시지 복사', '复制消息', 'Salin pesan'],
  'Share message': ['공유 메시지', '分享消息', 'Bagikan pesan'],
  'Replay with the same fortune': ['같은 운세로 다시 보기', '用同一运势重播', 'Putar ulang dengan ramalan yang sama'],
  'Choose an animation': ['영상 고르기', '选择动画', 'Pilih animasi'],
  'Open in DraMap to keep this exact result in your profile.': ['DraMap에서 열면 이 결과를 프로필에 보관할 수 있어요.', '在DraMap中打开，即可将这份结果保存到个人主页。', 'Buka di DraMap untuk menyimpan hasil ini di profilmu.'],
  'From {name}': ['{name} 님이 보냈어요', '来自{name}', 'Dari {name}'],
  'For {name}': ['{name} 님께', '送给{name}', 'Untuk {name}'],
  'Happy New Year!': ['새해 복 많이 받으세요!', '新年快乐！', 'Selamat Tahun Baru!'],
  'A New Year surprise': ['새해 선물이에요', '这是一份新年礼物', 'Kejutan Tahun Baru'],
  'A New Year surprise for you': ['새해 깜짝 선물이 도착했어요', '你收到了一份新年惊喜', 'Kejutan Tahun Baru untukmu'],
  'Tap the red envelope': ['빨간 봉투를 눌러요', '点击红包', 'Ketuk amplop merah'],
  'Draw your fortune': ['운세 뽑기', '抽签', 'Ambil ramalan'],
  'See my fortune': ['내 운세 보기', '看我的运势', 'Lihat ramalanku'],
  'See result': ['결과 보기', '看结果', 'Lihat hasil'],
  'A New Year surprise from {name} 🎍': ['{name} 님의 새해 선물이에요 🎍', '{name}的新年惊喜 🎍', 'Kejutan Tahun Baru dari {name} 🎍'],
  'A little New Year surprise 🎍': ['새해 작은 선물이에요 🎍', '一份新年小惊喜 🎍', 'Kejutan kecil Tahun Baru 🎍'],
  'Open the link and tap the red envelope 👇': ['링크를 열고 빨간 봉투를 눌러요 👇', '打开链接，点击红包 👇', 'Buka tautannya lalu ketuk amplop merah 👇'],
  'Message and link copied ♡': ['메시지와 링크를 복사했어요 ♡', '已复制消息和链接 ♡', 'Pesan dan tautan disalin ♡'],
  'Copy the message below.': ['아래 메시지를 복사하세요.', '请复制下方消息。', 'Salin pesan di bawah ini.'],
  'Use the HTTPS test link to share before January 1.': ['1월 1일 전에 공유하려면 HTTPS 테스트 링크를 열어 주세요.', '如需在1月1日前分享，请打开HTTPS测试链接。', 'Gunakan tautan uji HTTPS untuk berbagi sebelum 1 Januari.'],
};
