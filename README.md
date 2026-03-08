# Victorious Jiu-Jitsu — Website

Site institucional da academia **Victorious Jiu-Jitsu**, localizada na Maia (Portugal). Desenvolvido em React com Tailwind CSS v4, apresenta todas as modalidades, instrutores, horários e contactos da academia.

---

## Stack Tecnológica

| Tecnologia | Versão | Papel |
|---|---|---|
| React | 18 | UI framework (componentes e hooks) |
| TypeScript | 5 | Tipagem estática |
| Vite | 6 | Build tool e dev server |
| Tailwind CSS | v4 | Estilização utility-first |
| Lucide React | latest | Biblioteca de ícones SVG |
| Vercel | — | Plataforma de deployment |

---

## Estrutura do Projeto

```
victorious-jiu-site/
├── public/
│   ├── logo.jpeg
│   ├── logo2.jpeg
│   ├── logo_fundamentos.jpeg
│   ├── logo_avancado.jpeg
│   ├── logo_kids.jpeg
│   └── ...
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── Navbar.tsx          # Navegação principal + menu mobile
│   │   │   ├── Hero.tsx            # Secção inicial (banner de destaque)
│   │   │   ├── About.tsx           # Sobre a academia
│   │   │   ├── Modalidades.tsx     # Cards das modalidades com modal de detalhe
│   │   │   ├── Cursos.tsx          # Cursos disponíveis com modal de detalhe
│   │   │   ├── Horarios.tsx        # Tabela de horários das aulas
│   │   │   ├── Instrutores.tsx     # Perfis dos instrutores com modal
│   │   │   ├── Avaliacoes.tsx      # Avaliações de alunos (Google Reviews)
│   │   │   ├── CTABanner.tsx       # Banner de call-to-action
│   │   │   ├── Contacto.tsx        # Formulário de contacto + mapa
│   │   │   └── Footer.tsx          # Rodapé do site
│   │   └── page.tsx                # Página principal (composição de todos os componentes)
│   ├── styles/
│   │   └── index.css               # CSS global + tokens Tailwind v4
│   └── main.tsx                    # Entry point da aplicação
├── .vscode/
│   └── settings.json               # Configurações do VS Code (supressão de warnings)
├── vercel.json                     # Configuração de deployment
├── vite.config.ts                  # Configuração do Vite
├── tailwind.config.ts              # (se aplicável)
├── tsconfig.json
└── package.json
```

---

## Componentes

### `Navbar`
Barra de navegação fixa no topo da página. Detecta o scroll para mudar o fundo de transparente para sólido (`bg-[#0A0A0A]`). Inclui menu mobile que expande verticalmente (altura `h-125` = 500px). Links de navegação com smooth scroll para as secções da página.

### `Hero`
Secção de destaque inicial com padding-top `pt-18` (72px) para compensar a navbar fixa. Contém o título principal, slogan e call-to-action para aula experimental. Utiliza imagem de fundo com overlay escuro.

### `About`
Secção "Sobre Nós" com layout de duas colunas (texto + imagem). Lista três pilares da academia — Segurança, Comunidade e Instrutores — cada um com ícone Lucide. Inclui card com localização e card com imagem da academia com borda branca esquerda.

### `Modalidades`
Cards interativos das quatro modalidades oferecidas:
- **Jiu-Jitsu Fundamentos** — Adultos, todos os níveis
- **Jiu-Jitsu Avançado** — Adultos, intermédio/avançado
- **Jiu-Jitsu No-Gi** — Adultos, todos os níveis
- **Jiu-Jitsu Kids** — Crianças (4–12 anos)

Ao clicar num card abre um **modal** com: imagem de cabeçalho, descrição completa, horário, duração, níveis e destaques. O modal fecha com Escape, clique no overlay, ou botão X. Usa `useEffect` para bloquear o scroll da página enquanto o modal está aberto. O botão CTA dentro do modal fecha o modal e faz scroll suave para a secção de contacto (com `setTimeout(150ms)` para aguardar o unlock do overflow).

