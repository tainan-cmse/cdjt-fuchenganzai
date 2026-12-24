/* 商品情境圖＋正反面圖：選物頁和商品頁共用。圖是用送印檔算出來的電腦模擬，之後換實拍就換 assets/shop/img/scene/ 裡的檔案 */
(function () {
  var D = 'assets/shop/img/scene/';
  var S = {
    'mg-set-spring': ['setspring', '木桌上放著 A3 門貼一對、三款紅包袋和兩張小貼紙'],
    'mg-doorsticker': ['door', '兩扇木門上貼著門神門貼，左邊鬱壘、右邊神荼', '正面：鬱壘、神荼　背面：門神故事'],
    'mg-hongbao': ['hongbao', '三款門神紅包袋擺在深色木盤上，旁邊是背面', '正面三款：鬱壘、神荼、雙門神　背面留白可寫字'],
    'mg-scratchcard': ['card', '門神收藏卡立在木座上，旁邊有正面和背面', '正面：鬱壘、神荼同框　背面：可書寫'],
    'mg-folder': ['folder', '門神文件夾靠牆立著，裡面夾了 A4 紙，桌上另一個是背面', '正面：神荼　背面：鬱壘'],
    'mg-sticker': ['sticker', '門神小貼紙貼在筆記本和木盒上', '鬱壘、神荼各一張'],
    'mg-ribbon': ['ribbon', '兩條門神飄帶放在白色桌面上，自然捲摺', '鬱壘款「出入平安」、神荼款「吉祥如意」']
  };
  window.Stage = function (id) { var s = S[id]; return s ? '<div class="st-photo"><img src="' + D + s[0] + '.jpg" width="1600" height="1200" alt="' + s[1] + '" loading="lazy"></div>' : ''; };
  // 商品頁：情境圖下面再放正反面
  window.StageMore = function (id) { var s = S[id]; if (!s) return ''; return (s[2] ? '<figure class="st-flat"><img src="' + D + s[0] + '_flat.jpg" alt="' + s[2] + '" loading="lazy"><figcaption>' + s[2] + '</figcaption></figure>' : '') + '<p class="st-note">商品圖為電腦模擬，實際顏色與大小以收到的商品為準。</p>'; };
})();
