import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import ActualizarUsuarioScreen from './screens/ActualizarUsuarioScreen';
import AltaUsuariosScreen from './screens/AltaUsuariosScreen';
import ConsultaUsuariosScreen from './screens/ConsultaUsuariosScreen';
import DetalleUsuarioScreen from './screens/DetalleUsuarioScreen';

export default function App() {
  const [pantalla, setPantalla] = React.useState('alta');
  const [usuarioSeleccionado, setUsuarioSeleccionado] = React.useState(null);

  const abrirAlta = () => {
    setUsuarioSeleccionado(null);
    setPantalla('alta');
  };

  const abrirConsulta = () => {
    setUsuarioSeleccionado(null);
    setPantalla('consulta');
  };

  return (
    <View style={styles.container}>
      {pantalla === 'alta' && <AltaUsuariosScreen />}
      {pantalla === 'consulta' && (
        <ConsultaUsuariosScreen
          onSeleccionarUsuario={(usuario) => {
            setUsuarioSeleccionado(usuario);
            setPantalla('detalle');
          }}
        />
      )}
      {pantalla === 'detalle' && usuarioSeleccionado && (
        <DetalleUsuarioScreen
          usuario={usuarioSeleccionado}
          onActualizar={() => setPantalla('actualizar')}
          onEliminado={abrirConsulta}
        />
      )}
      {pantalla === 'actualizar' && usuarioSeleccionado && (
        <ActualizarUsuarioScreen
          usuario={usuarioSeleccionado}
          onActualizado={(usuario) => {
            setUsuarioSeleccionado(usuario);
            setPantalla('detalle');
          }}
          onCancelar={() => setPantalla('detalle')}
        />
      )}

      <View style={styles.tabs}>
        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: pantalla === 'alta' }}
          style={[styles.tab, pantalla === 'alta' && styles.tabActiva]}
          onPress={abrirAlta}
        >
          <Text style={[styles.tabTexto, pantalla === 'alta' && styles.tabTextoActivo]}>
            Alta
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: pantalla === 'consulta' }}
          style={[styles.tab, pantalla === 'consulta' && styles.tabActiva]}
          onPress={abrirConsulta}
        >
          <Text style={[styles.tabTexto, pantalla === 'consulta' && styles.tabTextoActivo]}>
            Usuarios
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
  },
  tabActiva: {
    borderBottomWidth: 2,
    borderBottomColor: '#2563EB',
  },
  tabTexto: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '600',
  },
  tabTextoActivo: {
    color: '#2563EB',
  },
});
