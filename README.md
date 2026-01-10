# Jogo da Memória 🧠🎴

Projeto de **Jogo da Memória** desenvolvido com **HTML, CSS e JavaScript puro**, com foco em lógica de programação, controle de estado e manipulação do DOM.

O objetivo principal do projeto foi consolidar conceitos de **JavaScript**, especialmente controle de fluxo, estados de aplicação e interação com a interface, mantendo a estrutura simples e sem dependências externas.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5** – Estrutura da aplicação
* **CSS3** – Estilização, animações e responsividade
* **JavaScript (Vanilla)** – Lógica do jogo e manipulação do DOM

---

## 🎮 Funcionalidades

* Virada de cartas com animação
* Verificação automática de pares
* Bloqueio de interação durante a checagem das cartas
* Contador de tentativas
* Contador de pares encontrados
* Embaralhamento das cartas a cada jogo
* Reset completo do jogo
* Interface responsiva (desktop e mobile)

---

## 🧠 Lógica do Jogo

* O jogo mantém um **estado centralizado**, controlando:

  * Cartas
  * Cartas viradas temporariamente
  * Pares encontrados
  * Tentativas
  * Bloqueio de interação

* Apenas **duas cartas** podem ser viradas por vez

* Cartas já pareadas não podem ser selecionadas novamente

* Após duas cartas viradas:

  * Se forem iguais → permanecem abertas
  * Se forem diferentes → são desviradas automaticamente

---

## 📂 Estrutura do Projeto

```text
📁 jogo-da-memoria
├── index.html
├── style.css
└── script.js
```

---

## ▶️ Como Executar o Projeto

1. Clone este repositório:

   ```bash
   [git clone https://github.com/Devcruzz/Memory-Game.git
   ```

2. Acesse a pasta do projeto:

   ```bash
   cd jogo-da-memoria
   ```

3. Abra o arquivo `index.html` no navegador

> Não é necessário servidor ou instalação de dependências.
