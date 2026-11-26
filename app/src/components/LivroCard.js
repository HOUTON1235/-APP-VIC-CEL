import React, { useRef } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Animated } from "react-native";
import { cores, radius, sombra, corCategoria } from "../theme";

export default function LivroCard({ livro, onPress }) {
  const scale = useRef(new Animated.Value(1)).current;
  const cat = corCategoria(livro.categoria);

  const onPressIn = () =>
    Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 30 }).start();
  const onPressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 30 }).start();

  // Primeira letra do título para o avatar
  const inicial = livro.titulo?.charAt(0)?.toUpperCase() ?? "?";

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale }] }]}>
      <TouchableOpacity
        style={styles.card}
        onPress={() => onPress(livro)}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={1}
        accessible={true}
        accessibilityLabel={`Livro ${livro.titulo} de ${livro.autor}`}
        accessibilityRole="button"
      >
        {/* Avatar com inicial */}
        <View style={[styles.avatar, { backgroundColor: cat.bg }]}>
          <Text style={[styles.avatarLetra, { color: cat.text }]}>{inicial}</Text>
        </View>

        {/* Conteúdo */}
        <View style={styles.conteudo}>
          <Text style={styles.titulo} numberOfLines={2}>{livro.titulo}</Text>
          <Text style={styles.autor} numberOfLines={1}>{livro.autor}</Text>
          <View style={styles.rodape}>
            <View style={[styles.badge, { backgroundColor: cat.bg }]}>
              <Text style={[styles.badgeTexto, { color: cat.text }]}>{livro.categoria}</Text>
            </View>
            <Text style={styles.ano}>{livro.ano}</Text>
          </View>
        </View>

        {/* Seta */}
        <Text style={styles.seta}>›</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginVertical: 5,
  },
  card: {
    backgroundColor: cores.surface,
    borderRadius: radius.lg,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: cores.border,
    ...sombra.sm,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  avatarLetra: {
    fontSize: 22,
    fontWeight: "800",
  },
  conteudo: {
    flex: 1,
    gap: 4,
  },
  titulo: {
    fontSize: 15,
    fontWeight: "700",
    color: cores.textPrimary,
    lineHeight: 20,
  },
  autor: {
    fontSize: 13,
    color: cores.textSecondary,
  },
  rodape: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  badgeTexto: {
    fontSize: 11,
    fontWeight: "700",
  },
  ano: {
    fontSize: 12,
    color: cores.textMuted,
    fontWeight: "500",
  },
  seta: {
    fontSize: 22,
    color: cores.textMuted,
    marginLeft: 4,
  },
});
