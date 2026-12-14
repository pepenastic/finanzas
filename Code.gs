/**
 * Finanzas · servidor en Google Sheets (Apps Script)
 * --------------------------------------------------
 * 1. Cambia API_KEY por una clave tuya (larga, sin espacios). Escribe la MISMA en Ajustes de la app.
 * 2. Implementar → Nueva implementación → Aplicación web
 *    Ejecutar como: Yo · Quién tiene acceso: Cualquier persona
 * La hoja es tu base de datos: la app la escribe. Ábrela solo para mirar.
 */
const API_KEY = 'CAMBIA-ESTA-CLAVE';
const VERSION = 2;

const SHEET_ROWS = 'Movimientos';
const SHEET_APP = '_app';
// clave interna → encabezado visible (se leen y escriben por nombre, el orden no importa)
const COLS = [
  ['fecha', 'Fecha'], ['tipo', 'Tipo'], ['categoria', 'Categoría'], ['subcategoria', 'Subcategoría'],
  ['descripcion', 'Descripción'], ['monto', 'Monto USD'], ['moneda', 'Moneda'], ['montoOriginal', 'Monto Bs'],
  ['tasa', 'Tasa Bs/$'], ['pagadoPor', 'Pagado por'], ['id', 'id'], ['subId', 'subId'], ['updatedAt', 'Actualizado']
];
const TEXT_KEYS = ['fecha', 'id', 'subId', 'updatedAt'];
const MONEY_KEYS = ['monto', 'montoOriginal'];

/* ---------------- entrada ---------------- */
function doGet(e) {
  const key = e && e.parameter && e.parameter.key;
  if (!checkKey_(key)) return out_({ ok: false, error: keyError_() });
  return out_({ ok: true, version: VERSION, rows: readRows_(), config: readConfig_() });
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'bad_json' }); }
  if (!checkKey_(body.key)) return out_({ ok: false, error: keyError_() });
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(25000)) return out_({ ok: false, error: 'busy', message: 'La hoja está ocupada, se reintentará.' });
  try {
    const a = body.action;
    if (a === 'upsert') upsertRows_([body.row]);
    else if (a === 'bulk') upsertRows_(body.rows || []);
    else if (a === 'delete') deleteRows_(body.ids || []);
    else if (a === 'replace') replaceRows_(body.rows || []);
    else if (a === 'config') writeConfig_(body.config);
    else if (a === 'views') writeViews_(body.sheets || []);
    else return out_({ ok: false, error: 'unknown_action' });
    return out_({ ok: true, version: VERSION });
  } catch (err) {
    return out_({ ok: false, error: 'server', message: String(err && err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

function checkKey_(k) { return API_KEY !== 'CAMBIA-ESTA-CLAVE' && k === API_KEY; }
function keyError_() { return API_KEY === 'CAMBIA-ESTA-CLAVE' ? 'default_key' : 'bad_key'; }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* ---------------- movimientos ---------------- */
function rowsSheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(SHEET_ROWS);
  if (!sh) { sh = ss.insertSheet(SHEET_ROWS); }
  // encabezados: agrega los que falten sin mover los existentes
  const lastCol = Math.max(sh.getLastColumn(), 1);
  const head = sh.getRange(1, 1, 1, lastCol).getValues()[0].map(String);
  const missing = COLS.filter(c => head.indexOf(c[1]) < 0 && head.indexOf(c[0]) < 0).map(c => c[1]);
  if (missing.length) {
    const start = head.filter(String).length + 1;
    sh.getRange(1, start, 1, missing.length).setValues([missing]);
    sh.getRange(1, 1, 1, start + missing.length - 1).setFontWeight('bold').setBackground('#f2e8da');
    sh.setFrozenRows(1);
  }
  return sh;
}
function colMap_(sh) {
  const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
  const m = {};
  COLS.forEach(c => { let i = head.indexOf(c[1]); if (i < 0) i = head.indexOf(c[0]); if (i >= 0) m[c[0]] = i; });
  return { m: m, width: head.length };
}
function cellOut_(k, v) {
  if (v instanceof Date) {
    if (k === 'fecha') return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');
    return v.toISOString();
  }
  return v === null || v === undefined ? '' : v;
}
function readRows_() {
  const sh = rowsSheet_(), n = sh.getLastRow() - 1;
  if (n < 1) return [];
  const cm = colMap_(sh), data = sh.getRange(2, 1, n, cm.width).getValues(), rows = [];
  data.forEach(line => {
    const o = {};
    COLS.forEach(c => { if (cm.m[c[0]] !== undefined) o[c[0]] = cellOut_(c[0], line[cm.m[c[0]]]); });
    const id = String(o.id || '').trim();
    if (!id || id.toLowerCase() === 'id' || String(o.fecha).toLowerCase() === 'fecha') return;  // vacías o encabezado pegado
    o.id = id; rows.push(o);
  });
  return rows;
}
function toLine_(o, cm) {
  const line = new Array(cm.width).fill('');
  COLS.forEach(c => {
    if (cm.m[c[0]] === undefined) return;
    let v = o[c[0]]; if (v === null || v === undefined) v = '';
    if ((MONEY_KEYS.indexOf(c[0]) >= 0 || c[0] === 'tasa') && v !== '') v = Number(v);
    line[cm.m[c[0]]] = v;
  });
  return line;
}
function writeAll_(sh, cm, rows) {
  rows.sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)) || String(b.updatedAt).localeCompare(String(a.updatedAt)));
  const old = sh.getLastRow() - 1;
  if (old > 0) sh.getRange(2, 1, old, cm.width).clearContent();
  if (rows.length) {
    const rng = sh.getRange(2, 1, rows.length, cm.width);
    TEXT_KEYS.forEach(k => { if (cm.m[k] !== undefined) sh.getRange(2, cm.m[k] + 1, rows.length, 1).setNumberFormat('@'); });
    MONEY_KEYS.forEach(k => { if (cm.m[k] !== undefined) sh.getRange(2, cm.m[k] + 1, rows.length, 1).setNumberFormat('#,##0.00'); });
    rng.setValues(rows.map(r => toLine_(r, cm)));
  }
  const extra = sh.getMaxRows() - (rows.length + 1);
  if (extra > 50) sh.deleteRows(rows.length + 52, extra - 50);
  if (sh.getFilter()) sh.getFilter().remove();
  sh.getRange(1, 1, Math.max(rows.length + 1, 2), cm.width).createFilter();
}
function upsertRows_(incoming) {
  const sh = rowsSheet_(), cm = colMap_(sh), all = readRows_(), byId = {};
  all.forEach(r => byId[r.id] = r);
  incoming.forEach(r => {
    if (!r || !r.id || !r.fecha) throw new Error('fila inválida (falta id o fecha)');
    const cur = byId[r.id];
    if (cur && String(cur.updatedAt) > String(r.updatedAt || '')) return;   // gana el cambio más reciente
    byId[r.id] = r;
  });
  writeAll_(sh, cm, Object.keys(byId).map(k => byId[k]));
}
function deleteRows_(ids) {
  const sh = rowsSheet_(), cm = colMap_(sh), gone = {};
  ids.forEach(i => gone[String(i)] = 1);
  writeAll_(sh, cm, readRows_().filter(r => !gone[r.id]));
}
function replaceRows_(rows) { const sh = rowsSheet_(); writeAll_(sh, colMap_(sh), rows.slice()); }

