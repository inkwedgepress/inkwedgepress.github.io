var IW={"stores":{"com":"Amazon.com","ca":"Amazon.ca","co.uk":"Amazon.co.uk","ie":"Amazon.ie","com.be":"Amazon.com.be","fr":"Amazon.fr","de":"Amazon.de","nl":"Amazon.nl","es":"Amazon.es","it":"Amazon.it","pl":"Amazon.pl","se":"Amazon.se","co.jp":"Amazon.co.jp","com.au":"Amazon.com.au","in":"Amazon.in","com.br":"Amazon.com.br","com.mx":"Amazon.com.mx"},"countries":{"US":["com","com"],"CA":["ca","ca"],"GB":["co.uk","co.uk"],"IE":["ie","*co.uk"],"BE":["com.be","*fr"],"FR":["fr","fr"],"DE":["de","de"],"NL":["nl","nl"],"LU":["*fr","*fr"],"ES":["es","es"],"IT":["it","it"],"PL":["pl","*de"],"SE":["se","*de"],"AT":["*de","*de"],"CH":["*de","*de"],"JP":["co.jp","co.jp"],"AU":["com.au","com.au"],"IN":["*com","in"],"BR":["*com","com.br"],"MX":["*com","com.mx"],"AE":["*com","*com"],"SA":["*com","*com"],"EG":["*com","*com"],"MA":["*com","*com"],"DZ":["*com","*com"],"TN":["*com","*com"],"IQ":["*com","*com"],"JO":["*com","*com"],"KW":["*com","*com"],"QA":["*com","*com"],"BH":["*com","*com"],"OM":["*com","*com"],"LB":["*com","*com"],"ZZ":["*com","*com"]},"prices":{"B0HWBYTSJ9":{"com":[11.99,"USD"],"ca":[17.14,"CAD"],"co.uk":[9.19,"GBP"],"com.be":[11.67,"EUR"],"de":[11.78,"EUR"],"fr":[11.62,"EUR"],"nl":[12.0,"EUR"],"ie":[11.01,"EUR"],"es":[11.45,"EUR"],"it":[11.45,"EUR"],"co.jp":[2124,"JPY"],"com.au":[19.99,"AUD"],"pl":[51.38,"PLN"],"se":[131.24,"SEK"]},"B0HVW4HQQN":{"com":[12.99,"USD"],"ca":[18.56,"CAD"],"co.uk":[9.95,"GBP"],"com.be":[12.65,"EUR"],"de":[12.77,"EUR"],"fr":[12.59,"EUR"],"nl":[13.0,"EUR"],"ie":[11.93,"EUR"],"es":[12.41,"EUR"],"it":[12.41,"EUR"],"co.jp":[2302,"JPY"],"com.au":[21.66,"AUD"],"pl":[55.66,"PLN"],"se":[142.18,"SEK"]},"B0HWYHVT76":{"com":[9.99,"USD"],"ca":[14.41,"CAD"],"co.uk":[7.82,"GBP"],"com.be":[9.93,"EUR"],"de":[10.03,"EUR"],"fr":[9.89,"EUR"],"nl":[10.21,"EUR"],"ie":[9.37,"EUR"],"es":[9.74,"EUR"],"it":[9.74,"EUR"],"co.jp":[1778,"JPY"],"com.au":[17.01,"AUD"],"pl":[43.56,"PLN"],"se":[111.64,"SEK"]},"B0HWY7HPF8":{"com":[9.99,"USD"],"ca":[14.41,"CAD"],"co.uk":[7.82,"GBP"],"com.be":[9.93,"EUR"],"de":[10.03,"EUR"],"fr":[9.89,"EUR"],"nl":[10.21,"EUR"],"ie":[9.37,"EUR"],"es":[9.74,"EUR"],"it":[9.74,"EUR"],"co.jp":[1778,"JPY"],"com.au":[17.01,"AUD"],"pl":[43.56,"PLN"],"se":[111.64,"SEK"]},"B0HXS1GKBV":{"com":[9.99,"USD"],"ca":[14.33,"CAD"],"co.uk":[7.99,"GBP"],"com.be":[10.59,"EUR"],"de":[10.69,"EUR"],"fr":[10.54,"EUR"],"nl":[10.89,"EUR"],"ie":[9.99,"EUR"],"es":[10.39,"EUR"],"it":[10.39,"EUR"],"co.jp":[1780,"JPY"],"com.au":[16.86,"AUD"],"pl":[43.35,"PLN"],"se":[116.6,"SEK"]},"B0HXSVLT82":{"com":[9.99,"USD"],"ca":[14.33,"CAD"],"co.uk":[7.99,"GBP"],"com.be":[10.59,"EUR"],"de":[10.69,"EUR"],"fr":[10.54,"EUR"],"nl":[10.89,"EUR"],"ie":[9.99,"EUR"],"es":[10.39,"EUR"],"it":[10.39,"EUR"],"co.jp":[1780,"JPY"],"com.au":[16.86,"AUD"],"pl":[43.35,"PLN"],"se":[116.6,"SEK"]},"B0HWYG26ZC":{"com":[2.99,"USD"],"in":[278,"INR"],"co.uk":[2.34,"GBP"],"de":[2.79,"EUR"],"fr":[2.79,"EUR"],"es":[2.79,"EUR"],"it":[2.79,"EUR"],"nl":[2.79,"EUR"],"co.jp":[484,"JPY"],"com.br":[16.9,"BRL"],"ca":[4.29,"CAD"],"com.mx":[59.41,"MXN"],"com.au":[4.59,"AUD"]},"B0HY444T9V":{"com":[10.99,"USD"],"ca":[15.77,"CAD"],"co.jp":[1957,"JPY"],"co.uk":[8.6,"GBP"],"com.au":[18.57,"AUD"],"com.be":[10.89,"EUR"],"de":[10.99,"EUR"],"es":[10.68,"EUR"],"fr":[10.83,"EUR"],"ie":[10.27,"EUR"],"it":[10.68,"EUR"],"nl":[11.19,"EUR"],"pl":[47.7,"PLN"],"se":[122.31,"SEK"]},"B0HYGZ6NBP":{"com":[9.99,"USD"],"ca":[14.33,"CAD"],"co.jp":[1779,"JPY"],"co.uk":[7.81,"GBP"],"com.au":[16.89,"AUD"],"com.be":[9.9,"EUR"],"de":[9.99,"EUR"],"es":[9.71,"EUR"],"fr":[9.85,"EUR"],"ie":[9.34,"EUR"],"it":[9.71,"EUR"],"nl":[10.18,"EUR"],"pl":[43.37,"PLN"],"se":[111.18,"SEK"]}}};
/* Country -> Amazon store. IW (stores, countries, prices) is prepended by build.py from site_src/marketplaces.json.
   Without JavaScript the page keeps its amazon.com links and prices. The choice is kept in localStorage only. */
