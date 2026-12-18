'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const c={};vm.createContext(c);vm.runInContext(fs.readFileSync(__dirname+'/other-species-engine.js','utf8')+';globalThis.e=OTHER_SPECIES_ENGINE;',c);const e=c.e;
for(const k of ['jabali','montes','gamo','muflon','arrui'])assert.ok(e.fields[k].length);
const j=e.calculate('jabali',{lengthLeft:10,lengthRight:12,widthLeft:20,widthRight:20,amoladeraLeft:5,amoladeraRight:5,beautyTusks:1,beautyAmoladeras:2,penaltySurface:0,penaltyAsymmetry:0});assert.equal(j.subtotal,28);
const a=e.calculate('arrui',{lengthLeft:50,lengthRight:50,baseLeft:20,baseRight:18,q1Left:15,q1Right:15,q2Left:14,q2Right:14,q3Left:12,q3Right:12,spread:60,tipGap:30});assert.equal(a.subtotal,200);assert.equal(a.officialHomologation,false);console.log('OK');