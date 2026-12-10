import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { cores, radius, sombra } from "../theme";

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
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onCancelar}
      >
        <TouchableOpacity activeOpacity={1} style={styles.caixa}>
          {/* Linha decorativa no topo */}
          <View style={styles.topBar} />

          {/* Ícone */}
          <View style={styles.iconWrap}>
            <Text style={styles.icon}>🗑️</Text>
          </View>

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
    backgroundColor: "rgba(0,0,0,0.75)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  caixa: {
    backgroundColor: cores.surface,
    borderRadius: radius.xl,
    paddingHorizontal: 28,
    paddingBottom: 28,
    paddingTop: 0,
    width: "100%",
    maxWidth: 360,
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: cores.border,
    ...sombra.lg,
    overflow: "hidden",
  },
  topBar: {
    width: "100%",
    height: 4,
    backgroundColor: cores.danger,
    borderRadius: 0,
    marginBottom: 16,
  },
  iconWrap: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: cores.dangerLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
    borderWidth: 2,
    borderColor: cores.dangerBorder,
  },
  icon: { fontSize: 30 },
  titulo: {
    fontSize: 19,
    fontWeight: "900",
    color: cores.textPrimary,
    textAlign: "center",
    letterSpacing: 0.2,
  },
  mensagem: {
    fontSize: 14,
    color: cores.textSecondary,
    textAlign: "center",
    lineHeight: 22,
    maxWidth: 280,
  },
  botoes: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
    width: "100%",
  },
  botaoCancelar: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: radius.lg,
    backgroundColor: cores.bgCard,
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
    paddingVertical: 14,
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
