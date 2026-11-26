import axios from "axios";
import { Platform } from "react-native";

/**
 * URL base da API.
 *
 * - Android Emulator: 10.0.2.2 aponta para o localhost do computador host.
 * - iOS Simulator / Web / dispositivo físico: usar o IP real da máquina.
 *
 * Para rodar no dispositivo físico, altere DEVICE_IP para o IP da sua rede.
 */
const DEVICE_IP = "10.24.31.30";
const API_PORT = "8000";

function getBaseUrl() {
  if (Platform.OS === "android") {
    // No emulador Android, 10.0.2.2 é o localhost do computador host
    return `http://10.0.2.2:${API_PORT}`;
  }
  if (Platform.OS === "web") {
    // No navegador, a API roda no mesmo computador
    return `http://localhost:${API_PORT}`;
  }
  // Para dispositivo físico iOS ou outro
  return `http://${DEVICE_IP}:${API_PORT}`;
}

const api = axios.create({
  baseURL: getBaseUrl(),
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── Interceptor de resposta — tratamento centralizado de erros ───────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === "ECONNABORTED") {
      return Promise.reject(
        new Error("Tempo de conexão esgotado. Verifique sua rede.")
      );
    }
    if (!error.response) {
      return Promise.reject(
        new Error(
          "Não foi possível conectar à API. Verifique se ela está em execução."
        )
      );
    }
    const status = error.response.status;
    const detail =
      error.response.data?.detail || "Erro desconhecido.";

    if (status === 404) return Promise.reject(new Error(`Não encontrado: ${detail}`));
    if (status === 422) return Promise.reject(new Error(`Dados inválidos: ${detail}`));
    if (status === 500) return Promise.reject(new Error("Erro interno do servidor."));

    return Promise.reject(new Error(detail));
  }
);

// ─── Serviços de Livros ───────────────────────────────────────────────────────

export const livrosService = {
  /** Lista todos os livros */
  listar: () => api.get("/livros/").then((r) => r.data),

  /** Busca um livro pelo ID */
  buscar: (id) => api.get(`/livros/${id}`).then((r) => r.data),

  /** Cria um novo livro */
  criar: (dados) => api.post("/livros/", dados).then((r) => r.data),

  /** Atualiza um livro completo (PUT) */
  atualizar: (id, dados) => api.put(`/livros/${id}`, dados).then((r) => r.data),

  /** Exclui um livro */
  excluir: (id) => api.delete(`/livros/${id}`),
};

export default api;
