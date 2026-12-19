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


const MEASUREMENT_GUIDES = {
  general: `<details class="guide-block" open><summary>Antes de empezar · consejos generales</summary><div class="guide-content">
    <ul>
      <li><b>Herramientas:</b> cinta métrica metálica flexible, corredera, calibrador y báscula, según la medida.</li>
      <li><b>Prepara el trofeo:</b> trabaja con la pieza limpia, seca, estable y bien iluminada. No fuerces ni deformes la cinta.</li>
      <li><b>Repite:</b> toma cada medida dos veces y comprueba cualquier diferencia antes de anotarla.</li>
      <li><b>Separa lados:</b> registra derecha e izquierda por separado cuando el formulario lo solicite.</li>
      <li><b>Respeta las unidades:</b> centímetros con apreciación de 1 mm; milímetros con 0,1 mm; kilogramos con 10 g. Las valoraciones visuales se anotan en medios puntos cuando corresponda.</li>
      <li><b>No inventes:</b> si no puedes medir un dato, no lo sustituyas por cero ni por una estimación improvisada.</li>
      <li><b>Roturas:</b> en las fichas oficiales consultadas, las partes rotas se miden hasta el lugar de la fractura; no se convierten automáticamente en una penalización.</li>
    </ul>
    <p class="guide-note">Esta guía facilita la toma de datos. No acredita una homologación ni sustituye la revisión de un evaluador homologador.</p>
  </div></details>`,
  ciervo: `<details class="guide-block" open><summary>Ciervo · cómo tomar las medidas</summary><div class="guide-content"><figure class="measurement-figure"><img src="./guides/ciervo.svg" alt="Esquema técnico orientativo de medición del ciervo" loading="lazy"><figcaption>Esquema didáctico simplificado. Consulta el texto y la ficha técnica para el punto exacto de medición.</figcaption></figure>
    <h4>Longitud de las cuernas</h4><p>Apoya la cinta en el borde inferior externo de la roseta y sigue la curvatura exterior hasta el extremo de la punta de la corona que dé mayor longitud. Presiona la cinta contra la cuerna a unos 3–4 cm de la roseta e intenta no cambiar de dirección.</p>
    <h4>Luchaderas y puntas centrales</h4><p>La luchadera se mide por la cara anteroinferior desde su unión con la roseta hasta el extremo. La punta central se mide también por la cara anteroinferior, desde la bisectriz del ángulo que forma con la cuerna hasta el extremo. Si termina en horquilla, se toma la punta más larga.</p>
    <h4>Rosetas y perímetros H1/H2</h4><p>En cada roseta, busca la sección de mayor grosor y no adaptes la cinta a las rugosidades. Para H1 y H2, localiza los tramos indicados en el formulario y mide la sección más delgada de cada tramo, sin dejarte llevar por otras puntas.</p>
    <h4>Peso y envergadura</h4><p>Pesa las cuernas naturalmente unidas al cráneo, limpio y sin materia extraña. En cráneo completo sin mandíbula inferior, la ficha indica deducir 0,70 kg. La envergadura es la máxima separación interior entre las cuernas, tomada perpendicularmente al eje central.</p>
    <h4>Puntas y corona</h4><p>Cuenta como punta la que mida más de 2 cm y cuya longitud supere la anchura de su base. En caso de rotura, se considera si alcanza al menos 2 cm. Para la corona, cuenta las puntas situadas por encima de la central; mide por su parte más corta desde la bisectriz con la cuerna. Una corona necesita al menos cinco puntas computables entre ambas cuernas para puntuar.</p>
    <h4>Belleza y penalizaciones</h4><p>Color, perlado y calidad de puntas se valoran visualmente. Las segundas luchaderas se miden con el mismo criterio que las puntas centrales y se valoran individualmente. No asignes penalizaciones por intuición: consulta los defectos descritos en la ficha.</p>
    <p class="guide-note">Referencia: ficha de valoración de ciervo de la Comisión Regional de Homologación de Trofeos de Caza de Castilla-La Mancha.</p>
  </div></details>`,
  jabali: `<details class="guide-block" open><summary>Jabalí · colmillos y amoladeras</summary><div class="guide-content"><figure class="measurement-figure"><img src="./guides/jabali.svg" alt="Esquema técnico orientativo de medición del jabali" loading="lazy"><figcaption>Esquema didáctico simplificado. Consulta el texto y la ficha técnica para el punto exacto de medición.</figcaption></figure>
    <h4>Longitud de los colmillos inferiores</h4><p>Sigue la curvatura exterior desde la raíz hasta el extremo. Si el colmillo no puede separarse de la cantonera, comienza en el borde de la cantonera junto al colmillo.</p>
    <h4>Anchura de los colmillos</h4><p>Utiliza un calibrador. Busca la sección más gruesa y mide la anchura máxima, evitando crecimientos extraños o anormales. El campo se expresa en milímetros.</p>
    <h4>Perímetro de las amoladeras</h4><p>En cada amoladera, localiza el mayor perímetro y pasa la cinta sin adaptarla a las irregularidades. Evita crecimientos anómalos.</p>
    <h4>Belleza y penalizaciones</h4><p>La belleza se observa por separado en cada colmillo y cada amoladera: color, curvatura, regularidad, superficie afilada y estado de las puntas. Las penalizaciones se reservan para superficie afilada insuficiente o desproporciones muy llamativas entre las cuatro piezas.</p>
    <p class="guide-note">Referencia: ficha de valoración de jabalí de la Comisión Regional de Homologación de Trofeos de Caza de Castilla-La Mancha.</p>
  </div></details>`,
  montes: `<details class="guide-block" open><summary>Macho montés · cuernos y medrones</summary><div class="guide-content"><figure class="measurement-figure"><img src="./guides/montes.svg" alt="Esquema técnico orientativo de medición del montes" loading="lazy"><figcaption>Esquema didáctico simplificado. Consulta el texto y la ficha técnica para el punto exacto de medición.</figcaption></figure>
    <h4>Longitud de los cuernos</h4><p>Desde la base del cuerno, sigue la quilla delantera hasta el vértice de la punta. No adaptes la cinta metálica a las rugosidades. Si la punta está roma o rota, llega hasta el punto más largo que permanezca.</p>
    <h4>Perímetro basal</h4><p>Busca la sección más gruesa sobre cualquiera de los medrones del primer tercio y adapta la cinta a las rugosidades. Registra ambos lados.</p>
    <h4>Envergadura</h4><p>Mide con corredera la máxima separación exterior entre los cuernos. No confundas esta medida con la separación interior.</p>
    <h4>Medrones y edad</h4><p>Cuenta los medrones: cada uno equivale a un año según la ficha. El primero también forma la punta. Si están lisos o desgastados, compara ambos cuernos y utiliza como referencia un medrón claramente marcado; no fuerces un recuento dudoso.</p>
    <h4>Curvatura y penalizaciones</h4><p>La curvatura se clasifica por los puntos de inflexión de la forma de lira. Observa por separado color, definición de los medrones, estado de las puntas y asimetría. Para los apartados de curvatura y penalización, la ficha admite incrementos de 0,25 puntos.</p>
    <p class="guide-note">El baremo de macho montés puede depender de la zona de procedencia y de si el trofeo procede de una finca cerrada. La guía no determina por sí sola el baremo aplicable.</p>
  </div></details>`,
  gamo: `<details class="guide-block" open><summary>Gamo · cuernas y palas</summary><div class="guide-content"><figure class="measurement-figure"><img src="./guides/gamo.svg" alt="Esquema técnico orientativo de medición del gamo" loading="lazy"><figcaption>Esquema didáctico simplificado. Consulta el texto y la ficha técnica para el punto exacto de medición.</figcaption></figure>
    <h4>Longitud de la cuerna</h4><p>Sigue la curvatura exterior desde el borde inferior externo de la roseta hasta la escotadura más alta de la pala. La cinta se apoya contra la cuerna a unos 3–4 cm de la roseta y sigue una trayectoria paralela al borde exterior de la pala.</p>
    <h4>Luchaderas y palas</h4><p>La luchadera se mide por la cara anteroinferior desde su unión con la roseta hasta el extremo. La longitud de la pala va desde el inicio del ensanchamiento hasta la escotadura más alta, siguiendo la curvatura exterior. La ficha define el inicio del ensanchamiento mediante el perímetro de la estaca.</p>
    <h4>Anchura de la pala</h4><p>Busca la zona de mayor extensión, sin contar puntas ni protuberancias. Mide el contorno completo adaptando la cinta a las irregularidades; la mitad de esa medida es la anchura que se registra.</p>
    <h4>Rosetas y perímetros H1/H2</h4><p>En las rosetas, mide la sección más gruesa salvando las rugosidades. En H1 y H2, mide la sección más delgada de los tramos correspondientes. La ficha contempla reglas especiales si la pala nace muy baja o si falta la punta central.</p>
    <h4>Peso y valoración</h4><p>Pesa las cuernas naturalmente unidas al cráneo, limpio y sin materia extraña. Para cráneo completo sin mandíbula inferior, la ficha indica deducir 0,25 kg. La belleza contempla color, puntas del borde posterior de las palas, regularidad, simetría y masa.</p>
    <p class="guide-note">Las palas tienen criterios geométricos específicos. Si dudas sobre la escotadura más alta o el inicio del ensanchamiento, no improvises: consulta la ficha ilustrada.</p>
  </div></details>`,
  muflon: `<details class="guide-block" open><summary>Muflón · cuernos, tercios y anillos</summary><div class="guide-content"><figure class="measurement-figure"><img src="./guides/muflon.svg" alt="Esquema técnico orientativo de medición del muflon" loading="lazy"><figcaption>Esquema didáctico simplificado. Consulta el texto y la ficha técnica para el punto exacto de medición.</figcaption></figure>
    <h4>Longitud de los cuernos</h4><p>Parte de la quilla inferior de la base de la funda y lleva la cinta por el centro de la curvatura exterior hasta el extremo del cuerno.</p>
    <h4>Perímetros de los tres tercios</h4><p>Divide la longitud de cada cuerno en tres partes. En cada tercio busca la sección más gruesa y mide siguiendo el paralelo de los anillos. No coloques la cinta en un punto elegido solo porque resulte más cómodo.</p>
    <h4>Envergadura y separación entre puntas</h4><p>La envergadura es la máxima separación exterior del trofeo y se mide con corredera. No es la distancia entre las puntas: son medidas diferentes y no deben intercambiarse.</p>
    <h4>Curvatura, color y anillos</h4><p>La curvatura se mide con corredera en el punto donde el cuerno forma 90° con el borde del maxilar superior. El color se observa en el cuerno. Los anillos se valoran por separado en cada tercio y después se promedian.</p>
    <h4>Penalizaciones</h4><p>Observa si los cuernos son asimétricos, se dirigen hacia dentro o presentan una curvatura demasiado cerrada. Para esta última se utiliza el cociente entre envergadura y separación entre puntas, ambas medidas con corredera.</p>
    <p class="guide-note">La ficha también establece un criterio para cuernos demasiado abiertos: si el cociente de envergadura y separación entre puntas es inferior a 0,7, considera la cuerna atípica y no homologable.</p>
  </div></details>`,
  arrui: `<details class="guide-block" open><summary>Arruí · cuernos y mediciones por cuartos</summary><div class="guide-content"><figure class="measurement-figure"><img src="./guides/arrui.svg" alt="Esquema técnico orientativo de medición del arrui" loading="lazy"><figcaption>Esquema didáctico simplificado. Consulta el texto y la ficha técnica para el punto exacto de medición.</figcaption></figure>
    <h4>Longitud de los cuernos</h4><p>Sigue la curvatura exterior desde el punto más bajo de la parte anterior de la funda hasta el extremo. No adaptes la cinta a las rugosidades. La ficha no tiene en cuenta las diferencias de longitud entre ambos cuernos.</p>
    <h4>Perímetro de la base</h4><p>Mide perpendicularmente al eje del cuerno, sin incluir el borde. La sección debe formar una circunferencia, no una elipse.</p>
    <h4>Perímetros por cuartos</h4><p>Divide en cuatro la longitud del cuerno más largo. Marca esos puntos en ambos cuernos y mide la sección correspondiente en cada marca: base, primer cuarto, segundo cuarto y tercer cuarto. No dividas cada cuerno por separado.</p>
    <h4>Datos complementarios</h4><p>La ficha recoge también la máxima envergadura exterior y la máxima separación entre puntas como informaciones suplementarias. No las confundas entre sí.</p>
    <p class="guide-note">Aviso: en Castilla-La Mancha el arruí figura como especie exótica objeto de control de poblaciones. Esta ficha sirve como referencia de medición; CAZASCORE ofrece una estimación orientativa y no una homologación oficial.</p>
  </div></details>`
};
function renderMeasurementGuide() {
  const key = $('species').value;
  $('measurementGuide').innerHTML = MEASUREMENT_GUIDES.general + (MEASUREMENT_GUIDES[key] || '');
}

