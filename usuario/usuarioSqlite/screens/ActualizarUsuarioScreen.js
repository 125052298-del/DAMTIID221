import React, { useState } from 'react';
import { Alert, SafeAreaView, View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { actualizarUsuarioService } from '../services/usuariosService';

export default function ActualizarUsuarioScreen({ usuario, onActualizado, onCancelar }) {
  const [nombre, setNombre] = useState(String(usuario.nombre ?? ''));
  const [edad, setEdad] = useState(String(usuario.edad ?? ''));
  const [guardando, setGuardando] = useState(false);

  const actualizarUsuario = async () => {
    if (usuario.id == null || usuario.id === '') {
      Alert.alert('No se pudo actualizar', 'El usuario no tiene un identificador.');
      return;
    }

    try {
      setGuardando(true);
      await actualizarUsuarioService(usuario.id, nombre, edad);
      onActualizado({
        id: usuario.id,
        nombre: nombre.trim(),
        edad: edad.trim(),
      });
    } catch (error) {
      Alert.alert('Validación', error.message || 'No se pudo actualizar el usuario.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>
        Actualizar Usuario
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Nombre
        </Text>

        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Nombre"
        />

        <Text style={styles.label}>
          Edad
        </Text>

        <TextInput
          style={styles.input}
          value={edad}
          onChangeText={setEdad}
          placeholder="Edad"
          keyboardType="numeric"
        />

        <Pressable
          style={[styles.boton, guardando && { opacity: 0.7 }]}
          disabled={guardando}
          onPress={actualizarUsuario}
        >
          <Text style={styles.textoBoton}>
            {guardando ? 'Guardando...' : 'Guardar cambios'}
          </Text>
        </Pressable>

        <Pressable
          style={[styles.botonCancelar, guardando && { opacity: 0.7 }]}
          disabled={guardando}
          onPress={onCancelar}
        >
          <Text style={styles.textoCancelar}>
            Cancelar
          </Text>
        </Pressable>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    elevation: 5,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },

  boton: {
    backgroundColor: '#FACC15',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  textoBoton: {
    color: '#1F2937',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botonCancelar: {
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  textoCancelar: {
    color: '#4B5563',
    fontSize: 16,
    fontWeight: '600',
  },

});