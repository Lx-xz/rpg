-- Drop tabela antiga
DROP TABLE IF EXISTS fichas CASCADE;

-- Criar tabela nova simplificada
CREATE TABLE fichas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  nome TEXT NOT NULL,
  arquetipo TEXT,
  
  -- Atributos
  forca INTEGER DEFAULT -1,
  agilidade INTEGER DEFAULT -1,
  vigor INTEGER DEFAULT -1,
  intelecto INTEGER DEFAULT -1,
  cognicao INTEGER DEFAULT -1,
  vontade INTEGER DEFAULT -1,
  presenca INTEGER DEFAULT -1,
  carisma INTEGER DEFAULT -1,
  essencia INTEGER DEFAULT -1,
  
  -- Anotações narrativas
  anotacoes_narrativas TEXT,
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE fichas ENABLE ROW LEVEL SECURITY;

-- Política para SELECT: usuários só veem suas próprias fichas
CREATE POLICY "Users can select their own fichas"
ON fichas FOR SELECT
USING (auth.uid() = user_id);

-- Política para INSERT: usuários podem inserir fichas próprias
CREATE POLICY "Users can insert their own fichas"
ON fichas FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Política para UPDATE: usuários podem atualizar suas próprias fichas
CREATE POLICY "Users can update their own fichas"
ON fichas FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Política para DELETE: usuários podem deletar suas próprias fichas
CREATE POLICY "Users can delete their own fichas"
ON fichas FOR DELETE
USING (auth.uid() = user_id);
