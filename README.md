# Controle de Notas Escolares

Aplicação web front-end para lançamento de notas escolares, cálculo automático de médias e acompanhamento da situação acadêmica dos alunos, com armazenamento local no navegador.

## Funcionalidades

- **Lançamento de Notas:** Cadastro de registros informando **Aluno**, **Disciplina**, **Turma**, **Nota 1** e **Nota 2** (valores de `0` a `10`, com suporte a casas decimais).
- **Cálculo Automático:** A média aritmética simples entre as duas notas é calculada instantaneamente no envio do formulário.
- **Classificação de Status:** Definição automática da situação do aluno com base na média obtida:
  - **Aprovado:** média maior ou igual a `7.0`
  - **Recuperação:** média entre `5.0` e `6.9`
  - **Reprovado:** média abaixo de `5.0`
- **Persistência Local:** Os dados são salvos automaticamente no `localStorage` do navegador, permanecendo disponíveis mesmo após atualizar ou fechar a página.
- **Gerenciamento de Registros:** Possibilidade de excluir lançamentos individualmente direto na tabela.

## Tecnologias Utilizadas

- **HTML5:** Estruturação semântica da interface, formulário e tabela de resultados.
- **Pico.css (v2):** Framework CSS minimalista carregado via CDN para estilização responsiva sem necessidade de escrever folhas de estilo próprias.
- **JavaScript (Vanilla):** Manipulação do DOM, lógica de cálculo, validação e persistência de dados no `localStorage`.

## Estrutura de Pastas

```text
├── index.html
├── README.md
└── JS/
    └── script.js
```

## Como Executar

1. Baixe ou clone os arquivos do projeto mantendo a estrutura de pastas indicada acima.
2. Dê um duplo clique no arquivo `index.html` para abri-lo diretamente em qualquer navegador moderno (não requer servidor ou instalação de dependências).
3. Preencha os dados do aluno no formulário e clique em **Lançar Nota**.