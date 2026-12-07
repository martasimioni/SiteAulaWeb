# O Diário Místico

Projeto avaliativo desenvolvido para a disciplina **Introdução ao Desenvolvimento Web (FACET-SNP-319 — UNEMAT, 2026.2)**.

## Sobre o Projeto
**O Diário Místico** é um website voltado a estudantes e pessoas interessadas em autoconhecimento, que integra os 22 Arcanos Maiores do Tarot à Psicologia Analítica de Carl Jung (tendo como referência a obra *Jung e o Tarô*, de Sallie Nichols).

### Estrutura de Páginas
- `index.html` — Apresentação da proposta e relação entre Tarot e Psicologia Analítica.
- `catalogo.html` — Catálogo completo dos 22 Arcanos Maiores e tabela de correspondências com arquétipos junguianos.
- `metodos.html` — Métodos de tiragem adaptados à linguagem analítica (Tiragem Simples, Tríade Psíquica e Mandala Psíquica).
- `tiragem.html` — **Oráculo Virtual** interativo em JavaScript, com áudio ambiente, embaralhamento dos 22 Arcanos Maiores e sorteio de carta única para reflexão.
- `inscricao.html` — Formulário de inscrição para o grupo de estudos.

## Tecnologias e Recursos Aplicados
- **HTML5 Semântico:** `header`, `nav`, `main`, `section`, `article`, `figure`, `table`, `form` e `footer`, com hierarquia de títulos, `alt` nas imagens e `label` nos campos.
- **CSS3 Externo (`main.css`):** identidade visual em roxo-noite, lilás e dourado pastel; variáveis CSS; seletores de elemento, classe, combinadores e atributos; Box Model; Flexbox e CSS Grid; responsividade (`@media`) para celular e computador; estados `:hover` e `:focus`; pseudoelementos (`::before` e `::after`); posicionamento (`sticky` e `absolute`); e estilo de impressão (`@media print`).
- **JavaScript Externo (`oraculo.js`):** eventos de clique, embaralhamento Fisher-Yates dos 22 Arcanos Maiores, controle de estado, tratamento de usos repetidos/inválidos e atualização dinâmica do DOM.
- **JavaScript Externo (`oraculo.js`, `catalogo.js` e `inscricao.js`):** Oráculo Virtual com embaralhamento Fisher-Yates dos 22 Arcanos Maiores e sorteio interativo; filtro em tempo real e botão "Voltar ao topo" no catálogo; validação e confirmação dinâmica do formulário de inscrição no DOM.
- **Identidade e acabamento:** Favicon vetorial (`favicon.svg`), animações suaves em CSS e publicação online via GitHub Pages.

## Acesso Online
- **GitHub Pages:** https://martasimioni.github.io/SiteAulaWeb/

## Autoria e Contribuição
- **Marta** *(projeto individual)* — Concepção do tema, curadoria de conteúdo e imagens, estruturação semântica das páginas HTML, estilização responsiva e de impressão em CSS e implementação da lógica interativa do Oráculo Virtual em JavaScript.

## Como Abrir o Website
1. Clone ou baixe este repositório em seu computador (certifique-se de manter a pasta `imagens/` e o arquivo `audio.mp3` junto aos arquivos HTML, CSS e JS).
2. Abra o arquivo `index.html` diretamente em qualquer navegador moderno (Chrome, Firefox, Edge ou Safari).
3. Utilize o menu superior para navegar entre as páginas e acesse **Oráculo Virtual** (`tiragem.html`) para testar a funcionalidade em JavaScript.
