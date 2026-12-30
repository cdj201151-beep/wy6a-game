/* 外研版（三起·孙有中·新教材）六年级上册 Unit 1-6 题库 */
var APP_VERSION = "1.0.0";
var BOOK_NAME = "外研版（三起·新教材）六年级上册";

var UNITS = [
{
  id:1, name:"Unit 1", title:"What do you do with money?", cn:"用钱 · 零花钱",
  icon:"💰", color:"#007AFF",
  grammar:"一般现在时 · How much 询问价格 · spend / save / share 辨析 · will 表临时决定",
  phonics:{ cluster:"cl / cr", tip:"两个辅音快速连读，中间不插入元音；cl 如 clock，cr 如 cream",
    words:["cream","clever","clock","cloud","crayon","cry","cross","class"] },
  words:[
    ["save","储蓄，存（钱）"],["spend","用（钱），花费"],["pocket money","零花钱"],
    ["share","分享"],["coin","硬币"],["banknote","纸币"],["cost","花费（主语是物）"],
    ["gold","黄金"],["golden touch","点金术"],["donation","捐赠"],
    ["choice","选择"],["shopkeeper","店主"],["buy","买"],["sell","卖"],["each","每一个"]
  ],
  sentences:[
    ["What do you do with your money?","你用你的钱做什么？"],
    ["I save my pocket money for books.","我把零花钱存起来买书。"],
    ["How much is the robot? It's 35 yuan.","这个机器人多少钱？35元。"],
    ["How much are the cupcakes? They're eight yuan each.","纸杯蛋糕多少钱？每个8元。"],
    ["I'll take it.","我买了。"],
    ["Gold isn't everything.","金钱不是万能的。"]
  ],
  listening:[
    {type:"word", audio:"pocket money", opts:["零花钱","硬币","纸币","捐赠"], ans:0},
    {type:"word", audio:"golden touch", opts:["点金术","黄金","选择","店主"], ans:0},
    {type:"sent", audio:"How much is the robot?", opts:["It's 35 yuan.","They're eight yuan each.","I save my money.","Yes, I do."], ans:0},
    {type:"sent", audio:"How much are the cupcakes?", opts:["It's 35 yuan.","They're eight yuan each.","I'll take it.","Gold isn't everything."], ans:1}
  ],
  speaking:[
    {en:"What do you do with your money?", cn:"你用你的钱做什么？"},
    {en:"I save my pocket money for books.", cn:"我把零花钱存起来买书。"},
    {en:"Gold isn't everything.", cn:"金钱不是万能的。"}
  ],
  reading:{
    title:"Sam and Amy's Money",
    text:"Sam and Amy get pocket money every week. Amy always saves her money. She puts it in the bank. She wants to buy a bike next year. Sam always spends his money. He buys toys and candy. His mother says, \"You should save some money for the future.\" Sam thinks about it. From now on, he will save some money, too. He also shares some with people in need. Gold isn't everything.",
    qs:[
      {q:"How often do Sam and Amy get pocket money?", opts:["Every day","Every week","Every month","Every year"], ans:1, tip:"原文：get pocket money every week"},
      {q:"What does Amy want to buy next year?", opts:["A bike","A robot","Toys","Candy"], ans:0, tip:"原文：She wants to buy a bike next year"},
      {q:"What will Sam do from now on?", opts:["Sell his toys","Save some money","Buy more candy","Give up school"], ans:1, tip:"原文：he will save some money, too"}
    ]
  },
  writing:[
    {type:"spell", cn:"储蓄，存钱", hint:"s _ v _", ans:"save"},
    {type:"fill", text:"This storybook ___ twenty yuan. 这本故事书20元。", opts:["spends","costs","buys"], ans:1, tip:"主语是物（storybook），用 costs"},
    {type:"fill", text:"How much ___ the cupcakes? 纸杯蛋糕多少钱？", opts:["is","are","do"], ans:1, tip:"复数 cupcakes 搭配 are"},
    {type:"order", words:["do","what","you","do","with","your","money"], ans:"What do you do with your money?", cn:"你用你的钱做什么？"}
  ]
},
{
  id:2, name:"Unit 2", title:"What's your opinion?", cn:"表达观点 · 比较级",
  icon:"🍎", color:"#FF9500",
  grammar:"形容词比较级 + than · fact 与 opinion 区分 · I think / I don't think so / Why not...",
  phonics:{ cluster:"dr / tr", tip:"dr 声带振动（浊辅音），tr 声带不振动（清辅音）",
    words:["dress","dream","drink","drive","true","try","tree","travel"] },
  words:[
    ["opinion","观点，看法"],["fact","客观事实"],["peel","（果蔬）外皮；削皮"],
    ["health","健康"],["healthy","健康的"],["without","没有，缺乏"],
    ["grey","灰色（的）"],["line","线，线条"],["debate","讨论，辩论"],
    ["fairy tale","童话；神话"],["explore","探讨，探究"],["truth","真相，实情"],
    ["reason","原因，理由"],["trust","相信，信任"],["sweeter","更甜的"],["healthier","更健康的"]
  ],
  sentences:[
    ["In my opinion, we can eat apple peel after washing.","在我看来，洗净后的苹果皮可以吃。"],
    ["Apples are healthier than sweet cakes.","苹果比甜蛋糕更健康。"],
    ["I don't think so.","我不这么认为。"],
    ["Why not eat apples with peel?","为什么不连皮吃苹果呢？"],
    ["An apple a day keeps the doctor away.","一天一苹果，医生远离我。"]
  ],
  listening:[
    {type:"word", audio:"opinion", opts:["观点","事实","理由","真相"], ans:0},
    {type:"word", audio:"peel", opts:["外皮","线条","健康","辩论"], ans:0},
    {type:"sent", audio:"Apples are healthier than sweet cakes.", opts:["苹果比甜蛋糕更健康","苹果比甜蛋糕更甜","蛋糕比苹果更健康","苹果没有蛋糕好吃"], ans:0},
    {type:"sent", audio:"Why not eat apples with peel?", opts:["为什么不连皮吃苹果呢？","苹果皮干净吗？","你喜欢苹果吗？","苹果在哪里？"], ans:0}
  ],
  speaking:[
    {en:"In my opinion, apples are healthier than sweet cakes.", cn:"在我看来，苹果比甜蛋糕更健康。"},
    {en:"I don't think so.", cn:"我不这么认为。"},
    {en:"Why not eat apples with peel?", cn:"为什么不连皮吃苹果呢？"}
  ],
  reading:{
    title:"How should I eat an apple?",
    text:"Tom: Look at the food! What should I eat first? Mm... I want an apple.\nAmy: Apples are good, but don't eat the peel. Apple peel is dirty.\nLingling: But apples with the peel are healthier.\nSam: Apples with no peel taste sweeter.\nDaming: Why not just eat it with the peel? It's easier and faster.\nAmy: We all have different ideas!",
    qs:[
      {q:"What does Tom want to eat first?", opts:["An apple","A cake","A banana","A hamburger"], ans:0, tip:"原文：I want an apple"},
      {q:"Who thinks apples with the peel are healthier?", opts:["Amy","Lingling","Sam","Daming"], ans:1, tip:"原文：Lingling: But apples with the peel are healthier"},
      {q:"Which sentence is a FACT (事实)?", opts:["Apples are delicious.","This apple is beautiful.","There are three apples.","Peel is always dirty."], ans:2, tip:"可被验证的客观数量是事实；好坏美丑是观点"}
    ]
  },
  writing:[
    {type:"spell", cn:"观点，看法", hint:"o _ _ n i _ n", ans:"opinion"},
    {type:"fill", text:"Apples are ___ (healthy) than sweet cakes.", opts:["healthy","healthier","healthiest","more healthy"], ans:1, tip:"辅音+y 结尾，变 y 为 i 加 -er"},
    {type:"fill", text:"Health is ___ (important) than a nice taste!", opts:["important","importanter","more important","most important"], ans:2, tip:"多音节词前加 more"},
    {type:"order", words:["apples","are","than","sweet","healthier","cakes"], ans:"Apples are healthier than sweet cakes.", cn:"苹果比甜蛋糕更健康。"}
  ]
},
{
  id:3, name:"Unit 3", title:"Wonderful nature", cn:"奇妙大自然 · 最高级/感叹句",
  icon:"🏔️", color:"#34C759",
  grammar:"形容词最高级 the + -est / most · one of + 最高级 + 复数 · 度量问答 · What/How 感叹句",
  phonics:{ cluster:"bl / br", tip:"bl 与 br 均为清辅音连缀，两个辅音快速连读",
    words:["blue","black","blow","block","brown","bring","bread","bridge"] },
  words:[
    ["natural","自然的，天然的"],["wonder","奇观；想知道"],["wonderful","壮丽的，奇妙的"],
    ["desert","沙漠"],["grassland","草原"],["lake","湖泊"],["mountain","山脉，高山"],
    ["river","江河"],["waterfall","瀑布"],["square kilometre","平方千米"],
    ["deep","深的"],["wide","宽阔的"],["high","高的"],["roof","顶部"],["protect","保护"]
  ],
  sentences:[
    ["Mount Qomolangma is the highest mountain in the world.","珠穆朗玛峰是世界上最高的山峰。"],
    ["Huangshan is one of the most famous mountains in China.","黄山是中国最著名的山峰之一。"],
    ["How long is the Great Wall? It's more than twenty thousand kilometres long.","长城有多长？两万多千米。"],
    ["What a beautiful place!","多么美丽的地方！"],
    ["How beautiful the West Lake is!","西湖多么美啊！"],
    ["Camels live in the desert.","骆驼生活在沙漠里。"]
  ],
  listening:[
    {type:"word", audio:"desert", opts:["沙漠","草原","湖泊","瀑布"], ans:0},
    {type:"word", audio:"waterfall", opts:["瀑布","高原","山峰","河流"], ans:0},
    {type:"sent", audio:"Mount Qomolangma is the highest mountain in the world.", opts:["珠峰是世界上最高的山峰","珠峰是最长的河流","黄山是中国最著名的山","长城有两万多千米"], ans:0},
    {type:"sent", audio:"What a beautiful place!", opts:["多么美丽的地方！","这个地方有多大？","这是什么地方？","我喜欢旅行。"], ans:0}
  ],
  speaking:[
    {en:"Mount Qomolangma is the highest mountain in the world.", cn:"珠穆朗玛峰是世界上最高的山峰。"},
    {en:"What a beautiful place!", cn:"多么美丽的地方！"},
    {en:"How long is the Great Wall?", cn:"长城有多长？"}
  ],
  reading:{
    title:"Wonders of Nature",
    text:"Nature has many wonderful places. Mount Qomolangma is the highest mountain in the world. It is over 8,800 metres high. Huangshan is one of the most famous mountains in China. Many travellers go there every year. The Amazon rainforest is one of the largest forests in the world. Camels live in the desert. They can live without water for a long time. There is a lot of fresh water in the lakes and rivers. We must protect our living environment.",
    qs:[
      {q:"Which is the highest mountain in the world?", opts:["Huangshan","Mount Qomolangma","The Great Wall","The Amazon"], ans:1, tip:"原文：Mount Qomolangma is the highest mountain"},
      {q:"Huangshan is one of the most famous ______ in China.", opts:["mountain","mountains","deserts","lakes"], ans:1, tip:"one of + the + 最高级 + 名词复数"},
      {q:"Where do camels live?", opts:["In the desert","In the lake","On the grassland","In the forest"], ans:0, tip:"原文：Camels live in the desert"}
    ]
  },
  writing:[
    {type:"spell", cn:"沙漠", hint:"d _ s _ _ t", ans:"desert"},
    {type:"fill", text:"Mount Qomolangma is the ___ (high) mountain in the world.", opts:["high","higher","highest","more high"], ans:2, tip:"三者以上比较，the + 最高级"},
    {type:"fill", text:"Huangshan is one of the most famous ___ in China.", opts:["mountain","mountains","a mountain","mountaines"], ans:1, tip:"one of 后接名词复数"},
    {type:"order", words:["is","the","it","highest","mountain","in","the","world"], ans:"It is the highest mountain in the world.", cn:"它是世界上最高的山峰。"}
  ]
},
{
  id:4, name:"Unit 4", title:"We can do it!", cn:"发明创造 · 祈使句与顺序词",
  icon:"🛠️", color:"#AF52DE",
  grammar:"祈使句（动词原形 / Don't + 动原）· First/Next/Then/Finally · can + 动原 · if 主将从现",
  phonics:{ cluster:"fr / fl", tip:"fr 如 friend，fl 如 flower，注意与发音相近词区分",
    words:["from","friend","fruit","frog","flower","fly","floor","flu"] },
  words:[
    ["invention","发明（物）"],["inventor","发明家"],["invent","发明"],
    ["wheelchair","轮椅"],["bird feeder","鸟食罐"],["cloth","布料"],
    ["string","线，细绳"],["glue","黏合，粘贴"],["fold","折叠"],
    ["fan","扇子"],["instrument","乐器"],["material","材料"],
    ["middle","中间"],["bottom","底部"],["easily","容易地"],
    ["first","首先"],["next","接着"],["finally","最后"]
  ],
  sentences:[
    ["First, make a hole. Next, put in the string. Then, fold the cloth. Finally, glue it.","先打孔，接着穿绳，然后折布，最后粘好。"],
    ["I can make a bird feeder.","我会做鸟食罐。"],
    ["You can do anything if you try your best.","只要全力以赴，你就能做成任何事。"],
    ["Don't give up!","不要放弃！"],
    ["Lu Ban had bright ideas and clever hands.","鲁班头脑聪慧、双手灵巧。"]
  ],
  listening:[
    {type:"word", audio:"invention", opts:["发明物","发明家","材料","布料"], ans:0},
    {type:"word", audio:"glue", opts:["黏合，粘贴","折叠","细绳","底部"], ans:0},
    {type:"sent", audio:"First, make a hole.", opts:["首先，打一个洞","接着，穿上线","然后，折起布料","最后，把它粘好"], ans:0},
    {type:"sent", audio:"I can make a bird feeder.", opts:["我会做鸟食罐","我在喂鸟","鸟飞走了","我做了一把伞"], ans:0}
  ],
  speaking:[
    {en:"First, make a hole. Next, put in the string.", cn:"首先打一个洞，接着穿上线。"},
    {en:"I can make a bird feeder.", cn:"我会做鸟食罐。"},
    {en:"You can do anything if you try your best.", cn:"只要全力以赴，你就能做成任何事。"}
  ],
  reading:{
    title:"Lu Ban and the Umbrella",
    text:"Long ago, there was a clever inventor in China. His name was Lu Ban. One day, he saw children playing under lotus leaves in the rain. The round leaves kept them dry. Lu Ban had a bright idea. First, he took some bamboo and made a frame. Next, he covered it with cloth. Then, he put a handle in the middle. Finally, the first umbrella was made! Today, we use umbrellas on rainy days. Lu Ban showed us: we can do it if we think and try.",
    qs:[
      {q:"What gave Lu Ban the idea for an umbrella?", opts:["A bird feeder","Lotus leaves in the rain","A big bridge","A wooden boat"], ans:1, tip:"原文：children playing under lotus leaves in the rain"},
      {q:"What did Lu Ban use to cover the frame?", opts:["Cloth","String","Paper","Gold"], ans:0, tip:"原文：he covered it with cloth"},
      {q:"Which word shows the LAST step?", opts:["First","Next","Then","Finally"], ans:3, tip:"Finally 表示“最后”"}
    ]
  },
  writing:[
    {type:"spell", cn:"折叠", hint:"f _ l _", ans:"fold"},
    {type:"fill", text:"___ (fold) the paper in half. 把纸对折。", opts:["Fold","Folding","Folds","To fold"], ans:0, tip:"祈使句以动词原形开头，不加主语"},
    {type:"fill", text:"I can ___ (make) a small wooden boat.", opts:["make","makes","making","made"], ans:0, tip:"can 后接动词原形"},
    {type:"order", words:["first","make","a","hole"], ans:"First, make a hole.", cn:"首先，打一个洞。"}
  ]
},
{
  id:5, name:"Unit 5", title:"Health matters", cn:"健康与生病 · should 提建议",
  icon:"🩺", color:"#FF3B30",
  grammar:"What's the matter? · have a + 病症（flu 不加 a）· should / shouldn't + 动原 · 动名词作主语",
  phonics:{ cluster:"gl / gr", tip:"gl 如 gladly（浊辅音连缀），gr 如 green（浊辅音连缀）",
    words:["gladly","glass","glue","glow","grey","great","green","grass"] },
  words:[
    ["matter","问题，麻烦"],["fever","发烧"],["runny nose","流鼻涕"],
    ["sore throat","喉咙痛"],["headache","头痛"],["toothache","牙痛"],
    ["flu","流感"],["virus","病毒"],["dark","昏暗的"],
    ["blackboard","黑板"],["tip","建议，小贴士"],["forget","忘记"],
    ["happiness","快乐"],["exercise","锻炼"],["medicine","药"],["rest","休息"]
  ],
  sentences:[
    ["What's the matter with you? I have a fever and headache.","你怎么了？我发烧而且头痛。"],
    ["You should drink more warm water.","你应该多喝温水。"],
    ["You shouldn't stay up late.","你不应该熬夜。"],
    ["Don't read in the dark.","不要在昏暗的地方看书。"],
    ["Doing sports is good for our health.","做运动对健康有益。"]
  ],
  listening:[
    {type:"word", audio:"headache", opts:["头痛","牙痛","发烧","喉咙痛"], ans:0},
    {type:"word", audio:"sore throat", opts:["喉咙痛","流鼻涕","流感","病毒"], ans:0},
    {type:"sent", audio:"What's the matter with you?", opts:["你怎么了？","你多大年纪？","你在哪里？","你买了什么？"], ans:0},
    {type:"sent", audio:"You shouldn't stay up late.", opts:["你不应该熬夜","你应该多喝温水","你应该看医生","你不应该吃苹果"], ans:0}
  ],
  speaking:[
    {en:"What's the matter with you?", cn:"你怎么了？"},
    {en:"I have a fever and a sore throat.", cn:"我发烧而且喉咙痛。"},
    {en:"You should drink more warm water.", cn:"你应该多喝温水。"}
  ],
  reading:{
    title:"A Visit to the Doctor",
    text:"Lingling doesn't feel well today. She goes to see a doctor with her mum.\nDoctor: What's the matter with you?\nLingling: I have a fever and a runny nose. I also have a sore throat.\nDoctor: Don't worry. You have a cold, not flu. You should drink more warm water and have a good rest. You should take some medicine, too. You shouldn't go to school or play outside today.\nLingling: Thank you, doctor.\nDoctor: Do eye exercises every day and get enough sleep. That will keep you healthy.",
    qs:[
      {q:"What's wrong with Lingling?", opts:["She has a toothache","She has a fever and a sore throat","She is hungry","She is happy"], ans:1, tip:"原文：I have a fever and a runny nose... a sore throat"},
      {q:"What should Lingling do?", opts:["Go to school","Play outside","Drink warm water and rest","Stay up late"], ans:2, tip:"原文：You should drink more warm water and have a good rest"},
      {q:"Which is TRUE about flu in this unit?", opts:["We say 'have a flu'","We say 'have flu' (no 'a')","Flu is a kind of food","Flu is good for health"], ans:1, tip:"have flu 不加冠词 a；其他病症多用 have a..."}
    ]
  },
  writing:[
    {type:"spell", cn:"发烧", hint:"f _ v _ _", ans:"fever"},
    {type:"fill", text:"You ___ stay up late. 你不应该熬夜。", opts:["should","shouldn't","can","will"], ans:1, tip:"否定建议用 shouldn't + 动词原形"},
    {type:"fill", text:"What's the ___ with you? 你怎么了？", opts:["problem","matter","wrong","ill"], ans:1, tip:"固定句型：What's the matter with sb?"},
    {type:"order", words:["should","you","more","drink","warm","water"], ans:"You should drink more warm water.", cn:"你应该多喝温水。"}
  ]
},
{
  id:6, name:"Unit 6", title:"See the world", cn:"看世界 · 旅行文化",
  icon:"🌍", color:"#5AC8FA",
  grammar:"一般过去时（went / visited / took / saw / was / were）· What / How 感叹句 · 旅行建议",
  phonics:{ cluster:"pl / pr", tip:"pl 如 please，pr 如 pretty，均为清辅音连缀",
    words:["please","play","plant","plate","pretty","present","practice","pride"] },
  words:[
    ["travel","旅行"],["traveller","旅行者"],["view","风景，视野"],
    ["bridge","桥梁"],["neck","脖子"],["luck","好运"],
    ["splash","泼水"],["April","四月"],["cultural","文化的"],
    ["pretty","好看的"],["local","当地的"],["festival","节日"],
    ["experience","经历"],["advice","建议"],["ancient","古老的"],["custom","习俗"]
  ],
  sentences:[
    ["I went to Beijing last summer.","去年夏天我去了北京。"],
    ["I visited the Great Wall and took many photos.","我游览了长城并拍了很多照片。"],
    ["People splash water in the Water-splashing Festival.","人们在泼水节互相泼水。"],
    ["What a beautiful place!","多么美丽的地方！"],
    ["How exciting the trip is!","这次旅行太令人激动了！"],
    ["When in Rome, do as the Romans do.","入乡随俗。"]
  ],
  listening:[
    {type:"word", audio:"splash", opts:["泼水","桥梁","风景","好运"], ans:0},
    {type:"word", audio:"April", opts:["四月","五月","三月","八月"], ans:0},
    {type:"sent", audio:"I visited the Great Wall and took many photos.", opts:["我游览了长城并拍了很多照片","我打算去长城","长城有多长","我去了云南"], ans:0},
    {type:"sent", audio:"What a beautiful place!", opts:["多么美丽的地方！","这个地方在哪里？","人多吗？","我拍了照片。"], ans:0}
  ],
  speaking:[
    {en:"I went to Beijing last summer.", cn:"去年夏天我去了北京。"},
    {en:"I visited the Great Wall and took many photos.", cn:"我游览了长城并拍了很多照片。"},
    {en:"What a beautiful place!", cn:"多么美丽的地方！"}
  ],
  reading:{
    title:"The Water-splashing Festival",
    text:"Last April, I travelled to Yunnan with my family. We went to the Water-splashing Festival in Xishuangbanna. It is a popular festival of the Dai people. People splash water on each other. The water brings good luck and happiness. Everyone laughed and sang happily. We also learned about local culture and tried some delicious local food. It was an amazing experience! What a wonderful trip it was! I took many photos and will tell the story to my friends.",
    qs:[
      {q:"When did the writer go to Yunnan?", opts:["Last April","Last May","This summer","Last winter"], ans:0, tip:"原文：Last April, I travelled to Yunnan"},
      {q:"Why do people splash water at the festival?", opts:["To keep cool","To bring good luck and happiness","To clean the bridge","To wash the blackboard"], ans:1, tip:"原文：The water brings good luck and happiness"},
      {q:"Which sentence is an exclamation (感叹句)?", opts:["I went to Yunnan.","People splash water.","What a wonderful trip it was!","I took many photos."], ans:2, tip:"What + a/an + 形容词 + 单数名词 + 主语 + 谓语！"}
    ]
  },
  writing:[
    {type:"spell", cn:"旅行", hint:"t _ a v _ l", ans:"travel"},
    {type:"fill", text:"I ___ (go) to Beijing last summer.", opts:["go","goes","went","going"], ans:2, tip:"last summer 用一般过去时，go → went"},
    {type:"fill", text:"___ beautiful the West Lake is!", opts:["What","How","What a","How a"], ans:1, tip:"How + 形容词 + 主语 + 谓语！"},
    {type:"order", words:["visited","we","the","Great","Wall"], ans:"We visited the Great Wall.", cn:"我们游览了长城。"}
  ]
}
];
