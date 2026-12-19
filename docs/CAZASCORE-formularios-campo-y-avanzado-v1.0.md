# CAZASCORE · Diseño funcional de formularios v1.0

Estado: propuesta funcional consolidada para revisión antes de implementar interfaz y persistencia.
Alcance: seis especies, dos modalidades por especie y una ficha evolutiva.
Restricción: no modificar los motores de cálculo ni sus baremos en esta fase.

## 1. Modelo de ficha evolutiva

Cada trofeo tiene un único identificador estable y una especie. La ficha contiene:
- Identificación: especie, fecha, localidad/coto (texto opcional), observaciones y fotografías (opcionales).
- Una captura de datos de campo, inmutable una vez guardada; se permiten correcciones mediante una nueva revisión que conserva el valor anterior.
- Una o varias sesiones de medición avanzada, con fecha, autor opcional y estado de cada dato.
- Resultados asociados a la versión exacta de datos que los produjo; nunca se recalcula una medición histórica al editar otra versión.
- Estados de dato: `measured` (medido), `estimated` (estimado visualmente), `pending` (pendiente), `not_applicable` (no aplicable). Un cero solo es válido si es una medición real.
- Estados de ficha: `field_draft`, `field_saved`, `advanced_in_progress`, `advanced_complete`.
- El modo campo permite guardar aunque falten datos. No fuerza un resultado numérico si el motor no admite datos parciales.

## 2. Identificación común

Campos comunes: especie (obligatoria, preseleccionada), fecha (por defecto hoy, editable), localidad/coto (opcional), referencia/nombre de la pieza (opcional), observaciones (opcional), fotografías (opcional). No solicitar coordenadas ni ubicación precisa por defecto.

## 3. Modo campo: formularios breves

Los campos de campo son observacionales y no se conectan directamente al cálculo técnico salvo que se confirme que comparten definición, unidad y criterio. Todo dato de longitud se marca estimado o medido. Las opciones de lado son izquierda/derecha según la orientación anatómica del animal.

### Ciervo
- Longitud aproximada de cuerna izquierda y derecha (cm).
- Luchadera izquierda/derecha (cm, opcional).
- Punta central izquierda/derecha (cm, opcional).
- Número aproximado de puntas por lado (entero, opcional).
- Envergadura: valor (cm) y tipo explícito: interior/exterior (no intercambiables).
- Desarrollo de corona: escaso/medio/amplio/no apreciable.
- Simetría: baja/media/alta.
- Estado: íntegro/rotura visible/daño o deformación.
- Observaciones.

### Jabalí
- Longitud visual estimada de colmillo izquierdo/derecho (cm, opcional).
- Anchura aparente de colmillos (mm, opcional; no sustituye calibrador).
- Desarrollo de amoladeras: bajo/medio/alto.
- Simetría: baja/media/alta.
- Estado de puntas y superficie afilada: conservada/desgastada/dañada/no apreciable.
- Observaciones.

### Macho montés
- Longitud aproximada de cuerno izquierdo/derecho (cm).
- Perímetro basal aproximado (cm, opcional).
- Envergadura exterior aproximada (cm, opcional).
- Medrones visibles (entero aproximado, opcional).
- Curvatura aparente: baja/media/alta.
- Simetría y estado de puntas.
- Observaciones.

### Gamo
- Longitud aproximada de cuerna izquierda/derecha (cm).
- Longitud y anchura aproximada de pala izquierda/derecha (cm, opcional).
- Desarrollo de luchaderas: bajo/medio/alto.
- Envergadura (cm, indicando interior/exterior si se conoce).
- Desarrollo de palas: bajo/medio/alto.
- Simetría y estado de palas/puntas.
- Observaciones.

### Muflón
- Longitud aproximada de cuerno izquierdo/derecho (cm).
- Perímetro basal aproximado izquierdo/derecho (cm, opcional).
- Desarrollo visual por tercios: primer/segundo/tercer tercio (bajo/medio/alto).
- Envergadura exterior aproximada (cm, opcional).
- Separación entre puntas (cm, opcional).
- Apertura/curvatura aparente: baja/media/alta.
- Simetría y estado de puntas.
- Observaciones.

### Arruí
- Longitud aproximada de cuerno izquierdo/derecho (cm).
- Perímetro basal aproximado izquierdo/derecho (cm, opcional).
- Desarrollo visual por cuartos: base/1.º/2.º/3.º (bajo/medio/alto).
- Envergadura exterior aproximada (cm, opcional).
- Separación entre puntas (cm, opcional).
- Simetría y estado de puntas.
- Observaciones.

## 4. Modo avanzado: formularios técnicos

Se conservan los campos que actualmente espera cada motor. La interfaz debe mostrar unidad, lado, ayuda contextual, límites e incrementos definidos por el motor. Los campos visuales de belleza/penalización se agrupan aparte de las mediciones físicas.

### Ciervo (CiervoEngine)
- Longitudes: `lengthL`, `lengthR` (cm).
- Luchaderas: `browL`, `browR` (cm).
- Puntas centrales: `bezL`, `bezR` (cm).
- Rosetas: `burrL`, `burrR` (cm).
- Perímetros H1: `h1L`, `h1R` (cm); H2: `h2L`, `h2R` (cm).
- Segundas luchaderas: `secondBrowL`, `secondBrowR` (cm).
- Peso bruto: `rawWeight` (kg); preparación `skull`; adición de pivotes `pivotsAddition` (kg cuando corresponda).
- Puntas computables: `points` (entero) y confirmación `pointsCriteriaConfirmed`.
- Envergadura interior: `spreadInside` (cm).
- Corona: listas de longitudes `crownLeft`, `crownRight` (cm) y puntuación manual `crownScore` (0–10, pasos 0,5).
- Belleza: color, perlado, calidad de puntas; penalizaciones.
- Presencia de punta central izquierda/derecha.
- Bloqueo actual: el motor no calcula si falta una punta central porque no implementa medición especial de subtramos.