const $ = id => document.getElementById(id);
let latestResult = null;
const STORAGE_KEY = 'jh-trofeo-estimador-records-v1';

const FIELD_SCHEMA = {
 ciervo:[['lengthL','Longitud aproximada cuerna izquierda','cm'],['lengthR','Longitud aproximada cuerna derecha','cm'],['browL','Luchadera izquierda','cm'],['browR','Luchadera derecha','cm'],['bezL','Punta central izquierda','cm'],['bezR','Punta central derecha','cm'],['pointsL','Puntas aproximadas lado izquierdo','n'],['pointsR','Puntas aproximadas lado derecho','n'],['spread','Envergadura','cm'],['spreadType','Tipo de envergadura','select',['','No indicado'],['inside','Interior'],['outside','Exterior']],['crown','Desarrollo de corona','select',['','No apreciable'],['low','Escaso'],['medium','Medio'],['high','Amplio']],['symmetry','Simetría','select',['','No valorada'],['low','Baja'],['medium','Media'],['high','Alta']],['condition','Estado','select',['','No indicado'],['intact','Íntegro'],['broken','Rotura visible'],['damaged','Daño o deformación']]],
 jabali:[['lengthLeft','Longitud visual colmillo izquierdo','cm'],['lengthRight','Longitud visual colmillo derecho','cm'],['width','Anchura aparente','mm'],['amoladeras','Desarrollo de amoladeras','select',['','No valorado'],['low','Bajo'],['medium','Medio'],['high','Alto']],['symmetry','Simetría','select',['','No valorada'],['low','Baja'],['medium','Media'],['high','Alta']],['condition','Estado de puntas/superficie','select',['','No apreciable'],['good','Conservada'],['worn','Desgastada'],['damaged','Dañada']]],
 montes:[['lengthLeft','Longitud aproximada cuerno izquierdo','cm'],['lengthRight','Longitud aproximada cuerno derecho','cm'],['circBaseLeft','Perímetro basal izquierdo','cm'],['circBaseRight','Perímetro basal derecho','cm'],['spread','Envergadura exterior','cm'],['medrons','Medrones visibles','n'],['curvature','Curvatura','select',['','No valorada'],['low','Baja'],['medium','Media'],['high','Alta']],['symmetry','Simetría','select',['','No valorada'],['low','Baja'],['medium','Media'],['high','Alta']]],
 gamo:[['lengthLeft','Longitud cuerna izquierda','cm'],['lengthRight','Longitud cuerna derecha','cm'],['palaLengthLeft','Longitud pala izquierda','cm'],['palaLengthRight','Longitud pala derecha','cm'],['palaWidthLeft','Anchura pala izquierda','cm'],['palaWidthRight','Anchura pala derecha','cm'],['spread','Envergadura','cm'],['spreadType','Tipo de envergadura','select',['','No indicado'],['inside','Interior'],['outside','Exterior']],['brow','Desarrollo de luchaderas','select',['','No valorado'],['low','Bajo'],['medium','Medio'],['high','Alto']],['palas','Desarrollo de palas','select',['','No valorado'],['low','Bajo'],['medium','Medio'],['high','Alto']],['symmetry','Simetría','select',['','No valorada'],['low','Baja'],['medium','Media'],['high','Alta']]],
 muflon:[['lengthLeft','Longitud cuerno izquierdo','cm'],['lengthRight','Longitud cuerno derecho','cm'],['circBaseLeft','Perímetro basal izquierdo','cm'],['circBaseRight','Perímetro basal derecho','cm'],['circMidLeft','Perímetro segundo tercio izquierdo','cm'],['circMidRight','Perímetro segundo tercio derecho','cm'],['spread','Envergadura exterior','cm'],['tipGap','Separación entre puntas','cm'],['curvature','Apertura/curvatura','select',['','No valorada'],['low','Baja'],['medium','Media'],['high','Alta']],['symmetry','Simetría','select',['','No valorada'],['low','Baja'],['medium','Media'],['high','Alta']]],
 arrui:[['lengthLeft','Longitud cuerno izquierdo','cm'],['lengthRight','Longitud cuerno derecho','cm'],['baseLeft','Perímetro base izquierdo','cm'],['baseRight','Perímetro base derecho','cm'],['q1Left','Perímetro primer cuarto izquierdo','cm'],['q1Right','Perímetro primer cuarto derecho','cm'],['q2Left','Perímetro segundo cuarto izquierdo','cm'],['q2Right','Perímetro segundo cuarto derecho','cm'],['q3Left','Perímetro tercer cuarto izquierdo','cm'],['q3Right','Perímetro tercer cuarto derecho','cm'],['spread','Envergadura exterior','cm'],['tipGap','Separación entre puntas','cm']]
};
let activeFieldRecordId = null;
let currentMode = 'field';
function renderFieldMode(){
 const key=$('species').value, schema=FIELD_SCHEMA[key]||[];
 $('fieldDate').value=$('fieldDate').value||new Date().toISOString().slice(0,10);
 $('fieldDynamicFields').innerHTML=schema.map(item=>{
  const [id,label,unit]=item;
  if(unit==='select') return '<div class="field-group"><label class="field-label" for="field_'+id+'">'+label+'</label><select class="control" id="field_'+id+'">'+item.slice(3).map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('')+'</select></div>';
  return '<div class="field-group"><label class="field-label" for="field_'+id+'">'+label+(unit==='cm'?' (cm)':unit==='mm'?' (mm)': ' (aprox.)')+'</label><input class="control" id="field_'+id+'" type="number" inputmode="decimal" min="0" step="'+(unit==='n'?'1':'0.1')+'"><label class="field-status-label" for="field_status_'+id+'">Tipo de dato</label><select class="control field-status" id="field_status_'+id+'"><option value="estimated">Estimado visualmente</option><option value="measured">Medido con instrumento</option></select></div>';
 }).join('')+'<p class="hint full">Los campos numéricos de este apartado son observaciones: no se transfieren al cálculo avanzado.</p>';
}
function setMode(mode){
 currentMode=mode;
 $('fieldModePanel').hidden=mode!=='field';
 $('estimatorForm').closest('.species-panel').hidden=mode!=='advanced';
 document.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('is-active',b.dataset.mode===mode));
 $('result').hidden=true;
 if(mode==='field') renderFieldMode();
}
function saveFieldDraft(event){
 event.preventDefault();
 const key=$('species').value, schema=FIELD_SCHEMA[key]||{}, data={};
 for(const item of schema){
  const [id,,unit]=item,el=$('field_'+id); if(!el||el.value==='')continue;
  data[id]=unit==='select'?el.value:Number(el.value);
 }
 const record={id:activeFieldRecordId||('field-'+Date.now()+'-'+Math.random().toString(36).slice(2,7)),speciesKey:key,species:SPECIES[key].name,category:'Ficha de campo',status:'field_saved',createdAt:new Date().toISOString(),fieldCapture:{date:$('fieldDate').value,reference:$('fieldReference').value.trim(),location:$('fieldLocation').value.trim(),notes:$('fieldNotes').value.trim(),data,dataStatus:Object.fromEntries(Object.keys(data).map(k=>{const status=$('field_status_'+k);return [k,status?status.value:'observed'];}))},advancedSessions:[]};
 const records=getRecords(),idx=records.findIndex(r=>r.id===record.id);
 if(idx>=0){
  const previous=records[idx];
  previous.fieldRevisions=previous.fieldRevisions||[];
  previous.fieldRevisions.push({savedAt:new Date().toISOString(),fieldCapture:record.fieldCapture});
  previous.updatedAt=new Date().toISOString();
  if(!previous.advancedSessions)previous.advancedSessions=[];
 }else records.push(record);
 try{setRecords(records);activeFieldRecordId=record.id;renderRecords();window.alert('Ficha de campo guardada. Puedes completarla más adelante en modo avanzado.');}
 catch(e){window.alert('No se ha podido guardar la ficha. Comprueba el espacio disponible.');}
}
function loadFieldRecord(id){
 const record=getRecords().find(r=>r.id===id);if(!record||!record.fieldCapture)return;
 const capture=(record.fieldRevisions&&record.fieldRevisions.length)?record.fieldRevisions[record.fieldRevisions.length-1].fieldCapture:record.fieldCapture;
 openSpecies(record.speciesKey);activeFieldRecordId=id;setMode('field');
 $('fieldDate').value=capture.date||'';$('fieldReference').value=capture.reference||'';$('fieldLocation').value=capture.location||'';$('fieldNotes').value=capture.notes||'';
 for(const [k,v] of Object.entries(capture.data||{})){const el=$('field_'+k);if(el)el.value=v;const status=$('field_status_'+k);if(status)status.value=(capture.dataStatus||{})[k]||'estimated';}
}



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

