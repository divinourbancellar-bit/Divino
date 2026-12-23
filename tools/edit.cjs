/* Builds the product grid on the Divino Edit pages. Run: node tools/edit.cjs
   A wine photo named photos/wine-<producer number>-<id>.webp is used automatically. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');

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

const OILS = [
  ['glass', '100 ml', 5, 'olivum-mariae-glass-100'], ['glass', '250 ml', 10, 'olivum-mariae-glass-250'], ['glass', '500 ml', 15, 'olivum-mariae-glass-500'],
  ['tin', '1 L', 15, 'olivum-mariae-tin-1l'], ['tin', '500 ml', 10, 'olivum-mariae-tin-500'], ['tin', '250 ml', 7, 'olivum-mariae-tin-250']
];
const L = {
  en: { glass: 'Extra virgin olive oil · glass bottle', tin: 'Extra virgin olive oil · tin', red: 'Red wine', white: 'White wine', rose: 'Rosé wine', orange: 'Orange wine', sparkling: 'Sparkling wine',
    order: 'Order on WhatsApp', soon: 'Photo coming soon', oilH: 'Olive oil', wineH: 'Wines', price: (n) => '€' + n,
    msg: (what, p) => `Hello Divino! I would like to order: ${what} (${p}).` },
  it: { glass: 'Olio extravergine di oliva · bottiglia di vetro', tin: 'Olio extravergine di oliva · latta', red: 'Vino rosso', white: 'Vino bianco', rose: 'Vino rosato', orange: 'Orange wine', sparkling: 'Spumante',
    order: 'Ordina su WhatsApp', soon: 'Foto in arrivo', oilH: 'Olio d’oliva', wineH: 'Vini', price: (n) => n + ' €',
    msg: (what, p) => `Ciao Divino! Vorrei ordinare: ${what} (${p}).` }
};
const BOTTLE = { red: '#6E2A34', white: '#C8B45A', rose: '#D88A9A', orange: '#C9803A', sparkling: '#A9A86A' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function card(t, photo, name, type, price, what) {
  const pic = photo
    ? `<img src="${photo}" alt="${esc(what)}" width="800" height="1000" loading="lazy" decoding="async">`
    : `<svg viewBox="0 0 24 64" aria-hidden="true" focusable="false"><path d="M9.6 2h4.8v14c0 3.4 5.1 6 5.1 12v31a3 3 0 0 1-3 3H7.5a3 3 0 0 1-3-3V28c0-6 5.1-8.6 5.1-12z" fill="${BOTTLE[type.key]}"/><rect x="5.6" y="36" width="12.8" height="15" fill="#F5F3ED" opacity=".92"/></svg><span>${t.soon}</span>`;
  const href = 'https://wa.me/393312530729?text=' + encodeURIComponent(t.msg(what, t.price(price)));
  return `<article class="ecard"><div class="eph${photo ? '' : ' none'}">${pic}</div><div class="eb"><h4>${esc(name)}</h4><p class="ety">${type.label}</p><p class="epr">${t.price(price)}</p><a class="btn sm" href="${esc(href)}" target="_blank" rel="noopener">${t.order}</a></div></article>`;
}

for (const [lang, file] of [['en', 'divino-edit-k4t8r2.html'], ['it', 'divino-edit-k4t8r2-it.html']]) {
  const t = L[lang];
  const oils = OILS.map(([kind, size, price, img]) => card(t, `photos/${img}.webp`, `Olivum Mariae ${size}`, { label: t[kind] }, price, `Olivum Mariae ${size}, ${t[kind]}`)).join('\n');
  const wines = PRODUCERS.map((p, n) => {
    const cards = WINES.filter((w) => w[0] === n).map(([, id, name, type, price]) => {
      const rel = `photos/wine-${n}-${id}.webp`;
      return card(t, fs.existsSync(path.join(ROOT, rel)) ? rel : null, name, { key: type, label: t[type] }, price, `${name}, ${p[0]}`);
    }).join('\n');
    return `<section class="eprod" aria-labelledby="pp${n}"><header><h3 id="pp${n}">${esc(p[0])}</h3><p>${esc(p[lang === 'it' ? 2 : 1])}</p></header><div class="egrid">\n${cards}\n</div></section>`;
  }).join('\n');
  const html = `\n<section class="white esec" id="olio"><div class="wrap"><h2>${t.oilH}</h2><p class="esub" translate="no">Olivum Mariae</p><div class="egrid">\n${oils}\n</div></div></section>\n<section class="esec" id="vini"><div class="wrap"><h2>${t.wineH}</h2>\n${wines}\n</div></section>\n`;
  const full = path.join(ROOT, file);
  fs.writeFileSync(full, fs.readFileSync(full, 'utf8').replace(/<!-- edit:products -->[\s\S]*?<!-- \/edit:products -->/, () => `<!-- edit:products -->${html}<!-- /edit:products -->`));
}
console.log(`${OILS.length} oils, ${WINES.length} wines`);
