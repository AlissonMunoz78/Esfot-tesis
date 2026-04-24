// src/widgets/proyecto-card/ProyectoCard.tsx

import type { ProyectoTesis } from '@entities/proyecto-tesis/model/types';
import React from 'react';
import { Alert, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
 
const BADGE_COLOR: Record<string, string> = {
  'En Progreso': '#3498DB',
  'Completado':  '#27AE60',
  'Suspendido':  '#E74C3C',
};
 
interface Props {
  proyecto: ProyectoTesis;
  onPressDetalle?: (id: string) => void;
  onPressEditar?: (id: string) => void;
  onPressEliminar?: (id: string) => void;
}
 
export function ProyectoCard({
  proyecto,
  onPressDetalle,
  onPressEditar,
  onPressEliminar,
}: Props) {
  const abrirRepo = () => {
    if (proyecto.repositorio_github)
      Linking.openURL(proyecto.repositorio_github);
  };

  const confirmarEliminacion = () => {
    if (!onPressEliminar) return;
    Alert.alert(
      'Eliminar proyecto',
      `¿Seguro que deseas eliminar "${proyecto.titulo}"? Esta acción no se puede deshacer.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => onPressEliminar(proyecto.id),
        },
      ]
    );
  };
 
  return (
    <View style={styles.tarjeta}>
      {/* Encabezado: título + badge de estado */}
      <View style={styles.encabezado}>
        <Text style={styles.titulo} numberOfLines={2}>{proyecto.titulo}</Text>
        <View style={[styles.badge, { backgroundColor: BADGE_COLOR[proyecto.estado] }]}>
          <Text style={styles.badgeTexto}>{proyecto.estado}</Text>
        </View>
      </View>
 
      {/* Autores */}
      <Text style={styles.etiqueta}>Autores</Text>
      <Text style={styles.valor}>{proyecto.autores}</Text>
 
      {/* Tutor */}
      <Text style={styles.etiqueta}>Tutor Docente</Text>
      <Text style={styles.valor}>{proyecto.tutor_docente}</Text>
 
      {/* Tecnologías */}
      <Text style={styles.etiqueta}>Tecnologías</Text>
      <Text style={styles.valor}>{proyecto.tecnologias_utilizadas}</Text>
 
      {/* Fechas */}
      <View style={styles.filaFechas}>
        <View style={styles.fecha}>
          <Text style={styles.etiqueta}>Inicio</Text>
          <Text style={styles.valor}>{proyecto.fecha_inicio}</Text>
        </View>
        {proyecto.fecha_fin && (
          <View style={styles.fecha}>
            <Text style={styles.etiqueta}>Fin</Text>
            <Text style={styles.valor}>{proyecto.fecha_fin}</Text>
          </View>
        )}
      </View>
 
      {/* Acciones */}
      <View style={styles.accionesFila}>
        <TouchableOpacity
          style={styles.detalleBoton}
          onPress={() => onPressDetalle?.(proyecto.id)}
        >
          <Text style={styles.detalleTexto}>Ver detalle</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.editarBoton}
          onPress={() => onPressEditar?.(proyecto.id)}
        >
          <Text style={styles.editarTexto}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.eliminarBoton}
          onPress={confirmarEliminacion}
        >
          <Text style={styles.eliminarTexto}>Eliminar</Text>
        </TouchableOpacity>
      </View>

      {/* Link a GitHub */}
      {proyecto.repositorio_github && (
        <TouchableOpacity style={styles.repoBoton} onPress={abrirRepo}>
          <Text style={styles.repoTexto}>Ver en GitHub →</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
 
const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  encabezado: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: 12 },
  titulo: { fontSize: 16, fontWeight: '700', color: '#1A3A5C', flex: 1, marginRight: 8 },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  badgeTexto: { color: '#fff', fontSize: 11, fontWeight: '700' },
  etiqueta: { fontSize: 11, color: '#888', fontWeight: '600', marginTop: 8 },
  valor: { fontSize: 14, color: '#333', marginTop: 2 },
  filaFechas: { flexDirection: 'row', gap: 24 },
  fecha: { flex: 1 },
  accionesFila: { flexDirection: 'row', gap: 8, marginTop: 14 },
  detalleBoton: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#EEF5FF',
  },
  detalleTexto: { color: '#2E6DA4', fontSize: 12, fontWeight: '700' },
  editarBoton: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#E8F8F0',
  },
  editarTexto: { color: '#1E8449', fontSize: 12, fontWeight: '700' },
  eliminarBoton: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#FDEDEC',
  },
  eliminarTexto: { color: '#C0392B', fontSize: 12, fontWeight: '700' },
  repoBoton: { marginTop: 12, paddingVertical: 8, paddingHorizontal: 12,
    backgroundColor: '#EBF5FB', borderRadius: 8, alignSelf: 'flex-start' },
  repoTexto: { color: '#2E6DA4', fontSize: 13, fontWeight: '600' },
});