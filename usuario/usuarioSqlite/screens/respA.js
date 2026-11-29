import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  ImageBackground,
  Text,
  TextInput,
  Pressable,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import { initDatabase } from './database/database';
import { crearUsuarioService, listarUsuariosService } from './services/usuariosService';

export default function App() {

  // Splash Screen
  const [loading, setLoading] = useState(true);

  // Guardado en SQLite
  const [guardando, setGuardando] = useState(false);

  // Inputs
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');

  // Lista de usuarios desde SQLite
  const [libros, setLibros] = useState([]);

  const cargarUsuarios = async () => {
    const registros = await listarUsuariosService();
    const adaptados = registros.map((u) => ({
      id: String(u.id),
      titulo: u.nombre,
      autor: String(u.edad),
    }));
    setLibros(adaptados);
  };

  // Splash de 2 segundos + inicialización de SQLite
  useEffect(() => {
    let active = true;
    const iniciar = async () => {
      try {
        await initDatabase();
        const registros = await listarUsuariosService();
        if (active) {
          setLibros(
            registros.map((u) => ({
              id: String(u.id),
              titulo: u.nombre,
              autor: String(u.edad),
            }))
          );
        }
      } catch (error) {
        console.error(error);
      } finally {
        setTimeout(() => {
          if (active) setLoading(false);
        }, 2000);
      }
    };
    iniciar();
    return () => {
      active = false;
    };
  }, []);

  // Simulación del Splash
  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <ImageBackground
          source={require('./assets/fondo.jpg')}
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              fontSize: 34,
              color: 'white',
              fontWeight: 'bold',
            }}
          >
             Biblioteca
          </Text>

          <ActivityIndicator
            size="large"
            color="white"
            style={{ marginTop: 20 }}
          />

          <Text
            style={{
              color: 'white',
              marginTop: 15,
              fontSize: 18,
            }}
          >
            Cargando...
          </Text>
        </ImageBackground>
      </SafeAreaView>
    );
  }

  const agregarLibro = async () => {
    try {
      setGuardando(true);
      await crearUsuarioService(titulo, autor);
      await cargarUsuarios();
      setTitulo('');
      setAutor('');
      Alert.alert('Éxito', 'Usuario guardado correctamente.');
    } catch (error) {
      Alert.alert('Validación', error.message);
    } finally {
      setGuardando(false);
    }
  };

  return (

    <ImageBackground
      source={require('./assets/fondo.jpg')}
      resizeMode="cover"
      style={styles.background}
    >

      <SafeAreaView style={styles.container}>

        <ScrollView>

          <Text style={styles.tituloPrincipal}>
            Registro de Usuarios
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Nombre del usuario"
            value={titulo}
            onChangeText={setTitulo}
          />

          <TextInput
            style={styles.input}
            placeholder="Edad del usuario"
            value={autor}
            onChangeText={setAutor}
          />

          <Pressable
            disabled={guardando}
            style={[
              styles.boton,
              guardando && { backgroundColor: '#999' },
            ]}
            onPress={agregarLibro}
          >
            <Text style={styles.textoBoton}>
              {guardando ? 'Guardando...' : 'Agregar Usuario'}
            </Text>
          </Pressable>

          {guardando && (
            <>
              <ActivityIndicator
                size="large"
                color="#ebfb06"
                style={{ marginTop: 20 }}
              />

              <Text style={styles.guardando}>
                Guardando usuario...
              </Text>
            </>
          )}

          <Text style={styles.total}>
            Total de usuarios: {libros.length}
          </Text>

          <FlatList
            data={libros}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <Pressable style={styles.card}>

                <Text style={styles.tituloLibro}>
                   {item.titulo}
                </Text>

                <Text>Edad: {item.autor}</Text>

              </Pressable>
            )}
          />

        </ScrollView>

      </SafeAreaView>

    </ImageBackground>

  );
}

const styles = StyleSheet.create({

  background: {
    flex: 1,
  },

  container: {
    flex: 1,
    padding: 20,
  },

  tituloPrincipal: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 25,
  },

  input: {
    backgroundColor: '#ffffffdd',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },

  boton: {
    backgroundColor: '#1565C0',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  textoBoton: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

  guardando: {
    color: 'white',
    textAlign: 'center',
    marginTop: 10,
    fontSize: 16,
    fontWeight: 'bold',
  },

  total: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 20,
  },

  card: {
    backgroundColor: '#ffffffdd',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },

  tituloLibro: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },

});