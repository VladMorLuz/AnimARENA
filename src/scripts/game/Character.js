export class Character {
  constructor(id, name, level = 1) {
    this.id = id; 
    this.name = name;
    this.level = level;
    this.vidaMax = 20; 
    this.vida = this.vidaMax;
    this.energiaMax = 3;
    this.energia = this.energiaMax;
    this.isDead = false;
  }

  takeDamage(amount) {
    if (this.isDead) return 0;
    
    const actualDamage = Math.min(this.vida, amount);
    this.vida -= actualDamage;
    
    if (this.vida === 0) {
      this.isDead = true;
    }
    
    return actualDamage;
  }

  useEnergy(amount) {
    if (this.energia >= amount) {
      this.energia -= amount;
      return true; 
    }
    return false;
  }
}