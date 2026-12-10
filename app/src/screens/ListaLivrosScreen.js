import React, { useState, useCallback, useRef } from "react";
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  TextInput,
  Animated,
  Platform,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { cores, radius, sombra } from "../theme";
import { livrosService } from "../services/api";
import LivroCard from "../components/LivroCard";
import { LoadingState, ErrorState, EmptyState } from "../components/LoadingState";
import ConfirmModal from "../components/ConfirmModal";

function HeroBanner({ total }) {
  return (
    <View style={styles.hero}>
      {/* Círculos decorativos de fundo */}
      <View style={styles.heroCircle1} />
      <View style={styles.heroCircle2} />

      <View style={styles.heroContent}>
        <View>
          <Text style={styles.heroTag}>✦ IFMA TIMON</Text>
          <Text style={styles.heroTitulo}>Biblioteca{"\n"}Digital</Text>
          <Text style={styles.heroSub}>Gerencie o acervo completo</Text>
        </View>
        <View style={styles.heroStat}>
          <Text style={styles.heroStatNum}>{total}</Text>
          <Text style={styles.heroStatLabel}>livros</Text>
        </View>
      </View>
    </View>
  );
}

export default function ListaLivrosScreen({ navigation }) {
  const [livros, setLivros] = useState([]);
  const [estado, setEstado] = useState("loading");
  const [erroMsg, setErroMsg] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [busca, setBusca] = useState("");
  const [livroParaExcluir, setLivroParaExcluir] = useState(null);
  const [excluindo, setExcluindo] = useState(false);
  const fabAnim = useRef(new Animated.Value(0)).current;

  const carregar = useCallback(async (silent = false) => {
    if (!silent) setEstado("loading");
    setErroMsg("");
    try {
      const data = await livrosService.listar();
      setLivros(data);
      setEstado("success");
      Animated.spring(fabAnim, { toValue: 1, useNativeDriver: true, delay: 300 }).start();
    } catch (err) {
      setErroMsg(err.message);
      setEstado("error");
    } finally {
      setRefreshing(false);
    }
  }, [fabAnim]);

  useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

  const onRefresh = () => { setRefreshing(true); carregar(true); };

  const confirmarExclusao = async () => {
    if (!livroParaExcluir) return;
    setExcluindo(true);
    try {
      await livrosService.excluir(livroParaExcluir.id);
      setLivros((prev) => prev.filter((l) => l.id !== livroParaExcluir.id));
    } catch (err) {
      setErroMsg(err.message);
    } finally {
      setLivroParaExcluir(null);
      setExcluindo(false);
    }
  };

  const livrosFiltrados = busca.trim()
    ? livros.filter(
        (l) =>
          l.titulo.toLowerCase().includes(busca.toLowerCase()) ||
          l.autor.toLowerCase().includes(busca.toLowerCase()) ||
          l.categoria.toLowerCase().includes(busca.toLowerCase())
      )
    : livros;

  const fabStyle = {
    transform: [
      { scale: fabAnim },
      {
        translateY: fabAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [40, 0],
        }),
      },
    ],
  };

  if (estado === "loading") return <LoadingState />;
  if (estado === "error")
    return <ErrorState mensagem={erroMsg} onRetry={() => carregar()} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={livrosFiltrados}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <LivroCard
            livro={item}
            onPress={() => navigation.navigate("DetalheLivro", { id: item.id })}
          />
        )}
        ListHeaderComponent={
          <View>
            <HeroBanner total={livros.length} />

            {/* Barra de busca */}
            <View style={styles.buscaWrap}>
              <Text style={styles.buscaIcone}>🔍</Text>
              <TextInput
                style={styles.buscaInput}
                placeholder="Buscar título, autor ou categoria..."
                placeholderTextColor={cores.textMuted}
                value={busca}
                onChangeText={setBusca}
                accessible
                accessibilityLabel="Campo de busca"
              />
              {busca.length > 0 && (
                <TouchableOpacity onPress={() => setBusca("")} style={styles.buscaLimpar}>
                  <Text style={styles.buscaLimparTexto}>✕</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Contador */}
            <View style={styles.contadorRow}>
              <View style={styles.contadorDot} />
              <Text style={styles.contadorTexto}>
                {busca
                  ? `${livrosFiltrados.length} resultado${livrosFiltrados.length !== 1 ? "s" : ""} encontrado${livrosFiltrados.length !== 1 ? "s" : ""}`
                  : `${livrosFiltrados.length} livro${livrosFiltrados.length !== 1 ? "s" : ""} no acervo`}
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            onAdicionar={
              busca ? undefined : () => navigation.navigate("FormularioLivro", { livro: null })
            }
          />
        }
        contentContainerStyle={
          livrosFiltrados.length === 0 ? styles.listaVazia : styles.lista
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[cores.primary]}
            tintColor={cores.primaryLight}
          />
        }
      />

      {/* FAB */}
      <Animated.View style={[styles.fab, fabStyle]}>
        <TouchableOpacity
          style={styles.fabBotao}
          onPress={() => navigation.navigate("FormularioLivro", { livro: null })}
          accessible
          accessibilityLabel="Adicionar novo livro"
          accessibilityRole="button"
        >
          <Text style={styles.fabIcone}>+</Text>
          {Platform.OS === "web" && <Text style={styles.fabLabel}>Novo livro</Text>}
        </TouchableOpacity>
      </Animated.View>

      <ConfirmModal
        visivel={livroParaExcluir !== null}
        titulo="Excluir livro"
        mensagem={`Remover "${livroParaExcluir?.titulo}" do acervo? Esta ação não pode ser desfeita.`}
        textoBotao={excluindo ? "Excluindo..." : "Excluir"}
        onConfirmar={confirmarExclusao}
        onCancelar={() => setLivroParaExcluir(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.bg },

  // ── Hero Banner ──────────────────────────────────
  hero: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 4,
    borderRadius: radius.xl,
    backgroundColor: cores.primaryDark,
    padding: 24,
    overflow: "hidden",
    ...sombra.lg,
  },
  heroCircle1: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: cores.primary,
    opacity: 0.25,
    top: -50,
    right: -40,
  },
  heroCircle2: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: cores.accent,
    opacity: 0.12,
    bottom: -30,
    right: 60,
  },
  heroContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  heroTag: {
    fontSize: 10,
    fontWeight: "800",
    color: cores.primaryLight,
    letterSpacing: 2,
    marginBottom: 6,
  },
  heroTitulo: {
    fontSize: 28,
    fontWeight: "900",
    color: cores.textPrimary,
    lineHeight: 34,
    letterSpacing: 0.3,
  },
  heroSub: {
    fontSize: 13,
    color: cores.textSecondary,
    marginTop: 6,
    fontWeight: "500",
  },
  heroStat: {
    alignItems: "center",
    backgroundColor: "rgba(124,58,237,0.3)",
    borderRadius: radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: cores.primary,
    minWidth: 70,
  },
  heroStatNum: {
    fontSize: 32,
    fontWeight: "900",
    color: cores.textPrimary,
    lineHeight: 36,
  },
  heroStatLabel: {
    fontSize: 11,
    color: cores.primaryLight,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
  },

  // ── Busca ─────────────────────────────────────────
  buscaWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: cores.surface,
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 4,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: cores.border,
    paddingHorizontal: 14,
    paddingVertical: 2,
    gap: 8,
    ...sombra.sm,
  },
  buscaIcone: { fontSize: 15 },
  buscaInput: {
    flex: 1,
    fontSize: 14,
    color: cores.textPrimary,
    paddingVertical: 11,
    outlineStyle: "none",
  },
  buscaLimpar: { padding: 4 },
  buscaLimparTexto: { color: cores.textMuted, fontSize: 14 },

  // ── Contador ──────────────────────────────────────
  contadorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 6,
  },
  contadorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: cores.primary,
  },
  contadorTexto: {
    fontSize: 11,
    color: cores.textMuted,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },

  lista: { paddingBottom: 110 },
  listaVazia: { flex: 1, paddingBottom: 110 },

  // ── FAB ──────────────────────────────────────────
  fab: {
    position: "absolute",
    right: 20,
    bottom: 28,
  },
  fabBotao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: cores.primary,
    borderRadius: radius.full,
    paddingVertical: 15,
    paddingHorizontal: Platform.OS === "web" ? 24 : 20,
    borderWidth: 1,
    borderColor: cores.primaryLight,
    ...sombra.lg,
  },
  fabIcone: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "300",
    lineHeight: 26,
  },
  fabLabel: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
});
