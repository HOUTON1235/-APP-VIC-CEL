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
            backgroundColor: cores.primary,
          },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: { fontWeight: "800" },
          headerBackTitle: "Voltar",
          contentStyle: { backgroundColor: cores.bg },
          headerShadowVisible: true,
        }}
      >
        <Stack.Screen
          name="ListaLivros"
          component={ListaLivrosScreen}
          options={{
            headerTitle: () => (
              <HeaderTitle titulo="📚 Biblioteca IFMA" sub="Acervo de livros" />
            ),
          }}
        />
        <Stack.Screen
          name="DetalheLivro"
          component={DetalheLivroScreen}
          options={{ title: "Detalhes" }}
        />
        <Stack.Screen
          name="FormularioLivro"
          component={FormularioLivroScreen}
          options={({ route }) => ({
            title: route.params?.livro ? "Editar livro" : "Novo livro",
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
    fontWeight: "800",
    color: "#FFFFFF",
  },
  headerSubTexto: {
    fontSize: 11,
    color: "rgba(255,255,255,0.65)",
    fontWeight: "500",
  },
});
