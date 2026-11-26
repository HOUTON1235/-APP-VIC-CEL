import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { cores, radius, sombra } from "../theme";

/**
 * Modal de confirmação que funciona no Web, Android e iOS.
 * Substitui Alert.alert() para ações destrutivas.
 *
 * Props:
 *   visivel     boolean
 *   titulo      string
 *   mensagem    string
 *   onConfirmar () => void
 *   onCancelar  () => void
 *   textoBotao  string  (padrão: "Excluir")
 */
export default function ConfirmModal({
  visivel,
  titulo,
  mensagem,
  onConfirmar,
  onCancelar,
  textoBotao = "Excluir",
}) {
  if (!visivel) return null;

  return (
    <Modal
      transparent
      visible={visivel}
      animationType="fade"
      onRequestClose={onCancelar}
      statusBarTranslucent
    >
      {/* Overlay escuro */}
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onCancelar}
      >
        {/* Caixa do modal — stopPropagation para não fechar ao clicar dentro */}
        <TouchableOpacity activeOpacity={1} style={styles.caixa}>
          {/* Ícone */}
          <View style={styles.iconWrap}>
            <Text style={styles.icon}>🗑️</Text>
          </View>

          {/* Texto */}
          <Text style={styles.titulo}>{titulo}</Text>
          <Text style={styles.mensagem}>{mensagem}</Text>

          {/* Botões */}
          <View style={styles.botoes}>
            <TouchableOpacity
              style={styles.botaoCancelar}
              onPress={onCancelar}
              activeOpacity={0.8}
            >
              <Text style={styles.botaoCancelarTexto}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoConfirmar}
              onPress={onConfirmar}
              activeOpacity={0.8}
            >
              <Text style={styles.botaoConfirmarTexto}>{textoBotao}</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  caixa: {
    backgroundColor: cores.surface,
    borderRadius: radius.xl,
    padding: 28,
    width: "100%",
    maxWidth: 360,
    alignItems: "center",
    gap: 12,
    ...sombra.lg,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: cores.dangerLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  icon: { fontSize: 28 },
  titulo: {
    fontSize: 18,
    fontWeight: "800",
    color: cores.textPrimary,
    textAlign: "center",
  },
  mensagem: {
    fontSize: 14,
    color: cores.textSecondary,
    textAlign: "center",
    lineHeight: 22,
  },
  botoes: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
    width: "100%",
  },
  botaoCancelar: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: radius.lg,
    backgroundColor: cores.bg,
    borderWidth: 1.5,
    borderColor: cores.border,
    alignItems: "center",
  },
  botaoCancelarTexto: {
    fontSize: 15,
    fontWeight: "700",
    color: cores.textSecondary,
  },
  botaoConfirmar: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: radius.lg,
    backgroundColor: cores.danger,
    alignItems: "center",
    ...sombra.sm,
  },
  botaoConfirmarTexto: {
    fontSize: 15,
    fontWeight: "800",
    color: "#fff",
  },
});
