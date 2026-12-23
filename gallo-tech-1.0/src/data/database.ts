import { Capacitor } from '@capacitor/core';
import { CapacitorSQLite, SQLiteConnection, type SQLiteDBConnection } from '@capacitor-community/sqlite';
import { SCHEMA } from './schema';
let db:SQLiteDBConnection|undefined;
export async function database():Promise<SQLiteDBConnection>{
 if(db) return db;
 if(!Capacitor.isNativePlatform()) throw new Error('La base de datos SQLite requiere Android o iOS. Utiliza una compilación móvil.');
 const connection = new SQLiteConnection(CapacitorSQLite);
 const exists = await connection.isConnection('gallotech',false);
 const candidate = exists.result ? await connection.retrieveConnection('gallotech',false) : await connection.createConnection('gallotech',false,'no-encryption',1,false);
 await candidate.open();
 await candidate.execute('PRAGMA foreign_keys = ON;');
 for(const statement of SCHEMA) await candidate.execute(statement+';');
 await candidate.run('INSERT OR IGNORE INTO criaderos (id,nombre) VALUES (?,?)',['local','Mi Palenque']);
 db=candidate; return candidate;
}
