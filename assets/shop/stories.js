/* 門神系列導購：每件商品一句話和故事開頭（一直都在）＋後面的故事（到 from 那天才公開）
   故事開頭預設是 text 的第一句，tease: 2 就是先放兩句
   要改開放日期或文字，改這個檔就好。日期以臺灣時間計算。 */
window.COURSE = {
  accupass: '',                  // 貼上 Accupass 活動或主辦頁網址，全站課程按鈕就直接連過去、改成「我要報名」
  page: 'learn2027.html#courses',
  title: '在陳德聚堂的學工藝',
  text: '2027 第二季課程，1 月到 4 月在陳德聚堂正殿上課，課程陸續公布中。',
  btn: '看第二季課程'
};
/* 還沒有故事的商品，只放一句話 */
window.HOOKS = {
  'mg-sticker-tw': '守門守了兩千年，也想說句心裡話。',
  'mg-omamori': '一面鬱壘、一面神荼，兄弟倆跟你出門。',
  'mg-set-safe': '出門帶一個，門把上綁一對。',
  'mg-set-desk': '門神也守護你的文件，不會不見。',
  'mg-set-all': '門上、桌上、身上，都有他們。'
};
window.STORIES = {
  'mg-scratchcard': {from: '2026-12-28', hook: '兩扇門關上，兄弟才站在一起。', title: '守門的兄弟',
    text: '神荼、鬱壘是傳說中看守鬼門的兄弟，作惡的鬼魅闖進來，就捉去餵白虎。自古以來，人們把他們畫在門上守護家宅。中門關上時，兩位才並肩站在一起，明信片留下的就是這一刻。', alt: '鬱壘與神荼並立'},
  'mg-set-spring': {from: '2027-01-01', hook: '畫家為自家宗祠畫的門神，來你家守門。', title: '為自家宗祠畫的門神',
    text: '1961 年春，陳德聚堂重修完成，陳玉峰以派下子孫的身分，為自家宗祠畫下壁畫與門神。三年後他病逝，這些畫成了他留在世上的最後作品。門上、紅包、隨身小物，讓這對門神陪一家人過年。', alt: '神荼腰間的獸面與佩劍'},
  'mg-doorsticker': {from: '2027-01-04', hook: '在中門站了二十一年，再一次回到門上。', title: '紅漆下的二十七年',
    text: '門神畫好後，只在中門站了二十一年。1982 年整修時刷上紅漆，1997 年卸下，在庫房裡待了二十七年才送去修護。門神本來就該在門上，這一次，換你家的門。', alt: '鬱壘面容'},
  'mg-ribbon': {from: '2027-01-08', tease: 2, hook: '門神腰間有個結，你的門把上也有一個。', title: '腰間的那個結',
    text: '看門神，別只看臉。鬱壘腰間繫著一個結，帶子順著衣甲垂下來，墨線流暢俐落。飄帶上端也留了打結的位置，綁在門把、包包或禮盒上，一條「出入平安」，一條「吉祥如意」。', alt: '鬱壘腰間的繩結'},
  'mg-folder': {from: '2027-01-11', hook: '修好了，六十多年的痕跡還在。', title: '修復，不是變新',
    text: '這次修護只有清潔、除紅漆、加固和上保護漆，沒有補彩，也沒有重繪。畫面上還看得到裂痕與磨損，那是門神六十多年的經歷。一面神荼、一面鬱壘，把兩扇門帶到書桌上。', alt: '神荼的手與木板接縫'},
  'mg-hongbao': {from: '2027-01-15', hook: '一個黑臉、一個白臉，其實是兄弟。', title: '黑臉白臉，都是兄弟',
    text: '鬱壘臉色深、雙眼圓睜，神荼膚色淺、斜眼看人。長得不像，卻是一起守門的兄弟。十一個紅包袋，兩兄弟各守五個，最後一個一起守。背面留白，寫上你的祝福。', alt: '鬱壘與神荼的眼神'},
  'mg-sticker': {from: '2027-01-18', hook: '紅漆底下，藏了四十多年的臉。', title: '紅漆下的臉',
    text: '紅漆很厚，底下的彩繪很脆弱。修復師把溶劑調成凝膠敷在漆面，等三到五個小時以上，紅漆才開始軟化，神荼的臉才慢慢露出來。貼在筆電或筆記本上，每天都看得到。', alt: '神荼面容'}
};
/* 商品頁說明下面的門神短句：每開一頁隨機放一句，全部輪過才會重複。要增刪直接改這裡。
   出處：修護結案報告書、文資處新聞稿、門神論文（見「讀門神/發文圖卡/標題清單.md」）。不要寫到上面 STORIES 還沒公開的內容 */
