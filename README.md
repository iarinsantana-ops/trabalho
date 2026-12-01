# Controle de Notas Escolares

Aplicação web front-end para lançamento e consulta de notas escolares, com sistema de autenticação por perfis (**Professor** e **Aluno**), cálculo automático de médias e armazenamento local no navegador (`localStorage`), sem necessidade de back-end ou banco de dados.

## Funcionalidades

### Autenticação e Perfis de Acesso
- **Cadastro e Login:** Criação de contas e acesso persistidos no `localStorage` do navegador.
- **Visualização de Senha:** Botão de alternância (`👁️` / `🙈`) para mostrar ou ocultar a senha nos formulários de login e cadastro.
- **Perfil Professor (Admin):**
  - Acesso ao formulário de lançamento de notas com autocompletar (`<datalist>`) dos alunos cadastrados.
  - Visualização das notas de todos os alunos e turmas.
  - Permissão para excluir registros individualmente.
- **Perfil Aluno:**
  - Visualização restrita exclusivamente às suas próprias notas, médias e situação acadêmica (sem acesso ao formulário de lançamento ou botão de exclusão).

### Gestão de Notas
- **Lançamento de Notas:** Registro informando **Aluno**, **Disciplina**, **Turma**, **Nota 1** e **Nota 2** (valores de `0` a `10`, com suporte a casas decimais).
- **Cálculo Automático:** A média aritmética simples entre as duas notas é calculada instantaneamente no envio do formulário.
- **Classificação de Status:** Definição automática da situação do aluno com base na média obtida:
  - **Aprovado:** média maior ou igual a `7.0`
  - **Recuperação:** média entre `5.0` e `6.9`
  - **Reprovado:** média abaixo de `5.0`
- **Persistência Local:** Tanto os usuários cadastrados quanto os lançamentos do boletim permanecem salvos no navegador mesmo após atualizar ou fechar a página.

## Acesso Padrão (Admin)

Na primeira execução, o sistema cria automaticamente uma conta de administrador para testes:

- **E-mail:** `admin@escola.com`
- **Senha:** `123`

## Tecnologias Utilizadas

- **HTML5:** Estruturação semântica das telas de autenticação, formulário e tabela de resultados.
- **Pico.css (v2):** Framework CSS minimalista carregado via CDN para estilização responsiva sem necessidade de escrever CSS customizado.
- **JavaScript (Vanilla):** Controle de rotas/telas, validação de login, filtragem por perfil, cálculo de médias e persistência no `localStorage`.

## Estrutura de Pastas

```text
├── index.html
├── README.md
└── JS/
    └── script.js
```

## Como Executar

1. Baixe ou clone os arquivos do projeto mantendo a estrutura de pastas acima.
2. Dê um duplo clique no arquivo `index.html` para abri-lo diretamente em qualquer navegador moderno (não requer servidor ou instalação de dependências).
3. Acesse com o login padrão de professor (`admin@escola.com` / `123`) para lançar notas ou crie novas contas de **Aluno** e **Professor**.