### Jabalí (OTHER_SPECIES_ENGINE)
- `lengthLeft`, `lengthRight` (cm): longitud de colmillos inferiores.
- `widthLeft`, `widthRight` (mm): anchura máxima.
- `amoladeraLeft`, `amoladeraRight` (cm): perímetros.
- Belleza: `beautyTusks` (0–2), `beautyAmoladeras` (0–3).
- Penalizaciones: `penaltySurface` (0–3), `penaltyAsymmetry` (0–7).

### Macho montés (OTHER_SPECIES_ENGINE)
- `lengthLeft`, `lengthRight` (cm).
- `circBaseLeft`, `circBaseRight` (cm).
- `spread` (cm): envergadura exterior.
- `medrons` (entero).
- `curvature` (escala 0–5).
- Penalizaciones: `penaltyNoColour` (0–1), `penaltyMedrons` (0–1), `penaltyTips` (0–1), `penaltyAsymmetry` (0–4).

### Gamo (OTHER_SPECIES_ENGINE)
- `lengthLeft`, `lengthRight` (cm): longitud de cuernas.
- `browLeft`, `browRight` (cm): luchaderas.
- `palaLengthLeft`, `palaLengthRight` (cm).
- `palaWidthLeft`, `palaWidthRight` (cm).
- `rosetteLeft`, `rosetteRight` (cm).
- `h1Left`, `h1Right`, `h2Left`, `h2Right` (cm).
- `weight` (kg): el motor resta 0,25 kg.
- `insideSpread` (cm).
- Belleza: `colour` (0–2), `palaTips` (0–6), `regularity` (0–2), `massBeauty` (0–3).
- Penalizaciones: `penaltyPalaShape` (0–10), `penaltyEdge` (0–2), `penaltyIrregularity` (0–6).

### Muflón (OTHER_SPECIES_ENGINE)
- `lengthLeft`, `lengthRight` (cm).
- Perímetros `circ1Left/Right`, `circ2Left/Right`, `circ3Left/Right` (cm).
- `spread` (cm): envergadura exterior.
- `tipGap` (cm): separación entre puntas.
- `curveDiameter` (cm): diámetro exterior a 90°.
- Belleza: `colour` (1–3), `rings1`, `rings2`, `rings3` (1–3).
- Penalizaciones: `penaltyAsymmetry` (0–2), `penaltyClosed` (0–3).

### Arruí (OTHER_SPECIES_ENGINE)
- `lengthLeft`, `lengthRight` (cm).
- Perímetros `baseLeft/Right`, `q1Left/Right`, `q2Left/Right`, `q3Left/Right` (cm).
- `spread` (cm): envergadura exterior complementaria.
- `tipGap` (cm): separación entre puntas complementaria.
- El motor actual no incluye belleza ni penalizaciones para arruí.

## 5. Reglas de validación y experiencia

- Modo campo: ningún campo de medición es obligatorio salvo la identificación de especie; el guardado debe aceptar formularios parciales.
- Modo avanzado: los campos requeridos para ejecutar el motor son obligatorios; los opcionales deben declararse como tales y no convertirse en cero automáticamente.
- Validación numérica: respetar límites e incrementos existentes en definiciones de motor. Mostrar unidades junto a cada campo.
- Medida estimada y medida tomada con instrumento deben quedar diferenciadas.
- Envergadura interior y exterior siempre son campos separados.
- Cada medida bilateral se guarda por lado; nunca se promedian al capturar.
- No permitir que el usuario interprete una aproximación visual como medida técnica.
- Guardar borrador local y permitir continuar posteriormente.
- La puntuación solo aparece si el conjunto de datos satisface las reglas actuales del motor.
- Todo resultado debe mostrar claramente «estimación orientativa; no homologación oficial».

## 6. Auditoría previa a implementación (bloqueos detectados)

1. El formulario visible actual de ciervo utiliza una estructura antigua y no coincide con los nombres/contrato del `CiervoEngine`; la integración debe corregirse en una fase separada y probada.
2. En gamo, el motor declara el campo `weight`, mientras la documentación anterior y el texto de formulario deben revisarse para evitar discrepancias.
3. El motor de arruí suma perímetros y longitudes con una regla propia experimental; no debe presentarse como baremo oficial.
4. Los formularios de campo no pueden reutilizar automáticamente valores estimados como entradas técnicas. El usuario debe confirmar cada conversión o volver a medir.
5. Los criterios regionales, límites y escalas de belleza/penalización deben contrastarse con la ficha técnica vigente antes de afirmar que son baremos oficiales.

## 7. Secuencia de implementación

1. Aprobar esta especificación funcional.
2. Implementar modelo de ficha y revisiones con compatibilidad de exportación.
3. Implementar seis formularios de campo y guardado parcial.
4. Implementar seis formularios avanzados vinculados a la misma ficha.
5. Corregir integración de interfaz con motores, sin alterar fórmulas.
6. Ejecutar pruebas de regresión de ambos motores y pruebas de flujo en seis especies.
7. Revisar móvil, escritorio y funcionamiento offline.

## 8. Límite de alcance

Esta especificación no autoriza modificar fórmulas, coeficientes, baremos, tablas ni criterios biológicos. Cualquier modificación del cálculo se documentará y solicitará por separado.
