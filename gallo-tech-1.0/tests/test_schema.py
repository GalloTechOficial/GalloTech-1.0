import sqlite3,unittest
from pathlib import Path
SQL=(Path(__file__).resolve().parent.parent/'database/schema_v1.sql').read_text()
class SchemaTests(unittest.TestCase):
 def setUp(self):
  self.db=sqlite3.connect(':memory:');self.db.executescript(SQL);self.db.execute("INSERT INTO criaderos VALUES('local','Mi Palenque')")
 def tearDown(self):self.db.close()
 def test_tables(self):
  names={r[0] for r in self.db.execute("SELECT name FROM sqlite_master WHERE type='table'")};self.assertTrue({'aves','fotos','camadas','cruces','evaluaciones','eventos_sanitarios','inventarios','movimientos','cambios'}.issubset(names))
 def test_sensor_unique(self):
  self.db.execute("INSERT INTO aves(id,criadero_id,sensor,nombre,sexo,linea,estado,created_at,updated_at) VALUES('A','local','R1','Uno','M','L','Activo','t','t')")
  with self.assertRaises(sqlite3.IntegrityError):self.db.execute("INSERT INTO aves(id,criadero_id,sensor,nombre,sexo,linea,estado,created_at,updated_at) VALUES('B','local','R1','Dos','H','L','Activo','t','t')")
 def test_camadas_check(self):
  with self.assertRaises(sqlite3.IntegrityError):self.db.execute("INSERT INTO camadas(id,criadero_id,fecha,puestos,fertiles,nacidos,vivos) VALUES('C','local','2026-01-01',10,8,9,7)")
 def test_foreign_keys(self):
  with self.assertRaises(sqlite3.IntegrityError):self.db.execute("INSERT INTO fotos(id,ave_id,path,mime,created_at) VALUES('F','noexiste','x','image/jpeg','t')")
if __name__=='__main__':unittest.main()
