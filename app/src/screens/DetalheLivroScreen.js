import React, { useState, useCallback, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { cores, radius, sombra, corCategoria, emojiCategoria } from "../theme";
import { livrosService } from "../services/api";
import { LoadingState, ErrorState } from "../components/LoadingState";
import ConfirmModal from "../components/ConfirmModal";

export default function DetalheLivroScreen({ route, navigation }) {
  const { id } = route.params;
  const [livro, setLivro] = useState(null);
  const [estado, setEstado] = useState("loading");
  const [erroMsg, setErroMsg] = useState("");
  const [modalVisivel, setModalVisivel] = useState(false);
  const [excluindo, setExcluindo] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useFocusEffect(
    useCallback(() => {
      let active = true;
      setEstado("loading");
      fadeAnim.setValue(0);
      slideAnim.setValue(40);

      livrosService
        .buscar(id)
        .then((data) => {
          if (!active) return;
          setLivro(data);
          setEstado("success");
          Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
            Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true }),
          ]).start();
        })
        .catch((err) => {
          if (!active) return;
          setErroMsg(err.message);
          setEstado("error");
        });

      return () => { active = false; };
    }, [id])
  );

  const excluir = async () => {
    setExcluindo(true);
    try {
      await livrosService.excluir(id);
      setModalVisivel(false);
      navigation.goBack();
    } catch (err) {
      setModalVisivel(false);
      setErroMsg(err.message);
      setEstado("error");
    } finally {
      setExcluindo(false);
    }
  };

  if (estado === "loading") return <LoadingState mensagem="Carregando livro..." />;
  if (estado === "error")
    return <ErrorState mensagem={erroMsg} onRetry={() => navigation.goBack()} />;

  const cat = corCategoria(livro.categoria);
  const emoji = emojiCategoria[livro.categoria] ?? "📖";
  const inicial = livro.titulo?.charAt(0)?.toUpperCase() ?? "?";

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

        {/* ── Hero ───────────────────────────────────────── */}
        <View style={[styles.hero, { backgroundColor: cat.bg, borderColor: cat.border }]}>
          {/* Círculo decorativo */}
          <View style={[styles.heroCircle, { backgroundColor: cat.border, opacity: 0.15 }]} />

          {/* Avatar */}
          <View style={[styles.heroAvatar, { borderColor: cat.border }]}>
            <Text style={styles.heroAvatarEmoji}>{emoji}</Text>
            <Text style={[styles.heroAvatarLetra, { color: cat.text }]}>{inicial}</Text>
          </View>

          {/* Badge de categoria */}
          <View style={[styles.heroBadge, { borderColor: cat.border }]}>
            <Text style={[styles.heroBadgeTexto, { color: cat.text }]}>{livro.categoria}</Text>
          </View>

          <Text style={[styles.heroTitulo, { color: cat.text }]}>{livro.titulo}</Text>
          <Text style={[styles.heroAutor, { color: cat.text, opacity: 0.8 }]}>
            ✍️  {livro.autor}
          </Text>
        </View>

        {/* ── Infos ──────────────────────────────────────── */}
        <View style={styles.infoCard}>
          <Text style={styles.infoCardTitulo}>Informações</Text>
          <View style={styles.infoGrid}>
            <InfoBloco icone="📅" label="Ano de publicação" valor={String(livro.ano)} cat={cat} />
            <InfoBloco icone="🏷️" label="Categoria" valor={livro.categoria} cat={cat} />
            <InfoBloco icone="✍️" label="Autor" valor={livro.autor} fullWidth cat={cat} />
            <InfoBloco
              icone="🔑"
              label="ID no banco de dados"
              valor={`#${livro.id}`}
              fullWidth
              dimmed
              cat={cat}
            />
          </View>
        </View>

        {/* ── Ações ──────────────────────────────────────── */}
        <View style={styles.acoes}>
          <TouchableOpacity
            style={[styles.botaoEditar, { borderColor: cat.border }]}
            onPress={() => navigation.navigate("FormularioLivro", { livro })}
            activeOpacity={0.85}
            accessible
            accessibilityLabel="Editar livro"
            accessibilityRole="button"
          >
            <Text style={styles.botaoEditarIcone}>✏️</Text>
            <Text style={styles.botaoEditarTexto}>Editar livro</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoExcluir}
            onPress={() => setModalVisivel(true)}
            activeOpacity={0.85}
            accessible
            accessibilityLabel="Excluir livro"
            accessibilityRole="button"
          >
            <Text style={styles.botaoExcluirIcone}>🗑️</Text>
            <Text style={styles.botaoExcluirTexto}>Excluir</Text>
          </TouchableOpacity>
        </View>

        {/* Dica */}
        <View style={styles.dica}>
          <Text style={styles.dicaTexto}>
            💡 Toque em "Editar livro" para atualizar as informações
          </Text>
        </View>

      </Animated.View>

      <ConfirmModal
        visivel={modalVisivel}
        titulo="Excluir livro"
        mensagem={`Tem certeza que deseja remover "${livro?.titulo}" do acervo? Esta ação não pode ser desfeita.`}
        textoBotao={excluindo ? "Excluindo..." : "Excluir"}
        onConfirmar={excluir}
        onCancelar={() => setModalVisivel(false)}
      />
    </ScrollView>
  );
}

