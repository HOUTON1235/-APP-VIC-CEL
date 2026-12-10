import React from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";

import ListaLivrosScreen from "./src/screens/ListaLivrosScreen";
import DetalheLivroScreen from "./src/screens/DetalheLivroScreen";
import FormularioLivroScreen from "./src/screens/FormularioLivroScreen";
import { cores } from "./src/theme";

const Stack = createNativeStackNavigator();

function HeaderTitle({ titulo, sub }) {
  return (
    <View style={styles.headerTitle}>
      <Text style={styles.headerTituloTexto}>{titulo}</Text>
      {sub ? <Text style={styles.headerSubTexto}>{sub}</Text> : null}
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor={cores.primaryDark} />
      <Stack.Navigator
        initialRouteName="ListaLivros"
        screenOptions={{
          headerStyle: {
            backgroundColor: cores.primaryDark,
          },
          headerTintColor: cores.textPrimary,
          headerTitleStyle: { fontWeight: "800" },
          headerBackTitle: "Voltar",
          contentStyle: { backgroundColor: cores.bg },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen
          name="ListaLivros"
          component={ListaLivrosScreen}
          options={{
            headerTitle: () => (
              <HeaderTitle titulo="✦ Biblioteca IFMA" sub="Acervo digital" />
            ),
          }}
        />
        <Stack.Screen
          name="DetalheLivro"
          component={DetalheLivroScreen}
          options={{ title: "Detalhes do Livro" }}
        />
        <Stack.Screen
          name="FormularioLivro"
          component={FormularioLivroScreen}
          options={({ route }) => ({
            title: route.params?.livro ? "✏️  Editar Livro" : "➕  Novo Livro",
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  headerTitle: { gap: 1 },
  headerTituloTexto: {
    fontSize: Platform.OS === "web" ? 17 : 16,
    fontWeight: "900",
    color: cores.textPrimary,
    letterSpacing: 0.3,
  },
  headerSubTexto: {
    fontSize: 11,
    color: cores.primaryLight,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
});
