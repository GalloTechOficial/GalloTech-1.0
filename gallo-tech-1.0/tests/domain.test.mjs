import test from 'node:test';import assert from 'node:assert/strict';import {validarConteos,validarGenealogia} from '../src/domain/validacion.mjs';
test('camada consistente',()=>assert.equal(validarConteos(10,9,8,7),true));
test('camada con nacidos mayores a fértiles',()=>assert.equal(validarConteos(10,8,9,7),false));
test('camada con negativos',()=>assert.equal(validarConteos(10,-1,0,0),false));
test('fundador sin genealogía',()=>assert.equal(validarGenealogia({id:'A',idPadre:null,idMadre:null},[]),null));
test('progenitor equivocado',()=>assert.match(validarGenealogia({id:'B',idPadre:'A',idMadre:null},[{id:'A',sexo:'H',idPadre:null,idMadre:null}]),/sexo/));
test('genealogía cíclica',()=>assert.match(validarGenealogia({id:'A',idPadre:'B',idMadre:null},[{id:'B',sexo:'M',idPadre:'A',idMadre:null}]),/ciclos/));
