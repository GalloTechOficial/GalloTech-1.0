import test from 'node:test';import assert from 'node:assert/strict';import {cifrarRespaldo,descifrarRespaldo} from '../src/domain/cifrado.mjs';
const clave='Frase de prueba larga 2026!';
test('AES-GCM ida y vuelta con foto',async()=>{const x={aves:[{id:'A1'}],fotos:[{base64:'YWJj'}]};const c=await cifrarRespaldo(x,clave);assert.deepEqual(await descifrarRespaldo(c,clave),x);});
test('clave equivocada rechazada',async()=>{const c=await cifrarRespaldo({aves:[]},clave);await assert.rejects(descifrarRespaldo(c,'otra contraseña segura'),/incorrecta/);});
test('cambio en ciphertext detectado',async()=>{const c=await cifrarRespaldo({aves:[]},clave);c.datos=c.datos.slice(0,-5)+'AAAAA';await assert.rejects(descifrarRespaldo(c,clave));});
test('salt aleatorio',async()=>{const a=await cifrarRespaldo({},clave),b=await cifrarRespaldo({},clave);assert.notEqual(a.salt,b.salt);assert.notEqual(a.datos,b.datos);});
test('clave débil rechazada',async()=>await assert.rejects(cifrarRespaldo({},'123'),/12 caracteres/));
