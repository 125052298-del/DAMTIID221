import { getDatabase } from '../database/database';

export const insertarUsuarioSQL = async (nombre, edad) => {
  const db = await getDatabase();
  const result = await db.runAsync(
    'INSERT INTO usuarios (nombre, edad) VALUES (?, ?);',
    [nombre, edad]
  );
  return result.lastInsertRowId;
};

export const obtenerUsuariosSQL = async () => {
  const db = await getDatabase();
  return await db.getAllAsync('SELECT * FROM usuarios ORDER BY id DESC;');
};

export const actualizarUsuarioSQL = async (id, nombre, edad) => {
  const db = await getDatabase();
  const result = await db.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?;',
    [nombre, edad, id]
  );
  return result.changes;
};

export const eliminarUsuarioSQL = async (id) => {
  const db = await getDatabase();
  const result = await db.runAsync(
    'DELETE FROM usuarios WHERE id = ?;',
    [id]
  );
  return result.changes;
};