# 📈 CryptoTracker Dashboard

> Um dashboard financeiro em tempo real para acompanhamento de criptomoedas, desenvolvido com JavaScript Moderno (Vanilla JS).

![Status](https://img.shields.io/badge/Status-Completed-success)
![License](https://img.shields.io/badge/License-MIT-blue)

## 📸 Preview
![Dashboard Preview](./preview.png)

## 💻 Sobre o Projeto

Este projeto foi desenvolvido como parte de um desafio prático de Engenharia de Software focado em **Front-end**. O objetivo foi criar uma aplicação que consome dados reais do mercado financeiro sem a utilização de frameworks (como React ou Vue), focando puramente na robustez do **JavaScript (ES6+)**.

O dashboard consome a API pública da **CoinGecko** para exibir o preço, variação e volume das Top 10 criptomoedas do mercado, com atualização automática.

## 🚀 Funcionalidades

- [x] **Dados em Tempo Real:** Conexão direta com a API CoinGecko.
- [x] **Auto-Refresh:** Atualização automática dos dados a cada 30 segundos.
- [x] **Indicadores Visuais:** Cores dinâmicas (Verde/Vermelho) baseadas na variação de preço (24h).
- [x] **Formatação Monetária:** Uso da API `Intl.NumberFormat` para exibir valores precisos em BRL (R$).
- [x] **Tratamento de Erros:** Feedback visual para o usuário em caso de falha na API.

## 🛠️ Tecnologias Utilizadas

- **HTML5** (Estrutura Semântica)
- **CSS3** (Grid Layout & Variáveis)
- **JavaScript ES6+**
  - `Async/Await` para controle de fluxo assíncrono.
  - `Fetch API` para requisições HTTP.
  - `DOM Manipulation` para renderização dinâmica.

## 🧠 Aprendizados Chave

Este projeto consolidou conceitos fundamentais de JavaScript Assíncrono:

1.  **Async/Await vs Promises:** Implementação de um fluxo de código limpo e linear para tratar a resposta da API.
2.  **Imutabilidade & Limpeza:** Estratégia de limpar o container (`innerHTML = ''`) antes de renderizar novos dados para evitar duplicações.
3.  **Clean Code:** Separação de responsabilidades (função de busca, função de renderização e função de formatação).

## 📂 Como Rodar o Projeto

```bash
# Clone este repositório
$ git clone [https://github.com/rhuan-kowic/CryptoTracker-Dashboard.git](https://github.com/rhuan-kowic/CryptoTracker-Dashboard.git)

# Acesse a pasta do projeto
$ cd CryptoTracker-Dashboard

# Abra o arquivo index.html no seu navegador
# Dica: Use o plugin "Live Server" do VS Code para uma melhor experiência.
```
