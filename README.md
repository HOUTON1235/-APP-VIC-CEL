<div align="center">

# 📚 Biblioteca IFMA

**Sistema de gerenciamento de livros — App móvel integrado a uma API REST**

![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.142-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.88-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-58-000020?style=for-the-badge&logo=expo&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-embutido-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

<br/>

> Projeto da 4ª etapa — integração entre aplicativo móvel e API REST com CRUD completo de livros.  
> **IFMA Campus Timon · Prof. Dr. Marcos Borges · Vitória & Marcelo**

</div>

---

## ✨ Funcionalidades

| Operação | Endpoint | App |
|---|---|---|
| 📋 Listar livros | `GET /livros/` | Tela principal com busca e pull-to-refresh |
| 🔍 Consultar livro | `GET /livros/{id}` | Tela de detalhe com todas as informações |
| ➕ Cadastrar livro | `POST /livros/` | Formulário com validação de campos |
| ✏️ Atualizar livro | `PUT /livros/{id}` | Mesmo formulário em modo edição |
| 🗑️ Excluir livro | `DELETE /livros/{id}` | Botão com modal de confirmação |

---

## 🏗️ Arquitetura

```
┌─────────────────────┐         HTTP/JSON          ┌──────────────────────┐
│   App React Native  │ ─────────────────────────► │   API FastAPI        │
│   (Expo)            │ ◄───────────────────────── │   (Uvicorn + SQLite) │
└─────────────────────┘                            └──────────────────────┘
```

---

## 📁 Estrutura do Projeto

```
📦 -APP-VIC-CEL
 ├── 📂 api/
 │   ├── 🐍 main.py              ← Ponto de entrada (FastAPI + CORS)
 │   ├── 🐍 database.py          ← Conexão SQLite + seed de dados
 │   ├── 🐍 schemas.py           ← Validação com Pydantic
 │   ├── 📂 routes/
 │   │   └── 🐍 livros.py        ← Endpoints CRUD
 │   ├── 🧪 test_api.py          ← 11 testes automatizados
 │   ├── 📄 .env.example         ← Template de configuração
 │   └── 📄 requirements.txt     ← Dependências Python
 │
 └── 📂 app/
     ├── ⚛️  App.js              ← Navegação principal
     ├── 📂 src/
     │   ├── 📂 services/
     │   │   └── api.js          ← Cliente HTTP (axios)
     │   ├── 📂 screens/
     │   │   ├── ListaLivrosScreen.js
     │   │   ├── DetalheLivroScreen.js
     │   │   └── FormularioLivroScreen.js
     │   ├── 📂 components/
     │   │   ├── LivroCard.js
     │   │   ├── LoadingState.js
     │   │   └── ConfirmModal.js
     │   └── theme.js            ← Design system (cores, sombras)
     └── 📄 package.json
```

---

## 🚀 Como Rodar

### Pré-requisitos

- [Python 3.11+](https://python.org)
- [Node.js 18+](https://nodejs.org)
- [Expo Go](https://expo.dev/go) no celular *(opcional)*

---

### 1️⃣ API (Backend)

```bash
# Entre na pasta da API
cd api

# Instale as dependências
pip install -r requirements.txt

# Inicie o servidor
python main.py
```

✅ API disponível em `http://localhost:8000`  
📖 Documentação interativa em `http://localhost:8000/docs`

<details>
<summary>📸 Como testar pelo Swagger (/docs)</summary>

1. Acesse `http://localhost:8000/docs` no navegador
2. Clique em um endpoint (ex: `GET /livros/`)
3. Clique em **"Try it out"**
4. Clique em **"Execute"**
5. Veja a resposta em JSON logo abaixo

</details>

---

### 2️⃣ Testes automatizados

Com a API em execução, em outro terminal:

```bash
cd api
python test_api.py
```

```
=== TESTES DA API BIBLIOTECA ===

1. GET /  — status da API          ✅ OK
2. GET /livros/  — listagem         ✅ OK  (4 livros)
3. GET /livros/1  — consulta        ✅ OK
4. GET /livros/999  — 404           ✅ OK
5. POST /livros/  — cadastro        ✅ 201 Created
6. PUT /livros/{id}  — atualização  ✅ OK
7. PATCH /livros/{id}  — parcial    ✅ OK
8. DELETE /livros/{id}  — exclusão  ✅ 204 No Content
9. GET após DELETE  — 404           ✅ OK
10. POST inválido  — 422            ✅ OK
11. Contagem final                  ✅ OK

=== TODOS OS TESTES PASSARAM ===
```

---

### 3️⃣ Aplicativo (Frontend)

```bash
# Entre na pasta do app
cd app

# Instale as dependências
npm install --legacy-peer-deps

# Inicie o Expo
npx expo start
```

| Tecla | Ação |
|---|---|
| `w` | Abre no navegador |
| `a` | Abre no emulador Android |
| QR code | Abre no Expo Go (celular) |

> ⚠️ Certifique-se que a API está rodando antes de usar o app.

<details>
<summary>📱 Usando em dispositivo físico</summary>

No arquivo `app/src/services/api.js`, altere o IP para o do seu computador na rede:

```js
const DEVICE_IP = "192.168.x.x"; // use ipconfig para descobrir
```

Celular e computador precisam estar na **mesma rede Wi-Fi**.

</details>

---

## 🛠️ Tecnologias

### Backend
| Lib | Versão | Uso |
|---|---|---|
| FastAPI | 0.142.2 | Framework da API REST |
| Uvicorn | 0.54.0 | Servidor ASGI |
| Pydantic | 2.13.5 | Validação de dados |
| python-dotenv | 1.0.1 | Variáveis de ambiente |
| SQLite | embutido | Banco de dados |

### Frontend
| Lib | Versão | Uso |
|---|---|---|
| React Native | 0.88.1 | Framework mobile |
| Expo | 58.0.25 | Plataforma de desenvolvimento |
| React Navigation | 6.x | Navegação entre telas |
| Axios | 1.7.9 | Requisições HTTP |

---

## 🗄️ Modelo de Dados

```sql
CREATE TABLE livros (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo    TEXT    NOT NULL,  -- 1 a 200 caracteres
    autor     TEXT    NOT NULL,  -- 1 a 150 caracteres
    ano       INTEGER NOT NULL,  -- 1 a 2100
    categoria TEXT    NOT NULL   -- 1 a 100 caracteres
);
```

---

## ⚙️ Variáveis de Ambiente

Copie o `.env.example` para `.env` dentro de `api/`:

```bash
cp api/.env.example api/.env
```

```env
API_HOST=0.0.0.0
API_PORT=8000
```

> O `.env` está no `.gitignore` e **não é versionado**.

---

<div align="center">

Feito com 💜 por **Vitória & Marcelo** — IFMA Campus Timon

</div>
