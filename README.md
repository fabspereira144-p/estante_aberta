# 📚 Estante Aberta — Biblioteca Comunitária e Resenhas

Projeto desenvolvido para a disciplina de **Desenvolvimento Web**, reunindo práticas de **HTML5 semântico**, **CSS3 responsivo com Design System** e **JavaScript moderno** em uma aplicação web multipáginas.

---

## 🎯 Sobre o Projeto

O **Estante Aberta** simula o portal de uma biblioteca comunitária e clube de leitura. O site permite explorar o catálogo de obras literárias com resenhas curtas, marcar livros de interesse na lista de leitura, acompanhar a disponibilidade de exemplares físicos e o calendário de encontros, realizar o cadastro de leitor e consultar um glossário de termos editoriais.

---

## 🗂️ Estrutura de Arquivos

A arquitetura atual do repositório está organizada da seguinte forma:

```text
projeto2wb_fabricio_john-nick/
├── index.html                    # Página inicial (apresentação e destaques)
├── acervo.html                   # Galeria de livros em Grid com favoritar via JS
├── cronograma.html               # Tabela de exemplares e listas (ol e ul)
├── cadastro.html                 # Formulário completo de cadastro de leitor
├── glossario.html                # Lista de definições (dl) e links externos
├── css/
│   ├── style.css                 # Design System (:root), layout global, formulário e JS states
│   └── paginas-informativas.css  # Estilização específica de tabelas, listas e glossário
├── js/
│   └── main.js                   # Interações DOM (dropdown, classList, confirm e validação)
└── img/
    ├── capa-1984.png
    ├── capa-capitaes.png
    ├── capa-dom-casmurro.png
    ├── capa-duna.png
    └── detalhe-decorativo.png
```

---

## ✨ Requisitos Técnicos Implementados

### 1. HTML5 Semântico e Acessibilidade
* **5 páginas interligadas** utilizando tags semânticas (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>` e `<footer>`).
* Hierarquia rigorosa de títulos (um único `<h1>` por página, sem pular níveis).
* Menu de navegação unificado em todas as páginas indicando a rota ativa com `aria-current="page"`.
* Uso coerente dos três tipos de listas: ordenada (`<ol>`), não ordenada (`<ul>`) e de definições (`<dl>`).
* Tabela semântica (`<caption>`, `<thead>`, `<tbody>`, `<th scope="col">` e `<th scope="row">`).
* Imagens informativas com atributo `alt` descritivo e imagens decorativas com `alt=""`.
* Links externos configurados com `target="_blank"` e `rel="noopener noreferrer"`.

### 2. CSS3 e Design System
* Paleta de cores e tipografia centralizadas por meio de **variáveis CSS em `:root`**, garantindo contraste mínimo superior a **4.5:1**.
* Layout responsivo construído com **Flexbox** e **CSS Grid**, adaptando menus, galerias, tabelas e formulários para telas móveis.
* Estilização de estados interativos no formulário (`:hover`, `:focus`, `:user-invalid` e classe `.campo-invalido`).

### 3. JavaScript Externo (`js/main.js`)
* Carregamento desacoplado via `<script src="js/main.js"></script>` e eventos registrados exclusivamente com `addEventListener`.
* **Menu Dropdown:** abertura e fechamento por alternância de classe CSS e fechamento automático ao clicar fora do menu.
* **Animação via `classList`:** destaque animado (`@keyframes`) nos cards do acervo ao clicar em *"Salvar para Ler"*.
* **Confirmação de Limpeza:** caixa de diálogo `confirm()` interceptando o evento `reset` do formulário antes de apagar os dados.
* **Validação de Formulário:** interceptação do `submit` com `preventDefault()`, sanitização com `trim()`, validação de tamanho mínimo, presença de `@` no e-mail, conferência de senhas iguais e exibição de mensagens de erro diretamente abaixo de cada campo inválido.

---

## 🚀 Como Executar o Projeto

1. Faça o clone ou extraia os arquivos do projeto em seu computador.
2. Abra a pasta `projeto2wb_fabricio_john-nick` no **VS Code** (ou editor de sua preferência).
3. Abra o arquivo `index.html` diretamente no navegador ou utilize a extensão **Live Server** para visualizar em ambiente local.

---

## 👥 Integrantes do Grupo

* **Fabrício** — Arquitetura base, Design System (`css/style.css`), interações em JavaScript (`js/main.js`) e páginas `index.html`, `acervo.html` e `cadastro.html`.
* **John Nick** — Páginas informativas (`cronograma.html` e `glossario.html`) e estilização complementar (`css/paginas-informativas.css`).