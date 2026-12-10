import React, { useRef } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Animated } from "react-native";
import { cores, radius, sombra, corCategoria, emojiCategoria } from "../theme";

export default function LivroCard({ livro, onPress }) {
  const scale = useRef(new Animated.Value(1)).current;
  const cat = corCategoria(livro.categoria);
  const emoji = emojiCategoria[livro.categoria] ?? "📖";

  const onPressIn = () =>
    Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 30 }).start();
  const onPressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 30 }).start();

  const inicial = livro.titulo?.charAt(0)?.toUpperCase() ?? "?";

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale }] }]}>
      <TouchableOpacity
        style={[styles.card, { borderLeftColor: cat.border }]}
        onPress={() => onPress(livro)}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={1}
        accessible={true}
        accessibilityLabel={`Livro ${livro.titulo} de ${livro.autor}`}
        accessibilityRole="button"
      >
        {/* Avatar */}
        <View style={[styles.avatar, { backgroundColor: cat.bg, borderColor: cat.border }]}>
          <Text style={[styles.avatarEmoji]}>{emoji}</Text>
          <Text style={[styles.avatarLetra, { color: cat.text }]}>{inicial}</Text>
        </View>

        {/* Conteúdo */}
        <View style={styles.conteudo}>
          <Text style={styles.titulo} numberOfLines={2}>{livro.titulo}</Text>
          <Text style={styles.autor} numberOfLines={1}>✍️  {livro.autor}</Text>
          <View style={styles.rodape}>
            <View style={[styles.badge, { backgroundColor: cat.bg, borderColor: cat.border }]}>
              <Text style={[styles.badgeTexto, { color: cat.text }]}>{livro.categoria}</Text>
            </View>
            <View style={styles.anoBadge}>
              <Text style={styles.anoTexto}>{livro.ano}</Text>
            </View>
          </View>
        </View>

        {/* Seta */}
        <View style={styles.setaWrap}>
          <Text style={[styles.seta, { color: cat.text }]}>›</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginVertical: 6,
  },
  card: {
    backgroundColor: cores.surface,
    borderRadius: radius.lg,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderWidth: 1,
    borderColor: cores.border,
    borderLeftWidth: 4,
    ...sombra.md,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    borderWidth: 1,
    gap: 0,
  },
  avatarEmoji: {
    fontSize: 18,
    lineHeight: 20,
  },
  avatarLetra: {
    fontSize: 13,
    fontWeight: "900",
    lineHeight: 16,
  },
  conteudo: {
    flex: 1,
    gap: 5,
  },
  titulo: {
    fontSize: 15,
    fontWeight: "800",
    color: cores.textPrimary,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  autor: {
    fontSize: 12,
    color: cores.textSecondary,
    fontWeight: "500",
  },
  rodape: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  badgeTexto: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  anoBadge: {
    backgroundColor: cores.bgCard,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: cores.border,
  },
  anoTexto: {
    fontSize: 10,
    color: cores.textMuted,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  setaWrap: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  seta: {
    fontSize: 24,
    fontWeight: "300",
    marginTop: -2,
  },
});
