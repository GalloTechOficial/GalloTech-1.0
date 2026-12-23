// Núcleo portable: respaldo autocontenido, fotos codificadas como base64 y huellas SHA-256.
const bytes=s=>new TextEncoder().encode(s);
const hex=a=>Array.from(new Uint8Array(a),x=>x.toString(16).padStart(2,'0')).join('');
async function hash(text){return hex(await crypto.subtle.digest('SHA-256',bytes(text)));}
export async function crearRespaldo({datos,fotos=[],fecha=new Date().toISOString()}){
 if(!datos||!Array.isArray(datos.aves))throw new Error('Datos inválidos');
 const payload={formato:'gallotech-backup',version:1,fecha,datos,fotos};const contenido=JSON.stringify(payload);
 return {...payload,sha256:await hash(contenido)};
}
export async function verificarRespaldo(p){if(!p||p.formato!=='gallotech-backup'||p.version!==1||!Array.isArray(p.datos?.aves)||!Array.isArray(p.fotos)||typeof p.sha256!=='string')return {valido:false,motivo:'Estructura inválida'};
 const {sha256,...base}=p;const calculado=await hash(JSON.stringify(base));return calculado===sha256?{valido:true,motivo:'Integridad correcta'}:{valido:false,motivo:'Respaldo modificado o corrupto'};}
export async function planRestauracion(p,existentes=0){const v=await verificarRespaldo(p);if(!v.valido)throw new Error(v.motivo);return {modo:existentes?'reemplazo con confirmación y copia previa':'instalación vacía',aves:p.datos.aves.length,fotos:p.fotos.length,requiereConfirmacion:existentes>0};}
