/* =====================================================
   Quadrado de Oposição (AEIO)
   Lógica Tradicional vs. Booleana · 3 layouts · 5 temas
   ===================================================== */

(function () {
  'use strict';

  /* ---------- LOGICAL DATA: 4 PROPOSITIONS ---------- */
  var PROPOSITIONS = [
    {
      key: 'prop:A',
      letter: 'A',
      title: 'Universal Afirmativa',
      form: 'Todo S é P',
      latin: 'AffIrmo (primeira vogal: A)',
      qty: 'Universal',
      qual: 'Afirmativa',
      folTrad: '∀x (Sx → Px) ∧ ∃x Sx',
      folBool: '∀x (Sx → Px)  [equiv. S ∩ Pᶜ = ∅]',
      example: 'Todo homem é mortal.',
      distS: 'Distribuído',
      distP: 'Não distribuído',
      distWhy: 'Fala de toda a extensão do sujeito S, mas não de toda a extensão do predicado P (pode haver seres mortais que não sejam homens). Converter "Todo S é P" em "Todo P é S" só é válido por acidente/matéria definicional, nunca pela forma.',
      eductions: [
        { op: 'Conversão simples', res: 'Todo P é S', trad: 'Inválida', bool: 'Inválida', note: 'Contraexemplo: "Todo homem é animal" (V) ⇏ "Todo animal é homem" (F).' },
        { op: 'Conversão por limitação', res: 'Algum P é S', trad: 'Válida (∃x Sx)', bool: 'Inválida', note: 'Exige que S não seja vazio (falácia existencial no regime booleano).' },
        { op: 'Obversão', res: 'Nenhum S é não-P', trad: 'Equivalente', bool: 'Equivalente', note: 'Preserva verdade incondicionalmente em ambos os regimes.' },
        { op: 'Contraposição', res: 'Todo não-P é não-S', trad: 'Equivalente', bool: 'Equivalente', note: 'Dedução lógica válida por contraposição do condicional.' }
      ],
      natural: [
        '"Só S é P" / "Somente S é P" traduz-se por Todo P é S (não Todo S é P!).',
        '"Todo S não é P" é ambíguo em português: pode significar E ("Nenhum S é P") ou O ("Nem todo S é P"). Prefira formas inequívocas.',
        '"Quem é S é P" e "Todo S sem exceção é P" reduzem-se à forma A.',
        'Singulares ("Sócrates é mortal"): na silogística tradicional comportam-se como universais quanto à distribuição do sujeito, mas sua negação é contraditória direta.'
      ],
      matterNote: 'Em matéria necessária (ex.: "Todo triângulo tem 3 lados"), A é verdadeira e E falsa. Em matéria contingente (ex.: "Todo cisne é branco" ou "Todo aluno estudou"), A costuma ser falsa enquanto I e O podem ser verdadeiras juntas.'
    },
    {
      key: 'prop:E',
      letter: 'E',
      title: 'Universal Negativa',
      form: 'Nenhum S é P',
      latin: 'nEgO (primeira vogal: E)',
      qty: 'Universal',
      qual: 'Negativa',
      folTrad: '∀x (Sx → ¬Px) ∧ ∃x Sx',
      folBool: '∀x (Sx → ¬Px)  [equiv. S ∩ P = ∅]',
      example: 'Nenhum homem é pedra.',
      distS: 'Distribuído',
      distP: 'Distribuído',
      distWhy: 'Exclui completamente toda a classe S de toda a classe P: nenhuma parte de S coincide com nenhuma parte de P. Por isso ambos os termos são tomados por inteiro.',
      eductions: [
        { op: 'Conversão simples', res: 'Nenhum P é S', trad: 'Equivalente', bool: 'Equivalente', note: 'A exclusão mútua é simétrica (S ∩ P = ∅ ⇔ P ∩ S = ∅).' },
        { op: 'Conversão por limitação', res: 'Algum P não é S', trad: 'Válida (∃x Px)', bool: 'Inválida', note: 'Exige pressuposto existencial sobre o predicado P.' },
        { op: 'Obversão', res: 'Todo S é não-P', trad: 'Equivalente', bool: 'Equivalente', note: 'Dizer que nenhum S é P equivale a dizer que todo S está fora de P.' },
        { op: 'Contraposição por limitação', res: 'Algum não-P não é não-S', trad: 'Válida (∃x ¬Px)', bool: 'Inválida', note: 'A contraposição simples ("Nenhum não-P é não-S") é inválida.' }
      ],
      natural: [
        '"Não existe S que seja P" e "Nenhum dos S é P" reduzem-se à forma E.',
        '"Nem todo S é P" NÃO é E — é O! Confundir O com E é o erro mais comum ao negar uma universal.',
        '"Nenhum aluno desta sala é desatento" não permite inferir nada sobre alunos de fora da sala (respeite o domínio de S).'
      ],
      matterNote: 'Em matéria impossível (ex.: "Nenhum triângulo tem 4 lados"), E é verdadeira e A falsa. Em matéria contingente (ex.: "Nenhum músico é matemático"), E é falsa quando existe pelo menos um contraexemplo.'
    },
    {
      key: 'prop:I',
      letter: 'I',
      title: 'Particular Afirmativa',
      form: 'Algum S é P',
      latin: 'AffIrmo (segunda vogal: I)',
      qty: 'Particular',
      qual: 'Afirmativa',
      folTrad: '∃x (Sx ∧ Px)',
      folBool: '∃x (Sx ∧ Px)  [equiv. S ∩ P ≠ ∅]',
      example: 'Algum homem é sábio.',
      distS: 'Não distribuído',
      distP: 'Não distribuído',
      distWhy: 'Afirma apenas que há interseção não vazia entre S e P (ao menos um indivíduo). Não esgota S nem esgota P.',
      eductions: [
        { op: 'Conversão simples', res: 'Algum P é S', trad: 'Equivalente', bool: 'Equivalente', note: 'A interseção é simétrica (S ∩ P ≠ ∅ ⇔ P ∩ S ≠ ∅).' },
        { op: 'Obversão', res: 'Algum S não é não-P', trad: 'Equivalente', bool: 'Equivalente', note: 'Existe um S que não está fora de P.' },
        { op: 'Contraposição', res: 'Algum não-P é não-S', trad: 'Inválida', bool: 'Inválida', note: 'Contraexemplo: S = cão, P = animal em um universo só de animais (¬P = ∅).' }
      ],
      natural: [
        'Em lógica formal, "algum" significa "ao menos um" — NÃO exclui "todos".',
        'A leitura cotidiana "algum = só alguns" é implicatura conversacional, não dedução lógica. Quando quiser dizer exatamente "apenas alguns", escreva a conjunção I ∧ O.',
        'Indefinidas ("O brasileiro gosta de futebol") exigem explicitar se significam A, I ou tendência estatística antes de aplicar o quadrado.'
      ],
      matterNote: 'Como I afirma existência concreta (∃x (Sx ∧ Px)), ela tem o mesmo valor lógico nos regimes tradicional e booleano. Em matéria contingente, I e O podem ser simultaneamente verdadeiras.'
    },
    {
      key: 'prop:O',
      letter: 'O',
      title: 'Particular Negativa',
      form: 'Algum S não é P',
      latin: 'nEgO (segunda vogal: O)',
      qty: 'Particular',
      qual: 'Negativa',
      folTrad: '∃x (Sx ∧ ¬Px)',
      folBool: '∃x (Sx ∧ ¬Px)  [equiv. S ∩ Pᶜ ≠ ∅]',
      example: 'Algum homem não é sábio.',
      distS: 'Não distribuído',
      distP: 'Distribuído',
      distWhy: 'Embora fale apenas de parte de S, exclui esse indivíduo de TODA a extensão de P (se algum carro não é econômico, ele não pertence a nenhum ponto do conjunto dos carros econômicos).',
      eductions: [
        { op: 'Conversão simples', res: 'Algum P não é S', trad: 'Inválida', bool: 'Inválida', note: 'Contraexemplo: "Algum animal não é homem" (V) ⇏ "Algum homem não é animal" (F).' },
        { op: 'Obversão', res: 'Algum S é não-P', trad: 'Equivalente', bool: 'Equivalente', note: 'Afirma a existência de um S dentro do complemento de P.' },
        { op: 'Contraposição', res: 'Algum não-P não é não-S', trad: 'Equivalente', bool: 'Equivalente', note: 'Equivale a ∃x (¬Px ∧ Sx), isto é, à própria O.' }
      ],
      natural: [
        '"Nem todo S é P" é logicamente equivalente a O ("Algum S não é P").',
        'É a refutação lógica exata de A: basta exibir um único contraexemplo em S que não seja P para provar O verdadeira e A falsa.',
        'Assim como I, "algum não é" não garante que exista "algum que é" (O verdadeira não implica I verdadeira).'
      ],
      matterNote: 'Idêntica nos regimes tradicional e booleano por já incluir afirmação existencial (∃x). Não implica a falsidade de I nem a verdade de E.'
    }
  ];

  /* ---------- LOGICAL DATA: 6 CLICKABLE RELATIONS ---------- */
  var RELATIONS = [
    {
      key: 'rel:contrarias',
      pair: 'A — E',
      short: 'Contrárias',
      title: 'Contrárias',
      sub: 'Universais de qualidade oposta (A e E)',
      isExternal: true,
      tradStatus: 'Válida (∃x Sx)',
      boolStatus: 'Não vale sem ∃x Sx',
      rule: 'Não podem ser verdadeiras juntas, mas podem ser falsas juntas.',
      summaryTrad: 'A=V ⇒ E=F · E=V ⇒ A=F · falsas ⇒ ?',
      summaryBool: 'Se S = ∅, A e E são ambas verdadeiras por vacuidade.',
      inferences: [
        { given: 'A = V', trad: 'E = F', bool: 'E = ? (indet.)', kind: 'ok', why: 'Se há pelo menos um S e todos são P, nenhum pode estar fora de P.' },
        { given: 'E = V', trad: 'A = F', bool: 'A = ? (indet.)', kind: 'ok', why: 'Se há pelo menos um S e nenhum é P, é falso que todos sejam P.' },
        { given: 'A = F', trad: 'E = ? (indet.)', bool: 'E = ? (indet.)', kind: 'cond', why: 'Pode haver uns S que são P e outros não (E=F), ou nenhum S ser P (E=V).' },
        { given: 'E = F', trad: 'A = ? (indet.)', bool: 'A = ? (indet.)', kind: 'cond', why: 'Pode ser que só alguns S sejam P (A=F) ou que todos os S sejam P (A=V).' }
      ],
      existential: 'No regime booleano, quando a classe S é vazia (ex.: "Todo unicórnio tem asas" e "Nenhum unicórnio tem asas"), ambas as condicionais universais ∀x(Sx → Px) e ∀x(Sx → ¬Px) são verdadeiras por vacuidade! Por isso, sem o pressuposto existencial ∃x Sx, a contrariedade deixa de ser garantida.',
      fallacy: 'Falsa dicotomia (confundir contrárias com contraditórias): concluir que, por "Todos são X" ser falsa, então "Nenhum é X" deve ser verdadeira — ignorando o caso intermediário em que apenas alguns são X.',
      matter: 'Em matéria necessária: A=V, E=F. Em matéria impossível: A=F, E=V. Em matéria contingente (ex.: "Todo homem é médico" e "Nenhum homem é médico"): ambas falsas.'
    },
    {
      key: 'rel:subcontrarias',
      pair: 'I — O',
      short: 'Subcontrárias',
      title: 'Subcontrárias',
      sub: 'Particulares de qualidade oposta (I e O)',
      isExternal: true,
      tradStatus: 'Válida (∃x Sx)',
      boolStatus: 'Não vale sem ∃x Sx',
      rule: 'Podem ser verdadeiras juntas, mas não podem ser falsas juntas.',
      summaryTrad: 'I=F ⇒ O=V · O=F ⇒ I=V · verd. ⇒ ?',
      summaryBool: 'Se S = ∅, I e O são ambas falsas.',
      inferences: [
        { given: 'I = F', trad: 'O = V', bool: 'O = ? (indet.)', kind: 'ok', why: 'Se nenhum S é P e existe S (∃x Sx), esse S não é P.' },
        { given: 'O = F', trad: 'I = V', bool: 'I = ? (indet.)', kind: 'ok', why: 'Se não há S fora de P e existe S, esse S é P.' },
        { given: 'I = V', trad: 'O = ? (indet.)', bool: 'O = ? (indet.)', kind: 'cond', why: 'Logicamente "algum" não exclui "todos" (pode ser que A=V e O=F).' },
        { given: 'O = V', trad: 'I = ? (indet.)', bool: 'I = ? (indet.)', kind: 'cond', why: 'Pode ser que nenhum S seja P (E=V e I=F).' }
      ],
      existential: 'Se a classe S é vazia (ex.: "Algum dragão cospe fogo" e "Algum dragão não cospe fogo"), ambas são existenciais falsas no regime booleano. Logo a regra "não podem ser ambas falsas" exige ∃x Sx.',
      fallacy: 'Erro da implicatura conversacional: em conversas cotidianas, "alguns S são P" sugere que "alguns S não são P". Na lógica formal, isso NÃO se deduz — I=V deixa O indeterminada.',
      matter: 'Em matéria contingente (ex.: "Algum cisne é branco" e "Algum cisne não é branco"), I e O são ambas verdadeiras. Em matéria necessária: I=V, O=F. Em matéria impossível: I=F, O=V.'
    },
    {
      key: 'rel:subalterna-ai',
      pair: 'A → I',
      short: 'Subalternação',
      title: 'Subalternação (A → I)',
      sub: 'Subalternante (A) para subalterna (I) · afirmativas',
      isExternal: true,
      tradStatus: 'Válida (∃x Sx)',
      boolStatus: 'Falácia existencial',
      rule: 'A verdade desce (A=V ⇒ I=V); a falsidade sobe (I=F ⇒ A=F). O inverso NÃO vale.',
      summaryTrad: 'A=V ⇒ I=V · I=F ⇒ A=F (suplência afirmativa)',
      summaryBool: 'Inválida se S = ∅ (falácia existencial).',
      inferences: [
        { given: 'A = V', trad: 'I = V', bool: 'I = ? (indet.)', kind: 'ok', why: 'Suplência afirmativa: se todos os S existentes são P, ao menos um S é P.' },
        { given: 'I = F', trad: 'A = F', bool: 'A = ? (indet.)', kind: 'ok', why: 'Se nenhum S é P e há S, é falso que todo S seja P (contraposição da subalternação).' },
        { given: 'I = V', trad: 'A = ? (indet.)', bool: 'A = ? (indet.)', kind: 'cond', why: 'A verdade NÃO sobe: um único S que é P não garante que todos sejam P.' },
        { given: 'A = F', trad: 'I = ? (indet.)', bool: 'I = ? (indet.)', kind: 'cond', why: 'A falsidade NÃO desce: negar "todos" deixa aberto se "alguns" ou "nenhum".' }
      ],
      existential: 'A inferência "Todo invasor será processado ∴ Algum invasor será processado" é o contraexemplo clássico: se não houver invasores (S = ∅), a universal pode valer como regra e a particular é falsa. Sem ∃x Sx, deduzir I de A é a falácia existencial.',
      fallacy: 'Generalização apressada (subir verdade: "Algum político é corrupto ∴ todo político é corrupto") e negação indevida da particular (descer falsidade: "Nem todos são X ∴ nenhum é X").',
      matter: 'Nas notas de lógica aristotélica, esta descida chama-se suplência afirmativa (A → I). Atenção ao termo técnico: A é a subalternante (superalterna) e I é a subalterna.'
    },
    {
      key: 'rel:subalterna-eo',
      pair: 'E → O',
      short: 'Subalternação',
      title: 'Subalternação (E → O)',
      sub: 'Subalternante (E) para subalterna (O) · negativas',
      isExternal: true,
      tradStatus: 'Válida (∃x Sx)',
      boolStatus: 'Falácia existencial',
      rule: 'A verdade desce (E=V ⇒ O=V); a falsidade sobe (O=F ⇒ E=F). O inverso NÃO vale.',
      summaryTrad: 'E=V ⇒ O=V · O=F ⇒ E=F (suplência negativa)',
      summaryBool: 'Inválida se S = ∅ (falácia existencial).',
      inferences: [
        { given: 'E = V', trad: 'O = V', bool: 'O = ? (indet.)', kind: 'ok', why: 'Suplência negativa: se existe S e nenhum S é P, ao menos um S não é P.' },
        { given: 'O = F', trad: 'E = F', bool: 'E = ? (indet.)', kind: 'ok', why: 'Se é falso que algum S não seja P (e há S), então algum S é P, refutando E.' },
        { given: 'O = V', trad: 'E = ? (indet.)', bool: 'E = ? (indet.)', kind: 'cond', why: 'A verdade NÃO sobe: um contraexemplo refuta A, mas não prova E.' },
        { given: 'E = F', trad: 'O = ? (indet.)', bool: 'O = ? (indet.)', kind: 'cond', why: 'A falsidade NÃO desce: "Nenhum S é P" pode ser falsa porque TODOS os S são P.' }
      ],
      existential: 'Sem ∃x Sx, "Nenhum quadrado redondo é azul" pode ser vacuamente verdadeira enquanto "Algum quadrado redondo não é azul" é falsa (pois não existe quadrado redondo algum).',
      fallacy: 'Concluir E a partir de um único contraexemplo (O=V ⇏ E=V), ou concluir O=F apenas porque E é falsa.',
      matter: 'Corresponde à suplência negativa (E → O): "Nenhum peixe é mamífero ∴ algum peixe não é mamífero" (pressupondo que existem peixes).'
    },
    {
      key: 'rel:contraditoria-ao',
      pair: 'A ↔ O',
      short: 'Contraditórias · A↔O',
      title: 'Contraditórias (A ↔ O)',
      sub: 'Oposição máxima · quantidade e qualidade opostas',
      isExternal: false,
      tradStatus: 'Válida (sempre)',
      boolStatus: 'Válida (incondicional)',
      rule: 'Sempre exatamente uma é verdadeira e a outra é falsa. Nunca ambas V, nunca ambas F.',
      summaryTrad: 'A=V ⇔ O=F · A=F ⇔ O=V',
      summaryBool: 'A=V ⇔ O=F · A=F ⇔ O=V (tautologia)',
      inferences: [
        { given: 'A = V', trad: 'O = F', bool: 'O = F', kind: 'ok', why: '¬∃x(Sx ∧ ¬Px) é logicamente equivalente a ∀x(Sx → Px).' },
        { given: 'A = F', trad: 'O = V', bool: 'O = V', kind: 'ok', why: 'Basta um único contraexemplo de S que não é P para falsificar A.' },
        { given: 'O = V', trad: 'A = F', bool: 'A = F', kind: 'ok', why: 'Um único contraexemplo é condição suficiente para refutar a universal A.' },
        { given: 'O = F', trad: 'A = V', bool: 'A = V', kind: 'ok', why: 'Ausência de contraexemplo equivale à universal A (mesmo se S = ∅).' }
      ],
      existential: 'É uma equivalência estrita da lógica de primeira ordem: ¬∀x(Sx → Px) ⇔ ∃x(Sx ∧ ¬Px). NÃO depende de S ter elementos. Se S = ∅, A é verdadeira por vacuidade e O é falsa (não existe x em S) — a contradição se mantém intacta!',
      fallacy: 'Tentar refutar "Todo S é P" alegando "Nenhum S é P" (exige demais) em vez de exibir apenas um contraexemplo (O). Ou confundir a negação externa "Nem todo S é P" (O) com E.',
      matter: 'Em qualquer matéria (necessária, contingente ou impossível), A e O sempre têm valores opostos — é a aplicação direta dos princípios de não contradição e do terceiro excluído.'
    },
    {
      key: 'rel:contraditoria-ei',
      pair: 'E ↔ I',
      short: 'Contraditórias · E↔I',
      title: 'Contraditórias (E ↔ I)',
      sub: 'Oposição máxima · quantidade e qualidade opostas',
      isExternal: false,
      tradStatus: 'Válida (sempre)',
      boolStatus: 'Válida (incondicional)',
      rule: 'Sempre exatamente uma é verdadeira e a outra é falsa. Nunca ambas V, nunca ambas F.',
      summaryTrad: 'E=V ⇔ I=F · E=F ⇔ I=V',
      summaryBool: 'E=V ⇔ I=F · E=F ⇔ I=V (tautologia)',
      inferences: [
        { given: 'E = V', trad: 'I = F', bool: 'I = F', kind: 'ok', why: '¬∃x(Sx ∧ Px) equivale exatamente a ∀x(Sx → ¬Px).' },
        { given: 'E = F', trad: 'I = V', bool: 'I = V', kind: 'ok', why: 'Para E ser falsa, tem de existir ao menos um S que seja P.' },
        { given: 'I = V', trad: 'E = F', bool: 'E = F', kind: 'ok', why: 'Um único caso de S que é P basta para refutar "Nenhum S é P".' },
        { given: 'I = F', trad: 'E = V', bool: 'E = V', kind: 'ok', why: 'Inexistência de interseção S ∩ P equivale a E (mesmo se S = ∅).' }
      ],
      existential: 'Tautologia incondicional da lógica de primeira ordem: ¬∀x(Sx → ¬Px) ⇔ ∃x(Sx ∧ Px). Mesmo quando S = ∅, E é verdadeira e I é falsa — valores estritamente opostos.',
      fallacy: 'Tomar "Nenhum S é P" como refutada apenas quando "Todo S é P" é verdadeira. Basta I ("um único caso em que S é P") para derrubar E.',
      matter: 'Em toda matéria e em todo modelo (com ou sem classes vazias), E e I particionam exatamente as possibilidades de verdade.'
    }
  ];

  var ALL_ITEMS = RELATIONS.concat(PROPOSITIONS);

  /* ---------- EXACT 16-CASE PROPAGATION MATRIX ---------- */
  var PROPAGATION = {
    tradicional: {
      'A:V': { A: 'V', E: 'F', I: 'V', O: 'F' },
      'A:F': { A: 'F', E: '?', I: '?', O: 'V' },
      'E:V': { A: 'F', E: 'V', I: 'F', O: 'V' },
      'E:F': { A: '?', E: 'F', I: 'V', O: '?' },
      'I:V': { A: '?', E: 'F', I: 'V', O: '?' },
      'I:F': { A: 'F', E: 'V', I: 'F', O: 'V' },
      'O:V': { A: 'F', E: '?', I: '?', O: 'V' },
      'O:F': { A: 'V', E: 'F', I: 'V', O: 'F' }
    },
    booleano: {
      'A:V': { A: 'V', E: '?', I: '?', O: 'F' },
      'A:F': { A: 'F', E: '?', I: '?', O: 'V' },
      'E:V': { A: '?', E: 'V', I: 'F', O: '?' },
      'E:F': { A: '?', E: 'F', I: 'V', O: '?' },
      'I:V': { A: '?', E: 'F', I: 'V', O: '?' },
      'I:F': { A: '?', E: 'V', I: 'F', O: '?' },
      'O:V': { A: 'F', E: '?', I: '?', O: 'V' },
      'O:F': { A: 'V', E: '?', I: '?', O: 'F' }
    }
  };

  var THEME_LABELS = {
    quadriculado: 'Quadriculado',
    obsidian: 'Obsidian Dark',
    editorial: 'Editorial',
    claro: 'Claro',
    esboco: 'Esboço',
    tratado: 'Tratado',
    atelie: 'Ateliê',
    zen: 'Zen',
    bauhaus: 'Bauhaus',
    codice: 'Códice',
    fichario: 'Fichário'
  };

  var ALLOWED_THEMES = ['quadriculado', 'obsidian', 'editorial', 'claro', 'esboco', 'tratado', 'atelie', 'zen', 'bauhaus', 'codice', 'fichario'];
  var ALLOWED_LAYOUTS = ['quadrado', 'leitura', 'sintese', 'praticar'];
  var ALLOWED_LOGICS = ['tradicional', 'booleano'];
  var ALLOWED_ANIMS = ['hover', 'always', 'paused'];

  /* ---------- VENN DIAGRAM SVG GENERATOR (UNIQUE IDS) ---------- */
  function createVennSvg(letter, prefix, showLabels) {
    var patId = prefix + '-vh';
    var maskId = prefix + '-vm';
    var clipId = prefix + '-vc';
    var lblStyle = showLabels === false ? ' style="display:none"' : '';

    var defs = '<defs>' +
      '<pattern id="' + patId + '" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
        '<line x1="0" y1="0" x2="0" y2="7" class="venn-hatch-line"/>' +
      '</pattern>';

    var body = '';
    if (letter === 'A') {
      // Shade S \ P; show (x) in S ∩ P ONLY in Traditional regime
      defs += '<mask id="' + maskId + '">' +
        '<rect x="0" y="0" width="160" height="92" fill="black"/>' +
        '<circle cx="62" cy="46" r="34" fill="white"/>' +
        '<circle cx="98" cy="46" r="34" fill="black"/>' +
      '</mask>';
      body = '<circle cx="62" cy="46" r="34" class="venn-circle"/>' +
             '<circle cx="98" cy="46" r="34" class="venn-circle"/>' +
             '<rect x="20" y="8" width="120" height="76" fill="url(#' + patId + ')" mask="url(#' + maskId + ')" opacity="0.72"/>' +
             '<circle cx="62" cy="46" r="34" class="venn-circle-outline"/>' +
             '<circle cx="98" cy="46" r="34" class="venn-circle-outline"/>' +
             '<g class="exist-trad-only">' +
               '<line x1="75" y1="41" x2="85" y2="51" class="venn-x-trad"/>' +
               '<line x1="85" y1="41" x2="75" y2="51" class="venn-x-trad"/>' +
             '</g>';
    } else if (letter === 'E') {
      // Shade S ∩ P; show (x) in S \ P ONLY in Traditional regime
      defs += '<clipPath id="' + clipId + '"><circle cx="62" cy="46" r="34"/></clipPath>';
      body = '<circle cx="62" cy="46" r="34" class="venn-circle"/>' +
             '<circle cx="98" cy="46" r="34" class="venn-circle"/>' +
             '<circle cx="98" cy="46" r="34" fill="url(#' + patId + ')" clip-path="url(#' + clipId + ')" opacity="0.78"/>' +
             '<circle cx="62" cy="46" r="34" class="venn-circle-outline"/>' +
             '<circle cx="98" cy="46" r="34" class="venn-circle-outline"/>' +
             '<g class="exist-trad-only">' +
               '<line x1="42" y1="41" x2="52" y2="51" class="venn-x-trad"/>' +
               '<line x1="52" y1="41" x2="42" y2="51" class="venn-x-trad"/>' +
             '</g>';
    } else if (letter === 'I') {
      // x in S ∩ P (always present)
      body = '<circle cx="62" cy="46" r="34" class="venn-circle"/>' +
             '<circle cx="98" cy="46" r="34" class="venn-circle"/>' +
             '<circle cx="62" cy="46" r="34" class="venn-circle-outline"/>' +
             '<circle cx="98" cy="46" r="34" class="venn-circle-outline"/>' +
             '<line x1="74" y1="40" x2="86" y2="52" class="venn-x"/>' +
             '<line x1="86" y1="40" x2="74" y2="52" class="venn-x"/>';
    } else {
      // O: x in S \ P (always present)
      body = '<circle cx="62" cy="46" r="34" class="venn-circle"/>' +
             '<circle cx="98" cy="46" r="34" class="venn-circle"/>' +
             '<circle cx="62" cy="46" r="34" class="venn-circle-outline"/>' +
             '<circle cx="98" cy="46" r="34" class="venn-circle-outline"/>' +
             '<line x1="41" y1="40" x2="53" y2="52" class="venn-x"/>' +
             '<line x1="53" y1="40" x2="41" y2="52" class="venn-x"/>';
    }

    defs += '</defs>';
    var labels = '<text x="16" y="51" text-anchor="middle" class="venn-label"' + lblStyle + '>S</text>' +
                 '<text x="144" y="51" text-anchor="middle" class="venn-label"' + lblStyle + '>P</text>';

    return '<svg width="156" height="90" viewBox="2 2 156 88" aria-hidden="true">' + defs + body + labels + '</svg>';
  }

  /* ---------- SQUARE OF OPPOSITION BUILDER ---------- */
  function buildSquareMarkup(prefix) {
    function propCard(letter, form, example) {
      return '' +
        '<button class="prop-card prop-' + letter + '" type="button" data-item-key="prop:' + letter + '" aria-label="Abrir detalhes de ' + letter + ': ' + form + '">' +
          '<div class="prop-head">' +
            '<span class="prop-id-group"><span class="prop-letter">' + letter + '</span><span class="prop-form">' + form + '</span></span>' +
            '<span class="val-badge" data-val-badge="' + letter + '"></span>' +
          '</div>' +
          '<div class="prop-venn">' + createVennSvg(letter, prefix + '-' + letter, true) + '</div>' +
          '<div class="prop-ex">' + example + '</div>' +
        '</button>';
    }

    return '' +
      '<div class="sq-frame" data-sq-prefix="' + prefix + '">' +
        /* EXPLICIT TOP AXIS */
        '<div class="axis-top">' +
          '<div class="axis-label-block">' +
            '<span class="axis-name">Universais</span>' +
            '<span class="axis-sub">Todo · Nenhum</span>' +
          '</div>' +
          '<div class="axis-bracket-h" aria-hidden="true"></div>' +
        '</div>' +

        /* EXPLICIT LEFT AXIS */
        '<div class="axis-left">' +
          '<div class="axis-label-block">' +
            '<span class="axis-name">Afirmativas</span>' +
            '<span class="axis-sub">AffIrmo</span>' +
          '</div>' +
          '<div class="axis-bracket-v" aria-hidden="true"></div>' +
        '</div>' +

        /* EXPLICIT RIGHT AXIS */
        '<div class="axis-right">' +
          '<div class="axis-bracket-v" aria-hidden="true"></div>' +
          '<div class="axis-label-block">' +
            '<span class="axis-name">Negativas</span>' +
            '<span class="axis-sub">nEgO</span>' +
          '</div>' +
        '</div>' +

        /* INNER 3×3 GRID */
        '<div class="sq-grid">' +
          propCard('A', 'Todo S é P', 'Todo homem é mortal') +

          '<div class="rel-cell-h rel-top">' +
            '<button class="rel-btn-h rel-external" type="button" data-item-key="rel:contrarias" aria-label="Abrir detalhes das contrárias (A e E)">' +
              '<span class="rel-line-h" aria-hidden="true"></span>' +
              '<span class="rel-pill">Contrárias</span>' +
            '</button>' +
          '</div>' +

          propCard('E', 'Nenhum S é P', 'Nenhum homem é pedra') +

          '<div class="rel-cell-v rel-left">' +
            '<button class="rel-btn-v rel-external" type="button" data-item-key="rel:subalterna-ai" aria-label="Abrir detalhes da subalternação A para I">' +
              '<svg class="rel-line-v-svg" viewBox="0 0 20 100" preserveAspectRatio="none" aria-hidden="true">' +
                '<line x1="10" y1="0" x2="10" y2="96" class="rel-line-stroke" stroke-width="2" vector-effect="non-scaling-stroke"/>' +
                '<polyline points="5,88 10,97 15,88" fill="none" class="rel-line-stroke" stroke-width="2" vector-effect="non-scaling-stroke"/>' +
              '</svg>' +
              '<span class="rel-pill">Subalternação</span>' +
            '</button>' +
          '</div>' +

          '<div class="rel-center">' +
            '<svg class="diag-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
              '<line x1="0" y1="0" x2="100" y2="100" class="diag-line" data-diag-line="rel:contraditoria-ao" vector-effect="non-scaling-stroke"/>' +
              '<line x1="100" y1="0" x2="0" y2="100" class="diag-line" data-diag-line="rel:contraditoria-ei" vector-effect="non-scaling-stroke"/>' +
              '<line x1="0" y1="0" x2="100" y2="100" class="diag-hit" data-diag-hit="rel:contraditoria-ao"/>' +
              '<line x1="100" y1="0" x2="0" y2="100" class="diag-hit" data-diag-hit="rel:contraditoria-ei"/>' +
            '</svg>' +
            '<div class="diag-overlay">' +
              '<button class="rel-pill rel-pill-diag rel-diag-pill rel-diag-ao" type="button" data-item-key="rel:contraditoria-ao" aria-label="Abrir detalhes das contraditórias A e O"><span class="diag-prefix">Contraditórias · </span>A↔O</button>' +
              '<button class="rel-pill rel-pill-diag rel-diag-pill rel-diag-ei" type="button" data-item-key="rel:contraditoria-ei" aria-label="Abrir detalhes das contraditórias E e I"><span class="diag-prefix">Contraditórias · </span>E↔I</button>' +
              '<span class="diag-mobile-caption" aria-hidden="true">Contraditórias</span>' +
            '</div>' +
          '</div>' +

          '<div class="rel-cell-v rel-right">' +
            '<button class="rel-btn-v rel-external" type="button" data-item-key="rel:subalterna-eo" aria-label="Abrir detalhes da subalternação E para O">' +
              '<svg class="rel-line-v-svg" viewBox="0 0 20 100" preserveAspectRatio="none" aria-hidden="true">' +
                '<line x1="10" y1="0" x2="10" y2="96" class="rel-line-stroke" stroke-width="2" vector-effect="non-scaling-stroke"/>' +
                '<polyline points="5,88 10,97 15,88" fill="none" class="rel-line-stroke" stroke-width="2" vector-effect="non-scaling-stroke"/>' +
              '</svg>' +
              '<span class="rel-pill">Subalternação</span>' +
            '</button>' +
          '</div>' +

          propCard('I', 'Algum S é P', 'Algum homem é sábio') +

          '<div class="rel-cell-h rel-bot">' +
            '<button class="rel-btn-h rel-external" type="button" data-item-key="rel:subcontrarias" aria-label="Abrir detalhes das subcontrárias (I e O)">' +
              '<span class="rel-line-h" aria-hidden="true"></span>' +
              '<span class="rel-pill">Subcontrárias</span>' +
            '</button>' +
          '</div>' +

          propCard('O', 'Algum S não é P', 'Algum homem não é sábio') +
        '</div>' +

        /* EXPLICIT BOTTOM AXIS */
        '<div class="axis-bottom">' +
          '<div class="axis-bracket-h" aria-hidden="true"></div>' +
          '<div class="axis-label-block">' +
            '<span class="axis-name">Particulares</span>' +
            '<span class="axis-sub">Algum</span>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  /* Mount Square in Quadrado view only (L4 minimal stage + drawer) */
  document.getElementById('quadrado-mount').innerHTML = buildSquareMarkup('sq-main');

  /* Mount simulator button groups */
  var simKeys = ['A:V', 'A:F', 'E:V', 'E:F', 'I:V', 'I:F', 'O:V', 'O:F'];
  document.querySelectorAll('[data-sim-group]').forEach(function (grp) {
    grp.innerHTML = simKeys.map(function (sk) {
      return '<button class="sim-btn" type="button" data-set-sim="' + sk + '">' + sk.replace(':', '=') + '</button>';
    }).join('') + '<button class="sim-btn sim-clear" type="button" data-set-sim="">Limpar</button>';
  });

  /* ---------- RENDER DETAIL HTML (SHARED: DRAWER & MODAL) ---------- */
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function findItem(key) {
    for (var i = 0; i < ALL_ITEMS.length; i++) {
      if (ALL_ITEMS[i].key === key) return ALL_ITEMS[i];
    }
    return RELATIONS[4];
  }

  function findItemIndex(key) {
    for (var i = 0; i < ALL_ITEMS.length; i++) {
      if (ALL_ITEMS[i].key === key) return i;
    }
    return 0;
  }

  function isProp(item) {
    return item.key.indexOf('prop:') === 0;
  }

  function renderRelationTab(rel, tab) {
    if (tab === 'regras') {
      var rows = rel.inferences.map(function (inf) {
        var chipCls = inf.kind === 'ok' ? 'st-ok' : (inf.kind === 'no' ? 'st-no' : 'st-cond');
        return '<tr>' +
          '<td><span class="mono-code">' + escapeHtml(inf.given) + '</span></td>' +
          '<td><span class="status-chip ' + chipCls + '">' + escapeHtml(inf.trad) + '</span></td>' +
          '<td>' + escapeHtml(inf.bool) + '</td>' +
        '</tr>';
      }).join('');
      return '' +
        '<div><div class="detail-label">Regra lógica</div><p class="detail-p"><strong>' + escapeHtml(rel.rule) + '</strong></p></div>' +
        '<div><div class="detail-label">Tabela de inferências (Tradicional vs. Booleano)</div>' +
          '<div class="table-scroll"><table class="detail-table"><thead><tr><th>Se</th><th>Tradicional</th><th>Booleano</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '</div>' +
        '<div class="detail-box"><div class="detail-label">Por que?</div><p>' + escapeHtml(rel.inferences[0].why) + '</p></div>';
    }
    if (tab === 'nuances') {
      return '' +
        '<div class="detail-box detail-box-warn"><div class="detail-label">Pressuposto existencial (Tradicional vs. Booleano)</div><p>' + escapeHtml(rel.existential) + '</p></div>' +
        '<div class="detail-box"><div class="detail-label">Falácia ou erro típico</div><p>' + escapeHtml(rel.fallacy) + '</p></div>';
    }
    return '' +
      '<div><div class="detail-label">Comportamento segundo a matéria</div><p class="detail-p">' + escapeHtml(rel.matter) + '</p></div>' +
      '<div><div class="detail-label">Resumo operacional</div>' +
        '<table class="detail-table"><tbody>' +
          '<tr><th>Tradicional</th><td>' + escapeHtml(rel.summaryTrad) + '</td></tr>' +
          '<tr><th>Booleano</th><td>' + escapeHtml(rel.summaryBool) + '</td></tr>' +
        '</tbody></table>' +
      '</div>';
  }

  function renderPropTab(p, tab, vennPrefix) {
    if (tab === 'regras') {
      return '' +
        '<div class="venn-modal-wrap">' + createVennSvg(p.letter, vennPrefix, true) +
          '<span class="pos-count">' + (root.getAttribute('data-logic') === 'booleano' ? 'Booleano (sem ∃x Sx)' : 'Tradicional (com ∃x Sx)') + '</span>' +
        '</div>' +
        '<div><div class="detail-label">Lógica de 1ª ordem</div>' +
          '<table class="detail-table"><tbody>' +
            '<tr><th>Tradicional</th><td><span class="mono-code">' + escapeHtml(p.folTrad) + '</span></td></tr>' +
            '<tr><th>Booleano</th><td><span class="mono-code">' + escapeHtml(p.folBool) + '</span></td></tr>' +
          '</tbody></table>' +
        '</div>' +
        '<div class="detail-box"><div class="detail-label">Distribuição (S: ' + escapeHtml(p.distS) + ' · P: ' + escapeHtml(p.distP) + ')</div><p>' + escapeHtml(p.distWhy) + '</p></div>';
    }
    if (tab === 'nuances') {
      var edRows = p.eductions.map(function (ed) {
        var cls = ed.trad === 'Equivalente' ? 'st-ok' : (ed.trad === 'Inválida' ? 'st-no' : 'st-cond');
        return '<tr><td><strong>' + escapeHtml(ed.op) + '</strong><br><span class="mono-code">' + escapeHtml(ed.res) + '</span></td>' +
               '<td><span class="status-chip ' + cls + '">' + escapeHtml(ed.trad) + '</span><br><small style="color:var(--faint)">Bool: ' + escapeHtml(ed.bool) + '</small></td></tr>';
      }).join('');
      return '' +
        '<div><div class="detail-label">Eduções (inferências imediatas)</div>' +
          '<div class="table-scroll"><table class="detail-table"><thead><tr><th>Operação</th><th>Estatuto</th></tr></thead><tbody>' + edRows + '</tbody></table></div>' +
        '</div>' +
        '<div class="detail-box"><div class="detail-label">Contraexemplo / nota</div><p>' + escapeHtml(p.eductions[0].note) + '</p></div>';
    }
    var natHtml = p.natural.map(function (n) { return '<li>' + escapeHtml(n) + '</li>'; }).join('');
    return '' +
      '<div><div class="detail-label">Linguagem natural &amp; casos-limite</div><ul style="padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:12.4px;line-height:1.44;color:var(--ink-soft);">' + natHtml + '</ul></div>' +
      '<div class="detail-box"><div class="detail-label">Matéria da proposição</div><p>' + escapeHtml(p.matterNote) + '</p></div>';
  }

  function renderFullModalBody(item) {
    if (isProp(item)) {
      var edRows = item.eductions.map(function (ed) {
        var cls = ed.trad === 'Equivalente' ? 'st-ok' : (ed.trad === 'Inválida' ? 'st-no' : 'st-cond');
        return '<tr>' +
          '<td><strong>' + escapeHtml(ed.op) + '</strong></td>' +
          '<td><span class="mono-code">' + escapeHtml(ed.res) + '</span></td>' +
          '<td><span class="status-chip ' + cls + '">' + escapeHtml(ed.trad) + '</span></td>' +
          '<td>' + escapeHtml(ed.bool) + '</td>' +
        '</tr>';
      }).join('');
      var natHtml = item.natural.map(function (n) { return '<li>' + escapeHtml(n) + '</li>'; }).join('');
      return '' +
        '<div class="modal-cols-2">' +
          '<div class="venn-modal-wrap">' + createVennSvg(item.letter, 'modal-' + item.letter, true) +
            '<span class="pos-count">Exemplo: ' + escapeHtml(item.example) + '</span>' +
            '<span class="status-chip st-cond">' + escapeHtml(item.qty) + ' · ' + escapeHtml(item.qual) + '</span>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:12px;">' +
            '<div><div class="detail-label">Lógica de 1ª ordem</div>' +
              '<table class="detail-table"><tbody>' +
                '<tr><th>Tradicional</th><td><span class="mono-code">' + escapeHtml(item.folTrad) + '</span></td></tr>' +
                '<tr><th>Booleano</th><td><span class="mono-code">' + escapeHtml(item.folBool) + '</span></td></tr>' +
              '</tbody></table>' +
            '</div>' +
            '<div class="detail-box"><div class="detail-label">Distribuição · S: ' + escapeHtml(item.distS) + ' | P: ' + escapeHtml(item.distP) + '</div><p>' + escapeHtml(item.distWhy) + '</p></div>' +
          '</div>' +
        '</div>' +
        '<div><div class="detail-label">Eduções (inferências imediatas)</div>' +
          '<div class="table-scroll"><table class="detail-table"><thead><tr><th>Operação</th><th>Resultado</th><th>Tradicional</th><th>Booleano</th></tr></thead><tbody>' + edRows + '</tbody></table></div>' +
        '</div>' +
        '<div class="detail-box"><div class="detail-label">Linguagem natural &amp; casos-limite</div><ul style="padding-left:18px;display:flex;flex-direction:column;gap:5px;font-size:12.4px;line-height:1.44;color:var(--ink-soft);">' + natHtml + '</ul></div>';
    }

    var infRows = item.inferences.map(function (inf) {
      var cls = inf.kind === 'ok' ? 'st-ok' : (inf.kind === 'no' ? 'st-no' : 'st-cond');
      return '<tr>' +
        '<td><span class="mono-code">' + escapeHtml(inf.given) + '</span></td>' +
        '<td><span class="status-chip ' + cls + '">' + escapeHtml(inf.trad) + '</span></td>' +
        '<td>' + escapeHtml(inf.bool) + '</td>' +
        '<td style="color:var(--muted);font-size:11.8px;">' + escapeHtml(inf.why) + '</td>' +
      '</tr>';
    }).join('');
    return '' +
      '<div><div class="detail-label">Regra formal</div><p class="detail-p"><strong>' + escapeHtml(item.rule) + '</strong></p></div>' +
      '<div><div class="detail-label">Inferências válidas e indeterminações (?)</div>' +
        '<div class="table-scroll"><table class="detail-table"><thead><tr><th>Se</th><th>Tradicional</th><th>Booleano</th><th>Justificativa</th></tr></thead><tbody>' + infRows + '</tbody></table></div>' +
      '</div>' +
      '<div class="detail-box detail-box-warn"><div class="detail-label">Pressuposto existencial (Tradicional vs. Booleano)</div><p>' + escapeHtml(item.existential) + '</p></div>' +
      '<div class="detail-box"><div class="detail-label">Falácia ou erro típico</div><p>' + escapeHtml(item.fallacy) + '</p></div>' +
      '<div><div class="detail-label">Comportamento segundo a matéria</div><p class="detail-p">' + escapeHtml(item.matter) + '</p></div>';
  }

  /* ---------- L4 SÍNTESE: 4 ABAS LIMPAS ---------- */
  function createVennSvgForced(letter, prefix, isTrad) {
    var html = createVennSvg(letter, prefix, true);
    if (!isTrad) {
      html = html.replace(/<g class="exist-trad-only">[\s\S]*?<\/g>/g, '');
    }
    return html;
  }

  var activeSynTab = 'formas';
  function renderSinteseTab(tab) {
    activeSynTab = tab || 'formas';
    document.querySelectorAll('[data-syn-tab]').forEach(function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-syn-tab') === activeSynTab ? 'true' : 'false');
    });
    var body = document.getElementById('syn-l4-body');
    if (!body) return;

    if (activeSynTab === 'formas') {
      body.innerHTML = PROPOSITIONS.map(function (p) {
        return '<button type="button" class="syn-form-row" data-item-key="' + p.key + '">' +
          '<div><div class="syn-form-letter">' + p.letter + '</div><div class="syn-form-name">' + escapeHtml(p.form) + '</div><div style="font-size:12px;color:var(--faint);">' + escapeHtml(p.qty + ' ' + p.qual.toLowerCase()) + '</div></div>' +
          '<div class="syn-form-meta"><span class="syn-form-fol">' + escapeHtml(p.folBool) + '</span><span>S: <strong>' + escapeHtml(p.distS) + '</strong> · P: <strong>' + escapeHtml(p.distP) + '</strong></span><span>Ex.: <em>' + escapeHtml(p.example) + '</em></span></div>' +
          '<div class="syn-form-venn"><div class="venn-cap">Tradicional (∃x)</div>' + createVennSvgForced(p.letter, 'sf-t-' + p.letter, true) + '</div>' +
          '<div class="syn-form-venn"><div class="venn-cap">Booleano (∅)</div>' + createVennSvgForced(p.letter, 'sf-b-' + p.letter, false) + '</div>' +
        '</button>';
      }).join('');
      return;
    }

    if (activeSynTab === 'relacoes') {
      var relList = [RELATIONS[4], RELATIONS[0], RELATIONS[1], RELATIONS[2]];
      body.innerHTML = '<div class="syn-rels-grid">' + relList.map(function (r) {
        var pairLabel = r.key === 'rel:contraditoria-ao' ? 'A↔O · E↔I' : (r.key === 'rel:subalterna-ai' ? 'A→I · E→O' : r.pair);
        var headTitle = r.key === 'rel:contraditoria-ao' ? 'Contraditórias' : (r.key === 'rel:subalterna-ai' ? 'Subalternação' : r.title);
        var chipCls = r.isExternal ? 'st-cond' : 'st-ok';
        return '<button type="button" class="syn-rel-card" data-item-key="' + r.key + '">' +
          '<div class="syn-rel-head"><span class="mono-code">' + pairLabel + '</span><span class="status-chip ' + chipCls + '">' + (r.isExternal ? 'Só com ∃x Sx' : 'Trad. e Bool.') + '</span></div>' +
          '<div class="syn-rel-title">' + escapeHtml(headTitle) + '</div>' +
          '<p class="syn-rel-rule">' + escapeHtml(r.rule) + '</p>' +
          '<div class="syn-rel-ex"><strong>Falácia típica:</strong> ' + escapeHtml(r.fallacy) + '</div>' +
        '</button>';
      }).join('') + '</div>';
      return;
    }

    if (activeSynTab === 'tabela16') {
      var hyps = ['A:V', 'A:F', 'E:V', 'E:F', 'I:V', 'I:F', 'O:V', 'O:F'];
      var letters = ['A', 'E', 'I', 'O'];
      function tdVal(v, isDiff) {
        var cls = isDiff ? 'is-bool-diff' : (v === 'V' ? 'is-val-v' : (v === 'F' ? 'is-val-f' : 'is-val-q'));
        return '<td class="mono-code ' + cls + '">' + v + '</td>';
      }
      var rowsHtml = hyps.map(function (hk) {
        var tr = PROPAGATION.tradicional[hk];
        var bo = PROPAGATION.booleano[hk];
        return '<tr><td class="hyp-col">' + hk.replace(':', ' = ') + '</td>' +
          letters.map(function (L) { return tdVal(tr[L], false); }).join('') +
          '<td class="syn-matrix-gap"></td>' +
          letters.map(function (L) { return tdVal(bo[L], bo[L] !== tr[L]); }).join('') +
        '</tr>';
      }).join('');
      body.innerHTML =
        '<div class="syn-matrix-wrap"><table class="syn-matrix"><thead>' +
          '<tr><th rowspan="2" class="hyp-col">SUPOSIÇÃO</th><th colspan="4">TRADICIONAL (∃x Sx)</th><th rowspan="2" class="syn-matrix-gap"></th><th colspan="4">BOOLEANO (S pode ser ∅)</th></tr>' +
          '<tr><th>A</th><th>E</th><th>I</th><th>O</th><th>A</th><th>E</th><th>I</th><th>O</th></tr>' +
        '</thead><tbody>' + rowsHtml + '</tbody></table></div>' +
        '<p class="syn-matrix-note">Células tracejadas mostram exatamente onde o regime <strong>Booleano</strong> perde a inferência (<code>?</code>) por admitir classe sujeito vazia (S = ∅).</p>';
      return;
    }

    // armadilhas
    body.innerHTML =
      '<div class="syn-matrix-wrap"><table class="syn-traps-table">' +
        '<thead><tr><th>Expressão</th><th>Forma lógica</th><th>Erro comum</th></tr></thead><tbody>' +
          '<tr><td><strong>“Algum S é P”</strong></td><td><strong>I</strong> (ao menos um)</td><td>Supor que exclui “todos” — essa exclusão é implicatura cotidiana. Para “apenas alguns”, use <strong>I ∧ O</strong>.</td></tr>' +
          '<tr><td><strong>“Nem todo S é P”</strong></td><td><strong>O</strong> (Algum S não é P)</td><td>Traduzir erroneamente como <strong>E</strong> (“nenhum S é P”).</td></tr>' +
          '<tr><td><strong>“Só S é P”</strong></td><td><strong>Todo P é S</strong> (A invertida)</td><td>Manter S e P na mesma ordem (“Todo S é P”).</td></tr>' +
          '<tr><td><strong>“Todo unicórnio voa” → “Algum voa”</strong></td><td>Falácia existencial</td><td>Passar de universal (A) para particular (I) quando S pode ser vazio (∅).</td></tr>' +
          '<tr><td><strong>Singulares (“Sócrates é mortal”)</strong></td><td>Negação direta</td><td>Não exigem quantificação; negam-se diretamente por contradição.</td></tr>' +
          '<tr><td><strong>Indefinidas (“O homem é branco”)</strong></td><td>Exige quantificação</td><td>Dependem da matéria (necessária, contingente ou impossível) para serem avaliadas.</td></tr>' +
        '</tbody></table></div>';
  }

  /* ---------- STATE & CONTROLS ---------- */
  function readParams() {
    var raw = (location.search ? location.search.slice(1) : '') + '&' + (location.hash ? location.hash.slice(1) : '');
    return new URLSearchParams(raw);
  }

  var params = readParams();
  var root = document.documentElement;
  var selectedKey = params.get('selected') || 'rel:contraditoria-ao';
  var activeInspTab = 'regras';
  var simKey = params.get('sim') || '';
  var isStatic = root.getAttribute('data-static') === '1';

  /* Dropdowns */
  var dropdowns = document.querySelectorAll('.dropdown');
  function closeAllDropdowns() {
    dropdowns.forEach(function (dd) {
      dd.classList.remove('is-open');
      dd.querySelector('.dropdown-trigger').setAttribute('aria-expanded', 'false');
    });
  }
  dropdowns.forEach(function (dd) {
    dd.querySelector('.dropdown-trigger').addEventListener('click', function (ev) {
      ev.stopPropagation();
      var open = dd.classList.contains('is-open');
      closeAllDropdowns();
      if (!open) {
        dd.classList.add('is-open');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });
  document.addEventListener('click', closeAllDropdowns);

  function setTheme(theme, persist) {
    if (ALLOWED_THEMES.indexOf(theme) === -1) theme = 'quadriculado';
    root.setAttribute('data-theme', theme);
    document.getElementById('label-theme').textContent = THEME_LABELS[theme] || theme;
    document.querySelectorAll('[data-set-theme]').forEach(function (b) {
      b.setAttribute('aria-checked', b.getAttribute('data-set-theme') === theme ? 'true' : 'false');
    });
    if (persist) { try { localStorage.setItem('aeio-theme', theme); } catch (e) {} }
  }

  function setAnim(mode, persist) {
    if (ALLOWED_ANIMS.indexOf(mode) === -1) mode = 'hover';
    root.setAttribute('data-anim', mode);
    document.getElementById('label-anim').textContent = mode === 'hover' ? 'Hover' : (mode === 'always' ? 'Sempre' : 'Pausado');
    document.querySelectorAll('[data-set-anim]').forEach(function (b) {
      b.setAttribute('aria-checked', b.getAttribute('data-set-anim') === mode ? 'true' : 'false');
    });
    if (persist) { try { localStorage.setItem('aeio-anim', mode); } catch (e) {} }
  }

  function setLogic(logic, persist) {
    if (ALLOWED_LOGICS.indexOf(logic) === -1) logic = 'tradicional';
    root.setAttribute('data-logic', logic);
    document.querySelectorAll('[data-set-logic]').forEach(function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-set-logic') === logic ? 'true' : 'false');
    });
    var note = document.getElementById('footer-logic-note');
    if (logic === 'booleano') {
      note.innerHTML = 'Regime <strong>Booleano</strong> (sem pressuposto existencial; S pode ser ∅) · só as <strong>contraditórias</strong> valem sempre';
    } else {
      note.innerHTML = 'Regime <strong>Tradicional</strong> (com pressuposto existencial ∃x Sx) · todas as 4 relações válidas';
    }
    applySimulation(simKey);
    if (!drawer.hidden) renderDrawer(selectedKey);
    if (modalBackdrop.classList.contains('open')) openModal(selectedKey);
    if (persist) { try { localStorage.setItem('aeio-logic', logic); } catch (e) {} }
  }

  function setLayout(layout, persist) {
    if (layout === 'estudo') layout = 'leitura';
    if (ALLOWED_LAYOUTS.indexOf(layout) === -1) layout = 'quadrado';
    root.setAttribute('data-layout', layout);
    document.querySelectorAll('[data-set-layout]').forEach(function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-set-layout') === layout ? 'true' : 'false');
    });
    if (layout !== 'quadrado') closeDrawer();
    if (layout === 'leitura') renderAeioLeitura();
    if (layout === 'sintese') renderSinteseTab(activeSynTab);
    if (persist) { try { localStorage.setItem('aeio-layout', layout); } catch (e) {} }
  }

  /* Truth propagation */
  function applySimulation(key) {
    var logic = root.getAttribute('data-logic') || 'tradicional';
    simKey = (key && PROPAGATION[logic][key]) ? key : '';
    var map = simKey ? PROPAGATION[logic][simKey] : null;

    document.querySelectorAll('[data-set-sim]').forEach(function (btn) {
      var k = btn.getAttribute('data-set-sim');
      btn.classList.remove('active-V', 'active-F');
      if (k && k === simKey) btn.classList.add(k.slice(2) === 'V' ? 'active-V' : 'active-F');
    });

    document.querySelectorAll('[data-val-badge]').forEach(function (badge) {
      var letter = badge.getAttribute('data-val-badge');
      badge.classList.remove('is-V', 'is-F', 'is-Q');
      badge.textContent = '';
      if (map) {
        var v = map[letter];
        badge.textContent = v;
        badge.classList.add(v === 'V' ? 'is-V' : (v === 'F' ? 'is-F' : 'is-Q'));
      }
    });

    document.querySelectorAll('.rel-btn-h, .rel-btn-v, [data-diag-line]').forEach(function (el) {
      el.classList.remove('is-propagated');
    });
    if (map) {
      var src = simKey.charAt(0);
      var edges = {
        'A': [['E', 'rel:contrarias'], ['I', 'rel:subalterna-ai'], ['O', 'rel:contraditoria-ao']],
        'E': [['A', 'rel:contrarias'], ['O', 'rel:subalterna-eo'], ['I', 'rel:contraditoria-ei']],
        'I': [['O', 'rel:subcontrarias'], ['A', 'rel:subalterna-ai'], ['E', 'rel:contraditoria-ei']],
        'O': [['I', 'rel:subcontrarias'], ['E', 'rel:subalterna-eo'], ['A', 'rel:contraditoria-ao']]
      };
      (edges[src] || []).forEach(function (pair) {
        if (map[pair[0]] !== '?') {
          document.querySelectorAll('[data-item-key="' + pair[1] + '"], [data-diag-line="' + pair[1] + '"]').forEach(function (el) {
            el.classList.add('is-propagated');
          });
        }
      });
    }

    var text = !map
      ? (logic === 'booleano'
          ? 'Booleano: sem ∃x Sx, apenas as diagonais (A↔O, E↔I) são incondicionais.'
          : 'Em repouso: clique em qualquer linha ou letra (A, E, I, O) para abrir a ficha completa.')
      : (simKey.replace(':', ' = ') + ' → A = ' + map.A + ' · E = ' + map.E + ' · I = ' + map.I + ' · O = ' + map.O +
         (logic === 'booleano' ? ' (Booleano: sem ∃x Sx)' : ' (Tradicional: ∃x Sx)'));
    var sumEl = document.getElementById('quadrado-sim-summary');
    if (sumEl) sumEl.textContent = text;
  }

  document.addEventListener('click', function (ev) {
    var simBtn = ev.target.closest('[data-set-sim]');
    if (simBtn) applySimulation(simBtn.getAttribute('data-set-sim'));
    var synBtn = ev.target.closest('[data-syn-tab]');
    if (synBtn) renderSinteseTab(synBtn.getAttribute('data-syn-tab'));
  });

  /* ---------- ON-DEMAND DRAWER (L4 Quadrado) ---------- */
  var drawer = document.getElementById('aeio-drawer');
  var drawerBackdrop = document.getElementById('drawer-backdrop');
  var drawerCloseBtn = document.getElementById('drawer-close');
  var drawerPracticeBtn = document.getElementById('drawer-practice-btn');
  var inspKicker = document.getElementById('insp-kicker');
  var inspTitle = document.getElementById('insp-title');
  var inspSub = document.getElementById('insp-sub');
  var inspBody = document.getElementById('insp-body');
  var inspCount = document.getElementById('insp-count');
  var inspPrev = document.getElementById('insp-prev');
  var inspNext = document.getElementById('insp-next');
  var inspExtraBtn = document.getElementById('insp-tab-extra-btn');

  function updateSelectedHighlights(key, show) {
    document.querySelectorAll('[data-item-key], [data-diag-line]').forEach(function (el) {
      var k = el.getAttribute('data-item-key') || el.getAttribute('data-diag-line');
      el.classList.toggle('is-selected', !!show && k === key);
    });
  }

  function renderDrawer(key) {
    var item = findItem(key);
    selectedKey = item.key;
    var idx = findItemIndex(item.key);
    if (isProp(item)) {
      inspKicker.textContent = 'Proposição · ' + item.qty + ' ' + item.qual.toLowerCase();
      inspTitle.textContent = item.letter + ' · ' + item.form;
      inspSub.textContent = item.latin + ' · Ex.: ' + item.example;
      inspExtraBtn.textContent = 'Linguagem & Matéria';
      inspBody.innerHTML = renderPropTab(item, activeInspTab, 'drw-' + item.letter);
    } else {
      inspKicker.textContent = 'Relação · ' + item.pair;
      inspTitle.textContent = item.title;
      inspSub.textContent = item.sub;
      inspExtraBtn.textContent = 'Matéria & Resumo';
      inspBody.innerHTML = renderRelationTab(item, activeInspTab);
    }
    inspCount.textContent = (idx + 1) + ' / ' + ALL_ITEMS.length;
    document.querySelectorAll('[data-insp-tab]').forEach(function (t) {
      t.setAttribute('aria-selected', t.getAttribute('data-insp-tab') === activeInspTab ? 'true' : 'false');
    });
    updateSelectedHighlights(item.key, !drawer.hidden);
  }

  function openDrawer(key) {
    if (isStatic) return;
    drawer.hidden = false;
    drawerBackdrop.hidden = false;
    renderDrawer(key);
  }

  function closeDrawer() {
    drawer.hidden = true;
    drawerBackdrop.hidden = true;
    updateSelectedHighlights('', false);
  }

  function stepDrawer(delta) {
    var idx = findItemIndex(selectedKey);
    var nextIdx = (idx + delta + ALL_ITEMS.length) % ALL_ITEMS.length;
    renderDrawer(ALL_ITEMS[nextIdx].key);
  }

  document.querySelectorAll('[data-insp-tab]').forEach(function (t) {
    t.addEventListener('click', function () { activeInspTab = this.getAttribute('data-insp-tab'); renderDrawer(selectedKey); });
  });
  drawerCloseBtn.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);
  inspPrev.addEventListener('click', function () { stepDrawer(-1); });
  inspNext.addEventListener('click', function () { stepDrawer(1); });
  drawerPracticeBtn.addEventListener('click', function () {
    closeDrawer();
    setLayout('praticar', true);
    startAeioQuiz('rel');
  });

  /* ---------- MODAL UNIFICADO (2 colunas + 3 abas) ---------- */
  var modalBackdrop = document.getElementById('detail-modal');
  var modalBadge = document.getElementById('modal-badge');
  var modalTitle = document.getElementById('modal-title');
  var modalSub = document.getElementById('modal-sub');
  var modalBody = document.getElementById('modal-body');
  var modalClose = document.getElementById('modal-close');
  var modalPrev = document.getElementById('modal-prev');
  var modalNext = document.getElementById('modal-next');
  var activeModalTab = 'regras';

  function squareVisualForItem(item) {
    if (isProp(item)) return createVennSvg(item.letter, 'mstd-' + item.letter, true);
    var map = {
      'rel:contrarias': [['A', 'E'], 'contrarias'],
      'rel:subcontrarias': [['I', 'O'], 'subcontrarias'],
      'rel:subalterna-ai': [['A', 'I'], 'subalterna-ai'],
      'rel:subalterna-eo': [['E', 'O'], 'subalterna-eo'],
      'rel:contraditoria-ao': [['A', 'O'], 'contraditoria-ao'],
      'rel:contraditoria-ei': [['E', 'I'], 'contraditoria-ei']
    };
    var spec = map[item.key] || [['A', 'O'], 'contraditoria-ao'];
    return miniSquareSvg(spec[0], spec[1], root.getAttribute('data-logic') === 'booleano');
  }

  function renderUnifiedModalContent(item) {
    var extraLbl = isProp(item) ? 'Linguagem & Matéria' : 'Matéria & Resumo';
    var panelHtml = isProp(item)
      ? renderPropTab(item, activeModalTab, 'mstdp-' + item.letter)
      : renderRelationTab(item, activeModalTab);
    var metaLine = isProp(item)
      ? 'Exemplo: ' + escapeHtml(item.example) + ' · ' + escapeHtml(item.qty + ' · ' + item.qual)
      : escapeHtml(item.pair + ' · ' + item.sub);
    modalBody.innerHTML =
      '<div class="mstd-left">' +
        '<div class="mstd-stage">' + squareVisualForItem(item) + '</div>' +
        '<div class="mstd-meta">' + metaLine + '</div>' +
        '<span class="aq-regime-chip">' + (root.getAttribute('data-logic') === 'booleano' ? 'Booleano (∅)' : 'Tradicional (∃x)') + '</span>' +
        '<div class="mstd-left-actions">' +
          '<button type="button" class="aq-btn-primary" style="width:100%;" data-mstd-practice="1">Praticar ' + (isProp(item) ? 'proposição' : 'relação') + ' →</button>' +
          '<button type="button" class="aq-btn-sec" style="width:100%;" data-mstd-goto-leitura="' + item.key + '">Abrir em Leitura</button>' +
        '</div>' +
      '</div>' +
      '<div class="mstd-right">' +
        '<div class="mstd-tabs" role="tablist" aria-label="Seções de detalhe">' +
          '<button type="button" role="tab" class="mstd-tab" data-mstd-tab="regras" aria-selected="' + (activeModalTab === 'regras') + '">Regras &amp; V/F</button>' +
          '<button type="button" role="tab" class="mstd-tab" data-mstd-tab="nuances" aria-selected="' + (activeModalTab === 'nuances') + '">Existencial &amp; Falácias</button>' +
          '<button type="button" role="tab" class="mstd-tab" data-mstd-tab="extra" aria-selected="' + (activeModalTab === 'extra') + '">' + extraLbl + '</button>' +
        '</div>' +
        '<div class="mstd-panel">' + panelHtml + '</div>' +
      '</div>';
  }

  function openModal(key) {
    var item = findItem(key);
    selectedKey = item.key;
    activeModalTab = 'regras';
    if (isProp(item)) {
      modalBadge.textContent = item.letter;
      modalTitle.textContent = item.title + ' — ' + item.form;
      modalSub.textContent = item.latin;
    } else {
      modalBadge.textContent = item.pair;
      modalTitle.textContent = item.title;
      modalSub.textContent = item.sub;
    }
    renderUnifiedModalContent(item);
    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    modalBackdrop.querySelector('.modal-dialog').focus({ preventScroll: true });
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  function stepModal(delta) {
    var idx = findItemIndex(selectedKey);
    var nextIdx = (idx + delta + ALL_ITEMS.length) % ALL_ITEMS.length;
    openModal(ALL_ITEMS[nextIdx].key);
  }

  modalClose.addEventListener('click', closeModal);
  modalPrev.addEventListener('click', function () { stepModal(-1); });
  modalNext.addEventListener('click', function () { stepModal(1); });
  modalBackdrop.addEventListener('click', function (ev) {
    if (ev.target === modalBackdrop) { closeModal(); return; }
    var tb = ev.target.closest('[data-mstd-tab]');
    if (tb) { activeModalTab = tb.getAttribute('data-mstd-tab'); renderUnifiedModalContent(findItem(selectedKey)); return; }
    if (ev.target.closest('[data-mstd-practice]')) {
      var isP = isProp(findItem(selectedKey));
      closeModal(); setLayout('praticar', true); startAeioQuiz(isP ? 'prop' : 'rel'); return;
    }
    var gl = ev.target.closest('[data-mstd-goto-leitura]');
    if (gl) {
      var gIdx = findItemIndex(gl.getAttribute('data-mstd-goto-leitura'));
      if (gIdx !== -1) { ltState.idx = gIdx; ltState.step = 1; ltState.choice = null; ltState.reveal = false; }
      closeModal(); setLayout('leitura', true);
    }
  });

  /* ---------- CLICK & ISOLATED HOVER ON ALL ITEMS ---------- */
  function activateItem(key) {
    openModal(key);
  }

  document.addEventListener('click', function (ev) {
    var target = ev.target.closest('[data-item-key]');
    if (target) { activateItem(target.getAttribute('data-item-key')); return; }
    var diagHit = ev.target.closest('[data-diag-hit]');
    if (diagHit) activateItem(diagHit.getAttribute('data-diag-hit'));
  });

  document.querySelectorAll('[data-diag-hit], .rel-diag-pill').forEach(function (el) {
    var key = el.getAttribute('data-diag-hit') || el.getAttribute('data-item-key');
    var scope = el.closest('.rel-center');
    el.addEventListener('mouseenter', function () {
      if (!scope) return;
      var line = scope.querySelector('[data-diag-line="' + key + '"]');
      if (line) line.classList.add('is-hovered');
    });
    el.addEventListener('mouseleave', function () {
      if (!scope) return;
      var line = scope.querySelector('[data-diag-line="' + key + '"]');
      if (line) line.classList.remove('is-hovered');
    });
  });

  document.querySelectorAll('[data-set-theme]').forEach(function (b) {
    b.addEventListener('click', function () { setTheme(this.getAttribute('data-set-theme'), true); closeAllDropdowns(); });
  });
  document.querySelectorAll('[data-set-anim]').forEach(function (b) {
    b.addEventListener('click', function () { setAnim(this.getAttribute('data-set-anim'), true); closeAllDropdowns(); });
  });
  document.querySelectorAll('[data-set-logic]').forEach(function (b) {
    b.addEventListener('click', function () { setLogic(this.getAttribute('data-set-logic'), true); });
  });
  document.querySelectorAll('[data-set-layout]').forEach(function (b) {
    b.addEventListener('click', function () { setLayout(this.getAttribute('data-set-layout'), true); });
  });

  /* ---------- PRATICAR L4 (20 desafios · Contraste Trad × Bool) ---------- */
  var AEIO_QUIZ = [
    { id: 'aq01', cat: 'prop', regime: 'tradicional', sim: 'A:V', hlNodes: ['A', 'I'], hlEdge: 'subalterna-ai', prompt: 'Regime Tradicional (∃x Sx): se A = V, qual é o valor de I?', options: ['I = V (verdade desce)', 'I = F', 'I = ? (indeterminado)', 'Depende de P ser vazio'], correctIdx: 0, why: 'No regime tradicional há suplência existencial: se todos os S existentes são P, ao menos um S é P.' },
    { id: 'aq02', cat: 'prop', regime: 'booleano', sim: 'A:V', hlNodes: ['A', 'I'], hlEdge: 'subalterna-ai', prompt: 'Regime Booleano (S pode ser ∅): se A = V, qual é o valor de I?', options: ['I = ? (indeterminado)', 'I = V', 'I = F', 'Sempre falsa'], correctIdx: 0, why: 'Se S for vazio (ex.: unicórnios), A é verdadeira por vacuidade, mas I afirma existência e fica falsa.' },
    { id: 'aq03', cat: 'prop', regime: 'booleano', sim: 'A:V', hlNodes: ['A', 'O'], hlEdge: 'contraditoria-ao', prompt: 'Regime Booleano: se A = V, qual é o valor de O?', options: ['O = F (tautologia incondicional)', 'O = ?', 'O = V', 'Exige ∃x Sx'], correctIdx: 0, why: 'Contraditórias (A↔O) permanecem estritamente opostas mesmo quando S = ∅.' },
    { id: 'aq04', cat: 'prop', regime: 'tradicional', sim: 'A:F', hlNodes: ['A', 'E'], hlEdge: 'contrarias', prompt: 'Regime Tradicional: se A = F, o que se segue para E?', options: ['E = ? (podem ser ambas F)', 'E = V obrigatoriamente', 'E = F obrigatoriamente', 'A e E são contraditórias'], correctIdx: 0, why: 'Contrárias nunca são ambas V, mas podem ser ambas F (em matéria contingente).' },
    { id: 'aq05', cat: 'prop', regime: 'tradicional', sim: 'I:F', hlNodes: ['I', 'A'], hlEdge: 'subalterna-ai', prompt: 'Regime Tradicional: se I = F, qual é o valor de A?', options: ['A = F (falsidade sobe)', 'A = ?', 'A = V', 'Só E fica indeterminada'], correctIdx: 0, why: 'Na subalternação tradicional, a falsidade sobe: se nem um S é P, não podem todos ser P.' },
    { id: 'aq06', cat: 'prop', regime: 'booleano', sim: 'E:V', hlNodes: ['E', 'A'], hlEdge: 'contrarias', prompt: 'Regime Booleano: se E = V, o que se segue para A?', options: ['A = ? (ambas podem ser V se S = ∅)', 'A = F', 'A = V', 'Contradição'], correctIdx: 0, why: 'Quando S = ∅, tanto ∀x(Sx→Px) quanto ∀x(Sx→¬Px) são verdadeiras por vacuidade.' },
    { id: 'aq07', cat: 'prop', regime: 'tradicional', sim: 'I:V', hlNodes: ['I', 'O'], hlEdge: 'subcontrarias', prompt: 'Regime Tradicional: se I = V, qual é o valor de O?', options: ['O = ? (podem ser ambas V)', 'O = F', 'O = V', 'Depende da conversão'], correctIdx: 0, why: 'Subcontrárias não podem ser ambas F, mas podem perfeitamente ser ambas V.' },
    { id: 'aq08', cat: 'prop', regime: 'booleano', sim: 'E:F', hlNodes: ['E', 'I'], hlEdge: 'contraditoria-ei', prompt: 'Regime Booleano: se E = F, qual é o valor de I?', options: ['I = V (tautologia incondicional)', 'I = ?', 'I = F', 'I só vale se P ≠ ∅'], correctIdx: 0, why: 'Negar ∀x(Sx→¬Px) equivale logicamente a ∃x(Sx∧Px), sem pressuposto adicional.' },
    { id: 'aq09', cat: 'nat', regime: 'tradicional', sim: '', hlNodes: ['O'], hlEdge: '', prompt: 'Em lógica categórica, “Nem todo aluno passou” equivale a qual forma?', options: ['O — Algum S não é P', 'E — Nenhum S é P', 'I — Algum S é P', 'A — Todo S é P'], correctIdx: 0, why: '“Nem todo S é P” nega A: é exatamente a contraditória O (“Algum S não é P”).' },
    { id: 'aq10', cat: 'nat', regime: 'tradicional', sim: '', hlNodes: ['A'], hlEdge: '', prompt: 'Como se traduz corretamente “Só cidadãos podem votar” para a forma padrão?', options: ['Todo votante é cidadão (Todo P é S)', 'Todo cidadão é votante (Todo S é P)', 'Algum cidadão vota', 'Nenhum cidadão deixa de votar'], correctIdx: 0, why: '“Só S é P” inverte sujeito e predicado: significa que ninguém fora de S é P, isto é, Todo P é S.' },
    { id: 'aq11', cat: 'nat', regime: 'tradicional', sim: '', hlNodes: ['I', 'O'], hlEdge: 'subcontrarias', prompt: 'Em lógica formal, “apenas alguns S são P” corresponde a:', options: ['Conjunção I ∧ O', 'Somente I', 'Somente O', 'Contrárias A e E'], correctIdx: 0, why: '“Algum” formal significa “ao menos um” (não exclui todos). Para dizer “só alguns”, unimos I e O.' },
    { id: 'aq12', cat: 'nat', regime: 'tradicional', sim: '', hlNodes: ['I'], hlEdge: '', prompt: 'Se “Todos os S são P” é verdadeira (com S ≠ ∅), “Alguns S são P” é:', options: ['Verdadeira (algum = ao menos um)', 'Falsa (exclui todos)', 'Indeterminada', 'Contraditória'], correctIdx: 0, why: 'Em lógica formal, “algum” não implica “nem todos”; essa exclusão é só implicatura cotidiana.' },
    { id: 'aq13', cat: 'rel', regime: 'tradicional', sim: '', hlNodes: ['O'], hlEdge: '', prompt: 'Quais termos estão distribuídos em O (“Algum S não é P”)?', options: ['Apenas P (predicado)', 'Apenas S (sujeito)', 'Ambos (S e P)', 'Nenhum'], correctIdx: 0, why: 'O fala apenas de parte de S, mas exclui esse indivíduo de toda a extensão de P.' },
    { id: 'aq14', cat: 'rel', regime: 'tradicional', sim: '', hlNodes: ['E'], hlEdge: '', prompt: 'Em qual proposição AMBOS os termos (S e P) estão distribuídos?', options: ['E — Nenhum S é P', 'A — Todo S é P', 'I — Algum S é P', 'O — Algum S não é P'], correctIdx: 0, why: 'E exclui totalmente toda a classe S de toda a classe P (simetricamente).' },
    { id: 'aq15', cat: 'rel', regime: 'booleano', sim: '', hlNodes: ['A'], hlEdge: '', prompt: 'Qual edução de A (“Todo S é P”) é INVÁLIDA mesmo no regime tradicional?', options: ['Conversão simples (“Todo P é S”)', 'Obversão (“Nenhum S é não-P”)', 'Contraposição (“Todo não-P é não-S”)', 'Conversão por limitação (no trad.)'], correctIdx: 0, why: 'Contraexemplo: “Todo homem é animal” (V) não implica “Todo animal é homem” (F).' },
    { id: 'aq16', cat: 'rel', regime: 'booleano', sim: '', hlNodes: ['A', 'I'], hlEdge: 'subalterna-ai', prompt: 'Inferir “Algum unicórnio voa” de “Todo unicórnio voa” comete qual falácia?', options: ['Falácia existencial', 'Falsa dicotomia', 'Petição de princípio', 'Afirmação do consequente'], correctIdx: 0, why: 'Extrai existência (∃x) de uma universal sobre classe vazia no regime booleano.' },
    { id: 'aq17', cat: 'rel', regime: 'tradicional', sim: 'A:F', hlNodes: ['A', 'E'], hlEdge: 'contrarias', prompt: 'Concluir “Nenhum político é honesto” só porque “Todos são honestos” é falsa é:', options: ['Confundir contrárias com contraditórias (falsa dicotomia)', 'Subalternação válida', 'Contraposição', 'Obversão correta'], correctIdx: 0, why: 'A falsidade de A prova O (“algum não é”), nunca E (“nenhum é”).' },
    { id: 'aq18', cat: 'rel', regime: 'tradicional', sim: '', hlNodes: ['A', 'O'], hlEdge: 'contraditoria-ao', prompt: 'Qual par de diagonais forma as contraditórias no Quadrado de Oposição?', options: ['A ↔ O e E ↔ I', 'A — E e I — O', 'A → I e E → O', 'A ↔ E e O ↔ I'], correctIdx: 0, why: 'Contrárias ficam na aresta superior (A—E); as diagonais cruzadas são contraditórias (A↔O, E↔I).' },
    { id: 'aq19', cat: 'rel', regime: 'booleano', sim: '', hlNodes: ['E', 'I'], hlEdge: '', prompt: 'Quais conversões simples são equivalentes sem nenhum pressuposto existencial?', options: ['E e I', 'A e O', 'A e E', 'I e O'], correctIdx: 0, why: 'Exclusão mútua (S∩P=∅) e interseção não vazia (S∩P≠∅) são perfeitamente simétricas.' },
    { id: 'aq20', cat: 'prop', regime: 'booleano', sim: 'O:F', hlNodes: ['O', 'A'], hlEdge: 'contraditoria-ao', prompt: 'Regime Booleano: se O = F, o que se segue para A e I?', options: ['A = V e I = ?', 'A = V e I = V', 'A = ? e I = ?', 'A = F e I = F'], correctIdx: 0, why: 'Por contradição A = V, mas sem pressuposto existencial S pode ser vazio, deixando I = ?.' }
  ];

  var AEIO_PROG_KEY = 'aeio-progress-v1';
  var aeioProg = (function () {
    try { var r = localStorage.getItem(AEIO_PROG_KEY); if (r) return JSON.parse(r); } catch (e) {}
    return { solved: {}, bestScore: 0 };
  })();
  function saveAeioProg() {
    try { localStorage.setItem(AEIO_PROG_KEY, JSON.stringify(aeioProg)); } catch (e) {}
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'atlas-progress', module: 'aeio', doneCount: Object.keys(aeioProg.solved).length, totalCount: AEIO_QUIZ.length, bestScore: aeioProg.bestScore }, '*');
      }
    } catch (e) {}
  }

  var qState = {
    mode: params.get('pmode') === 'multi' ? 'multi' : 'flashcard',
    filter: 'all',
    deck: [],
    idx: 0,
    choice: null,
    revealed: false,
    score: 0,
    streak: 0,
    finished: false
  };

  /* ---------- LEITURA PADRONIZADA (4 passos × 10 itens AEIO) ---------- */
  var ltState = {
    idx: 0,
    step: (function () {
      var sn = parseInt(params.get('step'), 10);
      return (sn >= 1 && sn <= 4) ? sn : 1;
    })(),
    choice: null,
    reveal: false,
    done: (function () {
      try { var r = localStorage.getItem('aeio-leitura-done'); if (r) return JSON.parse(r); } catch (e) {}
      return {};
    })()
  };

  function saveLtDone() {
    try { localStorage.setItem('aeio-leitura-done', JSON.stringify(ltState.done)); } catch (e) {}
  }

  function aeioQuizForItem(item) {
    var byKey = {
      'prop:A': 'aq15', 'prop:E': 'aq14', 'prop:I': 'aq12', 'prop:O': 'aq13',
      'rel:contrarias': 'aq04', 'rel:subcontrarias': 'aq07',
      'rel:subalterna-ai': 'aq02', 'rel:subalterna-eo': 'aq06',
      'rel:contraditoria-ao': 'aq03', 'rel:contraditoria-ei': 'aq08'
    };
    var id = byKey[item.key];
    return AEIO_QUIZ.find(function (q) { return q.id === id; }) || AEIO_QUIZ[0];
  }

  function renderAeioLeitura() {
    var shell = document.getElementById('aeio-guided-shell');
    if (!shell) return;
    var item = ALL_ITEMS[ltState.idx] || ALL_ITEMS[0];
    var step = ltState.step;
    var isP = isProp(item);
    var doneN = Object.keys(ltState.done).filter(function (k) { return ltState.done[k]; }).length;
    var isDone = Boolean(ltState.done[item.key]);
    var titleTxt = isP ? (item.letter + ' · ' + item.form) : item.title;
    var subTxt = isP ? item.latin : (item.pair + ' · ' + item.sub);

    var opts = ALL_ITEMS.map(function (it, i) {
      var lbl = (i + 1 < 10 ? '0' : '') + (i + 1) + ' · ' + (isProp(it) ? (it.letter + ' — ' + it.form) : it.title);
      return '<option value="' + i + '"' + (i === ltState.idx ? ' selected' : '') + '>' + escapeHtml(lbl) + '</option>';
    }).join('');

    var segs = [1, 2, 3, 4].map(function (n) {
      return '<button type="button" class="gd-seg' + (n <= step ? ' is-active' : '') + '" data-aeio-lt-step-set="' + n + '" aria-label="Passo ' + n + '"></button>';
    }).join('');

    var stepHtml = '';
    if (step === 1) {
      var visual = isP
        ? '<div class="gd-venn-pair-box"><span class="gd-venn-cap">Tradicional (∃x Sx)</span>' + createVennSvgForced(item.letter, 'lttr-' + item.letter, true) + '</div>' +
          '<div class="gd-venn-pair-box is-bool"><span class="gd-venn-cap">Booleano (S = ∅?)</span>' + createVennSvgForced(item.letter, 'ltbo-' + item.letter, false) + '</div>'
        : '<div class="gd-sq-large">' + squareVisualForItem(item) + '</div>';
      var lead = isP
        ? ('Forma ' + item.qty.toLowerCase() + ' ' + item.qual.toLowerCase() + ' — Exemplo: “' + item.example + '”.')
        : item.rule;
      stepHtml =
        '<div class="gd-kicker">Passo 1 de 4 · Forma e diagrama</div>' +
        '<h2 class="gd-title">' + escapeHtml(titleTxt) + '</h2>' +
        '<div class="gd-terms">' + escapeHtml(subTxt) + '</div>' +
        '<div class="gd-svg-stage">' + visual + '</div>' +
        '<p class="gd-lead">' + escapeHtml(lead) + '</p>';
    } else if (step === 2) {
      var cq = aeioQuizForItem(item);
      var ans = ltState.choice !== null || ltState.reveal;
      var qOpts = cq.options.map(function (o, i) {
        var cls = 'gd-opt';
        if (ans) {
          if (i === cq.correctIdx) cls += ' is-correct';
          else if (i === ltState.choice) cls += ' is-wrong';
        }
        return '<button type="button" class="' + cls + '" data-aeio-lt-check="' + i + '"' + (ans ? ' disabled' : '') + '>' + escapeHtml(o) + '</button>';
      }).join('');
      var fb = ans
        ? '<div class="gd-check-fb ' + (ltState.choice === cq.correctIdx || ltState.reveal ? 'is-ok' : 'is-err') + '">' +
            '<strong>' + (ltState.choice === cq.correctIdx ? 'Correto. ' : (ltState.reveal && ltState.choice === null ? 'Resposta: ' : 'Quase: ')) + '</strong>' + escapeHtml(cq.why) + '</div>'
        : '';
      stepHtml =
        '<div class="gd-kicker">Passo 2 de 4 · Observe e teste sua intuição</div>' +
        '<h2 class="gd-title">' + escapeHtml(titleTxt) + '</h2>' +
        '<p class="gd-q">' + escapeHtml(cq.prompt) + '</p>' +
        '<div class="gd-opts">' + qOpts + '</div>' + fb;
    } else if (step === 3) {
      var leftTitle = isP ? 'Fórmulas & Distribuição' : 'Pressuposto existencial (Trad. × Bool.)';
      var leftBody = isP
        ? ('Tradicional: ' + item.folTrad + ' · Booleano: ' + item.folBool + '. Termo S: ' + item.distS + ' · Termo P: ' + item.distP + '. ' + item.distWhy)
        : item.existential;
      var rightTitle = isP ? 'Nota de edução e erro típico' : 'Falácia ou armadilha comum';
      var rightBody = isP ? item.eductions[0].note : item.fallacy;
      stepHtml =
        '<div class="gd-kicker">Passo 3 de 4 · Regra estrutural e armadilha</div>' +
        '<h2 class="gd-title">' + escapeHtml(titleTxt) + '</h2>' +
        '<p class="gd-lead">' + escapeHtml(isP ? item.distWhy : item.rule) + '</p>' +
        '<div class="gd-callouts-2">' +
          '<div class="gd-callout"><div class="gd-callout-title">' + escapeHtml(leftTitle) + '</div><div>' + escapeHtml(leftBody) + '</div></div>' +
          '<div class="gd-callout is-warn"><div class="gd-callout-title">' + escapeHtml(rightTitle) + '</div><div>' + escapeHtml(rightBody) + '</div></div>' +
        '</div>';
    } else {
      var c1T = isP ? 'Linguagem natural & casos-limite' : 'Comportamento segundo a matéria';
      var c1B = isP ? item.natural.join(' · ') : item.matter;
      var c2T = isP ? 'Matéria da proposição' : 'Resumo operacional';
      var c2B = isP ? item.matterNote : ('Tradicional: ' + item.summaryTrad + ' | Booleano: ' + item.summaryBool);
      stepHtml =
        '<div class="gd-kicker">Passo 4 de 4 · Matéria, nuances e próximo passo</div>' +
        '<h2 class="gd-title">' + escapeHtml(titleTxt) + '</h2>' +
        '<div class="gd-callouts-2">' +
          '<div class="gd-callout is-neutral"><div class="gd-callout-title">' + escapeHtml(c1T) + '</div><div>' + escapeHtml(c1B) + '</div></div>' +
          '<div class="gd-callout is-neutral"><div class="gd-callout-title">' + escapeHtml(c2T) + '</div><div>' + escapeHtml(c2B) + '</div></div>' +
        '</div>' +
        '<div class="gd-step4-actions">' +
          '<button type="button" class="aq-btn-' + (isDone ? 'primary' : 'sec') + '" data-aeio-lt-done="' + item.key + '">' + (isDone ? 'Entendido ✓' : 'Marcar entendido') + '</button>' +
          '<button type="button" class="aq-btn-sec" data-aeio-lt-modal="' + item.key + '">Ficha completa</button>' +
          '<button type="button" class="aq-btn-primary" data-set-layout="praticar">Ir para Praticar →</button>' +
        '</div>';
    }

    var jumpStrip = ALL_ITEMS.map(function (it, i) {
      var cls = 'gd-jump' + (i === ltState.idx ? ' is-current' : '') + (ltState.done[it.key] ? ' is-done' : '');
      var num = (i + 1 < 10 ? '0' : '') + (i + 1);
      return '<button type="button" class="' + cls + '" data-aeio-lt-jump="' + i + '" title="' + escapeHtml(isProp(it) ? it.letter : it.pair) + '">' + num + '</button>';
    }).join('');

    var midBtn = (step === 2 && ltState.choice === null && !ltState.reveal)
      ? '<button type="button" class="nav-btn" data-aeio-lt-reveal="1">Revelar resposta</button>' : '';
    var nextLabel = step < 4 ? 'Continuar →' : (ltState.idx < ALL_ITEMS.length - 1 ? 'Próximo item →' : 'Ir para Praticar →');

    shell.innerHTML =
      '<div class="gd-top">' +
        '<button type="button" class="nav-btn" data-set-layout="quadrado">← Quadrado</button>' +
        '<div class="gd-top-center">' +
          '<select class="gd-select" id="aeio-lt-select" aria-label="Escolher item">' + opts + '</select>' +
          '<span class="gd-step-label">Passo ' + step + ' de 4 · ' + doneN + '/' + ALL_ITEMS.length + ' ok</span>' +
        '</div>' +
        '<span class="gd-badge">' + (isP ? 'Proposição' : 'Relação') + '</span>' +
      '</div>' +
      '<div class="gd-progress" role="tablist">' + segs + '</div>' +
      '<article class="gd-card">' + stepHtml + '</article>' +
      '<div class="gd-foot">' +
        '<button type="button" class="nav-btn" data-aeio-lt-step="-1"' + (ltState.idx === 0 && step === 1 ? ' disabled' : '') + '>← Passo anterior</button>' +
        '<div class="gd-foot-right">' + midBtn + '<button type="button" class="aq-btn-primary" data-aeio-lt-step="1">' + nextLabel + '</button></div>' +
      '</div>' +
      '<div class="gd-jump-strip">' + jumpStrip + '</div>';

    var sel = document.getElementById('aeio-lt-select');
    if (sel) sel.addEventListener('change', function () {
      ltState.idx = Number(sel.value); ltState.step = 1; ltState.choice = null; ltState.reveal = false; renderAeioLeitura();
    });
  }

  function shuffleArr(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function miniSquareSvg(hlNodes, hlEdge, dashedExt) {
    var edges = {
      contrarias: [40, 26, 200, 26, dashedExt],
      subcontrarias: [40, 124, 200, 124, true],
      'subalterna-ai': [40, 26, 40, 124, dashedExt],
      'subalterna-eo': [200, 26, 200, 124, dashedExt],
      'contraditoria-ao': [40, 26, 200, 124, false],
      'contraditoria-ei': [200, 26, 40, 124, false]
    };
    var pos = { A: [40, 26], E: [200, 26], I: [40, 124], O: [200, 124] };
    var out = '<svg viewBox="0 0 240 150" width="210" height="126" aria-hidden="true">';
    Object.keys(edges).forEach(function (k) {
      var e = edges[k];
      var active = hlEdge === k;
      var col = active ? 'var(--accent)' : 'var(--border)';
      var sw = active ? '3' : '1.4';
      var dash = e[4] ? ' stroke-dasharray="4 3"' : '';
      out += '<line x1="' + e[0] + '" y1="' + e[1] + '" x2="' + e[2] + '" y2="' + e[3] + '" stroke="' + col + '" stroke-width="' + sw + '"' + dash + '/>';
    });
    ['A', 'E', 'I', 'O'].forEach(function (L) {
      var p = pos[L];
      var active = hlNodes && hlNodes.indexOf(L) !== -1;
      out += '<rect x="' + (p[0] - 18) + '" y="' + (p[1] - 16) + '" width="36" height="32" rx="7" fill="' + (active ? 'var(--ink)' : 'var(--surface)') + '" stroke="' + (active ? 'var(--ink)' : 'var(--border-strong)') + '" stroke-width="' + (active ? '2' : '1.4') + '"/>';
      out += '<text x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="700" fill="' + (active ? 'var(--bg)' : 'var(--ink)') + '">' + L + '</text>';
    });
    return out + '</svg>';
  }

  function shuffleAeioItem(q) {
    var idxs = shuffleArr(q.options.map(function (_, i) { return i; }));
    return {
      id: q.id, cat: q.cat, regime: q.regime, sim: q.sim, hlNodes: q.hlNodes, hlEdge: q.hlEdge,
      prompt: q.prompt,
      options: idxs.map(function (i) { return q.options[i]; }),
      correctIdx: idxs.indexOf(q.correctIdx),
      why: q.why
    };
  }

  function startAeioQuiz(filter) {
    qState.filter = filter;
    var pool = AEIO_QUIZ.filter(function (q) { return filter === 'all' || q.cat === filter; });
    qState.deck = shuffleArr(pool).slice(0, Math.min(10, pool.length)).map(shuffleAeioItem);
    qState.idx = 0; qState.choice = null; qState.revealed = false; qState.score = 0; qState.streak = 0; qState.finished = false;
    renderAeioQuiz();
  }

  function rateAeioFlashcard(rating) {
    if (qState.finished) return;
    var q = qState.deck[qState.idx];
    if (rating === 'good') {
      qState.score++; qState.streak++; aeioProg.solved[q.id] = true; saveAeioProg();
    } else if (rating === 'hard') {
      qState.streak = 0;
    } else {
      qState.streak = 0;
      qState.deck.splice(Math.min(qState.deck.length, qState.idx + 3), 0, q);
    }
    qState.revealed = false;
    if (qState.idx + 1 >= qState.deck.length) {
      qState.finished = true;
      if (qState.score > aeioProg.bestScore) { aeioProg.bestScore = qState.score; saveAeioProg(); }
    } else {
      qState.idx++;
    }
    renderAeioQuiz();
  }

  function answerAeioQuiz(optIdx) {
    if (qState.choice !== null || qState.finished) return;
    var q = qState.deck[qState.idx];
    qState.choice = optIdx;
    if (optIdx === q.correctIdx) {
      qState.score++; qState.streak++; aeioProg.solved[q.id] = true; saveAeioProg();
    } else {
      qState.streak = 0;
    }
    renderAeioQuiz();
  }

  function nextAeioQuiz() {
    if (qState.idx + 1 >= qState.deck.length) {
      qState.finished = true;
      if (qState.score > aeioProg.bestScore) { aeioProg.bestScore = qState.score; saveAeioProg(); }
    } else {
      qState.idx++; qState.choice = null;
    }
    renderAeioQuiz();
  }

  function renderAeioQuiz() {
    var shell = document.getElementById('aeio-quiz-shell');
    if (!shell) return;
    if (!qState.deck.length) { startAeioQuiz('all'); return; }

    var pct = qState.finished ? 100 : Math.round(((qState.idx + (qState.choice !== null || qState.revealed ? 1 : 0)) / Math.max(1, qState.deck.length)) * 100);
    var top =
      '<div class="aq-top">' +
        '<div class="seg" role="tablist" aria-label="Formato de prática">' +
          '<button type="button" role="tab" class="seg-btn" data-aq-pmode="flashcard" aria-selected="' + String(qState.mode === 'flashcard') + '">Flashcard (evocação)</button>' +
          '<button type="button" role="tab" class="seg-btn" data-aq-pmode="multi" aria-selected="' + String(qState.mode === 'multi') + '">Múltipla escolha</button>' +
        '</div>' +
        '<div class="aq-filters" role="tablist">' +
          [['all', 'Intercalado (10)'], ['prop', 'V/F/?'], ['nat', 'Linguagem natural'], ['rel', 'Relações & Dist.']].map(function (it) {
            return '<button type="button" role="tab" class="aq-pill" data-aq-filter="' + it[0] + '" aria-selected="' + String(qState.filter === it[0]) + '">' + it[1] + '</button>';
          }).join('') +
        '</div>' +
        '<div class="aq-stats"><span>Rodada <strong>' + (qState.finished ? qState.deck.length : qState.idx + 1) + '/' + qState.deck.length + '</strong></span><span>Acertos <strong>' + qState.score + '</strong></span><span>Sequência <strong>' + qState.streak + '</strong></span></div>' +
      '</div>' +
      '<div class="aq-prog-track"><div class="aq-prog-fill" style="width:' + pct + '%"></div></div>';

    if (qState.finished) {
      shell.innerHTML = top + '<div class="aq-summary"><h2>Rodada concluída: ' + qState.score + ' / ' + qState.deck.length + '</h2>' +
        '<p style="color:var(--muted);font-size:13px;">Progresso acumulado: ' + Object.keys(aeioProg.solved).length + ' / ' + AEIO_QUIZ.length + ' desafios dominados.</p>' +
        '<div class="aq-actions"><button type="button" class="aq-btn-primary" data-aq-filter="' + qState.filter + '">Nova rodada</button>' +
        '<button type="button" class="aq-btn-sec" data-set-layout="quadrado">Voltar ao Quadrado</button></div></div>';
      return;
    }

    var q = qState.deck[qState.idx];
    var ans = qState.mode === 'flashcard' ? qState.revealed : (qState.choice !== null);
    var visualHtml = '';
    if (q.sim && PROPAGATION.tradicional[q.sim]) {
      var trMap = PROPAGATION.tradicional[q.sim];
      var boMap = PROPAGATION.booleano[q.sim];
      var srcL = q.sim.charAt(0);
      var targetL = q.hlNodes.find(function (L) { return L !== srcL; }) || 'I';
      var trRes = (q.regime === 'tradicional' && !ans) ? (srcL + '=' + trMap[srcL] + ' → ' + targetL + '=?') : (srcL + '=' + trMap[srcL] + ' → ' + targetL + '=' + trMap[targetL]);
      var boRes = (q.regime === 'booleano' && !ans) ? (srcL + '=' + boMap[srcL] + ' → ' + targetL + '=?') : (srcL + '=' + boMap[srcL] + ' → ' + targetL + '=' + boMap[targetL]);
      visualHtml =
        '<div class="aq-contrast-grid">' +
          '<div class="aq-contrast-box">' +
            '<span class="aq-regime-chip">Tradicional (∃x Sx)</span>' +
            miniSquareSvg(q.hlNodes, q.hlEdge, false) +
            '<div class="aq-contrast-res">' + trRes + '</div>' +
          '</div>' +
          '<div class="aq-contrast-box is-bool">' +
            '<span class="aq-regime-chip">Booleano (S = ∅?)</span>' +
            miniSquareSvg(q.hlNodes, q.hlEdge, true) +
            '<div class="aq-contrast-res">' + boRes + '</div>' +
          '</div>' +
        '</div>';
    } else {
      visualHtml =
        '<div class="aq-contrast-box" style="max-width:340px;">' +
          '<span class="aq-regime-chip">Regime: ' + (q.regime === 'booleano' ? 'Booleano (∅)' : 'Tradicional (∃x)') + '</span>' +
          miniSquareSvg(q.hlNodes, q.hlEdge, q.regime === 'booleano') +
        '</div>';
    }

    if (qState.mode === 'flashcard') {
      var fcBack = qState.revealed
        ? '<div class="fc-back">' +
            '<div class="fc-kicker">Verso revelado</div>' +
            visualHtml +
            '<div class="fc-answer">' + escapeHtml(q.options[q.correctIdx]) + '</div>' +
            '<p class="fc-why">' + escapeHtml(q.why) + '</p>' +
            (q.sim ? '<button type="button" class="aq-btn-sec" data-aq-try-sim="' + q.sim + '" data-aq-try-regime="' + q.regime + '">Testar no Quadrado</button>' : '') +
          '</div>' +
          '<div class="fc-rate-wrap">' +
            '<div class="fc-kicker">Como foi sua lembrança? (teclas 1–3)</div>' +
            '<div class="fc-rates">' +
              '<button type="button" class="fc-rate" data-aq-rate="again"><strong>1 · Errei</strong><span>rever logo nesta sessão</span></button>' +
              '<button type="button" class="fc-rate" data-aq-rate="hard"><strong>2 · Hesitei</strong><span>manter em revisão</span></button>' +
              '<button type="button" class="fc-rate is-good" data-aq-rate="good"><strong>3 · Dominei</strong><span>marcar como dominado</span></button>' +
            '</div>' +
          '</div>'
        : '<div class="fc-reveal-bar"><button type="button" class="aq-btn-primary" data-aq-reveal="1">Mostrar resposta (Espaço)</button></div>';

      shell.innerHTML = top +
        '<article class="fc-card">' +
          '<div class="fc-front">' +
            '<div class="fc-kicker">' + (q.regime === 'booleano' ? 'Regime Booleano' : 'Regime Tradicional') + ' · Tente responder mentalmente</div>' +
            '<h2 class="fc-prompt">' + escapeHtml(q.prompt) + '</h2>' +
            (!qState.revealed ? visualHtml : '') +
          '</div>' +
          fcBack +
        '</article>';
      return;
    }

    var opts = q.options.map(function (o, i) {
      var cls = 'aq-opt';
      if (ans) {
        if (i === q.correctIdx) cls += ' is-correct';
        else if (i === qState.choice) cls += ' is-wrong';
      }
      return '<button type="button" class="' + cls + '" data-aq-opt="' + i + '"' + (ans ? ' disabled' : '') + '><span class="aq-key">' + (i + 1) + '</span><span>' + escapeHtml(o) + '</span></button>';
    }).join('');

    var bar = ans
      ? '<footer class="aq-bottom-bar ' + (qState.choice === q.correctIdx ? 'is-ok' : 'is-err') + '">' +
          '<div class="aq-bottom-txt"><strong>' + (qState.choice === q.correctIdx ? '✓ Correto — ' : 'Resposta correta: opção ' + (q.correctIdx + 1) + ' — ') + escapeHtml(q.options[q.correctIdx]) + '</strong>' + escapeHtml(q.why) + '</div>' +
          '<div class="aq-actions">' +
            (q.sim ? '<button type="button" class="aq-btn-sec" data-aq-try-sim="' + q.sim + '" data-aq-try-regime="' + q.regime + '">Testar no Quadrado</button>' : '') +
            '<button type="button" class="aq-btn-primary" id="aq-next">' + (qState.idx + 1 >= qState.deck.length ? 'Ver resultado' : 'Próxima →') + '</button>' +
          '</div>' +
        '</footer>'
      : '<footer class="aq-bottom-bar"><div class="aq-bottom-txt" style="color:var(--muted);">Atalhos: <code>1–4</code> responder · <code>Enter</code> avançar</div></footer>';

    shell.innerHTML = top +
      '<article class="aq-l4-stage">' +
        '<div class="aq-l4-main">' +
          '<div class="aq-l4-kicker">Desafio ' + (qState.idx + 1) + ' / ' + qState.deck.length + ' · ' + (q.regime === 'booleano' ? 'Regime Booleano' : 'Regime Tradicional') + '</div>' +
          '<h2 class="aq-l4-prompt">' + escapeHtml(q.prompt) + '</h2>' +
          visualHtml +
          '<div class="aq-opts-2x2">' + opts + '</div>' +
        '</div>' +
        bar +
      '</article>';
  }

  document.addEventListener('click', function (ev) {
    var pm = ev.target.closest('[data-aq-pmode]');
    if (pm) { qState.mode = pm.getAttribute('data-aq-pmode'); qState.choice = null; qState.revealed = false; renderAeioQuiz(); return; }
    if (ev.target.closest('[data-aq-reveal]')) { qState.revealed = true; renderAeioQuiz(); return; }
    var rt = ev.target.closest('[data-aq-rate]');
    if (rt) { rateAeioFlashcard(rt.getAttribute('data-aq-rate')); return; }

    var ls = ev.target.closest('[data-aeio-lt-step-set]');
    if (ls) { ltState.step = Number(ls.getAttribute('data-aeio-lt-step-set')); renderAeioLeitura(); return; }
    var lj = ev.target.closest('[data-aeio-lt-jump]');
    if (lj) { ltState.idx = Number(lj.getAttribute('data-aeio-lt-jump')); ltState.step = 1; ltState.choice = null; ltState.reveal = false; renderAeioLeitura(); return; }
    var lb = ev.target.closest('[data-aeio-lt-step]');
    if (lb) {
      var d = Number(lb.getAttribute('data-aeio-lt-step'));
      if (d > 0) {
        if (ltState.step < 4) ltState.step++;
        else if (ltState.idx < ALL_ITEMS.length - 1) { ltState.idx++; ltState.step = 1; ltState.choice = null; ltState.reveal = false; }
        else { setLayout('praticar', true); return; }
      } else {
        if (ltState.step > 1) ltState.step--;
        else if (ltState.idx > 0) { ltState.idx--; ltState.step = 4; ltState.choice = null; ltState.reveal = false; }
      }
      renderAeioLeitura(); return;
    }
    var lc = ev.target.closest('[data-aeio-lt-check]');
    if (lc) {
      ltState.choice = Number(lc.getAttribute('data-aeio-lt-check'));
      if (ltState.choice === aeioQuizForItem(ALL_ITEMS[ltState.idx]).correctIdx) { ltState.done[ALL_ITEMS[ltState.idx].key] = true; saveLtDone(); }
      renderAeioLeitura(); return;
    }
    if (ev.target.closest('[data-aeio-lt-reveal]')) { ltState.reveal = true; renderAeioLeitura(); return; }
    var ld = ev.target.closest('[data-aeio-lt-done]');
    if (ld) { var dk = ld.getAttribute('data-aeio-lt-done'); ltState.done[dk] = !ltState.done[dk]; saveLtDone(); renderAeioLeitura(); return; }
    var lm = ev.target.closest('[data-aeio-lt-modal]');
    if (lm) { openModal(lm.getAttribute('data-aeio-lt-modal')); return; }

    var af = ev.target.closest('[data-aq-filter]');
    if (af) { startAeioQuiz(af.getAttribute('data-aq-filter')); return; }
    var ao = ev.target.closest('[data-aq-opt]');
    if (ao) { answerAeioQuiz(Number(ao.getAttribute('data-aq-opt'))); return; }
    if (ev.target.closest('#aq-next')) { nextAeioQuiz(); return; }
    var ts = ev.target.closest('[data-aq-try-sim]');
    if (ts) {
      setLogic(ts.getAttribute('data-aq-try-regime'), true);
      setLayout('quadrado', true);
      applySimulation(ts.getAttribute('data-aq-try-sim'));
    }
  });

  /* Keyboard shortcuts */
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      closeAllDropdowns();
      if (modalBackdrop.classList.contains('open')) closeModal();
      else if (!drawer.hidden) closeDrawer();
      return;
    }
    if (modalBackdrop.classList.contains('open')) {
      if (ev.key === 'ArrowLeft') stepModal(-1);
      else if (ev.key === 'ArrowRight') stepModal(1);
    } else if (!drawer.hidden) {
      if (ev.key === 'ArrowLeft') stepDrawer(-1);
      else if (ev.key === 'ArrowRight') stepDrawer(1);
    } else if (root.getAttribute('data-layout') === 'leitura') {
      if (ev.key === 'ArrowRight') {
        if (ltState.step < 4) ltState.step++;
        else if (ltState.idx < ALL_ITEMS.length - 1) { ltState.idx++; ltState.step = 1; ltState.choice = null; ltState.reveal = false; }
        renderAeioLeitura();
      } else if (ev.key === 'ArrowLeft') {
        if (ltState.step > 1) ltState.step--;
        else if (ltState.idx > 0) { ltState.idx--; ltState.step = 4; ltState.choice = null; ltState.reveal = false; }
        renderAeioLeitura();
      }
    } else if (root.getAttribute('data-layout') === 'praticar' && !qState.finished) {
      if (qState.mode === 'flashcard') {
        if (!qState.revealed && (ev.key === ' ' || ev.key === 'Enter')) { ev.preventDefault(); qState.revealed = true; renderAeioQuiz(); }
        else if (qState.revealed && ev.key === '1') rateAeioFlashcard('again');
        else if (qState.revealed && ev.key === '2') rateAeioFlashcard('hard');
        else if (qState.revealed && ev.key === '3') rateAeioFlashcard('good');
      } else {
        if (['1', '2', '3', '4'].indexOf(ev.key) !== -1 && qState.choice === null) answerAeioQuiz(Number(ev.key) - 1);
        else if (ev.key === 'Enter' && qState.choice !== null) nextAeioQuiz();
      }
    }
  });

  /* ---------- INIT ---------- */
  setTheme(root.getAttribute('data-theme') || 'quadriculado', false);
  setAnim(root.getAttribute('data-anim') || 'hover', false);
  setLogic(root.getAttribute('data-logic') || 'tradicional', false);
  setLayout(root.getAttribute('data-layout') || 'quadrado', false);
  applySimulation(simKey);
  var initSynTab = params.get('syntab');
  renderSinteseTab(['formas', 'relacoes', 'tabela16', 'armadilhas'].indexOf(initSynTab) !== -1 ? initSynTab : 'formas');
  renderAeioLeitura();
  startAeioQuiz('all');

  if (params.get('modal')) openModal(params.get('modal'));

  /* ---------- AUTOMATED SELFTEST (?selftest=1) ---------- */
  if (params.get('selftest') === '1') {
    var errors = [];
    window.addEventListener('error', function (e) { errors.push(String(e.message || e)); });
    window.addEventListener('unhandledrejection', function (e) { errors.push(String(e.reason || e)); });

    setTimeout(function () {
      var expected = {
        tradicional: {
          'A:V': { A: 'V', E: 'F', I: 'V', O: 'F' }, 'A:F': { A: 'F', E: '?', I: '?', O: 'V' },
          'E:V': { A: 'F', E: 'V', I: 'F', O: 'V' }, 'E:F': { A: '?', E: 'F', I: 'V', O: '?' },
          'I:V': { A: '?', E: 'F', I: 'V', O: '?' }, 'I:F': { A: 'F', E: 'V', I: 'F', O: 'V' },
          'O:V': { A: 'F', E: '?', I: '?', O: 'V' }, 'O:F': { A: 'V', E: 'F', I: 'V', O: 'F' }
        },
        booleano: {
          'A:V': { A: 'V', E: '?', I: '?', O: 'F' }, 'A:F': { A: 'F', E: '?', I: '?', O: 'V' },
          'E:V': { A: '?', E: 'V', I: 'F', O: '?' }, 'E:F': { A: '?', E: 'F', I: 'V', O: '?' },
          'I:V': { A: '?', E: 'F', I: 'V', O: '?' }, 'I:F': { A: '?', E: 'V', I: 'F', O: '?' },
          'O:V': { A: 'F', E: '?', I: '?', O: 'V' }, 'O:F': { A: 'V', E: '?', I: '?', O: 'F' }
        }
      };
      var passed = 0, failed = [];
      ['tradicional', 'booleano'].forEach(function (lg) {
        Object.keys(expected[lg]).forEach(function (sk) {
          if (JSON.stringify(PROPAGATION[lg][sk]) === JSON.stringify(expected[lg][sk])) passed++;
          else failed.push({ logic: lg, sim: sk });
        });
      });
      var seen = {}, dupes = [];
      document.querySelectorAll('[id]').forEach(function (el) {
        if (seen[el.id]) dupes.push(el.id);
        seen[el.id] = true;
      });
      var overflows = {};
      ['quadrado', 'leitura', 'sintese', 'praticar'].forEach(function (ly) {
        setLayout(ly, false);
        var shell = document.querySelector('.page-shell');
        overflows[ly] = { scrollW: shell.scrollWidth, clientW: shell.clientWidth, ok: shell.scrollWidth <= shell.clientWidth + 1 };
      });
      setLayout('quadrado', false);
      var pre = document.createElement('pre');
      pre.id = 'selftest-result';
      pre.style.display = 'none';
      pre.textContent = JSON.stringify({ errors: errors, duplicateIds: dupes, logic16: { passed: passed, failed: failed }, overflows: overflows, quizCount: AEIO_QUIZ.length });
      document.body.appendChild(pre);
    }, 120);
  }
})();
