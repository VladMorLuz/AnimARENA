# 🏟️ AnimARENA - Kaos Edition

> *Um projeto que só existe porque lavar louça dá muito tempo pra pensar, o tédio bateu forte e não tinha absolutamente nada melhor pra fazer da vida.* 🧽✨

Bem-vindo ao **AnimARENA - Kaos Edition**. Este é um protótipo não-oficial e turbinado da 1v1 Arena do canal [AnimaRPG](https://www.youtube.com/@AnimaRPG). 

A ideia aqui foi pegar aquele esquema improvisado de ficha no Google Docs + Owlbear Rodeo e transformar num Web App foda, autossuficiente, no melhor estilo Darkest Dungeon, com direito a animações, gerenciamento de estado e porradaria automatizada. Feito na moralzinha pra ver até onde a brincadeira ia.

## 🛠️ Tecnologias Usadas
* **[Astro](https://astro.build/):** O motor principal. Rápido, leve e excelente pra gerenciar a porra toda.
* **Vanilla JS + HTML/CSS:** Nada de frameworks pesados no front. Lógica bruta e CSS raiz pras animações.
* **[Nanostores](https://github.com/nanostores/nanostores):** Pra gerenciar o estado global (HP, Turnos) sem dor de cabeça.
* **LocalStorage:** O banco de dados do MVP. Tudo fica salvo direto no seu navegador. Fechou a aba? Foda-se, tá tudo lá quando voltar.

---

## 🗺️ Roadmap de Versões

O projeto é vivo. Aqui tá o plano de dominação mundial dessa arena, dividindo o que já temos e o que vem por aí pra transformar isso num jogo completo.

### ✅ v1.0 - O MVP da Rinha (Versão Atual)
A fundação do caos. O essencial pra dois bonecos entrarem na arena e saírem na mão.
- [x] Criação de Projeto em PWA (Instalável no PC/Mobile).
- [x] CRUD completo de personagens (Criar, Editar, Reviver, Deletar).
- [x] Upload de imagens customizadas trituradas em Base64.
- [x] Seleção de lutadores no Menu Principal.
- [x] **Combat Engine Básica:** Resolução de D20 vs D20 com matemática de diferença de dados.
- [x] **Regra Nível 1:** Teto de 19 de dano no crítico pra evitar hit-kill no primeiro turno.
- [x] Log de Combate em tempo real.
- [x] **Cinemática Darkest Dungeon:** Sprites animados com CSS (zoom, knockback, flash de dano, poses de ataque, defesa e counter) baseados no resultado dos dados.

### 🚧 v2.0 - A Era dos Dados e Habilidades
O próximo passo é abandonar o "RNG invisível" e botar o sistema real do AnimaRPG pra rodar.
- [ ] Implementação de **Dados 3D físicos** quicando na tela com a biblioteca `@3d-dice/dice-box`.
- [ ] Criação do banco de dados real de Habilidades (`skills.json`).
- [ ] Uso do dado D6 e consumo de Energia para ativar as skills.
- [ ] Tela de Criação puxando a lista oficial de skills em vez de placeholders.

### 💎 v3.0 - Polimento Visual e Sonoro
Quando a mecânica estiver perfeita, a gente foca na imersão e na qualidade de vida.
- [ ] Efeitos Sonoros (SFX): Barulho de espadada, magia, dados rolando e morte.
- [ ] **Popups de Morte:** O glorioso GIF pulando na tela quando o HP de alguém zera.
- [ ] Editor e Cropper de Imagem nativo na hora de criar a ficha (pra ninguém ficar com a foto esmagada).
- [ ] Melhorias no layout mobile.

---

## 🎲 Como rodar essa bagaça no seu PC

Se você quiser clonar esse repositório e rodar localmente pra testar ou modificar:

1. Tenha o [Node.js](https://nodejs.org/) instalado.
2. Clone o repositório e entre na pasta do projeto:
   ```bash
   git clone [https://github.com/SEU-USUARIO/animarena.git](https://github.com/SEU-USUARIO/animarena.git)
   cd animarena
3. Instale as dependências:
    npm install
4. Rode o servidor:
    npm run dev
5. Abra o link fornecido e aproveite!