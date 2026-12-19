var PRODUCERS=[
["Tenuta Gatti", "Messina province", "provincia di Messina"],
["Alice Bonaccorsi", "Randazzo, Etna (Catania)", "Randazzo, Etna (Catania)"],
["Tenute Vecchio", "Linguaglossa, Etna (Catania)", "Linguaglossa, Etna (Catania)"],
["Tenuta La Favola", "Noto (Siracusa)", "Noto (Siracusa)"],
["Azienda Agricola Vito Gioia", "Trapani", "Trapani"],
["Azienda Agricola Ferreri e Bianco", "Santa Ninfa (Trapani)", "Santa Ninfa (Trapani)"],
["Vinanti", "Ragusa province", "provincia di Ragusa"],
["Marino Abate", "Marsala (Trapani)", "Marsala (Trapani)"]
];
var WINES=[
[0, "nocera-rosato-paula-igt", "Nocera Rosato Paula IGT", "rose", 16],
[0, "catarratto-lucido-igt", "Catarratto Lucido IGT", "white", 16],
[0, "mamertino-bianco-catalina-doc", "Mamertino Bianco Catalina DOC", "white", 20],
[0, "mamertino-rosso-cvrpane-doc", "Mamertino Rosso Cvrpane DOC", "red", 25],
[0, "franco-rosso-igt-2014", "Franco Rosso IGT 2014", "red", 30],
[0, "franco-rosso-igt-2011", "Franco Rosso IGT 2011", "red", 35],
[1, "nerello-mascalese-10decilitri-igt", "Nerello Mascalese 10Decilitri IGT", "red", 22],
[1, "rosato-rossorelativo-igt", "Rosato Rossorelativo IGT", "rose", 28],
[1, "etna-rosso-valcerasa-doc", "Etna Rosso Valcerasa DOC", "red", 30],
[1, "carricante", "Carricante", "white", 34],
[2, "carricante-sicilia-doc", "Carricante Sicilia DOC", "white", 21],
[2, "rosato-nerello-mascalese-sicilia-doc", "Rosato Nerello Mascalese Sicilia DOC", "rose", 21],
[2, "nerello-mascalese-sicilia-doc", "Nerello Mascalese Sicilia DOC", "red", 22],
[2, "rosso-riserva-sicilia-doc", "Rosso Riserva Sicilia DOC", "red", 29],
[2, "etna-bianco-doc", "Etna Bianco DOC", "white", 23],
[2, "etna-rosato-doc", "Etna Rosato DOC", "rose", 23],
[2, "etna-rosso-doc", "Etna Rosso DOC", "red", 29],
[3, "rosato-chi-dorme-non-piglia-pesci-igt", "Rosato “Chi dorme non piglia pesci” IGT", "rose", 16],
[3, "grillo-vigna-keta-igt", "Grillo Vigna Keta IGT", "white", 18],
[3, "frappato-fravolato", "Frappato Fravolato", "red", 18],
[3, "rosso-di-pietra-nero-davola-eloro-doc", "Rosso di Pietra, Nero d’Avola Eloro DOC", "red", 18],
[3, "la-favola-nero-davola-eloro-pachino-doc", "La Favola, Nero d’Avola Eloro Pachino DOC", "red", 22],
[3, "la-favolosa-rosso-eloro-doc", "La Favolosa, Rosso Eloro DOC", "red", 36],
[4, "grillo-doc", "Grillo DOC", "white", 20],
[4, "zibibbo-doc", "Zibibbo DOC", "white", 20],
[4, "catarratto-animato", "Catarratto Animato", "white", 24],
[4, "catarratto-macerato", "Catarratto Macerato", "orange", 24],
[4, "rosato-nocera", "Rosato Nocera", "rose", 24],
[5, "catarratto-doc", "Catarratto DOC", "white", 18],
[5, "grillo-doc", "Grillo DOC", "white", 18],
[5, "inzolia-doc", "Inzolia DOC", "white", 18],
[5, "zibibbo-doc", "Zibibbo DOC", "white", 18],
[5, "nero-davola-doc", "Nero d’Avola DOC", "red", 20],
[5, "frappato-doc", "Frappato DOC", "red", 20],
[5, "pignatello-doc", "Pignatello DOC", "red", 20],
[5, "cabernet-doc", "Cabernet DOC", "red", 20],
[5, "catarratto-riserva-brasi", "Catarratto Riserva Brasi", "white", 24],
[5, "al-merat-nero-davola-doc", "Al Merat Nero d’Avola DOC", "red", 30],
[5, "metodo-classico-2015", "Metodo Classico 2015", "sparkling", 39],
[6, "frappato-singolare", "Frappato Singolare", "red", 16],
[6, "nero-davola-suadente", "Nero d’Avola Suadente", "red", 16],
[6, "cerasuolo-di-vittoria", "Cerasuolo di Vittoria", "red", 19],
[6, "nero-davola-hamar-2016", "Nero d’Avola Hamar 2016", "red", 22],
[7, "nero-davola-alapa", "Nero d’Avola A’Lapa", "red", 15],
[7, "grillo-arilus", "Grillo Arilus", "white", 15],
[7, "inzolia-ricamo", "Inzolia Ricamo", "white", 17],
[7, "perricone-ricamo", "Perricone Ricamo", "red", 19],
[7, "etna-bianco-mac", "Etna Bianco MAC", "white", 34]
];

