import {validarGenealogia} from '../domain/validacion.mjs';
import {database} from './database';
import type {Ave} from '../domain/types';
const columns = 'id,criadero_id as criaderoId,sensor,nombre,sexo,linea,nacimiento,peso,estado,padre_id as idPadre,madre_id as idMadre,notas,foto_id as fotoId,created_at as createdAt,updated_at as updatedAt,deleted_at as deletedAt';
export async function listarAves():Promise<Ave[]>{const db=await database();const res=await db.query(`SELECT ${columns} FROM aves WHERE deleted_at IS NULL ORDER BY nombre`);return (res.values||[]) as Ave[];}
export async function guardarAve(a:Ave):Promise<void>{
 const db=await database();
 if(!a.nombre.trim()||!a.sensor.trim()||!a.linea.trim())throw new Error('Nombre, anillo y línea son obligatorios.');
 const error=validarGenealogia(a,await listarAves()); if(error)throw new Error(error);
 await db.run(`INSERT INTO aves (id,criadero_id,sensor,nombre,sexo,linea,nacimiento,peso,estado,padre_id,madre_id,notas,foto_id,created_at,updated_at,deleted_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET sensor=excluded.sensor,nombre=excluded.nombre,sexo=excluded.sexo,linea=excluded.linea,nacimiento=excluded.nacimiento,peso=excluded.peso,estado=excluded.estado,padre_id=excluded.padre_id,madre_id=excluded.madre_id,notas=excluded.notas,foto_id=excluded.foto_id,updated_at=excluded.updated_at,deleted_at=excluded.deleted_at`,[a.id,a.criaderoId,a.sensor,a.nombre,a.sexo,a.linea,a.nacimiento,a.peso,a.estado,a.idPadre,a.idMadre,a.notas,a.fotoId,a.createdAt,a.updatedAt,a.deletedAt]);
 await db.run('INSERT INTO cambios (id,entidad,entidad_id,operacion,fecha) VALUES (?,?,?,?,?)',[crypto.randomUUID(),'ave',a.id,'guardar',a.updatedAt]);
}

export async function retirarAve(id:string):Promise<void>{const db=await database();const ahora=new Date().toISOString();await db.run('UPDATE aves SET deleted_at=?,estado=?,updated_at=? WHERE id=?',[ahora,'Retirado',ahora,id]);await db.run('INSERT INTO cambios(id,entidad,entidad_id,operacion,fecha) VALUES (?,?,?,?,?)',[crypto.randomUUID(),'ave',id,'retirar',ahora]);}
