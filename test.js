const assert=require('node:assert/strict');
const {FICHAS}=require('./fichas.js');
const {normalize,selectCards}=require('./app.js');
assert.equal(FICHAS.length,30);
assert.equal(new Set(FICHAS.map(f=>f.marco+'-'+f.id)).size,30);
for(const marco of ['OWASP','ISO','CMMI'])assert.equal(selectCards(FICHAS,'',marco).length,10);
for(const f of FICHAS){
 assert.ok(f.referencia&&f.objetivo&&f.evidencias.length===3&&f.prueba&&f.riesgo);
 assert.deepEqual(selectCards(FICHAS,'',f.marco,f.marco+'-'+f.id),[f]);
}
assert.ok(selectCards(FICHAS,'INYECCION SQL').some(f=>f.id==='A05'));
assert.ok(selectCards(FICHAS,'A05:2025').some(f=>f.id==='A05'));
assert.ok(selectCards(FICHAS,'ANF','ISO').some(f=>f.id==='8.3'));
assert.ok(selectCards(FICHAS,'gestión de configuración','CMMI').some(f=>f.id==='CM'));
assert.equal(selectCards(FICHAS,'xyz987654').length,0);
assert.equal(normalize('Criptografía'),'criptografia');
console.log('OK: 30 fichas, 150 campos, 30 entradas de índice, filtros y búsquedas.');
