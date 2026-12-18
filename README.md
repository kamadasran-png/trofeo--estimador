# Trofeo Estimador — Peña Jabalí Hunters

PWA estática en español para estimaciones orientativas de trofeos de caza mayor.

## Ejecutar localmente

Los service workers no funcionan desde `file://`. Para probar la app, sirve la carpeta con un servidor HTTP local:

```bash
python -m http.server 8000
```

Abre después `http://localhost:8000`.

## Publicación

La aplicación se publica mediante GitHub Pages desde la rama `main`. El service worker precarga el motor de ciervo y los recursos de la aplicación para su uso offline tras la primera visita online.

## Alcance

- **Ciervo ibérico:** motor de cálculo específico, con mediciones separadas por cuerna, factores de valoración, correcciones de peso según preparación del cráneo, envergadura interior, puntas computables, corona y valoración manual de belleza y penalizaciones.
- **Otras cinco especies:** mantienen sus formularios y cálculos experimentales anteriores; no se han modificado sus fórmulas.
- Historial local mediante `localStorage` y exportación JSON.
- Sin servidor, cuentas ni sincronización.

## Motor del ciervo

El código está separado en `ciervo-engine.js`. El formulario específico se construye desde `app.js`.

La valoración de corona registra por separado las longitudes de las puntas de ambas coronas y calcula el recuento por clases. La puntuación se introduce manualmente consultando la tabla del manual técnico, ya que requiere cruzar el total de puntas con las clases de longitud y valorar la simetría/estética.

La aplicación bloquea el cálculo si falta una punta central, porque la medición especial de los subtramos no está implementada en esta versión.

## Pruebas

Con Node.js instalado:

```bash
node ciervo-engine.test.js
```

## Aviso técnico

El resultado del ciervo es una **estimación orientativa**, no una homologación CIC ni una homologación oficial española. La tabla de corona se consulta manualmente. La aplicación no asigna automáticamente una medalla oficial. Para homologar un trofeo debe intervenir un evaluador homologador acreditado.

Las demás especies continúan mostrando índices experimentales y no deben interpretarse como puntuaciones oficiales.
