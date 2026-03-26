import { atom, map } from 'nanostores';

// ==========================================
// 🗃️ O ROSTER
// ==========================================

    // Tenta puxar as fichas salvas no navegador. Se não tiver nada, começa com um array vazio.
const savedRoster = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('animarena_roster') || '[]') : [];
export const characterRoster = atom(savedRoster);

    // Sempre que a lista de personagens mudar, ele salva automático no LocalStorage.
if (typeof window !== 'undefined') {
  characterRoster.subscribe(val => {
    localStorage.setItem('animarena_roster', JSON.stringify(val));
  });
}

// ==========================================
// 🏟️ A ARENA
// ==========================================

export const combatLog = atom([]);

// Tenta recuperar a luta salva. Se não tiver, começa zerado.
const savedArena = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('animarena_state')) : null;

export const arenaState = map(savedArena || {
  isFighting: false,
  turn: 1,
  activePlayer: 'player1',
  player1: null,
  player2: null
});

if (typeof window !== 'undefined') {
  arenaState.subscribe(val => {
    localStorage.setItem('animarena_state', JSON.stringify(val));
  });
}

// ==========================================
// 🛠️ FUNÇÕES DE CONTROLE
// ==========================================

export function addLog(message) {
  combatLog.set([...combatLog.get(), message]);
}
export function createCharacter(name, charClass, story, image, skills) {
  const newChar = {
    id: crypto.randomUUID(), 
    name,
    charClass,
    story,
    image, 
    skills, 
    nivel: 1,
    vidaMax: 20,
    vida: 20,
    energiaMax: 3,
    energia: 3,
    isDead: false
  };
  
  characterRoster.set([...characterRoster.get(), newChar]);
}

export function startFight(idPlayer1, idPlayer2) {
  const roster = characterRoster.get();
  
  const p1 = JSON.parse(JSON.stringify(roster.find(c => c.id === idPlayer1)));
  const p2 = JSON.parse(JSON.stringify(roster.find(c => c.id === idPlayer2)));

  arenaState.set({
    isFighting: true,
    turn: 1,
    activePlayer: 'player1',
    player1: p1,
    player2: p2
  });
  
  combatLog.set([]);
  addLog(`🔥 A ARENA VAI TREMER! ${p1.name} VS ${p2.name}!`);
}

export function takeDamage(targetId, amount) {
  const state = arenaState.get();
  
  const target = { ...state[targetId] }; 
  
  target.vida = Math.max(0, target.vida - amount);
  
  addLog(`💥 ${target.name} tomou ${amount} de dano! (Vida: ${target.vida}/${target.vidaMax})`);
  
  if (target.vida === 0) {
    target.isDead = true;
    addLog(`☠️ BRUTAL!! ${target.name} FOI JAMBROLHADO! NÃO SOBROU NADA PRO BETA!`);
  }

  arenaState.setKey(targetId, target);
}
// ==========================================
// 🛠️ FUNÇÕES DE EDIÇÃO E REMOÇÃO
// ==========================================

export function deleteCharacter(id) {
  const roster = characterRoster.get();
  characterRoster.set(roster.filter(c => c.id !== id));
}

export function updateCharacter(id, updatedData) {
  const roster = characterRoster.get();
  const index = roster.findIndex(c => c.id === id);
  
  if (index !== -1) {
    roster[index] = { ...roster[index], ...updatedData };
    characterRoster.set([...roster]); 
  }
}