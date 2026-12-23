// English, Simplified Chinese, Japanese. Run node tools/build-home.cjs after changes.
const homeCopy = {
  title: [
    "Xiaoyan He · Mathematics at Purdue University",
    "Xiaoyan He · 普渡大学数学系",
    "Xiaoyan He · パデュー大学数学科"
  ],
  skip: [
    "Skip to content",
    "跳至正文",
    "本文へ移動"
  ],
  home: [
    "Home",
    "首页",
    "ホーム"
  ],
  researchPrefix: [
    "Research ",
    "研究",
    "研究"
  ],
  questShort: [
    "Quests",
    "委托",
    "依頼"
  ],
  bracerPrefix: [
    "Bracer ",
    "游击士",
    "遊撃士"
  ],
  bookShort: [
    "Notebook",
    "手册",
    "手帳"
  ],
  guildPrefix: [
    "Guild ",
    "协会",
    "遊撃士"
  ],
  profileShort: [
    "Profile",
    "档案",
    "プロフィール"
  ],
  music: [
    "Music",
    "音乐",
    "音楽"
  ],
  album: [
    "Trails in the Sky SC",
    "英雄传说 空之轨迹 SC",
    "英雄伝説 空の軌跡SC"
  ],
  original: [
    "Original SC",
    "SC 原版",
    "SC オリジナル"
  ],
  service: [
    "Choose a track to play. Spotify may limit playback to previews.",
    "选择曲目即可播放。Spotify 可能仅提供片段试听。",
    "曲を選ぶと再生が始まります。Spotify では試聴のみの場合があります。"
  ],
  openSpotify: [
    "Open in Spotify",
    "在 Spotify 中打开",
    "Spotify で開く"
  ],
  tracklist: [
    "Remake track list",
    "重制版曲目表",
    "リメイク版の収録曲"
  ],
  purdue: [
    "Purdue University",
    "普渡大学",
    "パデュー大学"
  ],
  bio: [
    "I’m a mathematics PhD student working on numerical methods, optimization, and scientific machine learning.",
    "我是一名数学博士生，研究方向包括数值方法、最优化和科学机器学习。",
    "数学の博士課程で、数値計算法、最適化、科学機械学習を研究しています。"
  ],
  explore: [
    "Explore quests",
    "查看研究委托",
    "研究依頼を見る"
  ],
  watch: [
    "Watch opening",
    "观看片头",
    "オープニング"
  ],
  remake: [
    "Trails in the Sky 2nd Chapter",
    "空之轨迹 the 2nd",
    "空の軌跡 the 2nd"
  ],
  research: [
    "Research Quests",
    "研究委托",
    "研究依頼"
  ],
  repositories: [
    "All repositories",
    "全部代码仓库",
    "リポジトリ一覧"
  ],
  sciML: [
    "Scientific machine learning",
    "科学机器学习",
    "科学機械学習"
  ],
  pde: [
    "Neural solvers for PDEs",
    "用神经网络求解偏微分方程",
    "ニューラルネットで解く偏微分方程式"
  ],
  pdeText: [
    "We test how well three networks reproduce a wave governed by the 2D Helmholtz equation. Two use Kolmogorov–Arnold layers, including one that shares basis functions.",
    "三种神经网络能否准确再现二维亥姆霍兹方程描述的波？我们比较了它们的表现。其中两种采用 Kolmogorov–Arnold 层，有一种还共享基函数。",
    "2次元ヘルムホルツ方程式が表す波を、3種類のネットワークでどこまで再現できるか調べました。うち2種類は Kolmogorov–Arnold 層を使い、片方は基底関数を共有します。"
  ],
  paper: [
    "Read paper",
    "阅读论文",
    "論文を読む"
  ],
  code: [
    "Code",
    "代码",
    "コード"
  ],
  linearAlgebra: [
    "Numerical linear algebra",
    "数值线性代数",
    "数値線形代数"
  ],
  gpu: [
    "GPU matrix chains",
    "GPU 上的矩阵连乘",
    "GPU 上での連鎖行列積"
  ],
  gpuText: [
    "Which steps in a product of eight matrices need double precision? I test a GPU algorithm that checks the error before recomputing selected products at higher precision.",
    "八个矩阵连乘时，哪些步骤需要双精度？我测试的 GPU 算法会先检查误差，再用更高精度重算部分中间结果。",
    "8個の行列を掛け合わせるとき、どの段階で倍精度が必要でしょうか。まず誤差を調べ、必要な積だけを高い精度で計算し直す GPU アルゴリズムを検証しました。"
  ],
  optimization: [
    "Optimization",
    "最优化",
    "最適化"
  ],
  ellipsoid: [
    "Enclosing ellipsoids",
    "点云的包围椭球",
    "点群を囲む楕円体"
  ],
  ellipsoidText: [
    "I use MATLAB to fit an ellipsoid around a cloud of points and compare two approaches, Khachiyan’s algorithm and semidefinite programming.",
    "我用 MATLAB 求包围点云的椭球，比较了 Khachiyan 算法和半定规划两种方法。",
    "MATLAB で点群を囲む楕円体を求め、Khachiyan のアルゴリズムと半正定値計画法を比較しました。"
  ],
  dysTopic: [
    "Numerical optimization",
    "数值优化",
    "数値最適化"
  ],
  dysTitle: [
    "Davis–Yin splitting",
    "Davis–Yin 分裂法",
    "Davis–Yin 分割法"
  ],
  dysText: [
    "I test when Anderson acceleration saves time, use optimal transport to recolor photos on a GPU, and explore optimization with orthogonality constraints.",
    "我研究 Anderson 加速何时能缩短计算时间，在 GPU 上用最优传输实现图像色彩迁移，并探索如何处理正交约束。",
    "Anderson 加速で計算時間を短縮できる条件を調べました。GPU 上で最適輸送を使って画像の色を移し、直交制約を扱う方法も検討しました。"
  ],
  dysPlot: [
    "A transport plan connects 16 source colors to 12 target colors. Wider bands carry a larger share of the pixels.",
    "传输方案将 16 种源颜色与 12 种目标颜色相连。色带越宽，所占的像素比例越大。",
    "16 色の元の配色と 12 色の目標の配色を結ぶ輸送計画。帯の太さは画素の割合を表します。"
  ],
  dysReport: [
    "Read report",
    "阅读报告",
    "レポートを読む"
  ],
  notes: [
    "Bracer Notebook",
    "游击士手册",
    "遊撃士手帳"
  ],
  graduate: [
    "Graduate coursework",
    "研究生课程",
    "大学院で履修した科目"
  ],
  complex: [
    "Complex Analysis",
    "复分析",
    "複素解析"
  ],
  complexText: [
    "Drag a contour, follow its image, and see how the winding number changes.",
    "拖动积分路径，观察它在映射下的像，看看绕数如何变化。",
    "積分路をドラッグし、その像をたどって回転数の変化を確かめられます。"
  ],
  algebra: [
    "Abstract Algebra",
    "抽象代数",
    "抽象代数学"
  ],
  algebraText: [
    "Explore subgroup lattices, color multiplication tables by coset, and work through Galois theory.",
    "探索子群格，按陪集给乘法表上色，逐步学习伽罗瓦理论。",
    "部分群束を調べたり、乗積表を剰余類ごとに色分けしたりしながら、ガロア理論まで学べます。"
  ],
  nmCourse: [
    "NYU Courant · Numerical Methods I & II",
    "纽约大学库朗数学研究所 · 数值方法 I 与 II",
    "ニューヨーク大学クーラント研究所 · 数値計算法 I・II"
  ],
  nmTitle: [
    "Foundations of Scientific Computing",
    "科学计算基础",
    "科学技術計算の基礎"
  ],
  nmText: [
    "Compare iterative solvers, track a melting front, and run Python and MATLAB examples across 50 chapters.",
    "从迭代求解器到融化界面的追踪，通过 50 章的交互实验和 Python、MATLAB 示例学习数值方法。",
    "全50章の対話型実験と Python・MATLAB の例を通して、反復解法の比較から融解界面の追跡まで学べます。"
  ],
  optCourse: [
    "Numerical Optimization",
    "数值优化",
    "数値最適化"
  ],
  optText: [
    "Explore 32 interactive experiments. Compare algorithms and download the Python code.",
    "通过 32 个交互实验探索优化方法，比较算法表现并下载 Python 代码。",
    "32 の実験で最適化手法を比較できます。Python コードもダウンロードできます。"
  ],
  teaching: [
    "Courses I teach",
    "我教的课程",
    "担当科目"
  ],
  calculusCourse: [
    "MA 16200 · Calculus II",
    "MA 16200 · 微积分 II",
    "MA 16200 · 微積分学 II"
  ],
  privateNotes: [
    "Private notes",
    "私人笔记",
    "非公開ノート"
  ],
  laplacian: [
    "Ubiquitous Laplacian",
    "无处不在的拉普拉斯算子",
    "至る所に現れるラプラシアン"
  ],
  laplacianText: [
    "Enter the password on the next page to read these notes.",
    "请在下一页输入密码，解锁笔记。",
    "次のページでパスワードを入力すると、ノートを読めます。"
  ],
  calculus: [
    "Calculus Atlas",
    "微积分图谱",
    "微積分アトラス"
  ],
  calculusText: [
    "Work through 35 lessons with interactive graphs, worked examples, and practice problems.",
    "35 节课，每节都有交互式图形、例题详解和练习。",
    "全35回のレッスンで、動かせるグラフ、解説付きの例題、練習問題に取り組めます。"
  ],
  reading: [
    "Independent reading",
    "课外阅读",
    "授業の外で読んだ本"
  ],
  dgCourse: [
    "Gas dynamics · Interactive examples and Python",
    "气体动力学 · 交互示例与 Python（英文）",
    "気体力学 · 動かせる例題と Python（英語）"
  ],
  dg: [
    "Positivity-preserving DG",
    "保正间断伽辽金法（DG）",
    "正値性を保つ DG 法"
  ],
  dgText: [
    "Trace a DG limiter from the Euler equations to Davis–Yin splitting, Anderson acceleration and metric design.",
    "从欧拉方程出发，逐步理解 DG 保正限制器，再学习 Davis–Yin 分裂、Anderson 加速与度量设计。",
    "オイラー方程式から始めて、DG 法のリミター、Davis–Yin 分割法、Anderson 加速法、計量の設計を順に学べます。"
  ],
  econBook: [
    "Todd G. Buchholz · New Ideas from Dead Economists",
    "Todd G. Buchholz 著《New Ideas from Dead Economists》",
    "Todd G. Buchholz 著『New Ideas from Dead Economists』"
  ],
  economics: [
    "What a Price Can Tell Us",
    "价格能告诉我们什么",
    "価格からわかること"
  ],
  economicsText: [
    "Explore the history of economic ideas through illustrated stories and economic models.",
    "从经济学家的故事和经济模型出发，借助插图梳理经济思想的发展脉络。",
    "経済学者のエピソードと経済モデルを手がかりに、イラストとともに経済思想の歴史をたどります。"
  ],
  disclaimer: [
    "These are my unofficial study companions. They’re independent of the authors and publishers.",
    "这些笔记由我个人整理，与原书作者和出版社无关。",
    "個人で作成した非公式の学習ノートです。原著者や出版社とは関係ありません。"
  ],
  about: [
    "Guild Profile",
    "协会档案",
    "遊撃士プロフィール"
  ],
  branch: [
    "Bracer Guild · Zeiss Branch",
    "游击士协会蔡斯分部",
    "遊撃士協会ツァイス支部"
  ],
  character: [
    "My character in Liberl",
    "我在利贝尔的角色",
    "リベールでの僕"
  ],
  role: [
    "The Orbal Mathematician",
    "导力数学家",
    "《導力数学者》"
  ],
  backstory: [
    "Airship pilots bring Xiaoyan a flight log showing where the ship went and an orbment that insists it went somewhere else.",
    "飞行船的驾驶员常带着两样东西来找 Xiaoyan。一样是记录实际航线的飞行日志，另一样是坚称飞行船去了别处的导力器。",
    "飛行船の操縦士が Xiaoyan のもとに持ち込むのは、実際の航路を記した飛行日誌と、まるで違う航路を示す導力器です。"
  ],
  talk: [
    "Talk to Xiaoyan",
    "和 Xiaoyan 聊聊",
    "Xiaoyan と話す"
  ],
  story: [
    "I study mathematics at Purdue University. One question behind my work is how to tell when a numerical answer is accurate enough to trust.",
    "我在普渡大学攻读数学博士学位。做研究时，我常常会问自己，怎样才能判断一个数值结果是否足够精确、值得信赖？",
    "パデュー大学の博士課程で数学を専攻しています。数値計算の結果をどこまで信用してよいのか。その判断の仕方が、私の研究の出発点の一つです。"
  ],
  storyNotes: [
    "I also build interactive study notes. I like being able to move a point, change a parameter, or try a different example while reading a proof.",
    "我还制作交互式学习笔记。读证明时，我喜欢动手挪一个点、改一个参数，或是换个例子试试看。",
    "対話型の学習ノートも作っています。証明を読みながら、点を動かしたり、パラメータを変えたり、別の例で試したりするのが好きです。"
  ],
  phd: [
    "PhD student in Mathematics",
    "数学博士在读",
    "数学専攻 博士課程在籍"
  ],
  nyu: [
    "New York University",
    "纽约大学",
    "ニューヨーク大学"
  ],
  masters: [
    "MS in Scientific Computing",
    "科学计算硕士",
    "科学計算の修士号を取得"
  ],
  ucsd: [
    "UC San Diego",
    "加州大学圣迭戈分校",
    "カリフォルニア大学サンディエゴ校"
  ],
  doubleMajor: [
    "Double major in Applied Mathematics and Economics",
    "应用数学与经济学双专业",
    "応用数学と経済学を専攻（ダブルメジャー）"
  ],
  award: [
    "Undergraduate Research Excellence Award",
    "本科生卓越研究奖",
    "学部生優秀研究賞を受賞"
  ],
  top: [
    "Back to top",
    "返回顶部",
    "ページの先頭へ"
  ],
  speakerRole: [
    "Zeiss · Orbal Mathematician",
    "蔡斯 · 导力数学家",
    "ツァイスの《導力数学者》"
  ],
  greeting: [
    "The guild sent me to find a missing airship. Turns out it was tied up at the dock. Only my map had lost it.",
    "协会派我去找一艘失踪的飞行船。到了起降坪一看，它好端端地停在那儿呢。闹了半天，弄丢它的只有我那张地图。",
    "ギルドから、行方不明の飛行船を捜してくれって頼まれてね。行ってみたら、ちゃんと発着場にいたよ。見失ってたのは、僕の地図だけさ。"
  ],
  askResearch: [
    "How did a map lose an airship?",
    "地图怎么会把飞行船弄丢呢？",
    "地図が飛行船を見失ったの？"
  ],
  askNotes: [
    "What’s in your notebook?",
    "你的手册里都写了些什么？",
    "手帳には何を書いてるの？"
  ],
  askAbout: [
    "Why did you join the guild?",
    "你为什么加入协会？",
    "どうしてギルドに入ったの？"
  ],
  toResearch: [
    "View Research Quests",
    "查看研究委托",
    "研究依頼を見る"
  ],
  again: [
    "Ask another question",
    "再问一个问题",
    "ほかのことを聞く"
  ],
  credits: [
    "Official opening · Nihon Falcom / GungHo",
    "官方片头动画 · 日本 Falcom / 云豹娱乐",
    "公式オープニング映像 · 日本ファルコム"
  ],
  youtube: [
    "Watch on YouTube",
    "在 YouTube 上观看",
    "YouTube で見る"
  ],
  brand: [
    "Xiaoyan He, home",
    "Xiaoyan He 主页",
    "Xiaoyan He のホーム"
  ],
  nav: [
    "Main",
    "主导航",
    "メインナビゲーション"
  ],
  soundtrack: [
    "Soundtrack player",
    "原声音乐播放器",
    "サウンドトラックプレーヤー"
  ],
  navOpen: [
    "Open navigation",
    "展开导航",
    "メニューを開く"
  ],
  navClose: [
    "Close navigation",
    "收起导航",
    "メニューを閉じる"
  ],
  mini: [
    "Minimize player",
    "最小化播放器",
    "プレーヤーを最小化"
  ],
  musicOff: [
    "Turn music off",
    "关闭音乐",
    "音楽を止める"
  ],
  chooseAlbum: [
    "Choose soundtrack",
    "选择原声专辑",
    "サウンドトラックを選択"
  ],
  talkLabel: [
    "Talk to Xiaoyan, the Orbal Mathematician",
    "与导力数学家 Xiaoyan 交谈",
    "《導力数学者》Xiaoyan と話す"
  ],
  portrait: [
    "Xiaoyan’s original character in Liberl, holding a teal notebook and wearing a compass on a golden scarf.",
    "Xiaoyan 在利贝尔的原创角色，手捧蓝绿色手册，金色围巾上别着一枚罗盘。",
    "青緑の手帳を抱え、金色のスカーフに羅針盤を留めた、リベールでの Xiaoyan のオリジナルキャラクター。"
  ],
  playMovie: [
    "Watch opening for Trails in the Sky 2nd Chapter",
    "观看《空之轨迹 the 2nd》片头动画",
    "『空の軌跡 the 2nd』のオープニングを見る"
  ],
  endTalk: [
    "Close conversation",
    "结束对话",
    "会話を閉じる"
  ],
  closeMovie: [
    "Close opening",
    "关闭片头动画",
    "オープニングを閉じる"
  ],
  language: [
    "Switch language",
    "切换语言",
    "言語を切り替える"
  ],
  shortCode: [
    "EN",
    "中文",
    "日本語"
  ],
  frameMovie: [
    "Trails in the Sky 2nd Chapter — official opening movie by GungHo",
    "《空之轨迹 the 2nd》官方片头动画（云豹娱乐）",
    "『空の軌跡 the 2nd』公式オープニング映像（日本ファルコム）"
  ],
  frameAlbum: [
    "Trails in the Sky · {album} soundtrack on Spotify",
    "Spotify 上的《空之轨迹》{album} 原声专辑",
    "Spotify『空の軌跡』{album} サウンドトラック"
  ],
  replyResearch: [
    "The orbment rounded every leg of the route a little too far east. By lunch, the error had carried us halfway across the lake. Now I check which calculations need a few extra digits.",
    "导力器每算完一段航程，就把坐标四舍五入一次，每次都往东偏那么一点儿。到午饭时，地图上的飞行船已经跑到湖心去了。打那以后，我总会先看看，哪几步计算得多留几位小数。",
    "導力器が区間ごとに数値を丸めるたびに、位置が少しずつ東にずれてね。お昼には、地図の上じゃもう湖の真ん中さ。それ以来、どの計算で桁数を増やすべきか、確かめるようにしてるんだ。"
  ],
  replyNotes: [
    "Flight paths go in the front. Proofs start at the back. The pages in the middle are for questions I couldn’t answer in class. Those are usually the best ones.",
    "我从前往后记航线，从后往前写证明。中间那几页，留给课堂上没能答出来的问题。最有意思的往往就是这些。",
    "前からは航路、後ろからは証明を書いてるよ。真ん中は授業で答えられなかった質問のために空けてあるんだ。そういう質問が、たいてい一番面白いんだよね。"
  ],
  replyAbout: [
    "I brought the Zeiss branch a table of likely arrival times. The receptionist handed me a ticket and said, “Good. Now fly the route and see how close you get.” I’ve been doing both ever since.",
    "我把一张预计到达时间表送去蔡斯分部，柜台的接待员递给我一张船票，说：“好啊，自己坐一趟，看看算得准不准。”从那以后，算时间和跑航线就都成了我的活儿。",
    "ツァイス支部に到着予想時刻の一覧表を持っていったら、受付の人が乗船券をくれてね。「じゃあ、実際に乗って確かめてきて」って。それ以来、計算も実地調査も僕の仕事さ。"
  ],
  toNotes: [
    "Open Bracer Notebook",
    "打开游击士手册",
    "遊撃士手帳を開く"
  ],
  toAbout: [
    "Open Guild Profile",
    "查看协会档案",
    "遊撃士プロフィールを見る"
  ],
  description: [
    "Xiaoyan He, mathematics PhD student at Purdue University. Research in scientific computing, numerical optimization and machine learning, with interactive study notes.",
    "Xiaoyan He，普渡大学数学博士生。这里收录了我在科学计算、数值优化和机器学习方面的研究，以及数学与经济学互动笔记。",
    "パデュー大学数学科博士課程の Xiaoyan He です。科学計算、数値最適化、機械学習の研究と、数学・経済学の対話型学習ノートを紹介します。"
  ],
  share: [
    "Research in numerical methods and scientific machine learning, plus interactive notes on mathematics and economics.",
    "数值方法与科学机器学习研究，以及数学和经济学互动笔记。",
    "数値計算法と科学機械学習の研究、数学と経済学の対話型学習ノート。"
  ],
  movieId: ["PrIMKm-7ink", "n0sVP5aKjNQ", "6NiqCCKaed4"],
  art: ["Background pictures", "背景图", "背景ギャラリー"],
  nextArt: ["Next picture", "下一张背景图", "次の背景へ"],
  prevArt: ["Previous picture", "上一张背景图", "前の背景へ"],
  expandArt: ["View full picture", "查看完整图片", "画像全体を表示"],
  closeArt: ["Close picture", "关闭图片", "画像を閉じる"],
  artError: ["Picture unavailable. Try another.", "图片无法加载，请试试下一张。", "画像を読み込めません。別の画像をお試しください。"],
  sunset: ["Airship at sunset", "夕阳下的飞行船", "夕暮れの飛行船"],
  blueSky: ["Under a blue sky", "蓝天之下", "青空の下で"],
  maple: ["Crimson maple leaves", "红枫", "紅葉"],
  clock: ["The great clock", "巨钟", "大時計"],
  garage: ["Outside the garage", "车库前的合影", "ガレージの前で"],
  panels: ["Zemuria in black and white", "黑白的塞姆利亚", "モノクロのゼムリア"],
  anniversary: ["Falcom’s 45th anniversary", "Falcom 45 周年", "ファルコム45周年"],
  ensemble: ["Gathering of heroes", "英雄齐聚", "英雄たちの集い"],
};
if (typeof module !== 'undefined') module.exports = homeCopy;
