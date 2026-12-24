/* 購物車：存在瀏覽器 localStorage，不需要後端 */
(function () {
  var KEY = 'cdjt_cart_v1';
  var P = window.SHOP_PRODUCTS || [], C = window.SHOP_CONFIG || {};
  function money(n) { return 'NT$ ' + Number(n).toLocaleString('zh-TW'); }
  function find(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(c) { localStorage.setItem(KEY, JSON.stringify(c)); badge(); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
  function lines() {
    var c = load(), out = [];
    Object.keys(c).forEach(function (id) { var p = find(id); if (p && c[id] > 0) out.push({ p: p, qty: c[id] }); });
    return out;
  }
  function totals(delivery) {   // delivery：'pickup' = 柑仔店自取，不收運費；其他 = 宅配
    var sub = 0, n = 0, shipN = 0; lines().forEach(function (l) { sub += l.p.price * l.qty; n += l.qty; if (!l.p.noShip) shipN += l.qty; });
    var ship = shipN === 0 || delivery === 'pickup' ? 0 : (C.freeShippingOver && sub >= C.freeShippingOver ? 0 : (C.shipping || 0));
    return { count: n, sub: sub, ship: ship, total: sub + ship };
  }
  function add(id, q) {
    var p = find(id); if (!p || p.stock === 0) return;
    var c = load(); c[id] = Math.min((c[id] || 0) + (q || 1), p.stock || 99); save(c); toast('已加入購物車：' + p.name);
  }
  function setQty(id, q) { var c = load(); var p = find(id); if (q <= 0) delete c[id]; else c[id] = Math.min(q, (p && p.stock) || 99); save(c); }
  function clear() { localStorage.removeItem(KEY); badge(); }
  function badge() {
    var t = totals();
    document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = t.count; el.style.display = t.count ? '' : 'none'; });
  }
  function toast(msg) {
    var el = document.getElementById('shop-toast');
    if (!el) { el = document.createElement('div'); el.id = 'shop-toast'; document.body.appendChild(el); }
    el.innerHTML = esc(msg) + ' <a href="cart.html">去結帳 →</a>'; el.className = 'show';
    clearTimeout(el._t); el._t = setTimeout(function () { el.className = ''; }, 2600);
  }
  window.Cart = { money: money, find: find, lines: lines, totals: totals, add: add, setQty: setQty, clear: clear, badge: badge, esc: esc, config: C, products: P };
  document.addEventListener('DOMContentLoaded', badge);
})();
