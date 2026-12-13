/* 商品資料（目前是範例，請換成正式商品）
   改這個檔案就好。注意：PRODUCTS_JSON 兩個標記中間必須是標準 JSON（欄位名稱和文字都用雙引號、最後一項後面不能有逗號），
   因為結帳後端會讀這一段來重新計價。
   id：英數代號，不可重複｜price：新台幣整數｜img：圖片路徑｜stock：庫存，0 = 售完 */
window.SHOP_CONFIG = {
  // 結帳後端網址（Apps Script 網頁應用程式 /exec）。留空 = 結帳按鈕顯示「線上付款準備中」
  checkoutUrl: '',
  shipping: 80,          // 運費（後端 Code.gs 的 SHIPPING 要一致）
  freeShippingOver: 1500 // 滿額免運，0 = 不提供（後端 FREE_SHIPPING_OVER 要一致）
};
window.SHOP_PRODUCTS = /*PRODUCTS_JSON*/[
  {"id": "mg-box", "name": "門神月餅禮盒（範例）", "price": 680, "img": "assets/images/2025-08-30-1.29.12.png", "tag": "節慶限定", "short": "以陳德聚堂門神為主題的月餅禮盒。", "desc": "範例商品說明：內容物、規格、保存期限、出貨時間等寫在這裡。", "stock": 20},
  {"id": "mg-card", "name": "門神明信片組（範例）", "price": 150, "img": "assets/images/87x61.5-87x16-2.jpg", "tag": "文創", "short": "一組 4 張，門神彩繪細節。", "desc": "範例商品說明：尺寸 10×15 cm，霧面紙。", "stock": 50},
  {"id": "mg-poster", "name": "門神海報（範例）", "price": 350, "img": "assets/images/87x61.5-87x16-3.jpg", "tag": "文創", "short": "A2 尺寸，捲筒寄送。", "desc": "範例商品說明：A2（42×59.4 cm），以捲筒包裝寄出。", "stock": 30},
  {"id": "kit-paint", "name": "彩繪體驗材料包（範例）", "price": 980, "img": "assets/images/20260228fin-1.png", "tag": "學工藝", "short": "在家也能練習廟宇彩繪。", "desc": "範例商品說明：含木板、顏料、筆與圖稿，附線上教學影片。", "stock": 10},
  {"id": "kit-clay", "name": "憨番陶塑材料包（範例）", "price": 880, "img": "assets/images/022720260228fin-1.png", "tag": "學工藝", "short": "捏一隻自己的憨番。", "desc": "範例商品說明：含陶土、工具與步驟圖卡。", "stock": 0}
]/*END_PRODUCTS_JSON*/;