function renderFields(){renderFieldMode();const key=$('species').value,spec=SPECIES[key];if(key==='ciervo'){$('adjustmentGroup').hidden=true;renderCiervoFields();renderMeasurementGuide();$('result').hidden=true;latestResult=null;return;}$('adjustmentGroup').hidden=true;$('dynamicFields').innerHTML=spec.fields.map(f=>{const cls='field-group'+(f.full?' full':'');if(f.type==='select')return '<div class="'+cls+'"><label class="field-label" for="'+f.id+'">'+f.label+'</label><select class="control" id="'+f.id+'" required>'+f.options.map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('')+'</select><p class="hint">'+f.help+'</p></div>';return '<div class="'+cls+'"><label class="field-label" for="'+f.id+'">'+f.label+' ('+f.unit+')</label><input class="control" id="'+f.id+'" type="number" inputmode="decimal" min="'+f.min+'" max="'+f.max+'" step="'+f.step+'" required><p class="hint">'+f.help+'</p></div>';}).join('');renderMeasurementGuide();$('result').hidden=true;latestResult=null;}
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
  $('recordsList').innerHTML = records.slice().reverse().map(record => `<article class="record"><div><strong>${escapeHTML(record.species)} · ${escapeHTML(record.category||'Ficha')}</strong><small>${escapeHTML(formatDate(record.createdAt))}</small><small>${escapeHTML(record.detail||record.fieldCapture?.notes||'Sin resultado técnico. '+(record.fieldCapture?.location||''))}</small>${record.fieldCapture?'<button type="button" class="text-button" data-open-field="'+record.id+'">Continuar ficha →</button>':''}</div><div class="record-actions">${Number.isFinite(Number(record.score))&&record.score!==undefined?'<span class="record-score">'+Number(record.score).toFixed(1).replace('.', ',')+' pts</span>':'<span class="record-score">Campo</span>'}<button class="delete-record" type="button" data-delete="${record.id}" aria-label="Eliminar ficha">Eliminar</button></div></article>`).join('');
}
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
function saveRecord() {
  if (!latestResult) return;
  const records = getRecords();
  if (activeFieldRecordId) {
    const idx = records.findIndex(r => r.id === activeFieldRecordId);
    if (idx >= 0) {
      const old = records[idx];
      old.advancedSessions = old.advancedSessions || [];
      old.advancedSessions.push({...latestResult, createdAt:new Date().toISOString(), status:'advanced_complete'});
      old.status = 'advanced_complete'; old.score = latestResult.score; old.category = latestResult.category; old.detail = latestResult.detail; old.createdAt = new Date().toISOString();
      try { setRecords(records); renderRecords(); $('saveRecord').textContent = 'Medición avanzada guardada'; return; }
      catch { window.alert('No se ha podido guardar la medición.'); return; }
    }
  }
  records.push({...latestResult, id: `${Date.now()}-${Math.random().toString(36).slice(2,8)}`, status:'advanced_complete', advancedSessions:[]});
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
function showView(name) {
  const views = {home:'homeView',species:'speciesView',detail:'detailView',records:'recordsView'};
  Object.entries(views).forEach(([key,id]) => { $(id).hidden = key !== name; });
  document.querySelectorAll('[data-nav]').forEach(button => button.classList.toggle('active', button.dataset.nav === (name === 'detail' ? 'species' : name)));
  window.scrollTo({top:0,behavior:'smooth'});
}
function openSpecies(key) {
  if (!SPECIES[key]) return;
  activeFieldRecordId = null;
  $('species').value = key;
  $('fieldReference').value = ''; $('fieldLocation').value = ''; $('fieldNotes').value = '';
  $('fieldDate').value = new Date().toISOString().slice(0,10);
  renderFields();
  syncSpeciesCards();
  $('detailSpeciesName').textContent = SPECIES[key].name;
  $('detailSpeciesIntro').textContent = 'Mediciones, consejos y guía práctica para '+SPECIES[key].name.toLowerCase()+'.';
  $('result').hidden = true;
  setMode('field');
  showView('detail');
  history.replaceState(null,'','#especies/'+key);
}
document.addEventListener('click', event => {
  const card = event.target.closest('[data-species]');
  if (card) { openSpecies(card.dataset.species); return; }
  const go = event.target.closest('[data-go]');
  if (go) { showView(go.dataset.go === 'home' ? 'home' : go.dataset.go === 'species' ? 'species' : 'records'); history.replaceState(null,'','#'+go.dataset.go); return; }
  const nav = event.target.closest('[data-nav]');
  if (nav) { showView(nav.dataset.nav); history.replaceState(null,'','#'+nav.dataset.nav); }
});
window.addEventListener('hashchange', () => {
  const match = location.hash.match(/^#especies\/(ciervo|jabali|montes|gamo|muflon|arrui)$/);
  if (match) openSpecies(match[1]);
  else if (location.hash === '#records') showView('records');
  else if (location.hash === '#species') showView('species');
  else showView('home');
});
$('species').addEventListener('change', () => { renderFields(); syncSpeciesCards(); });
$('estimatorForm').addEventListener('submit', calculate);
$('fieldModeForm').addEventListener('submit', saveFieldDraft);
document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
$('saveRecord').addEventListener('click', saveRecord);
$('exportRecords').addEventListener('click', exportRecords);
$('recordsList').addEventListener('click', event => {
  const open=event.target.closest('[data-open-field]');if(open){loadFieldRecord(open.dataset.openField);return;}
  const button = event.target.closest('[data-delete]'); if (!button) return;
  if (!window.confirm('¿Eliminar esta ficha guardada en este dispositivo?')) return;
  setRecords(getRecords().filter(record => record.id !== button.dataset.delete)); renderRecords();
});
function updateConnectionState() { $('connectionState').textContent = navigator.onLine ? 'En línea' : 'Sin conexión'; }
window.addEventListener('online', updateConnectionState); window.addEventListener('offline', updateConnectionState);
renderFields(); syncSpeciesCards(); renderRecords(); updateConnectionState();
const splash = document.getElementById('appSplash');
if (splash) { const dismissSplash = () => window.setTimeout(() => splash.classList.add('is-leaving'), 650); if (document.readyState === 'complete') dismissSplash(); else window.addEventListener('load', dismissSplash, {once:true}); }
const initialMatch = location.hash.match(/^#especies\/(ciervo|jabali|montes|gamo|muflon|arrui)$/);
if(initialMatch) openSpecies(initialMatch[1]); else if(location.hash==='#records') showView('records'); else if(location.hash==='#species') showView('species'); else showView('home');
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
