import { proyectoApi } from '@entities/proyecto-tesis/api/proyectoApi';
import type { ProyectoTesis } from '@entities/proyecto-tesis/model/types';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export function ProyectoDetalleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [proyecto, setProyecto] = useState<ProyectoTesis | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    let activo = true;
    const cargar = async () => {
      try {
        setCargando(true);
        setError(null);
        const data = await proyectoApi.getById(id);
        if (activo) setProyecto(data);
      } catch (e) {
        const mensaje = e instanceof Error ? e.message : 'Error desconocido';
        if (activo) setError(mensaje);
      } finally {
        if (activo) setCargando(false);
      }
    };

    cargar();
    return () => {
      activo = false;
    };
  }, [id]);

  if (cargando) {
    return <ActivityIndicator size="large" color="#1A3A5C" style={styles.centro} />;
  }

  if (error || !proyecto) {
    return (
      <View style={styles.centro}>
        <Text style={styles.error}>No se pudo cargar el proyecto: {error ?? 'No encontrado'}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll} style={styles.contenedor}>
      <Text style={styles.titulo}>{proyecto.titulo}</Text>
      <Text style={styles.badge}>{proyecto.estado}</Text>

      <Detalle label="Descripción" value={proyecto.descripcion || 'Sin descripción'} />
      <Detalle label="Autores" value={proyecto.autores} />
      <Detalle label="Tutor Docente" value={proyecto.tutor_docente} />
      <Detalle label="Tecnologías" value={proyecto.tecnologias_utilizadas} />
      <Detalle label="Fecha de inicio" value={proyecto.fecha_inicio} />
      <Detalle label="Fecha de fin" value={proyecto.fecha_fin || 'En progreso'} />

      {!!proyecto.repositorio_github && (
        <TouchableOpacity
          style={styles.accionSecundaria}
          onPress={() => Linking.openURL(proyecto.repositorio_github as string)}
        >
          <Text style={styles.accionSecundariaTexto}>Abrir repositorio</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={styles.accionPrincipal}
        onPress={() => router.push(`/proyecto/${proyecto.id}/editar`)}
      >
        <Text style={styles.accionPrincipalTexto}>Editar proyecto</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function Detalle({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.bloque}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.valor}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#F5F7FA' },
  scroll: { padding: 20, paddingBottom: 36 },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  titulo: { fontSize: 24, fontWeight: '700', color: '#1A3A5C' },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 10,
    marginBottom: 16,
    backgroundColor: '#EBF5FB',
    color: '#2E6DA4',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    overflow: 'hidden',
    fontWeight: '700',
  },
  bloque: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E4E9F0',
  },
  label: { fontSize: 12, color: '#73839B', marginBottom: 4, fontWeight: '600' },
  valor: { fontSize: 15, color: '#1A1A1A' },
  accionPrincipal: {
    marginTop: 12,
    backgroundColor: '#1A3A5C',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  accionPrincipalTexto: { color: '#fff', fontWeight: '700', fontSize: 15 },
  accionSecundaria: {
    marginTop: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2E6DA4',
    paddingVertical: 12,
    alignItems: 'center',
  },
  accionSecundariaTexto: { color: '#2E6DA4', fontWeight: '700', fontSize: 14 },
  error: { color: '#C0392B', textAlign: 'center' },
});
