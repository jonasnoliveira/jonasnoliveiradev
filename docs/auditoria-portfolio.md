# Auditoria do portfólio: jonasdev.com.br

Data: 09/12/2026 · Versão auditada: `46743c3` (produção, Next 14.2.35 + Tailwind 3 + daisyUI)

## Lighthouse: antes

| Categoria       | Mobile | Desktop |
|-----------------|:------:|:-------:|
| Performance     | 99     | 99      |
| Acessibilidade  | 95     | 96      |
| Boas práticas   | 100    | 100     |
| SEO             | 100    | 100     |

Mobile: FCP 1,1 s · LCP 2,3 s · TBT 0 ms · CLS 0 · 278 KiB transferidos.
Falhas apontadas: contraste de cor, CSS bloqueando a renderização (~90 ms), JS legado (~11 KiB) e cadeia de dependências de rede.

> O Lighthouse "SEO 100" só checa o básico (title, meta description, status HTTP). Hoje não existem robots.txt nem sitemap.xml (ambos 404), hreflang, canonical, JSON-LD ou versão `/en` indexável. A nota alta esconde esses buracos.

## Lighthouse: depois (produção, `6344fa8`, 10/12/2026)

| Categoria       | Mobile | Desktop |
|-----------------|:------:|:-------:|
| Performance     | 96–97  | 100     |
| Acessibilidade  | 100    | 100     |
| Boas práticas   | 100    | 100     |
| SEO             | 100    | 100     |

Mobile: LCP 2,6 s · TBT 30–80 ms · CLS 0. Desktop: LCP 0,5 s.
`robots.txt`, `sitemap.xml` (com hreflang), canonical, JSON-LD `Person`, imagem OG por idioma e `/en` indexável agora existem.
O que ainda resta no Lighthouse: ~80 KiB de JS não usado na primeira carga (formulário com Zod/RHF e motion) e ~14 KiB de polyfills legados.

## Notas (0–10)

| Eixo | Nota |
|---|:-:|
| Primeira impressão de recrutador (6 s) | 5 |
| Clareza da proposta de valor e resultados | 6 |
| Design e UI | 5 |
| Performance | 8 |
| Acessibilidade | 6 |
| SEO técnico | 3 |
| Qualidade de código e arquitetura | 4 |

## Problemas priorizados

### P0: impedem a avaliação ou quebram algo
1. **Tema claro não existe.** O toggle alterna entre `winter` (tema que não está registrado no daisyUI, então cai no tema padrão escuro) e `dark`. Os dois "modos" são escuros. Além disso, `Experience` usa `text-white` fixo e os ícones usam `text-white`.
2. **O inglês não é indexável.** O idioma é decidido no cliente via Context + localStorage. Só o PT vai para o HTML, `/en` dá 404 e não há hreflang. Para o Google e para os robôs de ATS, o site só existe em português.
3. **SEO técnico ausente:** sem `robots.txt`, `sitemap.xml`, canonical, JSON-LD `Person` ou imagem OG correta. O `preview.png` é declarado como 800×600 e também 1800×1600 (as duas não podem ser verdade). `icons.other.rel` concatena `process.env.SEO_LOGO`, que resulta em `"/images/logos/undefined"`.
4. **O formulário de contato não envia nada.** Ele abre o WhatsApp após 2 s com `setTimeout`, e esse popup pode ser bloqueado. Não há validação de schema, anti-spam nem feedback real de erro.

### P1: primeira impressão e conversão
5. **Hero genérico.** "Olá, eu sou Jonas Oliveira" com gradiente ocupa a tela inteira. O cargo, os resultados e as ações só aparecem depois. O único CTA, "Saber mais", rola a página. Não há botões de CV, LinkedIn, GitHub ou contato acima da dobra nem métricas de impacto.
6. **Projetos sem formato de case.** Há uma descrição e uma lista de bullets, mas falta a estrutura problema → o que fiz → resultado. As métricas fortes (5 mil solicitações/mês, 72 h, 22 integrações, 500M+ linhas, 1.600+ testes) ficam misturadas no texto.
7. **O CV não tem versão PDF pronta.** Depende do `window.print()` do navegador, e o idioma vem do localStorage, então o mesmo link pode abrir em PT ou EN.
8. **Âncoras caem no lugar errado.** Por exemplo, abrir `/#projects` no mobile mostrou a seção Sobre: o conteúdo é montado no cliente com animações de entrada, então a altura muda depois do scroll.

