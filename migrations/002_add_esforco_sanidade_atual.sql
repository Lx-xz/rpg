-- Add esforco_atual and sanidade_atual columns to fichas table
ALTER TABLE fichas
ADD COLUMN esforco_atual INT DEFAULT 0,
ADD COLUMN sanidade_atual INT DEFAULT 0;

-- Update existing records with default values based on their max values
UPDATE fichas
SET esforco_atual = COALESCE(esforco, 5)
WHERE esforco_atual = 0;

UPDATE fichas
SET sanidade_atual = COALESCE(sanidade, 20)
WHERE sanidade_atual = 0;
