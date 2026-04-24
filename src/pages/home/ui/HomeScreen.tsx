// src/pages/home/ui/HomeScreen.tsx

import { ProyectosListaWidget } from '@widgets/proyectos-lista/ProyectosListaWidget';
import React from 'react';
import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
 
export function HomeScreen() {
  const [query, setQuery] = React.useState('');

  return (
    <View style={styles.contenedor}>
      <View style={styles.headerContenedor}>
        <Image source={require('../../../../assets/images/sello.png')} style={styles.logo} />
        <View style={{ flex: 1 }}>
          <Text style={styles.header}>Proyectos de Tesis — ESFOT</Text>
          <Text style={styles.subheader}>Escuela de Formación de Tecnólogos - EPN</Text>
        </View>
      </View>

      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Buscar por título..."
        placeholderTextColor="#8A8A8A"
        style={styles.buscador}
      />

      <ProyectosListaWidget query={query} />
    </View>
  );
}
 
const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#F5F7FA' },
  headerContenedor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E6EE',
  },
  logo: { width: 40, height: 40, resizeMode: 'contain' },
  header: { fontSize: 20, fontWeight: '700', color: '#1A3A5C',
  },
  subheader: { fontSize: 12, color: '#4F5D75', marginTop: 2 },
  buscador: {
    margin: 16,
    marginBottom: 0,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#DDE2E8',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: '#1A1A1A',
  },
});