/* ---------------------------------------------------------------- shop */
(function () {
  'use strict';
  var LANG = document.documentElement.lang === 'it' ? 'it' : 'en';
  var WA = '393312530729', MIN = 50, KEY = 'dv-cart';
  var TYPES = ['red', 'white', 'rose', 'orange', 'sparkling'];
  var COLOR = { red: '#6E2A34', white: '#C8B45A', rose: '#D88A9A', orange: '#C9803A', sparkling: '#A9A86A' };

  var S = {
    en: {
      all: 'All', red: 'Red', white: 'White', rose: 'Rosé', orange: 'Orange', sparkling: 'Sparkling',
      orangeNote: 'Orange = skin-contact white wine',
      search: 'Search wines or producers', allProd: 'All producers',
      sortProd: 'Sort: by producer', sortLow: 'Sort: price, low to high', sortHigh: 'Sort: price, high to low', sortName: 'Sort: name A–Z',
      shown: function (n) { return n + (n === 1 ? ' wine' : ' wines'); },
      none: 'No wines match. Try another search or filter.',
      add: 'Add', remove: 'Remove', plus: 'One more', minus: 'One fewer',
      bottles: function (n) { return n + (n === 1 ? ' bottle' : ' bottles'); },
      viewOrder: 'View your order', yourOrder: 'Your order', empty: 'Your order is empty. Add a few bottles to begin.',
      subtotal: 'Total', close: 'Close',
      fulfil: 'How would you like it?', deliver: 'Delivery', pickup: 'Pick up at Divino',
      name: 'Your name', phone: 'Phone number', address: 'Delivery address (street, number, villa or hotel)', notes: 'Notes (optional)',
      toGo: function (m) { return 'Add ' + m + ' to reach the €50 minimum for delivery.'; },
      okMin: 'Free same-day delivery: you have reached the €50 minimum.',
      pickNote: 'Collect your bottles at Via Gibilmanna 16, Cefalù.',
      send: 'Send order on WhatsApp', sendHelp: 'This opens WhatsApp with your order ready to send. We reply with the total and your delivery time.',
      need: 'Please add your name, phone and address, or choose pick up.',
      clear: 'Empty order',
      hello: 'Hello Divino! I would like to order:', total: 'Total', mode: 'Order type', modePick: 'Pick up at the shop',
      lName: 'Name', lPhone: 'Phone', lAddr: 'Address', lNotes: 'Notes', priceLabel: 'Price per bottle'
    },
    it: {
      all: 'Tutti', red: 'Rosso', white: 'Bianco', rose: 'Rosato', orange: 'Orange', sparkling: 'Spumante',
      orangeNote: 'Orange = vino bianco macerato sulle bucce',
      search: 'Cerca vini o produttori', allProd: 'Tutti i produttori',
      sortProd: 'Ordina: per produttore', sortLow: 'Ordina: prezzo crescente', sortHigh: 'Ordina: prezzo decrescente', sortName: 'Ordina: nome A–Z',
      shown: function (n) { return n + (n === 1 ? ' vino' : ' vini'); },
      none: 'Nessun vino corrisponde. Prova un’altra ricerca o un altro filtro.',
      add: 'Aggiungi', remove: 'Rimuovi', plus: 'Una in più', minus: 'Una in meno',
      bottles: function (n) { return n + (n === 1 ? ' bottiglia' : ' bottiglie'); },
      viewOrder: 'Vedi il tuo ordine', yourOrder: 'Il tuo ordine', empty: 'Il tuo ordine è vuoto. Aggiungi qualche bottiglia per iniziare.',
      subtotal: 'Totale', close: 'Chiudi',
      fulfil: 'Come preferisci riceverlo?', deliver: 'Consegna', pickup: 'Ritiro da Divino',
      name: 'Il tuo nome', phone: 'Numero di telefono', address: 'Indirizzo di consegna (via, numero, villa o hotel)', notes: 'Note (facoltative)',
      toGo: function (m) { return 'Aggiungi ' + m + ' per raggiungere il minimo di 50 € per la consegna.'; },
      okMin: 'Consegna gratuita in giornata: hai raggiunto il minimo di 50 €.',
      pickNote: 'Ritira le bottiglie in Via Gibilmanna 16, Cefalù.',
      send: 'Invia l’ordine su WhatsApp', sendHelp: 'Si apre WhatsApp con il tuo ordine già pronto. Ti rispondiamo con il totale e l’orario di consegna.',
      need: 'Inserisci nome, telefono e indirizzo, oppure scegli il ritiro.',
      clear: 'Svuota l’ordine',
      hello: 'Ciao Divino! Vorrei ordinare:', total: 'Totale', mode: 'Tipo di ordine', modePick: 'Ritiro in negozio',
      lName: 'Nome', lPhone: 'Telefono', lAddr: 'Indirizzo', lNotes: 'Note', priceLabel: 'Prezzo a bottiglia'
    }
  }[LANG];

  function eur(n) { return LANG === 'it' ? (n % 1 ? n.toFixed(2).replace('.', ',') : n) + ' €' : '€' + (n % 1 ? n.toFixed(2) : n); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }

  var items = WINES.map(function (w) {
    return { id: w[0] + '-' + w[1], p: w[0], name: w[2], type: w[3], price: w[4], producer: PRODUCERS[w[0]][0], area: PRODUCERS[w[0]][LANG === 'it' ? 2 : 1] };
  });
  var byId = {}; items.forEach(function (i) { byId[i.id] = i; });

  var cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { cart = {}; }
  Object.keys(cart).forEach(function (k) { if (!byId[k] || !(cart[k] > 0)) delete cart[k]; });
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }

  var state = { type: 'all', prod: 'all', q: '', sort: 'prod', fulfil: 'deliver' };

  var list = $('#wlist'), count = $('#wcount'), chips = $('#wchips'), selProd = $('#wprod'), selSort = $('#wsort'), q = $('#wq');
  var bar = $('#cbar'), drawer = $('#cdrawer'), lines = $('#clines'), totalEl = $('#ctotal'), minEl = $('#cmin'), sendBtn = $('#csend'), warn = $('#cwarn');

  function bottle(type) {
    var c = COLOR[type];
    var foil = type === 'sparkling' ? '<rect x="9" y="1" width="6" height="9" fill="#C9B26A"/>' : '';
    return '<svg viewBox="0 0 24 64" aria-hidden="true" focusable="false"><path d="M9.6 2h4.8v14c0 3.4 5.1 6 5.1 12v31a3 3 0 0 1-3 3H7.5a3 3 0 0 1-3-3V28c0-6 5.1-8.6 5.1-12z" fill="' + c + '"/>' + foil + '<rect x="5.6" y="36" width="12.8" height="15" fill="#F5F3ED" opacity=".92"/><path d="M8 42h8M8 45h8" stroke="' + c + '" stroke-width=".8" opacity=".6"/></svg>';
  }

  function qty(id) { return cart[id] || 0; }
  function ctl(i) {
    var n = qty(i.id);
    if (!n) return '<button class="btn sm wadd" type="button" data-add="' + i.id + '">' + S.add + '</button>';
    return '<div class="wstep"><button type="button" data-minus="' + i.id + '" aria-label="' + S.minus + ': ' + esc(i.name) + '">−</button><span aria-live="polite">' + n + '</span><button type="button" data-plus="' + i.id + '" aria-label="' + S.plus + ': ' + esc(i.name) + '">+</button></div>';
  }
  function card(i) {
    return '<article class="wcard" id="w-' + i.id + '"><div class="wb t-' + i.type + '">' + bottle(i.type) + '</div><div class="wi"><span class="wt t-' + i.type + '">' + S[i.type] + '</span><h3>' + esc(i.name) + '</h3><p class="wp">' + esc(i.producer) + '</p></div><div class="wf"><span class="wpr" aria-label="' + S.priceLabel + '">' + eur(i.price) + '</span><div class="wq" data-q="' + i.id + '">' + ctl(i) + '</div></div></article>';
  }

  function filtered() {
    var term = state.q.trim().toLowerCase();
    var out = items.filter(function (i) {
      if (state.type !== 'all' && i.type !== state.type) return false;
      if (state.prod !== 'all' && String(i.p) !== state.prod) return false;
      if (term && (i.name + ' ' + i.producer + ' ' + i.area).toLowerCase().indexOf(term) < 0) return false;
      return true;
    });
    if (state.sort === 'low') out.sort(function (a, b) { return a.price - b.price || a.name.localeCompare(b.name); });
    else if (state.sort === 'high') out.sort(function (a, b) { return b.price - a.price || a.name.localeCompare(b.name); });
    else if (state.sort === 'name') out.sort(function (a, b) { return a.name.localeCompare(b.name, LANG); });
    return out;
  }

  function render() {
    var out = filtered(), html = '';
    count.textContent = S.shown(out.length);
    if (!out.length) { list.innerHTML = '<p class="wnone">' + S.none + '</p>'; return; }
    if (state.sort === 'prod') {
      var last = -1;
      out.forEach(function (i) {
        if (i.p !== last) {
          if (last !== -1) html += '</div></section>';
          html += '<section class="wprod" aria-labelledby="pp' + i.p + '"><header><h2 id="pp' + i.p + '">' + esc(i.producer) + '</h2><p>' + esc(i.area) + '</p></header><div class="wgrid">';
          last = i.p;
        }
        html += card(i);
      });
      html += '</div></section>';
    } else {
      html = '<div class="wgrid">' + out.map(card).join('') + '</div>';
    }
    list.innerHTML = html;
  }

  function buildChips() {
    var counts = { all: items.length };
    items.forEach(function (i) { counts[i.type] = (counts[i.type] || 0) + 1; });
    chips.innerHTML = ['all'].concat(TYPES).filter(function (t) { return counts[t]; }).map(function (t) {
      return '<button type="button" class="wchip' + (t === state.type ? ' on' : '') + '" data-type="' + t + '" aria-pressed="' + (t === state.type) + '">' + S[t] + ' <i>' + counts[t] + '</i></button>';
    }).join('');
  }
  function buildSelects() {
    selProd.innerHTML = '<option value="all">' + S.allProd + '</option>' + PRODUCERS.map(function (p, n) { return '<option value="' + n + '">' + esc(p[0]) + '</option>'; }).join('');
    selSort.innerHTML = [['prod', S.sortProd], ['low', S.sortLow], ['high', S.sortHigh], ['name', S.sortName]].map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('');
    q.placeholder = S.search; q.setAttribute('aria-label', S.search);
  }

  function totals() {
    var n = 0, sum = 0;
    Object.keys(cart).forEach(function (k) { n += cart[k]; sum += cart[k] * byId[k].price; });
    return { n: n, sum: sum };
  }

  function renderCart() {
    var t = totals();
    bar.hidden = t.n === 0;
    $('#cbar-n').textContent = S.bottles(t.n);
    $('#cbar-t').textContent = eur(t.sum);
    var keys = Object.keys(cart);
    lines.innerHTML = keys.length ? keys.map(function (k) {
      var i = byId[k], n = cart[k];
      return '<li><div><b>' + esc(i.name) + '</b><span>' + esc(i.producer) + ' · ' + eur(i.price) + '</span></div><div class="wq" data-q="' + k + '"><div class="wstep"><button type="button" data-minus="' + k + '" aria-label="' + S.minus + ': ' + esc(i.name) + '">−</button><span>' + n + '</span><button type="button" data-plus="' + k + '" aria-label="' + S.plus + ': ' + esc(i.name) + '">+</button></div></div><b class="lt">' + eur(n * i.price) + '</b></li>';
    }).join('') : '<li class="cempty">' + S.empty + '</li>';
    totalEl.textContent = eur(t.sum);
    var delivery = state.fulfil === 'deliver';
    $('#caddr-wrap').hidden = !delivery;
    if (!delivery) { minEl.textContent = S.pickNote; minEl.className = 'cmin ok'; }
    else if (t.sum >= MIN) { minEl.textContent = S.okMin; minEl.className = 'cmin ok'; }
    else { minEl.textContent = S.toGo(eur(MIN - t.sum)); minEl.className = 'cmin'; }
    var blocked = t.n === 0 || (delivery && t.sum < MIN);
    sendBtn.disabled = blocked;
    $('#cclear').hidden = t.n === 0;
  }

  function refreshQ(id) {
    document.querySelectorAll('[data-q="' + id + '"]').forEach(function (el) {
      if (el.closest('#clines')) return;
      el.innerHTML = ctl(byId[id]);
    });
  }
  function change(id, d) {
    var n = qty(id) + d;
    if (n <= 0) delete cart[id]; else cart[id] = Math.min(n, 99);
    save(); refreshQ(id); renderCart();
    var focus = document.querySelector('#w-' + id + ' [data-plus],#w-' + id + ' [data-add]');
    return focus;
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var id;
    if ((id = b.getAttribute('data-add'))) { change(id, 1); var p = document.querySelector('#w-' + id + ' [data-plus]'); p && p.focus(); }
    else if ((id = b.getAttribute('data-plus'))) {
      var inCart = !!b.closest('#clines'); change(id, 1);
      if (inCart) { var q1 = document.querySelector('#clines [data-q="' + id + '"] [data-plus]'); q1 && q1.focus(); } else { var q2 = document.querySelector('#w-' + id + ' [data-plus]'); q2 && q2.focus(); }
    }
    else if ((id = b.getAttribute('data-minus'))) {
      var inCart2 = !!b.closest('#clines'); change(id, -1);
      var sel = inCart2 ? '#clines [data-q="' + id + '"] [data-minus]' : '#w-' + id + ' [data-minus],#w-' + id + ' [data-add]';
      var f = document.querySelector(sel); f && f.focus();
    }
    else if (b.hasAttribute('data-type')) { state.type = b.getAttribute('data-type'); buildChips(); render(); }
    else if (b.id === 'cbar-open' || b.hasAttribute('data-open-cart')) openCart();
    else if (b.hasAttribute('data-close-cart')) closeCart();
    else if (b.id === 'cclear') { cart = {}; save(); render(); renderCart(); }
  });

  q.addEventListener('input', function () { state.q = q.value; render(); });
  selProd.addEventListener('change', function () { state.prod = selProd.value; render(); });
  selSort.addEventListener('change', function () { state.sort = selSort.value; render(); });
  document.querySelectorAll('input[name="fulfil"]').forEach(function (r) {
    r.addEventListener('change', function () { state.fulfil = r.value; renderCart(); });
  });

  var lastFocus = null;
  function openCart() { lastFocus = document.activeElement; drawer.setAttribute('aria-hidden', 'false'); drawer.classList.add('open'); document.documentElement.classList.add('cart-open'); renderCart(); var c = $('.cx', drawer); c && c.focus(); }
  function closeCart() { drawer.setAttribute('aria-hidden', 'true'); drawer.classList.remove('open'); document.documentElement.classList.remove('cart-open'); lastFocus && lastFocus.focus && lastFocus.focus(); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('open')) closeCart(); });

  sendBtn.addEventListener('click', function () {
    var t = totals(), delivery = state.fulfil === 'deliver';
    var name = $('#cname').value.trim(), phone = $('#cphone').value.trim(), addr = $('#caddr').value.trim(), notes = $('#cnotes').value.trim();
    if (!name || !phone || (delivery && !addr)) { warn.textContent = S.need; warn.hidden = false; (!name ? $('#cname') : !phone ? $('#cphone') : $('#caddr')).focus(); return; }
    warn.hidden = true;
    var msg = S.hello + '\n\n';
    Object.keys(cart).forEach(function (k) { var i = byId[k]; msg += cart[k] + ' × ' + i.name + ' (' + i.producer + ') – ' + eur(cart[k] * i.price) + '\n'; });
    msg += '\n' + S.total + ': ' + eur(t.sum) + '\n';
    msg += S.mode + ': ' + (delivery ? S.deliver : S.modePick) + '\n';
    msg += S.lName + ': ' + name + '\n' + S.lPhone + ': ' + phone + '\n';
    if (delivery) msg += S.lAddr + ': ' + addr + '\n';
    if (notes) msg += S.lNotes + ': ' + notes + '\n';
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });

  buildChips(); buildSelects(); render(); renderCart();
})();
