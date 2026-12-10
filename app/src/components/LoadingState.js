import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, TouchableOpacity } from "react-native";
import { cores, radius, sombra } from "../theme";

export function LoadingState({ mensagem = "Carregando livros..." }) {
  const pulse = useRef(new Animated.Value(0.3)).current;
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.3, duration: 800, useNativeDriver: true }),
      ])
    ).start();
    Animated.loop(
      Animated.timing(rotate, { toValue: 1, duration: 2000, useNativeDriver: true })
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.iconWrap, { opacity: pulse }]}>
        <Text style={styles.icon}>✦</Text>
      </Animated.View>
      <Text style={styles.titulo}>{mensagem}</Text>
      <View style={styles.barras}>
        {[80, 60, 70].map((w, i) => (
          <SkeletonBar key={i} delay={i * 150} width={`${w}%`} />
        ))}
      </View>
    </View>
  );
}

function SkeletonBar({ delay, width }) {
  const opacity = useRef(new Animated.Value(0.15)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(opacity, { toValue: 0.5, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.15, duration: 700, useNativeDriver: true }),
      ])
    ).start();
  }, []);
  return (
    <Animated.View style={[styles.bar, { opacity, width }]} />
  );
}

export function ErrorState({ mensagem, onRetry }) {
  return (
    <View style={styles.container}>
      <View style={[styles.iconWrap, styles.iconErro]}>
        <Text style={styles.icon}>⚠️</Text>
      </View>
      <Text style={styles.tituloErro}>Algo deu errado</Text>
      <Text style={styles.descricao}>{mensagem}</Text>
      {onRetry && (
        <TouchableOpacity style={styles.botaoRetry} onPress={onRetry} activeOpacity={0.8}>
          <Text style={styles.botaoRetryTexto}>↺  Tentar novamente</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export function EmptyState({ onAdicionar }) {
  return (
    <View style={styles.container}>
      <View style={[styles.iconWrap, styles.iconVazio]}>
        <Text style={[styles.icon, { fontSize: 40 }]}>📚</Text>
      </View>
      <Text style={styles.titulo}>Acervo vazio</Text>
      <Text style={styles.descricao}>
        Nenhum livro cadastrado ainda. Adicione o primeiro ao acervo!
      </Text>
      {onAdicionar && (
        <TouchableOpacity style={styles.botaoAdicionar} onPress={onAdicionar} activeOpacity={0.8}>
          <Text style={styles.botaoAdicionarTexto}>✦  Adicionar livro</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
    gap: 16,
    backgroundColor: cores.bg,
  },
  iconWrap: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: cores.surface,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
    borderWidth: 2,
    borderColor: cores.primary,
    ...sombra.lg,
  },
  iconErro: {
    borderColor: cores.danger,
    backgroundColor: cores.dangerLight,
  },
  iconVazio: {
    borderColor: cores.border,
    backgroundColor: cores.surface,
  },
  icon: {
    fontSize: 38,
    color: cores.primaryLight,
  },
  titulo: {
    fontSize: 20,
    fontWeight: "800",
    color: cores.textPrimary,
    textAlign: "center",
    letterSpacing: 0.2,
  },
  tituloErro: {
    fontSize: 20,
    fontWeight: "800",
    color: cores.danger,
    textAlign: "center",
  },
  descricao: {
    fontSize: 14,
    color: cores.textSecondary,
    textAlign: "center",
    lineHeight: 22,
    maxWidth: 280,
  },
  barras: { width: "100%", gap: 12, marginTop: 12, alignItems: "center" },
  bar: {
    height: 12,
    borderRadius: radius.full,
    backgroundColor: cores.border,
  },
  botaoRetry: {
    marginTop: 8,
    backgroundColor: cores.primary,
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: radius.full,
    ...sombra.md,
  },
  botaoRetryTexto: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 14,
    letterSpacing: 0.3,
  },
  botaoAdicionar: {
    marginTop: 8,
    backgroundColor: cores.primary,
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: radius.full,
    ...sombra.md,
  },
  botaoAdicionarTexto: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 14,
    letterSpacing: 0.3,
  },
});
