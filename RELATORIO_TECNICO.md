# Relatório Técnico
## Desenvolvimento e Integração de Aplicativo Móvel com API

**Instituição:** IFMA — Campus Timon  
**Disciplina:** Desenvolvimento Mobile com Integração de API  
**Professor:** Dr. Marcos Borges  
**Dupla:** Vitória e Marcelo  
**Data:** Novembro de 2026  

---

## 1. Introdução

Este relatório documenta o desenvolvimento de um sistema de gerenciamento de livros composto por uma API RESTful e um aplicativo móvel integrado a ela. O projeto tem como objetivo prático demonstrar a comunicação entre camadas de software distintas por meio do protocolo HTTP, aplicando conceitos de desenvolvimento mobile, arquitetura de APIs e integração de sistemas.

O sistema permite que o usuário realize operações completas de gerenciamento de registros — listar, consultar, cadastrar, editar e excluir livros — a partir de um dispositivo móvel, com todos os dados persistidos em um banco de dados real.

---

## 2. Objetivos

**Objetivo geral:** Desenvolver e integrar um aplicativo móvel a uma API RESTful, implementando as cinco operações do CRUD de forma funcional e validada.

**Objetivos específicos:**
- Implementar uma API com FastAPI capaz de responder a requisições HTTP (GET, POST, PUT, PATCH, DELETE)
- Persistir os dados em banco de dados SQLite
- Desenvolver um aplicativo React Native com Expo que consuma a API em tempo real
- Garantir tratamento adequado de erros e estados de interface
- Validar os dados tanto no frontend quanto no backend
- Documentar os endpoints e a arquitetura do sistema

---

## 3. Tecnologias Utilizadas

### Backend (API)

| Tecnologia | Versão | Função |
|---|---|---|
| Python | 3.14.0 | Linguagem de programação |
| FastAPI | 0.142.2 | Framework web para a API REST |
| Uvicorn | 0.54.0 | Servidor ASGI |
| Pydantic | 2.13.5 | Validação de dados e schemas |
| SQLite | embutido | Banco de dados relacional |
| python-dotenv | 1.0.1 | Variáveis de ambiente |

### Frontend (Aplicativo Móvel)

| Tecnologia | Versão | Função |
|---|---|---|
| React Native | 0.88.1 | Framework mobile multiplataforma |
| Expo | 58.0.25 | Plataforma de desenvolvimento |
| React Navigation | 6.x | Navegação entre telas |
| Axios | 1.7.9 | Cliente HTTP |

### Ambiente de desenvolvimento

- Sistema operacional: Windows 11
- Editor: Visual Studio Code
- Emulador: Android Virtual Device (API 36 — Android 16)
- Android Studio: instalado
- Ferramenta de testes de API: scripts Python + Uvicorn

---

## 4. Desenvolvimento do Projeto

### 4.1 Arquitetura

O sistema segue uma arquitetura cliente-servidor em duas camadas:

```
[App React Native] ──HTTP/JSON──► [FastAPI] ──SQL──► [SQLite]
```

A API expõe endpoints REST padronizados. O aplicativo consome esses endpoints por meio de uma camada de serviço dedicada (`src/services/api.js`), mantendo a separação de responsabilidades.

### 4.2 Estrutura da API

A API foi organizada em módulos com responsabilidades bem definidas:

- **`database.py`** — conexão com o SQLite, criação das tabelas e seed de dados iniciais
- **`schemas.py`** — modelos Pydantic para validação de entrada e serialização de saída
- **`routes/livros.py`** — handlers dos endpoints CRUD
- **`main.py`** — ponto de entrada, configuração do CORS e registro das rotas

**Decisão técnica relevante:** o banco de dados utiliza SQLite com `sqlite3` nativo do Python, sem ORM, para manter a simplicidade e eliminar dependências compiladas que apresentariam incompatibilidade com o Python 3.14 (que ainda não possui wheels pré-compilados para pacotes como `SQLAlchemy`).

### 4.3 Endpoints implementados

