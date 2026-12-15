// Nombres de la orgánica en cada idioma (?lang=). El motor (org-quimica.js) nombra y lee en español;
// aquí se pasa el nombre español al idioma activo (LX) y el nombre que escribe el alumno, al español (ES).
// Va antes de org-quimica.js, que usa ORG_LENGUA.sust() para el orden alfabético de los prefijos.
(function (G) {
  'use strict';
  var lang = G.LANG_FORZADO || (G.i18n && G.i18n.lang) || 'es';
  if (lang === 'va') lang = 'ca';
  function sinTildes(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  var RAICES = ['met', 'et', 'prop', 'but', 'pent', 'hex', 'hept', 'oct', 'non', 'dec'];
  var SUSTS = ['metoxi', 'etoxi', 'propoxi', 'butoxi', 'metil', 'etil', 'propil', 'butil', 'pentil', 'hexil', 'fluoro', 'cloro', 'bromo', 'yodo', 'hidroxi', 'oxo', 'amino', 'ciano'];
  var SUFS = { oico: 1, oato: 1, amida: 1, nitrilo: 1, al: 1, ona: 1, ol: 1, amina: 1 };

  // Tablas de cada idioma (lo que no aparece es igual que en español)
  var L = {
    en: {
      raiz: { met: 'meth', et: 'eth' },
      sust: { metoxi: 'methoxy', etoxi: 'ethoxy', propoxi: 'propoxy', butoxi: 'butoxy', metil: 'methyl', etil: 'ethyl', propil: 'propyl', butil: 'butyl', pentil: 'pentyl', hexil: 'hexyl', cloro: 'chloro', yodo: 'iodo', hidroxi: 'hydroxy', ciano: 'cyano' },
      medio: { en: 'en', in: 'yn' }, fin: { an: 'ane', en: 'ene', in: 'yne' }, con: 'e',
      suf: { oico: 'oic', oato: 'oate', amida: 'amide', nitrilo: 'nitrile', ona: 'one', amina: 'amine' },
      ciclo: 'cyclo',
      anillo: { benceno: 'benzene', fenol: 'phenol', anilina: 'aniline', 'benzaldehído': 'benzaldehyde', benzoico: 'benzoic', tolueno: 'toluene' },
      acido: function (b) { return b + ' acid'; },
      ester: function (b, alq) { return alq + ' ' + b; },
      alq: ['', 'methyl', 'ethyl', 'propyl', 'butyl', 'pentyl', 'hexyl']
    },
    ca: {
      sust: { yodo: 'iodo' },
      medio: { en: 'en', in: 'in' }, fin: { an: 'à', en: 'è', in: 'í' }, con: '', conNitrilo: 'o',
      suf: { oico: 'oic', oato: 'oat', nitrilo: 'nitril' },
      ciclo: 'ciclo',
      anillo: { benceno: 'benzè', fenol: 'fenol', anilina: 'anilina', 'benzaldehído': 'benzaldehid', benzoico: 'benzoic', tolueno: 'toluè' },
      acido: function (b) { return 'àcid ' + b; },
      ester: function (b, alq) { return b + (/^[aeiouh]/.test(alq) ? " d'" : ' de ') + alq; },
      alq: ['', 'metil', 'etil', 'propil', 'butil', 'pentil', 'hexil']
    },
    gl: {
      sust: { yodo: 'iodo' },
      anillo: { 'benzaldehído': 'benzaldehido' },
      alq: ['', 'metilo', 'etilo', 'propilo', 'butilo', 'pentilo', 'hexilo']
    },
    pt: {
      sust: { yodo: 'iodo' },
      suf: { nitrilo: 'nitrila' },
      anillo: { benceno: 'benzeno', 'benzaldehído': 'benzaldeído' },
      ester: function (b, alq) { return b + ' de ' + alq; },
      alq: ['', 'metila', 'etila', 'propila', 'butila', 'pentila', 'hexila']
    },
    eu: {
      raiz: { oct: 'okt', dec: 'dek' },
      sust: { cloro: 'kloro', yodo: 'iodo', ciano: 'ziano' },
      suf: { oico: 'oiko' },
      ciclo: 'ziklo',
      anillo: { benceno: 'bentzeno', 'benzaldehído': 'bentzaldehido', benzoico: 'bentzoiko' },
      acido: function (b) { return 'azido ' + b; },
      ester: function (b, alq) { return alq + ' ' + b; },
      alq: ['', 'metil', 'etil', 'propil', 'butil', 'pentil', 'hexil']
    }
  };
  var D = L[lang] || {};
  function de(tabla, k) { return D[tabla] && D[tabla][k] != null ? D[tabla][k] : k; }
  var FIN_ES = { an: 'ano', en: 'eno', in: 'ino' };

  // ---------- Español → idioma ----------
  var RE_PREF = new RegExp('^((?:\\d+(?:,\\d+)*|N(?:,N)?)-)?(di|tri|tetra)?(' + SUSTS.join('|') + ')(-?)');
  var RE_CAD = new RegExp('^((?:\\d+(?:,\\d+)*-)?)(' + RAICES.join('|') + ')(a?)(an|(?:(?:-\\d+(?:,\\d+)*-)?(?:di|tri)?(?:en|in))+)(.*)$');
  function cadena(p) {
    var m = RE_CAD.exec(p); if (!m) return null;
    var lead = m[1], raiz = de('raiz', m[2]), a = m[3], ins = m[4], resto = m[5];
    var piezas = [];
    if (ins !== 'an') { var re = /(-\d+(?:,\d+)*-)?(di|tri)?(en|in)/g, x; while ((x = re.exec(ins))) piezas.push({ loc: x[1] || '', mult: x[2] || '', t: x[3] }); }
    var fin = D.fin || FIN_ES, medio = D.medio || { en: 'en', in: 'in' };
    if (resto === 'o') {
      if (!piezas.length) return lead + raiz + fin.an;
      return lead + raiz + a + piezas.map(function (q, i) { return q.loc + q.mult + (i === piezas.length - 1 ? fin[q.t] : medio[q.t]); }).join('');
    }
    var ms = /^(o?)(-\d+(?:,\d+)*-)?(di|tri)?(oico|oato|amida|nitrilo|al|ona|ol|amina)$/.exec(resto);
    if (!ms) return null;
    var cuerpo = piezas.length ? a + piezas.map(function (q) { return q.loc + q.mult + medio[q.t]; }).join('') : 'an';
    var con = ms[1] ? (ms[4] === 'nitrilo' && D.conNitrilo != null ? D.conNitrilo : D.con != null ? D.con : 'o') : '';
    return lead + raiz + cuerpo + con + (ms[2] || '') + (ms[3] || '') + de('suf', ms[4]);
  }
  function padre(p) {
    var mc = /^ciclo(.*)$/.exec(p);
    if (mc) { var c = cadena(mc[1]); return c == null ? null : (D.ciclo || 'ciclo') + c; }
    if (/^(benceno|fenol|anilina|benzaldehído|benzoico|tolueno)$/.test(p)) return de('anillo', p);
    return cadena(p);
  }
  function cuerpo(s) {
    var out = '', i = 0, m;
    while ((m = RE_PREF.exec(s.slice(i)))) { out += (m[1] || '') + (m[2] || '') + de('sust', m[3]) + m[4]; i += m[0].length; }
    var p = padre(s.slice(i));
    return p == null ? null : out + p;
  }
  function LX(es) {
    if (lang === 'es' || !es) return es;
    var s = String(es), m, r = null;
    if ((m = /^ácido (.+)$/.exec(s))) { var b = cuerpo(m[1]); r = b == null ? null : (D.acido || function (x) { return 'ácido ' + x; })(b); }
    else if ((m = /^(.+) de (met|et|prop|but|pent|hex)ilo$/.exec(s))) {
      var b2 = cuerpo(m[1]), k = RAICES.indexOf(m[2]) + 1;
      r = b2 == null ? null : (D.ester || function (x, a) { return x + ' de ' + a; })(b2, D.alq[k]);
    } else if ((m = /^([omp])-(.+)$/.exec(s))) { var b3 = cuerpo(m[2]); r = b3 == null ? null : m[1] + '-' + b3; }
    else r = cuerpo(s);
    if (r == null) return es;
    if (lang === 'pt') r = r.replace(/([a-z])(?=h)/g, '$1-');
    if (lang === 'eu' && !/a$/.test(r)) r += 'a';
    return r;
  }

  // ---------- Idioma → español (para leer lo que escribe el alumno) ----------
  // Nombres tradicionales: se pasan a la clave del diccionario español del motor
  var TRAD = {
    en: { acetone: 'acetona', 'acetic acid': 'acido acetico', 'formic acid': 'acido formico', formaldehyde: 'formaldehido', acetaldehyde: 'acetaldehido', acetylene: 'acetileno', toluene: 'tolueno', acetonitrile: 'acetonitrilo', acetamide: 'acetamida', formamide: 'formamida', glycerol: 'glicerol', benzenamine: 'bencenamina', ethylene: 'etileno', propylene: 'propileno', chloroform: 'cloroformo', glycerine: 'glicerina', glycerin: 'glicerina', 'ethylene glycol': 'etilenglicol', 'ethyl alcohol': 'alcohol etilico', 'methyl alcohol': 'alcohol metilico', 'propionic acid': 'acido propionico', 'butyric acid': 'acido butirico', 'oxalic acid': 'acido oxalico', 'lactic acid': 'acido lactico', isobutane: 'isobutano', neopentane: 'neopentano', isopentane: 'isopentano', benzenol: 'bencenol', phenylamine: 'fenilamina', 'o-xylene': 'o-xileno', 'm-xylene': 'm-xileno', 'p-xylene': 'p-xileno', 'benzenecarboxylic acid': 'acido bencenocarboxilico', benzenecarbaldehyde: 'bencenocarbaldehido' },
    ca: { acetona: 'acetona', 'acid acetic': 'acido acetico', 'acid formic': 'acido formico', formaldehid: 'formaldehido', acetaldehid: 'acetaldehido', acetile: 'acetileno', tolue: 'tolueno', acetonitril: 'acetonitrilo', acetamida: 'acetamida', formamida: 'formamida', glicerol: 'glicerol', benzenamina: 'bencenamina', etile: 'etileno', propile: 'propileno', cloroform: 'cloroformo', glicerina: 'glicerina', etilenglicol: 'etilenglicol', 'alcohol etilic': 'alcohol etilico', 'alcohol metilic': 'alcohol metilico', 'acid propionic': 'acido propionico', 'acid butiric': 'acido butirico', 'acid oxalic': 'acido oxalico', 'acid lactic': 'acido lactico', isobuta: 'isobutano', neopenta: 'neopentano', isopenta: 'isopentano', benzenol: 'bencenol', fenilamina: 'fenilamina', 'o-xile': 'o-xileno', 'm-xile': 'm-xileno', 'p-xile': 'p-xileno' },
    gl: { glicerina: 'glicerina' },
    pt: { 'acido acetico': 'acido acetico', 'acido formico': 'acido formico', formaldeido: 'formaldehido', acetaldeido: 'acetaldehido', tolueno: 'tolueno', acetonitrila: 'acetonitrilo', benzenamina: 'bencenamina', 'alcool etilico': 'alcohol etilico', 'alcool metilico': 'alcohol metilico', benzenol: 'bencenol', 'o-xileno': 'o-xileno', 'm-xileno': 'm-xileno', 'p-xileno': 'p-xileno', etilenoglicol: 'etilenglicol' },
    eu: { azetona: 'acetona', 'azido azetiko': 'acido acetico', 'azido formiko': 'acido formico', formaldehido: 'formaldehido', azetaldehido: 'acetaldehido', azetileno: 'acetileno', tolueno: 'tolueno', azetonitrilo: 'acetonitrilo', azetamida: 'acetamida', formamida: 'formamida', glizerol: 'glicerol', glizerina: 'glicerina', etilenglikol: 'etilenglicol', fenol: 'fenol', anilina: 'anilina' }
  };
  function ES(txt) {
    if (lang === 'es') return txt;
    var s = sinTildes(String(txt).toLowerCase()).replace(/[‐‑‒–—−]/g, '-').replace(/\s*-\s*/g, '-').replace(/\s*,\s*/g, ',').replace(/\s+/g, ' ').trim();
    var conT = String(txt).toLowerCase().trim();
    var tr = TRAD[lang] || {}, m;
    if (lang === 'eu') { s = s.replace(/(oa|ola|ala|ikoa|ea)$/, function (x) { return x.slice(0, -1); }); }
    if (tr[s]) return tr[s];
    if (lang === 'en') {
      if ((m = /^(.+) acid$/.exec(s))) s = 'acido ' + m[1];
      if ((m = /^(methyl|ethyl|propyl|butyl|pentyl|hexyl) (.*oate|acetate|formate)$/.exec(s))) s = m[2].replace(/^acetate$/, 'acetato').replace(/^formate$/, 'formiato') + ' de ' + m[1].replace(/yl$/, 'ilo').replace(/^meth/, 'met').replace(/^eth/, 'et');
      if ((m = /^(methyl|ethyl|propyl|butyl|pentyl) cyanide$/.exec(s))) s = 'cianuro de ' + m[1].replace(/yl$/, 'ilo').replace(/^meth/, 'met').replace(/^eth/, 'et');
      s = s.replace(/ ether$/, ' eter');
      var EN = [['benzaldehyde', 'benzaldehido'], ['benzoic', 'benzoico'], ['benzene', 'benceno'], ['phenol', 'fenol'], ['aniline', 'anilina'], ['toluene', 'tolueno'], ['cyclo', 'ciclo'],
        ['methoxy', 'metoxi'], ['ethoxy', 'etoxi'], ['propoxy', 'propoxi'], ['butoxy', 'butoxi'], ['methyl', 'metil'], ['ethyl', 'etil'], ['propyl', 'propil'], ['butyl', 'butil'], ['pentyl', 'pentil'], ['hexyl', 'hexil'],
        ['chloro', 'cloro'], ['hydroxy', 'hidroxi'], ['cyano', 'ciano'], ['meth', 'met'], ['eth', 'et'],
        ['oate', 'oato'], ['oic', 'oico'], ['amide', 'amida'], ['amine', 'amina'], ['nitrile', 'nitrilo'], ['ane', 'ano'], ['ene', 'eno'], ['yne', 'ino'], ['yn', 'in']];
      EN.forEach(function (p) { s = s.split(p[0]).join(p[1]); });
      s = s.replace(/one$/, 'ona').replace(/one(-|$)/, 'ona$1');
      return s;
    }
    if (lang === 'ca') {
      if ((m = /^acid (.+)$/.exec(s))) s = 'acido ' + m[1].replace(/oic$/, 'oico');
      s = s.replace(/^(.+)oat d(?:e |')(met|et|prop|but|pent|hex)il$/, '$1oato de $2ilo');
      s = s.replace(/^(acetat|format) d(?:e |')(met|et|prop|but|pent|hex)il$/, function (x, a, b) { return (a === 'acetat' ? 'acetato' : 'formiato') + ' de ' + b + 'ilo'; });
      s = s.replace(/^cianur d(?:e |')(met|et|prop|but|pent)il$/, 'cianuro de $1ilo').replace(/ eter$/, ' eter');
      s = s.replace(/benzaldehid$/, 'benzaldehido').replace(/benze$/, 'benceno').replace(/tolue$/, 'tolueno').replace(/nitril$/, 'nitrilo');
      // Final de alcano, alqueno o alquino: «butà», «but-1-è», «but-1-í» (con tilde o sin ella)
      var acento = /à$/.test(conT) ? 'a' : /è$/.test(conT) ? 'e' : /í$/.test(conT) ? 'i' : null;
      if (!/(benceno|tolueno|fenol|anilina|benzaldehido|benzoico|nitrilo|ol|al|ona|amina|amida|oato|oico)$/.test(s)) {
        if (/(di|tri)?e$/.test(s) && (acento === 'e' || /-(di|tri)?e$/.test(s))) s = s.replace(/e$/, 'eno');
        else if (/(di|tri)?i$/.test(s) && (acento === 'i' || /-(di|tri)?i$/.test(s))) s = s.replace(/i$/, 'ino');
        else if (/a$/.test(s)) s = s.replace(/a$/, 'ano');
      }
      return s;
    }
    if (lang === 'pt') {
      s = s.replace(/([a-z])-(?=h)/g, '$1');
      s = s.replace(/ de (met|et|prop|but|pent|hex)ila$/, ' de $1ilo').replace(/nitrila$/, 'nitrilo').replace(/benzeno$/, 'benceno').replace(/benzaldeido$/, 'benzaldehido').replace(/ de (met|et|prop|but|pent)ila$/, ' de $1ilo');
      return tr[s] || s;
    }
    if (lang === 'eu') {
      if ((m = /^azido (.+)$/.exec(s))) s = 'acido ' + m[1].replace(/oiko$/, 'oico');
      if ((m = /^(met|et|prop|but|pent|hex)il (.+oato)$/.exec(s))) s = m[2] + ' de ' + m[1] + 'ilo';
      var EU = [['ziklo', 'ciclo'], ['kloro', 'cloro'], ['ziano', 'ciano'], ['okt', 'oct'], ['dek', 'dec'], ['bentzaldehido', 'benzaldehido'], ['bentzoico', 'benzoico'], ['bentzeno', 'benceno']];
      EU.forEach(function (p) { s = s.split(p[0]).join(p[1]); });
      return tr[s] || s;
    }
    return tr[s] || s;
  }

  // Otras grafías que también valen («ciclohexano» sin guion en portugués)
  function variantes(n) { var o = []; if (lang === 'pt' && /-h/.test(n)) o.push(n.replace(/([a-z])-(?=h)/g, '$1')); return o; }
  G.ORG_LENGUA = {
    lang: lang, LX: LX, ES: ES, variantes: variantes,
    // Un prefijo suelto («metil») y una raíz («met») en el idioma
    nom: function (n) { return de('sust', n); },
    raiz: function (r) { return de('raiz', r); },
    // Nombre de un prefijo en el idioma (para el orden alfabético)
    sust: function (n) { return lang === 'es' ? n : sinTildes(de('sust', n)); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
