import AsyncStorage from '@react-native-async-storage/async-storage';
import { ENV } from '@shared/config/env';
import { createClient } from '@supabase/supabase-js';
import "react-native-url-polyfill/auto";

export const supabase = createClient(ENV.supabaseUrl, ENV.supabaseAnonKey, {
    auth: {
        // En React Native no hay localStorage del navegador, por eso usamos AsyncStorage para manejar la persistencia de la sesión
        storage: AsyncStorage,
        // Renueva automaticamente el access token antes de que expire
        autoRefreshToken: true,
        // Mantiene la sesión entre cierres y reaperturas de la app
        persistSession: true,
        // En mobile no se manejan callbacks de sesion por URL como en web
        detectSessionInUrl: false,
    },
});