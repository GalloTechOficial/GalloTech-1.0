import {Camera,CameraResultType,CameraSource} from '@capacitor/camera';
import {Filesystem,Directory} from '@capacitor/filesystem';
import {Capacitor} from '@capacitor/core';
import {database} from '../data/database';
export async function tomarFoto(aveId:string):Promise<string>{
 const image=await Camera.getPhoto({quality:70,width:1400,resultType:CameraResultType.Base64,source:CameraSource.Prompt});
 if(!image.base64String)throw new Error('No se recibió imagen.');
 const id=crypto.randomUUID(), path=`aves/${aveId}/${id}.jpeg`;
 await Filesystem.writeFile({path,data:image.base64String,directory:Directory.Data,recursive:true});
 const db=await database();
 try {await db.run('INSERT INTO fotos(id,ave_id,path,mime,created_at) VALUES(?,?,?,?,?)',[id,aveId,path,'image/jpeg',new Date().toISOString()]);await db.run('UPDATE aves SET foto_id=?,updated_at=? WHERE id=?',[id,new Date().toISOString(),aveId]);}catch(e){await Filesystem.deleteFile({path,directory:Directory.Data}).catch(()=>{});throw e;}
 return id;
}
export async function listarFotos(aveId:string):Promise<Array<{id:string;path:string;url:string;createdAt:string}>>{const db=await database();const r=await db.query('SELECT id,path,created_at as createdAt FROM fotos WHERE ave_id=? ORDER BY created_at DESC',[aveId]);return Promise.all((r.values||[]).map(async row=>{const uri=await Filesystem.getUri({path:row.path as string,directory:Directory.Data});return {id:row.id as string,path:row.path as string,url:Capacitor.convertFileSrc(uri.uri),createdAt:row.createdAt as string};}));}
export async function seleccionarFotoPrincipal(aveId:string,fotoId:string):Promise<void>{const db=await database();const f=await db.query('SELECT id FROM fotos WHERE id=? AND ave_id=?',[fotoId,aveId]);if(!f.values?.length)throw new Error('La fotografía no corresponde al ejemplar');await db.run('UPDATE aves SET foto_id=?,updated_at=? WHERE id=?',[fotoId,new Date().toISOString(),aveId]);}
export async function eliminarFoto(aveId:string,fotoId:string):Promise<void>{const db=await database();const f=await db.query('SELECT path FROM fotos WHERE id=? AND ave_id=?',[fotoId,aveId]);if(!f.values?.length)throw new Error('Fotografía inexistente');const row=await db.query('SELECT foto_id FROM aves WHERE id=?',[aveId]);const otras=await db.query('SELECT id FROM fotos WHERE ave_id=? AND id<>? ORDER BY created_at DESC LIMIT 1',[aveId,fotoId]);const siguiente=row.values?.[0]?.foto_id===fotoId?(otras.values?.[0]?.id||null):row.values?.[0]?.foto_id;await db.run('UPDATE aves SET foto_id=? WHERE id=?',[siguiente,aveId]);await db.run('DELETE FROM fotos WHERE id=? AND ave_id=?',[fotoId,aveId]);await Filesystem.deleteFile({path:f.values[0].path as string,directory:Directory.Data}).catch(()=>{});}
export async function fotoUrl(id:string|null):Promise<string|null>{if(!id)return null;const db=await database();const r=await db.query('SELECT path FROM fotos WHERE id=?',[id]);const path=r.values?.[0]?.path as string|undefined;if(!path)return null;const uri=await Filesystem.getUri({path,directory:Directory.Data});return Capacitor.convertFileSrc(uri.uri);}
