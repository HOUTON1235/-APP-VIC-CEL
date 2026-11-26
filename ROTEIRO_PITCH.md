# Roteiro do Pitch — 5 minutos
## Biblioteca IFMA: App + API

---

## 0:00 – 0:30 | Apresentação

> "Bom dia/boa tarde. Somos Vitória e Marcelo.
> Desenvolvemos o sistema **Biblioteca IFMA** — um aplicativo mobile integrado a uma API REST para gerenciamento de livros.
> O problema que resolvemos: um acervo de livros precisa ser consultado e atualizado de qualquer lugar, em tempo real, a partir de um celular."

---

## 0:30 – 1:00 | Tecnologias e Arquitetura

> "O sistema tem duas camadas:
>
> **API:** Python com FastAPI, banco SQLite, rodando localmente na porta 8000.
>
> **App:** React Native com Expo — funciona em Android, iOS e web com um único código.
>
> A comunicação é feita via HTTP/JSON. A URL base é configurada automaticamente: no emulador Android usamos 10.0.2.2, que aponta pro computador host."

*[Mostrar diagrama rápido: App → HTTP → API → SQLite]*

---

## 1:00 – 3:30 | Demonstração das Funcionalidades

### Listagem (1:00 – 1:30)
> "Ao abrir o app, a tela principal busca todos os livros da API e exibe em cards. Podemos puxar para baixo para atualizar."

*[Mostrar a lista carregando — 4 livros aparecem]*

### Consulta individual (1:30 – 2:00)
> "Ao tocar em um livro, fazemos um GET por ID. Aqui vemos todos os dados: título, autor, ano e categoria."

*[Tocar em Dom Casmurro — mostrar tela de detalhe]*

### Cadastro (2:00 – 2:30)
> "No botão +, abrimos o formulário. Os campos são validados antes do envio — vou propositalmente deixar o título em branco para mostrar o erro."

*[Mostrar validação. Depois preencher corretamente e cadastrar.]*
> "POST enviado, 201 Created, novo livro aparece na lista."

### Atualização (2:30 – 3:00)
> "Ao tocar no livro que acabei de criar e clicar em Editar, o formulário carrega os dados atuais. Vou mudar a categoria..."

*[Editar e salvar. Mostrar que os dados foram atualizados.]*

### Exclusão (3:00 – 3:30)
> "Na tela de detalhe, o botão Excluir pede confirmação antes de agir. Confirmo e o livro é removido — 204 No Content. A lista é atualizada automaticamente."

*[Mostrar o Alert de confirmação e a remoção da lista]*

---

## 3:30 – 4:30 | Integração e Dificuldades Técnicas

> "Toda comunicação HTTP está centralizada no arquivo `src/services/api.js`. Nenhum componente de tela faz requisição diretamente — isso facilita manutenção e testes.
>
> Usamos interceptors do Axios para converter erros HTTP em mensagens legíveis ao usuário. Se a API cair, o app mostra uma mensagem e um botão de nova tentativa — sem tela congelada.
>
> A maior dificuldade foi a incompatibilidade do Python 3.14 com o pydantic-core: a versão ainda não tem wheel pré-compilado e exige compilação Rust, que falhou. Resolvemos reutilizando o ambiente virtual de outro projeto da máquina que já tinha FastAPI instalado e funcionando.
>
> A segunda dificuldade foi o emulador não acessar localhost. No Android, o IP correto para o host é 10.0.2.2 — resolvido com detecção de plataforma no código."

---

## 4:30 – 5:00 | Resultados, IA e Conclusão

> "Executamos 11 testes automatizados na API — todos passaram: GET, POST, PUT, PATCH, DELETE, validação 422, 404 correto.
>
> A IA foi usada para acelerar a geração de código e diagnosticar a incompatibilidade do Python. Todas as decisões técnicas foram revisadas por nós.
>
> O sistema está funcional, integrado e documentado. Obrigado."

---

## Dicas de apresentação

- Ter a **API já rodando** antes de iniciar o pitch
- Ter o **emulador ou celular com Expo Go** pronto na tela de lista
- Falar pausado — 5 minutos é tempo suficiente, não precisa correr
- Se der erro de conexão ao vivo: mostrar os testes automatizados como prova de funcionamento
