'use strict';

const SPECIES={
ciervo: {
    name: 'Ciervo',
    fields: [
      { id: 'lengthLeft', label: 'Longitud de la cuerna izquierda', unit: 'cm', min: 0, max: 200, step: 0.1, help: 'Mide siguiendo la curva principal de la cuerna.', full: true },
      { id: 'lengthRight', label: 'Longitud de la cuerna derecha', unit: 'cm', min: 0, max: 200, step: 0.1, help: 'Mide siguiendo la curva principal de la cuerna.', full: true },
      { id: 'circBaseLeft', label: 'Perímetro de la base · izquierdo', unit: 'cm', min: 0, max: 60, step: 0.1, help: 'Mide alrededor de la base de la cuerna.' },
      { id: 'circBaseRight', label: 'Perímetro de la base · derecho', unit: 'cm', min: 0, max: 60, step: 0.1, help: 'Mide alrededor de la base de la cuerna.' },
      { id: 'circBeamLeft', label: 'Perímetro de la cuerna · izquierdo', unit: 'cm', min: 0, max: 60, step: 0.1, help: 'Anota el perímetro en un punto definido y repite el mismo criterio en ambos lados.' },
      { id: 'circBeamRight', label: 'Perímetro de la cuerna · derecho', unit: 'cm', min: 0, max: 60, step: 0.1, help: 'Anota el perímetro en un punto definido y repite el mismo criterio en ambos lados.' },
      { id: 'pointsLeft', label: 'Número de puntas · izquierdo', unit: 'puntas', min: 0, max: 50, step: 1, help: 'Cuenta las puntas de la cuerna izquierda.' },
      { id: 'pointsRight', label: 'Número de puntas · derecho', unit: 'puntas', min: 0, max: 50, step: 1, help: 'Cuenta las puntas de la cuerna derecha.' },
      { id: 'spread', label: 'Envergadura exterior máxima', unit: 'cm', min: 0, max: 200, step: 0.1, help: 'Dato descriptivo complementario; no se usa como puntuación oficial.', full: true }
    ],
    calculate: v => v.lengthLeft + v.lengthRight + v.circBaseLeft + v.circBaseRight + v.circBeamLeft + v.circBeamRight + v.pointsLeft + v.pointsRight + v.spread,
    category: () => 'Índice experimental · no homologado',
    detail: v => `Longitud cuernas izq./der.: ${v.lengthLeft}/${v.lengthRight} cm · Perímetros de base: ${v.circBaseLeft}/${v.circBaseRight} cm · Perímetros de cuerna: ${v.circBeamLeft}/${v.circBeamRight} cm · Puntas izq./der.: ${v.pointsLeft}/${v.pointsRight} · Envergadura exterior: ${v.spread} cm. Índice experimental por suma simple de las medidas; no es puntuación CIC.`
  },
 jabali:{name:'Jabalí',fields:OTHER_SPECIES_ENGINE.fields.jabali},montes:{name:'Macho montés',fields:OTHER_SPECIES_ENGINE.fields.montes},gamo:{name:'Gamo',fields:OTHER_SPECIES_ENGINE.fields.gamo},muflon:{name:'Muflón',fields:OTHER_SPECIES_ENGINE.fields.muflon},arrui:{name:'Arruí',fields:OTHER_SPECIES_ENGINE.fields.arrui}
};

const $ = id => document.getElementById(id);
let latestResult = null;
const STORAGE_KEY = 'jh-trofeo-estimador-records-v1';


