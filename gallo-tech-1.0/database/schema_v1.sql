-- Gallo Tech 1.0: esquema inicial SQLite
PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS criaderos (id TEXT PRIMARY KEY, nombre TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS aves (id TEXT PRIMARY KEY, criadero_id TEXT NOT NULL REFERENCES criaderos(id), sensor TEXT NOT NULL, nombre TEXT NOT NULL, sexo TEXT NOT NULL CHECK(sexo IN ('M','H')), linea TEXT NOT NULL, nacimiento TEXT, peso REAL, estado TEXT NOT NULL, padre_id TEXT REFERENCES aves(id) ON DELETE RESTRICT, madre_id TEXT REFERENCES aves(id) ON DELETE RESTRICT, notas TEXT NOT NULL DEFAULT '', foto_id TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, deleted_at TEXT, UNIQUE(criadero_id,sensor));
CREATE TABLE IF NOT EXISTS fotos (id TEXT PRIMARY KEY, ave_id TEXT NOT NULL REFERENCES aves(id) ON DELETE RESTRICT, path TEXT NOT NULL, mime TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS camadas (id TEXT PRIMARY KEY, criadero_id TEXT NOT NULL REFERENCES criaderos(id), gallo_id TEXT REFERENCES aves(id), gallina_id TEXT REFERENCES aves(id), fecha TEXT NOT NULL, puestos INTEGER NOT NULL CHECK(puestos>=0), fertiles INTEGER NOT NULL CHECK(fertiles>=0 AND fertiles<=puestos), nacidos INTEGER NOT NULL CHECK(nacidos>=0 AND nacidos<=fertiles), vivos INTEGER NOT NULL CHECK(vivos>=0 AND vivos<=nacidos), notas TEXT NOT NULL DEFAULT '');
CREATE TABLE IF NOT EXISTS cruces (id TEXT PRIMARY KEY, gallo_id TEXT REFERENCES aves(id), gallina_id TEXT REFERENCES aves(id), fecha TEXT NOT NULL, f REAL, objetivo TEXT NOT NULL DEFAULT '');
CREATE TABLE IF NOT EXISTS evaluaciones (id TEXT PRIMARY KEY, ave_id TEXT REFERENCES aves(id), etapa TEXT, uniformidad TEXT, decision TEXT, notas TEXT, fecha TEXT);
CREATE TABLE IF NOT EXISTS eventos_sanitarios (id TEXT PRIMARY KEY, ave_id TEXT REFERENCES aves(id), fecha TEXT NOT NULL, tipo TEXT NOT NULL, detalle TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS inventarios (id TEXT PRIMARY KEY, criadero_id TEXT REFERENCES criaderos(id), producto TEXT NOT NULL, cantidad REAL NOT NULL, unidad TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS movimientos (id TEXT PRIMARY KEY, criadero_id TEXT REFERENCES criaderos(id), fecha TEXT NOT NULL, tipo TEXT NOT NULL, concepto TEXT NOT NULL, importe REAL NOT NULL);
CREATE TABLE IF NOT EXISTS cambios (id TEXT PRIMARY KEY, entidad TEXT NOT NULL, entidad_id TEXT NOT NULL, operacion TEXT NOT NULL, fecha TEXT NOT NULL, sincronizado INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS migraciones (version INTEGER PRIMARY KEY, aplicada_en TEXT NOT NULL);
