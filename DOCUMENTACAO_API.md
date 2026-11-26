# Documentação da API — Biblioteca IFMA

**Base URL:** `http://localhost:8000`  
**Documentação interativa:** `http://localhost:8000/docs`

---

## Endpoints

### GET /
Verifica se a API está em execução.

**Resposta 200:**
```json
{
  "status": "online",
  "mensagem": "API Biblioteca IFMA Timon está funcionando.",
  "docs": "/docs"
}
```

---

### GET /livros/
Lista todos os livros cadastrados.

**Resposta 200:**
```json
[
  {
    "id": 1,
    "titulo": "Dom Casmurro",
    "autor": "Machado de Assis",
    "ano": 1899,
    "categoria": "Romance"
  },
  {
    "id": 2,
    "titulo": "O Pequeno Príncipe",
    "autor": "Antoine de Saint-Exupéry",
    "ano": 1943,
    "categoria": "Infantil"
  }
]
```

---

### GET /livros/{id}
Retorna um livro específico pelo ID.

**Parâmetro de rota:** `id` (inteiro)

**Resposta 200:**
```json
{
  "id": 1,
  "titulo": "Dom Casmurro",
  "autor": "Machado de Assis",
  "ano": 1899,
  "categoria": "Romance"
}
```

**Resposta 404:**
```json
{
  "detail": "Livro com id 999 não encontrado."
}
```

---

### POST /livros/
Cadastra um novo livro.

**Corpo da requisição:**
```json
{
  "titulo": "O Cortiço",
  "autor": "Aluísio Azevedo",
  "ano": 1890,
  "categoria": "Naturalismo"
}
```

**Regras de validação:**
- `titulo`: string, 1–200 caracteres, obrigatório
- `autor`: string, 1–150 caracteres, obrigatório
- `ano`: inteiro, 1–2100, obrigatório
- `categoria`: string, 1–100 caracteres, obrigatório

**Resposta 201:**
```json
{
  "id": 5,
  "titulo": "O Cortiço",
  "autor": "Aluísio Azevedo",
  "ano": 1890,
  "categoria": "Naturalismo"
}
```

**Resposta 422 (dados inválidos):**
```json
{
  "detail": [
    {
      "type": "greater_than_equal",
      "loc": ["body", "ano"],
      "msg": "Input should be greater than or equal to 1"
    }
  ]
}
```

---

### PUT /livros/{id}
Atualiza todos os campos de um livro existente.

**Parâmetro de rota:** `id` (inteiro)

**Corpo da requisição:** mesmo formato do POST (todos os campos obrigatórios)

**Resposta 200:** livro atualizado  
**Resposta 404:** livro não encontrado

---

### PATCH /livros/{id}
Atualiza parcialmente um livro (apenas os campos enviados).

**Parâmetro de rota:** `id` (inteiro)

**Corpo da requisição (todos opcionais):**
```json
{
  "ano": 1891
}
```

**Resposta 200:** livro com campo atualizado  
**Resposta 404:** livro não encontrado

---

### DELETE /livros/{id}
Remove um livro pelo ID.

**Parâmetro de rota:** `id` (inteiro)

**Resposta 204:** sem conteúdo (exclusão realizada)  
**Resposta 404:** livro não encontrado

---

## Modelo de dados

| Campo | Tipo | Restrições |
|---|---|---|
| id | inteiro | gerado automaticamente |
| titulo | string | 1–200 chars |
| autor | string | 1–150 chars |
| ano | inteiro | 1–2100 |
| categoria | string | 1–100 chars |

---

## Configuração CORS

A API aceita requisições de qualquer origem (`*`).  
Em produção, restringir `allow_origins` ao domínio do aplicativo.

---

## Variáveis de Ambiente (.env)

```env
DATABASE_URL=sqlite:///./biblioteca.db
API_HOST=0.0.0.0
API_PORT=8000
```
