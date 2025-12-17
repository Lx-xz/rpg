-- Adicionar colunas para vida, mana e outras contas ao sistema de fichas
ALTER TABLE fichas ADD COLUMN IF NOT EXISTS vida_max INT DEFAULT 20;
ALTER TABLE fichas ADD COLUMN IF NOT EXISTS vida_atual INT DEFAULT 20;
ALTER TABLE fichas ADD COLUMN IF NOT EXISTS mana_max INT DEFAULT 5;
ALTER TABLE fichas ADD COLUMN IF NOT EXISTS mana_atual INT DEFAULT 5;
ALTER TABLE fichas ADD COLUMN IF NOT EXISTS esquiva INT DEFAULT 10;
ALTER TABLE fichas ADD COLUMN IF NOT EXISTS bloqueio INT DEFAULT 10;
ALTER TABLE fichas ADD COLUMN IF NOT EXISTS deslocamento INT DEFAULT 6;
ALTER TABLE fichas ADD COLUMN IF NOT EXISTS esforco INT DEFAULT 5;
ALTER TABLE fichas ADD COLUMN IF NOT EXISTS sanidade INT DEFAULT 20;
ALTER TABLE fichas ADD COLUMN IF NOT EXISTS experiencia INT DEFAULT 0;

-- Atualizar fichas existentes com valores padrão baseados em atributos
UPDATE fichas 
SET 
  vida_max = GREATEST(20 + vigor * 5, 20),
  vida_atual = GREATEST(20 + vigor * 5, 20),
  mana_max = GREATEST(5 + essencia * 3, 5),
  mana_atual = GREATEST(5 + essencia * 3, 5),
  esquiva = GREATEST(10 + agilidade + cognicao, 10),
  bloqueio = GREATEST(10 + forca + vigor, 10),
  deslocamento = 6 + CAST(agilidade * 1.5 AS INT),
  esforco = GREATEST(5 + vigor * 3, 5),
  sanidade = GREATEST(20 + vontade * 5, 20)
WHERE vida_max IS NULL;
