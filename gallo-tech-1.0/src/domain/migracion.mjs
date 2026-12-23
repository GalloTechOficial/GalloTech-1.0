import {validarConteos,validarGenealogia} from './validacion.mjs';
const arr=(x)=>Array.isArray(x)?x:[];
export function prepararMigracion(entrada,{uuid=()=>crypto.randomUUID(),ahora=new Date().toISOString()}={}){
 const origen=entrada?.data?.aves?entrada.data:entrada;
 if(!origen||!Array.isArray(origen.aves))throw new Error('Respaldo inválido: falta aves');
 const avisos=[],errores=[],mapa=new Map(),sensores=new Set();
 for(const a of origen.aves){if(!a||typeof a.id!=='string'||!a.id.trim()){errores.push('Ave sin ID');continue;}if(mapa.has(a.id)){errores.push('ID duplicado: '+a.id);continue;}mapa.set(a.id,uuid());}
 const aves=[];
 for(const a of origen.aves){if(!a||!mapa.has(a.id)||aves.some(x=>x.legacyId===a.id))continue;
 const sensor=String(a.sensor||'').trim().toUpperCase();if(!sensor||sensores.has(sensor)){errores.push('Sensor vacío o duplicado: '+a.id);continue;}sensores.add(sensor);
 if(!['M','H'].includes(a.sexo)){errores.push('Sexo inválido: '+a.id);continue;}
 const idPadre=a.idPadre?mapa.get(a.idPadre):null,idMadre=a.idMadre?mapa.get(a.idMadre):null;
 if(a.idPadre&&!idPadre)errores.push('Padre ausente para '+a.id);if(a.idMadre&&!idMadre)errores.push('Madre ausente para '+a.id);
 aves.push({legacyId:a.id,id:mapa.get(a.id),criaderoId:'local',sensor,nombre:String(a.nombre||'Sin nombre'),sexo:a.sexo,linea:String(a.linea||'No registrada'),nacimiento:a.nacimiento||null,peso:Number.isFinite(Number(a.peso))&&a.peso!==null?Number(a.peso):null,estado:String(a.estado||'Activo'),idPadre:idPadre||null,idMadre:idMadre||null,notas:String(a.notas||''),fotoId:null,createdAt:ahora,updatedAt:ahora,deletedAt:null});
 }
 const validas=aves.map(({legacyId,...a})=>a);for(const a of validas){const err=validarGenealogia(a,validas);if(err)errores.push(a.sensor+': '+err);}
 const camadas=arr(origen.libreta).map(x=>({id:uuid(),criaderoId:'local',galloId:mapa.get(x.idGallo)||null,gallinaId:mapa.get(x.idGallina)||null,fecha:String(x.fecha||''),puestos:Number(x.puestos),fertiles:Number(x.fertiles),nacidos:Number(x.nacidos),vivos:Number(x.vivos),notas:String(x.notas||'')}));
 for(const c of camadas)if(!validarConteos(c.puestos,c.fertiles,c.nacidos,c.vivos))errores.push('Camada con conteos inválidos: '+c.fecha);
 const cruces=arr(origen.crucesPlaneados).map(x=>({id:uuid(),galloId:mapa.get(x.idGallo)||null,gallinaId:mapa.get(x.idGallina)||null,fecha:String(x.fecha||''),f:Number(x.f)||0,objetivo:String(x.objetivo||'')}));
 const evaluaciones=arr(origen.evaluaciones).map(x=>({id:uuid(),aveId:mapa.get(x.idAve)||null,etapa:String(x.etapa||''),uniformidad:String(x.uniformidad||''),decision:String(x.decision||''),notas:String(x.notas||''),fecha:String(x.fecha||'')}));
 for(const [tipo,rows,keys] of [['camada',camadas,['galloId','gallinaId']],['cruce',cruces,['galloId','gallinaId']],['evaluación',evaluaciones,['aveId']]])for(const x of rows)for(const k of keys)if(!x[k])errores.push(tipo+' con referencia ausente: '+k);
 return {apto:errores.length===0,errores,avisos,aves:validas,camadas,cruces,evaluaciones,resumen:{aves:validas.length,camadas:camadas.length,cruces:cruces.length,evaluaciones:evaluaciones.length}};
}
