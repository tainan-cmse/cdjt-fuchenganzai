/* 商品資料：門神系列（2026-12 首批，價格採企劃「中間利潤」）
   改這個檔案就好。注意：PRODUCTS_JSON 兩個標記中間必須是標準 JSON（欄位名稱和文字都用雙引號、最後一項後面不能有逗號），
   因為結帳後端會讀這一段來重新計價。
   id：英數代號，不可重複｜price：新台幣整數｜img：圖片路徑｜stock：庫存，0 = 售完 */
// 運費設定：購物車和結帳後端都讀這一行，改這裡兩邊會一起變（必須是標準 JSON）。
// fee：宅配運費｜freeOver：商品滿多少免運，0 = 不提供｜pickup：true = 開放柑仔店自取（不收運費）
window.SHOP_SHIPPING = /*SHIPPING_JSON*/{"fee": 80, "freeOver": 590, "pickup": true}/*END_SHIPPING_JSON*/;
window.SHOP_CONFIG = {
  // 結帳後端網址（Apps Script 網頁應用程式 /exec）。留空 = 結帳按鈕顯示「線上付款準備中」
  checkoutUrl: 'https://script.google.com/macros/s/AKfycbx9SMXtzkxRxREZoGzVlyyp8LqXEC31uKebeywzTIGSJ3YuEJx7-wd1jW19rM2FaG8/exec',
  // 開放的付款方式：'newebpay'（藍新：信用卡、LINE Pay 等，依藍新後台啟用的方式）、'linepay'（LINE Pay 直連）、'ecpay'（綠界）。後端要先設定好對應金鑰
  payMethods: ['linepay'],
  // 測試期間設 true：只有網址加 ?test=1 的購物車才看得到付款按鈕
  testOnly: true,
  // 後端 Code.gs 已是 2026-12-25 版（會讀上面的運費設定、支援自取，12/25 確認）。false 時不開放付款
  backendReady: true,
  shipping: window.SHOP_SHIPPING.fee,
  freeShippingOver: window.SHOP_SHIPPING.freeOver,
  // 柑仔店自取：購物車和感謝頁顯示的取貨資訊
  pickup: {
    enabled: window.SHOP_SHIPPING.pickup,
    place: '陳德聚堂（臺南市中西區永福路二段152巷20號）',
    hours: '週四到週日 11:00–18:00，祭典和春節休館日除外'
  }
};
window.SHOP_PRODUCTS = /*PRODUCTS_JSON*/[
  {"id": "mg-set-spring", "name": "春節門神組", "price": 299, "img": "assets/shop/img/scene/setspring.jpg", "tag": "春節限定", "short": "門貼一對＋紅包袋 11 個＋小貼紙一對，比分開買省 56 元。", "desc": "過年三件一次備齊：A3 門神門貼一對、門神紅包袋 11 個（鬱壘、神荼各 5 個，雙門神 1 個）、5 × 7 cm 小貼紙一對。", "stock": 50, "spec": "門貼＋紅包袋 11 個＋小貼紙"},
  {"id": "mg-set-safe", "name": "平安隨身組", "price": 259, "img": "assets/shop/img/scene/setsafe.jpg", "tag": "組合", "short": "御守 1 個＋飄帶一對，比分開買省 51 元。", "desc": "出門帶一個，門把或包包上綁一對：門神壓克力御守 1 個，正面鬱壘、背面神荼；門神飄帶一對，「出入平安」和「吉祥如意」各一條。", "stock": 15, "spec": "御守＋飄帶一對"},
  {"id": "mg-set-desk", "name": "書桌文具組", "price": 150, "img": "assets/shop/img/scene/setdesk.jpg", "tag": "組合", "short": "文件夾＋明信片＋小貼紙一對，比分開買省 30 元。", "desc": "放在書桌上的三樣：門神文件夾 1 個、門神明信片 1 張、門神小貼紙一對。", "stock": 40, "spec": "文件夾＋明信片＋小貼紙一對"},
  {"id": "mg-set-all", "name": "門神全套組", "price": 649, "img": "assets/shop/img/scene/setall.jpg", "tag": "組合・免運", "short": "七樣各一份，比分開買省 146 元，免運費。", "desc": "門神系列七樣一次帶回家：門貼一對、紅包袋 11 個、御守 1 個、飄帶一對、文件夾 1 個、明信片 1 張、小貼紙一對。滿 590 元免運。", "stock": 15, "spec": "七樣各一份"},
  {"id": "mg-doorsticker", "name": "門神門貼一對", "price": 180, "img": "assets/shop/img/scene/door.jpg", "tag": "門面", "short": "A3 鬱壘、神荼各一張，背面印門神故事。", "desc": "A3（29.7 × 42 cm），雙面印刷。正面是鬱壘、神荼半身，紅邊金線；背面印門神故事。貼法：面對大門，左邊鬱壘、右邊神荼。貼前先把門面擦乾淨，紙製品請避免長時間日曬雨淋。", "stock": 50, "spec": "A3・雙面印・2 張"},
  {"id": "mg-hongbao", "name": "門神紅包袋（11 個）", "price": 125, "img": "assets/shop/img/scene/hongbao.jpg", "tag": "喜事皆可用", "short": "鬱壘、神荼各 5 個，雙門神 1 個。", "desc": "一包 11 個，每個 9 × 18 cm。鬱壘、神荼各 5 個，雙門神 1 個。背面中間留白，可以寫祝福的話。生日、滿月、婚禮、開工都能用，不限年節。", "stock": 135, "spec": "9 × 18 cm・一包 11 個・三款"},
  {"id": "mg-scratchcard", "name": "門神明信片", "price": 40, "img": "assets/shop/img/scene/card.jpg", "tag": "文創", "short": "鬱壘、神荼同框，門神部分有局部亮光。", "desc": "10.5 × 14.8 cm，雙面霧膜，門神部分加局部亮光。正面鬱壘、神荼同框，背面有收件人和書寫的位置。表面有覆膜，書寫請用油性筆，不適合蓋章。", "stock": 445, "spec": "10.5 × 14.8 cm・1 張"},
  {"id": "mg-omamori", "name": "門神壓克力御守", "price": 150, "img": "assets/shop/img/scene/omamori.jpg", "tag": "隨身", "short": "一個兩面：正面鬱壘、背面神荼。", "desc": "3.4 × 5 cm（不含繩），雙面印，附紅繩。正面鬱壘、背面神荼，一個就是一對。可以掛在包包、鑰匙或車上。請避免碰撞、刮傷；配件細小，請勿讓幼兒放入口中。", "stock": 20, "spec": "3.4 × 5 cm・雙面・1 個"},
  {"id": "mg-folder", "name": "門神文件夾", "price": 90, "img": "assets/shop/img/scene/folder.jpg", "tag": "文創", "short": "A4 L 夾，正面神荼、背面鬱壘。", "desc": "A4 L 型文件夾（22 × 31 cm），亮面。正面神荼、背面鬱壘，整片滿版。請遠離高溫，避免重壓產生摺痕。", "stock": 100, "spec": "A4 L 夾・22 × 31 cm"},
  {"id": "mg-sticker", "name": "門神小貼紙一對", "price": 50, "img": "assets/shop/img/scene/sticker.jpg", "tag": "文創", "short": "5 × 7 cm，貼筆記本、筆電、收納盒。", "desc": "每張 5 × 7 cm，霧面，鬱壘、神荼各一張。撕下後不易重貼，請避免貼在高溫潮濕處。", "stock": 395, "spec": "5 × 7 cm・霧面・2 張"},
  {"id": "mg-ribbon", "name": "門神飄帶一對", "price": 160, "img": "assets/shop/img/scene/ribbon.jpg", "tag": "文創", "short": "5 × 100 cm 布飄帶，上端可以打結綁起來。", "desc": "每條 5 × 100 cm，雙面印。鬱壘款印「出入平安」、神荼款印「吉祥如意」，各一條。兩側邊條是門神衣袖上的雲紋，旁邊印著吉祥話的台語拼音。上端留了打結的位置，可以綁在門把、包包或禮盒上，不會折到門神。布料印刷顏色可能與照片略有差異。", "stock": 50, "spec": "5 × 100 cm・2 條"},
  {"id": "mg-sticker-tw", "name": "門神講台語貼紙", "price": 80, "img": "assets/shop/img/scene/stickertw.jpg", "tag": "番外篇", "short": "三組門神對話、兩張眼睛，附門神說明卡。", "desc": "一張五個。三個大的是兩位門神的對話：「看啥／來坐」「歹運出去／好運入來」「免驚／有我」，都附台語拼音；另外兩個是門神的眼睛。後面附一張門神說明卡，介紹這兩位是誰。貼紙和說明卡都是 10.5 × 14.8 cm，圖案割好形狀，撕下就能貼。撕下後不易重貼，請避免貼在高溫潮濕處。", "stock": 190, "spec": "10.5 × 14.8 cm・5 個圖案・附說明卡", "extra": true},
  {"id": "test-1", "name": "金流測試（1 元）", "price": 1, "img": "assets/shop/img/mg/yulu-half.jpg", "tag": "測試", "short": "付款流程測試用，不出貨。", "desc": "付款流程測試用，不出貨、不收運費。測試完會下架。", "stock": 99, "spec": "測試", "hidden": true, "noShip": true}
]/*END_PRODUCTS_JSON*/;
