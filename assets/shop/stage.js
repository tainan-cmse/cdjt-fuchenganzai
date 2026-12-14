/* 商品正面／背面示意：選物頁和商品頁共用。圖都是示意，之後換實拍就改這裡 */
(function () {
  var I = 'assets/shop/img/mg/';
  var YH = I + 'yulu-half.jpg', SH = I + 'shentu-half.jpg', YF = I + 'yulu.jpg', SF = I + 'shentu.jpg';
  function side(inner, cap) { return '<div class="st-side">' + inner + '<span class="st-cap">' + cap + '</span></div>'; }
  function img(src, alt, css) { return '<img class="st-sh" src="' + src + '" alt="' + alt + '" style="' + css + '" loading="lazy">'; }
  var env = function (src) {
    return '<div class="st-sh" style="width:100px;height:200px;background:#B3201C"><div style="height:40px;background:#941915;border-bottom:1px solid #C9A45C"></div>' +
      '<img src="' + src + '" alt="" style="display:block;width:72px;height:104px;object-fit:cover;margin:18px auto 0;border:1px solid #C9A45C"></div>';
  };
  var lines3 = '<div style="position:absolute;left:12px;right:12px;bottom:22px;display:flex;flex-direction:column;gap:14px"><div style="border-bottom:1px solid #D9CDB9"></div><div style="border-bottom:1px solid #D9CDB9"></div><div style="border-bottom:1px solid #D9CDB9"></div></div>';
  var ribbon = function (src, name) {
    return '<div class="st-sh" style="width:30px;height:280px;background:#B3201C;display:flex;flex-direction:column;align-items:center">' +
      '<div class="st-serif" style="height:62px;padding-top:8px;box-sizing:border-box;writing-mode:vertical-rl;color:#E9CF95;font-size:10px;letter-spacing:.2em">陳德聚堂</div>' +
      '<img src="' + src + '" alt="飄帶 ' + name + '" style="display:block;width:30px;height:140px;object-fit:cover;object-position:top;border-top:1px solid #C9A45C;border-bottom:1px solid #C9A45C"></div>';
  };
  var S = {
    'mg-set-spring': function () {
      return '<div class="st-stage st-set">' +
        img(YH, '門貼 鬱壘', 'width:136px;height:192px;object-fit:cover;border:5px solid #A51E1A') +
        img(SH, '門貼 神荼', 'width:136px;height:192px;object-fit:cover;border:5px solid #A51E1A') +
        '<div class="st-sh" style="width:70px;height:140px;background:#B3201C"><div style="height:28px;background:#941915;border-bottom:1px solid #C9A45C"></div><img src="' + YH + '" alt="" style="display:block;width:50px;height:70px;object-fit:cover;margin:12px auto 0;border:1px solid #C9A45C"></div>' +
        img(SH, '小貼紙', 'width:56px;height:78px;object-fit:cover;border:4px solid #fff;border-radius:8px') + '</div>';
    },
    'mg-doorsticker': function () {
      return '<div class="st-stage">' +
        side(img(YH, '門貼正面', 'width:170px;height:240px;object-fit:cover;border:6px solid #A51E1A'), '正面') +
        side('<div class="st-sh" style="width:170px;height:240px;background:#FBF7EF;box-sizing:border-box;padding:18px 16px;display:flex;flex-direction:column;gap:8px;text-align:left">' +
          '<div class="st-serif" style="font-size:13px;font-weight:700;color:#8E1A17">門神的故事</div>' +
          '<div style="font-size:9px;line-height:1.7;color:#4A3D31">神荼、鬱壘是守門的兄弟神。陳德聚堂中門這一對，是陳玉峰 1961 年的原筆。1982 年刷上紅漆，2025 年修護後重現。</div>' +
          '<div style="margin-top:auto;font-size:9px;color:#6B5A48;border-top:1px solid #DED2BF;padding-top:6px">面對大門，左貼鬱壘、右貼神荼</div></div>', '背面') + '</div>';
    },
    'mg-hongbao': function () {
      return '<div class="st-stage">' + side(env(YH), '正面') +
        side('<div class="st-sh" style="width:100px;height:200px;background:#B3201C;display:flex;justify-content:center;align-items:center"><div class="st-serif" style="writing-mode:vertical-rl;color:#E9CF95;font-size:13px;letter-spacing:.35em">陳德聚堂中門門神</div></div>', '背面') + '</div>';
    },
    'mg-scratchcard': function () {
      return '<div class="st-stage">' +
        side(img(YH, '明信片正面', 'width:140px;height:207px;object-fit:cover;border:5px solid #fff'), '正面') +
        side('<div class="st-sh" style="width:140px;height:207px;background:#fff;box-sizing:border-box;padding:12px;position:relative;text-align:left">' +
          '<div style="position:absolute;top:12px;right:12px;width:30px;height:36px;border:1px dashed #B9AA94"></div>' +
          '<div style="font-size:8px;color:#6B5A48;width:96px;line-height:1.6">陳德聚堂中門・鬱壘<br>陳玉峰 1961</div>' + lines3 + '</div>', '背面') + '</div>';
    },
    'mg-folder': function () {
      var css = 'width:166px;height:234px;object-fit:cover;border-radius:3px;border:1px solid rgba(255,255,255,.7)';
      return '<div class="st-stage">' + side(img(SH, '文件夾正面 神荼', css), '正面・神荼') + side(img(YH, '文件夾背面 鬱壘', css), '背面・鬱壘') + '</div>';
    },
    'mg-sticker': function () {
      return '<div class="st-stage">' +
        side(img(SH, '小貼紙正面', 'width:110px;height:154px;object-fit:cover;border:6px solid #fff;border-radius:12px'), '正面') +
        side('<div class="st-sh" style="width:122px;height:166px;background:#E6E1D8;border-radius:12px;display:flex;align-items:center;justify-content:center"><div style="width:96px;height:140px;border:1px dashed #A89C8A;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:10px;color:#6B5A48;letter-spacing:.2em">陳德聚堂</div></div>', '背面・離型紙') + '</div>';
    },
    'mg-ribbon': function () {
      return '<div class="st-stage" style="gap:56px">' + side(ribbon(YF, '鬱壘'), '鬱壘') + side(ribbon(SF, '神荼'), '神荼') +
        '<div style="font-size:13px;line-height:1.8;color:#6B5A48;max-width:8em;text-align:left">雙面同圖<br>上端留紅色和字，可以打結綁起來</div></div>';
    }
  };
  window.Stage = function (id) { return S[id] ? S[id]() : ''; };
})();