### `Cursos`
Estrutura idêntica a `Modalidades` — cards com modal de detalhe — aplicada aos cursos/programas específicos da academia. Usa o mesmo padrão de `useState<Curso | null>` para controlar o modal.

### `Horarios`
Tabela de horários semanal das aulas, organizada por dias da semana e modalidade. Layout responsivo em grid.

### `Instrutores`
Cards dos instrutores com foto, nome, faixa e experiência. Ao clicar expande um modal com bio completa, conquistas e especialidades. Mesmo padrão de modal das outras secções.

### `Avaliacoes`
Grelha de avaliações estilo Google Reviews com 5 estrelas. Cada `ReviewCard` suporta expansão/colapso de comentários longos (> 120 caracteres) via botão "Ler mais / Ler menos" com ícones `ChevronDown` / `ChevronUp`. Link externo para o perfil no Google Maps.

### `CTABanner`
Banner de call-to-action com fundo escuro e texto centralizado, convidando o utilizador a agendar uma aula experimental. Botão com link para a secção de contacto.

### `Contacto`
Layout de duas colunas:
- **Esquerda**: morada, telefone, email, mapa Google Maps embutido (com filtro CSS `grayscale + invert` para o tema escuro), links para Instagram e Facebook.
- **Direita**: formulário com campos Nome, Email, Telefone (opcional) e Mensagem. Submit handler com `preventDefault` e `alert` de confirmação (placeholder para futura integração com backend/email service).

