import {
  insertarUsuarioSQL,
  obtenerUsuariosSQL,
  actualizarUsuarioSQL,
  eliminarUsuarioSQL,
} from '../repositories/usuariosRepository';

const validarUsuario = (nombre, edad) => {
  const nombreLimpio = String(nombre ?? '').trim();
  const edadNumero = Number(edad);

  if (!nombreLimpio) {
    throw new Error('El nombre del usuario es obligatorio.');
  }
  if (!Number.isInteger(edadNumero) || edadNumero <= 0 || edadNumero > 120) {
    throw new Error('Ingresa una edad válida (número entero mayor a 0).');
  }

  return { nombreLimpio, edadNumero };
};

export const crearUsuarioService = async (nombre, edad) => {
  const { nombreLimpio, edadNumero } = validarUsuario(nombre, edad);
  return await insertarUsuarioSQL(nombreLimpio, edadNumero);
};

export const listarUsuariosService = async () => {
  return await obtenerUsuariosSQL();
};

export const actualizarUsuarioService = async (id, nombre, edad) => {
  if (id == null || String(id).trim() === '') {
    throw new Error('El usuario no tiene un identificador.');
  }
  const { nombreLimpio, edadNumero } = validarUsuario(nombre, edad);
  return await actualizarUsuarioSQL(Number(id), nombreLimpio, edadNumero);
};

export const eliminarUsuarioService = async (id) => {
  if (id == null || String(id).trim() === '') {
    throw new Error('El usuario no tiene un identificador.');
  }
  return await eliminarUsuarioSQL(Number(id));
};