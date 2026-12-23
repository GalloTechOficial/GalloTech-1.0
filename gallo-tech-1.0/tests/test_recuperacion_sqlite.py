import sqlite3,unittest
from pathlib import Path
SCHEMA=(Path(__file__).resolve().parent.parent/'database/schema_v1.sql').read_text()
class RecoveryTests(unittest.TestCase):
 def setUp(self):
  self.db=sqlite3.connect(':memory:');self.db.executescript(SCHEMA)
  self.db.execute("INSERT INTO criaderos VALUES('local','Mi Palenque')")
  self.db.execute("INSERT INTO aves(id,criadero_id,sensor,nombre,sexo,linea,estado,created_at,updated_at) VALUES('A1','local','R1','Fundador','M','L','Activo','t','t')")
  self.db.commit()
 def tearDown(self):self.db.close()
 def test_rollback_preserves_original(self):
  try:
   self.db.execute('BEGIN')
   self.db.execute('DELETE FROM aves')
   self.db.execute("INSERT INTO aves(id,criadero_id,sensor,nombre,sexo,linea,estado,created_at,updated_at) VALUES('A2','local','R2','Nuevo','M','L','Activo','t','t')")
   self.db.execute("INSERT INTO aves(id,criadero_id,sensor,nombre,sexo,linea,estado,created_at,updated_at) VALUES('A3','local','R2','Duplicado','H','L','Activo','t','t')")
   self.db.commit()
  except sqlite3.IntegrityError:self.db.rollback()
  self.assertEqual(self.db.execute('SELECT id FROM aves').fetchall(),[('A1',)])
 def test_corrupt_foreign_key_blocks_insert(self):
  with self.assertRaises(sqlite3.IntegrityError):
   self.db.execute("INSERT INTO fotos(id,ave_id,path,mime,created_at) VALUES('F1','missing','aves/x/y.jpeg','image/jpeg','t')")
 def test_parent_child_integrity(self):
  self.db.execute("INSERT INTO aves(id,criadero_id,sensor,nombre,sexo,linea,estado,padre_id,created_at,updated_at) VALUES('A2','local','R2','Cria','H','L','Activo','A1','t','t')")
  with self.assertRaises(sqlite3.IntegrityError):self.db.execute("DELETE FROM aves WHERE id='A1'")
  self.assertEqual(self.db.execute("SELECT padre_id FROM aves WHERE id='A2'").fetchone()[0],'A1')
if __name__=='__main__':unittest.main()