(function () {
  var tEl = document.getElementById("iw-t");
  if (!tEl || typeof IW === "undefined") return;
  var T = JSON.parse(tEl.textContent), lang = document.documentElement.lang || "en";
  var C = IW.countries, S = IW.stores, P = IW.prices, KEY = "iw-country";
  var TZ = {"Europe/Brussels": "BE", "Europe/Paris": "FR", "Europe/Berlin": "DE", "Europe/Busingen": "DE", "Europe/Amsterdam": "NL",
    "Europe/Luxembourg": "LU", "Europe/London": "GB", "Europe/Belfast": "GB", "Europe/Dublin": "IE", "Europe/Madrid": "ES",
    "Atlantic/Canary": "ES", "Europe/Rome": "IT", "Europe/Warsaw": "PL", "Europe/Stockholm": "SE", "Europe/Vienna": "AT",
    "Europe/Zurich": "CH", "Asia/Tokyo": "JP", "Asia/Dubai": "AE", "Asia/Riyadh": "SA", "Africa/Cairo": "EG",
    "Africa/Casablanca": "MA", "Africa/Algiers": "DZ", "Africa/Tunis": "TN", "Asia/Baghdad": "IQ", "Asia/Amman": "JO",
    "Asia/Kuwait": "KW", "Asia/Qatar": "QA", "Asia/Bahrain": "BH", "Asia/Muscat": "OM", "Asia/Beirut": "LB",
    "Asia/Kolkata": "IN", "Asia/Calcutta": "IN", "America/Sao_Paulo": "BR", "America/Mexico_City": "MX"};

  function guess() {
    try { var s = localStorage.getItem(KEY); if (s && C[s]) return s; } catch (e) {}
    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    if (TZ[tz]) return TZ[tz];
    if (/^Australia\//.test(tz)) return "AU";
    if (/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Montreal|Regina|St_Johns|Moncton|Whitehorse)$/.test(tz)) return "CA";
    var ls = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < ls.length; i++) {
      var m = /-([A-Za-z]{2})$/.exec(ls[i] || "");
      if (m && C[m[1].toUpperCase()]) return m[1].toUpperCase();
    }
    return "US";
  }
  var names;
  try { names = new Intl.DisplayNames([lang], {type: "region"}); } catch (e) { names = null; }
  function cname(cc) { if (cc === "ZZ") return T.other; try { return names ? names.of(cc) : cc; } catch (e) { return cc; } }
  function money(a, cur) {
    try { return new Intl.NumberFormat(lang === "ar" ? "ar-u-nu-latn" : lang, {style: "currency", currency: cur}).format(a); }
    catch (e) { return cur + " " + a; }
  }
  function fill(el, tpl, map) {           // tpl with {x} slots; map values are strings or nodes
    el.textContent = "";
    tpl.split(/(\{[a-z]\})/).forEach(function (part) {
      var k = /^\{([a-z])\}$/.exec(part);
      if (k && map[k[1]] !== undefined) { var v = map[k[1]]; el.appendChild(typeof v === "string" ? document.createTextNode(v) : v); }
      else if (part) el.appendChild(document.createTextNode(part));
    });
  }

  function apply(cc) {
    var pair = C[cc] || C.ZZ;
    document.querySelectorAll("[data-asin]").forEach(function (el) {
      var asin = el.getAttribute("data-asin"), fmt = el.getAttribute("data-fmt");
      var st = pair[fmt === "ebook" ? 1 : 0], far = st.charAt(0) === "*";
      st = st.replace("*", "");
      var pr = P[asin] && P[asin][st], store = S[st];
      var role = el.getAttribute("data-role");
      if (role === "buy") {
        el.href = "https://www.amazon." + st + "/dp/" + asin;
        el.setAttribute("aria-label", el.getAttribute("data-label") + " (" + T.opens.replace("{s}", store) + ")");
      } else if (role === "price") {
        if (pr) {
          var b = document.createElement("b"); b.dir = "ltr"; b.textContent = money(pr[0], pr[1]);
          var f = el.getAttribute("data-f");
          fill(el, f ? T.line_fmt : T.line, {f: f || "", s: store, p: b});
        } else {
          fill(el, T.no_price, {s: store});
        }
      } else if (role === "note") {
        if (far) { fill(el, T["far_" + fmt], {c: cname(cc), s: store}); el.hidden = false; }
        else { el.hidden = true; el.textContent = ""; }
      }
    });
    document.querySelectorAll("select.iw-country").forEach(function (s) { s.value = cc; });
  }

  var codes = Object.keys(C).filter(function (k) { return k !== "_help" && k !== "ZZ"; });
  codes.sort(function (a, b) { return cname(a).localeCompare(cname(b), lang); });
  codes.push("ZZ");
  var cur = guess();
  document.querySelectorAll(".pick").forEach(function (box) {
    var sel = box.querySelector("select");
    codes.forEach(function (cc) { var o = document.createElement("option"); o.value = cc; o.textContent = cname(cc); sel.appendChild(o); });
    sel.addEventListener("change", function () {
      try { localStorage.setItem(KEY, sel.value); } catch (e) {}
      apply(sel.value);
    });
    box.hidden = false;
  });
  apply(cur);
})();