### `Footer`
Rodapé com logo, links de navegação, redes sociais e copyright. Fundo `bg-card` (#161616).

---

## Sistema de Temas (Tailwind v4)

O ficheiro `src/styles/index.css` define o sistema de design completo:

```css
@import url("https://fonts.googleapis.com/css2?family=Bebas+Neue&...");
@import "tailwindcss";
@custom-variant dark (&:is(.dark *));
```

### Paleta de Cores (Dark Mode por defeito)

| Token CSS | Valor | Uso |
|---|---|---|
| `--background` | `#0A0A0A` | Fundo principal |
| `--card` | `#161616` | Fundo dos cards |
| `--secondary` | `#111111` | Fundo secundário (secções alternadas) |
| `--input` | `#1A1A1A` | Fundo dos campos de formulário |
| `--border` | `#1E1E1E` | Bordas subtis |
| `--border-strong` | `#333333` | Bordas visíveis |
| `--foreground` | `#FFFFFF` | Texto principal |
| `--muted-foreground` | `#888888` | Texto secundário/apagado |
| `--text-muted` | `#555555` | Texto muito apagado |
| `--primary` | `#FFFFFF` | Cor de destaque (branco) |

### Tipografia

| Tipo | Fonte | Aplicação |
|---|---|---|
| Títulos (`h1`–`h6`) | Bebas Neue | Maiúsculas, display |
| Corpo | Inter | Texto corrido, UI |

Tamanhos definidos globalmente em `@layer base`:
- `h1`: 4.5rem, line-height 1
- `h2`: 3.25rem, line-height 1.1
- `h3`: 1.375rem, line-height 1.3

### Tokens Tailwind v4 (`@theme`)

Mapeamento dos tokens CSS para classes Tailwind utilitárias:

```css
@theme inline {
  --color-card: #161616;           /* → bg-card, from-card, text-card */
  --color-muted-foreground: #888888; /* → text-muted-foreground */
  --color-border: #1e1e1e;         /* → border-border */
  /* ... */
}
```

---

## Trabalho de Migração Tailwind v4

Durante o desenvolvimento foi realizada uma migração sistemática de classes arbitrárias para classes canónicas do Tailwind v4, eliminando todos os avisos de IntelliSense. As alterações foram aplicadas em **11 ficheiros de componentes**.

### Classes Migradas

| Classe Arbitrária | Classe Canónica | Motivo |
|---|---|---|
| `max-w-[1440px]` | `max-w-360` | 360 × 4px = 1440px |
| `pt-[72px]` / `top-[72px]` | `pt-18` / `top-18` | 18 × 4px = 72px |
| `h-[500px]` | `h-125` | 125 × 4px = 500px |
| `h-[600px]` | `h-150` | 150 × 4px = 600px |
| `flex-shrink-0` | `shrink-0` | Sintaxe moderna Tailwind |
| `bg-gradient-to-t` | `bg-linear-to-t` | Tailwind v4: renomeado |
| `z-[100]` | `z-100` | Valor suportado nativamente |
| `text-[#888888]` | `text-muted-foreground` | Token semântico |
| `bg-[#161616]` | `bg-card` | Token semântico |
| `from-[#161616]` | `from-card` | Token semântico (gradiente) |

### Ficheiros Modificados

- `Navbar.tsx` — `max-w-360`, `top-18`, `h-125`, `text-muted-foreground`
- `Hero.tsx` — `pt-18`, `max-w-360`, `text-muted-foreground`, `h-150`
- `About.tsx` — `max-w-360`, `shrink-0`, `text-muted-foreground`, `h-125`
- `Modalidades.tsx` — `max-w-360`, `shrink-0`, `bg-linear-to-t`, `from-card`, `bg-card`, `text-muted-foreground`, `z-100`
- `Cursos.tsx` — `max-w-360`, `z-100`, `text-muted-foreground`, `bg-card`
- `Instrutores.tsx` — `max-w-360`, `z-100`, `text-muted-foreground`
- `Avaliacoes.tsx` — `max-w-360`, `shrink-0`, `bg-card`, `text-muted-foreground`
- `CTABanner.tsx` — `max-w-360`
- `Contacto.tsx` — `max-w-360`, `shrink-0`, `text-muted-foreground`
- `Footer.tsx` — `max-w-360`, `bg-card`
- `Horarios.tsx` — `max-w-360`

---

## Correções de Erros

### 1. `Cannot apply unknown utility class 'text-white'` (Vite runtime)

**Causa**: O `@apply` no `index.css` requer que o Tailwind esteja importado no mesmo ficheiro. A directiva `@import "tailwindcss"` estava ausente.

**Solução**: Adicionar `@import "tailwindcss"` ao `index.css`.

---

### 2. `@import must precede all other statements` (PostCSS)

**Causa**: Após adicionar `@import "tailwindcss"`, o PostCSS expande-o em regras CSS. O `@import url(...)` do Google Fonts a seguir passa a aparecer depois de outras declarações CSS, violando a especificação CSS.

**Solução**: Mover o `@import` do Google Fonts para **antes** do `@import "tailwindcss"`:

```css
/* CORRETO */
@import url("https://fonts.googleapis.com/css2?...");
@import "tailwindcss";
@custom-variant dark (&:is(.dark *));
```

---

### 3. Falsos positivos do VS Code para `@custom-variant`, `@theme`, `@apply`

**Causa**: O validador CSS built-in do VS Code não reconhece as directivas específicas do Tailwind v4.

**Solução**: Criar `.vscode/settings.json`:

```json
{
  "css.lint.unknownAtRules": "ignore"
}
```

---

## Desenvolvimento

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

---

## Deployment

O projecto está configurado para deployment automático na **Vercel**. O ficheiro `vercel.json` define as regras de rewrite para suportar o routing da SPA:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

Qualquer push para o branch principal dispara um novo deployment automático.

---

## Padrões de Código

### Modal Pattern
Todos os modais seguem o mesmo padrão:
```tsx
const [selected, setSelected] = useState<Tipo | null>(null);

// Abrir: onClick={() => setSelected(item)}
// Fechar: onClose={() => setSelected(null)}
// Render: {selected && <Modal item={selected} onClose={...} />}
```

O componente de modal usa `useEffect` para:
- Registar listener de `Escape` para fechar
- Bloquear scroll do body com `overflow: hidden`
- Limpar ambos no `return` (cleanup)

### Smooth Scroll para Secção
```tsx
setTimeout(() => {
  document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" });
}, 150); // aguarda fecho do modal (unlock do overflow)
```

### Secções Alternadas
As secções alternam entre dois fundos para criar ritmo visual:
- `bg-[#0A0A0A]` — fundo principal (Hero, About, Avaliacoes)
- `bg-[#111111]` — fundo secundário (Modalidades, Contacto, Footer)