window.BITS = [
  '神荼唸「申舒」，鬱壘唸「鬱律」。是最早有名字的一對門神。',
  '大家熟悉的秦叔寶、尉遲恭，其實是神荼、鬱壘的後輩。',
  '門神最早的樣子，是掛在門邊的兩塊桃木板。',
  '小說《封神演義》裡的神荼是藍臉獠牙，陳玉峰把他畫成了人的臉。',
  '看鬍鬚就認得陳玉峰：從下巴往外，一根一根畫，尾端散開。',
  '原作每扇高約 2.6 公尺，比一個大人高出一大截。',
  '原作上沒有簽名。認出是陳玉峰畫的，靠的是一張六十多年前的收據。',
  '陳玉峰 15 歲開始靠畫畫賺錢，畫這一對時 61 歲。',
  '盔甲上亮亮的地方，原作貼的是金箔。',
  '守中門的是武將，兩旁側門請的是文官。陳德聚堂的文官門神叫「晉爵」。',
  '這一對門神，2024 年指定為臺南市一般古物。',
  '陳玉峰 1961 年原筆，2025 年修護後重現。'
];
(function () {
  var E = Cart.esc, C = window.COURSE, S = window.STORIES;
  var today = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
  // 只有本機預覽可以用 ?d=2027-01-20 看未來的樣子
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) today = new URLSearchParams(location.search).get('d') || today;
  function img(id) { return 'assets/shop/img/story/story-' + {'mg-scratchcard': 'scratchcard', 'mg-set-spring': 'set', 'mg-doorsticker': 'doorsticker', 'mg-ribbon': 'ribbon', 'mg-folder': 'folder', 'mg-hongbao': 'hongbao', 'mg-sticker': 'sticker'}[id] + '.jpg'; }
  function buy(id) { var p = Cart.find(id); if (!p) return ''; return p.stock === 0 ? '<button class="s-btn" disabled>已售完</button>' : '<button class="s-btn" onclick="Cart.add(\'' + E(id) + '\')">加入購物車</button>'; }
  window.Story = {
    hook: function (id) { var t = S[id] ? S[id].hook : window.HOOKS[id]; return t ? '<div class="sy-hook sx-serif">' + E(t) + '</div>' : ''; },
    // 隨機一句：先洗牌再一句一句發，同一個人連看幾件商品不會看到重複的
    bit: function (id) {
      if (!S[id] && !window.HOOKS[id]) return '';
      var n = window.BITS.length, k = 'cdjtBits', q = [], i, j, t;
      try { q = JSON.parse(sessionStorage.getItem(k)) || []; } catch (e) {}
      q = q.filter(function (x) { return x >= 0 && x < n; });
      if (!q.length) { for (i = 0; i < n; i++) q.push(i); for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = q[i]; q[i] = q[j]; q[j] = t; } }
      t = q.pop();
      try { sessionStorage.setItem(k, JSON.stringify(q)); } catch (e) {}
      return '<p class="sy-bit">' + E(window.BITS[t]) + '</p>';
    },
    open: function (id) { return !!S[id] && S[id].from <= today; },
    // 最新一篇（選物頁用）
    latest: function () { return Object.keys(S).filter(function (k) { var p = Cart.find(k); return S[k].from <= today && p && !p.hidden; }).sort(function (a, b) { return S[a].from < S[b].from ? 1 : -1; })[0]; },
    block: function (id, onShop) {
      var s = S[id], p = Cart.find(id); if (!s || !p) return '';
      var later = s.from > today, d = s.from.split('-');
      if (later && onShop) return '';
      var text = later ? s.text.match(/[^。]+。/g).slice(0, s.tease || 1).join('') : s.text;
      return '<section class="sy"><img src="' + img(id) + '" alt="' + E(s.alt) + '" loading="lazy"><div class="sy-body"><div class="sx-eyebrow">' + (onShop ? '最新的門神故事' : '門神故事') + '</div><h2 class="sx-serif">' + E(s.title) + '</h2><p>' + E(text) + '</p>' + (later ? '<p class="sy-soon">後面的故事，' + (+d[1]) + ' 月 ' + (+d[2]) + ' 日接著說。</p>' : '') + '<div class="sy-act">' + (onShop ? '<a class="s-btn" href="product.html?id=' + E(id) + '">看' + E(p.name.replace(/（.*）/, '')) + '</a>' : buy(id)) + '</div></div></section>';
    },
    course: function () { return '<section class="sy-course"><div><h2 class="sx-serif">' + E(C.title) + '</h2><p>' + E(C.text) + '</p></div>' + this.courseBtn('s-btn') + '</section>'; },
    courseBtn: function (cls) { return C.accupass ? '<a class="' + cls + '" href="' + E(C.accupass) + '" target="_blank" rel="noopener">我要報名</a>' : '<a class="' + cls + '" href="' + E(C.page) + '">' + E(C.btn) + '</a>'; }
  };
})();
