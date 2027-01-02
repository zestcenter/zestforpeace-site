/* Country-code picker for every phone field (default +91). Other code keeps reading input.value and gets "+91 9xxxxxxxxx". */
(function () {
  var C = [["IN","India","91"],["AE","UAE","971"],["SA","Saudi Arabia","966"],["QA","Qatar","974"],["KW","Kuwait","965"],["OM","Oman","968"],["BH","Bahrain","973"],["US","United States","1"],["CA","Canada","1"],["GB","United Kingdom","44"],["AU","Australia","61"],["NZ","New Zealand","64"],["SG","Singapore","65"],["MY","Malaysia","60"],["LK","Sri Lanka","94"],["NP","Nepal","977"],["BD","Bangladesh","880"],["PK","Pakistan","92"],["MV","Maldives","960"],["DE","Germany","49"],["FR","France","33"],["IT","Italy","39"],["ES","Spain","34"],["IE","Ireland","353"],["NL","Netherlands","31"],["CH","Switzerland","41"],["SE","Sweden","46"],["NO","Norway","47"],["RU","Russia","7"],["TR","Turkey","90"],["EG","Egypt","20"],["ZA","South Africa","27"],["NG","Nigeria","234"],["KE","Kenya","254"],["JO","Jordan","962"],["LB","Lebanon","961"],["IL","Israel","972"],["ID","Indonesia","62"],["TH","Thailand","66"],["PH","Philippines","63"],["JP","Japan","81"],["KR","South Korea","82"],["CN","China","86"],["HK","Hong Kong","852"],["BR","Brazil","55"],["MX","Mexico","52"]];
  function fl(c) { return String.fromCodePoint(c.charCodeAt(0) + 127397, c.charCodeAt(1) + 127397); }
  var proto = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
  var list = [];
  function css() {
    if (document.getElementById("zphcss")) return;
    var s = document.createElement("style"); s.id = "zphcss";
    s.textContent = ".zph{display:flex;align-items:stretch;gap:6px;width:100%}.zph>input{flex:1 1 auto!important;min-width:0!important;width:auto!important}.zph>select.zcc{flex:0 0 auto;width:92px;max-width:92px;box-sizing:border-box;border:1px solid #bcd8e8;border-radius:.8rem;background:#fff;color:#0b2540;font:600 .95rem/1.2 system-ui,sans-serif;padding:0 4px 0 8px;margin:0;outline:none;text-overflow:ellipsis}.zph>select.zcc:focus{outline:2px solid #1380b8;outline-offset:1px}.zg-fl.zph2>i{display:none}.zg-fl.zph2>select.zcc{position:absolute;left:.7rem;top:50%;transform:translateY(-50%);width:4.7rem;max-width:4.7rem;height:2.4rem;min-height:0;border:0;border-right:1.5px solid #cfe2ee;border-radius:0;background:transparent;padding:0 .3rem 0 .2rem;font:700 .92rem/1 Inter,system-ui,sans-serif;color:#0b5d8f;z-index:2;-webkit-appearance:none;appearance:none;box-shadow:none;display:block}.zg-fl.zph2>input{padding-left:5.8rem!important}.zg-fl.zph2 .zg-lb{left:5.8rem!important;max-width:calc(100% - 7rem)!important}";
    document.head.appendChild(s);
  }
  function enhance(inp) {
    if (inp.__zph || inp.dataset.nophone != null) return; inp.__zph = 1;
    var w = document.createElement("div"); w.className = "zph";
    var sel = document.createElement("select"); sel.className = "zcc"; sel.setAttribute("aria-label", "Country code");
    C.forEach(function (c, i) { var o = document.createElement("option"); o.value = c[2]; o.dataset.i = i; sel.appendChild(o); });
    function labels(full) { [].forEach.call(sel.options, function (o) { var c = C[o.dataset.i]; o.textContent = full ? fl(c[0]) + " " + c[1] + " +" + c[2] : fl(c[0]) + " +" + c[2]; }); }
    labels(false); sel.selectedIndex = 0;
    sel.addEventListener("focus", function () { labels(true); }); sel.addEventListener("blur", function () { labels(false); }); sel.addEventListener("change", function () { labels(false); });
    var gl = inp.parentNode.classList && inp.parentNode.classList.contains("zg-fl") ? inp.parentNode : null;
    if (gl) { gl.classList.add("zph2"); gl.insertBefore(sel, inp); }
    else { inp.parentNode.insertBefore(w, inp); w.appendChild(sel); w.appendChild(inp); }
    if (!inp.placeholder) inp.placeholder = "Mobile number";
    function full() {
      var v = proto.get.call(inp).trim(); if (!v) return "";
      if (v.charAt(0) === "+") return v;
      if (v.slice(0, 2) === "00") return "+" + v.slice(2);
      return "+" + sel.value + " " + v.replace(/^0+/, "");
    }
    Object.defineProperty(inp, "value", { configurable: true, get: function () { return full(); }, set: function (x) { proto.set.call(inp, x); } });
    inp.addEventListener("input", function () { var v = proto.get.call(inp).trim(); if (v.charAt(0) === "+") { var d = v.slice(1).replace(/\D/g, ""), best = -1, bl = 0; C.forEach(function (c, i) { if (d.indexOf(c[2]) === 0 && c[2].length > bl) { bl = c[2].length; best = i; } }); if (best >= 0) sel.selectedIndex = best; } });
    list.push({ inp: inp, full: full });
  }
  function scan(root) { [].forEach.call((root || document).querySelectorAll("input[type=tel]"), function (i) { css(); enhance(i); }); }
  /* native form posts (Google Form) read the real value, so give them the full number for the moment of submit */
  document.addEventListener("submit", function (e) {
    list.forEach(function (o) { if (o.inp.form === e.target) { var loc = proto.get.call(o.inp), f = o.full(); proto.set.call(o.inp, f); setTimeout(function () { proto.set.call(o.inp, loc); }, 0); } });
  }, true);
  function go() { scan(); new MutationObserver(function (m) { m.forEach(function (r) { [].forEach.call(r.addedNodes, function (n) { if (n.nodeType === 1) { if (n.matches && n.matches("input[type=tel]")) { css(); enhance(n); } else if (n.querySelector) scan(n); } }); }); }).observe(document.documentElement, { childList: true, subtree: true }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
