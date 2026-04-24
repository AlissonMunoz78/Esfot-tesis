import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="proyecto/[id]" options={{ title: "Detalle del proyecto" }} />
      <Stack.Screen name="proyecto/[id]/editar" options={{ title: "Editar proyecto" }} />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}