function ciervoNumber(id, label, unit, help, full = false, step = '0.1') {
  return `<div class="field-group${full ? ' full' : ''}"><label class="field-label" for="${id}">${label} (${unit})</label><input class="control" id="${id}" type="number" inputmode="decimal" min="0" step="${step}" required><p class="hint">${help}</p></div>`;
}
function ciervoSelect(id, label, options, help) {
  return `<div class="field-group full"><label class="field-label" for="${id}">${label}</label><select class="control" id="${id}" required>${options.map(o => `<option value="${o[0]}">${o[1]}</option>`).join('')}</select><p class="hint">${help}</p></div>`;
}
function renderCiervoFields() {
  $('dynamicFields').innerHTML = `
    <div class="ciervo-section"><h3>Mediciones principales</h3><p class="hint">Introduce centímetros. No conviertas una medida desconocida en cero.</p></div>
    ${ciervoNumber('lengthL','Longitud de cuerna izquierda','cm','Desde el borde inferior externo de la roseta, siguiendo la curvatura exterior hasta la punta.',false)}
    ${ciervoNumber('lengthR','Longitud de cuerna derecha','cm','Mismo criterio que en la cuerna izquierda.',false)}
    ${ciervoNumber('browL','Luchadera izquierda','cm','Mide por la cara anteroinferior desde su unión con la roseta.')}
    ${ciervoNumber('browR','Luchadera derecha','cm','Mismo criterio que en la izquierda.')}
    ${ciervoNumber('bezL','Punta central izquierda','cm','Mide por la cara anteroinferior desde la bisectriz del ángulo con la cuerna.')}
    ${ciervoNumber('bezR','Punta central derecha','cm','Mismo criterio que en la izquierda.')}
    ${ciervoNumber('burrL','Perímetro de roseta izquierda','cm','Mide el mayor perímetro, sin adaptar la cinta a las rugosidades.')}
    ${ciervoNumber('burrR','Perímetro de roseta derecha','cm','Mismo criterio que en la izquierda.')}
    <div class="ciervo-section"><h3>Perímetros H1 y H2</h3><p class="hint">Las cuatro medidas se introducen por separado.</p></div>
    ${ciervoNumber('h1L','Perímetro entre la luchadera y la punta central · izquierda','cm','En el tramo de cuerna entre la luchadera y la punta central, mide la parte más delgada.')}
    ${ciervoNumber('h1R','Perímetro entre la luchadera y la punta central · derecha','cm','En el tramo de cuerna entre la luchadera y la punta central, mide la parte más delgada.')}
    ${ciervoNumber('h2L','Perímetro entre la punta central y la corona · izquierda','cm','En el tramo de cuerna entre la punta central y la corona, mide la parte más delgada.')}
    ${ciervoNumber('h2R','Perímetro entre la punta central y la corona · derecha','cm','En el tramo de cuerna entre la punta central y la corona, mide la parte más delgada.')}
    <div class="ciervo-section"><h3>Peso y preparación del cráneo</h3></div>
    ${ciervoNumber('rawWeight','Peso bruto del trofeo','kg','Introduce el peso medido antes de aplicar la corrección del tipo de cráneo.',true)}
    ${ciervoSelect('skull','Preparación del cráneo',[
      ['','Selecciona una opción'],
      ['complete_no_jaw','Cráneo completo sin mandíbula inferior (−0,70 kg)'],
      ['upper_teeth_removed','Cráneo serrado sin dentadura superior (−0,50 kg)'],
      ['frontal_only','Solo frontal (sin deducción)'],
      ['pivots_only','Pivotes y muy poco hueso (+0,15 a +0,20 kg)']
    ],'La corrección se aplica automáticamente según el manual.')}
    <div class="field-group full" id="pivotsAdditionGroup" hidden><label class="field-label" for="pivotsAddition">Adición por pivotes (kg)</label><input class="control" id="pivotsAddition" type="number" min="0.15" max="0.20" step="0.01"><p class="hint">Selecciona el valor correspondiente dentro del intervalo indicado por el manual.</p></div>
    <div class="ciervo-section"><h3>Envergadura y puntas</h3></div>
    ${ciervoNumber('spreadInside','Envergadura interior máxima','cm','Separación interior máxima, medida perpendicular al eje central.',false)}
    ${ciervoNumber('points','Número de puntas computables','puntas','Cuenta las puntas que superen 2 cm por su parte más corta y cuya longitud sea mayor que la anchura de su base.',false,'1')}
    <div class="field-group full"><label class="field-label"><input id="pointsCriteriaConfirmed" type="checkbox" required> He comprobado las puntas: más de 2 cm por la parte más corta y longitud mayor que la anchura de la base.</label><p class="hint">En puntas rotas se aplica el criterio especial del manual: al menos 2 cm.</p></div>
    <div class="ciervo-section"><h3>Corona</h3><p class="hint">Anota las longitudes de las puntas situadas por encima de la punta central. Separa los valores con comas. Solo computan las de 2 cm o más.</p></div>
    <div class="field-group full"><label class="field-label" for="crownLeft">Longitudes corona izquierda (cm)</label><input class="control" id="crownLeft" type="text" inputmode="decimal" placeholder="Ej. 4,5; 8; 12; 16"><p class="hint">Introduce cada punta por separado, separada por coma o punto y coma.</p></div>
    <div class="field-group full"><label class="field-label" for="crownRight">Longitudes corona derecha (cm)</label><input class="control" id="crownRight" type="text" inputmode="decimal" placeholder="Ej. 5; 9; 13; 17"><p class="hint">Se sumarán las puntas de ambas coronas.</p></div>
    <div class="field-group full"><label class="field-label" for="crownScore">Puntuación de corona según tabla del manual</label><input class="control" id="crownScore" type="number" min="0" max="10" step="0.5" required><p class="hint">La tabla de doble entrada requiere valoración manual. Introduce el valor tras consultar el número total, las puntas largas y las medianas.</p></div>
    <div class="ciervo-section"><h3>Valoración manual de belleza y penalizaciones</h3></div>
    ${ciervoNumber('colour','Color (0–2)','puntos','Valoración manual de color.',false,'0.5')}
    ${ciervoNumber('pearling','Perlado (0–2)','puntos','Valoración manual del perlado.',false,'0.5')}
    ${ciervoNumber('tineQuality','Calidad de las puntas (0–2)','puntos','Valoración manual del estado y calidad de las puntas.',false,'0.5')}
    ${ciervoNumber('secondBrowL','Longitud de la segunda luchadera izquierda','cm','Mide desde su nacimiento hasta el extremo. Se puntúa por separado.',false)}
    ${ciervoNumber('secondBrowR','Longitud de la segunda luchadera derecha','cm','Mide desde su nacimiento hasta el extremo. Se puntúa por separado.',false)}
    ${ciervoNumber('penalties','Penalizaciones (0–3)','puntos','Introduce la deducción total; se restará del resultado.',false,'0.5')}
    <div class="field-group full"><label class="field-label"><input id="centralLeft" type="checkbox" checked> Punta central izquierda presente</label><label class="field-label"><input id="centralRight" type="checkbox" checked> Punta central derecha presente</label><p class="hint">Si falta una punta central, se requiere una medición especial que esta versión todavía no automatiza.</p></div>
  `;
  $('adjustmentGroup').hidden = true;
  $('skull').addEventListener('change', () => {
    $('pivotsAdditionGroup').hidden = $('skull').value !== 'pivots_only';
    $('pivotsAddition').required = $('skull').value === 'pivots_only';
  });
}
function parseTineInput(id) {
  const raw = $(id).value.trim();
  if (!raw) return [];
  const parts = raw.split(';').map(x => x.trim()).filter(Boolean);
  const values = parts.map(x => Number(x.replace(',', '.')));
  if (values.some(x => !Number.isFinite(x) || x < 0 || x > 100)) throw new Error('Revisa las longitudes de la corona: separa las medidas con punto y coma.');
  return values;
}
function readCiervoValues() {
  const ids = ['lengthL','lengthR','browL','browR','bezL','bezR','burrL','burrR','h1L','h1R','h2L','h2R','rawWeight','points','spreadInside','crownScore','colour','pearling','tineQuality','secondBrowL','secondBrowR','penalties'];
  const values = {};
  for (const id of ids) {
    const el = $(id);
    if (!el || el.value.trim() === '') throw new Error('Completa todos los campos obligatorios de la ficha del ciervo.');
    const n = Number(el.value);
    if (!Number.isFinite(n)) throw new Error('Revisa el valor introducido en ' + id + '.');
    values[id] = n;
  }
  values.skull = $('skull').value;
  values.pivotsAddition = $('pivotsAddition').value === '' ? undefined : Number($('pivotsAddition').value);
  values.pointsCriteriaConfirmed = $('pointsCriteriaConfirmed').checked;
  values.centralLeft = $('centralLeft').checked ? 'yes' : 'no';
  values.centralRight = $('centralRight').checked ? 'yes' : 'no';
  values.crownLeft = parseTineInput('crownLeft');
  values.crownRight = parseTineInput('crownRight');
  return values;
}
function calculateCiervo(values) {
  const measurements = window.CiervoEngine.calculateMeasurements({
    lengthL: values.lengthL, lengthR: values.lengthR,
    browL: values.browL, browR: values.browR,
    bezL: values.bezL, bezR: values.bezR,
    burrL: values.burrL, burrR: values.burrR,
    h1L: values.h1L, h1R: values.h1R, h2L: values.h2L, h2R: values.h2R,
    rawWeight: values.rawWeight, skull: values.skull, pivotsAddition: values.pivotsAddition,
    points: values.points, spreadInside: values.spreadInside,
    secondBrowL: values.secondBrowL, secondBrowR: values.secondBrowR,
    centralLeft: values.centralLeft, centralRight: values.centralRight,
    pointsCriteriaConfirmed: values.pointsCriteriaConfirmed
  });
  const crown = window.CiervoEngine.assessCrown(values.crownLeft, values.crownRight, values.crownScore);
  if (crown.total < 5 && values.crownScore !== 0) throw new Error('Con menos de cinco puntas de corona de 2 cm o más, introduce 0 puntos de corona.');
  if (crown.total >= 5 && values.crownScore === 0) throw new Error('Con cinco o más puntas de corona, revisa la tabla del manual antes de introducir la puntuación.');
  const beauty = {
    colour: values.colour, pearling: values.pearling, tineQuality: values.tineQuality,
    secondBrowTines: values.secondBrowTines, crown: crown.points
  };
  const final = window.CiervoEngine.calculateFinalScore(measurements, beauty, values.penalties, crown);
  const detail = `Mediciones: ${measurements.subtotal.toFixed(2)} pts. Peso corregido: ${measurements.weight.adjustedKg.toFixed(2)} kg. Envergadura interior: ${measurements.spread.ratioPercent.toFixed(1)} % (${measurements.spread.points} pts). Corona: ${crown.total} puntas computables (${crown.counts.short} cortas, ${crown.counts.medium} medianas, ${crown.counts.long} largas), ${crown.points} pts. Segundas luchaderas: ${measurements.secondBrowScores.left + measurements.secondBrowScores.right} pts (${measurements.secondBrowScores.left} izq. + ${measurements.secondBrowScores.right} der.). Belleza total: ${final.beautyTotal} pts. Penalizaciones: −${final.penalties} pts. Total orientativo: ${final.total.toFixed(2)} pts.`;
  return { raw: measurements.subtotal, score: final.total, category: 'Estimación orientativa · no homologada', detail, measurements, final, values };
}