function InfoBloco({ icone, label, valor, fullWidth, dimmed, cat }) {
  return (
    <View style={[styles.infoBloco, fullWidth && styles.fullWidth]}>
      <View style={styles.infoBlocoHeader}>
        <Text style={styles.infoBlocoIcone}>{icone}</Text>
        <Text style={styles.infoBlocoLabel}>{label}</Text>
      </View>
      <Text style={[styles.infoBlocoValor, dimmed && styles.dimmed]}>{valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: cores.bg },
  container: { padding: 16, paddingBottom: 48, gap: 16 },

  // ── Hero ───────────────────────────────────────────
  hero: {
    borderRadius: radius.xl,
    padding: 28,
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    overflow: "hidden",
    ...sombra.md,
  },
  heroCircle: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    top: -60,
    right: -60,
  },
  heroAvatar: {
    width: 80,
    height: 80,
    borderRadius: radius.xl,
    backgroundColor: "rgba(0,0,0,0.15)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    gap: 0,
  },
  heroAvatarEmoji: { fontSize: 24, lineHeight: 28 },
  heroAvatarLetra: { fontSize: 20, fontWeight: "900", lineHeight: 22 },

  heroBadge: {
    paddingHorizontal: 16,
    paddingVertical: 5,
    borderRadius: radius.full,
    backgroundColor: "rgba(0,0,0,0.15)",
    borderWidth: 1,
  },
  heroBadgeTexto: { fontSize: 12, fontWeight: "800", letterSpacing: 0.5 },
  heroTitulo: {
    fontSize: 26,
    fontWeight: "900",
    textAlign: "center",
    lineHeight: 34,
    marginTop: 4,
    letterSpacing: 0.2,
  },
  heroAutor: { fontSize: 15, fontWeight: "600", textAlign: "center" },

  // ── Info Card ──────────────────────────────────────
  infoCard: {
    backgroundColor: cores.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: cores.border,
    overflow: "hidden",
    ...sombra.sm,
  },
  infoCardTitulo: {
    fontSize: 11,
    fontWeight: "800",
    color: cores.textMuted,
    textTransform: "uppercase",
    letterSpacing: 1.5,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: cores.border,
  },
  infoGrid: { flexDirection: "row", flexWrap: "wrap" },
  infoBloco: {
    width: "50%",
    padding: 18,
    gap: 6,
    borderBottomWidth: 1,
    borderBottomColor: cores.border,
    borderRightWidth: 1,
    borderRightColor: cores.border,
  },
  fullWidth: {
    width: "100%",
    borderRightWidth: 0,
  },
  infoBlocoHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  infoBlocoIcone: { fontSize: 14 },
  infoBlocoLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: cores.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  infoBlocoValor: {
    fontSize: 15,
    fontWeight: "700",
    color: cores.textPrimary,
    letterSpacing: 0.1,
  },
  dimmed: { color: cores.textMuted, fontSize: 13, fontWeight: "500" },

  // ── Ações ──────────────────────────────────────────
  acoes: { flexDirection: "row", gap: 12 },
  botaoEditar: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: cores.primary,
    borderRadius: radius.lg,
    paddingVertical: 16,
    borderWidth: 1,
    ...sombra.md,
  },
  botaoEditarIcone: { fontSize: 16 },
  botaoEditarTexto: { color: "#fff", fontWeight: "800", fontSize: 15, letterSpacing: 0.2 },

  botaoExcluir: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: cores.dangerLight,
    borderRadius: radius.lg,
    paddingVertical: 16,
    borderWidth: 1.5,
    borderColor: cores.dangerBorder,
  },
  botaoExcluirIcone: { fontSize: 16 },
  botaoExcluirTexto: { color: cores.danger, fontWeight: "800", fontSize: 15 },

  // ── Dica ───────────────────────────────────────────
  dica: {
    backgroundColor: cores.surface,
    borderRadius: radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: cores.border,
    borderLeftWidth: 3,
    borderLeftColor: cores.primary,
  },
  dicaTexto: {
    fontSize: 12,
    color: cores.textSecondary,
    fontWeight: "500",
    lineHeight: 18,
  },
});
