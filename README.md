# Quadrado de Oposição (AEIO)

Site interativo e minimalista das **proposições categóricas A, E, I, O** e do **Quadrado de Oposição**, construído em HTML/CSS/JS puro (zero dependências externas, 100% offline e responsivo para desktop, tablet e celular).

**Site ao vivo (GitHub Pages):** https://toybile.github.io/quadrado-oposicao-aeio/

![Quadrado de Oposição — Quadriculado](assets/imagens/01-quadriculado.png)

## Recursos

- **Visual limpo com os 4 eixos explícitos** (também preservados no celular em formato de quadrado verdadeiro):
  - Topo: **Universais** (`Todo · Nenhum`)
  - Base: **Particulares** (`Algum`)
  - Esquerda: **Afirmativas** (`AffIrmo`)
  - Direita: **Negativas** (`nEgO`)
- **Todas as nuances sob demanda:** basta clicar em qualquer **linha de relação** (`Contrárias`, `Subcontrárias`, `Subalternação`, `Contraditórias · A↔O`, `Contraditórias · E↔I`) ou em qualquer **proposição (`A`, `E`, `I`, `O`)** para abrir:
  - Regra formal e tabela completa de inferências válidas vs. indeterminadas (`?`);
  - Diferença **Tradicional vs. Booleano** (pressuposto existencial `∃x Sx`, falácia existencial e contraexemplo de classe vazia);
  - Falácias típicas (falsa dicotomia, implicatura conversacional de `"algum"`, generalização apressada, negação do antecedente);
  - Comportamento segundo a **matéria** (necessária, contingente, impossível);
  - **Distribuição de S e P**, **Lógica de 1ª ordem**, **Eduções** (conversão simples/por limitação, obversão, contraposição) e armadilhas de **linguagem natural** (`"só S é P"`, `"nem todo"`, `"apenas alguns"`, singulares e indefinidas).
- **Alternador `Tradicional | Booleano` no topo:** no modo `Booleano`, as 4 linhas externas ficam tracejadas suaves e os marcadores existenciais `×` de `A` e `E` desaparecem dos diagramas de Venn — deixando apenas as **contraditórias** sólidas e incondicionais.
- **Simulador de propagação `V / F / ?`:** propagação lógica exata (16/16 casos verificados em ambos os regimes).
- **4 layouts:** `Quadrado` (foco visual + modal + simulador sob demanda), `Estudo` (split com inspetor em abas e simulador integrado), `Síntese` (referência editorial em 3 faixas) e **`Praticar`** (20 desafios de recuperação ativa por família: propagação, linguagem natural e relações/eduções, com mini-quadrado SVG, feedback imediato e atalho **`Testar no Quadrado`**).
- **5 temas ao vivo** (mesma família visual de `10-categorias-do-ser`): `Quadriculado`, `Obsidian Dark`, `Editorial`, `Claro` e `Esboço`.
- **Responsividade mobile e tablet:** adaptado para celulares (`360px`+) mantendo o quadrado com os 4 eixos explícitos, zero overflow horizontal e modais em formato de folha inferior.
- **Nitidez nativa 1:1 e rolagem vertical natural** em desktop e mobile (colunas centralizadas `max-width: 1200px`, modo estático `#static=1` para exportação exata `1920×1080`), acessível por teclado (`←` / `→` / `1–4` / `Enter` / `Esc`) e respeitando `prefers-reduced-motion`.

## Parâmetros de URL úteis

- `#layout=quadrado|estudo|sintese|praticar`
- `#logic=tradicional|booleano`
- `#theme=quadriculado|obsidian|editorial|claro|esboco`
- `#anim=hover|always|paused`
- `#sim=A:V|A:F|E:V|E:F|I:V|I:F|O:V|O:F`
- `#selected=rel:contrarias|prop:A|...`
- `#modal=rel:contrarias|prop:A|...`
- `#static=1` — exportação estática em `1920×1080`
- `?selftest=1` — executa verificação automatizada (16/16 casos de verdade, colisões, IDs únicos e overflow)

## Como usar localmente

Abra `index.html` diretamente no navegador. Não requer build, servidor ou instalação.

## Fontes primárias

- Aristóteles, *Da Interpretação* (*De Interpretatione*, 7, 17b–18a) e *Primeiros Analíticos*
- Tradição escolar/tomista (*AffIrmo* / *nEgO*, suplência e matéria da proposição)
- Lógica moderna de 1ª ordem / leitura booleana sem pressuposto existencial