| Método | Rota | Descrição |
|---|---|---|
| GET | /livros/ | Lista todos os livros |
| GET | /livros/{id} | Consulta um livro por ID |
| POST | /livros/ | Cadastra novo livro |
| PUT | /livros/{id} | Atualiza livro completo |
| PATCH | /livros/{id} | Atualiza campos parciais |
| DELETE | /livros/{id} | Remove um livro |

### 4.4 Modelo de dados

```
livros
├── id        INTEGER PRIMARY KEY AUTOINCREMENT
├── titulo    TEXT NOT NULL (1–200 chars)
├── autor     TEXT NOT NULL (1–150 chars)
├── ano       INTEGER NOT NULL (1–2100)
└── categoria TEXT NOT NULL (1–100 chars)
```

### 4.5 Estrutura do Aplicativo Móvel

O aplicativo possui três telas principais:

**ListaLivrosScreen:** exibe todos os livros em cards, com pull-to-refresh e botão flutuante para adicionar. Recarrega automaticamente ao ganhar foco (após criar, editar ou excluir).

**DetalheLivroScreen:** exibe todos os campos de um livro. Possui botões de editar (navega ao formulário com dados preenchidos) e excluir (com confirmação via Alert).

**FormularioLivroScreen:** formulário compartilhado para criar e editar. Valida todos os campos antes do envio. Chips interativos para seleção de categoria. Suporte a teclado (KeyboardAvoidingView).

### 4.6 Camada de serviço HTTP

Toda comunicação com a API é centralizada em `src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: getBaseUrl(),   // 10.0.2.2:8000 no emulador Android
  timeout: 10000,
});

export const livrosService = {
  listar:    ()         => api.get('/livros/').then(r => r.data),
  buscar:    (id)       => api.get(`/livros/${id}`).then(r => r.data),
  criar:     (dados)    => api.post('/livros/', dados).then(r => r.data),
  atualizar: (id, dados)=> api.put(`/livros/${id}`, dados).then(r => r.data),
  excluir:   (id)       => api.delete(`/livros/${id}`),
};
```

O interceptor de resposta do Axios trata todos os erros HTTP de forma centralizada, convertendo os status codes em mensagens compreensíveis para o usuário.

### 4.7 Comunicação emulador–API

O emulador Android não acessa `localhost` do computador diretamente. O endereço correto é `10.0.2.2`, que o Android mapeia para o host do emulador. A função `getBaseUrl()` resolve isso automaticamente:

