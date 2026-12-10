import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Animated,
} from "react-native";
import { cores, radius, sombra, CATEGORIAS, corCategoria, emojiCategoria } from "../theme";
import { livrosService } from "../services/api";

export default function FormularioLivroScreen({ route, navigation }) {
  const livroExistente = route.params?.livro ?? null;
  const isEdicao = livroExistente !== null;

  const [titulo, setTitulo] = useState(livroExistente?.titulo ?? "");
  const [autor, setAutor] = useState(livroExistente?.autor ?? "");
  const [ano, setAno] = useState(livroExistente?.ano ? String(livroExistente.ano) : "");
  const [categoria, setCategoria] = useState(livroExistente?.categoria ?? "");
  const [erros, setErros] = useState({});
  const [salvando, setSalvando] = useState(false);
  const [sucesso, setSucesso] = useState(false);
  const checkAnim = useRef(new Animated.Value(0)).current;
  const checkOpacity = useRef(new Animated.Value(0)).current;

  const limparErro = (campo) => setErros((e) => ({ ...e, [campo]: "" }));

  const validar = () => {
    const e = {};
    if (!titulo.trim()) e.titulo = "O título é obrigatório.";
    if (!autor.trim()) e.autor = "O autor é obrigatório.";
    const anoNum = parseInt(ano, 10);
    if (!ano.trim()) e.ano = "O ano é obrigatório.";
    else if (isNaN(anoNum) || anoNum < 1 || anoNum > 2100) e.ano = "Ano inválido (1–2100).";
    if (!categoria.trim()) e.categoria = "Selecione uma categoria.";
    setErros(e);
    return Object.keys(e).length === 0;
  };

  const mostrarSucesso = () => {
    setSucesso(true);
    Animated.parallel([
      Animated.spring(checkAnim, { toValue: 1, useNativeDriver: true }),
      Animated.timing(checkOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start(() => {
      setTimeout(() => navigation.goBack(), 900);
    });
  };

  const salvar = async () => {
    if (!validar()) return;
    const dados = {
      titulo: titulo.trim(),
      autor: autor.trim(),
      ano: parseInt(ano, 10),
      categoria: categoria.trim(),
    };
    setSalvando(true);
    try {
      if (isEdicao) {
        await livrosService.atualizar(livroExistente.id, dados);
      } else {
        await livrosService.criar(dados);
      }
      mostrarSucesso();
    } catch (err) {
      Alert.alert("Erro ao salvar", err.message);
    } finally {
      setSalvando(false);
    }
  };

  if (sucesso) {
    return (
      <View style={styles.sucessoContainer}>
        {/* Círculos decorativos */}
        <View style={styles.sucessoCircleOuter} />
        <View style={styles.sucessoCircleInner} />

        <Animated.View
          style={[
            styles.sucessoCirculo,
            {
              transform: [{ scale: checkAnim }],
              opacity: checkOpacity,
            },
          ]}
        >
          <Text style={styles.sucessoIcone}>✓</Text>
        </Animated.View>
        <Text style={styles.sucessoTexto}>
          {isEdicao ? "Livro atualizado!" : "Livro cadastrado!"}
        </Text>
        <Text style={styles.sucessoSub}>Voltando ao acervo...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Cabeçalho ─────────────────────────────── */}
        <View style={styles.cabecalho}>
          <View style={styles.cabecalhoIconeWrap}>
            <Text style={styles.cabecalhoIcone}>{isEdicao ? "✏️" : "📖"}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cabecalhoTitulo}>
              {isEdicao ? "Editar livro" : "Novo livro"}
            </Text>
            <Text style={styles.cabecalhoSub}>
              {isEdicao ? "Altere os campos e salve" : "Preencha os dados abaixo"}
            </Text>
          </View>
        </View>

        {/* ── Campos de texto ───────────────────────── */}
        <View style={styles.grupo}>
          <Text style={styles.grupoTitulo}>📋  Dados do livro</Text>
          <Campo
            label="Título"
            icone="📚"
            value={titulo}
            onChangeText={(t) => { setTitulo(t); limparErro("titulo"); }}
            placeholder="Ex: Dom Casmurro"
            erro={erros.titulo}
            maxLength={200}
          />
          <View style={styles.separador} />
          <Campo
            label="Autor"
            icone="✍️"
            value={autor}
            onChangeText={(t) => { setAutor(t); limparErro("autor"); }}
            placeholder="Ex: Machado de Assis"
            erro={erros.autor}
            maxLength={150}
          />
          <View style={styles.separador} />
          <Campo
            label="Ano de publicação"
            icone="📅"
            value={ano}
            onChangeText={(t) => { setAno(t); limparErro("ano"); }}
            placeholder="Ex: 1899"
            keyboardType="numeric"
            erro={erros.ano}
            maxLength={4}
          />
        </View>

        {/* ── Categorias ────────────────────────────── */}
        <View style={styles.categoriaBloco}>
          <Text style={styles.grupoTitulo}>🏷️  Categoria</Text>
          <View style={styles.chips}>
            {CATEGORIAS.map((cat) => {
              const ativo = categoria === cat;
              const cor = corCategoria(cat);
              const emoji = emojiCategoria[cat] ?? "📖";
              return (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.chip,
                    ativo && {
                      backgroundColor: cor.bg,
                      borderColor: cor.border,
                    },
                  ]}
                  onPress={() => { setCategoria(cat); limparErro("categoria"); }}
                  accessible
                  accessibilityLabel={`Categoria ${cat}`}
                  accessibilityState={{ selected: ativo }}
                  activeOpacity={0.75}
                >
                  <Text style={styles.chipEmoji}>{emoji}</Text>
                  <Text style={[styles.chipTexto, ativo && { color: cor.text, fontWeight: "800" }]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          {erros.categoria ? <Text style={styles.erro}>⚠️  {erros.categoria}</Text> : null}
        </View>

        {/* ── Botão Salvar ──────────────────────────── */}
        <TouchableOpacity
          style={[styles.botao, salvando && styles.botaoDesativado]}
          onPress={salvar}
          disabled={salvando}
          activeOpacity={0.85}
          accessible
          accessibilityLabel={isEdicao ? "Salvar alterações" : "Cadastrar livro"}
          accessibilityRole="button"
        >
          {salvando ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <Text style={styles.botaoIcone}>{isEdicao ? "💾" : "✦"}</Text>
              <Text style={styles.botaoTexto}>
                {isEdicao ? "Salvar alterações" : "Cadastrar livro"}
              </Text>
            </>
          )}
        </TouchableOpacity>

        {isEdicao && (
          <TouchableOpacity
            style={styles.botaoCancelar}
            onPress={() => navigation.goBack()}
            activeOpacity={0.75}
          >
            <Text style={styles.botaoCancelarTexto}>← Cancelar e voltar</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Campo({ label, icone, erro, ...props }) {
  const [focado, setFocado] = useState(false);
  return (
    <View style={styles.campoWrap}>
      <Text style={styles.campoLabel}>
        <Text style={styles.campoIcone}>{icone}  </Text>{label}
      </Text>
      <View style={[styles.inputWrap, focado && styles.inputFocado, erro && styles.inputErro]}>
        <TextInput
          style={styles.input}
          placeholderTextColor={cores.textMuted}
          onFocus={() => setFocado(true)}
          onBlur={() => setFocado(false)}
          accessible
          accessibilityLabel={label}
          {...props}
        />
      </View>
      {erro ? <Text style={styles.erro}>⚠️  {erro}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: cores.bg },
  container: { padding: 16, gap: 16, paddingBottom: 48 },

  // ── Cabeçalho ──────────────────────────────────────
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: cores.surface,
    borderRadius: radius.xl,
    padding: 20,
    borderWidth: 1,
    borderColor: cores.border,
    borderLeftWidth: 4,
    borderLeftColor: cores.primary,
    ...sombra.sm,
  },
  cabecalhoIconeWrap: {
    width: 52,
    height: 52,
    borderRadius: radius.lg,
    backgroundColor: cores.primaryGhost,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: cores.border,
  },
  cabecalhoIcone: { fontSize: 26 },
  cabecalhoTitulo: {
    fontSize: 18,
    fontWeight: "900",
    color: cores.textPrimary,
    letterSpacing: 0.2,
  },
  cabecalhoSub: { fontSize: 13, color: cores.textSecondary, marginTop: 2 },

  // ── Grupo ──────────────────────────────────────────
  grupo: {
    backgroundColor: cores.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: cores.border,
    padding: 20,
    gap: 16,
    ...sombra.sm,
  },
  grupoTitulo: {
    fontSize: 12,
    fontWeight: "800",
    color: cores.textMuted,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
  },
  separador: {
    height: 1,
    backgroundColor: cores.border,
  },
  campoWrap: { gap: 7 },
  campoLabel: { fontSize: 13, fontWeight: "700", color: cores.textSecondary },
  campoIcone: { fontSize: 13 },
  inputWrap: {
    borderWidth: 1.5,
    borderColor: cores.border,
    borderRadius: radius.md,
    backgroundColor: cores.bgCard,
    flexDirection: "row",
    alignItems: "center",
  },
  inputFocado: {
    borderColor: cores.borderFocus,
    backgroundColor: cores.surface,
    ...sombra.sm,
  },
  inputErro: { borderColor: cores.danger, backgroundColor: cores.dangerLight },
  input: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
    color: cores.textPrimary,
    outlineStyle: "none",
  },
  erro: { fontSize: 12, color: cores.danger, fontWeight: "600" },

  // ── Categorias ─────────────────────────────────────
  categoriaBloco: {
    backgroundColor: cores.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: cores.border,
    padding: 20,
    gap: 14,
    ...sombra.sm,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: cores.bgCard,
    borderWidth: 1.5,
    borderColor: cores.border,
  },
  chipEmoji: { fontSize: 13 },
  chipTexto: { fontSize: 12, color: cores.textSecondary, fontWeight: "600" },

  // ── Botão ──────────────────────────────────────────
  botao: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: cores.primary,
    borderRadius: radius.lg,
    paddingVertical: 17,
    ...sombra.md,
    borderWidth: 1,
    borderColor: cores.primaryLight,
  },
  botaoDesativado: { backgroundColor: cores.primaryDark, borderColor: "transparent" },
  botaoIcone: { fontSize: 16 },
  botaoTexto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "900",
    letterSpacing: 0.5,
  },

  botaoCancelar: {
    alignItems: "center",
    paddingVertical: 12,
  },
  botaoCancelarTexto: {
    color: cores.textMuted,
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.2,
  },

  // ── Sucesso ────────────────────────────────────────
  sucessoContainer: {
    flex: 1,
    backgroundColor: cores.bg,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    overflow: "hidden",
  },
  sucessoCircleOuter: {
    position: "absolute",
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: cores.primary,
    opacity: 0.05,
  },
  sucessoCircleInner: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: cores.success,
    opacity: 0.07,
  },
  sucessoCirculo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: cores.successLight,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: cores.success,
    ...sombra.lg,
  },
  sucessoIcone: { fontSize: 46, color: cores.success },
  sucessoTexto: {
    fontSize: 22,
    fontWeight: "900",
    color: cores.textPrimary,
    letterSpacing: 0.3,
  },
  sucessoSub: {
    fontSize: 14,
    color: cores.textMuted,
    fontWeight: "500",
  },
});
