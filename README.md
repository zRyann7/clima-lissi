# Clima Emily — Painel Interativo de Previsão do Tempo

Aplicação web responsiva desenvolvida em React + Vite que consome dados meteorológicos em tempo real e previsões estendidas a partir de uma API pública.

## 🌐 Aplicação Publicada

- **Acesse online:** [link.](https://clima-emily.vercel.app/)

## 💡 Problemática

Dados meteorológicos brutos retornados por APIs públicas vêm estruturados em objetos JSON extensos, com temperaturas em Kelvin, timestamps em UTC, velocidades em metros por segundo e previsões fragmentadas em blocos de 3 em 3 horas. Para o usuário comum, interpretar esses dados diretamente é inviável. O desafio foi transformar essas respostas técnicas em uma interface visual limpa, responsiva e intuitiva.

## 🎯 Objetivo da Aplicação

Desenvolver um painel interativo capaz de consultar, tratar e apresentar informações climáticas atuais, horárias e diárias de qualquer cidade do mundo, seguindo o fluxo de planejamento:

`Problemática → Usuário → Requisitos → API → Dados → Arquitetura → Componentes → Interface`

## 🛠️ Tecnologias Utilizadas

- **React 19** (componentização, gerenciamento de estado com `useState` e efeitos com `useEffect`)
- **Vite** (ambiente de desenvolvimento e empacotamento)
- **JavaScript (ES6+)** (Fetch API, `Promise.all`, manipulação de arrays e `localStorage`)
- **CSS3** (Flexbox, CSS Grid e Media Queries com abordagem *mobile-first*)

## 🔌 API Utilizada

- **OpenWeatherMap API** ([openweathermap.org](https://openweathermap.org/))
  - `/data/2.5/weather`: retorna condições climáticas atuais, sensação térmica, umidade, pressão atmosférica e velocidade do vento.
  - `/data/2.5/forecast`: retorna a previsão detalhada em intervalos de 3 horas para os próximos 5 dias.

## ✨ Principais Funcionalidades

- **Tela inicial (Lobby):** recebe o usuário com atalhos de cidades para consulta imediata e visão geral dos recursos do painel.
- **Busca por cidade:** consulta dinâmica de qualquer localidade com indicador de carregamento e tratamento de erros (cidade não encontrada, chave inválida ou falha de rede).
- **Cidades favoritas:** permite salvar e remover cidades no navegador (`localStorage`) para alternar rapidamente entre locais de interesse.
- **Alternância de unidade (°C / °F):** conversão instantânea das temperaturas na interface sem realizar novas requisições à API.
- **Previsão horária e para 5 dias:** tratamento dos blocos de 3 horas da API para exibir as próximas horas e calcular temperaturas mínimas e máximas diárias.
- **Interface responsiva:** layout adaptado para smartphones, tablets e desktops.

## 🚀 Como Executar o Projeto

1. Clone o repositório:
   ```bash
   git clone [https://github.com/EmillyTheury/clima-do-tempo.git](https://github.com/EmillyTheury/clima-do-tempo.git)
   cd Emily