/* ---------------- ajustes de la app (pestaña oculta) ---------------- */
function appSheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(SHEET_APP);
  if (!sh) { sh = ss.insertSheet(SHEET_APP); sh.hideSheet(); }
  return sh;
}
function readConfig_() {
  const sh = appSheet_(), n = sh.getLastRow();
  if (n < 3) return null;
  const txt = sh.getRange(3, 1, n - 2, 1).getValues().map(r => String(r[0])).join('');
  try { return JSON.parse(txt); } catch (e) { return null; }
}
function writeConfig_(cfg) {
  if (!cfg || typeof cfg !== 'object') throw new Error('configuración inválida');
  const cur = readConfig_();
  if (cur && Number(cur.updatedAt || 0) > Number(cfg.updatedAt || 0)) return;  // gana la más reciente
  const sh = appSheet_(), js = JSON.stringify(cfg), parts = [];
  for (let i = 0; i < js.length; i += 40000) parts.push([js.slice(i, i + 40000)]);
  sh.clearContents();
  sh.getRange(1, 1, 2, 1).setValues([['NO EDITES ESTA PESTAÑA: son los ajustes de la app (categorías, presupuestos, salario).'], ['formato 1']]);
  sh.getRange(3, 1, parts.length, 1).setNumberFormat('@').setValues(parts);
}

/* ---------------- pestañas para mirar (las calcula la app) ---------------- */
function writeViews_(sheets) {
  const ss = SpreadsheetApp.getActive();
  sheets.forEach((v, idx) => {
    if (!v || !v.name || !Array.isArray(v.rows) || !v.rows.length) return;
    let sh = ss.getSheetByName(v.name);
    if (!sh) sh = ss.insertSheet(v.name, idx);
    const w = Math.max.apply(null, v.rows.map(r => r.length));
    const data = v.rows.map(r => { const x = r.slice(); while (x.length < w) x.push(''); return x; });
    sh.clear();
    sh.getRange(1, 1, data.length, w).setValues(data);
    const h = v.header || 1;
    sh.getRange(h, 1, 1, w).setFontWeight('bold').setBackground('#f2e8da');
    sh.setFrozenRows(h);
    (v.money || []).forEach(c => { if (data.length > h) sh.getRange(h + 1, c + 1, data.length - h, 1).setNumberFormat('#,##0.00'); });
    if (v.title) sh.getRange(1, 1).setFontWeight('bold').setFontSize(12);
    sh.autoResizeColumns(1, w);
  });
  // orden: vistas primero, luego Movimientos
  sheets.forEach((v, idx) => { const sh = ss.getSheetByName(v.name); if (sh) { ss.setActiveSheet(sh); ss.moveActiveSheet(idx + 1); } });
  const mv = ss.getSheetByName(SHEET_ROWS); if (mv) { ss.setActiveSheet(mv); ss.moveActiveSheet(sheets.length + 1); }
  const first = ss.getSheets()[0]; ss.setActiveSheet(first);
  // borra la "Hoja 1" vacía que trae toda hoja nueva
  ['Hoja 1', 'Sheet1', 'Hoja1'].forEach(n => { const s = ss.getSheetByName(n); if (s && s.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s); });
}
