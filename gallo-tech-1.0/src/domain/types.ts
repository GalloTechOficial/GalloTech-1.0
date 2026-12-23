export type Sexo = 'M'|'H';
export interface Ave { id:string; criaderoId:string; sensor:string; nombre:string; sexo:Sexo; linea:string; nacimiento:string|null; peso:number|null; estado:string; idPadre:string|null; idMadre:string|null; notas:string; fotoId:string|null; createdAt:string; updatedAt:string; deletedAt:string|null }
export interface Foto {id:string; aveId:string; path:string; mime:string; createdAt:string}
export interface RegistroLegado {aves: Array<Record<string,unknown>>; libreta?:unknown[]; crucesPlaneados?:unknown[]; evaluaciones?:unknown[]}
