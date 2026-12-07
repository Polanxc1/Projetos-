EnderChest - Sistema de Controle de Estoque

O EnderChest é um sistema web feito para controle de estoque, cadastro de produtos e registro de entradas e saídas de mercadorias.

O projeto foi desenvolvido usando apenas HTML, CSS e JavaScript. Os dados são salvos direto no navegador pelo localStorage, então não precisa instalar programas nem configurar servidor ou banco de dados para rodar.

---

Funcionalidades

* Painel Geral: Mostra o resumo do estoque com a quantidade de produtos cadastrados, o total de unidades, o valor total dos itens e os alertas de produtos com estoque baixo.
* Produtos e Catálogo: Tela para cadastrar novos itens (SKU, nome, categoria, fornecedor, quantidade, estoque mínimo, preço e validade), pesquisar na lista e excluir registros.
* Movimentações e Histórico: Registra entradas e saídas, atualiza o saldo na hora e bloqueia saídas maiores que a quantidade disponível em estoque. Todas as ações ficam registradas na tabela de histórico.
* Exportar CSV: Gera um arquivo .csv com os dados do estoque para abrir no Excel ou Google Planilhas.
* Tema Escuro: Botão para alternar entre o modo claro e escuro, além da opção de restaurar os dados iniciais de exemplo.

---

 Estrutura de Pastas

```text
enderchest-web/
├── index.html          # Painel inicial com resumo e alertas
├── produtos.html       # Cadastro, busca e listagem de produtos
├── movimentacoes.html  # Entradas, saídas, histórico e exportação CSV
├── css/
│   └── style.css       # Estilos das páginas, layout responsivo e temas
└── js/
    └── app.js          # Regras do sistema, validações e salvamento no localStorage

```

---

 Como rodar
 No computador (local)

1. Baixe ou clone o repositório e extraia a pasta se estiver em .zip.
2. Abra a pasta do projeto e clique duas vezes no arquivo index.html.
3. O sistema vai abrir direto no navegador já com alguns produtos e movimentações cadastrados para teste.

Como os dados ficam no localStorage do navegador, qualquer alteração feita fica salva na máquina. Se quiser voltar aos dados originais de teste, clique em Restaurar Demo no topo da página inicial.

 Pelo GitHub Pages

1. Acesse o link do GitHub Pages deste repositório (ou ative em Settings > Pages, escolhendo a branch main e a pasta / (root)).

---

 Tecnologias

* HTML5
* CSS3
* JavaScript
* LocalStorage
