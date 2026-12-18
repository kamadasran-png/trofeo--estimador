'use strict';

(function (root) {
  const FACTORS = Object.freeze({
    antlerLength: 0.50, browTine: 0.25, bezTine: 0.25,
    burr: 1, h1: 1, h2: 1, weight: 2, point: 1
  });

  function number(data, key, label, min = 0, max = 250) {
    const n = data[key];
    if (typeof n !== 'number' || !Number.isFinite(n) || n < min || n > max) {
      throw new Error(label + ': introduce un valor válido entre ' + min + ' y ' + max + '.');
    }
    return n;
  }

  function mean(a, b) { return (a + b) / 2; }

  function parseTines(values, label) {
    if (!Array.isArray(values) || values.some(v => typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > 100)) {
      throw new Error(label + ': revisa las longitudes separadas por comas.');
    }
    return values;
  }

  function assessCrown(left, right, score) {
    const all = parseTines(left, 'Corona izquierda').concat(parseTines(right, 'Corona derecha'));
    const qualifying = all.filter(v => v >= 2);
    const counts = {
      short: qualifying.filter(v => v <= 10).length,
      medium: qualifying.filter(v => v > 10 && v <= 15).length,
      long: qualifying.filter(v => v > 15).length
    };
    if (qualifying.length < 5) {
      if (score !== 0) throw new Error('Con menos de cinco puntas computables, la corona puntúa cero.');
      return { total: qualifying.length, counts, points: 0 };
    }
    if (typeof score !== 'number' || !Number.isFinite(score) || score < 0 || score > 10 || Math.round(score * 2) !== score * 2) {
      throw new Error('Introduce la puntuación de corona consultando la tabla del manual (0–10, pasos de 0,5).');
    }
    return { total: qualifying.length, counts, points: score };
  }

  function calculateMeasurements(data) {
    const v = {
      lengthL: number(data, 'lengthL', 'Longitud cuerna izquierda'),
      lengthR: number(data, 'lengthR', 'Longitud cuerna derecha'),
      browL: number(data, 'browL', 'Luchadera izquierda'),
      browR: number(data, 'browR', 'Luchadera derecha'),
      bezL: number(data, 'bezL', 'Punta central izquierda'),
      bezR: number(data, 'bezR', 'Punta central derecha'),
      burrL: number(data, 'burrL', 'Roseta izquierda'),
      burrR: number(data, 'burrR', 'Roseta derecha'),
      h1L: number(data, 'h1L', 'Perímetro entre luchadera y punta central izquierda'),
      h1R: number(data, 'h1R', 'Perímetro entre luchadera y punta central derecha'),
      h2L: number(data, 'h2L', 'Perímetro entre punta central y corona izquierda'),
      h2R: number(data, 'h2R', 'Perímetro entre punta central y corona derecha'),
      secondBrowL: number(data, 'secondBrowL', 'Longitud segunda luchadera izquierda', 0, 100),
      secondBrowR: number(data, 'secondBrowR', 'Longitud segunda luchadera derecha', 0, 100),
      rawWeight: number(data, 'rawWeight', 'Peso bruto', 0, 20),
      points: number(data, 'points', 'Número de puntas computables', 0, 100),
      spreadInside: number(data, 'spreadInside', 'Envergadura interior', 0, 200)
    };
    if (!Number.isInteger(v.points)) throw new Error('El número de puntas computables debe ser entero.');
    if (data.pointsCriteriaConfirmed !== true) throw new Error('Confirma que has comprobado la longitud y la anchura de la base de cada punta conforme al manual.');
    if (data.centralLeft !== 'yes' || data.centralRight !== 'yes') {
      throw new Error('La ausencia de una punta central requiere medición especial de los subtramos. Esta versión no permite estimarla automáticamente; no se calculará una puntuación incompleta.');
    }

    const corrections = {
      complete_no_jaw: -0.70,
      upper_teeth_removed: -0.50,
      frontal_only: 0
    };
    let weightCorrection;
    if (data.skull === 'pivots_only') {
      weightCorrection = number(data, 'pivotsAddition', 'Adición por pivotes', 0.15, 0.20);
    } else if (Object.prototype.hasOwnProperty.call(corrections, data.skull)) {
      weightCorrection = corrections[data.skull];
    } else {
      throw new Error('Selecciona la preparación del cráneo.');
    }
    const adjustedWeight = v.rawWeight + weightCorrection;
    if (adjustedWeight < 0) throw new Error('El peso corregido no puede ser negativo.');

    const meanLength = mean(v.lengthL, v.lengthR);
    if (meanLength <= 0) throw new Error('La longitud media de las cuernas debe ser superior a cero.');
    const ratio = v.spreadInside / meanLength * 100;
    const spreadPoints = ratio < 60 ? 0 : ratio <= 70 ? 1 : ratio <= 80 ? 2 : 3;

    const breakdown = {
      antlerLength: meanLength * FACTORS.antlerLength,
      browTines: mean(v.browL, v.browR) * FACTORS.browTine,
      bezTines: mean(v.bezL, v.bezR) * FACTORS.bezTine,
      burrs: mean(v.burrL, v.burrR) * FACTORS.burr,
      h1Left: v.h1L * FACTORS.h1,
      h1Right: v.h1R * FACTORS.h1,
      h2Left: v.h2L * FACTORS.h2,
      h2Right: v.h2R * FACTORS.h2,
      weight: adjustedWeight * FACTORS.weight,
      points: v.points * FACTORS.point,
      spread: spreadPoints
    };
    const subtotal = Object.values(breakdown).reduce((sum, n) => sum + n, 0);
    return {
      status: 'measurements_calculated', breakdown, subtotal,
      secondBrowScores: { left: v.secondBrowL > 15 ? 1 : v.secondBrowL > 10 ? 0.5 : 0, right: v.secondBrowR > 15 ? 1 : v.secondBrowR > 10 ? 0.5 : 0 },
      weight: { rawKg: v.rawWeight, correctionKg: weightCorrection, adjustedKg: adjustedWeight },
      spread: { interiorCm: v.spreadInside, ratioPercent: ratio, points: spreadPoints }
    };
  }

  function calculateFinalScore(measurements, beauty, penalties, crown) {
    if (!measurements || measurements.status !== 'measurements_calculated') throw new Error('No hay mediciones completas.');
    const limits = { colour: 2, pearling: 2, tineQuality: 2, crown: 10 };
    let beautyTotal = 0;
    for (const [key, max] of Object.entries(limits)) {
      const n = beauty[key];
      if (typeof n !== 'number' || !Number.isFinite(n) || n < 0 || n > max) {
        throw new Error('Valor de belleza incorrecto en «' + key + '» (0–' + max + ').');
      }
      beautyTotal += n;
    }
    beautyTotal += measurements.secondBrowScores.left + measurements.secondBrowScores.right;
    if (beauty.crown !== crown.points) throw new Error('La puntuación de corona no coincide con su valoración.');
    if (typeof penalties !== 'number' || !Number.isFinite(penalties) || penalties < 0 || penalties > 3) {
      throw new Error('Las penalizaciones deben estar entre 0 y 3 puntos.');
    }
    return {
      status: 'orientative_estimate',
      subtotal: measurements.subtotal,
      beautyTotal,
      beauty: { ...beauty, secondBrowTines: measurements.secondBrowScores.left + measurements.secondBrowScores.right, secondBrowScores: measurements.secondBrowScores },
      penalties,
      total: measurements.subtotal + beautyTotal - penalties,
      crown,
      officialHomologation: false
    };
  }

  root.CiervoEngine = Object.freeze({ FACTORS, calculateMeasurements, assessCrown, calculateFinalScore });
})(typeof window !== 'undefined' ? window : globalThis);
