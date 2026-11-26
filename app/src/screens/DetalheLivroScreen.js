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
import { cores, radius, sombra, corCategoria } from "../theme";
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
  const slideAnim = useRef(new Animated.Value(30)).current;

  useFocusEffect(
    useCallback(() => {
      let active = true;
      setEstado("loading");
      fadeAnim.setValue(0);
      slideAnim.setValue(30);

      livrosService
        .buscar(id)
        .then((data) => {
          if (!active) return;
          setLivro(data);
          setEstado("success");
          Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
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

  const confirmarExclusao = () => setModalVisivel(true);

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
  const inicial = livro.titulo?.charAt(0)?.toUpperCase() ?? "?";

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

        {/* Hero card */}
        <View style={[styles.hero, { backgroundColor: cat.bg }]}>
          <View style={[styles.heroAvatar, { backgroundColor: cores.surface }]}>
            <Text style={[styles.heroLetra, { color: cat.text }]}>{inicial}</Text>
          </View>
          <View style={[styles.heroBadge, { backgroundColor: cores.surface }]}>
            <Text style={[styles.heroBadgeTexto, { color: cat.text }]}>{livro.categoria}</Text>
          </View>
          <Text style={[styles.heroTitulo, { color: cat.text }]}>{livro.titulo}</Text>
          <Text style={[styles.heroAutor, { color: cat.text, opacity: 0.75 }]}>{livro.autor}</Text>
        </View>

        {/* Info grid */}
        <View style={styles.infoCard}>
          <View style={styles.infoGrid}>
            <InfoBloco icone="📅" label="Ano" valor={String(livro.ano)} />
            <View style={styles.divisor} />
            <InfoBloco icone="🏷️" label="Categoria" valor={livro.categoria} />
            <View style={styles.divisorH} />
            <InfoBloco icone="✍️" label="Autor" valor={livro.autor} fullWidth />
            <View style={styles.divisorH} />
            <InfoBloco icone="🔑" label="ID do registro" valor={`#${livro.id}`} fullWidth dimmed />
          </View>
        </View>

        {/* Ações */}
        <View style={styles.acoes}>
          <TouchableOpacity
            style={styles.botaoEditar}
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
            onPress={confirmarExclusao}
            activeOpacity={0.85}
            accessible
            accessibilityLabel="Excluir livro"
            accessibilityRole="button"
          >
            <Text style={styles.botaoExcluirIcone}>🗑️</Text>
            <Text style={styles.botaoExcluirTexto}>Excluir</Text>
          </TouchableOpacity>
        </View>

      </Animated.View>

      {/* Modal de confirmação — funciona no Web e Mobile */}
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

function InfoBloco({ icone, label, valor, fullWidth, dimmed }) {
  return (
    <View style={[styles.infoBloco, fullWidth && styles.fullWidth]}>
      <Text style={styles.infoBlocoIcone}>{icone}</Text>
      <Text style={styles.infoBlocoLabel}>{label}</Text>
      <Text style={[styles.infoBlocoValor, dimmed && styles.dimmed]}>{valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: cores.bg },
  container: { padding: 16, paddingBottom: 48, gap: 14 },

  hero: {
    borderRadius: radius.xl,
    padding: 28,
    alignItems: "center",
    gap: 10,
    ...sombra.sm,
  },
  heroAvatar: {
    width: 72,
    height: 72,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    ...sombra.sm,
  },
  heroLetra: { fontSize: 36, fontWeight: "900" },
  heroBadge: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  heroBadgeTexto: { fontSize: 12, fontWeight: "800" },
  heroTitulo: {
    fontSize: 24,
    fontWeight: "900",
    textAlign: "center",
    lineHeight: 32,
    marginTop: 4,
  },
  heroAutor: { fontSize: 15, fontWeight: "500", textAlign: "center" },

  infoCard: {
    backgroundColor: cores.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: cores.border,
    overflow: "hidden",
    ...sombra.sm,
  },
  infoGrid: { flexDirection: "row", flexWrap: "wrap" },
  infoBloco: {
    width: "50%",
    padding: 18,
    gap: 4,
  },
  fullWidth: { width: "100%" },
  divisor: {
    width: 1,
    backgroundColor: cores.border,
  },
  divisorH: {
    width: "100%",
    height: 1,
    backgroundColor: cores.border,
  },
  infoBlocoIcone: { fontSize: 18 },
  infoBlocoLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: cores.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  infoBlocoValor: {
    fontSize: 15,
    fontWeight: "600",
    color: cores.textPrimary,
  },
  dimmed: { color: cores.textMuted, fontSize: 13, fontWeight: "400" },

  acoes: { flexDirection: "row", gap: 10 },
  botaoEditar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: cores.primary,
    borderRadius: radius.lg,
    paddingVertical: 15,
    ...sombra.md,
  },
  botaoEditarIcone: { fontSize: 16 },
  botaoEditarTexto: { color: "#fff", fontWeight: "700", fontSize: 15 },

  botaoExcluir: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: cores.dangerLight,
    borderRadius: radius.lg,
    paddingVertical: 15,
    borderWidth: 1.5,
    borderColor: cores.dangerBorder,
  },
  botaoExcluirIcone: { fontSize: 16 },
  botaoExcluirTexto: { color: cores.danger, fontWeight: "700", fontSize: 15 },
});
