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
import { cores, radius, sombra, CATEGORIAS, corCategoria } from "../theme";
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
    Animated.sequence([
      Animated.spring(checkAnim, { toValue: 1, useNativeDriver: true }),
      Animated.delay(900),
    ]).start(() => navigation.goBack());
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
        <Animated.View style={[styles.sucessoCirculo, { transform: [{ scale: checkAnim }] }]}>
          <Text style={styles.sucessoIcone}>✓</Text>
        </Animated.View>
        <Text style={styles.sucessoTexto}>
          {isEdicao ? "Livro atualizado!" : "Livro cadastrado!"}
        </Text>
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
        {/* Cabeçalho do formulário */}
        <View style={styles.cabecalho}>
          <Text style={styles.cabecalhoIcone}>{isEdicao ? "✏️" : "📖"}</Text>
          <View>
            <Text style={styles.cabecalhoTitulo}>
              {isEdicao ? "Editar livro" : "Novo livro"}
            </Text>
            <Text style={styles.cabecalhoSub}>
              {isEdicao ? "Altere os campos e salve" : "Preencha os dados abaixo"}
            </Text>
          </View>
        </View>

        {/* Campos */}
        <View style={styles.grupo}>
          <Campo
            label="Título"
            icone="📚"
            value={titulo}
            onChangeText={(t) => { setTitulo(t); limparErro("titulo"); }}
            placeholder="Ex: Dom Casmurro"
            erro={erros.titulo}
            maxLength={200}
          />
          <Campo
            label="Autor"
            icone="✍️"
            value={autor}
            onChangeText={(t) => { setAutor(t); limparErro("autor"); }}
            placeholder="Ex: Machado de Assis"
            erro={erros.autor}
            maxLength={150}
          />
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

        {/* Categorias */}
        <View style={styles.categoriaBloco}>
          <Text style={styles.campoLabel}>
            <Text style={styles.campoIcone}>🏷️ </Text>Categoria
          </Text>
          <View style={styles.chips}>
            {CATEGORIAS.map((cat) => {
              const ativo = categoria === cat;
              const cor = corCategoria(cat);
              return (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.chip,
                    ativo && { backgroundColor: cor.bg, borderColor: cor.text },
                  ]}
                  onPress={() => { setCategoria(cat); limparErro("categoria"); }}
                  accessible
                  accessibilityLabel={`Categoria ${cat}`}
                  accessibilityState={{ selected: ativo }}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.chipTexto, ativo && { color: cor.text, fontWeight: "700" }]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          {erros.categoria ? <Text style={styles.erro}>{erros.categoria}</Text> : null}
        </View>

        {/* Botão */}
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
              <Text style={styles.botaoIcone}>{isEdicao ? "💾" : "✚"}</Text>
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
            <Text style={styles.botaoCancelarTexto}>Cancelar</Text>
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
        <Text style={styles.campoIcone}>{icone} </Text>{label}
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
      {erro ? <Text style={styles.erro}>{erro}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: cores.bg },
  container: { padding: 16, gap: 14, paddingBottom: 48 },

  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: cores.surface,
    borderRadius: radius.lg,
    padding: 18,
    borderWidth: 1,
    borderColor: cores.border,
    ...sombra.sm,
  },
  cabecalhoIcone: { fontSize: 32 },
  cabecalhoTitulo: { fontSize: 18, fontWeight: "800", color: cores.textPrimary },
  cabecalhoSub: { fontSize: 13, color: cores.textSecondary, marginTop: 2 },

  grupo: {
    backgroundColor: cores.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: cores.border,
    padding: 16,
    gap: 16,
    ...sombra.sm,
  },
  campoWrap: { gap: 6 },
  campoLabel: { fontSize: 13, fontWeight: "600", color: cores.textSecondary },
  campoIcone: { fontSize: 13 },
  inputWrap: {
    borderWidth: 1.5,
    borderColor: cores.border,
    borderRadius: radius.md,
    backgroundColor: cores.bg,
    flexDirection: "row",
    alignItems: "center",
  },
  inputFocado: { borderColor: cores.borderFocus, backgroundColor: cores.surface },
  inputErro: { borderColor: cores.danger, backgroundColor: cores.dangerLight },
  input: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: cores.textPrimary,
    outlineStyle: "none",
  },
  erro: { fontSize: 12, color: cores.danger, fontWeight: "500" },

  categoriaBloco: {
    backgroundColor: cores.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: cores.border,
    padding: 16,
    gap: 12,
    ...sombra.sm,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.full,
    backgroundColor: cores.bg,
    borderWidth: 1.5,
    borderColor: cores.border,
  },
  chipTexto: { fontSize: 13, color: cores.textSecondary, fontWeight: "500" },

  botao: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: cores.primary,
    borderRadius: radius.lg,
    paddingVertical: 16,
    ...sombra.md,
  },
  botaoDesativado: { backgroundColor: "#93C5FD" },
  botaoIcone: { fontSize: 16 },
  botaoTexto: { color: "#fff", fontSize: 16, fontWeight: "800" },

  botaoCancelar: {
    alignItems: "center",
    paddingVertical: 12,
  },
  botaoCancelarTexto: { color: cores.textMuted, fontSize: 14, fontWeight: "600" },

  sucessoContainer: {
    flex: 1,
    backgroundColor: cores.bg,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  sucessoCirculo: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: cores.successLight,
    alignItems: "center",
    justifyContent: "center",
    ...sombra.md,
  },
  sucessoIcone: { fontSize: 48, color: cores.success },
  sucessoTexto: { fontSize: 20, fontWeight: "800", color: cores.textPrimary },
});
