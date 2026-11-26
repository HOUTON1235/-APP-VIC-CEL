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
      // Animação do FAB
      Animated.spring(fabAnim, { toValue: 1, useNativeDriver: true, delay: 200 }).start();
    } catch (err) {
      setErroMsg(err.message);
      setEstado("error");
    } finally {
      setRefreshing(false);
    }
  }, [fabAnim]);

  useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

  const onRefresh = () => { setRefreshing(true); carregar(true); };

  const pedirExclusao = (livro) => setLivroParaExcluir(livro);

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

  // Filtragem local por busca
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
      {/* Barra de busca */}
      <View style={styles.buscaWrap}>
        <Text style={styles.buscaIcone}>🔍</Text>
        <TextInput
          style={styles.buscaInput}
          placeholder="Buscar por título, autor ou categoria..."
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
          <View style={styles.header}>
            <Text style={styles.headerContagem}>
              {livrosFiltrados.length > 0
                ? `${livrosFiltrados.length} livro${livrosFiltrados.length !== 1 ? "s" : ""}${busca ? " encontrado" + (livrosFiltrados.length !== 1 ? "s" : "") : " no acervo"}`
                : busca
                ? "Nenhum resultado para esta busca"
                : ""}
            </Text>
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
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[cores.primary]} tintColor={cores.primary} />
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

      {/* Modal de confirmação de exclusão */}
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
    paddingVertical: 10,
    outlineStyle: "none",
  },
  buscaLimpar: { padding: 4 },
  buscaLimparTexto: { color: cores.textMuted, fontSize: 14 },

  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 6 },
  headerContagem: { fontSize: 12, color: cores.textMuted, fontWeight: "600", textTransform: "uppercase", letterSpacing: 0.5 },

  lista: { paddingBottom: 100 },
  listaVazia: { flex: 1, paddingBottom: 100 },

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
    paddingVertical: 14,
    paddingHorizontal: Platform.OS === "web" ? 22 : 18,
    ...sombra.lg,
  },
  fabIcone: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "300",
    lineHeight: 24,
  },
  fabLabel: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },
});
