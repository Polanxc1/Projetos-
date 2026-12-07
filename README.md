# Projetos-
``

  EnderChest - Sistema de Controle de Estoque

O EnderChest** é um projeto web desenvolvido para controle de estoque, cadastro de produtos e registro de entradas e saídas de mercadorias[cite: 1].

A aplicação foi construída utilizando apenas **HTML, CSS e JavaScript**, salvando todas as informações diretamente no navegador por meio do `localStorage`. Dessa forma, o sistema funciona sem a necessidade de configurar um servidor ou banco de dados externo, facilitando a visualização e a hospedagem no GitHub Pages.

---

 O que o sistema faz

Painel Geral (Dashboard): Mostra um resumo do estoque, incluindo a quantidade de produtos cadastrados, o total de unidades disponíveis, o valor total dos itens e os alertas de produtos que atingiram o estoque mínimo.
Cadastro de Produtos: Permite adicionar novos itens informando código (SKU), nome, categoria, fornecedor, quantidade, estoque mínimo, preço e data de validade, além de contar com campo de busca e opção para excluir itens.
Movimentações e Histórico: Registra entradas e saídas de produtos, atualizando o saldo automaticamente e impedindo saídas maiores do que a quantidade disponível. Todas as operações ficam salvas em uma tabela de histórico.
Exportação para CSV:** Gera uma planilha simples (`.csv`) com os dados atuais do estoque para abrir no Excel ou Google Planilhas.
Modo Escuro (Dark Mode):Botão para alternar entre o tema claro e o tema escuro, além de uma opção para restaurar os dados iniciais de exemplo.

---

 Organização dos Arquivos

```text
enderchest-web/
├── index.html          # Tela inicial com o painel de resumo e alertas
├── produtos.html       # Tela de cadastro, busca e listagem de produtos
├── movimentacoes.html  # Tela de entradas, saídas, histórico e exportação
├── css/
│   └── style.css       # Estilização das páginas, responsividade e temas
└── js/
    └── app.js          # Lógica do sistema, validações e salvamento no localStorage

```

---

 Como rodar o projeto

1. Baixe ou clone este repositório no computador.
2. Abra a pasta do projeto e clique duas vezes no arquivo **`index.html`** para abrir no navegador.

Caso queira acessar online, o projeto também pode ser publicado diretamente pelo **GitHub Pages** selecionando a branch `main` nas configurações do repositório.

---

 Tecnologias utilizadas

* HTML5
* CSS3
* JavaScript (ES6+)
* LocalStorage (Web Storage API)

```

```
