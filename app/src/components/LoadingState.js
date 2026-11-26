import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, TouchableOpacity } from "react-native";
import { cores, radius } from "../theme";

export function LoadingState({ mensagem = "Carregando livros..." }) {
  const pulse = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.4, duration: 700, useNativeDriver: true }),
      ])
    ).start();
  }, [pulse]);

  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Animated.Text style={[styles.icon, { opacity: pulse }]}>📚</Animated.Text>
      </View>
      <Text style={styles.titulo}>{mensagem}</Text>
      <View style={styles.barras}>
        {[1, 2, 3].map((i) => (
          <SkeletonBar key={i} delay={i * 120} />
        ))}
      </View>
    </View>
  );
}

function SkeletonBar({ delay }) {
  const opacity = useRef(new Animated.Value(0.3)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(opacity, { toValue: 0.9, duration: 600, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 600, useNativeDriver: true }),
      ])
    ).start();
  }, [opacity, delay]);
  return <Animated.View style={[styles.bar, { opacity }]} />;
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
        <Text style={styles.icon}>📖</Text>
      </View>
      <Text style={styles.titulo}>Nenhum livro ainda</Text>
      <Text style={styles.descricao}>
        Comece adicionando o primeiro livro ao acervo.
      </Text>
      {onAdicionar && (
        <TouchableOpacity style={styles.botaoAdicionar} onPress={onAdicionar} activeOpacity={0.8}>
          <Text style={styles.botaoAdicionarTexto}>+ Adicionar livro</Text>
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
    gap: 14,
  },
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: cores.primaryGhost,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  iconErro: { backgroundColor: cores.dangerLight },
  iconVazio: { backgroundColor: cores.primaryGhost },
  icon: { fontSize: 36 },
  titulo: {
    fontSize: 18,
    fontWeight: "700",
    color: cores.textPrimary,
    textAlign: "center",
  },
  tituloErro: {
    fontSize: 18,
    fontWeight: "700",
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
  barras: { width: "80%", gap: 10, marginTop: 8 },
  bar: {
    height: 14,
    borderRadius: radius.full,
    backgroundColor: cores.border,
  },
  botaoRetry: {
    marginTop: 8,
    backgroundColor: cores.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: radius.full,
  },
  botaoRetryTexto: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
  botaoAdicionar: {
    marginTop: 8,
    backgroundColor: cores.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: radius.full,
  },
  botaoAdicionarTexto: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
});
