import * as SQLite from 'expo-sqlite';

let dbInstance = null;

export const getDatabase = async () => {
  if (!dbInstance) {
    dbInstance = await SQLite.openDatabaseAsync('usuarios_practica22.db');
  }
  return dbInstance;
};

export const initDatabase = async () => {
  try {
    const db = await getDatabase();
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        edad INTEGER NOT NULL
      );
    `);
  } catch (error) {
    console.error('Error al inicializar SQLite:', error);
    throw error;
  }
};