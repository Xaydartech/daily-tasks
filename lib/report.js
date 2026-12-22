// Makes the monthly Excel report: a summary with charts, then the tasks, each day and the full history.
// The charts are real Excel charts that read from the "Chart data" sheet, so they can be edited in Excel.
import { zipSync, strToU8 } from 'fflate';

const FONT = 'Calibri', INK = '242424', SUB = '6B706B', LINE = 'E3E7E3', TILE = 'F4F6F4', HEAD = '2C2C2C';
const PIE = ['257DE0', 'F47230', '00B894', 'F2A600', 'EE7FAC', '008A17', '6A4CE2', '9AA09A']; // the last one is "Other"
const NS = 'http://schemas.openxmlformats.org/', X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const esc = s => String(s ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const col = n => { let s = ''; for (; n > 0; n = (n - 1 - (n - 1) % 26) / 26) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; };
const mix = (hex, part) => [0, 2, 4].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * part + 255 * (1 - part)).toString(16).padStart(2, '0')).join('').toUpperCase();
const dark = hex => [0, 2, 4].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.58).toString(16).padStart(2, '0')).join('').toUpperCase();

/* ---------- cell styles, collected as they are used ---------- */
function styleBook() {
  const fonts = [], fills = ['<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>'], borders = ['<border><left/><right/><top/><bottom/><diagonal/></border>'], fmts = [], xfs = [];
  const put = (list, v) => { const i = list.indexOf(v); return i < 0 ? list.push(v) - 1 : i; };
  const style = (o = {}) => {
    const f = put(fonts, `<font>${o.b ? '<b/>' : ''}<sz val="${o.sz || 11}"/><color rgb="FF${o.color || INK}"/><name val="${FONT}"/><family val="2"/></font>`);
    const l = o.fill ? put(fills, `<fill><patternFill patternType="solid"><fgColor rgb="FF${o.fill}"/><bgColor indexed="64"/></patternFill></fill>`) : 0;
    const side = n => `<${n} style="thin"><color rgb="FF${o.line}"/></${n}>`;
    const b = o.line ? put(borders, o.box ? `<border>${['left', 'right', 'top', 'bottom'].map(side).join('')}<diagonal/></border>` : `<border><left/><right/><top/>${side('bottom')}<diagonal/></border>`) : 0;
    const n = o.fmt ? 164 + put(fmts, o.fmt) : 0;
    return put(xfs, `<xf numFmtId="${n}" fontId="${f}" fillId="${l}" borderId="${b}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="${o.h || 'left'}" vertical="center"${o.wrap ? ' wrapText="1"' : ''}${o.indent ? ` indent="${o.indent}"` : ''}/></xf>`);
  };
  style();
  const xml = () => `${X}<styleSheet xmlns="${NS}spreadsheetml/2006/main">${fmts.length ? `<numFmts count="${fmts.length}">${fmts.map((f, i) => `<numFmt numFmtId="${164 + i}" formatCode="${esc(f)}"/>`).join('')}</numFmts>` : ''}<fonts count="${fonts.length}">${fonts.join('')}</fonts><fills count="${fills.length}">${fills.join('')}</fills><borders count="${borders.length}">${borders.join('')}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xfs.length}">${xfs.join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  return { style, xml };
}

/* ---------- one sheet ---------- */
function makeSheet(name, o = {}) {
  const rows = new Map(), merges = [], heights = {};
  const set = (r, c, v, s = 0) => { if (!rows.has(r)) rows.set(r, new Map()); rows.get(r).set(c, [v, s]); };
  const merge = (r1, c1, r2, c2) => { merges.push(`${col(c1)}${r1}:${col(c2)}${r2}`); const s = rows.get(r1)?.get(c1)?.[1] || 0; for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) if (!rows.get(r)?.has(c)) set(r, c, null, s); };
  const xml = first => {
    const cell = (r, c, [v, s]) => { const at = `r="${col(c)}${r}" s="${s}"`; return v == null || v === '' ? `<c ${at}/>` : typeof v === 'number' ? `<c ${at}><v>${v}</v></c>` : `<c ${at} t="inlineStr"><is><t>${esc(v)}</t></is></c>`; };
    const all = [...new Set([...rows.keys(), ...Object.keys(heights).map(Number)])].sort((a, b) => a - b);
    const f = o.freeze, pane = f ? `<pane${f[1] ? ` xSplit="${f[1]}"` : ''}${f[0] ? ` ySplit="${f[0]}"` : ''} topLeftCell="${col(f[1] + 1)}${f[0] + 1}" activePane="${f[1] ? 'bottomRight' : 'bottomLeft'}" state="frozen"/>` : '';
    return `${X}<worksheet xmlns="${NS}spreadsheetml/2006/main" xmlns:r="${NS}officeDocument/2006/relationships"><sheetPr>${o.tab ? `<tabColor rgb="FF${o.tab}"/>` : ''}<pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView showGridLines="0"${first ? ' tabSelected="1"' : ''} workbookViewId="0">${pane}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="18" customHeight="1"/><cols>${o.cols.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${all.map(r => `<row r="${r}"${heights[r] ? ` ht="${heights[r]}" customHeight="1"` : ''}>${[...(rows.get(r) || [])].sort((a, b) => a[0] - b[0]).map(([c, v]) => cell(r, c, v)).join('')}</row>`).join('')}</sheetData>${o.filter ? `<autoFilter ref="${o.filter}"/>` : ''}${merges.length ? `<mergeCells count="${merges.length}">${merges.map(m => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>` : ''}${o.bars ? `<conditionalFormatting sqref="${o.bars.at}"><cfRule type="dataBar" priority="1"><dataBar><cfvo type="num" val="0"/><cfvo type="num" val="1"/><color rgb="FF${o.bars.color}"/></dataBar></cfRule></conditionalFormatting>` : ''}<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="${o.wide ? 'landscape' : 'portrait'}" fitToWidth="1" fitToHeight="${o.page || 0}"/>${o.drawing ? '<drawing r:id="rId1"/>' : ''}</worksheet>`;
  };
  return { name, o, set, merge, heights, xml };
}

/* ---------- charts ---------- */
const solid = c => `<a:solidFill><a:srgbClr val="${c}"/></a:solidFill>`;
const hatch = c => `<a:pattFill prst="wdUpDiag"><a:fgClr><a:srgbClr val="${c}"/></a:fgClr><a:bgClr><a:srgbClr val="${mix(c, 0.45)}"/></a:bgClr></a:pattFill>`; // missed is striped, so it never depends on colour alone
const text = (sz, c = SUB, b = 0) => `<c:txPr><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="${sz * 100}" b="${b}">${solid(c)}<a:latin typeface="${FONT}"/></a:defRPr></a:pPr><a:endParaRPr lang="en-US"/></a:p></c:txPr>`;
const title = t => `<c:title><c:tx><c:rich><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="1400" b="1">${solid(INK)}<a:latin typeface="${FONT}"/></a:defRPr></a:pPr><a:r><a:rPr lang="en-US" sz="1400" b="1">${solid(INK)}<a:latin typeface="${FONT}"/></a:rPr><a:t>${esc(t)}</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title><c:autoTitleDeleted val="0"/>`;
const strs = (ref, v) => `<c:strRef><c:f>${ref}</c:f><c:strCache><c:ptCount val="${v.length}"/>${v.map((s, i) => `<c:pt idx="${i}"><c:v>${esc(s)}</c:v></c:pt>`).join('')}</c:strCache></c:strRef>`;
const nums = (ref, v, f) => `<c:numRef><c:f>${ref}</c:f><c:numCache><c:formatCode>${esc(f)}</c:formatCode><c:ptCount val="${v.length}"/>${v.map((n, i) => n == null ? '' : `<c:pt idx="${i}"><c:v>${n}</c:v></c:pt>`).join('')}</c:numCache></c:numRef>`;
const shows = (val, pct) => `<c:showLegendKey val="0"/><c:showVal val="${val}"/><c:showCatName val="0"/><c:showSerName val="0"/><c:showPercent val="${pct}"/><c:showBubbleSize val="0"/>`;
const wrap = (head, plot, legend) => `${X}<c:chartSpace xmlns:c="${NS}drawingml/2006/chart" xmlns:a="${NS}drawingml/2006/main" xmlns:r="${NS}officeDocument/2006/relationships"><c:roundedCorners val="0"/><c:chart>${title(head)}<c:plotArea><c:layout/>${plot}</c:plotArea>${legend ? `<c:legend><c:legendPos val="${legend}"/><c:overlay val="0"/>${text(11, INK)}</c:legend>` : ''}<c:plotVisOnly val="1"/><c:dispBlanksAs val="gap"/></c:chart><c:spPr>${solid('FFFFFF')}<a:ln w="9525">${solid(LINE)}</a:ln></c:spPr></c:chartSpace>`;

// parts of a whole: a pie, or a ring when `hole` is set
function pie(head, d, colors, hole) {
  const tag = hole ? 'doughnutChart' : 'pieChart', sum = d.v.reduce((a, b) => a + b, 0);
  const tiny = d.v.map((n, i) => n / sum < 0.05 ? `<c:dLbl><c:idx val="${i}"/><c:delete val="1"/></c:dLbl>` : '').join('');
  return wrap(head, `<c:${tag}><c:varyColors val="1"/><c:ser><c:idx val="0"/><c:order val="0"/><c:tx>${strs(d.name[0], [d.name[1]])}</c:tx>${colors.map((c, i) => `<c:dPt><c:idx val="${i}"/><c:bubble3D val="0"/><c:spPr>${c.stripe ? hatch(c.stripe) : solid(c)}<a:ln w="25400">${solid('FFFFFF')}</a:ln></c:spPr></c:dPt>`).join('')}<c:dLbls>${tiny}<c:numFmt formatCode="0%" sourceLinked="0"/><c:spPr>${solid('FFFFFF')}<a:ln><a:noFill/></a:ln></c:spPr>${text(11, INK, 1)}${hole ? '' : '<c:dLblPos val="inEnd"/>'}${shows(0, 1)}<c:showLeaderLines val="0"/></c:dLbls><c:cat>${strs(d.cats[0], d.cats[1])}</c:cat><c:val>${nums(d.ref, d.v, '0')}</c:val></c:ser><c:firstSliceAng val="0"/>${hole ? `<c:holeSize val="${hole}"/>` : ''}</c:${tag}>`, 'r');
}
// columns over time, or lying bars when `o.lying` is set
function bars(head, cats, series, o = {}) {
  const line = `<a:ln w="9525">${solid(LINE)}</a:ln>`, ax = (tag, id, other, body) => `<c:${tag}><c:axId val="${id}"/>${body}<c:crossAx val="${other}"/>`;
  const ser = series.map((s, i) => `<c:ser><c:idx val="${i}"/><c:order val="${i}"/><c:tx>${strs(s.name[0], [s.name[1]])}</c:tx><c:spPr>${s.stripe ? hatch(s.stripe) : solid(s.color)}<a:ln w="9525">${solid('FFFFFF')}</a:ln></c:spPr><c:invertIfNegative val="0"/>${o.labels ? `<c:dLbls><c:numFmt formatCode="${esc(o.fmt)}" sourceLinked="0"/><c:spPr><a:noFill/><a:ln><a:noFill/></a:ln></c:spPr>${text(10, INK)}<c:dLblPos val="outEnd"/>${shows(1, 0)}</c:dLbls>` : ''}<c:cat>${strs(cats[0], cats[1])}</c:cat><c:val>${nums(s.ref, s.v, o.fmt || '0')}</c:val></c:ser>`).join('');
  return wrap(head, `<c:barChart><c:barDir val="${o.lying ? 'bar' : 'col'}"/><c:grouping val="${series.length > 1 ? 'stacked' : 'clustered'}"/><c:varyColors val="0"/>${ser}<c:gapWidth val="${o.gap || 50}"/>${series.length > 1 ? '<c:overlap val="100"/>' : ''}<c:axId val="111"/><c:axId val="222"/></c:barChart>`
    + ax('catAx', 111, 222, `<c:scaling><c:orientation val="${o.lying ? 'maxMin' : 'minMax'}"/></c:scaling><c:delete val="0"/><c:axPos val="${o.lying ? 'l' : 'b'}"/><c:numFmt formatCode="General" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="low"/><c:spPr>${line}</c:spPr>${text(o.lying ? 11 : 9, o.lying ? INK : SUB)}`) + '<c:crosses val="autoZero"/><c:auto val="0"/><c:lblAlgn val="ctr"/><c:lblOffset val="100"/><c:tickLblSkip val="1"/><c:noMultiLvlLbl val="1"/></c:catAx>'
    + ax('valAx', 222, 111, `<c:scaling><c:orientation val="minMax"/>${o.max ? `<c:max val="${o.max}"/>` : ''}<c:min val="0"/></c:scaling><c:delete val="${o.lying ? 1 : 0}"/><c:axPos val="${o.lying ? 't' : 'l'}"/>${o.lying ? '' : `<c:majorGridlines><c:spPr>${line}</c:spPr></c:majorGridlines>`}<c:numFmt formatCode="${esc(o.axis || '0')}" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/><c:spPr><a:ln><a:noFill/></a:ln></c:spPr>${text(9)}`) + `<c:crosses val="autoZero"/><c:crossBetween val="between"/>${o.step ? `<c:majorUnit val="${o.step}"/>` : ''}</c:valAx>`,
  series.length > 1 ? 't' : '');
}

/* ---------- the report ----------
   r = { app, title, period, done, missed, best, full, colors:{done,miss,wait}, days:[{serial,d,done,missed,sleep}], cats:[{n,v}],
         tasks:[{n,c,done,missed,inside,cells:[]}], counts:[{n,total,best,days}], sleepGoal, log:[{serial,day,n,c,time,s,note}] }  cells and s: 1 done, 0 missed, 2 still open */
export function makeReport(r) {
  const { style, xml: styles } = styleBook(), C = r.colors, pct = (a, b) => a + b ? a / (a + b) : null, sheets = [], charts = [];
  const S = {
    h1: style({ sz: 26, b: 1 }), sub: style({ sz: 12, color: SUB }), h2: style({ sz: 15, b: 1 }), note: style({ color: SUB, wrap: 1 }),
    tl: style({ fill: TILE, color: SUB, indent: 1 }), tv: style({ fill: TILE, sz: 24, b: 1, indent: 1 }), tp: style({ fill: TILE, sz: 24, b: 1, indent: 1, fmt: '0%' }), tn: style({ fill: TILE, sz: 10, color: SUB, indent: 1 }),
    th: style({ b: 1, color: 'FFFFFF', fill: HEAD, indent: 1 }), thc: style({ b: 1, color: 'FFFFFF', fill: HEAD, h: 'center' }),
    td: style({ line: LINE, indent: 1 }), tdb: style({ line: LINE, b: 1, indent: 1 }), tds: style({ line: LINE, color: SUB, indent: 3 }), tdw: style({ line: LINE, color: SUB, indent: 1, wrap: 1 }), num: style({ line: LINE, h: 'center' }), nk: style({ line: LINE, h: 'center', fmt: '#,##0' }), hr: style({ line: LINE, h: 'center', fmt: '0.0' }), rate: style({ line: LINE, h: 'right', fmt: '0%' }), date: style({ line: LINE, indent: 1, fmt: 'd mmm yyyy' }),
    1: style({ line: 'FFFFFF', box: 1, h: 'center', b: 1, fill: mix(C.done, 0.32), color: dark(C.done) }), 0: style({ line: 'FFFFFF', box: 1, h: 'center', b: 1, fill: mix(C.miss, 0.28), color: dark(C.miss) }), 2: style({ line: 'FFFFFF', box: 1, h: 'center', fill: mix(C.wait, 0.3), color: dark(C.wait) }), none: style({ line: 'FFFFFF', box: 1, h: 'center', fill: 'F7F8F7' })
  };
  const mark = { 1: '✓', 0: '✕', 2: '•' }, word = { 1: 'Completed', 0: 'Missed', 2: 'Not done yet' };
  const head = (sh, row, list, center = 1) => { list.forEach((t, i) => sh.set(row, i + 1, t, i < center ? S.th : S.thc)); sh.heights[row] = 26; };

  /* chart data: everything the charts read */
  const D = makeSheet('Chart data', { cols: [14, 13, 13, 13, 4, 24, 13, 4, 30, 14, 4, 16, 13], tab: 'BFC4BF' }), DN = "'Chart data'!";
  const put = (c, names, rows, kinds) => { names.forEach((t, i) => D.set(1, c + i, t, S.th)); rows.forEach((v, y) => v.forEach((q, i) => D.set(y + 2, c + i, q, kinds[i]))); };
  const rng = (c, n) => `${DN}$${col(c)}$2:$${col(c)}$${n + 1}`, top = (c, t) => [`${DN}$${col(c)}$1`, t];
  D.heights[1] = 26;
  const N = r.days.length, hasSleep = r.days.some(d => d.sleep), dayNames = r.days.map((_, i) => i + 1);
  put(1, ['Day', 'Completed', 'Missed', 'Hours slept'], r.days.map((d, i) => [i + 1, d.done, d.missed, d.sleep ? Math.round(d.sleep / 6) / 10 : null]), [S.td, S.num, S.num, S.hr]);
  const cats = r.cats.length > 8 ? [...r.cats.slice(0, 7), { n: 'Other', v: r.cats.slice(7).reduce((a, q) => a + q.v, 0) }] : r.cats;
  put(6, ['Category', 'Completed'], cats.map(q => [q.n, q.v]), [S.td, S.num]);
  const main = r.tasks.filter(t => !t.inside && t.done + t.missed).sort((a, b) => pct(b.done, b.missed) - pct(a.done, a.missed) || b.done - a.done), rated = main.slice(0, 25);
  put(9, ['Task', 'Completion'], rated.map(t => [t.n, pct(t.done, t.missed)]), [S.td, S.rate]);
  put(12, ['Result', 'Tasks'], [['Completed', r.done], ['Missed', r.missed]], [S.td, S.num]);

  /* summary */
  const A = makeSheet('Summary', { cols: [2, ...Array(4).fill([14.5, 14.5, 2]).flat()], tab: C.done, page: 1, drawing: true });
  A.heights[2] = 36; A.set(2, 2, r.title, S.h1); A.merge(2, 2, 2, 12); A.heights[3] = 20; A.set(3, 2, r.period, S.sub); A.merge(3, 2, 3, 12);
  A.heights[5] = 24; A.heights[6] = 34; A.heights[7] = 24;
  const all = r.done + r.missed, p = pct(r.done, r.missed);
  [['Completion', p ?? '–', all ? `${r.done} of ${all} tasks` : 'No finished tasks yet'], ['Completed', r.done, 'tasks done'], ['Missed', r.missed, 'tasks not done'], ['Perfect days', r.full, r.best > 1 ? `best run: ${r.best} days in a row` : 'days with every task done']]
    .forEach(([l, v, n], i) => { const c = 2 + i * 3; [[5, l, S.tl], [6, v, i ? S.tv : S.tp], [7, n, S.tn]].forEach(([y, t, s]) => { A.set(y, c, t, s); A.merge(y, c, y, c + 1); }); });
  let y = 9;
  const place = (xml, alt, c1, c2, h) => charts.push({ xml, alt, c1, c2, r1: y - 1, r2: y - 1 + h });
  if (all) {
    place(pie('Completed and missed', { name: top(13, 'Tasks'), cats: [rng(12, 2), ['Completed', 'Missed']], ref: rng(13, 2), v: [r.done, r.missed] }, [C.done, { stripe: C.miss }], 58), `Ring chart: ${r.done} completed, ${r.missed} missed`, 1, 6, 16);
    if (cats.length) place(pie('Completed tasks by category', { name: top(7, 'Completed'), cats: [rng(6, cats.length), cats.map(q => q.n)], ref: rng(7, cats.length), v: cats.map(q => q.v) }, cats.map((q, i) => q.n === 'Other' ? PIE[7] : PIE[i])), 'Pie chart: ' + cats.map(q => `${q.n} ${q.v}`).join(', '), 7, 12, 16);
    y += 17;
    const tall = Math.max(...r.days.map(d => d.done + d.missed));
    place(bars('Each day of the month', [rng(1, N), dayNames], [{ name: top(2, 'Completed'), ref: rng(2, N), v: r.days.map(d => d.done), color: C.done }, { name: top(3, 'Missed'), ref: rng(3, N), v: r.days.map(d => d.missed), stripe: C.miss }], { step: [1, 2, 5, 10, 20, 50].find(s => tall / s <= 6) || 100 }), 'Column chart of completed and missed tasks each day', 1, 12, 16);
    y += 17;
    const h = Math.max(8, Math.ceil(rated.length * 1.5) + 4);
    place(bars(main.length > 25 ? 'Your 25 strongest tasks' : 'How often you completed each task', [rng(9, rated.length), rated.map(t => t.n)], [{ name: top(10, 'Completion'), ref: rng(10, rated.length), v: rated.map(t => pct(t.done, t.missed)), color: C.done }], { lying: true, labels: true, fmt: '0%', max: 1.1, gap: 60 }), 'Bar chart of the completion rate of each task', 1, 12, h);
    y += h + 1;
  }
  if (hasSleep) { place(bars(`Hours slept each night (goal: ${r.sleepGoal} hours)`, [rng(1, N), dayNames], [{ name: top(4, 'Hours slept'), ref: rng(4, N), v: r.days.map(d => d.sleep ? Math.round(d.sleep / 6) / 10 : null), color: PIE[0] }], { axis: '0', step: 2 }), 'Column chart of hours slept each night', 1, 12, 14); y += 15; }
  A.set(y, 2, `Made with ${r.app}`, S.tn && style({ sz: 10, color: SUB }));

  /* tasks */
  const list = r.tasks, B = makeSheet('Tasks', { cols: [36, 18, 13, 13, 24], tab: C.done, freeze: [3, 0], bars: { at: `E4:E${Math.max(4, list.length + 3)}`, color: mix(C.done, 0.6) } });
  B.heights[1] = 32; B.set(1, 1, 'All your tasks', S.h2); B.set(2, 1, r.tasks.some(t => t.inside) ? 'Small tasks are listed under the task they belong to. They are not part of the totals.' : r.period, S.sub); head(B, 3, ['Task', 'Category', 'Completed', 'Missed', 'Completion'], 2);
  list.forEach((t, i) => { const q = i + 4; B.heights[q] = 22; [[t.n, t.inside ? S.tds : S.tdb], [t.inside ? '' : t.c, S.td], [t.done, S.num], [t.missed, S.num], [pct(t.done, t.missed), S.rate]].forEach(([v, s], c) => B.set(q, c + 1, v, s)); });
  if (r.counts.length) {
    let q = list.length + 6; B.heights[q] = 28; B.set(q, 1, 'Counts', S.h2); head(B, ++q, ['Phrase', 'Total this month', 'Best day', 'Days'], 1);
    r.counts.forEach(k => { q++; B.heights[q] = 22; [[k.n, S.tdb], [k.total, S.nk], [k.best, S.nk], [k.days, S.num]].forEach(([v, s], c) => B.set(q, c + 1, v, s)); });
  }

  /* every day: tasks down, days across */
  const G = makeSheet('Every day', { cols: [34, ...Array(N).fill(4.6)], tab: C.wait, freeze: [4, 1], wide: true });
  G.heights[1] = 32; G.set(1, 1, 'Every day at a glance', S.h2); G.set(2, 1, '✓ completed    ✕ missed    • not done yet    blank: not planned', S.sub);
  G.set(3, 1, '', S.th); G.set(4, 1, 'Task', S.th);
  r.days.forEach((d, i) => { G.set(3, i + 2, d.d, S.thc); G.set(4, i + 2, i + 1, S.thc); });
  list.forEach((t, i) => { const q = i + 5; G.heights[q] = 22; G.set(q, 1, t.n, t.inside ? S.tds : S.tdb); r.days.forEach((_, c) => { const v = t.cells[c]; G.set(q, c + 2, mark[v], v == null ? S.none : S[v]); }); });

  /* full history */
  const H = makeSheet('History', { cols: [15, 13, 34, 18, 13, 16, 60], tab: C.wait, freeze: [3, 0], filter: `A3:G${Math.max(4, r.log.length + 3)}`, wide: true });
  H.heights[1] = 32; H.set(1, 1, 'Everything you did, day by day', S.h2); H.set(2, 1, 'Use the arrows in the header to show one task, category or status.', S.sub); head(H, 3, ['Date', 'Day', 'Task', 'Category', 'Time', 'Status', 'Details'], 7);
  r.log.forEach((e, i) => { const q = i + 4, lines = Math.ceil((e.note || '').length / 62); H.heights[q] = Math.max(22, lines * 16 + 4); [[e.serial, S.date], [e.day, S.td], [e.n, S.tdb], [e.c, S.td], [e.time, S.td], [word[e.s], S[e.s]], [e.note, S.tdw]].forEach(([v, s], c) => H.set(q, c + 1, v, s)); });

  sheets.push(A, B, G, H, D);
  /* ---------- pack it ---------- */
  const files = {}, add = (f, s) => { files[f] = strToU8(s); }, REL = NS + 'officeDocument/2006/relationships', PK = NS + 'package/2006/', rel = (id, t, to) => `<Relationship Id="rId${id}" Type="${REL}/${t}" Target="${to}"/>`, rels = s => `${X}<Relationships xmlns="${PK}relationships">${s}</Relationships>`, CT = 'application/vnd.openxmlformats-officedocument.';
  add('[Content_Types].xml', `${X}<Types xmlns="${PK}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${CT}spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${CT}spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="${CT}spreadsheetml.worksheet+xml"/>`).join('')}<Override PartName="/xl/drawings/drawing1.xml" ContentType="${CT}drawing+xml"/>${charts.map((_, i) => `<Override PartName="/xl/charts/chart${i + 1}.xml" ContentType="${CT}drawingml.chart+xml"/>`).join('')}</Types>`);
  add('_rels/.rels', rels(rel(1, 'officeDocument', 'xl/workbook.xml')));
  const f = H.o.filter.replace(/([A-Z]+)(\d+)/g, '$$$1$$$2');
  add('xl/workbook.xml', `${X}<workbook xmlns="${NS}spreadsheetml/2006/main" xmlns:r="${REL}"><bookViews><workbookView activeTab="0"/></bookViews><sheets>${sheets.map((s, i) => `<sheet name="${s.name}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="3" hidden="1">History!${f}</definedName><definedName name="_xlnm.Print_Titles" localSheetId="3">History!$3:$3</definedName></definedNames></workbook>`);
  add('xl/_rels/workbook.xml.rels', rels(sheets.map((_, i) => rel(i + 1, 'worksheet', `worksheets/sheet${i + 1}.xml`)).join('') + rel(sheets.length + 1, 'styles', 'styles.xml')));
  sheets.forEach((s, i) => add(`xl/worksheets/sheet${i + 1}.xml`, s.xml(!i)));
  add('xl/styles.xml', styles());
  add('xl/worksheets/_rels/sheet1.xml.rels', rels(rel(1, 'drawing', '../drawings/drawing1.xml')));
  const at = (t, c, q) => `<xdr:${t}><xdr:col>${c}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${q}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:${t}>`;
  add('xl/drawings/drawing1.xml', `${X}<xdr:wsDr xmlns:xdr="${NS}drawingml/2006/spreadsheetDrawing" xmlns:a="${NS}drawingml/2006/main">${charts.map((c, i) => `<xdr:twoCellAnchor>${at('from', c.c1, c.r1)}${at('to', c.c2, c.r2)}<xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="${i + 2}" name="Chart ${i + 1}" descr="${esc(c.alt)}"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="${NS}drawingml/2006/chart"><c:chart xmlns:c="${NS}drawingml/2006/chart" xmlns:r="${REL}" r:id="rId${i + 1}"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:twoCellAnchor>`).join('')}</xdr:wsDr>`);
  add('xl/drawings/_rels/drawing1.xml.rels', rels(charts.map((_, i) => rel(i + 1, 'chart', `../charts/chart${i + 1}.xml`)).join('')));
  charts.forEach((c, i) => add(`xl/charts/chart${i + 1}.xml`, c.xml));
  return zipSync(files, { level: 6 });
}
