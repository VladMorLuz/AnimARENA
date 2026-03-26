export function resolveD20Clash(attacker, defender, rollAtk, rollDef) {
  const critDamageAtk = attacker.nivel === 1 ? 19 : 20;
  const critDamageDef = defender.nivel === 1 ? 19 : 20;

      // Lógica de Empates Especiais
  if (rollAtk === 20 && rollDef === 20) {
    return { 
      damage: 0, 
      target: null, 
      msg: "🔥 CHOQUE ÉPICO! Os dois tiraram 20. As armas colidem e a arena treme, mas ninguém toma dano!" 
    };
  }
  if (rollAtk === 1 && rollDef === 1) {
    return { 
      damage: 0, 
      target: null, 
      msg: "🤡 PORRA!! Os dois tiraram 1. Isso ERA pra ser uma luta??." 
    };
  }
    // Lógica de Ataque Crítico (positivo ou negativo)
  if (rollAtk === 20) {
    return { 
      damage: critDamageAtk, 
      target: defender.id, 
      msg: `💥 ACERTO CRÍTICO! ${critDamageAtk} de Dano indefensável!` 
    };
  }
  if (rollAtk === 1) {
    return { 
      damage: critDamageAtk, 
      target: attacker.id, 
      msg: `💀 FALHA CRÍTICA! ${critDamageAtk} de Dano indefensável!` 
    };
  }
    // Lógica de Defesa Crítica (positiva ou negativa)
  if (rollDef === 20) {
    return { 
      damage: critDamageDef, 
      target: attacker.id, 
      msg: `🛡️ DEFESA PERFEITA! O defensor bloqueou e contra-atacou com ${critDamageDef} de dano crítico!` 
    };
  }
  if (rollDef === 1) {
    return { 
      damage: critDamageDef, 
      target: defender.id, 
      msg: `📉 PELO MENOS TENTA SE DEFENDER! O defensor tomou ${critDamageDef} de dano direto!` 
    };
  }
    // Lógica de Combate regular (sem críticos)
  const difference = rollAtk - rollDef;
  if (difference > 0) {
    return { 
      damage: difference, 
      target: defender.id, 
      msg: `⚔️ Acerto limpo! O ataque perfurou a guarda causando ${difference} de dano.` 
    };
  } else if (difference < 0) {
    const counterDamage = Math.abs(difference);
    return { 
      damage: counterDamage, 
      target: attacker.id, 
      msg: `🔄 CONTRA-ATAQUE! A guarda foi mais forte e o atacante levou ${counterDamage} de dano.` 
    };
  } else {
    return { 
      damage: 0, 
      target: null, 
      msg: "⚔️ Empate! Ninguém se feriu, dessa vez." 
    };
  }
}