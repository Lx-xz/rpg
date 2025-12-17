# Context - Aplicação RPG

## Visão Geral
Aplicação web de gerenciamento de fichas de RPG construída com Next.js 14, React, TypeScript e Supabase.

## Stack Tecnológico
- **Frontend**: Next.js 14, React, TypeScript, CSS Modules com SCSS
- **Backend**: Supabase (PostgreSQL + Auth)
- **Estilo Global**: Glassmorphism com backdrop-filter blur
- **Autenticação**: Supabase Auth

## Estrutura de Páginas

### Layout Principal
- `layout.tsx` - Envolve todas as páginas com `<main className="main">`
- `layout.module.css` - Estilos globais glassmorphism para `.content`
- `Header` - Componente global no topo
- `globals.css` - Estilos base

### Rotas Públicas
- `/` - Home (Bem-vindo)
- `/login` - Autenticação

### Rotas Protegidas (Requer Auth)
- `/ficha` - Lista de fichas do usuário
- `/ficha/criar` - Criar nova ficha
- `/ficha/[id]` - Visualizar ficha + Modo Jogo
- `/ficha/[id]/editar` - Editar ficha

## Componentes Reutilizáveis

### AttributeInput
- Localização: `components/AttributeInput/`
- Props: `label`, `value`, `onChange`
- Características:
  - Input numérico com spinner removido
  - Botões +/- com altura 80px
  - Estilos animados com shadowGrow no focus
  - Borderless spinner buttons

### Header
- Localização: `components/Header/`
- Exibido em todas as páginas

## Fluxo de Criação de Ficha

### Página: `/ficha/criar`
```
1. Preencher dados de identificação (Nome, Arquétipo, Raça)
2. Selecionar Nível (default = 1)
3. Distribuir atributos (máx = nível)
4. Visualizar recursos calculados em tempo real com barras
5. Adicionar anotações narrativas
6. Botão "Criar" salva no Supabase
```

**Dados Salvos:**
- Identificação (nome, arquetipo, raca, nivel)
- Atributos (forca, agilidade, vigor, intelecto, cognicao, vontade, presenca, carisma, essencia)
- Recursos calculados (vida_max, mana_max, esquiva, bloqueio, deslocamento, esforco, sanidade)
- Valores iniciais dinâmicos (vida_atual = vida_max, mana_atual = mana_max, etc)
- Anotações narrativas
- user_id (para segurança)

**Validação:**
- Soma de atributos <= nível do personagem
- Mensagens dinâmicas: "Adicione X atributo(s)", "Tire X atributo(s)", "Está correto"

## Fluxo de Visualização e Modo Jogo

### Página: `/ficha/[id]`

**Modo Visualização (padrão):**
- Cabeçalho com nome, nível, arquétipo e raça
- **Seção de Recursos** com barras de progresso:
  - Vida (vermelho): `vida_atual / vida_max`
  - Mana (azul): `mana_atual / mana_max`
  - Sanidade (roxo): valor fixo
  - Esforço, Esquiva, Bloqueio, Deslocamento (apenas valores)
- Seção de 9 Atributos em grid
- Anotações Narrativas (se houver)
- Ações no topo: ← 🎮 ✏️ 🗑️ (apenas emojis)

**Modo Jogo (ao clicar 🎮):**
- Tudo permanece visível na mesma página
- **Seção de Recursos (Editável):**
  - Vida: Barra + botões +/- (vermelho)
  - Mana: Barra + botões +/- (azul)
  - Sanidade: Barra + botões +/- (roxo)
  - Esforço: Quadrados individuais para marcar/desmarcar
- **Seção de Defesa:**
  - Defesa Base: 10
  - Bloqueio (calculado)
  - Esquiva (calculado)
- **Seção de Deslocamento**
- Atributos e Anotações continuam visíveis
- Botão ❌ para sair do modo jogo

**Salva automaticamente no Supabase:**
- vida_atual, mana_atual, sanidade, esforco_atual

## Fluxo de Edição

### Página: `/ficha/[id]/editar`

Segue exatamente o padrão da página de criar:
- Campos de identificação
- Seletor de nível
- Grid de 9 atributos com AttributeInput
- Visualização de recursos calculados com barras
- Campo de anotações
- Botão "Salvar" atualiza no Supabase

## Sistema de Cálculos

**Localização:** `lib/calculations/index.ts`

**Fórmulas:**
- Vida Máxima = 20 + Vigor × 5
- Mana Máxima = 5 + Essência × 3
- Esforço Máximo = 5 + Vigor × 3
- Sanidade = 20 + Vontade × 5
- Esquiva = 10 + Agilidade + Cognição
- Bloqueio = 10 + Força + Vigor
- Deslocamento = 6 + Agilidade × 1.5 (arredondado)

Todos os cálculos são executados em tempo real nas páginas de criar e editar.

## Banco de Dados (Supabase)

### Tabela: fichas
**Campos:**
```
id (UUID) - Chave primária
user_id (UUID) - FK autenticado
nome (text)
arquetipo (text)
raca (text, nullable)
nivel (int)
forca, agilidade, vigor, intelecto, cognicao, vontade, presenca, carisma, essencia (int)
vida_max, vida_atual (int)
mana_max, mana_atual (int)
sanidade (int)
esforco, esforco_atual (int)
esquiva (int)
bloqueio (int)
deslocamento (int)
anotacoes_narrativas (text, nullable)
experiencia (int default 0)
created_at (timestamp)
```

## Styling

### CSS Modules
- `app/layout.module.css` - Main layout e glassmorphism global
- `app/globals.css` - Estilos base globais
- `app/home.module.css` - Página home
- `app/login/login.module.css` - Página login
- `app/ficha/ficha.module.css` - Lista de fichas
- `app/ficha/criar/criar.module.css` - Criar e estilos form
- `app/ficha/[id]/visualizar.module.css` - Visualizar ficha
- `app/ficha/[id]/editar/editar.module.css` - Editar ficha
- `components/AttributeInput/AttributeInput.module.css` - Atributos
- `components/Header/Header.module.css` - Cabeçalho

### Animações
**shadowGrow:**
```css
@keyframes shadowGrow {
  from {
    box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.15);
  }
  to {
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
  }
}
```
Duração: 0.1s ease-out ao fazer focus em inputs

### Cores
- Azul primário: #2563eb
- Vermelho (Vida): #ef4444
- Azul (Mana): #3b82f6
- Roxo (Sanidade): #8b5cf6
- Verde (Positivo): #10b981

## Segurança e Autenticação

- Autenticação via Supabase Auth
- Redirecionamento para /login se não autenticado
- Filtros por user_id em todas as queries
- Cada usuário só pode ver/editar suas fichas

## Fluxo de Lista de Fichas

### Página: `/ficha`
- Busca todas as fichas do usuário autenticado
- Exibe em lista clicável
- Cada ficha é um link para `/ficha/[id]`
- Botão "Criar Nova Ficha" leva a `/ficha/criar`
- Mensagem se não houver fichas

## Migrações

**001_add_vida_mana.sql:**
- Adiciona colunas de recursos dinâmicos
- Faz update em fichas existentes com cálculos baseados em atributos

## Convenções

- TypeScript strict em todo o projeto
- Interfaces para tipos de dados
- Use of React hooks (useState, useEffect, useParams, useRouter)
- Imports organizados: bibliotecas → @/ paths → locais
- CSS Modules com nomes em camelCase
