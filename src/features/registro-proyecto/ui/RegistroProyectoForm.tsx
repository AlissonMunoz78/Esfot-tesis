import type { CreateProyectoDto, EstadoProyecto } from '@entities/proyecto-tesis/model/types';
import React, { useEffect, useMemo, useState } from 'react';
import { Controller, useForm, type Control } from 'react-hook-form';
import {
    ActivityIndicator,
    Alert,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { createProyecto, validateProyecto } from '../api/createProyecto';

const FORM_INICIAL: CreateProyectoDto = {
  titulo: '',
  descripcion: '',
  autores: '',
  tutor_docente: '',
  tecnologias_utilizadas: '',
  fecha_inicio: '',
  fecha_fin: '',
  repositorio_github: '',
  estado: 'En Progreso',
};

const ESTADOS: EstadoProyecto[] = ['En Progreso', 'Completado', 'Suspendido'];

interface Props {
  onSuccess?: () => void;
  onSubmit?: (dto: CreateProyectoDto) => Promise<void>;
  initialValues?: Partial<CreateProyectoDto>;
  submitLabel?: string;
  successMessage?: string;
  title?: string;
  subtitle?: string;
}

interface CampoProps {
  control: Control<CreateProyectoDto>;
  label: string;
  campo: keyof CreateProyectoDto;
  placeholder: string;
  multiline?: boolean;
  keyboardType?: 'default' | 'url';
  required?: string;
  pattern?: { value: RegExp; message: string };
}

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const URL_REGEX = /^https?:\/\/.+/;

function Campo({
  control,
  label,
  campo,
  placeholder,
  multiline = false,
  keyboardType = 'default',
  required,
  pattern,
}: CampoProps) {
  return (
    <Controller
      control={control}
      name={campo}
      rules={{
        required,
        pattern,
      }}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <View style={styles.campoContenedor}>
          <Text style={styles.etiqueta}>{label}</Text>
          <TextInput
            style={[
              styles.input,
              multiline && styles.inputMultiline,
              error ? styles.inputError : null,
            ]}
            placeholder={placeholder}
            placeholderTextColor="#999"
            value={String(value ?? '')}
            onChangeText={onChange}
            multiline={multiline}
            numberOfLines={multiline ? 3 : 1}
            keyboardType={keyboardType}
            autoCapitalize={campo === 'repositorio_github' ? 'none' : 'sentences'}
          />
          {error?.message ? <Text style={styles.textoError}>{error.message}</Text> : null}
        </View>
      )}
    />
  );
}