```javascript
if (Platform.OS === 'android') return 'http://10.0.2.2:8000';
return `http://${DEVICE_IP}:8000`; // para dispositivo físico
```

### 4.8 Estados de interface

Cada tela que depende da API implementa os estados:
- **Carregando:** `ActivityIndicator` centralizado
- **Sucesso:** dados exibidos normalmente
- **Erro:** mensagem contextualizada com botão de nova tentativa
- **Lista vazia:** ícone e mensagem orientadora
- **Formulário inválido:** destaque vermelho nos campos com mensagem de erro

---

## 5. Testes e Resultados

### 5.1 Testes automatizados da API

O arquivo `test_api.py` executa 11 testes contra a API em execução:

| # | Teste | Resultado |
|---|---|---|
| 1 | GET / — status da API | ✅ 200 OK |
| 2 | GET /livros/ — listagem | ✅ 200, 4 livros |
| 3 | GET /livros/1 — consulta individual | ✅ 200, dados corretos |
| 4 | GET /livros/999 — livro inexistente | ✅ 404 Not Found |
| 5 | POST /livros/ — cadastro | ✅ 201 Created, id gerado |
| 6 | PUT /livros/{id} — atualização completa | ✅ 200, campos atualizados |
| 7 | PATCH /livros/{id} — atualização parcial | ✅ 200, campo atualizado, demais preservados |
| 8 | DELETE /livros/{id} — exclusão | ✅ 204 No Content |
| 9 | GET após DELETE — confirma exclusão | ✅ 404 Not Found |
| 10 | POST com dados inválidos | ✅ 422 Unprocessable Entity |
| 11 | GET /livros/ — contagem final | ✅ Total preservado (4) |

**Resultado: 11/11 testes passaram.**

### 5.2 Validações do aplicativo testadas

- Envio de formulário com campos vazios → mensagens de erro por campo
- Ano fora do intervalo (negativo ou > 2100) → erro de validação
- API indisponível → mensagem de conexão recusada com botão de nova tentativa
- Exclusão sem confirmação → Alert de confirmação antes da ação
- Atualização de livro → dados preenchidos no formulário e salvos corretamente

### 5.3 Capturas de tela

*[Inserir capturas das telas: Lista de livros, Detalhe, Formulário de cadastro, Formulário de edição, Confirmação de exclusão]*

---

## 6. Utilização de Inteligência Artificial

A Inteligência Artificial foi utilizada como ferramenta de apoio ao desenvolvimento, atuando nas seguintes frentes:

**Diagnóstico inicial:** análise da estrutura de arquivos existente no projeto para identificar o que estava ausente (banco de dados, operações de escrita, app móvel) e o que poderia ser aproveitado (venv com FastAPI funcionando).

**Geração de código:** os arquivos `database.py`, `schemas.py`, `routes/livros.py`, `main.py` e todos os componentes do app React Native foram gerados com auxílio da IA, com revisão e ajuste posterior. A IA identificou, por exemplo, que o Python 3.14 não possui wheels pré-compilados para `pydantic-core` via Rust, sugerindo reutilizar o venv existente ao invés de criar um novo.

**Resolução de problemas:** a IA identificou e corrigiu o problema de acesso ao servidor local a partir do emulador Android (uso de `10.0.2.2` ao invés de `localhost`).

**Documentação:** estrutura do relatório, README e documentação da API gerados com apoio da IA, revisados e ajustados pela dupla.

A IA não substituiu a compreensão do problema nem a tomada de decisões técnicas, que foram validadas pela equipe durante todo o processo.

---

## 7. Dificuldades Encontradas

**Incompatibilidade do Python 3.14 com pydantic-core:** o ambiente possuía Python 3.14, versão muito recente sem wheels pré-compilados para o pacote `pydantic-core` (que requer compilação Rust). A solução foi reutilizar o venv existente no projeto `api_biblioteca`, que já tinha FastAPI e Pydantic instalados e funcionando.

**Acesso à API a partir do emulador:** o emulador Android não enxerga `localhost` como o computador host. É necessário usar `10.0.2.2` no lugar. Isso foi resolvido na camada de serviço com detecção de plataforma via `Platform.OS`.

**Projeto inicialmente vazio:** a pasta do projeto (`Vitoria e Marcelo`) estava sem nenhum arquivo. Todo o sistema precisou ser construído do zero, da API ao aplicativo móvel.

---

## 8. Conclusão

O projeto atingiu todos os objetivos propostos. A API REST foi implementada com FastAPI e SQLite, expondo os cinco tipos de operação obrigatórios (GET, GET por ID, POST, PUT/PATCH, DELETE) com validação de dados, tratamento de erros adequado e documentação interativa. O aplicativo React Native foi estruturado com separação de responsabilidades, camada de serviço dedicada, estados de interface adequados e navegação entre telas.

A integração entre o app e a API foi validada pelos testes automatizados (11/11 passaram) e pelas operações realizadas diretamente na interface do aplicativo. O sistema está pronto para uso em ambiente de desenvolvimento e demonstração acadêmica.

---

## 9. Referências

- FastAPI Documentation. Disponível em: https://fastapi.tiangolo.com
- React Native Documentation. Disponível em: https://reactnative.dev
- Expo Documentation. Disponível em: https://docs.expo.dev
- React Navigation Documentation. Disponível em: https://reactnavigation.org
- Axios Documentation. Disponível em: https://axios-http.com
- Pydantic Documentation. Disponível em: https://docs.pydantic.dev
- SQLite Documentation. Disponível em: https://sqlite.org/docs.html
- FIELDING, Roy T. *Architectural Styles and the Design of Network-based Software Architectures*. Dissertação de doutorado, University of California, Irvine, 2000.