### P2: design e UI
9. **Títulos de seção todos iguais**, em gradiente roxo→rosa centralizado, e cards de "glass" em tudo. Fica com cara de template e a hierarquia é fraca.
10. **`text-justify` em parágrafos longos.** No mobile isso abre "rios" de espaço em branco e piora a leitura.
11. **O botão flutuante de WhatsApp cobre o texto no mobile.** Ele fica dentro de `ContactUs.tsx`, com `animate-bounce` infinito que distrai e ignora reduced-motion. Há também um `FloatingWhatsAppButton` duplicado que é importado mas não é usado.
12. **Tecnologias:** ~40 ícones coloridos sem indicar o nível de uso ou onde cada um foi usado, o que gera ruído.
13. **O header mobile** tem o texto "Configurações" fixo em PT.

### P2: acessibilidade (WCAG 2.2 AA)
14. Contraste insuficiente apontado pelo Lighthouse: textos `base-content/60` e texto em gradiente sobre fundo escuro.
15. O seletor de idioma não tem `aria-pressed` nem `lang` nos botões. O toggle de tema tem `aria-label` fixo em inglês. O botão do menu mobile não tem `aria-expanded` nem `aria-controls`.
16. Animações de entrada (framer-motion) não respeitam `prefers-reduced-motion`.
17. Não há link "pular para o conteúdo" e os estados de foco visíveis são inconsistentes.
18. `<html lang="pt-BR">` fica fixo mesmo quando o conteúdo é inglês.

### P3: performance
19. A página inteira é Client Component, e o JS inicial é de 185 kB (85 kB só da home). framer-motion, o dicionário de traduções com JSX e todos os react-icons vão para o cliente.
20. Há CSS bloqueando a renderização e JS legado: polyfills do Next 14 e do browserslist desatualizado.

### P3: código e arquitetura
21. `LanguageContext.tsx` tem 568 linhas com tipos, conteúdo PT/EN e JSX (`ReactNode`) misturados. Não há verificação de paridade de chaves entre PT e EN.
22. `next/head` em `app/page.tsx` não tem efeito no App Router. O `generateMetadata` não é por idioma.
23. Código morto: `Contact.tsx` não é usado, `next.svg` e `vercel.svg` também não, e há estilos `:root` herdados do create-next-app.
24. Não há testes nem CI no GitHub (apenas o build da Vercel). O `next lint` está depreciado.
25. Stack desatualizada: Next 14 e React 18, enquanto a versão atual é Next 16 + React 19. daisyUI e Tailwind 3 também estão desatualizados.
26. O deploy quebrava porque o projeto na Vercel estava com Node 20.x, que foi descontinuado. **Corrigido** em `3ee7dd6` com `engines.node = 24.x`.

## Conteúdo: preciso da sua confirmação (TODO)
O site atual cita tecnologias que **não estão** na lista de fatos que você me passou. Pela regra "não inventar", vou removê-las, a menos que você confirme:
- **Sobre / stack:** Python, FastAPI, Docker, Kubernetes, Express, Redux, Tailwind, shadcn/ui, MySQL, MongoDB, RabbitMQ, Prisma, Jest, Vitest, GitHub Actions, Grafana, Nginx, Jira, Linux, além de "Claude Code, Cursor e MCP".
- **Uai Code:** a descrição atual menciona "financeiro, estoque e notas fiscais", "transporte e entregas" e "Azure e Docker".
- Você tem **foto** para o hero/CV? Prefere **sem foto**?
- Métricas do hero (proposta): **~84% menos custo de infra**, **deploy de ~16 para 2–3 min**, **5 mil solicitações/mês de semanas para horas**. Alternativa: 500M+ linhas em BI.

## Plano da Fase 2 (resumo)
1. Next 16 + React 19, Tailwind 4 + shadcn/ui, ESLint flat config e remoção de daisyUI, autoprefixer e código morto.
2. Rotas `/pt` e `/en` renderizadas no servidor, com dicionários tipados só de dados, hreflang, canonical, metadata por idioma, `lang` correto e redirecionamento de `/` pelo Accept-Language.
3. Novo design:
   - Hero com proposta de valor, 3 métricas e CTAs (contato, LinkedIn, GitHub, CV PDF PT/EN).
   - Cases de projeto.
   - Timeline de experiência e stack agrupada.
   - Tema claro/escuro real com `next-themes` (escuro por padrão).
   - Motion sutil com `prefers-reduced-motion`.
4. `/[locale]/cv` no servidor, com impressão A4 limpa.
5. `sitemap.ts`, `robots.ts`, `opengraph-image.tsx` e JSON-LD `Person`.
6. Contato com Server Action, Zod, React Hook Form, honeypot, rate limit e Resend. Você precisa criar `RESEND_API_KEY` e `CONTACT_TO_EMAIL` na Vercel.
7. Vitest, Playwright smoke e workflow `ci.yml`.
8. Meta: Lighthouse ≥ 95 nas 4 categorias no mobile (hoje a de Acessibilidade está em 95 no limite; o objetivo é 100).