export function RegistroProyectoForm({
  onSuccess,
  onSubmit,
  initialValues,
  submitLabel = 'Registrar Proyecto',
  successMessage = 'Proyecto de tesis registrado correctamente.',
  title = 'Nuevo Proyecto de Tesis',
  subtitle = 'ESFOT — Tecnología Superior en Desarrollo de Software',
}: Props) {
  const [cargando, setCargando] = useState(false);

  const defaults = useMemo(
    () => ({ ...FORM_INICIAL, ...initialValues }),
    [initialValues],
  );

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    setError,
    formState: { errors },
  } = useForm<CreateProyectoDto>({
    defaultValues: defaults,
  });

  useEffect(() => {
    reset(defaults);
  }, [defaults, reset]);

  const estadoActual = watch('estado');

  const submit = handleSubmit(async (values) => {
    const validaciones = validateProyecto(values);
    if (validaciones.length > 0) {
      validaciones.forEach((e) => {
        setError(e.field, { type: 'manual', message: e.message });
      });
      Alert.alert('Formulario incompleto', 'Revisa los campos marcados en rojo.');
      return;
    }

    try {
      setCargando(true);
      if (onSubmit) {
        await onSubmit(values);
      } else {
        await createProyecto(values);
      }

      Alert.alert('¡Éxito!', successMessage, [
        {
          text: 'OK',
          onPress: () => {
            if (!initialValues) reset(FORM_INICIAL);
            onSuccess?.();
          },
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el proyecto. Verifica tu conexión.');
    } finally {
      setCargando(false);
    }
  });

  return (
    <ScrollView
      style={styles.contenedor}
      contentContainerStyle={styles.scroll}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.titulo}>{title}</Text>
      <Text style={styles.subtitulo}>{subtitle}</Text>

      <Campo
        control={control}
        label="Título del Proyecto *"
        campo="titulo"
        placeholder="Ej: Sistema de gestión de inventarios para PYMES"
        required="El título es obligatorio"
      />
      <Campo
        control={control}
        label="Descripción"
        campo="descripcion"
        placeholder="Describe brevemente el objetivo del proyecto..."
        multiline
      />
      <Campo
        control={control}
        label="Autores * (separa con comas)"
        campo="autores"
        placeholder="Ej: Ana Torres, Luis Pérez"
        required="Ingresa al menos un autor"
      />
      <Campo
        control={control}
        label="Tutor Docente *"
        campo="tutor_docente"
        placeholder="Ej: Ing. Juan Carlos Gonzalez Msc."
        required="El tutor docente es obligatorio"
      />
      <Campo
        control={control}
        label="Tecnologías Utilizadas * (separa con comas)"
        campo="tecnologias_utilizadas"
        placeholder="Ej: React Native, Node.js, PostgreSQL, AWS"
        required="Especifica las tecnologías"
      />
      <Campo
        control={control}
        label="Fecha de Inicio * (AAAA-MM-DD)"
        campo="fecha_inicio"
        placeholder="Ej: 2025-03-01"
        required="La fecha de inicio es obligatoria"
        pattern={{ value: DATE_REGEX, message: 'Formato: AAAA-MM-DD' }}
      />
      <Campo
        control={control}
        label="Fecha de Fin (AAAA-MM-DD)"
        campo="fecha_fin"
        placeholder="Ej: 2025-12-31 (dejar vacío si está en progreso)"
        pattern={{
          value: /^$|^\d{4}-\d{2}-\d{2}$/,
          message: 'Formato: AAAA-MM-DD',
        }}
      />
      <Campo
        control={control}
        label="Repositorio GitHub"
        campo="repositorio_github"
        placeholder="https://github.com/usuario/repositorio"
        keyboardType="url"
        pattern={{ value: /^$|^https?:\/\/.+/, message: 'Debe ser una URL válida' }}
      />

      <View style={styles.campoContenedor}>
        <Text style={styles.etiqueta}>Estado del Proyecto</Text>
        <View style={styles.estadoContenedor}>
          {ESTADOS.map((est) => (
            <TouchableOpacity
              key={est}
              style={[
                styles.estadoBoton,
                estadoActual === est && styles.estadoBotonActivo,
              ]}
              onPress={() => setValue('estado', est, { shouldValidate: true })}
            >
              <Text
                style={[
                  styles.estadoTexto,
                  estadoActual === est && styles.estadoTextoActivo,
                ]}
              >
                {est}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity
        style={[styles.botonGuardar, cargando && styles.botonDeshabilitado]}
        onPress={submit}
        disabled={cargando}
      >
        {cargando ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.botonTexto}>{submitLabel}</Text>
        )}
      </TouchableOpacity>

      {!!Object.keys(errors).length && (
        <Text style={styles.ayudaError}>Hay campos por corregir antes de guardar.</Text>
      )}
    </ScrollView>
  );
}

const AZUL = '#1A3A5C';
const AZUL_CLARO = '#2E6DA4';

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#F5F7FA' },
  scroll: { padding: 20, paddingBottom: 40 },
  titulo: { fontSize: 22, fontWeight: '700', color: AZUL, marginBottom: 4 },
  subtitulo: { fontSize: 13, color: '#666', marginBottom: 24 },
  campoContenedor: { marginBottom: 16 },
  etiqueta: { fontSize: 13, fontWeight: '600', color: '#444', marginBottom: 6 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#DDE2E8',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 12 : 10,
    fontSize: 15,
    color: '#1A1A1A',
  },
  inputMultiline: { height: 80, textAlignVertical: 'top', paddingTop: 10 },
  inputError: { borderColor: '#E74C3C', borderWidth: 1.5 },
  textoError: { color: '#E74C3C', fontSize: 12, marginTop: 4 },
  estadoContenedor: { flexDirection: 'row', gap: 10 },
  estadoBoton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDE2E8',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  estadoBotonActivo: { backgroundColor: AZUL_CLARO, borderColor: AZUL_CLARO },
  estadoTexto: { fontSize: 13, color: '#555' },
  estadoTextoActivo: { color: '#fff', fontWeight: '700' },
  botonGuardar: {
    backgroundColor: AZUL,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  botonDeshabilitado: { opacity: 0.6 },
  botonTexto: { color: '#fff', fontSize: 16, fontWeight: '700' },
  ayudaError: {
    marginTop: 12,
    textAlign: 'center',
    color: '#C0392B',
    fontSize: 12,
    fontWeight: '600',
  },
});
