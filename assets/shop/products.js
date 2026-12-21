/* 商品資料：門神系列（2026-12 首批，價格採企劃「中間利潤」）
   改這個檔案就好。注意：PRODUCTS_JSON 兩個標記中間必須是標準 JSON（欄位名稱和文字都用雙引號、最後一項後面不能有逗號），
   因為結帳後端會讀這一段來重新計價。
   id：英數代號，不可重複｜price：新台幣整數｜img：圖片路徑｜stock：庫存，0 = 售完 */
window.SHOP_CONFIG = {
  // 結帳後端網址（Apps Script 網頁應用程式 /exec）。留空 = 結帳按鈕顯示「線上付款準備中」
  checkoutUrl: 'https://script.google.com/macros/s/AKfycbx9SMXtzkxRxREZoGzVlyyp8LqXEC31uKebeywzTIGSJ3YuEJx7-wd1jW19rM2FaG8/exec',
  // 開放的付款方式：'newebpay'（藍新：信用卡、LINE Pay 等，依藍新後台啟用的方式）、'linepay'（LINE Pay 直連）、'ecpay'（綠界）。後端要先設定好對應金鑰
  payMethods: ['linepay'],
  // 測試期間設 true：只有網址加 ?test=1 的購物車才看得到付款按鈕
  testOnly: true,
  shipping: 80,          // 運費（後端 Code.gs 的 SHIPPING 要一致）
  freeShippingOver: 1500 // 滿額免運，0 = 不提供（後端 FREE_SHIPPING_OVER 要一致）
};
window.SHOP_PRODUCTS = /*PRODUCTS_JSON*/[
  {"id": "mg-set-spring", "name": "春節門神組", "price": 299, "img": "assets/shop/img/mg/yulu-half.jpg", "tag": "春節限定", "short": "門貼一對＋紅包袋 6 入＋小貼紙一對，比分開買省 49 元。", "desc": "過年三件一次備齊：A3 門神門貼一對、門神紅包袋 6 入（鬱壘、神荼各 3 個）、5 × 7 cm 小貼紙一對。陳玉峰 1961 年原筆，2025 年修護後重現。", "stock": 50, "spec": "門貼＋紅包袋 6 入＋小貼紙"},
  {"id": "mg-doorsticker", "name": "門神門貼一對", "price": 199, "img": "assets/shop/img/mg/yulu-half.jpg", "tag": "春節", "short": "A3 鬱壘、神荼各一張，背面印門神故事。", "desc": "A3（297 × 420 mm），250 g 雪銅紙正反印。正面是鬱壘、神荼半身，紅邊金線、不寫字；背面印門神故事。貼法：面對大門，左邊鬱壘、右邊神荼。陳玉峰 1961 年原筆，2025 年修護後重現。", "stock": 100, "spec": "A3・250 g 雪銅紙・雙面印"},
  {"id": "mg-hongbao", "name": "門神紅包袋（6 入）", "price": 99, "img": "assets/shop/img/mg/yulu-half.jpg", "tag": "春節", "short": "鬱壘、神荼各 3 個，背面有門神介紹。", "desc": "9 × 18 cm 道林紙，鬱壘、神荼各 3 個。背面有陳德聚堂中門門神介紹，用畢請妥善收存。陳玉峰 1961 年原筆，2025 年修護後重現。", "stock": 300, "spec": "9 × 18 cm・鬱壘、神荼各 3 個"},
  {"id": "mg-scratchcard", "name": "門神明信片一對", "price": 80, "img": "assets/shop/img/mg/yulu-half.jpg", "tag": "文創", "short": "鬱壘、神荼各一張，可以直接寄出。", "desc": "10.5 × 14.8 cm 象牙卡，鬱壘、神荼各一張。背面可寫字、貼郵票直接寄出。陳玉峰 1961 年原筆，2025 年修護後重現。", "stock": 200, "spec": "10.5 × 14.8 cm・可直接寄出"},
  {"id": "mg-folder", "name": "門神文件夾", "price": 99, "img": "assets/shop/img/mg/shentu-half.jpg", "tag": "文創", "short": "A4 L 夾，正面神荼、背面鬱壘。", "desc": "A4 L 型文件夾（220 × 310 mm），霧面 PP。正面神荼半身、背面鬱壘半身。陳玉峰 1961 年原筆，2025 年修護後重現。", "stock": 100, "spec": "A4 L 夾・霧面 PP"},
  {"id": "mg-sticker", "name": "門神小貼紙一對", "price": 50, "img": "assets/shop/img/mg/shentu-half.jpg", "tag": "文創", "short": "5 × 7 cm，貼筆電、手機殼、手帳。", "desc": "約 5 × 7 cm 方形圓角貼紙，銅版加霧膜，鬱壘、神荼各一張。", "stock": 500, "spec": "5 × 7 cm・霧面"},
  {"id": "mg-ribbon", "name": "門神飄帶一對", "price": 160, "img": "assets/shop/img/mg/yulu.jpg", "tag": "文創", "short": "6.3 × 100 cm 布飄帶，上端可以打結綁起來。", "desc": "秀士布雙面印，每條 6.3 × 100 cm，鬱壘、神荼各一條。上端留一段紅色和字，可以打結綁在門把、包包或禮盒上。布料印刷顏色可能與照片略有差異。陳玉峰 1961 年原筆，2025 年修護後重現。", "stock": 50, "spec": "6.3 × 100 cm・秀士布"},
  {"id": "test-1", "name": "金流測試（1 元）", "price": 1, "img": "assets/shop/img/mg/yulu-half.jpg", "tag": "測試", "short": "付款流程測試用，不出貨。", "desc": "付款流程測試用，不出貨、不收運費。測試完會下架。", "stock": 99, "spec": "測試", "hidden": true, "noShip": true}
]/*END_PRODUCTS_JSON*/;