function renderFields(){const key=$('species').value,spec=SPECIES[key];if(key==='ciervo'){$('adjustmentGroup').hidden=true;renderCiervoFields();$('result').hidden=true;latestResult=null;return;}$('adjustmentGroup').hidden=true;$('dynamicFields').innerHTML=spec.fields.map(f=>{const cls='field-group'+(f.full?' full':'');if(f.type==='select')return '<div class="'+cls+'"><label class="field-label" for="'+f.id+'">'+f.label+'</label><select class="control" id="'+f.id+'" required>'+f.options.map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('')+'</select><p class="hint">'+f.help+'</p></div>';return '<div class="'+cls+'"><label class="field-label" for="'+f.id+'">'+f.label+' ('+f.unit+')</label><input class="control" id="'+f.id+'" type="number" inputmode="decimal" min="'+f.min+'" max="'+f.max+'" step="'+f.step+'" required><p class="hint">'+f.help+'</p></div>';}).join('');$('result').hidden=true;latestResult=null;}
function readValues(){const spec=SPECIES[$('species').value],v={};for(const f of spec.fields){const el=$(f.id);if(!el||el.value.trim()==='')throw new Error('Completa «'+f.label+'».');const n=Number(el.value);if(!Number.isFinite(n)||n<f.min||n>f.max)throw new Error('Revisa «'+f.label+'».');if(Math.abs(n/f.step-Math.round(n/f.step))>1e-7)throw new Error('«'+f.label+'» debe respetar incrementos de '+f.step+'.');v[f.id]=n;}return v;}
function calculate(event){event.preventDefault();try{if($('species').value==='ciervo'){const v=readCiervoValues(),c=calculateCiervo(v);latestResult={speciesKey:'ciervo',species:'Ciervo ibérico',values:v,raw:c.raw,adjustment:0,score:c.score,category:c.category,detail:c.detail,createdAt:new Date().toISOString()};$('resultSpecies').textContent='Ciervo ibérico';$('resultCategory').textContent=c.category;$('resultScore').innerHTML=c.score.toFixed(2).replace('.',',')+' <span>puntos estimados</span>';$('resultDetails').textContent=c.detail;$('result').hidden=false;$('result').scrollIntoView({behavior:'smooth',block:'nearest'});return;}const key=$('species').value,spec=SPECIES[key],v=readValues(),c=OTHER_SPECIES_ENGINE.calculate(key,v),detail=c.lines.join(' · ')+' | Subtotal '+c.subtotal.toFixed(2)+' · Belleza +'+c.beauty.toFixed(2)+' · Penalizaciones −'+c.penalties.toFixed(2)+' · Total '+c.total.toFixed(2)+' pts. '+c.warnings.join(' ');latestResult={speciesKey:key,species:spec.name,values:v,raw:c.subtotal,score:c.total,category:c.category,detail,breakdown:c,createdAt:new Date().toISOString()};$('resultSpecies').textContent=spec.name;$('resultCategory').textContent='Estimación orientativa · sin medalla';$('resultScore').innerHTML=c.total.toFixed(2).replace('.',',')+' <span>puntos estimados</span>';$('resultDetails').textContent=detail;$('result').hidden=false;$('result').scrollIntoView({behavior:'smooth',block:'nearest'});}catch(e){window.alert(e.message);}}
function getRecords() {
  try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function setRecords(records) { localStorage.setItem(STORAGE_KEY, JSON.stringify(records)); }
function formatDate(iso) { return new Date(iso).toLocaleString('es-ES', {dateStyle:'medium', timeStyle:'short'}); }
function renderRecords() {
  const records = getRecords();
  if (!records.length) { $('recordsList').innerHTML = '<p class="empty-state">Todavía no has guardado ninguna ficha.</p>'; return; }
  $('recordsList').innerHTML = records.slice().reverse().map(record => `<article class="record"><div><strong>${escapeHTML(record.species)} · ${escapeHTML(record.category)}</strong><small>${escapeHTML(formatDate(record.createdAt))}</small><small>${escapeHTML(record.detail)}</small></div><div class="record-actions"><span class="record-score">${Number(record.score).toFixed(1).replace('.', ',')} pts</span><button class="delete-record" type="button" data-delete="${record.id}" aria-label="Eliminar ficha">Eliminar</button></div></article>`).join('');
}
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
function saveRecord() {
  if (!latestResult) return;
  const records = getRecords();
  records.push({...latestResult, id: `${Date.now()}-${Math.random().toString(36).slice(2,8)}`});
  try { setRecords(records); renderRecords(); $('saveRecord').textContent = 'Ficha guardada'; }
  catch { window.alert('No se ha podido guardar la ficha. Comprueba el espacio disponible en el dispositivo.'); }
}
function exportRecords() {
  const records = getRecords();
  const blob = new Blob([JSON.stringify(records, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a'); link.href = url; link.download = `trofeos-hunters-${new Date().toISOString().slice(0,10)}.json`; link.click();
  URL.revokeObjectURL(url);
}

function syncSpeciesCards() {
  const selected = $('species').value;
  document.querySelectorAll('.species-card').forEach(card => {
    const active = card.dataset.species === selected;
    card.classList.toggle('is-selected', active);
    card.setAttribute('aria-pressed', String(active));
  });
}
$('speciesCards').addEventListener('click', event => {
  const card = event.target.closest('[data-species]');
  if (!card) return;
  $('species').value = card.dataset.species;
  renderFields();
  syncSpeciesCards();
  $('estimatorForm').scrollIntoView({behavior:'smooth', block:'start'});
  const firstField = $('dynamicFields').querySelector('input, select');
  if (firstField) window.setTimeout(() => firstField.focus({preventScroll:true}), 350);
});
$('species').addEventListener('change', () => { renderFields(); syncSpeciesCards(); });
$('estimatorForm').addEventListener('submit', calculate);
$('saveRecord').addEventListener('click', saveRecord);
$('exportRecords').addEventListener('click', exportRecords);
$('recordsList').addEventListener('click', event => {
  const button = event.target.closest('[data-delete]'); if (!button) return;
  if (!window.confirm('¿Eliminar esta ficha guardada en este dispositivo?')) return;
  setRecords(getRecords().filter(record => record.id !== button.dataset.delete)); renderRecords();
});
function updateConnectionState() { $('connectionState').textContent = navigator.onLine ? 'En línea' : 'Sin conexión'; }
window.addEventListener('online', updateConnectionState); window.addEventListener('offline', updateConnectionState);
renderFields(); syncSpeciesCards(); renderRecords(); updateConnectionState();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
