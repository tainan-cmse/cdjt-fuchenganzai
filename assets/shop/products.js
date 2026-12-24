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
  // 後端 Code.gs 換成 2026-12-25 版（會讀上面的運費設定、支援自取）並確認後才改成 true；false 時不開放付款，避免網頁和實收金額不同
  backendReady: false,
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
  {"id": "mg-set-spring", "name": "春節門神組", "price": 299, "img": "assets/shop/img/scene/setspring.jpg", "tag": "春節限定", "short": "門貼一對＋紅包袋 11 個＋小貼紙一對，比分開買省 70 元。", "desc": "過年三件一次備齊：A3 門神門貼一對、門神紅包袋 11 個（鬱壘、神荼各 5 個，雙門神 1 個）、5 × 7 cm 小貼紙一對。陳玉峰 1961 年原筆，2025 年修護後重現。", "stock": 50, "spec": "門貼＋紅包袋 11 個＋小貼紙"},
  {"id": "mg-doorsticker", "name": "門神門貼一對", "price": 199, "img": "assets/shop/img/scene/door.jpg", "tag": "門面", "short": "A3 鬱壘、神荼各一張，背面印門神故事。", "desc": "A3（29.7 × 42 cm），雙面印刷。正面是鬱壘、神荼半身，紅邊金線；背面印門神故事。貼法：面對大門，左邊鬱壘、右邊神荼。貼前先把門面擦乾淨，紙製品請避免長時間日曬雨淋。陳玉峰 1961 年原筆，2025 年修護後重現。", "stock": 50, "spec": "A3・雙面印・2 張"},
  {"id": "mg-hongbao", "name": "門神紅包袋（11 個）", "price": 120, "img": "assets/shop/img/scene/hongbao.jpg", "tag": "喜事皆可用", "short": "鬱壘、神荼各 5 個，雙門神 1 個。", "desc": "一包 11 個，每個 9 × 18 cm。鬱壘、神荼各 5 個，雙門神 1 個。背面中間留白，可以寫祝福的話。生日、滿月、婚禮、開工都能用，不限年節。陳玉峰 1961 年原筆，2025 年修護後重現。", "stock": 150, "spec": "9 × 18 cm・一包 11 個・三款"},
  {"id": "mg-scratchcard", "name": "門神收藏卡", "price": 40, "img": "assets/shop/img/scene/card.jpg", "tag": "文創", "short": "鬱壘、神荼同框，門神部分有局部亮光。", "desc": "10.5 × 14.8 cm，雙面霧膜，門神部分加局部亮光。正面鬱壘、神荼同框，背面留了明信片的書寫欄。表面有覆膜，書寫請用油性筆，不適合蓋章。陳玉峰 1961 年原筆，2025 年修護後重現。", "stock": 500, "spec": "10.5 × 14.8 cm・1 張"},
  {"id": "mg-folder", "name": "門神文件夾", "price": 99, "img": "assets/shop/img/scene/folder.jpg", "tag": "文創", "short": "A4 L 夾，正面神荼、背面鬱壘。", "desc": "A4 L 型文件夾（22 × 31 cm），亮面。正面神荼、背面鬱壘，整片滿版。請遠離高溫，避免重壓產生摺痕。陳玉峰 1961 年原筆，2025 年修護後重現。", "stock": 100, "spec": "A4 L 夾・22 × 31 cm"},
  {"id": "mg-sticker", "name": "門神小貼紙一對", "price": 50, "img": "assets/shop/img/scene/sticker.jpg", "tag": "文創", "short": "5 × 7 cm，貼筆記本、筆電、收納盒。", "desc": "每張 5 × 7 cm，霧面，鬱壘、神荼各一張。撕下後不易重貼，請避免貼在高溫潮濕處。陳玉峰 1961 年原筆，2025 年修護後重現。", "stock": 450, "spec": "5 × 7 cm・霧面・2 張"},
  {"id": "mg-ribbon", "name": "門神飄帶一對", "price": 160, "img": "assets/shop/img/scene/ribbon.jpg", "tag": "文創", "short": "5 × 100 cm 布飄帶，上端可以打結綁起來。", "desc": "每條 5 × 100 cm，雙面印。鬱壘款印「出入平安」、神荼款印「吉祥如意」，各一條。上端留了打結的位置，可以綁在門把、包包或禮盒上，不會折到門神。布料印刷顏色可能與照片略有差異。陳玉峰 1961 年原筆，2025 年修護後重現。", "stock": 50, "spec": "5 × 100 cm・2 條"},
  {"id": "test-1", "name": "金流測試（1 元）", "price": 1, "img": "assets/shop/img/mg/yulu-half.jpg", "tag": "測試", "short": "付款流程測試用，不出貨。", "desc": "付款流程測試用，不出貨、不收運費。測試完會下架。", "stock": 99, "spec": "測試", "hidden": true, "noShip": true}
]/*END_PRODUCTS_JSON*/;
