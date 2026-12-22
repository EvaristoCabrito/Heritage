const GUILD_FORMS = {
  moonwarden: [['Guerreiro de machado e escudo'], ['Lobisomem de machado e escudo'], ['Grande Lobo']],
  vanguard: [['Vanguard'], ['Swordsmaster', 'WarBringer']],
};

const BUILDINGS = [
  { id: 'farm', name: 'Fazenda', glyph: 'F', cost: 28, wood: 20, detail: 'Alho, trigo, suínos, ovos, leite ou hortaliças. Escolha o que plantar e melhore até o nível 3.', gold: 0.55, grain: 0.225, people: 0 },
  { id: 'mill', name: 'Moinho', glyph: 'M', cost: 32, wood: 30, detail: 'Mói o trigo em farinha. Trigo cru não alimenta ninguém. As pás giram; a vila, nem tanto.', gold: 0.4, grain: 0, people: 0 },
  { id: 'bakery', name: 'Padaria', glyph: 'P', cost: 35, wood: 30, detail: 'Assa pão, queijo ou quiche lorraine com o que tem no depósito. Você escolhe a fornada; o forno não discute. Melhora até o nível 3.', gold: 0.4, grain: 0, people: 0 },
  { id: 'emberLab', name: 'Laboratório de Ember', glyph: 'E', cost: 45, wood: 42, detail: 'Refina em Ember os Dead Remains que os heróis trazem dos covis. Quanto melhor a grade, mais Ember. Ninguém pergunta de onde vieram.', gold: 0, grain: 0, people: 0 },
  { id: 'butcher', name: 'Açougue', glyph: 'A', cost: 40, wood: 36, detail: 'Prepara carnes, peixes e hortaliças. Melhora até o nível 3.', gold: 0, grain: 0, people: 0 },
  { id: 'hut', name: 'Casebre Pequeno', glyph: 'C', cost: 14, wood: 16, detail: 'Moradia para 2 camponeses. Amplia para Casebre Grande, com 5. Eles não tinham pra onde ir mesmo.', gold: 0, grain: 0, people: 0, housing: 2 },
  { id: 'depot', name: 'Depósito de Provisões', glyph: 'D', cost: 16, wood: 20, detail: 'Guarda mais 30 unidades de comida, armas e itens. Amplia para 45, 70 e 100. Os ratos aprovam.', gold: 0, grain: 0, people: 0 },
  { id: 'lumber', name: 'Cabana do Lenhador', glyph: 'L', cost: 18, wood: 12, detail: 'Coloque de 1 a 3 camponeses para produzir madeira continuamente: 0,05, 0,10 ou 0,15 por segundo, mais os bônus de trabalho. A caminhada e a entrega são apenas visuais.', gold: 0, grain: 0, people: 0 },
  { id: 'quarry', name: 'Pedreira', glyph: 'P', cost: 22, wood: 20, detail: 'Cada trabalhador extrai pedra ou mármore por segundo enquanto houver ferramenta e reserva; levar cargas à City é visual.', gold: 0, grain: 0, people: 0 },
  { id: 'mine', name: 'Campo de Mineração', glyph: 'M', cost: 28, wood: 26, detail: 'Cada trabalhador extrai minério por segundo enquanto houver ferramenta e reserva; levar cargas à City é visual.', gold: 0, grain: 0, people: 0 },
  { id: 'blacksmith', name: 'Blacksmith', glyph: 'F', cost: 56, wood: 52, detail: 'Processa hematita, malaquita, galena e quartzo; nível 2 libera aço cementado.', gold: 0, grain: 0, people: 0 },
  { id: 'market', name: 'Mercado', glyph: 'M', cost: 24, wood: 20, detail: 'Estoque local de mercadorias e armas. Capacidade de 100, 150 ou 200 vagas.', gold: 0, grain: 0, people: 0 },
  { id: 'tavern', name: 'Taverna', glyph: 'T', cost: 34, wood: 28, detail: 'Uma cama para um herói. Também recebe visitantes e serve bebida, que rende imposto.', gold: 1.15, grain: 0, people: 0 },
  { id: 'hotel', name: 'Hotel de Estrada', glyph: 'H', cost: 40, wood: 34, detail: 'Mais 4 camas para heróis. Os lençóis são trocados uma vez por viúva.', gold: 0.85, grain: 0, people: 0 },
  { id: 'warrior', name: 'Guilda de Guerreiros', glyph: 'W', cost: 40, wood: 32, detail: 'Recruta Warriors. Seguram a linha de frente na força.', heroClass: 'Warrior', gold: 0.3, grain: 0, people: 1 },
  { id: 'archer', name: 'Salão de Arqueiros', glyph: 'A', cost: 36, wood: 30, detail: 'Recruta Archers. Decidem a luta de longe.', heroClass: 'Archer', gold: 0.3, grain: 0, people: 1 },
  { id: 'lancer', name: 'Pátio dos Lanceiros', glyph: 'L', cost: 38, wood: 32, detail: 'Recruta Lancers. A lança chega antes da espada.', heroClass: 'Lancer', gold: 0.3, grain: 0, people: 1 },
  { id: 'blackMage', name: 'Torre dos Magos', glyph: 'M', cost: 45, wood: 36, detail: 'Recruta Black Mages. Magia que explode em área. Eles também morrem fácil.', heroClass: 'Black Mage', gold: 0.2, grain: 0, people: 1 },
  { id: 'conjurer', name: 'Casa dos Conjuradores', glyph: 'C', cost: 43, wood: 36, detail: 'Recruta Conjurers. Chegam sozinhos e lutam acompanhados.', heroClass: 'Conjurer', gold: 0.2, grain: 0, people: 1 },
  { id: 'healer', name: 'Guilda de Curandeiros', glyph: 'H', cost: 36, wood: 30, detail: 'Recruta Healers. Mantêm os heróis vivos. Por um tempo.', heroClass: 'Healer', gold: 0.25, grain: 0, people: 1 },
  { id: 'moonwarden', name: 'Guilda MoonWarden', glyph: 'M', cost: 40, wood: 32, detail: 'Seu morador evolui de guerreiro a lobisomem e, por fim, a Grande Lobo.', heroClass: 'MoonWarden', gold: 0.3, grain: 0, people: 1 },
  { id: 'vanguard', name: 'Guilda dos Vanguards', glyph: 'V', cost: 40, wood: 32, detail: 'Seu Vanguard escolhe entre Swordsmaster e WarBringer no nível 2.', heroClass: 'Vanguard', gold: 0.3, grain: 0, people: 1 },
  { id: 'armory', name: 'Arsenal do Domínio', glyph: 'E', cost: 36, wood: 28, detail: 'Heróis e camponeses compram equipamento aqui com o próprio ouro. O ouro vem pro cofre.', gold: 0.15, grain: 0, people: 0 },
];
// Toda construção consome pedra adicional, calculada a partir da madeira necessária.
BUILDINGS.push(
  { id: 'taxOffice', name: 'Centro de Cobrança', glyph: 'T', cost: 35, wood: 36, detail: 'Coordena cobradores locais. Um centro por mapa; até três cobradores no nível 3.' },
  { id: 'woodworking', name: 'Marcenaria de armas', glyph: 'W', cost: 34, wood: 40, detail: 'Uma oficina por domínio, ampliada até o nível 3. Produz armas de madeira e componentes para o cerco.' },
  { id: 'siegeWorks', name: 'Oficina de cerco', glyph: 'S', cost: 55, wood: 60, detail: 'Uma oficina por domínio, ampliada até o nível 3. Produz todas as fortificações, munições e máquinas de cerco.' },
  ...Object.values(SIEGE_DEPLOYMENTS).map(recipe => ({
    id: recipe.id, name: recipe.name, glyph: 'S', cost: 0, wood: 0, detail: 'Instale uma unidade acabada do depósito.', finishedItem: true,
  })),
);
const buildingStoneCost = item => Math.ceil(item.wood * 0.75);
BUILDINGS.find(building => building.id === 'lumber').detail += ' Pode ser construida em City ou Wilds.';
BUILDINGS.find(building => building.id === 'quarry').detail += ' O prédio é o local de extração. City permite uma pedreira de baixa reserva; Wilds não tem limite.';
BUILDINGS.find(building => building.id === 'mine').detail += ' Apenas em Wilds, no deposito de metais marcado.';
const FARM_TYPES = [
  // grain: produção por segundo nos níveis 1, 2 e 3 da fazenda.
  { id: 'garlic', name: 'Alho', art: 'farm-garlic', icon: 'icon-market-garlic-photo-v01.png', grain: [0.075, 0.125, 0.2], gold: 0.9 },
  { id: 'onion', name: 'Cebolas', art: 'farm-onion', icon: 'apothecary-photoreal-v01/icon-onion.png', grain: [0.075, 0.125, 0.2], gold: 0.7 },
  { id: 'wheat', name: 'Trigo', art: 'farm-wheat-v02', icon: 'icon-market-wheat-photo-v01.png', grain: [0.1125, 0.1875, 0.3], gold: 0.55 },
  { id: 'bacon', name: 'Suínos', foodId: 'pork', art: 'farm-bacon', icon: 'farm-pigs-animal-v01.png', grain: [0.005, 0.0083, 0.0132], gold: 0.75 },
  { id: 'eggs', name: 'Galinheiro', foodId: 'eggs', secondary: 'chicken', art: 'farm-eggs', icon: 'farm-chickens-animal-v01.png', grain: [0.1, 0.166, 0.264], gold: 0.65 },
  { id: 'milk', name: 'Leite e carne de vaca', foodId: 'milk', secondary: 'beef', art: 'farm-milk', icon: 'farm-cow-animal-v01.png', grain: [0.1025, 0.1725, 0.275], gold: 0.6 },
  { id: 'potato', name: 'Batatas', art: 'farm-vegetables', icon: 'potato-v01.png', grain: [0.075, 0.125, 0.2], gold: 0.7, group: 'vegetables' },
  { id: 'carrot', name: 'Cenouras', art: 'farm-vegetables', icon: 'carrot-v01.png', grain: [0.075, 0.125, 0.2], gold: 0.7, group: 'vegetables' },
  { id: 'tomato', name: 'Tomates', art: 'farm-vegetables', icon: 'tomato-v01.png', grain: [0.075, 0.125, 0.2], gold: 0.7, group: 'vegetables' },
];
const FARM_OUTPUT_MULTIPLIER = 2;
const farmType = id => FARM_TYPES.find(type => type.id === id) || FARM_TYPES.find(type => type.id === 'wheat');
const FARM_ANIMAL_RATE = 0.1; // produção secundária de carne nas fazendas de ovos e leite
const farmFoodId = building => farmType(building.produce).foodId || farmType(building.produce).id;
const farmSecondaryRate = building => farmType(building.produce).secondary ? farmOutput(building) * FARM_ANIMAL_RATE : 0;
const FISHING_RATE = 0.035; // peixe por segundo por pescador
const FISHING_START = 100, FISHING_CAP = 200, FISHING_RECOVERY = 10;
const STARTER_GROVES = [
  { id: 'ashLog', name: 'Bosque de freixos', x: 24, y: 51 },
  { id: 'yewLog', name: 'Bosque de teixos', x: 70, y: 34 },
  { id: 'ebonyLog', name: 'Bosque de ébanos', x: 83, y: 112 },
];
// Ervas aparecem como plantas individuais no terreno, nunca como pilhas de itens.
const WILD_HERB_NODES = [
  { id: 'menderleaf-map01-a', herb: 'menderleaf', name: 'Menderleaf', mapSet: 1, x: 31, y: 41 },
  { id: 'bitterroot-map01-a', herb: 'bitterroot', name: 'Bitterroot', mapSet: 1, x: 57, y: 67 },
  { id: 'silver-sage-map01-a', herb: 'silver-sage', name: 'Silver Sage', mapSet: 1, x: 78, y: 93 },
  { id: 'menderleaf-map02-a', herb: 'menderleaf', name: 'Menderleaf', mapSet: 2, x: 28, y: 61 },
  { id: 'bitterroot-map02-a', herb: 'bitterroot', name: 'Bitterroot', mapSet: 2, x: 67, y: 105 },
  { id: 'frostmint-map02-a', herb: 'frostmint', name: 'Frostmint', mapSet: 2, x: 82, y: 143 },
];
const WILDLIFE_MAP_SET = 1; // bosques de lenha das Wilds: só existem no mapa 1
// Caça: javalis e alces aparecem nas Wilds do mapa da partida (mapa 1 na construção livre, mapa tropical no capítulo 1).
function huntMapSet() { return isSingleMap() ? 'tropicalone' : (state?.mapSet || 1); }
const FISHING_SPOTS = [
  // Pesca só dentro da água desenhada. Posições medidas pelos pixels azuis da arte: cada ponto fica no trecho
  // mais largo e mais escuro (mais fundo) do seu rio ou lago, onde ficam as trutas. Longe de pontes e da estrada.
  { site: 'wilds-stream-west-map01', type: 'fishing', name: 'Riacho das Wilds · trecho oeste', mapId: 'wilds', mapSet: 1, x: 22.7, y: 66.9, stock: 0 },
  { site: 'wilds-stream-east-map01', type: 'fishing', name: 'Riacho das Wilds · poço fundo', mapId: 'wilds', mapSet: 1, x: 55.6, y: 57.1, stock: 0 },
  { site: 'wilds-stream-north', type: 'fishing', name: 'Lago da cachoeira', mapId: 'wilds', mapSet: 2, x: 82, y: 133, stock: 0 },
  { site: 'wilds-stream-south', type: 'fishing', name: 'Riacho leste · poço largo', mapId: 'wilds', mapSet: 2, x: 29, y: 184, stock: 0 },
  { site: 'city-stream-bridge-map02', type: 'fishing', name: 'Riacho da cidade · ponte', mapId: 'city', mapSet: 2, x: 32, y: 166, stock: 0 },
  { site: 'tropicalone-pool-waterfall', type: 'fishing', name: 'Poço da cachoeira', mapId: 'city', mapSet: 'tropicalone', x: 32, y: 118, stock: 0 },
  { site: 'tropicalone-lower-rapids', type: 'fishing', name: 'Corredeiras do sul', mapId: 'city', mapSet: 'tropicalone', x: 82, y: 280, stock: 0 },
  { site: 'tundra-wilds-bridge-map06', type: 'fishing', name: 'Riacho da tundra · ponte', mapId: 'wilds', mapSet: 7, x: 52.5, y: 122.5, stock: 0 },
  { site: 'tundra-city-bridge-map06', type: 'fishing', name: 'Riacho da cidade · tundra', mapId: 'city', mapSet: 7, x: 64.5, y: 102.0, stock: 0 },
];
const fishingStock = spot => state.fishingStock?.[spot.site] || 0;
const WILDLIFE_SPAWN_MAX = 5; // até cinco animais novos por dia; pode sair zero
const WILDLIFE_STAY_CAP = 12; // limite de animais vivos nas Wilds
const WILDLIFE_NORTH_MIGRATION_EVERY = 75;
const WILDLIFE_STATS = { boar: { hp: 40, atk: 5, mag: 0, def: 2, dex: 3 }, elk: { hp: 55, atk: 6, mag: 0, def: 3, dex: 4 } };
const WILDLIFE_MEAT = { boar: 'boarMeat', elk: 'elkMeat' };
const WILDLIFE_NAMES = { boar: 'Javali', elk: 'Alce' };
const WILDLIFE_ART = { boar: 'wild-boar', elk: 'elk' };
const WILDLIFE_SPRITE_SHEETS = {
  boar: { idle: 'wild-boar-idle-v03.png', walk: 'wild-boar-walk-v02.png', action: 'wild-boar-action-v02.png' },
  elk: { idle: 'elk-walk-side-approved-v01.png', walk: 'elk-walk-side-approved-v01.png', action: 'elk-combat-approved-v01.png' },
};
const HUNTING_SKILL_BONUS = 0.5; // cada ponto dá 0,5% mais dano ao caçar
const HUNT_MEAT_DROP = { boar: [30, 30], elk: [30, 30] }; // cada presa deixa 30 unidades; a carga exige viagens repetidas
const HUNT_MEAT_SKILL_BONUS = 0.5; // a habilidade 100 concede até 50% mais carne por presa
const HUNT_HARVEST_SECONDS = 3;
// A colheita fica na fazenda (até FARM_STOCK_CAP) até um camponês carregar CARRY_LOAD por viagem para o depósito.
const CARRY_LOAD = 5;
const FARM_STOCK_CAP = 10;
// Indústrias (moinho, padaria e açougue) acumulam 30 produtos no nível 1, 50 no nível 2 e 70 no nível 3.
const INDUSTRY_STOCK_CAP = [30, 50, 70];
const industryCap = building => INDUSTRY_STOCK_CAP[Math.min(building?.level || 0, INDUSTRY_STOCK_CAP.length - 1)];
// Comida é leve: qualquer alimento (trigo, farinha, pão, carne, peixe) vai 10 por viagem; a habilidade de carga sobe isso
// até 30 no nível máximo (100), e o equipamento de carga soma, sem passar de 30. Pedra, minério e metal seguem carryLoad.
const FOOD_LOAD = 10;
const FOOD_LOAD_MAX = 30;
const foodLoad = actor => Math.min(FOOD_LOAD_MAX, FOOD_LOAD + Math.floor(skillOf(actor, 'hauling') / 100 * (FOOD_LOAD_MAX - FOOD_LOAD)) + gearBonus(actor, 'carry')) * (actor.handcart ? 2 : 1);
const MANOR_DOOR = {
  get x() { return isSingleMap() ? 47 : 42; },
  get y() { return isSingleMap() ? 44 : 39; }
};
// Fazendas e moinhos sobem até o nível 3. O moinho melhorado mói mais rápido, sem exagero.
const PRODUCER_LEVELS = [{ gold: 0, wood: 0, stone: 0 }, { gold: 45, wood: 36, stone: 27 }, { gold: 80, wood: 60, stone: 45 }];
const MILL_RATE = [0.225, 0.3, 0.4]; // trigo moído em farinha por segundo, por nível
// Receitas são medidas em lotes: cada lote consome a quantidade declarada e rende yield unidades.
// A unidade de produção da receita também é a unidade que o trabalhador transporta e o povo consome.
const recipeNeeds = recipe => Array.isArray(recipe.needs)
  ? Object.fromEntries(recipe.needs.map(id => [id, 1]))
  : recipe.needs;
const recipeInputsText = recipe => Object.entries(recipeNeeds(recipe)).map(([id, qty]) => `${qty} ${foodName(id)}`).join(' + ');
const recipeOutput = recipe => recipe.yield || 1;
const recipeDetails = recipe => `${recipeInputsText(recipe)} → ${recipeOutput(recipe)} por lote · alimenta ${foodFeeds(recipe.id)}× · nível ${recipe.level || 1}`;
const recipeIsUnlocked = (building, recipe) => (!recipe.level || producerLevel(building) >= recipe.level - 1) && chapterAllows(building?.type, recipe.id);
const BAKERY_RECIPES = [
  { id: 'bread', name: 'Pão', needs: ['flour'], art: 'bread' },
  { id: 'cheese', name: 'Queijo', needs: ['flour', 'milk'], art: 'cheese' },
  { id: 'quiche', name: 'Quiche Lorraine', needs: ['flour', 'milk', 'bacon'], art: 'quiche', level: 2 },
  { id: 'garlicFlatbread', name: 'Pão achatado de alho', needs: { flour: 2, garlic: 1 }, yield: 2, feeds: 1, mood: 2, level: 1, art: 'bread' },
  { id: 'potatoLoaf', name: 'Pão de batata', needs: { flour: 2, potato: 1, milk: 1 }, yield: 2, feeds: 1, mood: 2, level: 2, art: 'bread' },
  { id: 'vegetablePie', name: 'Torta de hortaliças', needs: { flour: 1, eggs: 1, potato: 1, carrot: 1 }, yield: 1, feeds: 3, mood: 3, level: 2, art: 'quiche' },
  { id: 'tomatoTart', name: 'Torta de tomate e queijo', needs: { flour: 1, eggs: 1, tomato: 1, cheese: 1 }, yield: 1, feeds: 3, mood: 3, level: 2, art: 'quiche' },
  { id: 'onionFlatbread', name: 'Pão de cebola', needs: { flour: 2, onion: 1 }, yield: 2, level: 1, art: 'bread' },
  { id: 'onionTart', name: 'Torta de cebola e queijo', needs: { flour: 1, onion: 2, eggs: 1, cheese: 1 }, yield: 1, level: 2, art: 'quiche' },
  { id: 'onionBaconPie', name: 'Torta de cebola e bacon', needs: { flour: 1, onion: 2, bacon: 1, milk: 1 }, yield: 1, level: 3, art: 'quiche' },
  { id: 'fishPie', name: 'Torta de truta', needs: { flour: 1, eggs: 1, fish: 1, milk: 1 }, yield: 1, feeds: 4, mood: 4, level: 3, art: 'quiche' },
  { id: 'elkPie', name: 'Torta Rústica de Alce', needs: { flour: 1, elkMeat: 1, eggs: 1, onion: 1 }, yield: 1, feeds: 5, mood: 4, level: 3, art: 'quiche', icon: 'elk-pie-icon-v01.png' },
];
const BAKE_RATE = [0.15, 0.2, 0.27]; // fornadas por segundo, por nível
const BUTCHER_RATE = [0.12, 0.16, 0.22]; // lotes processados por segundo nos níveis 1, 2 e 3
const BUTCHER_MAX_LEVEL = 3;
const BUTCHER_RECIPES = [
  { id: 'bacon', name: 'Bacon', needs: ['pork'], feeds: 1, art: 'farm-bacon', icon: 'icon-market-bacon-photo-v01.png' },
  { id: 'sausage', name: 'Linguiça', needs: ['pork'], feeds: 1, art: 'sausage' },
  { id: 'nuggets', name: 'Chicken Nuggets', needs: ['chicken'], feeds: 1, art: 'chicken-nuggets' },
  { id: 'wings', name: 'Buffalo Wings', needs: ['chicken'], feeds: 1, art: 'buffalo-wings' },
  { id: 'hamburger', name: 'Hambúrguer', needs: ['beef'], feeds: 1, art: 'hamburger' },
  { id: 'steak', name: 'Filé', needs: ['beef'], feeds: 1, art: 'steak' },
  { id: 'parmesanSteak', name: 'Filé à Parmegiana', needs: ['beef', 'cheese'], feeds: 3, art: 'parmesan-steak' },
  { id: 'roastBoar', name: 'Javali Assado', needs: ['boarMeat'], feeds: 2, art: 'roast-boar', icon: 'roast-boar-v01.png' },
  { id: 'garlicBoar', name: 'Javali ao Alho', needs: ['boarMeat', 'garlic'], feeds: 4, art: 'garlic-boar', icon: 'garlic-boar-v01.png' },
  { id: 'roastElk', name: 'Alce Assado', needs: ['elkMeat'], feeds: 2, art: 'roast-elk', icon: 'roast-elk-v01.png' },
  { id: 'elkStew', name: 'Ensopado de Alce', needs: ['elkMeat', 'milk', 'potato'], feeds: 4, art: 'elk-stew', icon: 'elk-stew-v01.png' },
  { id: 'elkGarlic', name: 'Alce ao Alho', needs: { elkMeat: 1, garlic: 1 }, yield: 1, feeds: 4, mood: 3, level: 2, art: 'garlic-boar', icon: 'elk-garlic-roast-icon-v01.png' },
  { id: 'porkStew', name: 'Ensopado de porco', needs: { pork: 1, potato: 2, carrot: 1 }, yield: 1, feeds: 4, mood: 3, level: 1, art: 'elk-stew' },
  { id: 'chickenStew', name: 'Ensopado de frango', needs: { chicken: 1, potato: 1, carrot: 1, milk: 1 }, yield: 1, feeds: 4, mood: 3, level: 1, art: 'elk-stew' },
  { id: 'beefStew', name: 'Ensopado de carne', needs: { beef: 1, potato: 2, tomato: 1, garlic: 1 }, yield: 1, feeds: 5, mood: 4, level: 2, art: 'elk-stew' },
  { id: 'stuffedTomatoes', name: 'Tomates recheados', needs: { beef: 1, tomato: 2, garlic: 1 }, yield: 2, feeds: 2, mood: 3, level: 2, art: 'garlic-boar' },
  { id: 'fishStew', name: 'Ensopado de truta', needs: { fish: 1, potato: 1, carrot: 1, milk: 1 }, yield: 1, feeds: 4, mood: 3, level: 2, art: 'elk-stew' },
  { id: 'hunterPlatter', name: 'Prato do caçador', needs: { boarMeat: 1, elkMeat: 1, potato: 1, garlic: 1 }, yield: 2, feeds: 3, mood: 4, level: 3, art: 'roast-boar' },
  { id: 'farmersFeast', name: 'Banquete da colheita', needs: { pork: 1, eggs: 1, potato: 1, carrot: 1, tomato: 1 }, yield: 2, feeds: 4, mood: 5, level: 3, art: 'roast-boar' },
];
const BUTCHER_ART = Object.fromEntries(BUTCHER_RECIPES.map(recipe => [recipe.id, recipe.art]));
const butcherRecipe = id => BUTCHER_RECIPES.find(recipe => recipe.id === id) || BUTCHER_RECIPES[0];
const butcherActiveRecipe = butcher => {
  const recipe = butcherRecipe(butcher?.produce);
  return recipeIsUnlocked(butcher, recipe) ? recipe : BUTCHER_RECIPES.find(item => recipeIsUnlocked(butcher, item)) || butcherRecipe('bacon');
};
const butcherSecondRecipe = butcher => {
  if (!butcher?.produce2 || lumberCrew(butcher).length < 2) return null;
  const recipe = BUTCHER_RECIPES.find(item => item.id === butcher.produce2);
  return recipe && recipeIsUnlocked(butcher, recipe) && chapterAllows('butcher', recipe.id) ? recipe : null;
};
const butcherRate = building => BUTCHER_RATE[Math.min(BUTCHER_RATE.length - 1, producerLevel(building))];
const bakeryRecipe = id => BAKERY_RECIPES.find(recipe => recipe.id === id) || BAKERY_RECIPES[0];
// Construções com nível de produção (melhoria até o nível 3) e até 2 camponeses escalados.
const PRODUCER_TYPES = ['farm', 'mill', 'bakery', 'emberLab', 'butcher', 'blacksmith'];
const PRODUCER_MAX_CREW = 2;
const PRODUCER_PROFESSIONS = { farm: 'farmer', mill: 'miller', bakery: 'baker', butcher: 'butcher', blacksmith: 'blacksmith', emberLab: 'alchemist' };
// Laboratório de Ember: Dead Remains refinados por segundo, por nível. Cada grade rende um tanto de Ember.
const LAB_RATE = [0.025, 0.035, 0.05];
const labRate = building => LAB_RATE[producerLevel(building)];
const BLACKSMITH_RATE = [0.025, 0.05]; // lotes refinados por segundo, níveis 1 e 2
const WORKSHOP_NAMES = {
  menderleaf: 'Menderleaf',
  ashLog: 'Tora de freixo', yewLog: 'Tora de teixo', ebonyLog: 'Tora de ébano',
  ashBlank: 'Peça de freixo', yewStave: 'Peça de teixo', ebonyBlank: 'Peça de ébano',
  rawHide: 'Couro cru', sinew: 'Tendão', cattleHorn: 'Chifre bovino', recoveredSkull: 'Caveira recuperada',
  recoveredBone: 'Fragmento de osso', leatherStrip: 'Tira de couro', bowstring: 'Corda de arco',
  hornPlate: 'Placa de chifre', hideGlue: 'Cola de couro', parchment: 'Folha de pergaminho', ink: 'Tinta', ember: 'Ember',
};
Object.assign(WORKSHOP_NAMES, { stone: 'Pedra de Construção' },
  Object.fromEntries(MILITARY_SUPPLIES.map(([id, name]) => [id, name])),
  Object.fromEntries(MILITARY_PRODUCTS.map(({ id, name }) => [id, name])));
const COMPONENT_RECIPES = [
  ['ashBlank', { ashLog: 1 }, 2, 15],
  ['yewStave', { yewLog: 1 }, 1, 25],
  ['ebonyBlank', { ebonyLog: 1 }, 1, 30],
  ['leatherStrip', { rawHide: 1 }, 4, 30],
  ['bowstring', { sinew: 1 }, 1, 15],
  ['hornPlate', { cattleHorn: 1 }, 2, 20],
  ['hideGlue', { rawHide: 1, charcoal: .10 }, 2, 25],
  ['parchment', { rawHide: 1 }, 3, 35],
  ['ink', { charcoal: .10 }, 2, 15],
].map(([id, needs, qty, work]) => ({ id, name: WORKSHOP_NAMES[id], needs, makes: { [id]: qty }, fuel: 0, work, minLevel: 1, component: true }));
const BLACKSMITH_RECIPES = [
  { id: 'iron', name: 'Reduzir hematita e consolidar ferro', needs: { ironOre: 20 }, makes: { iron: 4.4625 }, fuel: 6, work: 120, minLevel: 1, assay: 350000, recovery: .75 * .85, residue: 'slag' },
  { id: 'copper', name: 'Reduzir malaquita e fundir cobre', needs: { copperOre: 20 }, makes: { copper: .476 }, fuel: 3.5, work: 80, minLevel: 1, assay: 35000, recovery: .8 * .85, residue: 'wasteRock' },
  { id: 'arsenicalCopper', name: 'Processar cobre arsenical regional', needs: { arsenicalCopperOre: 20 }, makes: { arsenicalCopper: .476 }, fuel: 4, work: 90, minLevel: 1, assay: 35000, recovery: .8 * .85, residue: 'wasteRock' },
  { id: 'nativeCopper', name: 'Separar e preparar cobre nativo', needs: { nativeCopper: 1 }, makes: { copper: .9 }, fuel: 0, work: 35, minLevel: 1 },
  { id: 'tin', name: 'Reduzir cassiterita e fundir estanho', needs: { tinOre: 20 }, makes: { tin: .476 }, fuel: 4, work: 90, minLevel: 1, assay: 150000, recovery: .8 * .85, residue: 'wasteRock' },
  { id: 'bronze', name: 'Fundir lote de bronze', needs: { copper: 4, tin: 1 }, makes: { bronze: 5 }, fuel: 2, work: 70, minLevel: 1 },
  { id: 'silver', name: 'Fundir galena e cupelar prata', needs: { silverOre: 40 }, makes: { silver: .0144 }, fuel: 5, work: 110, minLevel: 1, assay: 500, recovery: .8 * .9, residue: 'leadOxide' },
  { id: 'gold', name: 'Lavar quartzo e fundir ouro', needs: { goldOre: 100 }, makes: { gold: .0008232 }, fuel: .25, work: 80, water: true, minLevel: 1, assay: 12, recovery: .7 * .98, residue: 'wasteRock' },
  { id: 'castIron', name: 'Fundir ferro de alto carbono', needs: { ironOre: 40 }, makes: { castIron: .35 }, fuel: 8, work: 180, minLevel: 2, assay: 350000, recovery: .55, residue: 'slag' },
  { id: 'steel', name: 'Cementar lâminas de ferro', needs: { iron: 1 }, makes: { steel: .9 }, fuel: .5, work: 45, minLevel: 2, residue: 'slag' },
  { id: 'crucibleSteel', name: 'Fundir aço de cadinho', needs: { iron: 4 }, makes: { crucibleSteel: 3 }, fuel: 1, work: 120, minLevel: 2, residue: 'slag' },
  { id: 'meteoriteIron', name: 'Preparar fragmentos de ferro meteórico', needs: { meteoriteFragments: 1 }, makes: { meteoriteIron: .8 }, fuel: 0, work: 45, minLevel: 2 },
  { id: 'charcoal', name: 'Queimar carvão vegetal', needs: { timber: 10 }, makes: { charcoal: 2 }, fuel: 0, work: 60, minLevel: 1 },
  ...COMPONENT_RECIPES,
  ...MILITARY_SUPPLIES.map(([id, name, needs, qty, work, minLevel]) => ({
    id, name, needs, makes: { [id]: qty }, work, minLevel, fuel: 0, component: true,
  })),
];
const METAL_STOCK = ['ironOre', 'copperOre', 'arsenicalCopperOre', 'tinOre', 'nativeCopper', 'meteoriteFragments', 'silverOre', 'goldOre', 'iron', 'steel', 'crucibleSteel', 'castIron', 'copper', 'arsenicalCopper', 'tin', 'bronze', 'meteoriteIron', 'silver', 'gold'];
const MATERIAL_ICON_IDS = [...METAL_STOCK, 'marble'];
function materialIconHTML(id, className = '') {
  const src = MATERIAL_ICON_IDS.includes(id) ? `public/art/material-icons-individual-v01/${id}-photo-v01.png` : 'public/art/icon-metal-photo-v01.png';
  return `<img class="${className}" src="${src}" alt="" aria-hidden="true" decoding="async">`;
}
const ORE_STOCK = new Set(['ironOre', 'copperOre', 'arsenicalCopperOre', 'tinOre', 'nativeCopper', 'meteoriteFragments', 'silverOre', 'goldOre']);
const METAL_NAMES = { ironOre: 'Rocha hematítica (kg)', copperOre: 'Rocha malaquítica (kg)', arsenicalCopperOre: 'Minério regional de cobre arsenical (kg)', tinOre: 'Cassiterita (kg)', nativeCopper: 'Fragmentos de cobre nativo (kg)', meteoriteFragments: 'Fragmentos de meteorito (kg)', silverOre: 'Galena argentífera (kg)', goldOre: 'Quartzo aurífero (kg)', iron: 'Ferro trabalhado (kg)', steel: 'Aço para corte (kg)', crucibleSteel: 'Aço de cadinho (kg)', castIron: 'Ferro fundido (kg)', copper: 'Cobre (kg)', arsenicalCopper: 'Cobre arsenical (kg)', tin: 'Estanho (kg)', bronze: 'Bronze (kg)', meteoriteIron: 'Ferro meteórico (kg)', silver: 'Prata (kg)', gold: 'Ouro (kg)', charcoal: 'Carvão vegetal (kg)', timber: 'Madeira' };
const metalStockTotal = () => METAL_STOCK.reduce((sum, id) => sum + (state.metals?.[id] || 0), 0);
const metalStorageUnits = () => metalStockTotal() / 100;
const blacksmithRate = building => BLACKSMITH_RATE[producerLevel(building)];
const blacksmithRecipe = building => BLACKSMITH_RECIPES.find(recipe => recipe.id === building?.produce && recipe.minLevel <= (producerLevel(building) + 1)) || BLACKSMITH_RECIPES[0];
// Arte por nível: quando houver desenho do upgrade, liste aqui. Ex.: 'farm-garlic': [null, 'farm-garlic-l2', 'farm-garlic-l3']
const LEVEL_ART = {
  'farm-onion': [null, 'farm-onion-l2', 'farm-onion-l3'],
  'farm-garlic': [null, 'farm-garlic-l2', 'farm-garlic-l3'],
  'farm-wheat-v02': [null, 'farm-wheat-v02-l2', 'farm-wheat-v02-l3'],
  'farm-bacon': [null, 'farm-bacon-l2', 'farm-bacon-l3'],
  'farm-eggs': [null, 'farm-eggs-l2', 'farm-eggs-l3'],
  'farm-milk': [null, 'farm-milk-l2', 'farm-milk-l3'],
  'farm-vegetables': [null, 'farm-vegetables-l2', 'farm-vegetables-l3'],
  'mill-body': [null, 'mill-body-l2', 'mill-body-l3'],
  bakery: [null, 'bakery-l2', 'bakery-l3'],
  'ember-lab': [null, 'ember-lab-l2', 'ember-lab-l3'],
  butcher: [null, 'butcher-l2'], blacksmith: [null, 'blacksmith-l2'],
};
const producerLevel = building => Math.min(building?.type === 'blacksmith' ? BLACKSMITH_RATE.length - 1 : PRODUCER_LEVELS.length - 1, building?.level || 0);
const farmOutput = building => farmType(building.produce).grain[producerLevel(building)] * FARM_OUTPUT_MULTIPLIER;
const millRate = building => MILL_RATE[producerLevel(building)];
const bakeRate = building => BAKE_RATE[producerLevel(building)];
const levelArt = (art, building) => LEVEL_ART[art]?.[producerLevel(building)] || art;
const bakeryActiveRecipe = bakery => {
  const recipe = bakeryRecipe(bakery?.produce);
  return recipeIsUnlocked(bakery, recipe) ? recipe : BAKERY_RECIPES.find(item => recipeIsUnlocked(bakery, item)) || bakeryRecipe('bread');
};
const bakerySecondRecipe = bakery => {
  if (!bakery?.produce2 || lumberCrew(bakery).length < 2) return null;
  const recipe = BAKERY_RECIPES.find(item => item.id === bakery.produce2);
  return recipe && recipeIsUnlocked(bakery, recipe) && chapterAllows('bakery', recipe.id) ? recipe : null;
};
const rateNumber = value => value.toFixed(2).replace('.', ',');

const PRESTIGE = {
  Warrior: ['Paladin', 'Heavy Knight'], Archer: ['Ranger', 'Assassin'], Lancer: ['Sentinel', 'Templar'],
  'Black Mage': ['Elementalist', 'Warlock'], Conjurer: ['Sorcerer', 'Necromancer'], Healer: ['Bishop', 'Cleric'],
};
const GUILD_FOR = { Warrior: 'warrior', Archer: 'archer', Lancer: 'lancer', 'Black Mage': 'blackMage', Conjurer: 'conjurer', Healer: 'healer' };
const CLASS_ART = { Warrior: 'warrior', Archer: 'archer', Lancer: 'lancer', 'Black Mage': 'black-mage', Conjurer: 'conjurer', Healer: 'healer', Peasant: 'peasant' };
const PORTRAIT_ART = { Warrior: 'warrior', Archer: 'archer', Lancer: 'lancer', 'Black Mage': 'black-mage', Conjurer: 'conjurer', Healer: 'healer' };
const HERO_CLASS_PORTRAITS_V02 = {
  warrior: { m: 'warrior-m.jpg', f: 'warrior-f.jpg' },
  archer: { m: 'archer-m.jpg', f: 'archer-f.jpg' },
  lancer: { m: 'lancer-m.jpg', f: 'lancer-f.jpg' },
  'black-mage': { m: 'black-mage-m.jpg', f: 'black-mage-f.jpg' },
  conjurer: { m: 'conjurer-m.jpg', f: 'conjurer-f.jpg' },
  healer: { m: 'healer-m.jpg', f: 'healer-f.jpg' },
  paladin: { m: 'paladin-m.jpg', f: 'paladin-f.jpg' },
  'heavy-knight': { m: 'heavy-knight-m.jpg', f: 'heavy-knight-f.jpg' },
  ranger: { m: 'ranger-m.jpg', f: 'ranger-f.jpg' },
  assassin: { m: 'assassin-m.jpg', f: 'assassin-f.jpg' },
  sentinel: { m: 'sentinel-m.jpg', f: 'sentinel-f.jpg' },
  templar: { m: 'templar-m.jpg', f: 'templar-f.jpg' },
  elementalist: { m: 'elementalist-m.jpg', f: 'elementalist-f.jpg' },
  warlock: { m: 'warlock-m.jpg', f: 'warlock-f.jpg' },
  sorcerer: { m: 'sorcerer-m.jpg', f: 'sorcerer-f.jpg' },
  necromancer: { m: 'necromancer-m.jpg', f: 'necromancer-f.jpg' },
  bishop: { m: 'bishop-m.jpg', f: 'bishop-f.jpg' },
  cleric: { m: 'cleric-m.jpg', f: 'cleric-f.jpg' },
};
const HERO_CLASS_PORTRAITS_V03 = {
  warrior: { m: ['warrior-m-01.jpg'], f: ['warrior-f-01.jpg'] },
  archer: { m: ['archer-m-01.jpg'], f: ['archer-f-01.jpg'] },
  lancer: { m: ['lancer-m-01.jpg'], f: ['lancer-f-01.jpg'] },
  'black-mage': { m: ['black-mage-m-01.jpg'], f: ['black-mage-f-01.jpg'] },
  conjurer: { m: ['conjurer-m-01.jpg'], f: ['conjurer-f-01.jpg'] },
  healer: { m: ['healer-m-01.jpg'], f: ['healer-f-01.jpg'] },
  paladin: { m: ['paladin-m-01.jpg'], f: [] },
  'heavy-knight': { m: [], f: ['heavy-knight-f-01.jpg'] },
  ranger: { m: ['ranger-m-01.jpg'], f: ['ranger-f-01.jpg'] },
  assassin: { m: ['assassin-m-01.jpg'], f: ['assassin-f-01.jpg'] },
  templar: { m: ['templar-m-01.jpg'], f: [] },
  elementalist: { m: ['elementalist-m-01.jpg'], f: ['elementalist-f-01.jpg'] },
};
const PRESTIGE_ART = { Paladin: 'paladin', 'Heavy Knight': 'heavy-knight', Ranger: 'ranger', Assassin: 'assassin', Sentinel: 'sentinel', Templar: 'templar', Elementalist: 'elementalist', Warlock: 'warlock', Sorcerer: 'sorcerer', Necromancer: 'necromancer', Bishop: 'bishop', Cleric: 'cleric' };
const GUILD_HERO_ART = {
  MoonWarden: 'moonwarden-human',
  'Guerreiro de machado e escudo': 'moonwarden-human',
  'Lobisomem de machado e escudo': 'moonwarden-werewolf',
  'Grande Lobo': 'moonwarden-great-wolf',
  Vanguard: 'vanguard',
  Swordsmaster: 'swordsmaster',
  WarBringer: 'warbringer',
};
const guildHeroArt = actor => {
  const art = GUILD_HERO_ART[actor.guildForm || actor.className];
  return art?.startsWith('moonwarden-') && actorGender(actor) === 'f'
    ? `${art}-female` : art;
};
const MOONWARDEN_SPRITE_FILES = {
  'moonwarden-human': { idle: 'idle-v06', walk: 'walk-v06', action: 'action-v06', portrait: 'moonwarden-human-portrait-v06.png' },
  'moonwarden-werewolf': { idle: 'idle-v06', walk: 'walk-v06', action: 'action-v06', portrait: 'moonwarden-werewolf-portrait-v06.png' },
  'moonwarden-great-wolf': { idle: 'idle-v06', walk: 'walk-v07', action: 'action-v06', portrait: 'moonwarden-great-wolf-portrait-v06.png' },
  'moonwarden-human-female': { idle: 'idle-v04', walk: 'walk-v04', action: 'action-v04', portrait: 'moonwarden-human-female-portrait-v04.png' },
  'moonwarden-werewolf-female': { idle: 'idle-v04', walk: 'walk-v04', action: 'action-v04', portrait: 'moonwarden-werewolf-female-portrait-v04.png' },
  'moonwarden-great-wolf-female': { idle: 'idle-v04', walk: 'walk-v04', action: 'action-v04', portrait: 'moonwarden-great-wolf-female-portrait-v04.png' },
};
const MOONWARDEN_OIL_PORTRAITS = {
  'moonwarden-human': ['moonwarden-m-01.jpg', 'moonwarden-m-02.jpg', 'moonwarden-m-03.jpg', 'moonwarden-m-04.jpg'],
  'moonwarden-human-female': ['moonwarden-f-01.jpg', 'moonwarden-f-02.jpg', 'moonwarden-f-03b.jpg', 'moonwarden-f-04.jpg'],
};
const TAX_COLLECTOR_OIL_PORTRAITS = ['tax-collector-m-01.jpg', 'tax-collector-m-02.jpg', 'tax-collector-m-03.jpg', 'tax-collector-m-04.jpg'];
const actorArt = actor => guildHeroArt(actor) || PRESTIGE_ART[actor.prestige] || actor.spriteId || (actor.kind === 'skeleton' ? 'skeleton-v02' : actor.kind === 'zombie' ? 'zombie-v01' : actor.kind === 'wolf' ? 'mordavian-wolf-v01' : actor.kind === 'goblin' ? 'mordavian-goblin-v01' : actor.kind === 'troll' ? 'mordavian-troll-v01' : null) || CLASS_ART[actor.className];
// Retratos de NPC v02 (pasta Heritage NPCs). Cada retrato base continua no sorteio ao lado dos novos.
// A escolha é fixa por personagem (hash do id) e respeita o gênero do nome; nada é gravado no estado.
const NPC_PORTRAITS_V02 = {
  archer: { m: ['archer-02', 'archer-04', 'archer-06', 'archer-08'], f: ['archer-01', 'archer-03', 'archer-05', 'archer-07'] },
  assassin: { m: ['assassin-02', 'assassin-04'], f: ['assassin-01', 'assassin-03'] },
  lancer: { m: ['lancer-01', 'lancer-03', 'lancer-05', 'lancer-06', 'lancer-07'], f: ['lancer-02', 'lancer-04', 'lancer-08'] },
  mage: { m: ['mage-01', 'mage-02', 'mage-04', 'mage-06', 'mage-08'], f: ['mage-03', 'mage-05', 'mage-07', 'mage-09'] },
  peasant: { m: ['peasant-03', 'peasant-05'], f: ['peasant-01', 'peasant-02', 'peasant-04'] },
  ranger: { m: ['ranger-01'], f: [] },
  vanguard: { m: ['vanguard-01', 'vanguard-03', 'vanguard-05'], f: ['vanguard-02', 'vanguard-04'] },
  warrior: { m: ['warrior-02', 'warrior-03'], f: ['warrior-01'] },
};
const NPC_PORTRAIT_POOL_FOR = {
  archer: ['archer', 'f'], assassin: ['assassin', 'm'], lancer: ['lancer', 'm'], 'black-mage': ['mage', 'm'], conjurer: ['mage', 'f'],
  'male-peasant': ['peasant', 'm'], 'female-peasant': ['peasant', 'f'], ranger: ['ranger', 'f'], vanguard: ['vanguard', 'm'], warrior: ['warrior', 'm'],
};
const actorGender = actor => {
  if (actor.className === 'Peasant') return isFemalePeasant(actor) ? 'f' : 'm';
  const index = FIRST_NAMES.indexOf(String(actor.name || '').split(' ')[0]);
  return index < 0 ? null : index % 2 === 1 ? 'f' : 'm';
};
const portraitHash = value => [...String(value)].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 7);
function npcPortraitSrc(actor, portraitId) {
  const entry = NPC_PORTRAIT_POOL_FOR[portraitId];
  if (!entry) return `public/art/portraits/${portraitId}-portrait-v01.webp`;
  const [poolId, baseGender] = entry;
  const pool = NPC_PORTRAITS_V02[poolId];
  const gender = (actor.className === 'Peasant' ? baseGender : actorGender(actor)) || baseGender;
  const options = [...(pool[gender] || []).map(id => `public/art/npc-portraits-v02/${id}.webp`)];
  if (baseGender === gender || !options.length) options.push(`public/art/portraits/${portraitId}-portrait-v01.webp`);
  return options[portraitHash(actor.id) % options.length];
}
const actorPortraitAsset = actor => {
  const portraitId = (actor.profession === 'collector' ? 'tax-collector' : null) || guildHeroArt(actor) || PRESTIGE_ART[actor.prestige] || actor.portraitId || PORTRAIT_ART[actor.className] || (actor.className === 'Peasant' ? (isFemalePeasant(actor) ? 'female-peasant' : 'male-peasant') : null);
  if (actor.profession === 'collector') {
    const portrait = TAX_COLLECTOR_OIL_PORTRAITS[portraitHash(actor.id) % TAX_COLLECTOR_OIL_PORTRAITS.length];
    return { src: `public/art/portraits/tax-collector-oil-v01/${portrait}` };
  }
  const moonwardenOilPortraits = MOONWARDEN_OIL_PORTRAITS[portraitId];
  if (moonwardenOilPortraits) {
    const portrait = moonwardenOilPortraits[portraitHash(actor.id) % moonwardenOilPortraits.length];
    return { src: `public/art/portraits/moonwarden-oil-v01/${portrait}` };
  }
  const moonwardenPortrait = MOONWARDEN_SPRITE_FILES[portraitId]?.portrait;
  if (moonwardenPortrait) return { src: `public/art/portraits/${moonwardenPortrait}` };
  const heroPortraitPair = HERO_CLASS_PORTRAITS_V02[portraitId];
  if (heroPortraitPair) {
    const gender = actorGender(actor) || 'm';
    const portraits = [heroPortraitPair[gender] && `hero-portraits-v02/${heroPortraitPair[gender]}`]
      .concat((HERO_CLASS_PORTRAITS_V03[portraitId]?.[gender] || []).map(file => `hero-portraits-v03/${file}`))
      .filter(Boolean);
    const portrait = portraits[portraitHash(actor.id) % portraits.length];
    return { src: `public/art/${portrait}` };
  }
  if (portraitId) return { src: npcPortraitSrc(actor, portraitId) };
  if (actor.className === 'Wildlife') {
    if (actor.kind === 'elk') return { src: 'public/art/elk-idle-v03.png', sprite: true, backgroundSize: '400% 200%', backgroundPosition: '0 0' };
    if (actor.kind === 'boar') return { src: 'public/art/wild-boar-idle-v03.png', sprite: true, backgroundSize: '400% 200%', backgroundPosition: '0 0' };
  }
  if (actor.className === 'Bandit') {
    const sprite = actor.spriteId === 'bandit-crossbow' ? 'bandit-crossbow' : 'bandit-sword';
    return { src: `public/art/${sprite}-walk-v01.png`, sprite: true, backgroundSize: '400% 200%', backgroundPosition: '0 0' };
  }
  if (actor.className === 'Monster') {
    const sprites = {
      skeleton: { file: 'skeleton-v02-walk-v01.png', backgroundSize: '400% 200%' },
      wolf: { file: 'mordavian-wolf-v01-walk-v01.png', backgroundSize: '400% 200%', backgroundPosition: '0 37.1%' },
      goblin: { file: 'mordavian-goblin-v01-walk-v01.png', backgroundSize: '400% 200%' },
      troll: { file: 'mordavian-troll-v01-walk-v01.png', backgroundSize: '400% 100%' },
      zombie: { file: 'zombie-v01-walk-v01.png', backgroundSize: '400% 200%' },
      'corrosive-slime': { file: 'mordavian-corrosive-slime-v01-walk-v01.png', backgroundSize: '400% 200%' },
      'giant-spider': { file: 'mordavian-giant-spider-v01-walk-v01.png', backgroundSize: '400% 200%' },
    };
    if (actor.kind === 'nekomata') return { src: 'public/art/nekomata-media36-v01/base-media36-v01/base-1.png', contain: true };
    const sprite = sprites[actor.kind];
    if (sprite) return { src: `public/art/${sprite.file}`, sprite: true, backgroundSize: sprite.backgroundSize, backgroundPosition: sprite.backgroundPosition || '0 0' };
  }
  return null;
};
function actorPortraitHTML(actor, className, locate = false) {
  const asset = actorPortraitAsset(actor);
  const actorName = String(actor.name || 'Unidade');
  const safeName = actorName.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const locateAttrs = locate ? ` data-actor-locate="${String(actor.id).replace(/[&<>"']/g, '')}" tabindex="0" title="Ir até ${safeName}"` : '';
  const roleAttrs = locate ? `role="button" aria-label="Ir até ${safeName} no mapa"` : `role="img" aria-label="Retrato de ${safeName}"`;
  if (!asset) return `<span class="${className} portrait-placeholder" ${roleAttrs}${locateAttrs}>${safeName.slice(0, 1)}</span>`;
  const classes = `${className}${asset.contain ? ' animal-portrait' : ''}${asset.sprite ? ' actor-portrait-sprite' : ''}`;
  if (asset.sprite) return `<span class="${classes}" ${roleAttrs}${locateAttrs} style="--portrait-sheet:url('${asset.src}');--portrait-bg-size:${asset.backgroundSize};--portrait-bg-position:${asset.backgroundPosition}"></span>`;
  return `<img class="${classes}" ${roleAttrs}${locateAttrs} src="${asset.src}" alt="Retrato de ${safeName}">`;
}
const actorSheet = actor => {
  if (actor.action === 'web') return 'web';
  if (actor.action === 'build') return 'build';
  if (actor.action === 'idle') return 'idle';
  if (actor.className === 'Peasant' && actor.profession === 'fisher' && actor.action === 'work') return 'fishing';
  if (actor.className === 'Peasant' && actor.action === 'work') return 'work';
  if (actor.className === 'Peasant' && actor.action === 'collect') return 'action';
  if (actor.className === 'Peasant' && actor.action === 'fight') return 'fight';
  if (actor.action === 'action' && (!actor.prestige || guildHeroArt(actor))) return 'action';
  return 'walk';
};
// Nomes, manias e falas vindos do Herança de Cinzas original.
// A posição define o gênero: índice par é nome masculino, ímpar é feminino (actorGender e peasantName).
// Por isso a lista cresce sempre em pares masculino/feminino, sem repetir nome.
const FIRST_NAMES = ['Vasile','Mirela','Bogdan','Ileana','Radu','Doina','Grigore','Anca','Toma','Zoia','Petru','Lenuța','Costel','Viorica','Mircea','Sanda','Dorin','Floarea','Ion','Rodica',
  'Andrei','Adriana','Cătălin','Aurelia','Marius','Bianca','Sorin','Camelia','Florin','Cătălina','Nicolae','Cornelia','Stelian','Daniela','Emil','Dumitra',
  'Gheorghe','Elena','Vlad','Eugenia','Dragoș','Fira','Lucian','Florica','Ovidiu','Gabriela','Silviu','Geta','Teofil','Gherghina','Valer','Irina',
  'Zamfir','Iulia','Aurel','Ioana','Bela','Larisa','Cosmin','Livia','Daniel','Lucreția','Eugen','Magda','Fane','Maria','Gelu','Marta',
  'Horea','Natalia','Iancu','Nastasia','Iosif','Olga','Lazăr','Oana','Matei','Paraschiva','Neculai','Petronela','Octavian','Ramona','Pavel','Rada',
  'Remus','Safta','Sandu','Smaranda','Tudor','Silvia','Ursu','Stela','Victor','Tamara','Zaharia','Tatiana','Anton','Teodora','Barbu','Ștefania',
  'Codrin','Valentina','Dan','Veta','Elian','Vica','Filip','Xenia','Gavril','Zamfira','Ilie','Aneta','Jurj','Bogdana','Kornel','Crina',
  'Leontin','Dorina','Marin','Domnica','Nistor','Elisabeta','Oprea','Frusina','Panait','Gina','Rareș','Hortensia','Sebastian','Ilinca','Tiberiu','Lia',
  'Ulrich','Mara','Vintilă','Niculina','Iuri','Ruxandra','Zoltan','Sofia'];
const EXTRA_EPITHETS = ['Sem Dentes','Pé Torto','Cabeça Dura','Mão Furada','do Moinho Velho','da Lama','do Barranco','da Charneca','da Turfa','do Pântano','da Neblina','do Corvo','do Cemitério','da Estrada','da Ponte Quebrada','do Cume','Fala Pouco','Dorme Demais','Come Tudo','Perdeu a Vaca','Devendo ao Tio','Orelha Rasgada','Nariz Quebrado','Cara de Pedra','Língua Solta','Pouca Sorte','Mau Agouro','do Fim da Fila','Sem Cavalo','Sem Nome','de Pouca Fé','do Lamaçal','do Atoleiro','da Chuva','da Geada','do Vento Frio','da Cinza','do Estrume','do Celeiro Torto','da Cerca Caída','Pele de Lobo','Pé de Lama','Dedo Podre','Joelho Ruim','Mão Leve','Barba Rala','Tosse Seca','Pança Vazia','do Segundo Enterro','do Terceiro Filho','Chega Tarde','da Taverna Fechada','do Muro Caído','da Pedra Solta','Pé de Pato','Barriga Mole'];
const EPITHETS = ['Três Dedos','Sem Sorte','do Brejo','da Vala','Meio Surdo','Olho Torto','de Ninguém','Dente Mole','do Poço', ...EXTRA_EPITHETS];
const FAMILY_NAMES = ['Aldea','Ardelean','Avram','Badea','Balan','Barbu','Bălan','Bădescu','Botez','Bucur','Cazacu','Chirică','Ciobanu','Coman','Constantin','Cornea','Costache','Cristea','Dobre','Dragomir','Dumitrescu','Enache','Florea','Georgescu','Grigorescu','Iacob','Ionescu','Lazar','Luca','Marinescu','Mihail','Moldovan','Munteanu','Neagu','Niculescu','Olaru','Oprea','Păduraru','Petrescu','Popa','Popescu','Radu','Rusu','Sandu','Stan','Stancu','Stoica','Toma','Tudor','Vasile','Vasilescu','Voicu','Vulpe','Zamfir'];
const TRAITS = {
  'Covarde': 'Foge na primeira ferida.', 'Ganancioso': 'Só aceita recompensa gorda.', 'Bêbado': 'Passa a noite na taverna, aconteça o que acontecer.',
  'Amaldiçoado': 'Os monstros preferem ele.', 'Valente': 'Nunca foge. Isso não é um elogio.', 'Honesto': 'Nenhum defeito conhecido. Suspeito.', 'Teimoso': 'Não foge. Não escuta. É você.',
};
const pick = list => list[Math.floor(Math.random() * list.length)];
function personName(firstNames, epithets) {
  const taken = new Set([...(state.heroes || []), ...(state.workers || [])].map(person => person.name));
  const nicknames = epithets.filter(name => !/^(da|de|do)\s/i.test(name));
  const places = epithets.filter(name => /^(da|de|do)\s/i.test(name));
  for (let i = 0; i < 60; i++) {
    const first = pick(firstNames);
    const roll = Math.random();
    const suffix = roll < 0.5 ? pick(FAMILY_NAMES) : roll < 0.8 ? pick(nicknames) : roll < 0.9 ? pick(places) : '';
    const name = suffix ? `${first} ${suffix}` : first;
    if (!taken.has(name)) return name;
  }
  for (const first of firstNames) for (const family of FAMILY_NAMES) {
    const name = `${first} ${family}`;
    if (!taken.has(name)) return name;
  }
  let number = taken.size + 1;
  while (taken.has(`${firstNames[0]} ${number}`)) number++;
  return `${firstNames[0]} ${number}`;
}
function heroName() {
  return personName(FIRST_NAMES, EPITHETS);
}
const PROMO_MSG = {
  Paladin: n => `${n} virou Paladin. Agora reza antes de bater.`, 'Heavy Knight': n => `${n} virou Heavy Knight. A armadura pesa mais que ele.`,
  Ranger: n => `${n} virou Ranger. Agora erra de mais longe.`, Assassin: n => `${n} virou Assassin. Ninguém mais sabe o nome verdadeiro dele.`,
  Sentinel: n => `${n} virou Sentinel. Não sai de perto de casa nem pra beber.`, Templar: n => `${n} virou Templar. A lança foi benta. Ele, mais ou menos.`,
  Elementalist: n => `${n} virou Elementalist. Tirem o trigo de perto.`, Warlock: n => `${n} virou Warlock. Ninguém perguntou o preço.`,
  Sorcerer: n => `${n} virou Sorcerer. Os cães agora vêm em dupla.`, Necromancer: n => `${n} virou Necromancer. O cemitério ganhou um sindicato.`,
  Bishop: n => `${n} virou Bishop. Já pediu o dízimo.`, Cleric: n => `${n} virou Cleric. Cura com uma mão e bate com a outra.`,
};
const NIGHT_MSG = ['Primeira noite. Dizem que a primeira é a mais fácil. Dizem muita coisa.', 'Anoiteceu. Tranque as galinhas. Você não tem galinhas.',
  'Noite três. Os mortos já sabem o seu endereço.', 'Anoiteceu. O padre recomenda rezar. O padre está bêbado.', 'Noite cinco. A cinza está mais grossa. Isso não é cinza.',
  'Mais uma noite. Ou a última. Depende de você.', 'Anoiteceu. Alguém da família veio visitar.'];
const LOSS_MSG = ['Um camponês morreu. Os outros pediram aumento.', 'Um camponês foi levado. A colheita atrasou.', 'Perdemos um camponês. Ele tinha nome. Ninguém lembra qual.'];

const isDone = building => !building.underConstruction && !building.ruined;
// Vida das construções. Monstros atacam (damageBuilding); camponeses consertam gastando madeira.
// Cada nível de melhoria dá +50% de vida. Em ruínas, a construção para até ser consertada.
const BASE_HP = { farm: 400, mill: 480, bakery: 440, emberLab: 600, hut: 320, depot: 600, lumber: 360, quarry: 440, mine: 480, market: 480, tavern: 560, hotel: 640, armory: 800 };
const GUILD_HP = 720;
const REPAIR_RATE = 8; // vida por segundo de jogo, antes da habilidade e das ferramentas
const REPAIR_HP_PER_WOOD = 20; // cada madeira devolve esta vida
// O casarão também apanha: vida própria mais a Resistência (RES) do herdeiro x 3. Se cair, o herdeiro morre.
const MANOR_BASE_HP = 1000;
const MANOR = () => state.manor || (state.manor = { site: 'manor', type: 'manor', x: MANOR_DOOR.x, y: MANOR_DOOR.y, damage: 0, ruined: false, builderId: null });
const repairSites = () => [...state.buildings, MANOR()];
const buildSiteOf = actor => actor.buildSite != null ? repairSites().find(building => building.site === actor.buildSite && needsBuilder(building)) || null : null;
function buildingLevel(building) {
  if (building.type === 'hut') return building.big ? 1 : 0;
  if (building.tier != null || building.branch) return building.tier ?? 2;
  return building.level || 0;
}
const buildingMaxHp = building => building.type === 'manor' ? MANOR_BASE_HP + heirStat('RES') * 3 : Math.round((SIEGE_DEPLOYMENTS[building.type]?.hp ?? BASE_HP[building.type] ?? GUILD_HP) * (1 + 0.5 * buildingLevel(building)));
const buildingHp = building => Math.max(0, Math.round(buildingMaxHp(building) - (building.damage || 0)));
const needsBuilder = building => !!building.underConstruction || (building.damage || 0) > 0;
function damageBuilding(building, amount) {
  if (!building || (building.underConstruction && building.pendingUpgrade?.kind !== 'fortification')) return;
  building.damage = Math.min(buildingMaxHp(building), (building.damage || 0) + amount);
  if (building.damage >= buildingMaxHp(building) && !building.ruined) {
    building.ruined = true;
    if (building.pendingUpgrade?.kind === 'fortification') {
      delete building.pendingUpgrade;
      delete building.upgradeLabel;
      building.underConstruction = false;
    }
    if (building.type === 'manor') { manorFell(); return; }
    // Vida zero: a construção desaba e volta ao primeiro estágio da obra. Precisa ser refeita do começo.
    building.underConstruction = true;
    building.progress = 0;
    building.damage = 0;
    building.noWood = false;
    say(`${siteLabel(building)} desabou. Vai ter que ser reconstruída desde a fundação.`);
  }
  assignBuilders();
  renderSites();
  renderManorHp();
  if (state.selectedSite === building.site) renderPanel();
}
const guildHousing = () => state.buildings.filter(building => BUILDINGS.some(item => item.id === building.type && item.heroClass) && isDone(building)).length;
const lodgingCapacity = () => state.buildings.filter(building => isDone(building) && building.type === 'hotel').length * 4
  + state.buildings.filter(building => isDone(building) && building.type === 'tavern').length;
// O casarão abriga dois heróis e começa com um.
const MANOR_HERO_SLOTS = 2;
const BASE_HERO_CLASSES = ['Warrior', 'Archer', 'Lancer', 'Black Mage', 'Conjurer', 'Healer'];
const manorHeroes = () => state.heroes.filter(hero => hero.alive && (hero.home === 'manor' || (hero.home == null && hero.homeSite == null && hero.guildSite == null && hero.recruitedFromSite == null))).length;
const heroCapacity = () => MANOR_HERO_SLOTS + guildHousing() + lodgingCapacity();
const freeLodging = () => {
  return state.buildings.find(building => isDone(building)
    && ((building.type === 'hotel' && state.heroes.filter(hero => hero.alive && hero.homeSite === building.site).length < 4)
      || (building.type === 'tavern' && !state.heroes.some(hero => hero.alive && hero.homeSite === building.site)))) || null;
};
// Construção livre: vai onde o jogador colocar. Só não pode sair do mapa nem encostar em outra construção.
const BUILD_SPACING = 12.5;
const BUILDING_ART = {
  taxOffice: 'tax-office-l1', woodworking: 'woodworking-l1', siegeWorks: 'siegeWorks-l1',
  ...Object.fromEntries(Object.values(SIEGE_DEPLOYMENTS).map(recipe => [recipe.id, 'lumber'])),
  woodenPalisade: 'wood-wall-l1', reinforcedWoodenWall: 'wood-wall-l2',
  woodenGate: 'wood-gate-l1', reinforcedWoodenGate: 'wood-gate-l2',
  bakery: 'bakery', emberLab: 'ember-lab', butcher: 'butcher', blacksmith: 'blacksmith',
  farm: 'farm-wheat', mill: 'mill-body', hut: 'hut', depot: 'depot', lumber: 'lumber', quarry: 'quarry-l1', mine: 'mine-l1', market: 'market', tavern: 'tavern', hotel: 'hotel', warrior: 'guild', archer: 'archer', lancer: 'lancer',
  blackMage: 'tower', conjurer: 'conjurer', healer: 'healer', armory: 'armory', moonwarden: 'guild-moonwarden', vanguard: 'guild-vanguard',
};
const GUILD_BUILDING_ART = {
  warrior: [null, 'guild-l2', { Paladin: 'guild-paladin', 'Heavy Knight': 'guild-heavy-knight' }],
  archer: [null, 'archer-l2', { Ranger: 'archer-ranger', Assassin: 'archer-assassin' }],
  lancer: [null, 'lancer-l2', { Sentinel: 'lancer-sentinel', Templar: 'lancer-templar' }],
  blackMage: [null, 'tower-l2-v02', { Elementalist: 'tower-elementalist-v02', Warlock: 'tower-warlock-v02' }],
  conjurer: [null, 'conjurer-l2', { Sorcerer: 'conjurer-sorcerer', Necromancer: 'conjurer-necromancer' }],
  healer: [null, 'healer-l2', { Bishop: 'healer-bishop', Cleric: 'healer-cleric' }],
  moonwarden: [null, 'guild-moonwarden-l2', 'guild-moonwarden-l3'],
  vanguard: [null, { Swordsmaster: 'guild-vanguard-swordsmaster', WarBringer: 'guild-vanguard-warbringer' }],
};
const GUILD_UPGRADE_ART = new Set(Object.values(GUILD_BUILDING_ART).flatMap(levels =>
  levels.slice(1).flatMap(art => typeof art === 'string' ? [art] : Object.values(art))));
function guildBuildingArt(type, tier, branch) {
  const variant = GUILD_BUILDING_ART[type]?.[tier];
  return (typeof variant === 'string' ? variant : variant?.[branch]) || BUILDING_ART[type];
}
const PHOTOREAL_BUILDING_ART = new Set([
  'farm-garlic', 'farm-wheat', 'farm-wheat-v02', 'farm-bacon', 'farm-eggs', 'farm-milk',
  'farm-garlic-l2', 'farm-garlic-l3', 'farm-wheat-v02-l2', 'farm-wheat-v02-l3',
  'farm-bacon-l2', 'farm-bacon-l3', 'farm-eggs-l2', 'farm-eggs-l3', 'farm-milk-l2', 'farm-milk-l3',
  'farm-vegetables', 'farm-vegetables-l2', 'farm-vegetables-l3',
  'mill-body-l2', 'mill-body-l3',
  'mill-body', 'mill-sails', 'hut', 'hut-big', 'depot', 'lumber', 'market',
  'tavern', 'hotel', 'guild', 'archer', 'lancer', 'tower', 'conjurer', 'healer', 'armory', 'manor', 'bakery', 'ember-lab', 'butcher', 'blacksmith', 'bakery-l2', 'bakery-l3', 'ember-lab-l2', 'ember-lab-l3', 'butcher-l2', 'blacksmith-l2',
]);
// Artes de obra: o sprite final existente continua sendo a fase completa.
// Para adicionar uma construção nova, inclua a chave aqui e os arquivos -early/-mid.
const CONSTRUCTION_STAGE_ART = new Set([
  'guild-moonwarden', 'guild-vanguard',
  'farm-garlic', 'farm-wheat', 'farm-wheat-v02', 'farm-bacon', 'farm-eggs', 'farm-milk',
  'farm-garlic-l2', 'farm-garlic-l3', 'farm-wheat-v02-l2', 'farm-wheat-v02-l3',
  'farm-bacon-l2', 'farm-bacon-l3', 'farm-eggs-l2', 'farm-eggs-l3', 'farm-milk-l2', 'farm-milk-l3',
  'farm-vegetables', 'farm-vegetables-l2', 'farm-vegetables-l3',
  'mill-body', 'mill-body-l2', 'mill-body-l3', 'hut', 'hut-big', 'depot', 'lumber', 'market', 'tavern',
  'hotel', 'guild', 'archer', 'lancer', 'tower', 'conjurer', 'healer', 'armory', 'bakery', 'bakery-l2', 'bakery-l3', 'ember-lab', 'ember-lab-l2', 'ember-lab-l3', 'butcher', 'butcher-l2', 'blacksmith', 'blacksmith-l2',
]);
const BUILDING_ART_ASPECTS = {
  'farm-onion': 1.5, 'farm-onion-l2': 1.5, 'farm-onion-l3': 1.5,
  'farm-garlic': 1.5, 'farm-wheat': 1.5, 'farm-wheat-v02': 1.5, 'farm-bacon': 1.5, 'farm-eggs': 1.5, 'farm-milk': 1.5,
  'farm-garlic-l2': 1.5, 'farm-garlic-l3': 1.5, 'farm-wheat-v02-l2': 1.5, 'farm-wheat-v02-l3': 1.5,
  'farm-bacon-l2': 1.5, 'farm-bacon-l3': 1.5, 'farm-eggs-l2': 1.5, 'farm-eggs-l3': 1.5, 'farm-milk-l2': 1.5, 'farm-milk-l3': 1.5,
  'farm-vegetables': 1.5, 'farm-vegetables-l2': 1.5, 'farm-vegetables-l3': 1.5,
  'mill-body': 1105 / 1424, 'mill-body-l2': 1105 / 1424, 'mill-body-l3': 1105 / 1424, 'mill-sails': 1312 / 1199, hut: 1.5, 'hut-big': 1.5,
  depot: 2, lumber: 1.5, market: 2, tavern: 1.5, hotel: 2, guild: 1.5,
  archer: 1199 / 1312, lancer: 1.5, tower: 1202 / 1308, conjurer: 1312 / 1199, bakery: 1.5, 'ember-lab': 1200 / 1003,
  'bakery-l2': 1.5, 'bakery-l3': 1.5, 'ember-lab-l2': 1200 / 1003, 'ember-lab-l3': 1200 / 1003, butcher: 1.5, 'butcher-l2': 1.5, blacksmith: 1.5, 'blacksmith-l2': 1.5,
  healer: 1.5, armory: 1.5, manor: 1.5,
  'wood-wall-l1': 3, 'wood-wall-l2': 3, 'wood-gate-l1': 3, 'wood-gate-l2': 3, 'woodworking-l1': 1.5, 'woodworking-l2': 1.5, 'woodworking-l3': 1.5, 'siegeWorks-l1': 1.5, 'siegeWorks-l2': 1.5, 'siegeWorks-l3': 1.5,
  'quarry-l1': 1, 'quarry-l2': 1, 'mine-l1': 1, 'mine-l2': 1,
};
const PIT_BUILDING_SHEETS = {
  'quarry-l1': 'public/art/mining-quarry-v01/quarry-level-1-construction-board-v02.png',
  'quarry-l2': 'public/art/mining-quarry-v01/quarry-level-2-construction-board-v01.png',
  'mine-l1': 'public/art/mining-quarry-v01/mine-level-1-construction-board-v01.png',
  'mine-l2': 'public/art/mining-quarry-v01/mine-level-2-construction-board-v01.png',
};
function pitSpriteSheet(art, constructionStage = null, building = null) {
  const match = /^(quarry|mine)-l[12]$/.exec(art || '');
  if (!match) return null;
  const type = match[1];
  const level = building?.underConstruction && building.pendingUpgrade?.kind === 'pit' ? 2 : Number(art.slice(-1));
  const sheet = PIT_BUILDING_SHEETS[`${type}-l${level}`];
  if (!sheet) return null;
  const stage = building?.underConstruction && building.pendingUpgrade?.kind === 'pit'
    ? ((building.progress || 0) < BUILD_TIME * 0.4 ? 'early' : 'mid')
    : constructionStage;
  return { sheet, position: stage === 'early' ? '0%' : stage === 'mid' ? '50%' : '100%' };
}
function buildingImageStyle(art, constructionStage = null, building = null) {
  if (building && SIEGE_PHOTO_CELLS[building.type]) return siegePhotoStyle(building.type);
  const sprite = pitSpriteSheet(art, constructionStage, building);
  return sprite
    ? `background-image:url('${sprite.sheet}');background-size:300% 100%;background-position:${sprite.position} 50%;background-repeat:no-repeat;`
    : `background-image:url('${buildingImage(art, constructionStage, building)}')`;
}
function applyBuildingImage(element, art, constructionStage = null, building = null) {
  const sprite = pitSpriteSheet(art, constructionStage, building);
  element.style.backgroundImage = `url('${sprite?.sheet || buildingImage(art, constructionStage, building)}')`;
  if (sprite) {
    element.style.backgroundSize = '300% 100%';
    element.style.backgroundPosition = `${sprite.position} 50%`;
    element.style.backgroundRepeat = 'no-repeat';
  } else {
    element.style.removeProperty('background-size');
    element.style.removeProperty('background-position');
    element.style.removeProperty('background-repeat');
  }
}
const buildingImage = (art, constructionStage = null, building = null) => {
  const upgrade = building?.pendingUpgrade;
  if (art?.startsWith('farm-onion')) {
    if (building?.underConstruction && upgrade?.kind === 'producer') {
      const target = LEVEL_ART['farm-onion']?.[producerLevel(building) + 1];
      if (target) {
        const stage = (building.progress || 0) < BUILD_TIME * 2 / 3 ? 'early' : 'mid';
        return `public/art/onion-industry-v01/${target}-${stage}.png`;
      }
    }
    return `public/art/onion-industry-v01/${art}${constructionStage && !upgrade ? `-${constructionStage}` : ''}.png`;
  }
  if (art?.startsWith('tax-office-l')) {
    const current = building ? producerLevel(building) + 1 : 1;
    if (upgrade?.kind === 'taxOffice') return `public/art/tax-office-l${constructionStage === 'mid' ? current + 1 : current}${constructionStage === 'mid' ? '-mid' : ''}.png`;
    return `public/art/tax-office-l${current}${constructionStage ? `-${constructionStage}` : ''}.png`;
  }
  if (building && ['woodenPalisade', 'reinforcedWoodenWall', 'woodenGate', 'reinforcedWoodenGate'].includes(building.type)) {
    const type = upgrade?.kind === 'fortification' ? upgrade.type : building.type;
    const level = ['reinforcedWoodenWall', 'reinforcedWoodenGate'].includes(type) ? 2 : 1;
    const structure = SIEGE_DEPLOYMENTS[type]?.deploy === 'gate' ? 'gate' : 'wall';
    return `public/art/military-v01/${constructionStage ? `${structure}-l${level}-${constructionStage}` : `wood-${structure}-l${level}`}.png`;
  }
  if (art?.startsWith('wood-wall-l') || art?.startsWith('wood-gate-l')) return `public/art/military-v01/${art}.png`;
  // Early and middle construction views for the first Bowyer's Workshop are
  // individual high-resolution sprites, kept on the same site anchor as its
  // finished version. Later industry levels can add their own files without
  // changing the construction renderer.
  if (building?.type === 'woodworking' && constructionStage && !upgrade) {
    return `public/art/military-v01/woodworking-l1-${constructionStage}.png`;
  }
  if (building && ['woodworking', 'siegeWorks'].includes(building.type) && constructionStage) {
    const level = upgrade?.kind === 'military' ? producerLevel(building) + 2 : 1;
    if (level > 1) return `public/art/military-v01/${building.type}-l${level}-${constructionStage}.png`;
    if (building.type === 'siegeWorks') return `public/art/military-v01/siegeWorks-l1-${constructionStage}.png`;
  }
  if (art?.startsWith('woodworking-l') || art?.startsWith('siegeWorks-l')) return `public/art/military-v01/${art}.png`;
  if (constructionStage && upgrade?.kind === 'guild') {
    if (constructionStage === 'mid') {
      const target = guildBuildingArt(building.type, upgrade.tier + 1, upgrade.branch);
      if (GUILD_UPGRADE_ART.has(target)) return `public/art/buildings-construction-dark-v01/${target}-mid.webp`;
    }
    return buildingImage(art);
  }
  if (GUILD_UPGRADE_ART.has(art)) return `public/art/buildings-photoreal-v03-runtime/${art}.webp`;
  if (building?.underConstruction && building.pendingUpgrade?.kind === 'producer') {
    const artId = building.type === 'farm' ? farmType(building.produce).art : BUILDING_ART[building.type];
    const targetArt = LEVEL_ART[artId]?.[producerLevel(building) + 1];
    if (targetArt) {
      if (!CONSTRUCTION_STAGE_ART.has(targetArt)) return buildingImage(targetArt, null);
      if ((building.progress || 0) < BUILD_TIME / 3) return buildingImage(art, null);
      if ((building.progress || 0) < BUILD_TIME * 2 / 3) return `public/art/buildings-construction-dark-v01/${targetArt}-early.webp`;
      return `public/art/buildings-construction-dark-v01/${targetArt}-mid.webp`;
    }
  }
  if (art === 'armory' && constructionStage && building?.armoryUpgradeTo >= 2 && building.armoryUpgradeTo <= 4) {
    return `public/art/armory-upgrade-phases-v01/armory-upgrade-to-level-0${building.armoryUpgradeTo}-${constructionStage}-v01.png`;
  }
  if (constructionStage && CONSTRUCTION_STAGE_ART.has(art)) {
    return `public/art/buildings-construction-dark-v01/${art}-${constructionStage}.webp`;
  }
  if (!PHOTOREAL_BUILDING_ART.has(art)) return `public/art/${art}-v01.webp`;
  if (options.buildingArtStyle === 'color') {
    return `public/art/buildings-color-v02/${art}.webp`;
  }
  return `public/art/buildings-photoreal-v03-runtime/${art}.webp`;
};
const STANDARD_PATH_NODES = [
  { x: 42, y: 39, links: [1] },                 // Entrada do casarão
  { x: 53, y: 54, links: [0, 2, 3] },           // Cruzamento central
  { x: 41, y: 58, links: [1, 4] },
  { x: 62, y: 56, links: [1, 6, 10] },
  { x: 40, y: 68, links: [2, 5] },
  { x: 40, y: 80, links: [4, 12] },
  { x: 62, y: 81, links: [3] },
  { x: 90, y: 52, links: [8, 11] },
  { x: 91, y: 29, links: [7, 9] },
  { x: 85, y: 21, links: [8] },                 // Ruínas do covil
  { x: 62, y: 67, links: [3, 11] },             // Contorno sul do lote direito
  { x: 90, y: 67, links: [10, 7] },
  { x: 42, y: 99, links: [5, 13] },
  { x: 54, y: 107, links: [12, 14] },
  { x: 51, y: 121, links: [13, 15] },
  { x: 39, y: 137, links: [14, 16] },
  { x: 45, y: 153, links: [15, 17] },
  { x: 56, y: 171, links: [16, 18] },
  { x: 44, y: 190, links: [17] },               // Final da estrada velha
];
const TROPICALONE_PATH_NODES = [
  { x: 47, y: 44, links: [1] },                  // 0: Entrada do casarão
  { x: 42, y: 48, links: [0, 2, 19] },           // 1: Cruzamento do casarão
  { x: 40, y: 64, links: [1, 3] },               // 2: Curva norte
  { x: 42, y: 84, links: [2, 4] },               // 3: Rumo à ponte norte
  { x: 50, y: 96, links: [3, 5] },               // 4: Ponte norte sobre o riacho
  { x: 58, y: 112, links: [4, 6] },              // 5: Sul da ponte norte
  { x: 64, y: 130, links: [5, 7] },              // 6: Curva leste
  { x: 56, y: 152, links: [6, 8] },              // 7: Descida central
  { x: 50, y: 174, links: [7, 9, 20] },          // 8: Próximo à ruína circular
  { x: 48, y: 196, links: [8, 10] },             // 9: Meio da estrada
  { x: 46, y: 216, links: [9, 11, 21] },         // 10: Ramal da mina
  { x: 34, y: 236, links: [10, 12] },            // 11: Curva oeste
  { x: 38, y: 256, links: [11, 13] },            // 12: Descida sul
  { x: 58, y: 276, links: [12, 14] },            // 13: Rumo à ponte sul
  { x: 48, y: 294, links: [13, 15] },            // 14: Entrada da ponte sul
  { x: 46, y: 304, links: [14, 16] },            // 15: Travessia da ponte sul
  { x: 54, y: 318, links: [15, 17] },            // 16: Saída da ponte sul
  { x: 60, y: 330, links: [16, 18] },            // 17: Trecho final da estrada
  { x: 52, y: 340, links: [17] },                // 18: Entrada da estrada velha (ataques)
  { x: 24, y: 52, links: [1] },                  // 19: Pedreira superior
  { x: 26, y: 184, links: [8] },                 // 20: Pedreira/ruína circular
  { x: 74, y: 228, links: [10] },                // 21: Entrada da mina de ouro
];
let PATH_NODES = STANDARD_PATH_NODES;
const PATROLS = {
  Warrior: [0, 3, 6, 1, 5],
  Healer: [0, 2, 5, 1, 6],
  other: [0, 1, 3, 6, 2],
};
const TROPICALONE_PATROLS = {
  Warrior: [0, 1, 3, 5, 8, 10, 8, 5, 3, 1],
  Healer: [0, 1, 2, 4, 2, 1],
  other: [0, 1, 3, 5, 2, 1],
};

const GAME_VERSION = 'Version 0.13.9';
const SAVE_SLOTS = 3;
const SAVE_KEY = slot => `mordavia.save.${slot}`;
const OPTIONS_KEY = 'mordavia.options';
const DEBUG_KEY = 'mordavia.debug';

function readStore(key, fallback) {
  try { const raw = localStorage.getItem(key); return raw ? { ...fallback, ...JSON.parse(raw) } : { ...fallback }; } catch { return { ...fallback }; }
}
function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

// Opções do jogador e do debug ficam salvas no navegador.
const options = readStore(OPTIONS_KEY, { startZoom: 0, names: 'selected', autosave: 3, buildingArtStyle: 'dark' });
if (options.zoomVersion !== 3 || ![0, 1, 2, 3].includes(options.startZoom)) { options.startZoom = 0; options.zoomVersion = 3; }
// Som: 1 ligado, 0 desligado. Vale para a música (ver setMusic) e para todo som futuro.
if (![0, 1].includes(options.sound)) options.sound = 1;
if (!['dark', 'color'].includes(options.buildingArtStyle)) options.buildingArtStyle = 'dark';
// A configuração só escolhe o estoque concedido ao criar uma partida nova.
const debug = readStore(DEBUG_KEY, { startingStock: 'standard' });
if (!['standard', 'full'].includes(debug.startingStock)) debug.startingStock = debug.testMode ? 'full' : 'standard';
delete debug.testMode;
// Estoque de teste: só quantidade. Reposto ao entrar na partida e a cada segundo (pedido do dono: "maxed out e sem gastar").
// Os custos são cobrados normalmente; o saldo só não acaba. Pedra fica em 40 kg porque ocupa o depósito.
const TEST_STOCK = { gold: 1e9, timber: 1e9, stone: 40 };
function grantStartingStock(target) {
  if (debug.startingStock !== 'full') return;
  Object.entries(TEST_STOCK).forEach(([id, qty]) => { target[id] = Math.max(target[id] || 0, qty); });
}

// Começo de um jogo novo. Regra: sem construção, sem ninguém. O casarão traz um camponês e um Warrior;
// outros heróis saem de guildas, taverna ou hotel; camponeses só chegam pelo casarão e pelos casebres.
// Bolsas: salário diário do trabalhador e o que cada um traz ao chegar.
const WORKER_WAGE = 5;
const WORKER_START_PURSE = 5;
const HERO_START_PURSE = 15;
function newGameState(heir = null) {
  return {
  gold: 240, merchantGold: 1000, workshopStock: {}, nextWeaponId: 0, groves: STARTER_GROVES.map(grove => ({ ...grove, logs: 30 })), grain: 58, timber: 200, stone: 200, marble: 0, stoneDeposits: {}, quarryMaterials: { wallingKg: 0, lintels: [], dimensionBlocks: [], aggregateKg: 0, settsKg: 0, roofingSlateKg: 0, roofingSlatesKg: 0, millstones: [], quicklimeKg: 0, limePuttyKg: 0, mortarKg: 0, plasterKg: 0 }, metal: 0, charcoal: 0, metals: Object.fromEntries(METAL_STOCK.map(id => [id, 0])), craftedWeapons: [], oreLots: [], oreGrades: {}, mineralDeposits: {}, residues: {}, extractionTools: [
      { id: 'starter-iron-pick-1', type: 'mine', edge: 'iron', durability: 40, maxDurability: 40, assignedTo: null },
      { id: 'starter-iron-pick-2', type: 'mine', edge: 'iron', durability: 40, maxDurability: 40, assignedTo: null },
      { id: 'starter-quarry-pick-1', type: 'quarry', edge: 'iron', durability: 40, maxDurability: 40, assignedTo: null },
      { id: 'starter-quarry-pick-2', type: 'quarry', edge: 'iron', durability: 40, maxDurability: 40, assignedTo: null },
    ], remains: { D: 0, C: 0, B: 0, A: 0, nekomata: 0, nekomataWild: 0 }, remainsPiles: [], fishingStock: Object.fromEntries(FISHING_SPOTS.map(spot => [spot.site, FISHING_START])),
    food: { onion: 0, onionFlatbread: 0, onionTart: 0, onionBaconPie: 0, wheat: 0, flour: 40, garlic: 18, bacon: 0, pork: 0, chicken: 0, beef: 0, boarMeat: 0, elkMeat: 0, eggs: 0, milk: 0, bread: 0, cheese: 0, quiche: 0, sausage: 0, nuggets: 0, wings: 0, hamburger: 0, steak: 0, parmesanSteak: 0, roastBoar: 0, garlicBoar: 0, roastElk: 0, elkStew: 0, elkGarlic: 0, elkPie: 0, potato: 0, carrot: 0, tomato: 0, fish: 0, garlicFlatbread: 0, potatoLoaf: 0, vegetablePie: 0, tomatoTart: 0, fishPie: 0, porkStew: 0, chickenStew: 0, beefStew: 0, stuffedTomatoes: 0, fishStew: 0, hunterPlatter: 0, farmersFeast: 0 }, items: [], ration: 2, diet: { onion: true, onionFlatbread: true, onionTart: true, onionBaconPie: true, wheat: false, flour: false, garlic: true, bacon: true, pork: false, chicken: false, beef: false, boarMeat: false, elkMeat: false, eggs: true, milk: true, bread: true, cheese: true, quiche: true, sausage: true, nuggets: true, wings: true, hamburger: true, steak: true, parmesanSteak: true, roastBoar: true, garlicBoar: true, roastElk: true, elkStew: true, elkGarlic: true, elkPie: true, potato: true, carrot: true, tomato: true, fish: true, garlicFlatbread: true, potatoLoaf: true, vegetablePie: true, tomatoTart: true, fishPie: true, porkStew: true, chickenStew: true, beefStew: true, stuffedTomatoes: true, fishStew: true, hunterPlatter: true, farmersFeast: true }, happiness: 50, moodTarget: 50, moodParts: null, favor: 50, demands: [], nextDemandAt: 600, lastRaidDay: -1, bounties: [], bountyAmount: 25,
    speed: 1, minutes: 360, ticks: 0, manorArrivalDay: 0, selectedBuild: null, selectedSite: null, selectedFarmType: 'wheat', taxPercent: 10, tavernTab: 0, nextBuildingId: 1,
    tab: 'build', won: false, goalStep: 0,
    bandits: [], wildMeatPiles: [], wildlifeSpawnDay: -1, nextRaidAt: 720,
    heir, heirLevel: 1, heirXp: 0, heirAttributePoints: 0, heirAttributes: { CHA: 0, MAG: 0, INT: 0, WIS: 0, RES: 0 }, equipment: BASIC_EQUIPMENT(), playSeconds: 0,
    buildings: [],
    mapSet: 1,
    lairs: [
      { id: 'cemetery-l1', name: 'Cemiterio level 1', kind: 'cemetery', level: 1, art: 'mordavia-cemetery-l1-v01.png', mapId: 'city', x: 44, y: 190, active: true },
      { id: 'wolf-den-1', name: 'Covil de lobos 1', kind: 'wolf-den', level: 1, art: 'mordavia-wolf-den-l1-v01.png', mapId: 'wilds', x: 82, y: 173, active: true, nextSpawnAt: 360 + 90 },
      { id: 'wolf-den-2', name: 'Covil de lobos 2', kind: 'wolf-den', level: 1, art: 'mordavia-wolf-den-l1-v01.png', mapId: 'wilds', x: 91, y: 184, active: true, nextSpawnAt: 360 + 420 },
      { id: 'cemetery-l2', name: 'Cemiterio level 2', kind: 'cemetery', level: 2, art: 'mordavia-cemetery-l2-v01.png', mapId: 'wilds', x: 44, y: 190, active: false },
      { id: 'wolf-den-l2', name: 'Covil de lobos level 2', kind: 'wolf-den', level: 2, art: 'mordavia-wolf-den-l2-v01.png', mapId: 'wilds', x: 82, y: 173, active: false, nextScenario: true },
      { id: 'nekomata-den-l1', name: 'Covil da Nekomata · nível 1', kind: 'nekomata-den', level: 1, art: 'nekomata-lair-photo-candidate-v02.png', mapId: 'wilds', mapSet: 1, x: 24, y: 55, active: true, nextSpawnAt: 360 + 360 },
      { id: 'nekomata-den-l2', name: 'Covil da Nekomata · nível 2', kind: 'nekomata-den', level: 2, art: 'nekomata-lair-photo-v04.png', mapId: 'wilds', mapSet: 2, x: 34, y: 118, active: true, nextSpawnAt: 360 + 360 },
      { id: 'goblin-den-l1', name: 'Covil goblin level 1', kind: 'goblin-den', level: 1, art: 'mordavia-goblin-den-l1-v01.png', mapId: 'wilds', x: 82, y: 24, active: true, nextSpawnAt: 360 + 200 },
      { id: 'goblin-den-l2', name: 'Covil goblin level 2', kind: 'goblin-den', level: 2, art: 'mordavia-goblin-den-l2-v01.png', mapId: 'wilds', x: 34, y: 118, active: false, nextScenario: true },
      { id: 'troll-den-l1', name: 'Covil de trolls level 1', kind: 'troll-den', level: 1, art: 'mordavia-troll-den-l1-v01.png', mapId: 'wilds', x: 90, y: 34, active: true, nextSpawnAt: 360 + 300 },
      { id: 'troll-den-l2', name: 'Covil de trolls level 2', kind: 'troll-den', level: 2, art: 'mordavia-troll-den-l1-v01.png', mapId: 'wilds', x: 62, y: 162, active: false, nextScenario: true },
      corrosiveSlimeDen(1, 360),
      giantSpiderDen(1, 360),
    ],
    heroes: [
      { id: 'warrior-manor', name: 'Bogdan Sem Sorte', className: 'Warrior', trait: 'Valente', level: 1, xp: 0, x: 42, y: 39, alive: true, home: 'manor', purse: HERO_START_PURSE, gear: { weapon: 'rustySword' } },
    ],
    workers: [
      { id: 'peasant-1', name: 'Ion do Poço', level: 1, xp: 0, className: 'Peasant', spriteId: 'peasant', portraitId: 'male-peasant', x: 42, y: 39, alive: true, workTrip: false, home: 'manor', purse: WORKER_START_PURSE },
      { id: 'peasant-2', name: 'Rodica do Poço', level: 1, xp: 0, className: 'Peasant', spriteId: 'female-peasant', portraitId: 'female-peasant', x: 42.6, y: 39, alive: true, workTrip: false, home: 'manor', purse: WORKER_START_PURSE },
    ],
    selectedActor: null,
  };
}

const LAIR_SPAWN_EVERY = 720;
const CORROSIVE_SLIME = { firstSpawnDelay: 180, spawnCap: 2, equipmentLossChance: .10 };
const GIANT_SPIDER = { firstSpawnDelay: 300, webRange: 6, webWindup: .65, webDuration: 3 };
let state = newGameState();
let selectedLairId = null;
let selectedFishingSpotId = null;
const game = { running: false, slot: null, lastSaved: 0 };
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const format = n => Math.floor(n).toLocaleString('pt-BR');
const formatHudAmount = value => {
  const amount = Number(value) || 0, absolute = Math.abs(amount), sign = amount < 0 ? '−' : '';
  if (absolute >= 999_500_000) return `${sign}${(absolute / 1_000_000_000).toFixed(1).replace('.', ',')}B`;
  if (absolute >= 10_000_000) return `${sign}${Math.floor(absolute / 1_000_000)}M`;
  if (absolute >= 1_000_000) return `${sign}${(absolute / 1_000_000).toFixed(1).replace('.', ',')}M`;
  if (absolute >= 10_000) return `${sign}${Math.floor(absolute / 1_000)}k`;
  if (absolute >= 1_000) return `${sign}${(absolute / 1_000).toFixed(1).replace('.', ',')}k`;
  return format(amount);
};
const setHudAmount = (selector, value) => {
  const element = $(selector), exact = format(value);
  element.textContent = formatHudAmount(value);
  element.title = exact;
  element.setAttribute('aria-label', exact);
};
const formatMass = n => Number(n || 0).toLocaleString('pt-BR', { maximumFractionDigits: 4 });
const formatMetalAmount = (id, kg) => ['copper', 'silver', 'gold'].includes(id) && Math.abs(kg) < 1 ? `${formatMass(kg * 1000)} g` : `${formatMass(kg)} kg`;

// A câmera percorre o mundo sem alterar as coordenadas dos lotes e personagens.
// Zoom do jogo: ampla preenche a tela; os níveis seguintes aproximam progressivamente.
const ZOOM_LEVELS = [1, 1.3, 1.6, 2];
let MAP_WORLD_HEIGHT = 2624;
let MAP_RATIO = MAP_WORLD_HEIGHT / 1199;
let WORLD_Y_UNITS = 200 * MAP_WORLD_HEIGHT / 2452;
let Y_TO_X_SCALE = MAP_WORLD_HEIGHT / WORLD_Y_UNITS * 100 / 1199;
let currentMap = 'city';
let currentMapSet = 1;
// Which painting is on screen. 1 free build, 2 campaign, 3 free build map 2.
let mapArt = 1;

const isTropicalOneMap = value => value === 'tropicalone' || value === 'tropicalone-happy';
const isSingleMap = () => (isTropicalOneMap(state?.campaignMap) || state?.mapSet === 'tropicalone' || currentMapSet === 'tropicalone');
const sameMapInstance = (a, b) => isSingleMap()
  || (a.mapId || 'city') === (b.mapId || 'city') && (a.mapSet || 1) === (b.mapSet || 1);

function applyMapDimensions() {
  const world = $('#map-world');
  if (isSingleMap()) {
    MAP_WORLD_HEIGHT = 4263;
    MAP_RATIO = 4263 / 1199;
    WORLD_Y_UNITS = 200 * 4263 / 2452;
    Y_TO_X_SCALE = 4263 / WORLD_Y_UNITS * 100 / 1199;
    PATH_NODES = TROPICALONE_PATH_NODES;
    if (world) {
      world.style.aspectRatio = '1199 / 4263';
      world.dataset.singleMap = 'true';
      world.dataset.mapSet = 'tropicalone';
    }
  } else {
    MAP_WORLD_HEIGHT = 2624;
    MAP_RATIO = 2624 / 1199;
    WORLD_Y_UNITS = 200 * 2624 / 2452;
    Y_TO_X_SCALE = 2624 / WORLD_Y_UNITS * 100 / 1199;
    PATH_NODES = STANDARD_PATH_NODES;
    if (world) {
      world.style.aspectRatio = '1199 / 2624';
      delete world.dataset.singleMap;
    }
  }
}

const MAP_ART = {
  1: {
    label: 'LIVRE 1',
    city: ['mordavia-map.webp', 'mordavia-forest-layer.png'],
    wilds: ['mordavia-wilds-map.webp', 'mordavia-wilds-forest-layer.png'],
  },
  2: {
    label: 'GPTROPIC',
    city: ['mordavia-map02-tropical-city-ground-v05.png', 'mordavia-map02-tropical-city-trees-v05.png'],
    wilds: ['mordavia-map02-tropical-wilds-ground-v06.png', 'mordavia-map02-tropical-wilds-trees-v07.png'],
  },
  3: {
    label: 'LIVRE 2',
    city: ['mordavia-map02-tropical-city-ground-v08.png', 'scatter-trees/empty.png'],
    wilds: ['mordavia-map02-tropical-wilds-ground-v08.png', 'scatter-trees/empty.png'],
  },
  4: {
    label: 'LIVRE 3',
    city: ['mordavia-map03b-tropical-city-ground.png', 'mordavia-map03b-tropical-city-trees.png'],
    wilds: ['mordavia-map03c-tropical-wilds-ground.png', 'mordavia-map03c-tropical-wilds-trees.png'],
  },
  5: {
    label: 'LIVRE 4',
    city: ['mordavia-map04f-tropical-city-ground.png', 'mordavia-map04-tropical-city-trees.png'],
    wilds: ['mordavia-map04g-tropical-wilds-ground.png', 'mordavia-map04-tropical-wilds-trees.png'],
  },
  6: {
    label: 'LIVRE 5',
    city: ['mordavia-map05-tropical-city-ground.png', 'mordavia-map05-tropical-city-trees.png'],
    wilds: ['mordavia-map05-tropical-wilds-ground.png', 'mordavia-map05-tropical-wilds-trees.png'],
  },
  7: {
    label: 'LIVRE 6',
    city: ['mordavia-map06-tundra-city-ground.png', 'scatter-trees/empty.png'],
    wilds: ['mordavia-map06-tundra-wilds-ground.png', 'scatter-trees/empty.png'],
  },
  8: {
    label: 'TROPICALONE SAD',
    city: ['mordavia-map-tropicalone.png', 'scatter-trees/empty.png'],
    wilds: ['mordavia-map-tropicalone.png', 'scatter-trees/empty.png'],
  },
  9: {
    label: 'TROPICALONE HAPPY',
    city: ['mordavia-map-tropicalone-happy.png', 'scatter-trees/empty.png'],
    wilds: ['mordavia-map-tropicalone-happy.png', 'scatter-trees/empty.png'],
  },
};
const camera = { x: 0.5, y: 0, zoom: 0, drag: null };
const clampCamera = value => Math.max(0, Math.min(1, value));

function cameraBounds() {
  const scene = $('#map-scene');
  const world = $('#map-world');
  return {
    x: Math.max(0, world.offsetWidth * ZOOM_LEVELS[camera.zoom] - scene.clientWidth),
    y: Math.max(0, world.offsetHeight * ZOOM_LEVELS[camera.zoom] - scene.clientHeight),
  };
}

// O mundo cobre a moldura inteira: a largura é a maior entre a da moldura e a necessária para preencher a altura.
// Assim o zoom 1 (distante) nunca deixa faixas vazias, em qualquer formato de janela.
function sizeWorld() {
  const scene = $('#map-scene');
  const world = $('#map-world');
  world.style.width = `${Math.max(scene.clientWidth, scene.clientHeight / MAP_RATIO)}px`;
}

// Centraliza a câmera no casarão (cerca de 42% x 39% da arte).
function homeCamera() {
  const scene = $('#map-scene');
  const world = $('#map-world');
  camera.x = 0.5;
  camera.y = 0;
  renderCamera();
}

function renderCamera() {
  const bounds = cameraBounds();
  const scene = $('#map-scene');
  const world = $('#map-world');
  const zoom = ZOOM_LEVELS[camera.zoom];
  // Quando o mundo cabe inteiro na cena (zoom distante), ele fica centralizado em vez de colado à borda.
  const slackX = Math.max(0, scene.clientWidth - world.offsetWidth * zoom) / 2;
  const slackY = Math.max(0, scene.clientHeight - world.offsetHeight * zoom) / 2;
  world.style.setProperty('--zoom', zoom);
  world.style.setProperty('--camera-x', `${slackX - bounds.x * camera.x}px`);
  world.style.setProperty('--camera-y', `${slackY - bounds.y * camera.y}px`);
  renderScatterTrees();
}

function setZoom(index) {
  if (index === camera.zoom || !ZOOM_LEVELS[index]) return;
  const scene = $('#map-scene');
  const world = $('#map-world');
  const oldBounds = cameraBounds();
  const oldScale = ZOOM_LEVELS[camera.zoom];
  const oldSlackX = Math.max(0, (scene.clientWidth - world.offsetWidth * oldScale) / 2);
  const oldSlackY = Math.max(0, (scene.clientHeight - world.offsetHeight * oldScale) / 2);
  const centerX = (scene.clientWidth / 2 - oldSlackX + oldBounds.x * camera.x) / (world.offsetWidth * oldScale);
  const centerY = (scene.clientHeight / 2 - oldSlackY + oldBounds.y * camera.y) / (world.offsetHeight * oldScale);
  camera.zoom = index;
  const bounds = cameraBounds();
  const newScale = ZOOM_LEVELS[index];
  const newSlackX = Math.max(0, (scene.clientWidth - world.offsetWidth * newScale) / 2);
  const newSlackY = Math.max(0, (scene.clientHeight - world.offsetHeight * newScale) / 2);
  camera.x = bounds.x ? clampCamera((newSlackX + centerX * world.offsetWidth * newScale - scene.clientWidth / 2) / bounds.x) : 0.5;
  camera.y = bounds.y ? clampCamera((newSlackY + centerY * world.offsetHeight * newScale - scene.clientHeight / 2) / bounds.y) : 0;
  $$('.zoom-btn').forEach(button => {
    const active = Number(button.dataset.zoom) === index;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderCamera();
}

function focusRegion(name) {
  if (name === 'manor') { homeCamera(); return; }
  if (name === 'wilds') {
    if (isSingleMap()) {
      camera.y = 0.65;
      renderCamera();
      return;
    }
    switchMap('wilds');
    return;
  }
  const scene = $('#map-scene');
  const world = $('#map-world');
  const bounds = cameraBounds();
  const desiredCenter = world.offsetHeight * ZOOM_LEVELS[camera.zoom] * 0.72;
  camera.y = bounds.y ? clampCamera((desiredCenter - scene.clientHeight / 2) / bounds.y) : 0;
  renderCamera();
}

function switchMap(name) {
  $$('.forest-falling, .forest-impact-dust').forEach(effect => effect.remove());
  if (isSingleMap()) {
    currentMap = 'city';
  } else {
    currentMap = name === 'wilds' ? 'wilds' : 'city';
  }
  applyMapDimensions();
  // A disponibilidade das construções depende da região. Sempre mostre o catálogo
  // ao trocar de mapa para que Wilds não pareça sem opções quando outra aba estava aberta.
  state.tab = 'build';
  $$('.tab').forEach(tab => {
    const active = tab.dataset.tab === state.tab;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  const wilds = currentMap === 'wilds';
  const world = $('#map-world');
  world.dataset.map = currentMap;
  world.dataset.mapSet = String(currentMapSet);
  world.classList.toggle('individual-forest', forestRegion(currentMap, currentMapSet) != null);
  $('#map-world').classList.toggle('art-pale', mapArt !== 1);
  const pack = MAP_ART[mapArt] || MAP_ART[1];
  const art = wilds ? pack.wilds : pack.city;
  $('.map-art').src = `public/art/${art[0]}`;
  $('.tree-foreground').src = `public/art/${art[1]}`;
  $('.map-art').alt = isSingleMap() ? 'Mapa de TropicalOne' : (wilds ? 'Mapa dos Wilds' : 'Mapa de City');
  const button = $('#camera-wilds');
  button.textContent = wilds ? 'CITY' : 'WILDS';
  button.title = wilds ? 'Voltar para City' : 'Abrir Wilds';
  button.setAttribute('aria-label', button.title);
  button.hidden = isSingleMap();
  button.style.display = isSingleMap() ? 'none' : '';
  const artButton = $('#map-art-cycle');
  if (artButton) {
    artButton.textContent = pack.label;
    artButton.title = 'Trocar o mapa. Agora: ' + pack.label;
  }
  camera.x = 0.5;
  camera.y = 0;
  state.selectedSite = null;
  state.demolishArmed = null;
  selectedLairId = null;
  selectedFishingSpotId = null;
  sizeWorld();
  renderCamera();
  renderLairs();
  renderHeroes();
  renderPlaces();
  renderFishingSpots();
  renderSites();
  renderPanel();
  updateHud();
  updateManorInventoryTrigger();
  renderScatterTrees();
}

const SCATTER_TREES = {
  3: {
    city: [
      { art: 'royal-palm', x: 11, y: 52, w: 8 },
      { art: 'coconut', x: 90, y: 40, w: 9 },
      { art: 'broadleaf', x: 7, y: 96, w: 12 },
      { art: 'fig', x: 92, y: 118, w: 13 },
      { art: 'mangrove', x: 13, y: 146, w: 12 },
      { art: 'rainforest', x: 88, y: 164, w: 11 },
      { art: 'royal-palm', x: 20, y: 182, w: 7 },
      { art: 'coconut', x: 80, y: 196, w: 8 },
    ],
    wilds: [
      { art: 'fig', x: 9, y: 46, w: 13 },
      { art: 'royal-palm', x: 88, y: 34, w: 8 },
      { art: 'coconut', x: 15, y: 90, w: 9 },
      { art: 'broadleaf', x: 90, y: 104, w: 12 },
      { art: 'mangrove', x: 11, y: 142, w: 12 },
      { art: 'rainforest', x: 86, y: 156, w: 11 },
      { art: 'royal-palm', x: 22, y: 180, w: 7 },
      { art: 'coconut', x: 78, y: 198, w: 8 },
    ],
  },
};

const FOREST_SPECIES = {
  'royal-palm': { tier: 1, min: 10, max: 20, days: 2, spacing: 3, width: 8 },
  coconut: { tier: 2, min: 20, max: 40, days: 3, spacing: 4, width: 9 },
  broadleaf: { tier: 3, min: 40, max: 70, days: 4, spacing: 5, width: 12 },
  mangrove: { tier: 4, min: 70, max: 110, days: 5, spacing: 6, width: 12 },
  rainforest: { tier: 5, min: 110, max: 160, days: 7, spacing: 7, width: 11 },
  fig: { tier: 6, min: 160, max: 240, days: 10, spacing: 8, width: 13 },
  'winter-spruce': { tier: 5, min: 110, max: 160, days: 7, spacing: 7, width: 12 },
  'winter-pine': { tier: 4, min: 70, max: 110, days: 5, spacing: 6, width: 13 },
  'winter-fir': { tier: 6, min: 160, max: 240, days: 10, spacing: 8, width: 15 },
  'winter-larch': { tier: 3, min: 40, max: 70, days: 4, spacing: 5, width: 12 },
  'winter-birch': { tier: 2, min: 20, max: 40, days: 3, spacing: 4, width: 9 },
  'winter-krummholz': { tier: 1, min: 10, max: 20, days: 2, spacing: 3, width: 8 },
};
const WINTER_FOREST_SPECIES = ['winter-spruce', 'winter-pine', 'winter-fir', 'winter-larch', 'winter-birch', 'winter-krummholz'];
const WINTER_GROWTH_SCALE = [.36, .47, .70, 1];
const WINTER_TREE_SIZE = .75;
const WINTER_FOREST_DENSITY = 1.25;
const TROPICAL_FOREST_LAYOUTS = {
  2: {
    city: { groves: [[8, 49], [83, 20], [82, 53], [15, 87], [34, 107], [82, 94], [70, 133], [86, 176]],
      clear: [[0, 5, 40, 58], [0, 181, 72, 213]],
      water: [[[100, 111], [88, 126], [69, 137], [50, 145], [32, 151], [16, 166], [17, 188], [57, 207]]]},
    wilds: { groves: [[16, 58], [84, 16], [77, 47], [11, 99], [89, 89], [72, 133], [87, 185]],
      clear: [[0, 180, 70, 213]],
      water: [[[100, 111], [87, 130], [61, 143], [40, 151], [20, 164], [19, 187], [56, 207]]]},
  },
  3: {
    city: { groves: [[16, 53], [83, 39], [74, 75], [16, 103], [79, 120], [20, 179], [83, 188]],
      clear: [[0, 2, 38, 48]], water: [[[0, 142], [27, 149], [54, 160], [79, 169], [100, 181]]]},
    wilds: { groves: [[13, 66], [81, 38], [77, 78], [15, 100], [84, 111], [20, 184], [83, 194]],
      clear: [], water: [[[0, 137], [23, 145], [51, 154], [78, 166], [100, 181]]]},
  },
  4: {
    city: { groves: [[9, 36], [87, 22], [15, 79], [84, 77], [18, 120], [84, 123], [17, 192], [83, 185]],
      clear: [[10, 22, 50, 58]], water: [[[0, 151], [33, 156], [63, 166], [100, 181]]]},
    wilds: { groves: [[13, 63], [86, 28], [15, 105], [85, 95], [16, 154], [85, 148], [18, 187]],
      clear: [], water: [[[0, 71], [36, 61], [68, 50], [100, 51]]]},
  },
  5: {
    city: { groves: [[11, 24], [86, 13], [14, 61], [89, 54], [15, 146], [86, 146], [20, 172], [87, 172]],
      clear: [[25, 18, 76, 53], [0, 87, 100, 135], [0, 183, 100, 213]],
      water: [[[23, 49], [53, 59], [78, 75], [100, 88]]]},
    wilds: { groves: [[15, 54], [86, 26], [20, 78], [86, 110], [16, 129], [84, 158], [14, 188]],
      clear: [], water: [[[100, 51], [75, 59], [42, 74], [33, 95], [48, 117], [75, 139], [100, 156]]]},
  },
  6: {
    city: { groves: [[8, 24], [86, 20], [15, 78], [82, 75], [12, 125], [86, 124], [18, 175], [83, 182]],
      clear: [[11, 5, 47, 48]], water: [[[0, 65], [25, 72], [54, 66], [77, 55], [100, 46]]]},
    wilds: { groves: [[9, 65], [86, 22], [15, 90], [87, 96], [10, 137], [88, 150], [18, 189], [87, 190]],
      clear: [], water: []},
  },
  tropicalone: {
    city: { groves: [[11, 38], [93, 24], [15, 106], [87, 125], [16, 176], [83, 181], [10, 203], [86, 208], [10, 257], [19, 296], [86, 296], [17, 329], [84, 327]],
      clear: [[61, 17, 89, 61], [15, 97, 40, 146], [0, 167, 35, 202], [64, 273, 88, 314]],
      water: [[[0, 66], [23, 75], [49, 85], [75, 94], [100, 101]], [[0, 213], [22, 221], [44, 231], [72, 245], [100, 255]]]},
  },
};

const FOREST_ORIGINAL_CANOPIES = new Set(['royal-palm', 'broadleaf', 'rainforest', 'fig']);
// Coordenadas das passagens pintadas, que não coincidem sempre com os nós de navegação.
const GPTROPIC_ROAD_SOUTH = [[35, 43], [37, 52], [42, 59], [52, 66], [59, 74], [62, 81], [62, 88],
  [57, 97], [50, 109], [41, 116], [33, 125], [31, 132], [35, 138], [48, 144], [61, 150], [72, 155], [86, 157], [100, 163]];
const GPTROPIC_RIVER = [6, [[100, 108], [95, 116], [92, 128], [85, 132], [72, 136], [59, 139], [49, 150],
  [43, 155], [34, 160], [23, 165], [23, 174], [22, 184], [29, 190], [40, 197], [49, 206], [73, 213]]];
const GPTROPIC_CROSSING = [5, [[37, 140], [47, 142], [61, 149]]];
const TROPICALONE_ROAD = [[46, 0], [40, 11], [43, 21], [41, 43], [49, 72], [45, 98], [52, 132],
  [46, 157], [48, 194], [46, 212], [49, 225], [46, 245], [50, 287], [52, 316], [44, 347]];
const FOREST_PAINTED_CORRIDORS = {
  2: {
    city: [[3.6, [[42, 15], [47, 25], [48, 31], [42, 38], ...GPTROPIC_ROAD_SOUTH]], GPTROPIC_CROSSING, GPTROPIC_RIVER],
    wilds: [[3.6, [[40, 12], [48, 20], [50, 27], [45, 35], ...GPTROPIC_ROAD_SOUTH]], GPTROPIC_CROSSING, GPTROPIC_RIVER],
  },
  3: {
    city: [[4, [[26, 24], [38, 34], [44, 48], [48, 70], [51, 103], [55, 150], [50, 167], [49, 186], [52, 214]]],
      [8, [[0, 148], [24, 153], [43, 160], [55, 164], [74, 173], [100, 181]]]],
    wilds: [[3, [[99, 14], [82, 23], [67, 34], [53, 46], [45, 55], [42, 62], [50, 73], [55, 82], [52, 91], [45, 100], [32, 112]]],
      [7, [[0, 139], [22, 144], [43, 149], [63, 155], [81, 165], [100, 179]]]],
  },
  7: {
    city: [[5, [[29, 40], [40, 43], [49, 52], [48, 74], [47, 91], [51, 112], [54, 131], [52, 158], [46, 187], [46, 214]]],
      [5, [[0, 132], [20, 126], [40, 118], [52, 113], [67, 105], [83, 101], [100, 97]]]],
    wilds: [[4, [[55, 0], [51, 13], [62, 23], [60, 33], [69, 44], [54, 58], [55, 63], [44, 73], [39, 87],
      [43, 99], [54, 116], [59, 128], [63, 148], [58, 176], [46, 214]]],
      [4, [[18, 83], [28, 88], [36, 102], [43, 115], [51, 126], [55, 145], [62, 160], [66, 171], [61, 194], [57, 214]]],
      [4, [[46, 127], [59, 126], [75, 118], [86, 110]]]],
  },
  tropicalone: {
    city: [[6, TROPICALONE_ROAD], [8, [[0, 67], [21, 76], [44, 84], [59, 91], [79, 100], [100, 104]]],
      [8, [[0, 211], [19, 221], [43, 234], [55, 242], [75, 250], [100, 259]]]],
  },
};
// Maior proporção altura/largura entre as folhas de cada espécie.
const FOREST_SPRITE_ASPECT = {
  'royal-palm': 1.53, coconut: 1.42, broadleaf: 1.34, mangrove: 1.34, rainforest: 1.35, fig: 1.33,
  'winter-spruce': 1.85, 'winter-pine': .94, 'winter-fir': 1.34,
  'winter-larch': 1.29, 'winter-birch': .72, 'winter-krummholz': .51,
};

function forestCorridorOverlapsTree(point, width, art, [clearance, path]) {
  const left = point.x - width / 2 - clearance;
  const right = point.x + width / 2 + clearance;
  const top = point.y - (width * FOREST_SPRITE_ASPECT[art] + clearance) / Y_TO_X_SCALE;
  const bottom = point.y + clearance / Y_TO_X_SCALE;
  return path.slice(1).some(([bx, by], i) => {
    const [ax, ay] = path[i];
    const dx = bx - ax, dy = by - ay;
    if ((!dx && (ax < left || ax > right)) || (!dy && (ay < top || ay > bottom))) return false;
    const tx = dx ? [(left - ax) / dx, (right - ax) / dx] : [0, 1];
    const ty = dy ? [(top - ay) / dy, (bottom - ay) / dy] : [0, 1];
    return Math.max(0, Math.min(...tx), Math.min(...ty)) <= Math.min(1, Math.max(...tx), Math.max(...ty));
  });
}

function forestSegmentDistance(point, a, b) {
  const dx = b.x - a.x, dy = (b.y - a.y) * Y_TO_X_SCALE;
  const px = point.x - a.x, py = (point.y - a.y) * Y_TO_X_SCALE;
  const t = Math.max(0, Math.min(1, (px * dx + py * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(px - dx * t, py - dy * t);
}

function forestCanGrow(region, point, art) {
  const { x, y } = point;
  const species = FOREST_SPECIES[art];
  const spacing = region.layout ? species.spacing * 0.58 : species.spacing;
  const canopyClearance = region.layout ? species.width * 0.4 : 0;
  const maxWidth = (point.w || species.width) * (region.layout ? 1.8 : region.winter ? WINTER_TREE_SIZE : 1);
  if (region.corridors?.some(corridor => forestCorridorOverlapsTree(point, maxWidth, art, corridor))) return false;
  if (onMapBridge(x, y, region.mapId, region.mapSet)) return false;
  if (nearWater(x, y, region.mapId, region.mapSet, 5)) return false;
  if (region.mapId === 'wilds' && paintedProblem(x, y, region.mapSet)) return false;
  if (region.mapId === 'city' && forestDistance(MANOR_DOOR, point) < 13 + canopyClearance) return false;
  if (region.layout?.clear.some(([left, top, right, bottom]) =>
    x + canopyClearance > left && x - canopyClearance < right && y >= top && y <= bottom + canopyClearance)) return false;
  if (region.layout?.water.some(path => path.slice(1).some(([bx, by], i) =>
    forestSegmentDistance(point, { x: path[i][0], y: path[i][1] }, { x: bx, y: by }) < 5 + canopyClearance * 0.55))) return false;
  if (PATH_NODES.some(node => node.links.some(index => forestSegmentDistance(point, node, PATH_NODES[index]) < 3.2))) return false;
  if (state.buildings.some(building => buildingMapId(building) === region.mapId &&
      (isSingleMap() || (building.mapSet || 1) === region.mapSet) && forestDistance(building, point) < 8 + canopyClearance * 0.5)) return false;
  const spacingScale = region.layout ? 0.58 : 1;
  const dy = 8 / Y_TO_X_SCALE;
  for (const tree of forestInRect(region, x - 8, y - dy, x + 8, y + dy)) {
    if (tree.pile === null && forestDistance(tree, point) < Math.max(spacing, FOREST_SPECIES[tree.art].spacing * spacingScale)) return false;
  }
  return true;
}

const FOREST_STAGES = [0, 0.25, 0.60, 1];
const FOREST_ART_STAGES = ['sapling', 'young', 'developing', 'mature'];
const FOREST_ART_PATH = 'public/art/forestry-v01/';
const FOREST_POLICIES = {
  preservation: { name: 'Preservação', minStage: 3 },
  sustainable: { name: 'Sustentável', minStage: 2 },
  intensive: { name: 'Intensiva', minStage: 1 },
  clearing: { name: 'Desmatamento', minStage: 0 },
  planting: { name: 'Reflorestamento', minStage: Infinity },
};
const FOREST_CELL = 12;
const FOREST_RADIUS = 50;
const forestRegions = new Map();
const forestSprites = new Map();
const forestAssignments = new Map();
let forestSequence = 0;

const forestRegion = (mapId, mapSet) => forestRegions.get(mapId + ':' + mapSet);
const forestCell = (x, y) => Math.floor(x / FOREST_CELL) + ':' + Math.floor(y / FOREST_CELL);
const forestDistance = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) * Y_TO_X_SCALE);
const forestStage = tree => Math.min(3, Math.max(0, Math.floor(4 * (state.minutes - tree.bornAt) / tree.growMinutes) - 1));
const forestYield = tree => Math.floor(tree.maxWood * FOREST_STAGES[forestStage(tree)]);
const forestPolicy = camp => FOREST_POLICIES[camp.forestPolicy] || FOREST_POLICIES.sustainable;

function* forestInRect(region, left, top, right, bottom) {
  if (!region) return;
  for (let y = Math.floor(top / FOREST_CELL); y <= Math.floor(bottom / FOREST_CELL); y++) {
    for (let x = Math.floor(left / FOREST_CELL); x <= Math.floor(right / FOREST_CELL); x++) {
      yield* region.cells.get(x + ':' + y) || [];
    }
  }
}

function addForestTree(region, art, point, mature = false) {
  const species = FOREST_SPECIES[art];
  const growMinutes = species.days * 1440;
  const maxWood = species.min + Math.floor(Math.random() * (species.max - species.min + 1));
  const tree = {
    id: ++forestSequence, art, x: point.x, y: point.y,
    width: (point.w || species.width) * (region.layout ? 1.4 + Math.random() * 0.4 : region.winter ? WINTER_TREE_SIZE : 1),
    bornAt: state.minutes - (mature ? growMinutes : 0), growMinutes, maxWood,
    resistance: 2 + species.tier, harvested: 0, reservedBy: null, pile: null,
  };
  const key = forestCell(tree.x, tree.y);
  if (!region.cells.has(key)) region.cells.set(key, new Set());
  region.cells.get(key).add(tree);
  region.count++;
  NAV_GRIDS.delete(region.mapId + ':' + region.mapSet);
  return tree;
}

function removeForestEntry(region, tree) {
  const key = forestCell(tree.x, tree.y);
  const cell = region.cells.get(key);
  cell.delete(tree);
  if (!cell.size) region.cells.delete(key);
}

function spawnForestTree(region, center = null, mature = false, species = null) {
  if (region.count >= region.cap) return false;
  for (let attempt = 0; attempt < 30; attempt++) {
    const grove = !center && region.layout ? pick(region.layout.groves) : null;
    const x = center ? center.x + (Math.random() - 0.5) * 48
      : grove ? grove[0] + (Math.random() - 0.5) * 31 : 6 + Math.random() * 88;
    const y = center ? center.y + (Math.random() - 0.5) * 56
      : grove ? grove[1] + (Math.random() - 0.5) * 44 : 6 + Math.random() * (region.maxY - 12);
    if (x < 4 || x > 96 || y < 6 || y > region.maxY - 4) continue;
    const art = species || pick(region.species);
    const point = { x, y };
    if (!forestCanGrow(region, point, art)) continue;
    addForestTree(region, art, point, mature);
    return true;
  }
  return false;
}

function initializeForest() {
  forestRegions.clear();
  forestAssignments.clear();
  forestSprites.forEach(sprite => sprite.remove());
  forestSprites.clear();
  forestSequence = 0;
  NAV_GRIDS.clear();
  const mapSets = isSingleMap() ? [currentMapSet] : [1, 2];
  for (const mapSet of mapSets) for (const mapId of isSingleMap() ? ['city'] : ['city', 'wilds']) {
    const wilds = mapId === 'wilds';
    const layoutKey = isSingleMap() ? 'tropicalone' : mapArt;
    const layout = TROPICAL_FOREST_LAYOUTS[layoutKey]?.[mapId];
    const winter = layoutKey === 7;
    const density = winter ? WINTER_FOREST_DENSITY : 1;
    const cap = layout ? (isSingleMap() ? 180 : wilds ? 136 : 108) : (wilds ? 100 : 65);
    const region = {
      layout, winter, corridors: FOREST_PAINTED_CORRIDORS[layoutKey]?.[mapId],
      mapId, mapSet, cells: new Map(), count: 0, cap: Math.round(cap * density),
      lastRegeneration: Math.floor(state.minutes / 1440),
      maxY: isSingleMap() ? 335 : 196,
      species: winter ? WINTER_FOREST_SPECIES : wilds
        ? ['rainforest', 'rainforest', 'rainforest', 'fig', 'fig', 'broadleaf', 'mangrove', 'royal-palm', 'coconut']
        : ['broadleaf', 'broadleaf', 'rainforest', 'rainforest', 'fig', 'mangrove', 'royal-palm', 'coconut'],
    };
    forestRegions.set(mapId + ':' + mapSet, region);
    for (const spot of SCATTER_TREES[mapArt]?.[mapId] || []) {
      if (forestCanGrow(region, spot, spot.art)) addForestTree(region, spot.art, spot, true);
    }
    if (winter) for (const species of region.species) spawnForestTree(region, null, true, species);
    const initialTrees = Math.round((layout ? (isSingleMap() ? 135 : wilds ? 105 : 84) : (wilds ? 38 : 24)) * density);
    for (let attempt = 0; attempt < initialTrees + 16 && region.count < initialTrees; attempt++) {
      spawnForestTree(region, null, true);
    }
  }
}

function renderScatterTrees() {
  const layer = $('#hero-layer');
  const world = $('#map-world');
  const scene = $('#map-scene');
  const region = forestRegion(currentMap, currentMapSet);
  if (!layer || !region || !world.offsetWidth || !world.offsetHeight) return;
  const { x, y } = cameraBounds();
  const zoom = ZOOM_LEVELS[camera.zoom];
  const left = x * camera.x / (world.offsetWidth * zoom) * 100;
  const top = y * camera.y / (world.offsetHeight * zoom) * WORLD_Y_UNITS;
  const right = left + scene.clientWidth / (world.offsetWidth * zoom) * 100;
  const bottom = top + scene.clientHeight / (world.offsetHeight * zoom) * WORLD_Y_UNITS;
  const visible = new Set();
  for (const tree of forestInRect(region, left - 12, top, right + 12, bottom + 58)) {
    if (tree.x < left - 12 || tree.x > right + 12 || tree.y < top || tree.y > bottom + 58) continue;
    visible.add(tree.id);
    let sprite = forestSprites.get(tree.id);
    if (!sprite || sprite.parentElement !== layer) {
      sprite = document.createElement('img');
      sprite.className = 'scatter-tree';
      if (region.winter) sprite.classList.add('winter-tree');
      sprite.alt = '';
      sprite.draggable = false;
      sprite.style.left = tree.x + '%';
      sprite.style.top = tree.y / WORLD_Y_UNITS * 100 + '%';
      sprite.style.zIndex = String(Math.round(tree.y * 10));
      layer.append(sprite);
      forestSprites.set(tree.id, sprite);
    }
    const pile = tree.pile !== null;
    const stage = forestStage(tree);
    const matureTropical = stage === 3 && region.layout;
    const treeArt = matureTropical
      ? (FOREST_ORIGINAL_CANOPIES.has(tree.art) ? 'public/art/forestry-v02/' + tree.art + '-mature.png' : 'public/art/scatter-trees/' + tree.art + '.png')
      : FOREST_ART_PATH + tree.art + '-' + FOREST_ART_STAGES[stage] + '.png';
    const source = pile ? 'public/art/icon-logs-photo-v01.png'
      : region.winter ? `public/art/forestry-winter-v01/${tree.art}-${FOREST_ART_STAGES[stage]}.png` : treeArt;
    if (sprite.dataset.source !== source) {
      sprite.dataset.source = source;
      sprite.src = source;
      sprite.style.width = (pile ? 2.5 : tree.width * (region.winter ? WINTER_GROWTH_SCALE[stage] : 1)) + '%';
      sprite.classList.toggle('forest-logs', pile);
    }
    sprite.title = pile ? format(tree.pile) + ' de madeira no chão' : (stage + 1) * 25 + '% de crescimento · ' + format(Math.max(0, forestYield(tree) - tree.harvested)) + ' de madeira disponível';
  }
  for (const [id, sprite] of forestSprites) if (!visible.has(id)) {
    sprite.remove();
    forestSprites.delete(id);
  }
}

function playForestImpact(tree, actor) {
  const sprite = forestSprites.get(tree.id);
  if (!sprite?.parentElement || !sprite.naturalWidth || options.trees === 0) return;
  const layer = sprite.parentElement;
  const falling = sprite.cloneNode();
  const direction = actor.x <= tree.x ? 1 : -1;
  const dust = document.createElement('img');
  const growth = (forestStage(tree) + 1) / 4;
  const distance = Math.min(13, tree.width * sprite.naturalHeight / sprite.naturalWidth * 0.6 * growth);
  falling.classList.add('forest-falling');
  falling.style.setProperty('--forest-fall-angle', direction * 76 + 'deg');
  dust.src = FOREST_ART_PATH + 'impact-dust.png';
  dust.alt = '';
  dust.draggable = false;
  dust.className = 'forest-impact-dust';
  dust.style.left = Math.max(0, Math.min(100, tree.x + direction * distance)) + '%';
  dust.style.top = sprite.style.top;
  dust.style.width = Math.max(2, tree.width * 0.65 * growth) + '%';
  dust.style.zIndex = sprite.style.zIndex;
  layer.append(falling, dust);
  falling.addEventListener('animationend', () => falling.remove(), { once: true });
  dust.addEventListener('animationend', () => dust.remove(), { once: true });
}

function forestTrunkAt(x, y, mapId, mapSet, radius = 0.8) {
  const dy = radius / Y_TO_X_SCALE;
  for (const tree of forestInRect(forestRegion(mapId, mapSet), x - radius, y - dy, x + radius, y + dy)) {
    if (tree.pile === null && forestDistance(tree, { x, y }) < radius) return true;
  }
  return false;
}

function movementBlockedByTerrain(actor, x1, y1, x2, y2) {
  const mapId = actor.mapId || 'city', mapSet = actor.mapSet || 1;
  if (movementBlockedByWater(actor, x1, y1, x2, y2)) return true;
  const distance = forestDistance({ x: x1, y: y1 }, { x: x2, y: y2 });
  const steps = Math.max(1, Math.ceil(distance / 0.6));
  if (forestTrunkAt(x1, y1, mapId, mapSet)) return false;
  for (let i = 1; i <= steps; i++) {
    if (forestTrunkAt(x1 + (x2 - x1) * i / steps, y1 + (y2 - y1) * i / steps, mapId, mapSet)) return true;
  }
  return false;
}

function focusActorOnMap(actorId) {
  const actor = findActor(actorId);
  if (!actor?.alive) return;
  const rosterTab = state.tab;
  if (!isSingleMap()) {
    const targetMap = actor.mapId === 'wilds' ? 'wilds' : 'city';
    const targetMapSet = actor.mapSet || state.mapSet || 1;
    if (targetMapSet !== currentMapSet) {
      currentMapSet = targetMapSet;
      state.mapSet = targetMapSet;
    }
    if (currentMap !== targetMap || currentMapSet !== Number($('#map-world').dataset.mapSet || 1)) switchMap(targetMap);
  }
  if (state.tab !== rosterTab) {
    state.tab = rosterTab;
    $$('.tab').forEach(tab => {
      const active = tab.dataset.tab === rosterTab;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderPanel();
  }
  state.selectedActor = actor.id;
  renderHeroes();
  const scene = $('#map-scene');
  const world = $('#map-world');
  const zoom = ZOOM_LEVELS[camera.zoom];
  const bounds = cameraBounds();
  const slackX = Math.max(0, (scene.clientWidth - world.offsetWidth * zoom) / 2);
  const slackY = Math.max(0, (scene.clientHeight - world.offsetHeight * zoom) / 2);
  const actorX = world.offsetWidth * (Number(actor.x) / 100) * zoom;
  const actorY = world.offsetHeight * (Number(actor.y) / WORLD_Y_UNITS / 100) * zoom;
  camera.x = bounds.x ? clampCamera((actorX + slackX - scene.clientWidth / 2) / bounds.x) : .5;
  camera.y = bounds.y ? clampCamera((actorY + slackY - scene.clientHeight / 2) / bounds.y) : 0;
  renderCamera();
}

function updateManorInventoryTrigger() {
  const trigger = $('#manor-inventory-trigger');
  if (trigger) trigger.hidden = currentMap !== 'city';
}

function openManorInventory() {
  if (!game.slot) {
    say('Carregue uma partida para abrir o inventário do Casarão.');
    return;
  }
  manorWindowView = 'inventory'; // o casarão sempre abre no Inventário
  renderManorWindow();
  $('#inventory-layer').hidden = false;
  $('#inventory-close')?.focus();
}

let manorWindowView = 'inventory';
let manorRoomSelected = 'hall';
let manorGridSnap = true;
const MANOR_ROOMS = [
  { id: 'hall', name: 'Salão Principal', purpose: 'Prestígio e liderança', cost: null },
  { id: 'bedroom', name: 'Quarto do Barão', purpose: 'Conforto e recuperação', cost: null },
  { id: 'library', name: 'Biblioteca', purpose: 'Conhecimento e pesquisa', cost: null },
  { id: 'hero-quarters', name: 'Aposentos dos Heróis', purpose: 'Descanso e recuperação', cost: { gold: 180, wood: 120, stone: 60 } },
  { id: 'war-room', name: 'Sala de Guerra', purpose: 'Estratégia militar', cost: { gold: 220, wood: 100, stone: 100 } },
  { id: 'office', name: 'Escritório Administrativo', purpose: 'Gestão econômica', cost: { gold: 200, wood: 140, stone: 50 } },
  { id: 'banquet', name: 'Sala de Banquetes', purpose: 'Alimentação e moral', cost: { gold: 240, wood: 150, stone: 80 } },
  { id: 'armory', name: 'Arsenal Privado', purpose: 'Preparação militar', cost: { gold: 260, wood: 80, stone: 160 } },
  { id: 'maps', name: 'Sala de Mapas', purpose: 'Exploração e logística', cost: { gold: 190, wood: 100, stone: 60 } },
  { id: 'treasury', name: 'Tesouraria', purpose: 'Administração financeira', cost: { gold: 300, wood: 90, stone: 180 } },
  { id: 'trophy', name: 'Salão de Troféus', purpose: 'Prestígio e reputação', cost: { gold: 220, wood: 100, stone: 120 } },
  { id: 'garden', name: 'Jardim Interno', purpose: 'Bem-estar e moral', cost: { gold: 160, wood: 80, stone: 90 } },
];
// Mobiliário do casarão: receitas consomem o estoque comum e as capacidades contam apenas quando instaladas.
const MANOR_FURNITURE = [
  { id: 'wood-box', name: 'Caixa de madeira', rooms: ['hall','bedroom','library','hero-quarters','office','banquet','armory','maps','treasury','trophy','garden'], storage: 25, recipe: { gold: 8, wood: 18 }, bonus: 'Armazenamento geral' },
  { id: 'simple-chest', name: 'Baú simples', rooms: ['hall','bedroom','library','hero-quarters','office','banquet','armory','maps','treasury','trophy'], storage: 50, recipe: { gold: 18, wood: 36 }, bonus: 'Armazenamento geral' },
  { id: 'reinforced-chest', name: 'Baú reforçado', rooms: ['hall','bedroom','library','hero-quarters','office','banquet','armory','maps','treasury','trophy'], storage: 100, recipe: { gold: 35, wood: 50, iron: 2 }, bonus: 'Armazenamento geral' },
  { id: 'iron-chest', name: 'Baú de ferro', rooms: ['hall','bedroom','library','hero-quarters','office','banquet','armory','maps','treasury','trophy'], storage: 150, recipe: { gold: 55, wood: 30, iron: 4 }, bonus: 'Armazenamento geral' },
  { id: 'storage-cabinet', name: 'Armário de armazenamento', rooms: ['hall','bedroom','library','hero-quarters','office','banquet','armory','maps','treasury','trophy'], storage: 200, recipe: { gold: 70, wood: 100, stone: 20 }, bonus: 'Armazenamento geral' },
  { id: 'material-shelf', name: 'Estante de armazenamento', rooms: ['library','office','armory','maps'], storage: 150, recipe: { gold: 45, wood: 80 }, bonus: 'Armazenamento de materiais' },
  { id: 'weapon-cabinet', name: 'Armário de armas', rooms: ['armory','hero-quarters'], storage: 50, recipe: { gold: 35, wood: 55, stone: 10 }, bonus: 'Armazenamento de armas' },
  { id: 'wardrobe', name: 'Guarda-roupa', rooms: ['bedroom','hero-quarters'], storage: 50, recipe: { gold: 25, wood: 65 }, bonus: 'Armazenamento de vestimentas' },
  { id: 'small-safe', name: 'Pequeno cofre', rooms: ['treasury','office'], goldStorage: 500, recipe: { gold: 90, wood: 20, iron: 6 }, bonus: 'Armazenamento de ouro' },
  { id: 'reinforced-safe', name: 'Cofre reforçado', rooms: ['treasury'], goldStorage: 2000, recipe: { gold: 180, wood: 30, iron: 12 }, bonus: 'Armazenamento de ouro' },
  { id: 'steel-vault', name: 'Grande cofre de aço', rooms: ['treasury'], goldStorage: 5000, recipe: { gold: 320, wood: 35, steel: 18 }, bonus: 'Armazenamento de ouro' },
  { id: 'cold-cabinet', name: 'Armário refrigerado por cristal', rooms: ['banquet','bedroom'], storage: 100, recipe: { gold: 100, wood: 70, iron: 3, ember: 1 }, bonus: 'Armazenamento de alimentos' },
  { id: 'throne', name: 'Trono de madeira', rooms: ['hall'], recipe: { gold: 45, wood: 80 }, attributes: { leadership: 2 }, bonus: '+2 Liderança' },
  { id: 'ornate-throne', name: 'Trono ornamentado', rooms: ['hall'], recipe: { gold: 120, wood: 100, stone: 45 }, attributes: { leadership: 5, prestige: 2 }, bonus: '+5 Liderança · +2 Prestígio' },
  { id: 'luxury-bed', name: 'Cama confortável', rooms: ['bedroom','hero-quarters'], recipe: { gold: 50, wood: 90 }, attributes: { comfort: 3 }, bonus: 'Recuperação e +3 Conforto' },
  { id: 'desk', name: 'Escrivaninha', rooms: ['office'], recipe: { gold: 35, wood: 70 }, attributes: { administration: 2 }, bonus: '+2 Administração' },
  { id: 'bookcase', name: 'Estante de livros', rooms: ['library'], recipe: { gold: 45, wood: 85 }, attributes: { knowledge: 2 }, bonus: '+2 Conhecimento' },
  { id: 'strategy-table', name: 'Mesa de estratégia', rooms: ['war-room'], recipe: { gold: 55, wood: 90 }, attributes: { strategy: 3 }, bonus: '+3 Estratégia' },
  { id: 'map-table', name: 'Mesa cartográfica', rooms: ['maps'], recipe: { gold: 50, wood: 85 }, attributes: { strategy: 2, administration: 1 }, bonus: '+2 Estratégia · +1 Administração' },
  { id: 'banquet-table', name: 'Mesa de banquetes', rooms: ['banquet'], recipe: { gold: 60, wood: 110 }, attributes: { moral: 3, comfort: 1 }, bonus: '+3 Moral · +1 Conforto' },
  { id: 'fireplace', name: 'Lareira', rooms: ['bedroom','hero-quarters','hall'], recipe: { gold: 40, stone: 65 }, attributes: { comfort: 2 }, bonus: '+2 Conforto' },
  { id: 'ornate-rug', name: 'Tapete ornamentado', rooms: ['hall','bedroom','library','hero-quarters','office','banquet','armory','maps','treasury','trophy','garden'], recipe: { gold: 30, wood: 20 }, attributes: { comfort: 3 }, bonus: '+3 Conforto' },
  { id: 'oil-painting', name: 'Pintura a óleo', rooms: ['hall','bedroom','library','hero-quarters','office','banquet','armory','maps','treasury','trophy'], recipe: { gold: 55, wood: 25 }, attributes: { prestige: 3 }, bonus: '+3 Prestígio' },
  { id: 'marble-statue', name: 'Estátua de mármore', rooms: ['hall','garden'], recipe: { gold: 80, marble: 75 }, attributes: { prestige: 5 }, bonus: '+5 Prestígio' },
  { id: 'monster-trophy', name: 'Cabeça de monstro empalhada', rooms: ['trophy'], attributes: { prestige: 2, strategy: 1 }, bonus: '+2 Prestígio · +1 Estratégia' },
  { id: 'crystal-case', name: 'Cristaleira', rooms: ['banquet'], recipe: { gold: 45, wood: 40, stone: 15 }, attributes: { comfort: 3 }, bonus: '+3 Conforto' },
  { id: 'musical-instrument', name: 'Instrumento musical', rooms: ['hall','banquet'], recipe: { gold: 60, wood: 45 }, attributes: { moral: 3 }, bonus: '+3 Moral' },
  { id: 'globe', name: 'Globo cartográfico', rooms: ['maps','library'], recipe: { gold: 55, wood: 35 }, attributes: { knowledge: 1, administration: 1 }, bonus: '+1 Conhecimento · +1 Administração' },
  { id: 'abacus', name: 'Ábaco', rooms: ['office'], recipe: { gold: 22, wood: 24 }, attributes: { administration: 2 }, bonus: '+2 Administração' },
  { id: 'clock', name: 'Relógio mecânico', rooms: ['office'], recipe: { gold: 65, wood: 20, iron: 5 }, attributes: { administration: 2 }, bonus: '+2 Administração' },
  { id: 'weapon-rack', name: 'Suporte de armas', rooms: ['armory'], recipe: { gold: 42, wood: 60, iron: 3 }, attributes: { strategy: 3 }, bonus: '+3 Estratégia' },
  { id: 'arcane-bookcase', name: 'Estante de tomos arcanos', rooms: ['library'], recipe: { gold: 78, wood: 65, ember: 2 }, attributes: { knowledge: 3 }, bonus: '+3 Conhecimento' },
  { id: 'mordavia-map', name: 'Mapa de Mordavia', rooms: ['maps'], recipe: { gold: 40, wood: 18 }, attributes: { strategy: 3 }, bonus: '+3 Estratégia' },
  { id: 'document-archive', name: 'Arquivo de documentos', rooms: ['office','treasury'], recipe: { gold: 35, wood: 42 }, attributes: { administration: 2 }, bonus: '+2 Administração' },
  { id: 'alchemy-bench', name: 'Bancada alquímica', rooms: ['library','office'], recipe: { gold: 75, wood: 50, ember: 2 }, attributes: { knowledge: 2, administration: 2 }, bonus: '+2 Conhecimento · +2 Administração' },
  { id: 'tapestry', name: 'Tapeçaria', rooms: ['hall','bedroom','hero-quarters','banquet'], recipe: { gold: 45, wood: 14, leatherStrip: 2 }, attributes: { moral: 3 }, bonus: '+3 Moral' },
  { id: 'hydra-skull', name: 'Crânio de hidra', rooms: ['trophy'], attributes: { prestige: 5 }, bonus: '+5 Prestígio' },
  { id: 'beast-fang', name: 'Presa de lobo mordaviano', rooms: ['trophy'], attributes: { prestige: 3, strategy: 3 }, bonus: '+3 Prestígio · +3 Estratégia' },
  { id: 'corrupt-crystal', name: 'Cristal arcano corrompido', rooms: ['trophy','library'], attributes: { knowledge: 3 }, bonus: '+3 Conhecimento' },
  { id: 'legendary-shell', name: 'Carapaça lendária', rooms: ['trophy'], attributes: { strategy: 3 }, bonus: '+3 Estratégia' },
  { id: 'commander-banner', name: 'Estandarte do comandante derrotado', rooms: ['trophy','war-room'], attributes: { leadership: 5 }, bonus: '+5 Liderança' },
  { id: 'mordavia-relic', name: 'Relíquia de Mordavia', rooms: ['trophy','library'], attributes: { knowledge: 5 }, bonus: '+5 Conhecimento' },

];
const MANOR_QUALITY = [
  { name: 'Rústico', multiplier: 1 }, { name: 'Comum', multiplier: 1.25 },
  { name: 'Refinado', multiplier: 1.5 }, { name: 'Superior', multiplier: 2 },
  { name: 'Luxuoso', multiplier: 2.5 }, { name: 'Obra-prima', multiplier: 3 },
];
const MANOR_ART = 'public/art/manor-furniture-v01/';
const MANOR_LARGE = new Set(['storage-cabinet', 'weapon-cabinet', 'wardrobe', 'steel-vault', 'cold-cabinet', 'luxury-bed', 'strategy-table', 'map-table', 'banquet-table', 'alchemy-bench']);
const MANOR_FLAT = new Set(['ornate-rug']);
const MANOR_ORDERS_CAPTION = { room: 'Construção', expansion: 'Ampliação', furniture: 'Fabricação' };
let manorPlacement = null;

const manorDefinition = id => MANOR_FURNITURE.find(item => item.id === id);
const manorTier = item => MANOR_QUALITY[item.tier || 0];
const manorFootprint = item => {
  const [width, height] = MANOR_LARGE.has(item.id) ? [19, 16] : MANOR_FLAT.has(item.id) ? [26, 19] : [12, 10];
  return item.rotation % 180 ? [height, width] : [width, height];
};
const manorRoomHeight = room => manorData().expandedRooms.includes(room) ? 145 : 100;
function manorBounds(item) {
  const [width, height] = manorFootprint(item);
  return { left: item.x - width / 2, right: item.x + width / 2, top: item.y - height / 2, bottom: item.y + height / 2 };
}

function manorPlacementValid(candidate, furniture, height) {
  const rect = manorBounds(candidate);
  if (rect.left < 3 || rect.right > 97 || rect.top < 5 || rect.bottom > height - 5) return false;
  const intersects = (a,b,padding = 0) => a.left < b.right + padding && a.right > b.left - padding &&
    a.top < b.bottom + padding && a.bottom > b.top - padding;
  if (MANOR_FLAT.has(candidate.id)) return true;
  if (intersects(rect, { left: 44, right: 56, top: height - 20, bottom: height })) return false;
  const others = furniture.filter(item => item.uid !== candidate.uid && item.room === candidate.room && !MANOR_FLAT.has(item.id)).map(manorBounds);
  if (others.some(other => intersects(rect, other, 1))) return false;
  const bounds = [...others, rect];
  const traversable = (x,y) => bounds.every(b => x < b.left - 1 || x > b.right + 1 || y < b.top - 1 || y > b.bottom + 1);
  const columns = 19, rows = Math.floor(height / 5) - 1;
  const queue = [[9,rows-1]];
  const seen = new Set([9 + (rows-1) * columns]);
  for (let index = 0; index < queue.length; index++) {
    const [col,row] = queue[index];
    for (const [c,r] of [[col-1,row],[col+1,row],[col,row-1],[col,row+1]]) {
      const key = c + r * columns;
      if (c < 0 || c >= columns || r < 0 || r >= rows || seen.has(key) || !traversable(5+c*5,5+r*5)) continue;
      seen.add(key); queue.push([c,r]);
    }
  }
  return bounds.every(b => queue.some(([c,r]) => {
    const x = 5+c*5, y = 5+r*5;
    return Math.hypot(Math.max(b.left-x, x-b.right, 0), Math.max(b.top-y, y-b.bottom, 0)) <= 8;
  }));
}

const canWorkManorProject = worker => worker.alive && !worker.workplace && worker.buildSite == null &&
  !worker.manorJob && !worker.carrying && !worker.forestWood && (!worker.profession || ['builder','carpenter','blacksmith'].includes(worker.profession)) &&
  !(worker.drinkUntil > state.minutes);

function advanceManorProjects(minutes) {
  const manor = manorData();
  const order = manor.orders[0];
  if (!order || !isDone(manor)) return;
  const assigned = state.workers.find(worker => worker.id === order.workerId);
  const worker = assigned && canWorkManorProject(assigned) ? assigned : state.workers.find(canWorkManorProject);
  order.workerId = worker?.id;
  updateManorOrderStatus();
  if (!worker || (worker.mapId || 'city') !== 'city' || !isAt(worker, MANOR_DOOR) ||
      worker.route?.length || worker.finalPoint || worker.drinkUntil > state.minutes) return;
  order.remaining -= minutes * (1 + gearBonus(worker, 'build'));
  updateManorOrderStatus();
  if (order.remaining > 0) return;
  manor.orders.shift();
  if (order.kind === 'furniture') manor.furnitureInventory.push({ id: order.id, tier: order.tier });
  if (order.kind === 'room') manor.rooms.push(order.id);
  if (order.kind === 'expansion') manor.expandedRooms.push(order.id);
  worker.wait = 0; worker.actionTime = 0;
  say(order.name + ' · concluído.');
  if (!$('#inventory-layer').hidden && manorWindowView === 'customize') renderManorCustomization();
}

function manorProjectRoutine(actor) {
  const order = manorData().orders[0];
  if (order?.workerId !== actor.id || !canWorkManorProject(actor) || !isDone(MANOR())) return false;
  actor.task = MANOR_ORDERS_CAPTION[order.kind] + ' · ' + order.name;
  actor.headingToWork = false;
  if (travelToMap(actor, 'city', actor.mapSet || 1)) return true;
  if (!isAt(actor, MANOR_DOOR)) walkTo(actor, MANOR_DOOR);
  else { actor.wait = 2; actor.actionTime = 2; actor.actionClock = 0; }
  return true;
}

function manorFurnitureArt(item, className = '') {
  const style = ' class="' + className + ' manor-finish-' + (item.tier || 0) + '"';
  return '<img' + style + ' src="' + MANOR_ART + item.id + '.png" alt="" draggable="false">';
}

function manorData() {
  const manor = MANOR();
  if (!Array.isArray(manor.rooms)) manor.rooms = ['hall', 'bedroom', 'library'];
  if (!Array.isArray(manor.furniture)) manor.furniture = [];
  if (!Array.isArray(manor.furnitureInventory)) manor.furnitureInventory = [];
  manor.orders ||= [];
  manor.expandedRooms ||= [];
  manor.nextFurnitureId ||= 0;
  return manor;
}
function manorFurnitureCapacity() { return manorData().furniture.reduce((sum, item) => {
  const def = manorDefinition(item.id);
  return sum + (def?.goldStorage ? 0 : def?.storage || 0);
}, 0); }
const manorGoldCapacity = () => manorData().furniture.reduce((sum, item) => sum + (manorDefinition(item.id)?.goldStorage || 0), 0);
function manorTotals(room = null) {
  const diminishing = [1, .5, .25, .1, 0];
  const uses = new Map();
  const total = {};
  manorData().furniture.filter(item => !room || item.room === room)
    .sort((a,b) => (b.tier || 0) - (a.tier || 0)).forEach(item => {
    const key = `${item.room}:${item.id}`;
    const index = uses.get(key) || 0;
    uses.set(key, index + 1);
    const efficiency = diminishing[Math.min(index, diminishing.length - 1)];
    Object.entries(manorDefinition(item.id)?.attributes || {}).forEach(([attribute, value]) => {
      total[attribute] = (total[attribute] || 0) + value * efficiency * manorTier(item).multiplier;
    });
  });
  return total;
}
const manorBonusMultiplier = key => 1 + Math.max(0, manorTotals()[key] || 0) / 100;
function renderManorWindow() {
  if (manorWindowView === 'inventory') return renderManorInventory();
  renderManorCustomization();
}

const MANOR_VISITS = {
  bedroom: { name: 'Descansar', key: 'comfort' },
  'hero-quarters': { name: 'Descansar', key: 'comfort' },
  library: { name: 'Estudar', key: 'knowledge' },
  'war-room': { name: 'Treinar', key: 'strategy' },
  armory: { name: 'Treinar', key: 'strategy' },
  banquet: { name: 'Fazer uma refeição', key: 'moral' },
};
function assignManorVisit(heroId, room) {
  const hero = state.heroes.find(actor => String(actor.id) === heroId && actor.alive);
  const visit = MANOR_VISITS[room];
  if (!hero || !visit || !(manorTotals(room)[visit.key] > 0) || hero.bountyId || hero.respondTo || hero.combatTarget) return;
  hero.manorVisit = { room, remaining: 60 };
  hero.route = []; hero.finalPoint = null; hero.wait = 0;
  renderManorCustomization();
}
function manorVisitReady(hero) {
  return hero.alive && hero.manorVisit && !hero.foodOrder && !hero.respondTo && !hero.combatTarget && !(hero.calm > 0) && isDone(MANOR());
}
function manorHeroRoutine(hero) {
  if (!manorVisitReady(hero)) return false;
  hero.task = MANOR_VISITS[hero.manorVisit.room].name + ' no Casarão';
  if (travelToMap(hero, 'city', hero.mapSet || 1)) return true;
  if (!isAt(hero, MANOR_DOOR)) walkTo(hero, MANOR_DOOR);
  else hero.wait = 1;
  return true;
}
function advanceManorVisits(minutes) {
  for (const hero of state.heroes) {
    if (!manorVisitReady(hero) || (hero.mapId || 'city') !== 'city' || !isAt(hero, MANOR_DOOR) || hero.route?.length || hero.finalPoint) continue;
    const visit = hero.manorVisit;
    const kind = MANOR_VISITS[visit.room].key;
    const value = manorTotals(visit.room)[kind] || 0;
    if (!value) { hero.manorVisit = null; continue; }
    if (kind === 'comfort') hero.hp = Math.min(maxHpOf(hero), hpOf(hero) + maxHpOf(hero) * .03 * minutes * value / 20);
    if (kind === 'moral') {
      const food = Object.keys(HERO_FOOD).filter(id => FOOD_TYPES.some(item => item.id === id && !item.raw) && stockOf(id) >= 1)
        .sort((a,b) => HERO_FOOD[b].satiety-HERO_FOOD[a].satiety)[0];
      if (!food) { say('O banquete precisa de comida no depósito.'); hero.manorVisit = null; continue; }
      changeCommodity(food,-1);
      hero.satiety = Math.min(100, heroSatiety(hero) + HERO_FOOD[food].satiety * (1 + value / 100));
      hero.lastMeal = food;
      hero.manorVisit = null;
      continue;
    }
    visit.remaining -= minutes;
    if (visit.remaining > 0 && (kind !== 'comfort' || hpOf(hero) < maxHpOf(hero))) continue;
    if (kind === 'knowledge' || kind === 'strategy') gainActorXp(hero, 10 * (1 + value / 100));
    hero.manorVisit = null;
  }
}

const MANOR_TROPHY_SOURCES = { wolf: 'beast-fang', nekomata: 'corrupt-crystal', troll: 'monster-trophy', hydra: 'hydra-skull',
  'legendary-shell-beast': 'legendary-shell', commander: 'commander-banner', 'mordavia-guardian': 'mordavia-relic' };
function awardManorTrophy(victim, killer) {
  const id = MANOR_TROPHY_SOURCES[victim.kind];
  if (!id || !killer || !state.heroes.includes(killer)) return;
  const manor = manorData();
  manor.trophies ||= [];
  if (manor.trophies.includes(id)) return;
  manor.trophies.push(id);
  manor.furnitureInventory.push({ id, tier: 0, owner: killer.id });
  say(killer.name + ' trouxe um troféu ao Casarão · ' + manorDefinition(id).name);
}

let manorQualitySelected = 0;
function manorCraftDuration(item, tier) {
  return 30 + Math.ceil(Object.values(item.recipe).reduce((sum, qty) => sum + qty, 0) / 4) + tier * 20;
}
function manorRecipeCost(item, tier) {
  return Object.fromEntries(Object.entries(item.recipe).map(([id, qty]) => [id, Math.ceil(qty * (1 + tier * .25))]));
}
function manorCostLabel(recipe) {
  const extras = Object.entries(recipe).filter(([id]) => !['gold','wood','stone'].includes(id));
  return costHTML(recipe.gold || 0, recipe.wood || 0, recipe.stone || 0) +
    extras.map(([id, qty]) => ' · ' + format(qty) + ' ' + (id === 'marble' ? 'Mármore' : workshopName(id))).join('');
}
function manorTransferGold(deposit) {
  const manor = manorData();
  const qty = deposit ? Math.min(state.gold, manorGoldCapacity() - (manor.protectedGold || 0)) : (manor.protectedGold || 0);
  if (qty <= 0) return;
  const movement = deposit ? qty : -qty;
  manor.protectedGold = money((manor.protectedGold || 0) + movement);
  state.gold = money(state.gold - movement);
  updateHud(); renderManorCustomization();
}
function renderManorCustomization() {
  const container = $('#inventory-content');
  const manor = manorData();
  const selectedRoom = MANOR_ROOMS.find(room => room.id === manorRoomSelected && manor.rooms.includes(room.id)) || MANOR_ROOMS[0];
  manorRoomSelected = selectedRoom.id;
  const objects = manor.furniture.filter(item => item.room === selectedRoom.id);
  const roomButtons = MANOR_ROOMS.filter(item => manor.rooms.includes(item.id)).map(room =>
    `<button class="manor-room-tab${room === selectedRoom ? ' active' : ''}" data-manor-room="${room.id}" type="button">${room.name}</button>`).join('');
  const roomExpansion = MANOR_ROOMS.filter(item => item.cost && !manor.rooms.includes(item.id) &&
    !manor.orders.some(order => order.kind === 'room' && order.id === item.id)).map(item =>
    `<button class="manor-room-build" data-manor-build-room="${item.id}" type="button"><b>Construir ${item.name}</b><small>${manorCostLabel(item.cost)} · 240 min</small></button>`).join('');
  const canExpand = !manor.expandedRooms.includes(selectedRoom.id) && !manor.orders.some(order => order.kind === 'expansion' && order.id === selectedRoom.id);
  const placed = objects.map(item => {
    const def = manorDefinition(item.id);
    if (!def) return '';
    return `<button class="manor-placed-object" data-manor-object="${item.uid}" type="button"
      style="--object-width:${manorFootprint({...item, rotation: 0})[0]}%;--object-rotation:${item.rotation || 0}deg"
      aria-label="${def.name}" title="${def.name} · ${manorTier(item).name} · ${def.bonus || ''}">
      ${manorFurnitureArt(item)}
      ${MANOR_FLAT.has(item.id) ? `<i data-manor-rotate="${item.uid}" title="Girar">↻</i>` : ''}
      <i data-manor-remove="${item.uid}" title="Guardar">×</i></button>`;
  }).join('');
  const tier = manorQualitySelected;
  const available = MANOR_FURNITURE.filter(item => item.recipe && item.rooms.includes(selectedRoom.id));
  const catalog = available.map(item => `<article class="manor-catalog-card">${manorFurnitureArt({ id:item.id, tier }, 'manor-catalog-image')}
    <div><b>${item.name}</b><small>${item.bonus || 'Decoração'}${item.storage || item.goldStorage ? ' · +' + format(item.storage || item.goldStorage) : ''}</small></div>
    <button type="button" data-manor-buy="${item.id}">Fabricar<br><small>${manorCostLabel(manorRecipeCost(item,tier))} · ${manorCraftDuration(item,tier)} min</small></button></article>`).join('');
  const stash = manor.furnitureInventory.map((entry,index) => {
    const item = manorDefinition(entry.id);
    if (!item || !item.rooms.includes(selectedRoom.id)) return '';
    return `<button type="button" class="manor-stash-item" data-manor-install="${index}">${manorFurnitureArt(entry)}${item.name}<small>${manorTier(entry).name}</small></button>`;
  }).join('');
  const visit = MANOR_VISITS[selectedRoom.id];
  const canVisit = visit && manorTotals(selectedRoom.id)[visit.key] > 0;
  const visitors = state.heroes.filter(hero => hero.alive && hero.manorVisit?.room === selectedRoom.id);
  const visitControl = canVisit ? `<label>${visit.name}<select data-manor-visit><option value="">Escolher herói</option>${state.heroes.filter(hero => hero.alive && !hero.bountyId && !hero.combatTarget && !hero.respondTo).map(hero => `<option value="${hero.id}">${hero.name}</option>`).join('')}</select></label>` : '';
  const occupants = visitors.map(hero => `<span>${actorPortraitHTML(hero, 'manor-visitor-art', true)}${hero.name}</span>`).join('');
  const totals = manorTotals();
  const stats = [['Conforto','comfort'],['Prestígio','prestige'],['Conhecimento','knowledge'],['Administração','administration'],
    ['Estratégia','strategy'],['Moral','moral'],['Liderança','leadership']].map(([label,key]) => `<span>${label}<b>${format(totals[key] || 0)}</b></span>`).join('');
  const ghost = manorPlacement ? `<span class="manor-placed-object manor-preview" data-manor-preview hidden
    style="--object-width:${manorFootprint(manorPlacement)[0]}%">${manorFurnitureArt(manorPlacement)}</span>` : '';
  container.innerHTML = `<header class="inventory-head"><div><h2>Interior do Casarão</h2></div><button type="button" class="inventory-close" id="inventory-close" aria-label="Fechar casarão">×</button></header>
    <nav class="manor-window-tabs"><button type="button" data-manor-view="inventory">Inventário</button><button type="button" data-manor-view="customize" class="active">Personalizar</button></nav>
    <div class="manor-room-tabs">${roomButtons}</div><div class="manor-layout"><section class="manor-room-panel">
    <div class="manor-room-heading"><div><h3>${selectedRoom.name}</h3><p>${manorPlacement ? 'Clique ou toque num espaço livre para instalar.' : selectedRoom.purpose}</p></div>
    <label><input type="checkbox" data-manor-grid ${manorGridSnap ? 'checked' : ''}> Encaixe em grade</label></div>
    <div class="manor-floor${manorGridSnap ? ' manor-grid' : ''}" style="--manor-height:${manorRoomHeight(selectedRoom.id)};--manor-grid-row:${500 / manorRoomHeight(selectedRoom.id)}%" data-manor-floor>${placed}${ghost}</div>
    ${manorPlacement ? '<button type="button" data-manor-cancel>Cancelar instalação</button>' : ''}
    ${visitControl}<div class="manor-room-occupants">${occupants}</div>
    <div class="manor-storage-summary"><b>Depósito geral</b><strong>${format(storedUnits())} / ${format(storageCap())}</strong><small>Móveis instalados somam +${format(manorFurnitureCapacity())} unidades</small></div>
    <div class="manor-storage-summary"><b>Ouro guardado nos cofres</b><strong>${format(manor.protectedGold || 0)} / ${format(manorGoldCapacity())}</strong>
    <div><button type="button" data-manor-deposit>Guardar ouro</button> <button type="button" data-manor-withdraw>Retirar ouro</button></div></div>
    <div class="manor-stats">${stats}</div><h3 class="manor-subtitle">Móveis disponíveis neste cômodo</h3><div class="manor-stash">${stash || '<small>Nenhum móvel disponível.</small>'}</div>
    <h3 class="manor-subtitle">Obras</h3><div class="manor-room-build-list">${canExpand ? `<button class="manor-room-build" data-manor-expand type="button"><b>Ampliar ${selectedRoom.name}</b><small>${manorCostLabel({gold:80,wood:90,stone:70})} · 180 min</small></button>` : ''}${roomExpansion}</div></section>
    <aside class="manor-catalog"><h3>Fabricar para ${selectedRoom.name}</h3><label>Qualidade <select data-manor-quality>${MANOR_QUALITY.map((quality,index) => `<option value="${index}" ${index === tier ? 'selected' : ''}>${quality.name} · ${quality.multiplier.toLocaleString('pt-BR')}×</option>`).join('')}</select></label>
    <div class="manor-order-queue" data-manor-order-queue aria-live="polite"></div>${catalog || '<small>Nenhum móvel fabricável para este cômodo.</small>'}</aside></div>`;
  updateManorOrderStatus();
  $('#inventory-close').addEventListener('click', closeManorInventory);
  const floor = container.querySelector('[data-manor-floor]');
  const preview = container.querySelector('[data-manor-preview]');
  if (preview) {
    floor.addEventListener('pointermove', event => {
      const candidate = manorPointerPosition(event, floor, manorPlacement);
      preview.hidden = false;
      manorObjectPosition(preview, candidate);
      preview.style.translate = MANOR_FLAT.has(candidate.id) ? '-50% -50%' : '-50% -84%';
      preview.classList.toggle('manor-invalid', !manorPlacementValid(candidate, manor.furniture, manorRoomHeight(candidate.room)));
    });
    floor.addEventListener('click', event => {
      const candidate = manorPointerPosition(event, floor, manorPlacement);
      if (!manorCommitPlacement(candidate)) say('Deixe espaço para o móvel e mantenha o acesso livre.');
    });
    container.querySelector('[data-manor-cancel]').addEventListener('click', () => { manorPlacement = null; renderManorCustomization(); });
  }
  container.querySelector('[data-manor-grid]').addEventListener('change', event => {
    manorGridSnap = event.target.checked; floor.classList.toggle('manor-grid', manorGridSnap);
  });
  container.querySelector('[data-manor-visit]')?.addEventListener('change', event => assignManorVisit(event.target.value, selectedRoom.id));
  container.querySelector('[data-manor-quality]').addEventListener('change', event => { manorQualitySelected = Number(event.target.value); renderManorCustomization(); });
  container.querySelector('[data-manor-deposit]').addEventListener('click', () => manorTransferGold(true));
  container.querySelector('[data-manor-withdraw]').addEventListener('click', () => manorTransferGold(false));
  container.querySelector('[data-manor-expand]')?.addEventListener('click', () => manorBuildRoom(selectedRoom.id, true));
  container.querySelectorAll('[data-manor-room]').forEach(button => button.addEventListener('click', () => { manorPlacement = null; manorRoomSelected = button.dataset.manorRoom; renderManorCustomization(); }));
  container.querySelectorAll('[data-manor-view]').forEach(button => button.addEventListener('click', () => { manorPlacement = null; manorWindowView = button.dataset.manorView; renderManorWindow(); }));
  container.querySelectorAll('[data-manor-buy]').forEach(button => button.addEventListener('click', () => manorBuyFurniture(button.dataset.manorBuy, tier)));
  container.querySelectorAll('[data-manor-install]').forEach(button => button.addEventListener('click', () => manorInstallFurniture(Number(button.dataset.manorInstall))));
  container.querySelectorAll('[data-manor-build-room]').forEach(button => button.addEventListener('click', () => manorBuildRoom(button.dataset.manorBuildRoom)));
  container.querySelectorAll('[data-manor-rotate]').forEach(button => button.addEventListener('click', event => { event.stopPropagation(); manorRotateFurniture(button.dataset.manorRotate); }));
  container.querySelectorAll('[data-manor-remove]').forEach(button => button.addEventListener('click', event => { event.stopPropagation(); manorRemoveFurniture(button.dataset.manorRemove); }));
  container.querySelectorAll('[data-manor-object]').forEach(button => {
    manorObjectPosition(button, objects.find(item => item.uid === button.dataset.manorObject));
    initManorObjectDrag(button);
  });
}
function updateManorOrderStatus() {
  const queue = $('[data-manor-order-queue]');
  if (!queue || $('#inventory-layer').hidden) return;
  const orders = manorData().orders;
  const first = orders[0];
  const worker = first && state.workers.find(item => item.id === first.workerId);
  const text = first ? first.name + ' · ' + Math.ceil(first.remaining) + ' min de trabalho · ' +
    (worker?.name || 'aguardando trabalhador livre') + (orders.length > 1 ? ' · +' + (orders.length - 1) + ' na fila' : '') : '';
  if (queue.textContent !== text) queue.textContent = text;
}
function manorPay(recipe) {
  if ((state.gold || 0) < (recipe.gold || 0) || (state.timber || 0) < (recipe.wood || 0) || (state.stone || 0) < (recipe.stone || 0)) {
    showConstructionWarning('Customização do Casarão', constructionCostShortfall({ gold: recipe.gold || 0, wood: recipe.wood || 0, stone: recipe.stone || 0 }));
    return false;
  }
  if ((recipe.marble || 0) > (state.marble || 0)) { say('Falta mármore para fabricar este móvel.'); return false; }
  const materials = Object.fromEntries(Object.entries(recipe).filter(([id]) => !['gold','wood','stone','marble'].includes(id)));
  if (!reserveWeaponMaterials(materials)) { say('Faltam materiais para esta obra ou móvel.'); return false; }
  state.gold -= recipe.gold || 0; state.timber -= recipe.wood || 0; state.stone -= recipe.stone || 0;
  state.marble = (state.marble || 0) - (recipe.marble || 0);
  updateHud();
  return true;
}
function manorBuyFurniture(id, tier = 0) {
  const item = manorDefinition(id);
  const quality = MANOR_QUALITY[tier];
  if (!item?.recipe || !quality || !item.rooms.includes(manorRoomSelected)) return;
  const recipe = manorRecipeCost(item, tier);
  if (!manorPay(recipe)) return;
  manorData().orders.push({ kind: 'furniture', id, tier, name: item.name, remaining: manorCraftDuration(item, tier) });
  renderManorCustomization();
}
function manorBuildRoom(id, expand = false) {
  const manor = manorData();
  const room = MANOR_ROOMS.find(entry => entry.id === id);
  if (!room || manor.orders.some(order => order.id === id && order.kind !== 'furniture')) return;
  if (expand ? !manor.rooms.includes(id) || manor.expandedRooms.includes(id) : !room.cost || manor.rooms.includes(id)) return;
  const cost = expand ? { gold: 80, wood: 90, stone: 70 } : room.cost;
  if (!manorPay(cost)) return;
  manor.orders.push({ kind: expand ? 'expansion' : 'room', id, name: room.name, remaining: expand ? 180 : 240 });
  renderManorCustomization();
}
function manorInstallFurniture(index) {
  const entry = manorData().furnitureInventory[index];
  const def = entry && manorDefinition(entry.id);
  if (!def || !def.rooms.includes(manorRoomSelected)) return;
  manorPlacement = { index, id: entry.id, tier: entry.tier, room: manorRoomSelected, rotation: 0 };
  renderManorCustomization();
}
function manorCommitPlacement(candidate) {
  const manor = manorData();
  const item = manor.furnitureInventory[candidate.index];
  if (!manorPlacement || !item || item.id !== candidate.id || item.tier !== candidate.tier ||
    !manorPlacementValid(candidate, manor.furniture, manorRoomHeight(candidate.room))) return false;
  manor.furnitureInventory.splice(candidate.index, 1);
  const { id, tier, x, y, room, rotation } = candidate;
  manor.furniture.push({ uid: 'manor-item-' + ++manor.nextFurnitureId, id, tier, x, y, room, rotation, owner: item.owner || 'manor' });
  manorPlacement = null;
  updateHud(); renderManorCustomization();
  return true;
}
function manorRemoveFurniture(uid) {
  const manor = manorData();
  const index = manor.furniture.findIndex(item => item.uid === uid);
  if (index < 0) return;
  const item = manor.furniture[index];
  const def = manorDefinition(item.id);
  if (def.goldStorage && (manor.protectedGold || 0) > manorGoldCapacity() - def.goldStorage) {
    say('Retire ouro do cofre antes de guardar este móvel.'); return;
  }
  if (def.storage && storedUnits() > storageCap() - def.storage + 1e-6) {
    say('Não é possível guardar o móvel: libere espaço no depósito primeiro.');
    return;
  }
  manor.furnitureInventory.push({ id: item.id, tier: item.tier, owner: item.owner });
  manor.furniture.splice(index, 1);
  updateHud(); renderManorCustomization();
}
function manorRotateFurniture(uid) {
  const manor = manorData();
  const item = manor.furniture.find(entry => entry.uid === uid);
  if (!item || !MANOR_FLAT.has(item.id)) return;
  const candidate = { ...item, rotation: (item.rotation + 90) % 360 };
  if (manorPlacementValid(candidate, manor.furniture, manorRoomHeight(item.room))) item.rotation = candidate.rotation;
  renderManorCustomization();
}
function manorPointerPosition(event, floor, item) {
  const rect = floor.getBoundingClientRect();
  const height = manorRoomHeight(item.room);
  const snap = value => manorGridSnap ? Math.round(value / 5) * 5 : value;
  return { ...item, x: snap((event.clientX - rect.left) / rect.width * 100),
    y: snap((event.clientY - rect.top) / rect.height * height) };
}
function manorObjectPosition(button, item) {
  button.style.setProperty('--object-x', item.x + '%');
  button.style.setProperty('--object-y', item.y / manorRoomHeight(item.room) * 100 + '%');
  button.style.zIndex = String((MANOR_FLAT.has(item.id) ? 0 : 100) + Math.round(item.y));
}
function initManorObjectDrag(button) {
  button.addEventListener('pointerdown', event => {
    if (event.button !== 0 || manorPlacement || event.target.closest('[data-manor-rotate],[data-manor-remove]')) return;
    const floor = button.closest('[data-manor-floor]');
    const manor = manorData();
    const item = manor.furniture.find(entry => entry.uid === button.dataset.manorObject);
    if (!item) return;
    button.setPointerCapture(event.pointerId);
    const original = { ...item };
    const origin = manorPointerPosition(event, floor, item);
    let candidate = { ...item };
    const move = moveEvent => {
      const point = manorPointerPosition(moveEvent, floor, original);
      candidate = { ...item, x: original.x + point.x - origin.x, y: original.y + point.y - origin.y };
      manorObjectPosition(button, candidate);
      button.classList.toggle('manor-invalid', !manorPlacementValid(candidate, manor.furniture, manorRoomHeight(item.room)));
    };
    const done = endEvent => {
      button.removeEventListener('pointermove', move);
      button.removeEventListener('pointerup', done);
      button.removeEventListener('pointercancel', done);
      if (endEvent.type === 'pointerup' && manorPlacementValid(candidate, manor.furniture, manorRoomHeight(item.room))) Object.assign(item, candidate);
      manorObjectPosition(button, item);
      button.classList.remove('manor-invalid');
    };
    button.addEventListener('pointermove', move);
    button.addEventListener('pointerup', done);
    button.addEventListener('pointercancel', done);
  });
}

function inventorySection(title, rows) {
  return `<section class="inventory-section"><h3>${title}</h3>${rows.length ? `<div class="inventory-rows">${[...rows].sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')).map(([name, amount, source, shown, icon]) => `<div class="inventory-row${amount > 0 ? '' : ' empty'}"><span class="inventory-item-label">${icon ? icon.startsWith('material:') ? materialIconHTML(icon.slice(9), 'inventory-item-icon') : `<img class="inventory-item-icon" src="${icon}" alt="" aria-hidden="true" loading="lazy" decoding="async">` : ''}<b>${name}</b></span><strong>${shown ?? format(amount)}</strong><small>${source}</small></div>`).join('')}</div>` : '<p class="inventory-empty">Nada guardado.</p>'}</section>`;
}
const inventoryFoodIcon = id => {
  const marketIcons = { wheat: 'icon-market-wheat-photo-v01.png', flour: 'icon-market-flour-photo-v01.png', garlic: 'icon-market-garlic-photo-v01.png', bacon: 'icon-market-bacon-photo-v01.png', eggs: 'icon-market-eggs-photo-v01.png', milk: 'icon-market-milk-photo-v01.png' };
  if (marketIcons[id]) return `public/art/${marketIcons[id]}`;
  const food = FOOD_TYPES.find(item => item.id === id);
  return food ? `public/art/${foodIcon(food)}` : 'public/art/icon-provisions-photo-v01.png';
};
const inventoryWorkshopIcon = id => {
  const exact = EQUIPMENT_ITEM_ICONS[id];
  if (exact) return exact;
  if (id === 'ember') return 'public/art/icon-ember-photo-v01.png';
  if (id === 'charcoal' || /Log|Blank|Stave|timber/i.test(id)) return 'public/art/icon-logs-photo-v01.png';
  if (METAL_STOCK.includes(id)) return `material:${id}`;
  return 'public/art/icon-provisions-photo-v01.png';
};
function renderManorInventory() {
  const container = $('#inventory-content');
  const keepScroll = container.scrollTop;
  const focused = document.activeElement;
  const focusedJob = container.contains(focused) ? focused?.dataset?.manorJob : null;
  const keepCloseFocus = focused?.id === 'inventory-close';
  const used = storedUnits();
  const items = (state.items || []).map(id => { const item = craftedWeapon(id); const icon = item && (EQUIPMENT_ITEM_ICONS[item.iconKey] || EQUIPMENT_ITEM_ICONS[item.catalogKey]) || 'public/art/icon-metal-photo-v01.png'; return [item?.name || String(id), 1, item ? `Forjada · ${WEAPON_MATERIAL_LABELS[item.materialId]} · estrutura ${formatMass(item.structuralCondition)}/${formatMass(item.structuralMax)}${item.sharp ? ` · gume ${formatMass(item.edgeCondition)}/${formatMass(item.edgeMax)}` : ''}` : 'Arma ou item', undefined, icon]; });
  const foodRows = FOOD_TYPES.map(food => [food.name, state.food?.[food.id] || 0, food.raw ? 'Matéria-prima' : food.baked || food.meat ? 'Produzido no domínio' : 'Provisão', undefined, inventoryFoodIcon(food.id)]);
  const metalRows = METAL_STOCK.map(id => {
    const lots = (state.oreLots || []).filter(lot => lot.id === id && lot.quantityKg > 1e-6);
    const source = ORE_STOCK.has(id) ? (lots.length ? lots.map(lot => `${oreName(lot.mineral)} · ${formatMass(lot.quantityKg)} kg · ${lot.gradePpm} ppm · veio ${lot.seamId || 'local'}`).join(' / ') : 'Rocha ou achado entregue do posto') : 'Metal manufaturado';
    return [METAL_NAMES[id], state.metals?.[id] || 0, source, formatMetalAmount(id, state.metals?.[id] || 0), `material:${id}`];
  });
  const remainsRows = [...REMAINS_GRADES.map(grade => [`Dead Remains ${grade.id}`, state.remains?.[grade.id] || 0, 'Guardado · matéria-prima do Laboratório de Ember', undefined, remainsImage(grade.id)]), ['Nekomata Remains · covil', state.remains?.nekomata || 0, 'Guardado · material especial', undefined, remainsImage('nekomata')], ['Nekomata Remains · individual', state.remains?.nekomataWild || 0, 'Guardado · material especial', undefined, remainsImage('nekomataWild')]];
  const workRows = state.buildings.filter(isDone).flatMap(building => {
    const name = buildingName(building);
    const crew = state.workers.filter(worker => worker.alive && worker.buildSite == null && (worker.workplace ? worker.workplace.site : worker.jobSite) === building.site).length;
    if (building.type === 'farm') {
      const type = farmType(building.produce);
      const rows = [[`${foodName(farmFoodId(building))} · ${name}`, building.stock || 0, `Colhido · esperando transporte · ${crew} trabalhador${crew === 1 ? '' : 'es'} · produção ${rateNumber(farmOutput(building) * (1 + crewWork(building)))}/s`, undefined, inventoryFoodIcon(farmFoodId(building))]];
      if (type.secondary) rows.push([`${foodName(type.secondary)} · ${name}`, building.secondaryStock || 0, `Produção animal · esperando transporte · ${rateNumber(farmSecondaryRate(building) * (1 + crewWork(building)))}/s`, undefined, inventoryFoodIcon(type.secondary)]);
      return rows;
    }
    if (building.type === 'mill') return [['Trigo · Moinho', building.input || 0, `Aguardando moagem · ${crew} trabalhador${crew === 1 ? '' : 'es'} no Moinho · capacidade ${rateNumber(millRate(building) * (1 + crewWork(building)))}/s`, undefined, inventoryFoodIcon('wheat')], ['Farinha · Moinho', building.stock || 0, `Moída · aguardando transporte · capacidade ${rateNumber(millRate(building) * (1 + crewWork(building)))}/s`, undefined, inventoryFoodIcon('flour')]];
    if (building.type === 'bakery') return [[`Insumos · ${name}`, Object.values(building.pantry || {}).reduce((sum, amount) => sum + amount, 0), 'Ingredientes aguardando preparo', undefined, 'public/art/icon-provisions-photo-v01.png'], [`${foodName(building.stockFood || building.produce || 'bread')} · ${name}`, building.stock || 0, 'Pronto · aguardando transporte', undefined, inventoryFoodIcon(building.stockFood || building.produce || 'bread')]];
    if (building.type === 'butcher') return [[`Insumos · ${name}`, Object.values(building.pantry || {}).reduce((sum, amount) => sum + amount, 0), 'Ingredientes aguardando preparo', undefined, 'public/art/icon-provisions-photo-v01.png'], [`${foodName(building.stockFood || building.produce || 'bacon')} · ${name}`, building.stock || 0, 'Pronto · aguardando transporte', undefined, inventoryFoodIcon(building.stockFood || building.produce || 'bacon')]];
    if (building.type === 'mine') { const seam = selectedSeam(building); const rate = pitRate(building); const material = seam && MINERAL_SEAMS[seam.mineral]?.id; return [[`Extração · ${name}`, rate, `${seam ? oreName(seam.mineral) : 'sem veio'} · ${seam ? (seam.remainingGrams / 1000).toFixed(1) : '0'} kg restantes`, `${fineRate(rate)}/s`, material ? `material:${material}` : 'public/art/icon-metal-photo-v01.png']]; }
    if (building.type === 'blacksmith') { const recipe = blacksmithRecipe(building), rate = blacksmithRate(building) * (1 + crewWork(building)); const inputs = Object.entries(recipe.needs).map(([id, qty]) => `${workshopName(id)} ${formatMass(workshopHave(id))}/${formatMass(qty)}`).join(' · '); return [[`Produção · ${name}`, rate, `${recipe.name} · ${inputs} · carvão ${formatMass(state.charcoal)}/${formatMass(recipe.fuel)} kg`, `${fineRate(rate)}/s`, inventoryWorkshopIcon(recipe.id)]]; }
    return [];
  }).concat(state.workers.filter(worker => worker.alive && worker.carrying?.food).map(worker => [`Em transporte · ${foodName(worker.carrying.food)}`, worker.carrying.qty, `${worker.name} levando ao depósito`, undefined, inventoryFoodIcon(worker.carrying.food)]));
  const rows = [
    inventorySection('Insumos de oficina', Object.keys(state.workshopStock).map(id => [workshopName(id), workshopHave(id), 'Estoque da City', undefined, inventoryWorkshopIcon(id)])),
    inventorySection('Moedas e materiais', [['Ouro', state.gold || 0, 'Cofre', undefined, 'public/art/icon-coin-photo-v01.png'], ['Madeira', state.timber || 0, 'Lenhadores', undefined, 'public/art/icon-logs-photo-v01.png'], ['Pedra de Construção (kg)', state.stone || 0, 'Pedreira · obras comuns', undefined, 'public/art/icon-stone-photo-v01.png'], ['Mármore (kg)', state.marble || 0, 'Pedreira nível 2 · mansão', undefined, 'material:marble'], ['Carvão vegetal (kg)', state.charcoal || 0, 'Blacksmith', undefined, 'public/art/icon-logs-photo-v01.png'], ['Ember', state.ember || 0, 'Laboratório de Ember', undefined, 'public/art/icon-ember-photo-v01.png']]),
    inventorySection('Metais', metalRows),
    inventorySection('Provisões', foodRows),
    inventorySection('Produção nos prédios', workRows),
    inventorySection('Restos e equipamento', [...remainsRows, ...items])
  ];
  $('#inventory-content').innerHTML = `<header class="inventory-head"><div><small>CASARÃO</small><h2>Inventário</h2><p>Estoque do depósito e produção que ainda está nos prédios.</p></div><button type="button" class="inventory-close" id="inventory-close" aria-label="Fechar inventário">×</button></header><nav class="manor-window-tabs"><button type="button" data-manor-view="inventory" class="active">Inventário</button><button type="button" data-manor-view="customize">Personalizar</button></nav><div class="inventory-capacity"><b>Espaço usado no depósito</b><strong>${format(used)} / ${format(storageCap())}</strong><div class="inventory-capacity-bar"><i style="width:${Math.min(100, Math.round(used / storageCap() * 100))}%"></i></div></div>${manorJobsHTML()}<div class="inventory-grid">${rows.join('')}</div>`;
  $$('[data-manor-job]', container).forEach(select => select.addEventListener('change', () => setManorJob(select.dataset.manorJob, select.value)));
  $('#inventory-close').addEventListener('click', closeManorInventory);
  container.querySelectorAll('[data-manor-view]').forEach(button => button.addEventListener('click', () => { manorWindowView = button.dataset.manorView; renderManorWindow(); }));
  const focusTarget = keepCloseFocus ? $('#inventory-close') : focusedJob ? $$('[data-manor-job]', container).find(select => select.dataset.manorJob === focusedJob) : null;
  if (focusTarget) focusTarget.focus({ preventScroll: true });
  container.scrollTop = keepScroll;
}
function closeManorInventory() {
  manorPlacement = null;
  $('#inventory-layer').hidden = true;
  $('#manor-inventory-trigger').focus();
}

function moveCamera(dx, dy) {
  const bounds = cameraBounds();
  if (bounds.x) camera.x = clampCamera(camera.x - dx / bounds.x);
  if (bounds.y) camera.y = clampCamera(camera.y - dy / bounds.y);
  renderCamera();
}

function initCamera() {
  const scene = $('#map-scene');
  const endDrag = event => {
    if (camera.drag?.id !== event.pointerId) return;
    camera.dragMoved = camera.drag.moved;
    camera.drag = null;
    scene.classList.remove('dragging');
    if (scene.hasPointerCapture(event.pointerId)) scene.releasePointerCapture(event.pointerId);
  };
  scene.addEventListener('pointerdown', event => {
    camera.dragMoved = false;
    if (camera.drag || event.button !== 0 || event.target.closest('button')) return;
    camera.drag = { id: event.pointerId, x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY, moved: false };
    // O mapa só captura o ponteiro quando o arrasto de fato começa (abaixo). Capturar já no clique fazia o navegador
    // entregar o clique ao mapa e não ao objeto embaixo do mouse (covil, ouro caído...), que então nunca reagia.
    scene.classList.add('dragging');
  });
  scene.addEventListener('pointermove', event => {
    if (camera.drag?.id !== event.pointerId) return;
    if (Math.hypot(event.clientX - camera.drag.startX, event.clientY - camera.drag.startY) > 5 && !camera.drag.moved) {
      camera.drag.moved = true;
      try { scene.setPointerCapture(event.pointerId); } catch {}
    }
    if (!camera.drag.moved) return;
    moveCamera(event.clientX - camera.drag.x, event.clientY - camera.drag.y);
    camera.drag.x = event.clientX;
    camera.drag.y = event.clientY;
  });
  scene.addEventListener('pointerup', endDrag);
  scene.addEventListener('pointercancel', endDrag);
  scene.addEventListener('lostpointercapture', endDrag);
  // Sem captura antes do arrasto, soltar o botão fora do mapa também precisa encerrar o gesto.
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  scene.addEventListener('wheel', event => {
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? scene.clientHeight : 1;
    moveCamera(-event.deltaX * unit, -event.deltaY * unit);
  }, { passive: false });
  document.addEventListener('keydown', event => {
    const step = 48;
    const moves = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
    if (!moves[event.key]) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    moveCamera(...moves[event.key]);
  }, true);
  $('#camera-home')?.addEventListener('click', () => {
    focusRegion('manor');
  });
  $('#camera-road')?.addEventListener('click', () => focusRegion('road'));
  $('#camera-wilds').addEventListener('click', () => switchMap(currentMap === 'city' ? 'wilds' : 'city'));
  $$('.zoom-btn').forEach(button => {
    const level = Number(button.dataset.zoom);
    button.addEventListener('click', () => setZoom(level === camera.zoom ? (camera.zoom + 1) % ZOOM_LEVELS.length : level));
  });
  window.addEventListener('resize', () => { sizeWorld(); renderCamera(); occlusionStamp = 0; });
  sizeWorld();
  homeCamera();
}

// Mensagens ficam no log da partida, sem avisos sobrepostos ao mapa.
const MESSAGE_LOG_MAX = 200;
function logMessage(message) {
  if (!Array.isArray(state.messageLog)) state.messageLog = [];
  const last = state.messageLog[state.messageLog.length - 1];
  if (last && last.text === message) { last.n = (last.n || 1) + 1; last.t = state.minutes || 0; return; }
  state.messageLog.push({ t: state.minutes || 0, text: message });
  if (state.messageLog.length > MESSAGE_LOG_MAX) state.messageLog.splice(0, state.messageLog.length - MESSAGE_LOG_MAX);
}
function say(message) {
  logMessage(message);
}

let constructionWarningTimer;
function showConstructionWarning(label, missing) {
  const message = `${label}: falta ${missing.join(', ')}.`;
  say(message);
  const notice = $('#construction-warning');
  if (!notice) return;
  notice.textContent = message;
  notice.hidden = false;
  clearTimeout(constructionWarningTimer);
  constructionWarningTimer = setTimeout(() => { notice.hidden = true; }, 8000);
}

function constructionCostShortfall(cost) {
  const missing = [];
  if (state.gold < cost.gold) missing.push(`${formatMass(cost.gold - state.gold)} de ouro`);
  if (state.timber < cost.wood) missing.push(`${formatMass(cost.wood - state.timber)} de madeira`);
  if (state.stone < cost.stone) missing.push(`${formatMass(cost.stone - state.stone)} de Pedra de Construção`);
  return missing;
}

const WORKER_UPKEEP = 0.075; // provisões por segundo, por trabalhador (4x mais devagar que os 0,3 antigos)
// Mercado: sempre aberto. Preços de compra menores para reduzir a pressão de ouro nas transações.
const MARKET_GOODS = [
  { id: 'wheat', name: 'Trigo', icon: 'icon-market-wheat-photo-v01.png', sell: 1, buy: 2 },
  { id: 'flour', name: 'Farinha', icon: 'icon-market-flour-photo-v01.png', sell: 2, buy: 4 },
  { id: 'garlic', name: 'Alho', icon: 'icon-market-garlic-photo-v01.png', sell: 1, buy: 2 },
  { id: 'onion', name: 'Cebolas', icon: 'apothecary-photoreal-v01/icon-onion.png', sell: 1, buy: 2 },
  { id: 'onionFlatbread', name: 'Pão de cebola', icon: 'onion-industry-v01/onion-flatbread.png', sell: 5, buy: 10 },
  { id: 'onionTart', name: 'Torta de cebola e queijo', icon: 'onion-industry-v01/onion-tart.png', sell: 11, buy: 22 },
  { id: 'onionBaconPie', name: 'Torta de cebola e bacon', icon: 'onion-industry-v01/onion-bacon-pie.png', sell: 15, buy: 30 },
  { id: 'eggs', name: 'Ovos', icon: 'icon-market-eggs-photo-v01.png', sell: 2, buy: 4 },
  { id: 'milk', name: 'Leite', icon: 'icon-market-milk-photo-v01.png', sell: 2, buy: 4 },
  { id: 'bacon', name: 'Bacon', icon: 'icon-market-bacon-photo-v01.png', sell: 3, buy: 6 },
  { id: 'pork', name: 'Suínos', art: 'farm-bacon', sell: 3, buy: 6 },
  { id: 'chicken', name: 'Carne de frango', art: 'farm-eggs', sell: 2, buy: 4 },
  { id: 'beef', name: 'Carne de vaca', art: 'farm-milk', sell: 3, buy: 6 },
  { id: 'boarMeat', name: 'Carne de javali', art: 'farm-bacon', sell: 3, buy: 6 },
  { id: 'elkMeat', name: 'Carne de alce', art: 'farm-milk', sell: 4, buy: 8 },
  // Da Padaria. Vale um pouco mais que os ingredientes: o forno também cobra.
  { id: 'bread', name: 'Pão', art: 'bread', sell: 3, buy: 6 },
  { id: 'cheese', name: 'Queijo', art: 'cheese', sell: 5, buy: 10 },
  { id: 'quiche', name: 'Quiche Lorraine', art: 'quiche', sell: 9, buy: 18 },
  { id: 'sausage', name: 'Linguiça', art: 'sausage', sell: 5, buy: 10 },
  { id: 'nuggets', name: 'Chicken Nuggets', art: 'chicken-nuggets', sell: 4, buy: 8 },
  { id: 'wings', name: 'Buffalo Wings', art: 'buffalo-wings', sell: 4, buy: 8 },
  { id: 'hamburger', name: 'Hambúrguer', art: 'hamburger', sell: 5, buy: 10 },
  { id: 'steak', name: 'Filé', art: 'steak', sell: 6, buy: 12 },
  { id: 'parmesanSteak', name: 'Filé à Parmegiana', art: 'parmesan-steak', sell: 12, buy: 24 },
  { id: 'roastBoar', name: 'Javali Assado', art: 'steak', sell: 8, buy: 16 },
  { id: 'garlicBoar', name: 'Javali ao Alho', art: 'parmesan-steak', sell: 14, buy: 28 },
  { id: 'roastElk', name: 'Alce Assado', art: 'steak', sell: 9, buy: 18 },
  { id: 'elkStew', name: 'Ensopado de Alce', art: 'quiche', sell: 16, buy: 32 },
  { id: 'elkGarlic', name: 'Alce ao Alho', icon: 'elk-garlic-roast-icon-v01.png', sell: 15, buy: 30 },
  { id: 'elkPie', name: 'Torta Rústica de Alce', icon: 'elk-pie-icon-v01.png', sell: 18, buy: 36 },
  { id: 'garlicFlatbread', name: 'Pão achatado de alho', icon: 'icon-food-garlic-flatbread-photo-v01.webp', sell: 5, buy: 10 },
  { id: 'potatoLoaf', name: 'Pão de batata', icon: 'icon-food-potato-loaf-photo-v01.webp', sell: 7, buy: 14 },
  { id: 'vegetablePie', name: 'Torta de hortaliças', icon: 'icon-food-vegetable-pie-photo-v01.webp', sell: 9, buy: 18 },
  { id: 'tomatoTart', name: 'Torta de tomate e queijo', icon: 'icon-food-tomato-tart-photo-v01.webp', sell: 11, buy: 22 },
  { id: 'fishPie', name: 'Torta de truta', icon: 'icon-food-fish-pie-photo-v01.webp', sell: 15, buy: 30 },
  { id: 'porkStew', name: 'Ensopado de porco', icon: 'icon-food-pork-stew-photo-v01.webp', sell: 12, buy: 24 },
  { id: 'chickenStew', name: 'Ensopado de frango', icon: 'icon-food-chicken-stew-photo-v01.webp', sell: 12, buy: 24 },
  { id: 'beefStew', name: 'Ensopado de carne', icon: 'icon-food-beef-stew-photo-v01.webp', sell: 15, buy: 30 },
  { id: 'stuffedTomatoes', name: 'Tomates recheados', icon: 'icon-food-stuffed-tomatoes-photo-v01.webp', sell: 12, buy: 24 },
  { id: 'fishStew', name: 'Ensopado de truta', icon: 'icon-food-fish-stew-photo-v01.webp', sell: 14, buy: 28 },
  { id: 'hunterPlatter', name: 'Prato do caçador', icon: 'icon-food-hunter-platter-photo-v01.webp', sell: 22, buy: 44 },
  { id: 'farmersFeast', name: 'Banquete da colheita', icon: 'icon-food-farmers-feast-photo-v01.webp', sell: 24, buy: 48 },
  { id: 'fish', name: 'Truta', art: 'fish', sell: 3, buy: 6 },
  { id: 'timber', name: 'Madeira', icon: 'icon-logs-photo-v01.png', sell: 2, buy: 4 },
  { id: 'stone', name: 'Pedra de Construção', icon: 'icon-stone-photo-v01.png', sell: 2, buy: 4 },
  { id: 'marble', name: 'Mármore', icon: 'icon-logs-photo-v01.png', sell: 4, buy: 8 },
  ...MILITARY_PRODUCTS.filter(recipe => !recipe.weapon && !recipe.equipment).map(recipe => {
    const sell = Math.max(1, Math.ceil(recipe.work / recipe.qty / 10));
    return { id: recipe.id, name: recipe.name, icon: 'icon-logs-photo-v01.png', sell, buy: sell * 2 };
  }),
].map(good => ({ ...good, buy: Math.ceil(good.buy * 0.75) }));
const AUTO_PRODUCTION_TYPES = ['market', 'farm', 'mill', 'bakery', 'butcher', 'blacksmith', 'emberLab', 'lumber', 'mine', 'quarry'];
const automaticProduction = building => building.productionMode === 'auto';
const productionPaused = building => automaticProduction(building) && building.autoIdle;
function marketDemand(key) {
  const sale = state.marketSales?.[key];
  return sale ? sale.qty * 0.75 ** Math.max(0, (state.minutes - sale.minute) / 1440) : 0;
}
function recordMarketSale(key, qty) {
  state.marketSales ||= {};
  state.marketSales[key] = { qty: marketDemand(key) + qty, minute: state.minutes };
}
function productionModeHTML(building) {
  const auto = automaticProduction(building);
  return `<section class="inspector-section"><h4>${building.type === 'market' ? 'Abastecimento' : 'Produção'}</h4>
    <button type="button" class="hut-upgrade" data-production-mode="${building.site}" data-mode="auto" aria-pressed="${auto}">Auto</button>
    <button type="button" class="hut-upgrade" data-production-mode="${building.site}" data-mode="manual" aria-pressed="${!auto}">Manual</button>
    <small>${auto ? (building.autoStatus || 'Aguardando planejamento') : 'Controle manual'}</small></section>`;
}
const MARKET_CAPACITY = [100, 150, 200];
const MARKET_STONE = [0, 27, 45];
const marketCapacity = market => MARKET_CAPACITY[producerLevel(market)];
const marketBuildings = () => state.buildings.filter(market => market.type === 'market' && (isDone(market) || market.ruined || market.pendingUpgrade));
const marketEntries = market => market.marketStock || [];
const merchantRecoveryMarket = (source, qty) => marketBuildings().find(market => market !== source && isDone(market) && marketCapacity(market) - marketUsed(market) >= qty);
const marketUsed = market => marketEntries(market).reduce((sum, entry) => sum + entry.qty, 0);
function selectedMarket() {
  const markets = marketBuildings();
  return markets.find(market => market.site === state.selectedSite) || markets.find(market => market.site === state.marketSite) || markets[0];
}
const stockOf = id => ['timber', 'stone', 'marble'].includes(id) ? (state[id] || 0) : WORKSHOP_NAMES[id] ? workshopHave(id) : (state.food[id] || 0);
function changeCommodity(id, qty) {
  if (['timber', 'stone', 'marble'].includes(id)) state[id] = (state[id] || 0) + qty;
  else if (WORKSHOP_NAMES[id]) changeWorkshopStock(id, qty);
  else state.food[id] = stockOf(id) + qty;
}
function marketEntry(market, key, owner, instance) {
  return marketEntries(market).find(entry => entry.key === key && entry.owner === owner && entry.instance === instance);
}
function removeMarketStock(market, entry, qty) {
  entry.qty -= qty;
  if (!entry.qty) market.marketStock.splice(market.marketStock.indexOf(entry), 1);
}
function trade(market, key, action, requested, instance, manual = true) {
  if (!marketBuildings().includes(market) || ![1, 10].includes(requested)) return false;
  const recovery = action === 'withdraw' || action === 'recover';
  if (!isDone(market) && !(market.ruined && recovery)) return false;
  if (action === 'recover' && !market.ruined) return false;
  const good = MARKET_GOODS.find(item => item.id === key);
  const recipe = WEAPON_CATALOG.get(key);
  if (!good && !recipe) return false;
  const weapon = recipe && craftedWeapon(instance);
  if (recipe && (!weapon || weapon.catalogKey !== key || requested !== 1 || weaponUnderRepair(instance))) return false;
  const deposit = action === 'stock' || action === 'sell';
  const owner = ['sell', 'buy', 'recover'].includes(action) ? 'merchant' : 'estate';
  const entry = marketEntry(market, key, owner, instance);
  const buy = good?.buy ?? recipe.price;
  const sell = good?.sell ?? Math.floor(recipe.price / 2);
  let qty = requested;
  if (deposit) {
    if (action === 'sell') {
      const available = weapon ? 1 : Math.floor(stockOf(key) + 1e-9);
      const affordable = Math.floor(state.merchantGold / sell);
      qty = Math.min(qty, available, affordable, marketCapacity(market) - marketUsed(market));
    }
    if (qty < 1 || marketUsed(market) + qty > marketCapacity(market)) return say('Confira o espaço no Mercado, o estoque no casarão e o saldo do mercador.'), false;
    if (weapon ? weapon.location !== 'inventory' || !state.items.includes(instance) : stockOf(key) + 1e-9 < qty) return say('Estoque insuficiente no casarão.'), false;
    if (weapon) {
      state.items.splice(state.items.indexOf(instance), 1);
      weapon.location = 'market';
    } else changeCommodity(key, -qty);
    market.marketStock ||= [];
    if (entry) entry.qty += qty;
    else market.marketStock.push({ key, owner, instance, qty });
    if (action === 'sell') { state.merchantGold -= sell * qty; recordSale(market, sell * qty, goodsCategory(key), good?.name || weapon?.name); state.marketSaleMade = true; }
  } else {
    if (!['buy', 'withdraw', 'recover'].includes(action) || !entry || availableMarketFood(market, entry) < qty) return say('Sem estoque disponível para esta quantidade.'), false;
    if (action === 'recover') {
      const destination = merchantRecoveryMarket(market, qty);
      if (!destination) return say('É preciso outro Mercado aberto com espaço para o estoque do mercador.'), false;
      const existing = marketEntry(destination, key, owner, instance);
      destination.marketStock ||= [];
      if (existing) existing.qty += qty;
      else destination.marketStock.push({ ...entry, qty });
      removeMarketStock(market, entry, qty);
      if (manual) renderPanel();
      return true;
    }
    if (key !== 'timber' && storedUnits() + qty > storageCap() + 1e-6) return say('Depósito cheio.'), false;
    const price = action === 'buy' ? buy * qty : 0;
    if ((fiscalOf(market).cash || 0) + state.gold < price) return say('Falta ouro: o caixa do Mercado e o tesouro juntos não pagam.'), false;
    if (weapon) {
      if (weapon.location !== 'market') return false;
      state.items.push(instance);
      weapon.location = 'inventory';
    } else changeCommodity(key, qty);
    removeMarketStock(market, entry, qty);
    // Compra do mercador: sai do caixa do Mercado (o que faltar, do tesouro); o mercador paga o imposto da venda.
    if (price > 0) { payFromEstablishment(market, price); recordMerchantSale(market, price, goodsCategory(key), good?.name || weapon?.name); }
    if (action === 'buy') recordMarketSale(key, qty);
  }
  state.grain = totalFood();
  if (manual) {
    const label = good?.name || weapon.name;
    const verb = { stock: 'Guardou', sell: 'Vendeu', withdraw: 'Retirou', buy: 'Comprou' }[action];
    say(`${verb} ${qty} × ${label}.`);
    updateHud(); renderPanel();
  }
  return true;
}
// Câmbio de metais no Mercado: minério e metal trocados direto com o mercador, em lotes, sem ocupar vagas.
// Vender usa o ouro do mercador; comprar sai do cofre por 1,5× o preço de venda. Os preços fazem o
// refino sempre valer mais que o minério cru (20 kg de hematita = 4 de ouro; o ferro que sai dela, 13),
// e prata e ouro valem muito por grama: as veias raras continuam compensando sem mexer nas minas.
// Minério comprado entra como lote com o teor padrão do mineral, e o Blacksmith refina como qualquer outro.
const METAL_TRADE = [
  ['ironOre', 10, 2], ['copperOre', 10, 1], ['arsenicalCopperOre', 10, 1], ['tinOre', 10, 2], ['nativeCopper', 1, 5],
  ['meteoriteFragments', 1, 20], ['silverOre', 10, 2], ['goldOre', 10, 2],
  ['iron', 1, 3], ['steel', 1, 6], ['crucibleSteel', 1, 8], ['castIron', 1, 25], ['meteoriteIron', 1, 40],
  ['copper', 1, 8], ['arsenicalCopper', 1, 9], ['tin', 1, 12], ['bronze', 1, 10], ['silver', 0.01, 8], ['gold', 0.001, 40],
].map(([id, lotKg, sell]) => ({ id, lotKg, sell, buy: Math.ceil(sell * 1.5) }));
const metalLotLabel = deal => (deal.lotKg >= 1 ? `${deal.lotKg} kg` : `${Math.round(deal.lotKg * 1000)} g`);
const metalTradeName = id => (METAL_NAMES[id] || id).replace(/\s*\(kg\)$/, '');
function metalTrade(id, action, lots) {
  const deal = METAL_TRADE.find(item => item.id === id);
  const market = selectedMarket();
  if (!deal || !market || !isDone(market) || ![1, 10].includes(lots) || !['sell', 'buy'].includes(action)) return;
  const name = metalTradeName(id);
  if (action === 'sell') {
    const have = state.metals[id] || 0;
    const count = Math.min(lots, Math.floor((have + 1e-9) / deal.lotKg), Math.floor(state.merchantGold / deal.sell));
    if (count < 1) { say(have + 1e-9 < deal.lotKg ? `Não há um lote inteiro (${metalLotLabel(deal)}) de ${name} no depósito.` : 'O mercador está sem ouro para comprar agora.'); return; }
    const sold = deal.lotKg * count;
    state.metals[id] = Math.max(0, have - sold);
    if (ORE_STOCK.has(id)) consumeOreLots(id, sold);
    state.merchantGold -= deal.sell * count;
    recordSale(market, deal.sell * count, goodsCategory(id), name);
    state.marketSaleMade = true;
    say(`Vendeu ${formatMetalAmount(id, sold)} de ${name} por ${deal.sell * count} de ouro.`);
  } else {
    const kg = deal.lotKg * lots, price = deal.buy * lots;
    if ((fiscalOf(market).cash || 0) + state.gold < price) { say('Falta ouro: o caixa do Mercado e o tesouro juntos não pagam.'); return; }
    if (storedUnits() + kg / 100 > storageCap() + 1e-6) { say('Depósito cheio.'); return; }
    state.metals[id] = (state.metals[id] || 0) + kg;
    if (ORE_STOCK.has(id)) {
      const mineral = Object.keys(MINERAL_SEAMS).find(key => MINERAL_SEAMS[key].id === id);
      state.oreLots ||= [];
      state.oreLots.push({ id, mineral, seamId: 'mercado', occurrence: 'ore-lot', quantityKg: kg, gradePpm: MINERAL_SEAMS[mineral]?.assayPpm || 1 });
    }
    payFromEstablishment(market, price);
    recordMerchantSale(market, price, goodsCategory(id), name);
    say(`Comprou ${formatMetalAmount(id, kg)} de ${name} por ${price} de ouro.`);
  }
  updateHud(); renderPanel();
}
function metalTradeHTML(open, market) {
  const funds = (market?.cash || 0) + state.gold;
  const button = (id, action, lots, label, enabled) => `<button type="button" class="hut-upgrade${action === 'buy' ? ' buy' : ''}" data-metal-trade="${id}" data-metal-action="${action}" data-amount="${lots}" ${enabled ? '' : 'disabled'}>${label}</button>`;
  return METAL_TRADE.map(deal => {
    const have = state.metals[deal.id] || 0;
    const lotsHave = Math.floor((have + 1e-9) / deal.lotKg);
    return `<div class="market-row">${materialIconHTML(deal.id, 'market-material-icon')}
      <span class="market-name"><b>${metalTradeName(deal.id)}</b><small>Depósito ${formatMetalAmount(deal.id, have)} · lote de ${metalLotLabel(deal)}</small></span>
      <span class="market-side"><small>Vender ${deal.sell} ouro por lote</small><span>${[1, 10].map(lots => button(deal.id, 'sell', lots, `Vender ${lots}`, open && lotsHave >= 1 && state.merchantGold >= deal.sell)).join('')}</span></span>
      <span class="market-side"><small>Comprar ${deal.buy} ouro por lote</small><span>${[1, 10].map(lots => button(deal.id, 'buy', lots, `Comprar ${lots}`, open && funds >= deal.buy * lots)).join('')}</span></span></div>`;
  }).join('');
}
// Feira básica: madeira e Pedra de Construção sempre à venda por ouro, sem precisar de Mercado construído.
// Existe para ninguém ficar travado sem material (ex.: Cabana do Lenhador em ruínas e conserto parado sem madeira).
// Compra normal: debita o ouro do cofre e soma no estoque; o preço é o dobro do que o Mercador cobra.
const BASIC_TRADE_GOODS = ['timber', 'stone'];
const BASIC_TRADE_QTY = [5, 10, 25];
const basicTradePrice = id => Math.ceil((MARKET_GOODS.find(good => good.id === id)?.buy || 4) * 2);
const basicSellPrice = id => Math.max(1, Math.floor((MARKET_GOODS.find(good => good.id === id)?.sell || 2) / 2));
function basicTrade(id, qty, action = 'buy') {
  if (!BASIC_TRADE_GOODS.includes(id) || !BASIC_TRADE_QTY.includes(qty) || !['buy', 'sell'].includes(action)) return false;
  const good = MARKET_GOODS.find(item => item.id === id);
  if (action === 'sell') {
    // O comprador da estrada paga metade do preço do Mercador e não depende do ouro do mercador (que acaba rápido).
    const amount = Math.min(qty, Math.floor(stockOf(id) + 1e-9));
    if (amount < 1) { say(`Não há ${good.name.toLowerCase()} no casarão para vender.`); return false; }
    const total = amount * basicSellPrice(id);
    changeCommodity(id, -amount);
    state.gold += total;
    state.marketSaleMade = true;
    say(`Vendeu ${amount} de ${good.name.toLowerCase()} na feira da estrada por ${total} de ouro.`);
    updateHud(); renderPanel();
    return true;
  }
  const price = basicTradePrice(id) * qty;
  if (state.gold < price) { say(`Falta ouro: ${qty} de ${good.name.toLowerCase()} custam ${price}.`); return false; }
  if (id !== 'timber' && storedUnits() + qty > storageCap() + 1e-6) { say('Depósito cheio.'); return false; }
  state.gold -= price;
  changeCommodity(id, qty);
  say(`Comprou ${qty} de ${good.name.toLowerCase()} na feira da estrada por ${price} de ouro.`);
  updateHud(); renderPanel();
  return true;
}
function basicTradeHTML() {
  return `<h4>Feira da estrada</h4><p class="build-note">Madeira e pedra sempre podem ser compradas ou vendidas por ouro, sem Mercado. Um Mercado construído oferece mais espaço.</p>
    <div class="market-list">${BASIC_TRADE_GOODS.map(id => {
      const good = MARKET_GOODS.find(item => item.id === id);
      const sellable = Math.floor(stockOf(id) + 1e-9);
      return `<div class="market-row"><img src="public/art/${good.icon}" alt="">
        <span class="market-name"><b>${good.name}</b><small>Casarão ${format(stockOf(id))} · compra ${basicTradePrice(id)} ouro · venda ${basicSellPrice(id)} ouro cada</small></span>
        <span class="market-side"><small>Comprar</small><span>${BASIC_TRADE_QTY.map(qty => `<button type="button" class="hut-upgrade buy" data-basic-trade="${id}" data-basic-trade-action="buy" data-amount="${qty}" ${state.gold >= basicTradePrice(id) * qty ? '' : 'disabled'} title="${basicTradePrice(id) * qty} ouro">Comprar ${qty}</button>`).join('')}</span></span>
        <span class="market-side"><small>Vender por ouro</small><span>${BASIC_TRADE_QTY.map(qty => `<button type="button" class="hut-upgrade" data-basic-trade="${id}" data-basic-trade-action="sell" data-amount="${qty}" ${sellable >= 1 ? '' : 'disabled'} title="${basicSellPrice(id) * qty} ouro">Vender ${qty}</button>`).join('')}</span></span></div>`;
    }).join('')}</div>`;
}
function marketPanelHTML() {
  const market = selectedMarket();
  if (!market) return `<div class="panel-title"><h3>Mercado</h3><span title="O mercador só compra de você enquanto tiver ouro. O ouro dele sobe quando alguém compra mercadoria dele e desce quando ele compra de você.">Cofre do mercador ${format(state.merchantGold)} ouro</span></div><p class="build-note">Comércio completo fechado. Construa um Mercado.</p>${basicTradeHTML()}`;
  const open = isDone(market);
  const used = marketUsed(market), capacity = marketCapacity(market);
  const button = (key, action, qty, label, enabled, instance = '') => `<button type="button" class="hut-upgrade${action === 'buy' ? ' buy' : ''}" data-market-trade="${key}" data-market-action="${action}" data-amount="${qty}" data-instance="${instance}" title="${qty} ${qty === 1 ? 'vaga' : 'vagas'}" ${enabled ? '' : 'disabled'}>${label}</button>`;
  const commodityRows = [...MARKET_GOODS].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')).map(good => {
    const estate = marketEntry(market, good.id, 'estate')?.qty || 0;
    const merchant = marketEntry(market, good.id, 'merchant')?.qty || 0;
    return `<div class="market-row">${good.id === 'marble' ? materialIconHTML('marble', 'market-material-icon') : `<img src="public/art/${good.icon || `${good.art}-v01.webp`}" alt="">`}
      <span class="market-name"><b>${good.name}</b><small>Casarão ${format(stockOf(good.id))} · Fazenda ${estate} · Mercador ${merchant || 'Sem estoque'}</small></span>
      <span class="market-side"><small>Fazenda · guardar / retirar grátis</small><span>${[1, 10].map(qty => button(good.id, 'stock', qty, `+${qty}`, open && stockOf(good.id) + 1e-9 >= qty && used + qty <= capacity) + button(good.id, 'withdraw', qty, `−${qty}`, (open || market.ruined) && estate >= qty)).join('')}</span></span>
      <span class="market-side"><small>Mercador · vender ${good.sell} / comprar ${good.buy} ouro${state.merchantGold < good.sell ? ' · mercador sem ouro' : ''}</small><span>${[1, 10].map(qty => button(good.id, 'sell', qty, `Vender ${qty}`, open && stockOf(good.id) >= 1 && state.merchantGold >= good.sell && used < capacity) + button(good.id, open ? 'buy' : 'recover', qty, `${open ? 'Comprar' : 'Transferir'} ${qty}`, (open || market.ruined) && merchant >= qty)).join('')}</span></span></div>`;
  });
  const weaponRows = [...WEAPON_CATALOG.values()].map(recipe => {
    const stocked = marketEntries(market).filter(entry => entry.key === recipe.key);
    const manor = state.items.map(craftedWeapon).filter(weapon => weapon?.catalogKey === recipe.key);
    return `<div class="pit-hint">${gearIconHTML(recipe.definition, recipe.name)}<b>${recipe.name}</b> · ${recipe.price} ouro · ${stocked.length || 'Sem estoque'}
      ${manor.map(weapon => `<div>${weapon.id} · casarão ${button(recipe.key, 'stock', 1, 'Guardar', open && used < capacity && !weaponUnderRepair(weapon.id), weapon.id)} ${button(recipe.key, 'sell', 1, `Vender por ${Math.floor(recipe.price / 2)}`, open && used < capacity && state.merchantGold >= Math.floor(recipe.price / 2) && !weaponUnderRepair(weapon.id), weapon.id)}</div>`).join('')}
      ${stocked.map(entry => `<div>${entry.instance} · ${entry.owner === 'estate' ? 'Fazenda' : 'Mercador'} ${entry.owner === 'estate'
        ? button(recipe.key, 'withdraw', 1, 'Retirar grátis', open || market.ruined, entry.instance)
        : button(recipe.key, open ? 'buy' : 'recover', 1, open ? `Comprar por ${recipe.price}` : 'Transferir', open || market.ruined, entry.instance)}</div>`).join('')}</div>`;
  });
  return `<div class="panel-title"><h3>Mercado</h3><span title="O mercador só compra de você enquanto tiver ouro. O ouro dele sobe quando alguém compra mercadoria dele e desce quando ele compra de você.">Cofre do mercador ${format(state.merchantGold)} ouro · ${used}/${capacity} vagas</span></div>
    ${productionModeHTML(market)}
    <label>Construção <select data-market-site>${marketBuildings().map(item => `<option value="${item.site}" ${item === market ? 'selected' : ''}>${siteLabel(item)} · ${marketUsed(item)}/${marketCapacity(item)}${item.ruined ? ' · ruína' : ''}</option>`).join('')}</select></label>
    <p>Depósito ${Math.floor(storedUnits())}/${storageCap()}</p>
    ${open && state.merchantGold < 4 ? '<p class="build-note">O mercador está sem ouro e só compra com o que recebe das vendas. Venda madeira e pedra na Feira da estrada logo abaixo.</p>' : ''}
    ${open && used >= capacity ? '<p class="build-note">O Mercado está sem vagas: retire mercadorias da Fazenda para vender mais aqui.</p>' : ''}
    ${basicTradeHTML()}
    ${open ? '' : market.ruined ? '<p>Comércio suspenso. Retire os bens da fazenda ou transfira os do mercador para outro Mercado aberto.</p>' : '<p>Comércio suspenso durante a obra.</p>'}<div class="market-list">${commodityRows.join('')}</div>
    <h4>Metais e minérios</h4><p class="build-note">Troca direta com o mercador, em lotes, sem ocupar vagas do Mercado. Refinar sempre rende mais que vender o minério cru.</p>
    <div class="market-list">${metalTradeHTML(open, market)}</div><h4>Armas</h4>${weaponRows.join('')}`;
}

// Cabana do Lenhador: até 3 camponeses escalados pelo painel.
const LUMBER_RATE = [0, 0.05, 0.10, 0.15];
const lumberCrew = camp => state.workers.filter(worker => worker.alive && worker.workplace && worker.workplace.site === camp.site);
const lumberRateOf = camp => { const crew = lumberCrew(camp).filter(worker => worker.buildSite == null); return LUMBER_RATE[Math.min(3, crew.length)] * (1 + crew.reduce((sum, worker) => sum + gearBonus(worker, 'work') + tradeWorkBonus(worker, hookOf(camp)) / 2, 0)); };
// Pedreira e Campo de Mineração: equipes escolhidas pelo jogador, com 2 vagas no nível 1 e 4 no nível 2.
const PIT_CREW_MAX = 4;
// A pedreira tira 20 kg de rubble a cada 200 segundos por trabalhador.
// Com 2 trabalhadores no nível 1: 0,20 kg/s; no nível 2, 0,40 kg/s com 4.
const PIT_GOODS = { quarry: { good: 'stone', name: 'pedra de construção', rate: 20 / 200 }, mine: { good: 'metal', name: 'lotes de minério', rate: 20 / 1200 } };
const MARBLE_RATE_PER_WORKER = 20 / 800;
const METAL_DEPOSIT_RANKS = [
  { id: 'I', name: 'Pobre', chance: { ironOre: 75, silverOre: 8, goldOre: 2 }, qty: { ironOre: [1, 2], silverOre: [1, 1], goldOre: [1, 1] } },
  { id: 'II', name: 'Comum', chance: { ironOre: 85, silverOre: 15, goldOre: 5 }, qty: { ironOre: [1, 3], silverOre: [1, 1], goldOre: [1, 1] } },
  { id: 'III', name: 'Bom', chance: { ironOre: 95, silverOre: 25, goldOre: 10 }, qty: { ironOre: [2, 4], silverOre: [1, 2], goldOre: [1, 1] } },
  { id: 'IV', name: 'Rico', chance: { ironOre: 100, silverOre: 40, goldOre: 20 }, qty: { ironOre: [3, 5], silverOre: [1, 2], goldOre: [1, 2] } },
  { id: 'V', name: 'Excepcional', chance: { ironOre: 100, silverOre: 65, goldOre: 35 }, qty: { ironOre: [4, 7], silverOre: [1, 3], goldOre: [1, 2] } },
];
const metalDepositRank = pit => METAL_DEPOSIT_RANKS.find(rank => rank.id === pit?.depositRank)?.id || ((pit?.mapSet || currentMapSet) === 2 ? 'IV' : 'II');
const metalRankData = pit => METAL_DEPOSIT_RANKS.find(rank => rank.id === metalDepositRank(pit)) || METAL_DEPOSIT_RANKS[1];
const MINERAL_SEAMS = {
  iron:   { rock: 'hematiteRock', label: 'Hematita', id: 'ironOre', assayPpm: 350000, ref: 20000000, depth: 'shallow' },
  copper: { rock: 'malachiteRock', label: 'Malaquita', id: 'copperOre', assayPpm: 35000, ref: 20000000, depth: 'shallow' },
  arsenicalCopper: { rock: 'arsenicalCopperOre', label: 'Veio regional de cobre arsenical', id: 'arsenicalCopperOre', assayPpm: 35000, ref: 300000, depth: 'shallow' },
  tin: { rock: 'cassiterite', label: 'Cassiterita', id: 'tinOre', assayPpm: 150000, ref: 600000, depth: 'shallow' },
  nativeCopper: { rock: 'nativeCopper', label: 'Ocorrência de cobre nativo', id: 'nativeCopper', assayPpm: 1000000, ref: 40000, depth: 'shallow', find: true },
  meteorite: { rock: 'meteoriteIron', label: 'Fragmentos de ferro meteórico', id: 'meteoriteFragments', assayPpm: 1000000, ref: 4000, depth: 'shallow', find: true },
  silver: { rock: 'silverGalena', label: 'Galena argentífera', id: 'silverOre', assayPpm: 500, ref: 40000000, depth: 'deep' },
  gold:   { rock: 'goldQuartz', label: 'Quartzo aurífero', id: 'goldOre', assayPpm: 12, ref: 100000000, depth: 'deep' },
};
const SEAM_PROFILE = {
  I: { iron: [1, 1200000], copper: [.25, 400000], silver: [.05, 240000], gold: [0, 0] },
  II: { iron: [1, 1200000], copper: [.25, 400000], silver: [.05, 240000], gold: [0, 0] },
  III: { iron: [1, 2000000], copper: [.5, 650000], silver: [.15, 480000], gold: [.05, 600000] },
  IV: { iron: [1, 3200000], copper: [.7, 1000000], silver: [.35, 800000], gold: [.15, 1000000] },
  V: { iron: [1, 4400000], copper: [.85, 1400000], silver: [.6, 1200000], gold: [.35, 1600000] },
};
const REF_GRADE_MULTIPLIER = { I: 0.75, II: 0.75, III: 1, IV: 1.25, V: 1.5 };
const hashSeed = value => { let h = 2166136261; for (const ch of String(value)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const stableRoll = (key, salt = '') => { let x = hashSeed(`${key}:${salt}`); x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) / 4294967296; };
const depositKey = (mapSet, id) => `${mapSet}:${id}`;
function makeMineralDeposit(place, mapSet) {
  const key = depositKey(mapSet, place.id), profile = SEAM_PROFILE[place.rank] || SEAM_PROFILE[mapSet === 2 ? 'III' : 'II'];
  const authored = mapSet === 2 && place.type === 'mine';
  const seams = [];
  for (const [mineral, spec] of Object.entries(MINERAL_SEAMS)) {
    const eligible = profile[mineral];
    if (!eligible) continue;
    const [chance, reserveKg] = eligible;
    if (authored || stableRoll(key, `exists:${mineral}`) < chance) {
      const deep = authored ? ['silver', 'gold'].includes(mineral) : mineral === 'iron' ? false : stableRoll(key, `depth:${mineral}`) < .35;
      const grade = authored ? 1 : (REF_GRADE_MULTIPLIER[place.rank] || 1);
      seams.push({ id: `${key}:seam:${mineral}`, mineral, rock: spec.rock, access: deep ? 'deep' : 'shallow', x: place.x, y: place.y, initialGrams: Math.round(reserveKg * 1000), remainingGrams: Math.round(reserveKg * 1000), gradePpm: Math.max(1, Math.round(spec.assayPpm * grade)) });
    }
  }
  if (!seams.some(seam => seam.mineral === 'iron')) {
    const spec = MINERAL_SEAMS.iron;
    seams.unshift({ id: `${key}:seam:iron`, mineral: 'iron', rock: spec.rock, access: 'shallow', x: place.x, y: place.y, initialGrams: 1200000000, remainingGrams: 1200000000, gradePpm: spec.assayPpm });
  }
  const tinSourceId = extractionPlaces('mine', 'wilds', mapSet)[0]?.id;
  if (String(place.id) === String(tinSourceId)) {
    const spec = MINERAL_SEAMS.tin, reserveKg = 600000;
    seams.push({ id: `${key}:authored:tin`, mineral: 'tin', rock: spec.rock, occurrence: 'ore-lot', access: 'shallow', x: place.x, y: place.y, initialGrams: reserveKg * 1000, remainingGrams: reserveKg * 1000, gradePpm: spec.assayPpm, authored: true });
  }
  if (authored && String(place.id) === String(tinSourceId)) {
    const authoredRegional = [
      ['arsenicalCopper', 300000, 35000, -1, 0], ['nativeCopper', 40000, 1000000, 1, 0], ['meteorite', 4, 1000000, 0, 1],
    ];
    authoredRegional.forEach(([mineral, reserveKg, gradePpm, dx, dy]) => {
      const spec = MINERAL_SEAMS[mineral];
      seams.push({ id: `${key}:authored:${mineral}`, mineral, rock: spec.rock, occurrence: spec.find ? 'metallic-find' : 'ore-lot', access: 'shallow', x: place.x + dx, y: place.y + dy, initialGrams: reserveKg * 1000, remainingGrams: reserveKg * 1000, gradePpm, authored: true });
    });
  }
  return { id: key, mapSet, markerId: String(place.id), x: place.x, y: place.y, seams };
}
function ensureMineralDeposit(place, mapSet = currentMapSet) {
  state.mineralDeposits ||= {};
  const key = depositKey(mapSet, place.id);
  if (!state.mineralDeposits[key]) state.mineralDeposits[key] = makeMineralDeposit(place, mapSet);
  return state.mineralDeposits[key];
}
function ensureStoneDeposit(place, mapSet = currentMapSet) {
  state.stoneDeposits ||= {};
  const key = depositKey(mapSet, place.id);
  if (!state.stoneDeposits[key]) {
    const initialUnits = Math.max(0, Number(place.initialUnits ?? 20000));
    state.stoneDeposits[key] = { id: key, mapSet, markerId: String(place.id), initialUnits, remainingUnits: initialUnits, x: place.x, y: place.y };
  }
  const deposit = state.stoneDeposits[key];
  if (!Array.isArray(deposit.faces)) {
    const reserve = Math.max(0, Number(deposit.remainingUnits ?? deposit.initialUnits ?? 20000));
    const authoredFaces = place.faces || place.geology?.faces;
    if (Array.isArray(authoredFaces) && authoredFaces.length) {
      deposit.rockFamily ||= place.rockFamily || place.geology?.rockFamily || authoredFaces[0].rockFamily || 'limestone';
      deposit.faces = authoredFaces.map((face, index) => ({
        id: String(face.id || `${key}:face:${index + 1}`), name: face.name || `Bench ${index + 1}`, rockFamily: face.rockFamily || deposit.rockFamily,
        benchLevel: Number(face.benchLevel || 0), workPosition: face.workPosition || { x: place.x, y: place.y }, weathering: face.weathering || 'sã',
        bedding: face.bedding || null, cleavage: face.cleavage || null, flatness: face.flatness ?? null, limeCompatible: !!face.limeCompatible,
        looseMassKg: Math.max(0, Number(face.looseMassKg || 0)), initialLooseMassKg: Math.max(0, Number(face.looseMassKg || 0)), blocked: false,
        blanks: (Array.isArray(face.blanks) ? face.blanks : []).map((blank, blankIndex) => ({ id: String(blank.id || `${key}:face:${index + 1}:blank-${blankIndex + 1}`), sourceFaceId: String(blank.sourceFaceId || `${key}:face:${index + 1}`), rockFamily: blank.rockFamily || face.rockFamily || place.rockFamily || place.geology?.rockFamily || 'limestone', template: blank.template || 'authored-stone-blank', massKg: Number(blank.massKg || 0), dimensionsCm: blank.dimensionsCm || [25, 20, 16], condition: blank.condition || 'sound', eligibleProducts: blank.eligibleProducts || [], limeCompatible: !!blank.limeCompatible || !!face.limeCompatible, flatness: blank.flatness ?? face.flatness ?? null, cleavage: blank.cleavage || face.cleavage || null })),
      }));
      deposit.facesInitialized = true;
      return deposit;
    }
    deposit.rockFamily ||= place.rockFamily || place.geology?.rockFamily || 'limestone';
    const specs = deposit.rockFamily === 'gritstone'
      ? [{ id: 'millstone-bed', name: 'Sound millstone bed', level: 0, weathering: 'sã', bedding: 'acamamento espesso', loose: 400, blankCount: 10, blankKg: 80, dimensions: [40, 40, 20], products: ['millstone'], lime: false }]
      : deposit.rockFamily === 'slate'
        ? [{ id: 'roofing-slate-bed', name: 'Flat cleavage bed', level: 0, weathering: 'foliada e regular', bedding: 'clivagem fina', cleavage: 'fine', flatness: .95, loose: 400, blankCount: 20, blankKg: 40, dimensions: [80, 50, 4], products: ['roofing-slate'], lime: false }]
        : deposit.rockFamily === 'granite'
          ? [{ id: 'granite-paving-bed', name: 'Sound granite face', level: 0, weathering: 'sã', bedding: 'juntas de corte', loose: 600, blankCount: 20, blankKg: 40, dimensions: [32, 20, 25], products: ['setts', 'road-aggregate'], lime: false }]
          : [
      { id: 'weathered-ledge', name: 'Weathered ledge', level: 0, weathering: 'fraturada e intemperizada', bedding: 'juntas curtas', loose: 1200, blankCount: 12, blankKg: 20, dimensions: [25, 20, 16], lime: false },
      { id: 'sound-bed', name: 'Sound bed', level: 0, weathering: 'sã', bedding: 'acamamento regular', loose: 400, blankCount: 40, blankKg: 20, dimensions: [25, 20, 16], lime: true },
      { id: 'lower-bed', name: 'Lower bed', level: 1, weathering: 'sã', bedding: 'banco espesso', loose: 600, blankCount: 20, blankKg: 120, dimensions: [60, 40, 20], lime: true },
    ];
    const nominal = specs.reduce((sum, face) => sum + face.loose + face.blankCount * face.blankKg, 0);
    const scale = nominal > 0 ? Math.min(1, reserve / nominal) : 0;
    deposit.faces = specs.map(face => {
      const count = Math.min(face.blankCount, Math.floor(face.blankCount * scale));
      const looseMassKg = Math.floor(face.loose * scale);
      const blanks = Array.from({ length: count }, (_, index) => ({ id: `${key}:${face.id}:blank-${index + 1}`, sourceFaceId: `${key}:face:${face.id}`, rockFamily: deposit.rockFamily, template: face.blankKg === 20 ? 'walling-blank-20kg' : face.products?.includes('millstone') ? 'millstone-blank-80kg' : face.products?.includes('roofing-slate') ? 'roofing-slab-40kg' : face.products?.includes('setts') ? 'granite-paving-blank-40kg' : 'dimension-blank-120kg', massKg: face.blankKg, dimensionsCm: face.dimensions, condition: face.weathering.includes('intemperizada') ? 'weathered' : face.weathering === 'sã' ? 'sound' : 'fractured', eligibleProducts: face.products || (face.blankKg === 20 ? ['walling', ...(deposit.rockFamily === 'limestone' && face.lime ? ['lime-feed'] : []), 'road-aggregate'] : ['dressed-stone', 'lintel']), limeCompatible: face.lime, cleavage: face.cleavage, flatness: face.flatness }));
      return { id: `${key}:face:${face.id}`, name: face.name, rockFamily: deposit.rockFamily, benchLevel: face.level, workPosition: { x: place.x, y: place.y }, weathering: face.weathering, bedding: face.bedding, cleavage: face.cleavage || null, flatness: face.flatness ?? null, limeCompatible: face.lime && deposit.rockFamily === 'limestone', looseMassKg, initialLooseMassKg: looseMassKg, blanks, blocked: false };
    });
    const faceMass = deposit.faces.reduce((sum, face) => sum + face.looseMassKg + face.blanks.reduce((mass, blank) => mass + blank.massKg, 0), 0);
    // Carry any pre-existing tracked reserve that exceeds the starter templates as loose limestone.
    deposit.faces[0].looseMassKg += Math.max(0, reserve - faceMass);
    deposit.faces[0].initialLooseMassKg += Math.max(0, reserve - faceMass);
    deposit.facesInitialized = true;
  }
  return deposit;
}
function stoneDepositForPit(pit) {
  if (!pit?.resourcePlaceId) return null;
  const place = { id: pit.resourcePlaceId, x: pit.x, y: pit.y, initialUnits: pit.quarryInitialUnits ?? ((pit.mapId || 'wilds') === 'city' ? 2400 : 20000) };
  return ensureStoneDeposit(place, pit.mapSet || currentMapSet);
}
function selectedQuarryFace(pit) {
  const deposit = stoneDepositForPit(pit);
  return deposit?.faces.find(face => face.id === pit.quarryFaceId) || deposit?.faces[0] || null;
}
function quarryInventory(pit) {
  const defaults = { wallBlanks: [], dimensionBlocks: [], wallingKg: 0, lintels: [], chipsKg: [], finesKg: 0, aggregateKg: 0, kilnFeedKg: 0, quicklimeKg: 0, kilnResidueKg: 0, gaseousLossKg: 0, limePuttyKg: 0, mortarKg: 0, plasterKg: 0, settsKg: 0, roofingSlateKg: 0, millstones: [], spoilKg: 0 };
  pit.quarryInventory = { ...defaults, ...(pit.quarryInventory || {}) };
  return pit.quarryInventory;
}
const QUARRY_ORDERS = [
  { id: 'rubble', label: 'Pedra de Construção', level: 0 },
  { id: 'marble', label: 'Mármore', level: 1 },
];
const QUARRY_ORDER_OUTPUT = {
  rubble: 'Pedra de Construção vai para obras comuns junto com madeira.', marble: 'Mármore: produção lenta, disponível no nível 2 e reservada para a mansão.', 'wall-blank': 'Um blank inteiro de alvenaria; fica separado do rubble.',
  'dimension-blank': 'Um bloco indivisível de 120 kg no pátio; requer dois trabalhadores e derrick.',
  'special-blank': 'Separa a peça candidata desta frente para slate, mó ou setts; tamanho e elegibilidade vêm da geologia.',
  'breakdown-blank': 'Quebra um blank intacto selecionado em fragmentos; remove para sempre sua elegibilidade dimensional.',
  'dress-wall': '16 kg walling stone + 3 kg chips + 1 kg fines por blank de 20 kg.',
  'dress-lintel': 'Um lintel de 90 kg + 24 kg chips + 6 kg fines por bloco dimensional.',
  'split-slate': '24 kg roofing slate + 12 kg chips + 4 kg fines por 40 kg slate.',
  'shape-millstone': 'Uma mó de 50 kg + 24 kg chips + 6 kg fines por blank de 80 kg.',
  'dress-setts': '28 kg granite setts + 9 kg chips + 3 kg fines por blank de pavimentação de 40 kg.',
  'grade-chips': '18 kg graded aggregate + 2 kg fines por 20 kg chips.',
  'lime-feed': '20 kg de chips calcários qualificados para o kiln.', 'burn-lime': '10 kg quicklime + 2 kg kiln residue por 20 kg kiln feed e 4 kg charcoal.',
};
function processQuarryOrder(pit, dt) {
  const deposit = stoneDepositForPit(pit), selected = selectedQuarryFace(pit), stock = quarryInventory(pit);
  const face = pit.quarryWork?.faceId ? deposit?.faces.find(item => item.id === pit.quarryWork.faceId) || selected : selected;
  if (!deposit || !face) { pit.workStatus = 'Nenhuma frente de pedra'; return; }
  const order = QUARRY_ORDERS.find(item => item.id === pit.quarryOrder) || QUARRY_ORDERS[0];
  if ((pit.level || 0) < order.level) { pit.workStatus = 'Bancada inferior inacessível'; return; }
  const extractionCrew = ['rubble', 'marble'].includes(order.id) ? assignedCrew(pit) : workingCrew(pit);
  const crew = extractionCrew.filter(worker => assignExtractionTool(worker, pit));
  if (!crew.length) {
    pit.workStatus = workingCrew(pit).length ? 'Sem ferramenta disponível' : lumberCrew(pit).length ? 'Aguardando trabalhador no posto' : 'Sem trabalhador disponível';
    return;
  }
  const workMinutes = quarryCrewMinutes(crew, dt);
  if (order.id === 'marble') {
    if ((pit.level || 0) < 1) { pit.workStatus = 'Mármore requer pedreira nível 2'; return; }
    if (face.looseMassKg <= 0) { pit.workStatus = 'Sem pedra disponível nesta frente'; return; }
    const mass = Math.min(face.looseMassKg, pitRate(pit, crew) * dt);
    if (mass <= 0) { pit.workStatus = 'Estoque de mármore no posto cheio'; return; }
    face.looseMassKg -= mass; deposit.remainingUnits = Math.max(0, deposit.remainingUnits - mass); pit.stockMarble = (pit.stockMarble || 0) + mass; crew.forEach(worker => { const tool = assignExtractionTool(worker, pit); if (tool) tool.durability = Math.max(0, tool.durability - mass / crew.length / 20); }); pit.workStatus = `Extraindo mármore · ${face.name}`; return;
  }
  if (order.id === 'rubble') {
    if (face.looseMassKg <= 0) { pit.workStatus = 'Sem Pedra de Construção nesta frente'; return; }
    const mass = Math.min(face.looseMassKg, pitRate(pit, crew) * dt);
    if (mass <= 0) { pit.workStatus = 'Estoque de Pedra de Construção cheio'; return; }
    face.looseMassKg -= mass; deposit.remainingUnits = Math.max(0, deposit.remainingUnits - mass); pit.stockStone = (pit.stockStone || 0) + mass; crew.forEach(worker => { const tool = assignExtractionTool(worker, pit); if (tool) tool.durability = Math.max(0, tool.durability - mass / crew.length / 20); }); pit.workStatus = `Extraindo Pedra de Construção · ${face.name}`; return;
  }
  if (order.id === 'wall-blank' || order.id === 'dimension-blank') {
    const wanted = order.id === 'wall-blank' ? 20 : 120;
    if (wanted === 120 && (crew.length < 2 || !pit.derrick || pit.derrick.capacityKg < 120 || !pit.sharedCart)) { pit.workStatus = 'Bloco dimensional requer dois trabalhadores, derrick e carrinho'; return; }
    if (wanted === 120 && face.benchLevel < 1) { pit.workStatus = 'Bancada inferior inacessível'; return; }
    let job = pit.quarryWork;
    if (!job) {
      const blank = face.blanks.find(piece => piece.massKg === wanted && (piece.condition === 'sound' || (order.id === 'wall-blank' && piece.condition === 'weathered')) && !piece.reservedBy);
      if (!blank) { pit.workStatus = wanted === 120 ? 'Sem blank dimensional compatível' : 'Sem blank inteiro compatível'; return; }
      blank.reservedBy = `quarry:${pit.site}`;
      pit.quarryWork = job = { id: `quarry-work-${pit.site}-${state.ticks}`, order: order.id, faceId: face.id, blankId: blank.id, elapsedWorkerMinutes: 0, requiredWorkerMinutes: wanted === 120 ? 120 : 25, separated: false };
    }
    job.elapsedWorkerMinutes += workMinutes;
    if (job.elapsedWorkerMinutes >= job.requiredWorkerMinutes) {
      const index = face.blanks.findIndex(piece => piece.id === job.blankId);
      const [piece] = index >= 0 ? face.blanks.splice(index, 1) : [];
      if (piece) {
        delete piece.reservedBy; deposit.remainingUnits = Math.max(0, deposit.remainingUnits - piece.massKg); job.separated = true;
        piece.location = order.id === 'wall-blank' ? 'quarry-bench' : 'quarry-loading-pad';
        piece.transportRequirement = piece.massKg > 40 ? 'derrick + cart · carga compartilhada até 160 kg' : 'carga normal';
        if (order.id === 'wall-blank') stock.wallBlanks.push(piece); else stock.dimensionBlocks.push(piece);
        pit.loadingPad = order.id === 'dimension-blank' ? { pieceId: piece.id, cargoId: job.id, state: 'separated-on-pad', location: 'quarry-loading-pad' } : pit.loadingPad;
        pit.workStatus = `Blank separado · ${piece.massKg} kg · ${piece.transportRequirement}`;
      }
      pit.quarryWork = null;
    } else pit.workStatus = `${order.label} · ${Math.floor(job.elapsedWorkerMinutes)}/${job.requiredWorkerMinutes} worker-min`;
    return;
  }
  if (order.id === 'special-blank') {
    let job = pit.quarryWork;
    if (!job) {
      const blank = face.blanks.find(piece => piece.condition === 'sound' && piece.eligibleProducts?.some(product => ['roofing-slate', 'millstone', 'setts'].includes(product)) && !piece.reservedBy);
      if (!blank) { pit.workStatus = 'Nenhuma peça especial intacta compatível nesta frente'; return; }
      if (blank.massKg > 40 && (crew.length < 2 || !pit.derrick || pit.derrick.capacityKg < blank.massKg)) { pit.workStatus = 'Blank especial pesado requer nível 2, dois trabalhadores e derrick'; return; }
      blank.reservedBy = `quarry:${pit.site}`;
      pit.quarryWork = job = { id: `quarry-work-${pit.site}-${state.ticks}`, order: order.id, faceId: face.id, blankId: blank.id, elapsedWorkerMinutes: 0, requiredWorkerMinutes: 25 * blank.massKg / 20, separated: false };
    }
    const blank = face.blanks.find(piece => piece.id === job.blankId);
    if (!blank || !blank.eligibleProducts?.some(product => ['roofing-slate', 'millstone', 'setts'].includes(product))) { pit.workStatus = 'Peça reservada não atende à ordem especial'; return; }
    job.elapsedWorkerMinutes += workMinutes;
    if (job.elapsedWorkerMinutes >= job.requiredWorkerMinutes) {
      const index = face.blanks.findIndex(piece => piece.id === job.blankId);
      const [piece] = index >= 0 ? face.blanks.splice(index, 1) : [];
      if (piece) {
        delete piece.reservedBy; deposit.remainingUnits = Math.max(0, deposit.remainingUnits - piece.massKg);
        piece.location = 'quarry-masonry-bench'; piece.transportRequirement = piece.massKg > 40 ? 'derrick + carrinho compartilhado' : 'carga normal';
        stock.dimensionBlocks.push(piece);
        if (piece.massKg > 40) pit.loadingPad = { pieceId: piece.id, cargoId: job.id, state: 'separated-on-pad', location: 'quarry-loading-pad' };
      }
      pit.quarryWork = null; pit.workStatus = `Blank especial separado · ${piece?.massKg || 0} kg · ${piece?.transportRequirement || ''}`;
    } else pit.workStatus = `Separando blank especial · ${Math.floor(job.elapsedWorkerMinutes)}/${Math.floor(job.requiredWorkerMinutes)} worker-min`;
    return;
  }
  if (order.id === 'breakdown-blank') {
    let job = pit.quarryWork;
    if (!job) {
      const blank = face.blanks.find(piece => piece.condition === 'sound' && !piece.reservedBy);
      if (!blank) { pit.workStatus = 'Sem blank intacto para quebra deliberada'; return; }
      blank.reservedBy = `quarry:${pit.site}`;
      pit.quarryWork = job = { id: `quarry-work-${pit.site}-${state.ticks}`, order: order.id, faceId: face.id, blankId: blank.id, elapsedWorkerMinutes: 0, requiredWorkerMinutes: 15 * blank.massKg / 20, separated: false };
    }
    job.elapsedWorkerMinutes += workMinutes;
    if (job.elapsedWorkerMinutes >= job.requiredWorkerMinutes) {
      const index = face.blanks.findIndex(piece => piece.id === job.blankId);
      const [piece] = index >= 0 ? face.blanks.splice(index, 1) : [];
      if (piece) {
        delete piece.reservedBy; deposit.remainingUnits = Math.max(0, deposit.remainingUnits - piece.massKg);
        piece.eligibleProducts = []; piece.condition = 'broken'; piece.location = 'quarry-chip-stock';
        stock.chipsKg.push({ id: `${piece.id}:broken`, massKg: piece.massKg, rockFamily: piece.rockFamily || face.rockFamily, limeCompatible: !!piece.limeCompatible && face.limeCompatible, sourceFaceId: face.id });
      }
      pit.quarryWork = null; pit.workStatus = `Blank quebrado deliberadamente · ${piece?.massKg || 0} kg de chips; reserva intacta debitada`;
    } else pit.workStatus = `Quebrando blank · ${Math.floor(job.elapsedWorkerMinutes)}/${Math.floor(job.requiredWorkerMinutes)} worker-min`;
    return;
  }
  if (order.id === 'dress-wall') {
    const blank = stock.wallBlanks[0];
    if (!blank || blank.massKg !== 20 || blank.condition !== 'sound') { pit.workStatus = 'Sem blank de alvenaria para dress'; return; }
    pit.quarryWork ||= { id: `quarry-work-${pit.site}-${state.ticks}`, order: order.id, blankId: blank.id, elapsedWorkerMinutes: 0, requiredWorkerMinutes: 18 };
    pit.quarryWork.elapsedWorkerMinutes += workMinutes;
    if (pit.quarryWork.elapsedWorkerMinutes >= pit.quarryWork.requiredWorkerMinutes) {
      stock.wallBlanks.shift(); stock.wallingKg += 16; stock.chipsKg.push({ massKg: 3, rockFamily: blank.rockFamily || face.rockFamily, limeCompatible: !!blank.limeCompatible, sourceFaceId: face.id }); stock.finesKg += 1; pit.quarryWork = null; pit.workStatus = 'Bloco vestido · 16 kg walling, 3 kg chips, 1 kg fines';
    } else pit.workStatus = `Dressing block · ${Math.floor(pit.quarryWork.elapsedWorkerMinutes)}/18 worker-min`;
    return;
  }
  if (order.id === 'dress-lintel') {
    const cityBlocks = state.quarryMaterials?.dimensionBlocks || [];
    const blank = stock.dimensionBlocks[0] || cityBlocks[0];
    if (!blank || blank.rockFamily !== 'limestone' || blank.condition !== 'sound' || !blank.eligibleProducts?.includes('lintel') || blank.massKg < 120 || (blank.dimensionsCm || []).join('x') !== '60x40x20') { pit.workStatus = 'A lintel requires one sound 60 × 40 × 20 cm limestone block'; return; }
    if (crew.length < 2) { pit.workStatus = 'Lintel dressing requires two workers and heavy handling'; return; }
    pit.quarryWork ||= { id: `quarry-work-${pit.site}-${state.ticks}`, order: order.id, blankId: blank.id, elapsedWorkerMinutes: 0, requiredWorkerMinutes: 55 };
    pit.quarryWork.elapsedWorkerMinutes += workMinutes;
    if (pit.quarryWork.elapsedWorkerMinutes >= 55) {
      const localIndex = stock.dimensionBlocks.indexOf(blank);
      if (localIndex >= 0) stock.dimensionBlocks.splice(localIndex, 1); else cityBlocks.splice(cityBlocks.indexOf(blank), 1);
      const output = { id: `${pit.quarryWork.id}:lintel`, massKg: 90, dimensionsCm: [60, 30, 20], condition: 'sound' };
      if (localIndex >= 0) stock.lintels.push(output); else { state.quarryMaterials.lintels ||= []; state.quarryMaterials.lintels.push(output); }
      stock.chipsKg.push({ massKg: 24, rockFamily: 'limestone', limeCompatible: !!blank.limeCompatible, sourceFaceId: blank.sourceFaceId }); stock.finesKg += 6; pit.quarryWork = null; pit.workStatus = 'Lintel vestido · 90 kg lintel, 24 kg chips, 6 kg fines';
    }
    else pit.workStatus = `Dressing lintel · ${Math.floor(pit.quarryWork.elapsedWorkerMinutes)}/55 worker-min`;
    return;
  }
  if (order.id === 'split-slate') {
    if (face.rockFamily !== 'slate' || !face.cleavage || !face.flatness || Number(face.flatness) < .7) { pit.workStatus = 'Slate face lacks suitable cleavage or flatness'; return; }
    const blank = stock.dimensionBlocks.find(piece => piece.massKg >= 40 && piece.cleavage && Number(piece.flatness) >= .7);
    if (!blank) { pit.workStatus = 'No intact roofing-grade slate slab'; return; }
    pit.quarryWork ||= { id: `quarry-work-${pit.site}-${state.ticks}`, order: order.id, blankId: blank.id, elapsedWorkerMinutes: 0, requiredWorkerMinutes: 40 };
    pit.quarryWork.elapsedWorkerMinutes += workMinutes;
    if (pit.quarryWork.elapsedWorkerMinutes >= 40) { stock.dimensionBlocks.splice(stock.dimensionBlocks.indexOf(blank), 1); stock.roofingSlateKg += 24; stock.chipsKg.push({ massKg: 12, rockFamily: 'slate', limeCompatible: false }); stock.finesKg += 4; pit.quarryWork = null; pit.workStatus = '40 kg slate → 24 kg roofing slate + 12 kg chips + 4 kg fines'; }
    else pit.workStatus = `Splitting slate · ${Math.floor(pit.quarryWork.elapsedWorkerMinutes)}/40 worker-min`;
    return;
  }
  if (order.id === 'shape-millstone') {
    const blank = stock.dimensionBlocks.find(piece => piece.massKg >= 80 && piece.eligibleProducts?.includes('millstone'));
    if (face.rockFamily !== 'gritstone' || !blank) { pit.workStatus = 'Requires one 80 kg millstone-grade gritstone blank'; return; }
    pit.quarryWork ||= { id: `quarry-work-${pit.site}-${state.ticks}`, order: order.id, blankId: blank.id, elapsedWorkerMinutes: 0, requiredWorkerMinutes: 90 };
    pit.quarryWork.elapsedWorkerMinutes += workMinutes;
    if (pit.quarryWork.elapsedWorkerMinutes >= 90) { stock.dimensionBlocks.splice(stock.dimensionBlocks.indexOf(blank), 1); stock.millstones.push({ id: `${pit.quarryWork.id}:millstone`, massKg: 50, condition: 'sound' }); stock.chipsKg.push({ massKg: 24, rockFamily: 'gritstone', limeCompatible: false }); stock.finesKg += 6; pit.quarryWork = null; pit.workStatus = 'Millstone shaped · 50 kg stone + 24 kg chips + 6 kg fines'; }
    else pit.workStatus = `Shaping millstone · ${Math.floor(pit.quarryWork.elapsedWorkerMinutes)}/90 worker-min`;
    return;
  }
  if (order.id === 'dress-setts') {
    if (face.rockFamily !== 'granite') { pit.workStatus = 'Setts require granite paving stock'; return; }
    const blank = stock.dimensionBlocks.find(piece => piece.massKg >= 40 && piece.rockFamily === 'granite' && piece.eligibleProducts?.includes('setts'))
      || stock.wallBlanks.find(piece => piece.massKg >= 40 && piece.rockFamily === 'granite' && piece.eligibleProducts?.includes('setts'));
    if (!blank) { pit.workStatus = 'Falta um blank de granito de 40 kg para setts'; return; }
    pit.quarryWork ||= { id: `quarry-work-${pit.site}-${state.ticks}`, order: order.id, elapsedWorkerMinutes: 0, requiredWorkerMinutes: 55 };
    pit.quarryWork.elapsedWorkerMinutes += workMinutes;
    pit.quarryWork.blankId = blank.id;
    if (pit.quarryWork.elapsedWorkerMinutes >= 55) { const list = stock.dimensionBlocks.includes(blank) ? stock.dimensionBlocks : stock.wallBlanks; list.splice(list.indexOf(blank), 1); stock.settsKg += 28; stock.chipsKg.push({ massKg: 9, rockFamily: 'granite', limeCompatible: false }); stock.finesKg += 3; pit.quarryWork = null; pit.workStatus = '40 kg granite → 28 kg setts + 9 kg chips + 3 kg fines'; }
    else pit.workStatus = `Dressing granite setts · ${Math.floor(pit.quarryWork.elapsedWorkerMinutes)}/55 worker-min`;
    return;
  }
  if (order.id === 'grade-chips') {
    const batch = stock.chipsKg.reduce((sum, chip) => sum + (['limestone', 'granite'].includes(chip.rockFamily) ? chip.massKg : 0), 0);
    if (batch < 20) { pit.workStatus = 'Faltam 20 kg de chips compatíveis'; return; }
    pit.quarryWork ||= { id: `quarry-work-${pit.site}-${state.ticks}`, order: order.id, elapsedWorkerMinutes: 0, requiredWorkerMinutes: 15 };
    pit.quarryWork.elapsedWorkerMinutes += workMinutes;
    if (pit.quarryWork.elapsedWorkerMinutes >= 15) { consumeQuarryChips(stock.chipsKg, 20, chip => ['limestone', 'granite'].includes(chip.rockFamily)); stock.aggregateKg += 18; stock.finesKg += 2; pit.quarryWork = null; pit.workStatus = '20 kg chips → 18 kg aggregate + 2 kg fines'; }
    else pit.workStatus = `Grading chips · ${Math.floor(pit.quarryWork.elapsedWorkerMinutes)}/15 worker-min`;
    return;
  }
  if (order.id === 'lime-feed') {
    const batch = stock.chipsKg.reduce((sum, chip) => sum + (chip.rockFamily === 'limestone' && chip.limeCompatible ? chip.massKg : 0), 0);
    if (batch < 20) { pit.workStatus = 'Incompatible kiln feed · 20 kg limestone chips required'; return; }
    pit.quarryWork ||= { id: `quarry-work-${pit.site}-${state.ticks}`, order: order.id, elapsedWorkerMinutes: 0, requiredWorkerMinutes: 10 };
    pit.quarryWork.elapsedWorkerMinutes += workMinutes;
    if (pit.quarryWork.elapsedWorkerMinutes >= 10) { consumeQuarryChips(stock.chipsKg, 20, chip => chip.rockFamily === 'limestone' && chip.limeCompatible); stock.kilnFeedKg += 20; pit.quarryWork = null; pit.workStatus = '20 kg limestone chips sorted to kiln feed'; }
    else pit.workStatus = `Sorting kiln feed · ${Math.floor(pit.quarryWork.elapsedWorkerMinutes)}/10 worker-min`;
    return;
  }
  if ((state.charcoal || 0) < 4) { pit.workStatus = 'Faltam 4 kg de charcoal'; return; }
  if (stock.kilnFeedKg < 20) { pit.workStatus = 'Faltam 20 kg de kiln feed qualificado'; return; }
  pit.quarryWork ||= { id: `quarry-work-${pit.site}-${state.ticks}`, order: order.id, elapsedWorkerMinutes: 0, requiredWorkerMinutes: 70 };
  pit.quarryWork.elapsedWorkerMinutes += workMinutes;
  if (pit.quarryWork.elapsedWorkerMinutes >= 70) { state.charcoal -= 4; stock.kilnFeedKg -= 20; stock.quicklimeKg += 10; stock.kilnResidueKg += 2; stock.gaseousLossKg += 8; pit.quarryWork = null; pit.workStatus = '20 kg kiln feed → 10 kg quicklime + 2 kg kiln residue + 8 kg process loss'; }
  else pit.workStatus = `Burning lime · ${Math.floor(pit.quarryWork.elapsedWorkerMinutes)}/70 worker-min`;
}
function consumeQuarryChips(chips, amount, predicate = () => true) {
  let remaining = amount;
  for (let i = 0; i < chips.length && remaining > 0; i++) {
    const chip = chips[i];
    if (!predicate(chip)) continue;
    const take = Math.min(remaining, chip.massKg); chip.massKg -= take; remaining -= take;
  }
  for (let i = chips.length - 1; i >= 0; i--) if (chips[i].massKg <= 1e-6) chips.splice(i, 1);
}
function quarryCrewMinutes(crew, dt) {
  return crew.reduce((sum, worker) => {
    const tool = state.extractionTools.find(item => item.id === worker.extractionToolId);
    if (!tool) return sum;
    const sharp = tool.edge === 'steel' ? 1.15 : 1;
    return sum + dt * sharp;
  }, 0);
}
function depositForPit(pit) {
  if (!pit?.resourcePlaceId) return null;
  const place = extractionPlaces('mine').find(item => String(item.id) === String(pit.resourcePlaceId)) || { id: pit.resourcePlaceId, x: pit.x, y: pit.y, type: 'mine', rank: pit.depositRank };
  return ensureMineralDeposit(place, pit.mapSet || currentMapSet);
}
const pitSeams = pit => depositForPit(pit)?.seams || [];
const selectedSeam = pit => pitSeams(pit).find(seam => seam.id === pit.selectedSeamId) || pitSeams(pit).find(seam => seam.mineral === 'iron') || pitSeams(pit)[0] || null;
const workerLimitForPit = pit => (pit.level || 0) >= 1 ? 4 : 2;
const workerLoadForPit = pit => (pit.level || 0) >= 1 ? 40000 : 20000;
const oreName = mineral => MINERAL_SEAMS[mineral]?.label || mineral;
function assignExtractionTool(actor, pit) {
  state.extractionTools ||= [];
  let tool = state.extractionTools.find(item => item.id === actor.extractionToolId && item.durability > 0 && item.type === pit.type);
  if (tool) return tool;
  tool = state.extractionTools.find(item => item.type === pit.type && item.durability > 0 && (item.assignedTo == null || item.assignedTo === actor.id));
  if (tool) { tool.assignedTo = actor.id; actor.extractionToolId = tool.id; }
  return tool || null;
}
function addMetalStock(id, amount) {
  const free = Math.max(0, (storageCap() - storedUnits()) * 100);
  const added = Math.min(amount, free);
  state.metals[id] = (state.metals[id] || 0) + added;
  if (added < amount && !state.storageWarned) { state.storageWarned = true; say('O depósito está cheio. A carga ficou aguardando em vez de se perder.'); }
  return added;
}
function creditMinedOre(pit, seam, grams) {
  if (!(grams > 0) || !seam) return;
  const id = MINERAL_SEAMS[seam.mineral]?.id || 'ironOre';
  const kg = grams / 1000;
  const assayPpm = seam.gradePpm || MINERAL_SEAMS[seam.mineral]?.assayPpm || 1;
  const oldKg = state.metals[id] || 0;
  state.oreGrades ||= {};
  state.oreGrades[id] = oldKg > 0 ? ((state.oreGrades[id] || assayPpm) * oldKg + assayPpm * kg) / (oldKg + kg) : assayPpm;
  state.metals[id] = oldKg + kg;
  state.oreLots ||= [];
  state.oreLots.push({ id, mineral: seam.mineral, seamId: seam.id, sourcePit: pit.site, occurrence: seam.occurrence || 'ore-lot', quantityKg: kg, gradePpm: assayPpm });
}
function consumeOreLots(id, amount) {
  const lots = state.oreLots || (state.oreLots = []);
  let remaining = amount, gradeTotal = 0, consumed = 0;
  for (let i = 0; i < lots.length && remaining > 1e-9; i++) {
    const lot = lots[i];
    if (lot.id !== id || lot.quantityKg <= 0) continue;
    const take = Math.min(remaining, lot.quantityKg);
    gradeTotal += take * lot.gradePpm; consumed += take; remaining -= take; lot.quantityKg -= take;
  }
  for (let i = lots.length - 1; i >= 0; i--) if (lots[i].quantityKg <= 1e-9) lots.splice(i, 1);
  return consumed > 1e-9 ? gradeTotal / consumed : null;
}
function advanceMines(dt) {
  state.buildings.filter(building => building.type === 'quarry' && isDone(building)).forEach(pit => {
    const deposit = stoneDepositForPit(pit);
    if (deposit && deposit.remainingUnits > 0) processQuarryOrder(pit, dt);
    else if (!deposit || deposit.remainingUnits <= 0) pit.workStatus = 'Depósito de pedra esgotado';
    advanceQuarryCart(pit, dt);
  });
  state.buildings.filter(building => building.type === 'mine' && isDone(building)).forEach(pit => {
    const seam = selectedSeam(pit);
    if (!seam || seam.remainingGrams <= 0) { pit.workStatus = 'Veio esgotado'; return; }
    if (pit.underConstruction) return;
    const crew = assignedCrew(pit).filter(worker => assignExtractionTool(worker, pit));
    if (!crew.length) { pit.workStatus = lumberCrew(pit).length ? 'Sem ferramenta disponível' : 'Sem trabalhador disponível'; return; }
    const mined = Math.min(Math.max(0, pitRate(pit, crew)) * 1000 * dt, seam.remainingGrams);
    if (mined > 0) {
      seam.remainingGrams -= mined;
      pit.stockGrams = (pit.stockGrams || 0) + mined;
      creditMinedOre(pit, seam, mined);
      crew.forEach(worker => { const tool = assignExtractionTool(worker, pit); if (tool) tool.durability = Math.max(0, tool.durability - mined / crew.length / 20000); });
      pit.workStatus = 'Extraindo continuamente';
    }
  });
}
function quarryMaterialMass(materials = state.quarryMaterials) {
  if (!materials) return 0;
  return (materials.wallingKg || 0) + (materials.dimensionBlocks || []).reduce((sum, piece) => sum + (piece.massKg || 0), 0)
    + (materials.lintels || []).reduce((sum, piece) => sum + (piece.massKg || 0), 0) + (materials.aggregateKg || 0)
    + (materials.settsKg || 0) + (materials.roofingSlateKg || 0) + (materials.quicklimeKg || 0)
    + (materials.roofingSlatesKg || 0) + (materials.limePuttyKg || 0) + (materials.mortarKg || 0) + (materials.plasterKg || 0)
    + (materials.millstones || []).reduce((sum, piece) => sum + (piece.massKg || 0), 0);
}
function advanceQuarryCart(pit, dt) {
  const cart = pit.sharedCart;
  if (!cart || (!pit.loadingPad && !cart.cargo)) return;
  const stock = quarryInventory(pit);
  if (cart.cargo) {
    cart.tripRemaining = Math.max(0, (cart.tripRemaining || 0) - dt);
    pit.workStatus = cart.tripRemaining > 0 ? `Carrinho a caminho da City · ${Math.ceil(cart.tripRemaining)} min` : 'Carrinho chegou à City';
    if (cart.tripRemaining > 0) return;
    const cargo = cart.cargo;
    const occupiedWithoutCargo = storedUnits() - cargo.massKg;
    if (storageCap() - occupiedWithoutCargo < cargo.massKg) { pit.workStatus = 'Depósito da City sem espaço para bloco dimensional'; return; }
    state.quarryMaterials ||= newGameState().quarryMaterials;
    state.quarryMaterials.dimensionBlocks ||= [];
    cargo.location = 'city-quarry-stock';
    state.quarryMaterials.dimensionBlocks.push(cargo);
    cart.cargo = null; cart.cargoId = null; cart.tripRemaining = 0;
    pit.workStatus = `Bloco dimensional entregue à City · ${cargo.massKg} kg`;
    return;
  }
  const piece = stock.dimensionBlocks.find(item => item.id === pit.loadingPad.pieceId);
  if (!piece) { pit.loadingPad = null; pit.workStatus = 'Pátio de carga vazio'; return; }
  if ((cart.capacityKg || 160) < piece.massKg) { pit.workStatus = `Carrinho suporta ${cart.capacityKg || 160} kg; bloco tem ${piece.massKg} kg`; return; }
  if (storageCap() - storedUnits() < piece.massKg) { pit.workStatus = 'Depósito da City sem espaço para reservar o bloco'; return; }
  stock.dimensionBlocks.splice(stock.dimensionBlocks.indexOf(piece), 1);
  piece.location = 'shared-quarry-cart';
  piece.transportRequirement = `carrinho compartilhado · ${cart.capacityKg || 160} kg por viagem`;
  cart.cargo = piece; cart.cargoId = piece.id; cart.tripRemaining = Math.max(1, Number(cart.tripMinutes || 8));
  pit.loadingPad = null;
  pit.workStatus = `Bloco carregado uma única vez · ${piece.massKg} kg · em trânsito para a City`;
}
const isPit = building => !!PIT_GOODS[building?.type];
// Mapa onde a construção fica. Sem registro (saves antigos, casarão), é City.
const buildingMapId = building => building?.mapId || 'city';
const pitHasExtractableReserve = pit => pit.type === 'mine'
  ? (selectedSeam(pit)?.remainingGrams || 0) > 0
  : ['rubble', 'marble'].includes(pit.quarryOrder || 'rubble')
    && (stoneDepositForPit(pit)?.remainingUnits || 0) > 0
    && (selectedQuarryFace(pit)?.looseMassKg || 0) > 0;
const crewWorkBonus = (building, crew) => crew.reduce((sum, worker) => sum + gearBonus(worker, 'work') + tradeWorkBonus(worker, hookOf(building)) / 2, 0);
const assignedCrew = building => lumberCrew(building).filter(worker => worker.buildSite == null);
const pitRate = (pit, crew = assignedCrew(pit)) => pit.type === 'mine'
  ? crew.reduce((sum, actor) => { const tool = (state.extractionTools || []).find(item => item.id === actor.extractionToolId && item.durability > 0); return sum + (tool ? (tool.edge === 'steel' ? 20 / 960 : 20 / 1200) * (1 + gearBonus(actor, 'work') + tradeWorkBonus(actor, 'mine') / 2) : 0); }, 0)
  : pit.type === 'quarry' ? (pit.quarryOrder === 'marble' ? MARBLE_RATE_PER_WORKER : PIT_GOODS.quarry.rate) * crew.filter(actor => assignExtractionTool(actor, pit)).length * (1 + crewWorkBonus(pit, crew)) : 0;
// Metal rende 0,025: duas casas cortariam pra 0,03.
const fineRate = value => value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 3 });
const CREW_TYPES = ['lumber', 'quarry', 'mine'];
function freeWorkers() {
  return state.workers.filter(worker => worker.alive && worker.buildSite == null && !worker.manorJob && !CREW_TYPES.includes(worker.workplace?.type));
}
// Disponível = sem trabalho: sem posto, sem obra, sem vaga no Casarão e sem ofício fixo (cobrador, pescador, caçador).
// As listas de quem enviar para um trabalho mostram só esses, para ninguém ser tirado do posto que já tem.
const workerIsAvailable = worker => !!worker && worker.alive && !worker.workplace && worker.buildSite == null && !worker.manorJob
  && !['collector', 'fisher', 'hunter'].includes(worker.profession);
// Clique no nome: entra ou sai da equipe. Quem entra larga o trabalho que tinha.
function togglePitWorker(site, workerId) {
  // Serve às pedreiras, minas, Cabana do Lenhador e casas de produção: a mesma lista de nomes escala quem trabalha ali.
  const pit = state.buildings.find(building => building.site === site && (isPit(building) || building.type === 'lumber' || PRODUCER_TYPES.includes(building.type)) && isDone(building));
  const worker = state.workers.find(item => String(item.id) === String(workerId) && item.alive);
  if (!pit || !worker) return;
  const name = buildingName(pit);
  const limit = pit.type === 'lumber' ? 3 : PRODUCER_TYPES.includes(pit.type) ? PRODUCER_MAX_CREW : workerLimitForPit(pit);
  if (worker.workplace?.site === pit.site) {
    worker.workplace = null;
    const tool = state.extractionTools?.find(item => item.id === worker.extractionToolId);
    if (tool) tool.assignedTo = null;
    worker.extractionToolId = null;
    say(pit.type === 'lumber' ? `${worker.name} largou o machado e voltou pro trabalho de antes.` : PRODUCER_TYPES.includes(pit.type) ? `${worker.name} saiu de ${name}.` : `${worker.name} largou a picareta ${pit.type === 'quarry' ? 'na Pedreira' : 'no Campo de Mineração'} e voltou pro trabalho de antes.`);
  } else {
    if (lumberCrew(pit).length >= limit) { say(pit.type === 'lumber' ? 'A cabana já tem três lenhadores. Um quarto só ia atrapalhar.' : `${name} já tem ${limit} trabalhadores neste nível.`); return; }
    if (worker.manorJob) clearManorJob(worker);
    worker.workplace = pit;
    worker.jobSite = null;
    interruptTavernVisit(worker);
    say(pit.type === 'lumber' ? `${worker.name} foi cortar lenha. Pediu um machado melhor. Não ganhou.` : PRODUCER_TYPES.includes(pit.type) ? `${worker.name} foi trabalhar em ${name}.` : pit.type === 'quarry' ? `${worker.name} foi quebrar pedra. Disse que as costas aguentam. Não aguentam.` : `${worker.name} foi cavar metal. Volta mais sujo e mais pobre.`);
  }
  worker.route = []; worker.finalPoint = null; worker.wait = 0; worker.workTrip = false;
  renderPanel(); updateHud();
}
// Equipe das extrações (Cabana do Lenhador, Pedreira e Mina), sempre no topo do painel da construção.
// Em cima, quem já trabalha ali (botão Tirar); embaixo, quem pode vir (botão Colocar): primeiro quem tem
// o ofício do lugar, depois os à toa, depois quem está em outro trabalho; quem está em obra por último.
// O cobrador não entra na lista. Com a equipe cheia, os de fora ficam bloqueados até alguém sair.
function crewListHTML(building, max, detail) {
  // Primeiro as regras do jogo decidem onde cada um está (o Lenhador entra sozinho numa cabana com vaga, o Minerador
  // numa pedreira ou mina); só depois a lista é montada. Antes, quem entrava durante o desenho aparecia como disponível.
  state.workers.forEach(worker => { if (worker.alive && !worker.workplace && worker.buildSite == null) workplaceOf(worker); });
  const crew = lumberCrew(building);
  const trade = building.type === 'lumber' ? 'woodcutter' : PRODUCER_PROFESSIONS[building.type] || 'miner';
  const doing = worker => worker.buildSite != null ? 'em obra'
    : worker.workplace ? workPlaceName(worker.workplace).replace(/^(na|no|em) /, '')
    : workplaceOf(worker) ? workPlaceName(workplaceOf(worker)).replace(/^(na|no|em) /, '') : 'à toa';
  const rank = worker => worker.buildSite != null ? 3 : worker.profession === trade ? 0 : !worker.workplace && !worker.profession ? 1 : 2;
  // Só quem está sem trabalho aparece para ser colocado; quem já tem posto precisa ser tirado de lá primeiro.
  const others = state.workers.filter(worker => workerIsAvailable(worker))
    .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, 'pt-BR'));
  const full = crew.length >= max;
  const button = (worker, here) => `<button type="button" class="pit-worker${here ? ' here' : ''}" data-pit="${building.site}" data-worker="${worker.id}" aria-pressed="${here}" ${!here && full ? 'disabled' : ''}>
      <span><b>${worker.name}</b><small>${here ? 'trabalhando aqui' : doing(worker)}${worker.profession && PROFESSIONS[worker.profession] ? ` · ${professionName(worker)}` : ''} · ${detail(worker)}</small></span><em>${here ? 'Tirar' : 'Colocar'}</em></button>`;
  return `<section class="inspector-section crew-box"><h4>Equipe · ${crew.length} de ${max}</h4>
    <div class="pit-crew">${crew.map(worker => button(worker, true)).join('') || '<p class="pit-hint">Ninguém trabalhando aqui. Coloque alguém da lista abaixo.</p>'}</div>
    <h4>Disponíveis${full ? ' · equipe cheia: tire alguém para trocar' : ''}</h4>
    <div class="pit-crew">${others.map(worker => button(worker, false)).join('') || '<div class="empty-state">Nenhum camponês disponível. Tire alguém de outro posto ou construa um casebre.</div>'}</div></section>`;
}
const extractorDetail = (withEdge = false) => worker => {
  const tool = state.extractionTools?.find(item => item.id === worker.extractionToolId);
  return `${tool ? `Ferramenta${withEdge ? ` ${tool.edge === 'steel' ? 'aço' : 'ferro'}` : ''} ${formatMass(tool.durability)}/${tool.maxDurability} cargas` : 'sem ferramenta'} · Extrator nv ${tradeLevel(worker, 'extractor')}`;
};
function pitBoxHTML(pit) {
  const maxCrew = workerLimitForPit(pit);
  if (pit.type === 'quarry') {
    const deposit = stoneDepositForPit(pit);
    const selectedOrder = QUARRY_ORDERS.find(order => order.id === pit.quarryOrder) || QUARRY_ORDERS[0];
    return `${crewListHTML(pit, maxCrew, extractorDetail())}
      <section class="inspector-section"><h4>Produção da Pedreira</h4>
      <label class="pit-hint">Buscar <select data-quarry-order="${pit.site}">${QUARRY_ORDERS.map(order => `<option value="${order.id}"${order.id === (pit.quarryOrder || 'rubble') ? ' selected' : ''}${order.level > (pit.level || 0) ? ' disabled' : ''}>${order.label}${order.level > (pit.level || 0) ? ' · nível 2' : ''}</option>`).join('')}</select></label>
      <p class="pit-hint">${QUARRY_ORDER_OUTPUT[selectedOrder.id] || ''}</p>
      <p class="pit-hint">${pit.workStatus || 'Aguardando trabalho'} · no posto: ${formatMass(pit.stockStone || 0)} kg de Pedra de Construção e ${formatMass(pit.stockMarble || 0)} kg de Mármore · reserva: ${formatMass(deposit?.remainingUnits || 0)} kg</p>
      ${pit.level ? '' : `<button type="button" class="hut-upgrade" data-pit-upgrade="${pit.site}" ${state.stone < 20 || (state.metals.iron || 0) < 1 ? 'disabled' : ''}>Ampliar nível 2 · 20 kg de Pedra de Construção e 1 kg de ferro</button>`}</section>`;
  }
  if (pit.type === 'mine') {
    const seams = pitSeams(pit), active = selectedSeam(pit);
    return `${crewListHTML(pit, maxCrew, extractorDetail(true))}
      <section class="inspector-section"><h4>Veio de trabalho</h4>
      <label class="pit-hint">Selecionar veio <select data-seam-pit="${pit.site}">${seams.map(seam => `<option value="${seam.id}"${seam.id === active?.id ? ' selected' : ''}${seam.access === 'deep' && (pit.level || 0) < 1 ? ' disabled' : ''}>${oreName(seam.mineral)} · ${seam.access === 'deep' ? 'profundo' : 'raso'}${seam.access === 'deep' && (pit.level || 0) < 1 ? ' · nível 2' : ''}</option>`).join('')}</select></label>
      <p class="pit-hint">Teor aproximado ${(active?.gradePpm || 0).toLocaleString('pt-BR')} ppm · ${(active?.remainingGrams || 0).toLocaleString('pt-BR')} g restantes · ${(pit.stockGrams || 0).toLocaleString('pt-BR')} g no posto</p>
      <p class="pit-hint">${pit.workStatus || 'Aguardando trabalho'} · carga máxima ${(workerLoadForPit(pit) / 1000)} kg por trabalhador</p>
      ${pit.level ? '' : `<button type="button" class="hut-upgrade" data-pit-upgrade="${pit.site}" ${state.stone < 20 || (state.metals.iron || 0) < 1 ? 'disabled' : ''}>Ampliar para nível 2 · 20 kg Pedra de Construção, 1 kg ferro</button>`}</section>`;
  }
  const reserve = stoneDepositForPit(pit)?.remainingUnits || 0;
  return `${crewListHTML(pit, maxCrew, extractorDetail())}
    <section class="inspector-section"><p class="pit-hint">${pit.workStatus || 'Aguardando trabalho'} · ${formatMass(pit.stockStone || 0)} pedra no posto · ${formatMass(reserve)} de reserva restante</p>${pit.level ? '' : `<button type="button" class="hut-upgrade" data-pit-upgrade="${pit.site}">Ampliar nível 2 · 20 pedra, 1 kg ferro</button>`}</section>`;
}
function upgradePit(site) {
  const pit = state.buildings.find(building => building.site === site && isPit(building) && isDone(building));
  if (!pit || (pit.level || 0) >= 1) return;
  const missing = [];
  if (state.stone < 20) missing.push(`${formatMass(20 - state.stone)} de Pedra de Construção`);
  if ((state.metals.iron || 0) < 1) missing.push(`${formatMass(1 - (state.metals.iron || 0))} kg de ferro trabalhado`);
  if (missing.length) { showConstructionWarning(buildingName(pit), missing); return; }
  state.stone -= 20; state.metals.iron -= 1;
  startUpgrade(pit, { kind: 'pit' }, `Ampliação de ${buildingName(pit)} para o nível 2`);
}
function setLumberCrew(site, change) {
  const camp = state.buildings.find(building => building.site === site && building.type === 'lumber' && isDone(building));
  if (!camp) return;
  const crew = lumberCrew(camp);
  if (change > 0) {
    if (crew.length >= 3) { say('A cabana já tem três lenhadores. Um quarto só ia atrapalhar.'); return; }
    const worker = freeWorkers()[0];
    if (!worker) { say('Nenhum camponês livre. Construa um casebre ou tire alguém de outra cabana.'); return; }
    worker.workplace = camp; interruptTavernVisit(worker); worker.route = []; worker.finalPoint = null; worker.wait = 0; worker.workTrip = false;
    say(`${worker.name} foi cortar lenha. Pediu um machado melhor. Não ganhou.`);
  } else {
    const worker = crew[crew.length - 1];
    if (!worker) return;
    worker.workplace = null; worker.route = []; worker.finalPoint = null; worker.wait = 0; worker.workTrip = false;
    say(`${worker.name} largou o machado e voltou para a fazenda.`);
  }
  renderPanel(); updateHud();
}
function lumberBoxHTML(camp) {
  const groves = buildingMapId(camp) === 'wilds' && (camp.mapSet || 1) === WILDLIFE_MAP_SET ? state.groves : [];
  return `${crewListHTML(camp, 3, worker => `Lenha nv ${Math.floor(worker.skills?.woodcutting || 0)}`)}
    <section class="inspector-section"><h4>Silvicultura</h4><label>Política <select data-forest-policy="${camp.site}">${Object.entries(FOREST_POLICIES).map(([id, policy]) => `<option value="${id}" ${forestPolicy(camp) === policy ? 'selected' : ''}>${policy.name}</option>`).join('')}</select></label><p>A madeira entra no estoque continuamente pela taxa da equipe. Cortar, caminhar e entregar são detalhes visuais.</p></section>
    ${groves.length ? `<section class="inspector-section"><h4>Fonte da madeira</h4><label>Fonte <select data-lumber-grove="${camp.site}"><option value="">Madeira comum</option>${groves.map(grove => `<option value="${grove.id}" ${camp.grove === grove.id ? 'selected' : ''}>${grove.name} · ${formatMass(grove.logs)} toras</option>`).join('')}</select></label></section>` : ''}`;
}

function rates() {
  const sum = state.buildings.reduce((sum, building) => {
    const def = BUILDINGS.find(item => item.id === building.type);
    if (def && isDone(building)) {
      // Provisões comestíveis, pelo quanto alimentam: trigo cru não conta; o moinho conta a farinha que mói.
      // A padaria não soma: o produto alimenta o mesmo que os ingredientes que gasta.
      if (building.type === 'farm') sum.grain += (farmFoodId(building) === 'wheat' ? 0 : farmOutput(building) * foodFeeds(farmFoodId(building))) + (farmType(building.produce).secondary ? farmSecondaryRate(building) * foodFeeds(farmType(building.produce).secondary) : 0);
      else if (!['mill', 'bakery'].includes(building.type)) sum.grain += def.grain;
      sum.people += def.people;
    }
    return sum;
  }, { gold: 0, grain: 0, timber: 0, stone: 0, marble: 0, metal: 0, people: 0 });
  state.buildings.filter(building => isPit(building) && isDone(building)).forEach(pit => {
    if (!pitHasExtractableReserve(pit)) return;
    if (pit.type === 'mine') sum.metal += pitRate(pit);
    else if (pit.quarryOrder === 'marble') sum.marble += pitRate(pit);
    else sum.stone += pitRate(pit);
  });
  state.workers.filter(worker => worker.alive && worker.profession === 'fisher').forEach(worker => { sum.grain += FISHING_RATE * (1 + skillOf(worker, 'fishing') / 100); });
  state.buildings.filter(building => building.type === 'lumber' && isDone(building)).forEach(camp => { sum.timber += lumberRateOf(camp); });
  sum.timber += manorGatherRate('wood');
  sum.stone += manorGatherRate('stone');
  // Farinha: o moinho só mói o trigo que existe; sem estoque, fica limitado ao que as fazendas colhem.
  sum.grain += (state.food.wheat || 0) > 0.5 ? millCapacity() : Math.min(millCapacity(), foodProduction().wheat);
  const administration = manorBonusMultiplier('administration');
  sum.grain *= administration; sum.timber *= administration; sum.stone *= administration; sum.marble *= administration; sum.metal *= administration;
  sum.grain -= foodDemand();
  return sum;
}

// ==========================================================================
// Salários são pagos uma vez por dia, ao meio-dia (payWages). O consumo da taverna é pago pela bolsa de quem bebe.
// ==========================================================================
const wageTax = percent => money(WORKER_WAGE * percent / 100);
// Cada personagem tem a própria bolsa. Trabalhadores recebem salário ao meio-dia
// e pagam dela o imposto e a taverna. Heróis enchem a bolsa com loot.
const purseOf = actor => actor?.purse || 0;
const dailyWages = () => state.workers.filter(worker => worker.alive).length * WORKER_WAGE;
function lootHero(hero, amount) { hero.purse = purseOf(hero) + amount; }
const openTavern = () => state.buildings.find(building => building.type === 'tavern' && isDone(building)) || null;
const tavernRate = actor => actor.className === 'Peasant' ? 1 : actor.prestige ? 3 : 2;
function dailyTaxEstimate() {
  return state.workers.filter(worker => worker.alive).length * wageTax(state.taxPercent);
}
function tavernSpot(actor, tavern) {
  if (!actor.tavernSpot || actor.tavernSpot.site !== tavern.site) {
    actor.tavernSpot = { site: tavern.site, x: tavern.x + (Math.random() * 4 - 2), y: Math.min(198, tavern.y + 1 + Math.random() * 1.5) };
  }
  return actor.tavernSpot;
}
function goDrink(actor, tavern) {
  const spot = tavernSpot(actor, tavern);
  if (Math.hypot(actor.x - spot.x, actor.y - spot.y) < 1.2) { actor.wait = 2; return; }
  if (actor.className === 'Peasant' && (actor.mapId || 'city') === 'city') routeToPoint(actor, { x: spot.x, y: spot.y - 1.2 });
  else { routeActor(actor, nearestNode(spot)); actor.finalPoint = { x: spot.x, y: spot.y }; }
}
function isDrinking(actor) {
  const tavern = openTavern();
  return !!tavern && actor.drinkUntil > state.minutes && actor.tavernSpot?.site === tavern.site
    && Math.hypot(actor.x - actor.tavernSpot.x, actor.y - actor.tavernSpot.y) < 1.5;
}
const alcoholismOf = actor => Math.max(0, Math.min(100, Number(actor?.skills?.alcoholism) || 0));
function interruptTavernVisit(actor) {
  if (!actor) return;
  actor.drinkUntil = 0;
  actor.tavernTripSite = null;
  actor.tavernBreakMinutes = 0;
  actor.nextTavernAt = state.minutes + 720 + Math.floor(Math.random() * 360);
  actor.route = []; actor.goal = null; actor.finalPoint = null; actor.wait = 0;
}
function tavernPause(actor) {
  if (actor.buildSite != null || actor.carrying) return false;
  const tavern = openTavern();
  if (!tavern) {
    actor.drinkUntil = 0;
    actor.tavernTripSite = null;
    return false;
  }
  if (actor.drinkUntil > state.minutes || actor.tavernTripSite === tavern.site) {
    actor.task = actor.drinkUntil > state.minutes ? 'Bebendo na taverna' : 'Indo fazer uma pausa na taverna';
    if ((actor.mapId || 'city') !== 'city') { travelToMap(actor, 'city', actor.mapSet || 1); return true; }
    const spot = tavernSpot(actor, tavern);
    if (Math.hypot(actor.x - spot.x, actor.y - spot.y) >= 1.2) { goDrink(actor, tavern); return true; }
    if (actor.drinkUntil <= state.minutes) {
      const level = alcoholismOf(actor);
      const breakMinutes = actor.tavernBreakMinutes || (8 + Math.round(level * 0.52));
      const interval = Math.max(360, 1080 + Math.floor(Math.random() * 360) - Math.round(level * 3.2));
      actor.drinkUntil = state.minutes + breakMinutes;
      actor.nextTavernAt = state.minutes + interval;
      actor.tavernTripSite = null;
      actor.tavernBreakMinutes = 0;
      actor.task = 'Bebendo na taverna';
      actor.wait = 1;
    }
    return true;
  }
  if (!Number.isFinite(actor.nextTavernAt)) actor.nextTavernAt = state.minutes + 600 + Math.floor(Math.random() * 480);
  if (state.minutes < actor.nextTavernAt) return false;
  if (purseOf(actor) < 0.2) { actor.nextTavernAt = state.minutes + 180; return false; }
  actor.tavernTripSite = tavern.site;
  actor.tavernBreakMinutes = 8 + Math.round(alcoholismOf(actor) * 0.52);
  actor.task = 'Indo fazer uma pausa na taverna';
  if ((actor.mapId || 'city') !== 'city') { travelToMap(actor, 'city', actor.mapSet || 1); return true; }
  goDrink(actor, tavern);
  return true;
}
// Uma vez por segundo de jogo (speed minutos): anota o consumo de quem está bebendo.
function accrueTavern(minutesPassed) {
  [...state.heroes, ...state.workers].filter(actor => actor.alive).forEach(actor => {
    actor.skills ||= {};
    const level = alcoholismOf(actor);
    if (isDrinking(actor)) {
      const charge = (actor.tavernRemainder || 0) + tavernRate(actor) * minutesPassed / 60;
      const due = Math.floor((charge + 1e-9) * 100) / 100;
      const paid = Math.min(Math.floor((purseOf(actor) + 1e-9) * 100) / 100, due);
      actor.tavernRemainder = Math.max(0, charge - due);
      actor.purse = purseOf(actor) - paid;
      recordSale(openTavern(), paid, 'entertainment', 'Consumo na taverna');
      actor.skills.alcoholism = Math.min(100, level + minutesPassed * 0.6 * (1 - level / 130));
    } else {
      const working = actor.className !== 'Peasant' || !!(actor.workplace || actor.jobSite || actor.buildSite != null || actor.profession);
      actor.skills.alcoholism = Math.max(0, level - minutesPassed * (working ? 0.0025 : 0.0006));
    }
  });
}
// ==========================================================================
// Tributação física. Cada construção que vende tem dois saldos: o caixa comercial (paga salários e compras
// dela) e o cofre fiscal (o imposto devido à Coroa). O tesouro do monarca (state.gold, no Casarão) só recebe
// imposto quando o cobrador leva o ouro até lá. Ouro que ficou parado atrai ladrões.
// Toda movimentação vai para state.tax.ledger: venda, salário, coleta, depósito, roubo, recuperação.
// ==========================================================================
const TAX_CATEGORIES = [
  { id: 'entertainment', name: 'Entretenimento', rate: 10 },
  { id: 'equipment', name: 'Equipamentos', rate: 8, legacy: 'tools' },
  { id: 'health', name: 'Saúde', rate: 5 },
  { id: 'food', name: 'Alimentos', rate: 4 },
  { id: 'materials', name: 'Matérias-primas', rate: 6, legacy: 'woodStone' },
  { id: 'services', name: 'Outros serviços comerciais', rate: 6 },
  { id: 'wages', name: 'Salários', rate: 10 },
];
const MILITARY_GOODS = new Set(MILITARY_PRODUCTS.map(recipe => recipe.id));
const TAX_RATE_MAX = 30;
const COLLECTOR_CAPACITY = 300; // ouro que um cobrador carrega numa rota
const COLLECTOR_START_HOUR = 7; // a rota do dia sai do Casarão às 7h
const DEFAULT_THEFT_GOLD_CAP = 40; // teto de um roubo de ouro numa construção
const money = value => Math.round(value * 100) / 100;
function taxState() {
  state.tax ||= {};
  state.tax.ledger ||= [];
  state.taxRates ||= {};
  for (const category of TAX_CATEGORIES) {
    if (category.id === 'wages') continue;
    const rate = state.taxRates[category.id] ?? state.taxRates[category.legacy];
    state.taxRates[category.id] = Number.isFinite(rate) ? Math.max(0, Math.min(TAX_RATE_MAX, rate)) : category.rate;
  }
  for (const key of ['collected', 'stolen', 'recovered', 'debtPaid']) if (!Number.isFinite(state.tax[key])) state.tax[key] = 0;
  return state.tax;
}
function taxLog(entry) {
  const tax = taxState();
  const lastId = tax.ledger[tax.ledger.length - 1]?.id || 0;
  tax.ledger.push({ id: lastId + 1, t: state.minutes, ...entry });
}
const taxRate = category => (taxState(), state.taxRates[category] ?? 0) / 100;
// Saúde é uma categoria permanente. Poções, elixires, remédios e o que um boticário vender caem nela sozinhos:
// basta o produto declarar `taxCategory: 'health'` (ou `category: 'health'`), constar em HEALTH_GOODS ou ter um id
// de remédio. Nenhum ajuste fiscal novo será preciso quando eles chegarem ao catálogo.
// Catálogo reservado para a indústria de boticário. As entradas ainda não são
// ordens de produção: dependem de coleta, insumos e tratamentos integrados.
const APOTHECARY_RECIPES = [
  { id: 'minorHealingPotion', name: 'Minor Healing Potion', level: 1, needs: { menderleaf: 2, garlic: 1 }, effect: 'Restaura saúde imediatamente' },
  { id: 'herbalRegenerationPotion', name: 'Herbal Regeneration Potion', level: 1, needs: { menderleaf: 2, bitterroot: 1 }, effect: 'Restaura saúde gradualmente' },
  { id: 'vitalityPotion', name: 'Vitality Potion', level: 1, needs: { onion: 2, menderleaf: 1 }, effect: 'Reduz fadiga e melhora resistência física' },
  { id: 'minorAntidote', name: 'Minor Antidote', level: 1, needs: { garlic: 2, bitterroot: 2 }, effect: 'Reduz intoxicação e neutraliza venenos fracos' },
  { id: 'warmingPotion', name: 'Warming Potion', level: 1, needs: { garlic: 1, frostmint: 2 }, effect: 'Aumenta resistência ao frio' },
  { id: 'herbalEndurancePotion', name: 'Herbal Endurance Potion', level: 1, needs: { onion: 2, bitterroot: 1, silverSage: 1 }, effect: 'Diminui consumo de resistência durante o trabalho' },
  { id: 'minorProtectionPotion', name: 'Minor Protection Potion', level: 1, needs: { silverSage: 2, menderleaf: 1 }, effect: 'Concede proteção mágica temporária' },
  { id: 'gatheringTonic', name: 'Gathering Tonic', level: 1, needs: { onion: 1, bitterroot: 2 }, effect: 'Aumenta eficiência de coleta e extração' },
  { id: 'greaterHealingPotion', name: 'Greater Healing Potion', level: 2, needs: { menderleaf: 3, silverSage: 2, redthorn: 1 }, effect: 'Restaura saúde' },
  { id: 'manaRestorationPotion', name: 'Mana Restoration Potion', level: 2, needs: { moonbloom: 1, silverSage: 2 }, effect: 'Restaura energia mágica' },
  { id: 'swiftnessPotion', name: 'Swiftness Potion', level: 2, needs: { frostmint: 2, silverSage: 1, redthorn: 1 }, effect: 'Aumenta velocidade de movimentação' },
  { id: 'fireResistancePotion', name: 'Fire Resistance Potion', level: 2, needs: { ashveil: 1, garlic: 2, silverSage: 1 }, effect: 'Reduz dano e efeitos de fogo' },
  { id: 'frostResistancePotion', name: 'Frost Resistance Potion', level: 2, needs: { frostmint: 3, onion: 1, silverSage: 1 }, effect: 'Protege contra frio e gelo' },
  { id: 'powerfulAntidote', name: 'Powerful Antidote', level: 2, needs: { bitterroot: 2, marshReed: 2, silverSage: 1 }, effect: 'Neutraliza venenos fortes e reduz intoxicações' },
  { id: 'fortificationPotion', name: 'Fortification Potion', level: 2, needs: { redthorn: 2, onion: 2, silverSage: 1 }, effect: 'Aumenta resistência física e defesa' },
  { id: 'nightVisionPotion', name: 'Night Vision Potion', level: 2, needs: { nightshade: 1, moonbloom: 1, frostmint: 1 }, effect: 'Melhora visibilidade e atividades noturnas' },
  { id: 'supremeHealingPotion', name: 'Supreme Healing Potion', level: 3, needs: { dawnpetal: 1, menderleaf: 3, moonbloom: 2 }, effect: 'Restauração extraordinária de saúde' },
  { id: 'greaterManaPotion', name: 'Greater Mana Potion', level: 3, needs: { moonbloom: 3, silverSage: 2, emberheart: 1 }, effect: 'Grande restauração de energia mágica' },
  { id: 'invisibilityPotion', name: 'Invisibility Potion', level: 3, needs: { moonbloom: 2, nightshade: 2, ashveil: 1 }, effect: 'Ocultação mágica temporária' },
  { id: 'arcaneProtectionPotion', name: 'Arcane Protection Potion', level: 3, needs: { silverSage: 3, dawnpetal: 1, ashveil: 1 }, effect: 'Proteção contra efeitos mágicos' },
  { id: 'greaterRegenerationPotion', name: 'Greater Regeneration Potion', level: 3, needs: { dawnpetal: 1, menderleaf: 3, redthorn: 2 }, effect: 'Regeneração acelerada de saúde' },
  { id: 'emberPurificationElixir', name: 'Ember Purification Elixir', level: 3, needs: { emberheart: 1, ashveil: 2, dawnpetal: 1, garlic: 2 }, effect: 'Reduz corrupção mágica' },
  { id: 'masterworkVitalityPotion', name: 'Masterwork Vitality Potion', level: 3, needs: { redthorn: 2, emberheart: 1, onion: 2, silverSage: 2 }, effect: 'Aumenta vigor, resistência e capacidade de trabalho' },
  { id: 'grandRestorationElixir', name: 'Grand Restoration Elixir', level: 3, needs: { dawnpetal: 2, moonbloom: 2, emberheart: 1, menderleaf: 2 }, effect: 'Restaura saúde e energia e reduz fadiga' },
].map(recipe => ({ ...recipe, needs: { ...recipe.needs, emptyVial: 1 }, taxCategory: 'health' }));
const HEALTH_GOODS = new Set(APOTHECARY_RECIPES.map(recipe => recipe.id));
const HEALTH_GOOD_PATTERN = /^(potion|elixir|tonic|salve|remedy|antidote|bandage|tincture|poultice|herbal)/i;
const HEALTH_BUILDINGS = new Set(['apothecary', 'herbalist', 'infirmary']);
const TAX_CATEGORY_IDS = new Set(TAX_CATEGORIES.map(category => category.id));
const isHealthGood = key => HEALTH_GOODS.has(key) || HEALTH_GOOD_PATTERN.test(String(key || ''));
// Categoria padrão de uma venda sem categoria própria: a do ramo da construção.
const buildingSaleCategory = building => HEALTH_BUILDINGS.has(building?.type) ? 'health' : building?.type === 'tavern' || building?.type === 'hotel' ? 'services' : 'food';
function goodsCategory(key) {
  const explicit = MARKET_GOODS.find(good => good.id === key)?.taxCategory;
  if (explicit && TAX_CATEGORY_IDS.has(explicit)) return explicit;
  if (isHealthGood(key)) return 'health';
  if (WEAPON_CATALOG.has(key) || MILITARY_GOODS.has(key)) return 'equipment';
  if (['timber', 'stone', 'marble'].includes(key) || WORKSHOP_NAMES[key] || METAL_STOCK.includes(key)) return 'materials';
  return 'food';
}
function fiscalOf(building) {
  if (!building) return null;
  building.cash = money(building.cash || 0);
  building.taxVault = money(building.taxVault || 0);
  building.taxDebt = money(building.taxDebt || 0);
  if (!Number.isFinite(building.lastCollectedAt)) {
    building.fiscalOpenedAt = state.minutes;
    building.lastCollectedAt = state.minutes;
  }
  building.salesPeriod = money(building.salesPeriod || 0);
  return building;
}
// Venda feita por uma construção do domínio: o comprador já pagou `amount`. O imposto da categoria vai para o
// Soma venda e imposto por categoria: no reino (acumulado) e na construção (período, zerado a cada coleta).
// É isso que mostra, numa loja que vende de tudo, quanto cada taxa rendeu separadamente.
function tallyCategory(building, category, amount, tax) {
  const total = (taxState().byCategory ||= {})[category] ||= { sales: 0, tax: 0 };
  total.sales = money(total.sales + amount); total.tax = money(total.tax + tax);
  if (!building) return;
  const period = (building.periodByCategory ||= {})[category] ||= { sales: 0, tax: 0 };
  period.sales = money(period.sales + amount); period.tax = money(period.tax + tax);
}
// Venda feita por uma construção do domínio: o comprador já pagou `amount`. O imposto da categoria vai para o
// cofre fiscal; o resto, para o caixa comercial. Sem construção (caso raro), o valor entra direto no tesouro.
// Cada venda usa a taxa da própria categoria, mesmo numa loja que vende de tudo.
function recordSale(building, amount, category, label) {
  if (!(amount > 0)) return 0;
  if (!TAX_CATEGORY_IDS.has(category)) category = buildingSaleCategory(building);
  const rate = taxRate(category);
  let tax = money(amount * rate);
  if (!fiscalOf(building)) { state.gold += amount; taxLog({ kind: 'venda sem construção', amount, category, label }); return 0; }
  if (category === 'entertainment') {
    const accrued = amount * rate + (building.entertainmentTaxRemainder || 0);
    tax = Math.floor((accrued + 1e-9) * 100) / 100;
    building.entertainmentTaxRemainder = Math.max(0, accrued - tax);
  }
  building.cash = money(building.cash + amount - tax);
  building.taxVault = money(building.taxVault + tax);
  building.salesPeriod = money(building.salesPeriod + amount);
  tallyCategory(building, category, amount, tax);
  const ledger = taxState().ledger;
  if (category === 'entertainment') {
    const hour = Math.floor(state.minutes / 60);
    let previous;
    for (let i = ledger.length - 1; i >= 0 && Math.floor(ledger[i].t / 60) === hour; i--) {
      const entry = ledger[i];
      if (entry.category === category && entry.site === building.site && entry.rate === rate && entry.label === label) {
        previous = entry;
        break;
      }
    }
    if (previous) {
      previous.amount = money(previous.amount + amount);
      previous.tax = money(previous.tax + tax);
      return tax;
    }
  }
  taxLog({ kind: 'venda', site: building.site, amount, tax, category, rate, label });
  return tax;
}
// Venda feita pelo mercador de fora dentro de um Mercado do domínio: ele recebe o valor menos o imposto,
// que fica no cofre fiscal daquele Mercado.
function recordMerchantSale(market, amount, category, label) {
  if (!(amount > 0)) return;
  if (!TAX_CATEGORY_IDS.has(category)) category = buildingSaleCategory(market);
  const tax = fiscalOf(market) ? money(amount * taxRate(category)) : 0;
  state.merchantGold = money(state.merchantGold + amount - tax);
  if (market) {
    market.taxVault = money(market.taxVault + tax);
    market.salesPeriod = money(market.salesPeriod + amount);
    tallyCategory(market, category, amount, tax);
    taxLog({ kind: 'venda do mercador', site: market.site, amount, tax, category, label });
  }
}
// Uma construção paga uma compra: primeiro com o caixa comercial dela, o que faltar sai do tesouro.
// Nunca usa o cofre fiscal. Devolve false (sem mexer em nada) se os dois juntos não dão.
function payFromEstablishment(building, amount) {
  const cash = fiscalOf(building)?.cash || 0;
  if (cash + state.gold + 1e-9 < amount) return false;
  const fromCash = Math.min(cash, amount);
  if (building) building.cash = money(cash - fromCash);
  state.gold = money(state.gold - (amount - fromCash));
  taxLog({ kind: 'compra', site: building?.site, amount, fromCash, fromTreasury: money(amount - fromCash) });
  return true;
}
function openArmory() { return state.buildings.find(building => building.type === 'armory' && isDone(building)) || null; }

// --- Cobradores -----------------------------------------------------------------------------------------
// O Casarão mantém a equipe configurada a partir do segundo dia.
// Todo dia às 7h ele sai do Casarão, visita as construções com imposto (as mais carregadas e mais perto primeiro),
// enche a bolsa até COLLECTOR_CAPACITY e volta para depositar no tesouro. Ouro na bolsa ainda não é do tesouro.
const COLLECTOR_NAMES = ['Vasile Pena-Torta', 'Matei Cofre-Furado', 'Ilie Recibo', 'Costin Dois-Por-Cento', 'Dorin Livro-Caixa', 'Gavril Bolsa-Seca', 'Sandu Penhora', 'Toma Tabela-Cheia'];
// Cobrador é um ofício do Casarão, não um camponês comum: sempre homem, com nome de cobrador e retrato de cobrador.
function collectorIdentity(worker) {
  if (COLLECTOR_NAMES.includes(worker.name) && !isFemalePeasant(worker)) return;
  const taken = new Set(state.workers.filter(other => other !== worker).map(other => other.name));
  worker.spriteId = 'peasant';
  worker.portraitId = 'male-peasant';
  worker.name = COLLECTOR_NAMES.find(name => !taken.has(name)) || `${worker.name.split(' ')[0]} Cobrador`;
}
const aliveCollectors = () => state.workers.filter(worker => worker.alive && worker.profession === 'collector');
const collectorTarget = () => state.collectorTarget ?? 1;
const fiscalBuildings = () => [MANOR(), ...state.buildings, ...Object.values(state.fishVendors || {})];
const COLLECTOR_MAX = 8;
const COLLECTOR_RESPAWN_MINUTES = 120;
// Cobradores em serviço: os que o Casarão mantém na folha. Quem foi dispensado no meio da rota ainda está vivo
// e carrega ouro, mas já não conta como ativo: termina de entregar a bolsa e só então sai do serviço.
const activeCollectors = () => aliveCollectors().filter(worker => !worker.dismissing && worker.taxOfficeSite == null);
const officeCollectors = site => aliveCollectors().filter(worker => worker.taxOfficeSite === site && !worker.dismissing);
const collectorSlotsMissing = () => activeCollectors().length < collectorTarget()
  || state.buildings.some(office => office.type === 'taxOffice' && (isDone(office) || office.pendingUpgrade?.kind === 'taxOffice')
    && officeCollectors(office.site).length < producerLevel(office) + 1);
function syncTaxOffices() {
  const respawnPending = state.nextCollectorAt != null;
  if (respawnPending && state.minutes < state.nextCollectorAt) return;
  for (const office of state.buildings.filter(building => building.type === 'taxOffice' && (isDone(building) || building.pendingUpgrade?.kind === 'taxOffice'))) {
    while (officeCollectors(office.site).length < producerLevel(office) + 1) {
      const worker = spawnCollector({ restore: respawnPending });
      if (!worker) break;
      worker.taxOfficeSite = office.site;
      worker.x = office.x; worker.y = office.y;
      worker.mapId = buildingMapId(office); worker.mapSet = office.mapSet || 1;
      taxLog({ kind: 'cobrador do centro contratado', site: office.site, collector: worker.id });
      if (respawnPending) {
        state.nextCollectorAt = collectorSlotsMissing() ? state.minutes + COLLECTOR_RESPAWN_MINUTES : null;
        return;
      }
    }
  }
}
// Reaproveita um camponês livre; na reposição por morte, ocupa a moradia que ficou vaga.
function spawnCollector({ restore = false } = {}) {
  // Cobradores são homens, com retratos próprios de cobrador: nunca uma camponesa vira cobradora.
  const male = worker => !isFemalePeasant(worker);
  const former = state.workers.find(worker => worker.alive && male(worker) && worker.exCollector && !worker.profession && worker.buildSite == null && !worker.workplace && !worker.manorJob)
    || state.workers.find(worker => worker.alive && male(worker) && !worker.profession && worker.buildSite == null && !worker.workplace && !worker.manorJob && !worker.carrying);
  let collector = former;
  if (!collector && restore) {
    const home = freeWorkerHome();
    if (home) collector = hireWorker(home, false);
  }
  if (!collector) return null;
  collector.profession = 'collector'; collector.exCollector = false; collector.dismissing = false;
  collectorIdentity(collector);
  collector.task = 'Esperando a rota das ' + COLLECTOR_START_HOUR + 'h no Casarão';
  collector.taxBag = 0; collector.taxRoute = null; collector.routeDay = null; collector.workTrip = false; collector.route = []; collector.finalPoint = null; collector.wait = 0;
  interruptTavernVisit(collector);
  return collector;
}
// Define a quantidade ativa. Mais cobradores: contratados na hora (o Casarão precisa estar de pé). Menos: dispensa
// os que estão com a bolsa mais leve; quem está em rota termina de entregar o ouro antes de sair.
function setCollectorTarget(count) {
  count = Math.max(0, Math.min(COLLECTOR_MAX, Math.round(Number(count) || 0)));
  if (count > collectorTarget() && !isDone(MANOR())) { say('O Casarão precisa estar de pé para contratar cobradores.'); return; }
  state.collectorTarget = count;
  taxLog({ kind: 'cobradores: quantidade alterada', amount: count });
  while (activeCollectors().length < count) {
    const hired = spawnCollector();
    if (!hired) {
      state.collectorTarget = activeCollectors().length;
      say('Não há moradia disponível para contratar outro cobrador.');
      break;
    }
    taxLog({ kind: 'cobrador contratado', collector: hired.name });
    say(`O Casarão contratou ${hired.name} como cobrador. Todo dia às ${COLLECTOR_START_HOUR}h ele sai, passa nas construções e traz os impostos pro tesouro. Se chegar.`);
  }
  while (activeCollectors().length > count) {
    const surplus = activeCollectors().sort((a, b) => (a.taxBag || 0) - (b.taxBag || 0) || Number(!!a.taxRoute) - Number(!!b.taxRoute))[0];
    if (!surplus) break;
    dismissCollector(surplus.id, { keepTarget: true });
  }
  renderHeroes();
  renderPanel();
}
function addCollector() { setCollectorTarget(collectorTarget() + 1); }
function dismissCollector(id, options = {}) {
  const collector = aliveCollectors().find(worker => String(worker.id) === String(id) && !worker.dismissing);
  if (!collector) return;
  if (!options.keepTarget && collector.taxOfficeSite == null) state.collectorTarget = Math.max(0, collectorTarget() - 1);
  taxLog({ kind: 'cobrador dispensado', collector: collector.name, carrying: money(collector.taxBag || 0) });
  collector.dismissing = true;
  if (!(collector.taxBag > 0) && !collector.taxRoute?.length && (collector.mapId || 'city') === 'city') finishDismissal(collector);
  else say(`${collector.name} foi dispensado, mas só sai do serviço depois de entregar ${format(collector.taxBag || 0)} de ouro no tesouro.`);
  if (!options.keepTarget) { renderHeroes(); renderPanel(); }
}
// Dispensado e sem ouro na bolsa: sai da folha de cobradores e volta a ser camponês comum (que o Casarão pode recontratar).
function finishDismissal(collector) {
  collector.profession = null; collector.dismissing = false; collector.exCollector = true; delete collector.taxOfficeSite;
  collector.taxRoute = null; collector.route = []; collector.finalPoint = null; collector.wait = 0;
  collector.task = 'Dispensado do ofício de cobrador';
  taxLog({ kind: 'cobrador saiu do serviço', collector: collector.name });
  say(`${collector.name} deixou o ofício de cobrador e voltou a ser camponês.`);
  renderHeroes();
  if (state.tab === 'workers' || state.tab === 'economy') renderPanel();
}
// Ficha do cobrador: o cargo, a bolsa de impostos que ele carrega, a rota do dia e o total já entregue ao tesouro.
// Não tem Ofício, Mora nem habilidades de camponês.
function collectorSheetHTML(actor) {
  const office = actor.taxOfficeSite != null ? state.buildings.find(building => building.site === actor.taxOfficeSite && building.type === 'taxOffice') : null;
  const bag = money(actor.taxBag || 0);
  const carried = bag > 0 ? `${format(bag)} de ${COLLECTOR_CAPACITY} de ouro de impostos` : (carryingText(actor.carrying) || 'Nada nas mãos');
  const route = actor.taxRoute?.length ? `${actor.taxRoute.length} ${actor.taxRoute.length === 1 ? 'construção' : 'construções'} para cobrar` : 'Sem rota agora';
  return `<dl class="info-lines sheet-work collector-sheet"><div><dt>Cargo</dt><dd>${actor.dismissing ? 'Dispensado: entrega a bolsa antes de sair' : office ? `Cobrador · ${office.name || buildingName(office)}` : 'Cobrador do Casarão'}</dd></div>
    <div><dt>Agora</dt><dd>${actor.task || 'Esperando a rota'}</dd></div>
    <div><dt>Carregando</dt><dd>${carried}</dd></div>
    <div><dt>Rota de hoje</dt><dd>${route} · sai às ${COLLECTOR_START_HOUR}h</dd></div>
    <div><dt>Entregue ao tesouro</dt><dd>${format(actor.collectedTotal || 0)} de ouro</dd></div>
    <div><dt>Alcoolismo · penalidade</dt><dd>${Math.floor(alcoholismOf(actor))}/100</dd></div>
    <div><dt>Bolsa</dt><dd>${format(purseOf(actor))} de ouro · salário ${WORKER_WAGE} por dia</dd></div></dl>`;
}
function ensureCollector() {
  // Cobradores de partidas antigas (camponesa ou camponês comum no cargo) passam a ter a identidade de cobrador.
  aliveCollectors().forEach(collectorIdentity);
  const respawnPending = state.nextCollectorAt != null;
  if (respawnPending && state.minutes < state.nextCollectorAt) return;
  if (respawnPending && !collectorSlotsMissing()) { state.nextCollectorAt = null; return; }
  if (activeCollectors().length >= collectorTarget() || !isDone(MANOR())) return;
  if (!respawnPending && Math.floor(state.minutes / 1440) < 1) return;
  const collector = spawnCollector({ restore: respawnPending });
  if (!collector) return;
  if (respawnPending) state.nextCollectorAt = collectorSlotsMissing() ? state.minutes + COLLECTOR_RESPAWN_MINUTES : null;
  taxLog({ kind: 'cobrador contratado', collector: collector.name });
  say(`O ofício da mansão mandou um cobrador: ${collector.name}. Todo dia às ${COLLECTOR_START_HOUR}h ele sai do Casarão, passa nas construções e traz os impostos pro tesouro. Se chegar.`);
  renderHeroes();
  if (state.tab === 'workers') renderPanel();
}
function planTaxRoute(actor) {
  const assigned = new Set(aliveCollectors().filter(other => other !== actor).flatMap(other => other.taxRoute || []));
  const office = state.buildings.find(building => building.site === actor.taxOfficeSite && building.type === 'taxOffice');
  const left = fiscalBuildings().filter(building => !building.underConstruction && !assigned.has(building.site) && taxOwed(fiscalOf(building)) > 0 && (!office || (buildingMapId(building) === buildingMapId(office) && (building.mapSet || 1) === (office.mapSet || 1))));
  const route = [];
  let at = { x: actor.x, y: actor.y, mapId: actor.mapId || 'city' }, load = actor.taxBag || 0;
  while (left.length && load < COLLECTOR_CAPACITY) {
    const cost = building => Math.hypot(building.x - at.x, (building.y - at.y) / 2) + (buildingMapId(building) !== at.mapId ? 80 : 0);
    const priority = building => taxOwed(building) * (1 + theftChance(building)) / (10 + cost(building));
    left.sort((a, b) => priority(b) - priority(a));
    const next = left.shift();
    route.push(next.site);
    load += taxOwed(next);
    at = { x: next.x, y: next.y, mapId: buildingMapId(next) };
  }
  return route;
}
function collectFrom(actor, building) {
  fiscalOf(building);
  const room = Math.max(0, COLLECTOR_CAPACITY - (actor.taxBag || 0));
  const fromVault = money(Math.min(building.taxVault, room));
  building.taxVault = money(building.taxVault - fromVault);
  // Dívida fiscal (imposto que foi roubado do cofre): paga com o caixa, se houver. Cobrança parcial vale.
  const fromDebt = money(Math.min(building.taxDebt, building.cash, room - fromVault));
  if (!(fromVault + fromDebt > 0)) return;
  building.taxDebt = money(building.taxDebt - fromDebt);
  building.cash = money(building.cash - fromDebt);
  actor.taxBag = money((actor.taxBag || 0) + fromVault + fromDebt);
  delete building.fiscalOpenedAt;
  building.lastCollectedAt = state.minutes;
  building.salesPeriod = 0;
  building.periodByCategory = {};
  taxState().debtPaid = money(state.tax.debtPaid + fromDebt);
  taxLog({ kind: 'coleta', site: building.site, amount: money(fromVault + fromDebt), fromVault, fromDebt, debtLeft: building.taxDebt, vaultLeft: building.taxVault, collector: actor.id });
}
function depositTaxBag(actor) {
  const bag = money(actor.taxBag || 0);
  if (!(bag > 0)) return;
  state.gold = money(state.gold + bag);
  taxState().collected = money(state.tax.collected + bag);
  actor.collectedTotal = money((actor.collectedTotal || 0) + bag);
  actor.taxBag = 0;
  taxLog({ kind: 'depósito no tesouro', amount: bag, collector: actor.name });
  say(`${actor.name} voltou ao Casarão e depositou ${format(bag)} de ouro de impostos no tesouro.`);
  updateHud();
}
function collectorRoutine(actor) {
  actor.taxBag = money(actor.taxBag || 0);
  const day = Math.floor(state.minutes / 1440), hour = (state.minutes % 1440) / 60;
  const office = state.buildings.find(building => building.site === actor.taxOfficeSite && building.type === 'taxOffice');
  if (actor.taxOfficeSite != null && (!office || office.ruined)) actor.dismissing = true;
  // Dispensado: não cobra mais ninguém. Volta ao Casarão, entrega a bolsa e só então deixa o ofício.
  if (actor.dismissing) {
    const inCity = (actor.mapId || 'city') === 'city';
    if (!(actor.taxBag > 0) && !actor.taxRoute && inCity) { finishDismissal(actor); return; }
    if (actor.taxRoute?.length || (!actor.taxRoute && !inCity)) actor.taxRoute = [];
  }
  if (office && actor.returningTaxOffice && !actor.dismissing) {
    actor.task = 'Retornando ao Centro de Cobrança';
    if ((actor.mapId || 'city') !== buildingMapId(office)) { travelToMap(actor, buildingMapId(office), office.mapSet || 1); return; }
    const spot = buildSpot(office);
    if (Math.hypot(actor.x - spot.x, actor.y - spot.y) >= 1.8) {
      if (buildingMapId(office) === 'wilds') { actor.route = []; actor.finalPoint = spot; } else routeToPoint(actor, spot);
      return;
    }
    actor.returningTaxOffice = false;
    actor.routeDay = null;
  }
  if (!actor.taxRoute && !(actor.taxBag > 0) && hour >= COLLECTOR_START_HOUR) {
    const route = planTaxRoute(actor);
    if (route.length) {
      actor.routeDay = day;
      actor.taxRoute = route;
      taxLog({ kind: 'rota', collector: actor.name, sites: [...route] });
    }
  }
  if (actor.taxRoute?.length && actor.taxBag < COLLECTOR_CAPACITY) {
    const next = fiscalBuildings().find(building => building.site === actor.taxRoute[0]);
    if (!next || next.underConstruction || !(taxOwed(fiscalOf(next)) > 0)) { actor.taxRoute.shift(); return; }
    actor.task = `Indo cobrar ${next.name || buildingName(next)}`;
    if (travelToMap(actor, buildingMapId(next), next.mapSet || actor.mapSet || 1)) return;
    const spot = next.type === 'manor' ? MANOR_DOOR : next.type === 'fishing' ? next : buildSpot(next);
    // routeToPoint para 1,2 abaixo do ponto pedido: a tolerância precisa ser maior que isso, senão o cobrador chega,
    // não se considera chegado e fica andando em volta do prédio sem nunca cobrar.
    if (Math.hypot(actor.x - spot.x, actor.y - spot.y) >= 1.8) {
      if (buildingMapId(next) === 'wilds') { actor.route = []; actor.finalPoint = spot; } else routeToPoint(actor, spot);
      return;
    }
    collectFrom(actor, next);
    actor.taxRoute.shift();
    actor.task = `Cobrando ${buildingName(next)}`;
    actor.wait = 2; actor.actionTime = 2; actor.actionClock = 0;
    return;
  }
  if (actor.taxBag > 0 || actor.taxRoute) {
    actor.task = `Levando ${format(actor.taxBag)} de ouro de impostos ao tesouro`;
    if ((actor.mapId || 'city') !== 'city') { travelToMap(actor, 'city', actor.mapSet || 1); return; }
    if (Math.hypot(actor.x - MANOR_DOOR.x, actor.y - MANOR_DOOR.y) >= 1.5) { routeToPoint(actor, MANOR_DOOR); return; }
    if (!isDone(MANOR())) { actor.wait = 5; return; }
    depositTaxBag(actor);
    actor.taxRoute = null;
    if (office && !actor.dismissing) actor.returningTaxOffice = true;
    return;
  }
  if (office && !actor.dismissing) {
    actor.task = 'Retornando ao Centro de Cobrança';
    if ((actor.mapId || 'city') !== buildingMapId(office)) { travelToMap(actor, buildingMapId(office), office.mapSet || 1); return; }
    const spot = buildSpot(office);
    if (Math.hypot(actor.x - spot.x, actor.y - spot.y) >= 1.8) {
      if (buildingMapId(office) === 'wilds') { actor.route = []; actor.finalPoint = spot; } else routeToPoint(actor, spot);
      return;
    }
    actor.wait = 5;
    return;
  }
  if (tavernPause(actor)) return;
  actor.task = hour < COLLECTOR_START_HOUR ? `Esperando a rota das ${COLLECTOR_START_HOUR}h no Casarão` : 'Aguardando impostos para cobrar';
  if (Math.hypot(actor.x - MANOR_DOOR.x, actor.y - MANOR_DOOR.y) >= 3) { routeToPoint(actor, MANOR_DOOR); return; }
  actor.wait = 5;
}

// --- Ouro no chão ---------------------------------------------------------------------------------------
// Cobrador (ou herói levando ouro) morto por monstro larga a bolsa onde caiu. Fica lá para quem achar:
// ladrão que passa leva; cobrador que passa recolhe; herói com recompensa vai buscar e leva ao tesouro.
function dropGold(actor, gold, source) {
  gold = money(gold);
  if (!(gold > 0)) return;
  state.goldPiles ||= [];
  state.goldPiles.push({ id: `gold-${state.minutes}-${Math.floor(Math.random() * 99999)}`, gold, mapId: actor.mapId || 'city', mapSet: actor.mapSet || state.mapSet || 1, x: actor.x, y: actor.y, source });
  taxLog({ kind: 'ouro caído', amount: gold, source, x: actor.x, y: actor.y, mapId: actor.mapId || 'city' });
  renderLairs();
  say(`${format(gold)} de ouro ${source} ficou no chão. Quem achar primeiro leva: ponha uma recompensa na aba Heróis para buscar antes dos ladrões.`);
}
// --- Painéis --------------------------------------------------------------------------------------------
// Resumo tributário de uma construção: aparece em quem vende, tem imposto a recolher ou dívida.
function buildingTaxHTML(building) {
  fiscalOf(building);
  const trades = ['market', 'armory', 'tavern', 'hotel', 'blacksmith', 'mine', 'quarry', 'lumber', 'woodworking', 'siegeWorks'].includes(building.type);
  if (!(trades || building.cash > 0 || building.taxVault > 0 || building.taxDebt > 0 || building.salesPeriod > 0)) return '';
  const status = collectionStatus(building);
  const hours = hoursSinceCollection(building);
  const last = building.lastCollectedAt === building.fiscalOpenedAt ? 'Nenhuma coleta registrada' : hours < 1 ? 'agora há pouco' : hours < 24 ? `há ${Math.floor(hours)} h` : `há ${Math.floor(hours / 24)} ${Math.floor(hours / 24) === 1 ? 'dia' : 'dias'}`;
  const collector = aliveCollectors().find(actor => actor.taxRoute?.includes(building.site));
  const rows = [
    ['Caixa comercial', `${formatMass(building.cash)} de ouro`],
    ['Impostos pendentes', `${formatMass(building.taxVault)} de ouro`],
    ...(building.taxDebt > 0 ? [['Dívida fiscal', `${formatMass(building.taxDebt)} de ouro`]] : []),
    ['Última coleta', last],
    ['Vendas do período', `${formatMass(building.salesPeriod)} de ouro`],
    ...TAX_CATEGORIES.filter(category => building.periodByCategory?.[category.id]).map(category => [`↳ ${category.name} · ${state.taxRates[category.id] ?? 0}%`, `${formatMass(building.periodByCategory[category.id].sales)} → imposto ${formatMass(building.periodByCategory[category.id].tax)}`]),
    ['Cobrador designado', collector ? collector.name : 'Nenhum'],
  ];
  return `<section class="inspector-section tax-box tax-level-${status.level}"><h4>Impostos</h4>
    <dl class="inspector-stats">${rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
    <p class="tax-status">${status.text}${theftChance(building) > 0 ? ` · chance de roubo hoje à noite ${Math.round(theftChance(building) * 100)}%` : ''}</p></section>`;
}
// Quanto cada taxa já rendeu, separadamente. Uma loja que vende comida, armas e remédios aparece em três linhas.
function categoryTotalsHTML(row) {
  const totals = taxState().byCategory || {};
  const lines = TAX_CATEGORIES.filter(category => totals[category.id]).map(category => row(category.name, `${formatMass(totals[category.id].tax)} de ouro`, `${formatMass(totals[category.id].sales)} em vendas a ${state.taxRates[category.id]}% hoje`));
  return `<details><summary>Arrecadação por categoria</summary><dl class="economy-list">${lines.join('') || row('Nenhuma venda ainda', '')}</dl></details>`;
}
// Equipe de cobradores do Casarão: quantos estão ativos, onde cada um está, o que carrega e a rota do dia.
function collectorStaffHTML() {
  const collectors = aliveCollectors();
  const active = activeCollectors().length;
  const sitesByKey = new Map(fiscalBuildings().map(building => [building.site, building]));
  const transit = money(collectors.reduce((sum, actor) => sum + (actor.taxBag || 0), 0));
  const cap = text => text.charAt(0).toUpperCase() + text.slice(1);
  const stops = actor => (actor.taxRoute || []).map(site => sitesByKey.get(site)).filter(Boolean);
  const where = actor => (actor.mapId || 'city') === 'wilds' ? 'nas Wilds' : 'na cidade';
  const rows = collectors.map(actor => {
    const route = stops(actor);
    const status = actor.dismissing ? 'Dispensado: entrega a bolsa antes de sair' : actor.task || 'Esperando a rota';
    return `<li class="collector-row${actor.dismissing ? ' leaving' : ''}">
      <div class="collector-head"><b>${actor.name}</b><span>${format(actor.taxBag || 0)} / ${COLLECTOR_CAPACITY} de ouro</span>
        ${actor.dismissing ? '' : `<button type="button" class="hut-upgrade" data-collector-dismiss="${actor.id}">Dispensar</button>`}</div>
      <small>${status} · ${where(actor)}</small>
      <small>${route.length ? `Rota: ${route.map((building, index) => `${index === 0 ? '▸ ' : ''}${cap(buildingName(building))} (${format(taxOwed(fiscalOf(building)))})`).join(' → ')} → Casarão` : actor.taxRoute ? 'Rota: voltando ao Casarão para entregar' : `Sem rota agora · a próxima sai às ${COLLECTOR_START_HOUR}h do Casarão`}</small></li>`;
  }).join('');
  return `<div class="food-label">COBRADORES DO CASARÃO</div>
    <div class="tax-control collector-count"><small>Cobradores ativos</small><button type="button" data-collector-step="-1" aria-label="Dispensar um cobrador"${collectorTarget() <= 0 ? ' disabled' : ''}>−</button><b>${active}</b><button type="button" data-collector-step="1" aria-label="Contratar um cobrador"${collectorTarget() >= COLLECTOR_MAX ? ' disabled' : ''}>+</button></div>
    <p class="storage-items">Meta ${collectorTarget()} de no máximo ${COLLECTOR_MAX} · ${COLLECTOR_CAPACITY} de ouro por rota · ouro em transporte: ${formatMass(transit)}</p>
    <ul class="collector-list">${rows || '<li class="collector-row"><small>Nenhum cobrador. O Casarão contrata o primeiro no dia 2, ou contrate agora com o botão +.</small></li>'}</ul>`;
}
// Painel do reino na aba Economia: arrecadação, pendências, ouro em trânsito, perdas, cobertura e as taxas.
function kingdomTaxHTML() {
  const tax = taxState();
  const buildings = fiscalBuildings().map(fiscalOf);
  const pending = buildings.reduce((sum, building) => sum + building.taxVault, 0);
  const debts = buildings.reduce((sum, building) => sum + building.taxDebt, 0);
  const cash = buildings.reduce((sum, building) => sum + building.cash, 0);
  const transit = aliveCollectors().reduce((sum, actor) => sum + (actor.taxBag || 0), 0) + state.heroes.reduce((sum, hero) => sum + (hero.alive ? hero.carryGold || 0 : 0), 0);
  const fallen = (state.goldPiles || []).reduce((sum, pile) => sum + pile.gold, 0);
  const owing = buildings.filter(building => building.taxVault > 0 || building.taxDebt > 0);
  const covered = owing.filter(building => hoursSinceCollection(building) < 24).length;
  const late = owing.filter(building => hoursSinceCollection(building) >= 48);
  const collectors = aliveCollectors();
  const row = (label, value, note = '') => `<div><dt>${label}${note ? `<small>${note}</small>` : ''}</dt><dd>${value}</dd></div>`;
  return `<div class="econ-block tax-kingdom"><div class="food-label">TRIBUTAÇÃO DO REINO</div>
    <dl class="economy-list">
      ${row('Arrecadado no tesouro', `${formatMass(tax.collected)} de ouro`, 'tudo o que os cobradores já entregaram')}
      ${row('Impostos pendentes', `${formatMass(pending)} de ouro`, `em ${owing.length} ${owing.length === 1 ? 'construção' : 'construções'}`)}
      ${row('Dívidas fiscais', `${formatMass(debts)} de ouro`, 'imposto roubado ainda devido')}
      ${row('Ouro em trânsito', `${formatMass(transit)} de ouro`, 'nas bolsas dos cobradores e heróis')}
      ${fallen > 0 ? row('Ouro caído no chão', `${formatMass(fallen)} de ouro`, 'ponha uma recompensa na aba Heróis') : ''}
      ${row('Perdas por roubo', `${formatMass(tax.stolen)} de ouro`, `recuperado: ${formatMass(tax.recovered)}`)}
      ${row('Caixa das construções', `${formatMass(cash)} de ouro`, 'paga salários e compras de cada uma')}
      ${row('Cobertura', `${covered} de ${owing.length}`, `${collectors.length ? collectors.map(actor => actor.name).join(', ') : 'nenhum cobrador ainda (o primeiro chega no dia 2)'}${late.length ? ` · ${late.length} com coleta atrasada` : ''}`)}
    </dl>
    <div class="food-label">TAXAS POR CATEGORIA</div>
    <div class="tax-rates">${TAX_CATEGORIES.map(category => `<div class="tax-control"><small>${category.name}</small><button type="button" data-tax-rate="${category.id}" data-step="-1" aria-label="Baixar">−</button><b>${category.id === 'wages' ? state.taxPercent : state.taxRates[category.id]}%</b><button type="button" data-tax-rate="${category.id}" data-step="1" aria-label="Subir">+</button></div>`).join('')}</div>
    ${categoryTotalsHTML(row)}
    ${collectorStaffHTML()}
    <label class="storage-items">Teto de ouro por roubo <input type="number" min="0" step="0.01" data-theft-cap value="${tax.theftGoldCap ?? DEFAULT_THEFT_GOLD_CAP}"></label>
    <details><summary>Movimentações fiscais recentes</summary><dl class="economy-list">
      ${tax.ledger.slice(-12).reverse().map(entry => row(entry.kind, Number.isFinite(entry.amount) ? `${formatMass(entry.amount)} de ouro` : '', `Dia ${Math.floor(entry.t / 1440) + 1}${entry.id ? ` · Registro ${entry.id}` : ''}`)).join('')}
    </dl></details></div>`;
}
function changeTaxRate(id, step) {
  taxState();
  if (!TAX_CATEGORIES.some(category => category.id === id)) return;
  if (id === 'wages') {
    state.taxPercent = Math.max(0, Math.min(TAX_RATE_MAX, state.taxPercent + step));
    taxLog({ kind: 'taxa alterada', category: id, rate: state.taxPercent });
    updateHud();
    renderPanel();
    return;
  }
  state.taxRates[id] = Math.max(0, Math.min(TAX_RATE_MAX, (state.taxRates[id] || 0) + step));
  taxLog({ kind: 'taxa alterada', category: id, rate: state.taxRates[id] });
  renderPanel();
}

// --- Ladrões e o ouro dos impostos ----------------------------------------------------------------------
function robCollector(bandit, collector) {
  const bag = money(collector.taxBag || 0);
  if (!(bag > 0)) return;
  collector.taxBag = 0;
  bandit.loot = { ...(bandit.loot || {}), gold: money((bandit.loot?.gold || 0) + bag), tax: money((bandit.loot?.tax || 0) + bag) };
  bandit.mode = 'flee';
  taxLog({ kind: 'cobrador assaltado', amount: bag, collector: collector.name, bandit: bandit.name });
  say(`${bandit.name} assaltou ${collector.name} e levou ${format(bag)} de ouro de impostos. Derrube-o antes da estrada velha para recuperar.`);
  updateHud();
}
// Ladrão que fugiu: o ouro que levava está perdido.
function lootEscaped(bandit) {
  const goods = bandit.loot?.food;
  if (goods) taxLog({ kind: 'bens perdidos na fuga', item: goods.id, qty: goods.qty, instance: goods.instance, bandit: bandit.id });
  const lost = money(bandit.loot?.gold || 0);
  if (!(lost > 0)) return;
  taxState().stolen = money(state.tax.stolen + lost);
  taxLog({ kind: 'ouro perdido na fuga', amount: lost, site: bandit.loot.site, bandit: bandit.name });
}
// Ladrão derrubado devolve o ouro para de onde saiu. Imposto tirado do cobrador vai ao tesouro. Ouro de uma
// construção volta para ela: a parte do cofre fiscal quita a dívida que o roubo criou e o resto volta ao caixa.
// Ouro roubado do Casarão volta ao tesouro.
function returnBanditGold(bandit) {
  const loot = bandit.loot || {};
  const cargo = money(Math.min(loot.gold || 0, loot.tax || 0));
  if (cargo > 0) {
    dropGold(bandit, cargo, 'recuperado do assalto');
    loot.gold = money(loot.gold - cargo);
    loot.tax = 0;
  }
  const gold = money(loot.gold || 0);
  if (!(gold > 0)) return cargo;
  let rest = gold;
  const building = loot.site != null ? state.buildings.find(item => item.site === loot.site) : null;
  if (building) {
    fiscalOf(building);
    const vault = Math.min(rest, loot.vault || 0), repay = Math.min(vault, building.taxDebt);
    building.taxVault = money(building.taxVault + repay);
    building.taxDebt = money(building.taxDebt - repay);
    const cash = Math.min(rest, (loot.vault || 0) + (loot.cash || 0)) - repay;
    building.cash = money(building.cash + cash);
    rest = money(rest - repay - cash);
  }
  state.gold = money(state.gold + rest);
  taxState().recovered = money(state.tax.recovered + gold);
  taxLog({ kind: 'recuperado de ladrão', amount: gold, site: building?.site, bandit: bandit.name });
  loot.gold = 0;
  return money(gold + cargo);
}
function processGoldPiles() {
  if (!state.goldPiles?.length) return;
  let changed = false;
  state.goldPiles = state.goldPiles.filter(pile => {
    const here = actor => actor.alive && (actor.mapId || 'city') === pile.mapId && (actor.mapSet || state.mapSet || 1) === pile.mapSet && distanceTo(actor, pile) < 1.5;
    const thief = (state.bandits || []).find(bandit => isBandit(bandit) && here(bandit));
    if (thief) {
      thief.loot = { ...(thief.loot || {}), gold: money((thief.loot?.gold || 0) + pile.gold), tax: money((thief.loot?.tax || 0) + pile.gold) };
      thief.mode = 'flee';
      taxLog({ kind: 'ouro caído levado por ladrão', amount: pile.gold, bandit: thief.name });
      say(`${thief.name} achou ${format(pile.gold)} de ouro no chão e fugiu com ele. Derrube-o antes da estrada velha para recuperar.`);
      changed = true;
      return false;
    }
    const collector = aliveCollectors().find(actor => here(actor) && (actor.taxBag || 0) + pile.gold <= COLLECTOR_CAPACITY);
    if (collector) {
      collector.taxBag = money((collector.taxBag || 0) + pile.gold);
      taxLog({ kind: 'ouro caído recolhido', amount: pile.gold, collector: collector.name });
      say(`${collector.name} achou ${format(pile.gold)} de ouro caído e guardou na bolsa.`);
      changed = true;
      return false;
    }
    return true;
  });
  if (changed) renderLairs();
}
const commercialBuildings = () => state.buildings.filter(building => (building.cash || 0) > 0 || (building.taxVault || 0) > 0 || (building.taxDebt || 0) > 0 || (building.salesPeriod || 0) > 0);
const taxOwed = building => money((building.taxVault || 0) + Math.min(building.taxDebt || 0, building.cash || 0));
const hoursSinceCollection = building => Math.max(0, (state.minutes - (fiscalOf(building).lastCollectedAt)) / 60);
function collectionStatus(building) {
  const hours = hoursSinceCollection(building);
  if (!(taxOwed(building) > 0) && !(building.taxDebt > 0)) return { level: 0, text: 'Em dia' };
  if (hours < 24) return { level: 0, text: 'Coleta normal' };
  if (hours < 48) return { level: 1, text: 'Coleta pendente' };
  if (hours < 72) return { level: 2, text: 'Coleta atrasada · risco de roubo' };
  return { level: 3, text: 'Coleta muito atrasada · risco elevado de roubo' };
}

// Roubo do dia: uma vez por dia de jogo (à meia-noite), cada construção com coleta atrasada pode ser assaltada.
// Até 48h sem cobrador não há risco; depois a chance cresce a cada dia, mais em construções isoladas
// (nas Wilds ou longe do Casarão) e menos com heróis por perto. Nunca é certo.
function theftChance(building) {
  const hours = hoursSinceCollection(building);
  if (hours < 48) return 0;
  let chance = Math.min(0.4, 0.08 + 0.06 * Math.floor((hours - 48) / 24));
  const isolated = buildingMapId(building) === 'wilds' || Math.hypot(building.x - MANOR_DOOR.x, (building.y - MANOR_DOOR.y) / 2) > 40;
  if (isolated) chance *= 1.5;
  const guards = state.heroes.filter(hero => hero.alive && (hero.mapId || 'city') === buildingMapId(building) && Math.hypot(hero.x - building.x, hero.y - building.y) < 10).length;
  return Math.min(0.6, chance * Math.max(0.25, 1 - 0.3 * guards));
}
// Tira ouro da construção: parte do caixa, parte do cofre fiscal, na proporção do que há em cada.
// O imposto roubado continua devido: o caixa cobre se puder, senão vira dívida fiscal.
function takeBuildingGold(building, amount) {
  fiscalOf(building);
  const total = building.cash + building.taxVault;
  amount = money(Math.min(amount, total));
  if (!(amount > 0)) return { gold: 0, tax: 0, cash: 0 };
  const tax = money(amount * building.taxVault / total), cash = money(amount - tax);
  building.taxVault = money(building.taxVault - tax);
  building.cash = money(Math.max(0, building.cash - cash));
  building.taxDebt = money(building.taxDebt + tax);
  const cover = Math.min(building.taxDebt, building.cash);
  if (cover > 0) { building.cash = money(building.cash - cover); building.taxVault = money(building.taxVault + cover); building.taxDebt = money(building.taxDebt - cover); }
  return { gold: amount, tax, cash };
}
// Sem ouro, o ladrão leva o que existe na construção: a produção esperando transporte ou os bens do domínio
// guardados no Mercado. Sem nada, a tentativa não dá em nada.
const commodityName = id => MARKET_GOODS.find(good => good.id === id)?.name || WEAPON_CATALOG.get(id)?.name || WORKSHOP_NAMES[id] || foodName(id);
function takeBuildingGoods(building) {
  for (const [field, id] of [['stockStone', 'stone'], ['stockMarble', 'marble'], ['secondaryStock', building.type === 'farm' ? farmType(building.produce).secondary : null]]) {
    if (!id || availableBuildingFood(building, field) < 1) continue;
    const qty = Math.min(Math.floor(availableBuildingFood(building, field)), 1 + Math.floor(Math.random() * 3));
    building[field] -= qty;
    return { food: { id, qty } };
  }
  if (availableBuildingFood(building, 'stock') >= 1) {
    const id = building.stockFood || (building.type === 'farm' ? farmFoodId(building) : building.produce);
    const qty = Math.min(Math.floor(availableBuildingFood(building, 'stock')), 1 + Math.floor(Math.random() * 3));
    if (id) {
      building.stock -= qty;
      return { food: { id, qty } };
    }
  }
  const entry = marketEntries(building).find(item => item.owner === 'estate' && availableMarketFood(building, item) >= 1);
  if (entry?.instance) {
    const weapon = craftedWeapon(entry.instance);
    if (!weapon || weapon.location !== 'market') return null;
    removeMarketStock(building, entry, 1);
    weapon.location = 'stolen';
    return { food: { id: entry.key, qty: 1, instance: entry.instance } };
  }
  if (entry) {
    const qty = Math.min(availableMarketFood(building, entry), 1 + Math.floor(Math.random() * 2));
    removeMarketStock(building, entry, qty);
    return { food: { id: entry.key, qty } };
  }
  return null;
}
function dailyBuildingTheft() {
  const tax = taxState();
  const day = Math.floor(state.minutes / 1440);
  if (tax.lastTheftDay === day) return;
  tax.lastTheftDay = day;
  state.buildings.filter(isDone).forEach(building => {
    fiscalOf(building);
    const hasGold = building.cash + building.taxVault > 0;
    if (Math.random() >= theftChance(building)) return;
    if (hasGold) {
      const share = 0.02 + Math.random() * 0.06;
      const taken = takeBuildingGold(building, Math.min(state.tax?.theftGoldCap ?? DEFAULT_THEFT_GOLD_CAP, (building.cash + building.taxVault) * share));
      if (!taken.gold) return;
      taxState().stolen = money(state.tax.stolen + taken.gold);
      taxLog({ kind: 'roubo de ouro', site: building.site, amount: taken.gold, tax: taken.tax, cash: taken.cash });
      say(`Ladrões entraram ${fromPlace(buildingName(building))} durante a noite e levaram ${format(taken.gold)} de ouro. O cobrador não passa lá há ${Math.floor(hoursSinceCollection(building) / 24)} dias.`);
    } else {
      const goods = takeBuildingGoods(building);
      if (!goods) return;
      taxLog({ kind: 'roubo de bens', site: building.site, item: goods.food.id, qty: goods.food.qty, instance: goods.food.instance });
      say(`Ladrões entraram ${fromPlace(buildingName(building))} e, sem achar ouro, levaram ${goods.food.qty} de ${commodityName(goods.food.id)}.`);
    }
  });
}
// A conta da taverna vira venda da Taverna uma vez por hora (e à meia-noite): um registro por hora, não por segundo.
function flushTavernSales() {
  const tab = money(state.tavernTab || 0);
  const tavern = openTavern();
  if (!(tab > 0) || !tavern) return;
  state.tavernTab = 0;
  recordSale(tavern, tab, 'services', 'Conta da taverna de jogo salvo');
}
// Onde o camponês trabalha (uma construção de verdade); sem construção, ele é do Casarão.
function taxSiteOf(worker) {
  const place = workplaceOf(worker);
  return place && state.buildings.includes(place) ? place : null;
}
// Meia-noite: fecha a conta da taverna, zera as vendas do dia do Arsenal e faz a checagem de roubos.
// O salário não é mais pago aqui: sai uma vez por dia, ao meio-dia (payWages).
function collectTaxes() {
  flushTavernSales();
  state.armorySales = 0;
  dailyBuildingTheft();
}
// Salário: uma vez por dia, ao meio-dia. lastWageDay garante que o mesmo dia nunca paga duas vezes.
const WAGE_MINUTE = 12 * 60;
function payWages() {
  const day = Math.floor(state.minutes / 1440);
  if (state.lastWageDay === day) return;
  state.lastWageDay = day;
  const workers = state.workers.filter(worker => worker.alive);
  let paidTotal = 0, withheld = 0, unpaid = 0;
  for (const worker of workers) {
    const site = fiscalOf(taxSiteOf(worker) || MANOR());
    const fromCash = Math.min(site.cash, WORKER_WAGE);
    if (fromCash + state.gold + 1e-9 < WORKER_WAGE) { unpaid++; continue; }
    const tax = wageTax(state.taxPercent);
    site.cash = money(site.cash - fromCash);
    state.gold = money(state.gold - (WORKER_WAGE - fromCash));
    worker.purse = money(purseOf(worker) + WORKER_WAGE - tax);
    site.taxVault = money(site.taxVault + tax);
    paidTotal += WORKER_WAGE;
    withheld += tax;
    taxLog({ kind: 'salário', site: site.site, amount: WORKER_WAGE, tax, fromCash, worker: worker.id });
  }
  say(`Meio-dia, dia de pagamento. Salários: ${format(paidTotal)} de ouro${unpaid ? `; ${unpaid} ficaram sem receber` : ''}. Imposto sobre salários a ${state.taxPercent}%: ${format(withheld)} de ouro nos cofres fiscais.`);
}

function setGameSpeed(value) {
  const speed = [1, 2, 3].includes(Number(value)) ? Number(value) : 1;
  state.speed = speed;
  $('#map-scene').style.setProperty('--mill-spin-duration', `${8 / state.speed}s`);
  if (game.slot) writeSave(game.slot);
  say(`Velocidade do domínio: ${state.speed}×.`, `A rotina agora corre a ${state.speed}×.`);
  updateClockSpeedUI();
}

function updateClockSpeedUI() {
  const speed = [1, 2, 3].includes(Number(state?.speed)) ? Number(state.speed) : 1;
  const tag = $('#clock-speed-tag');
  if (tag) tag.textContent = `${speed}×`;
  $$('#clock-speed-menu .speed-opt').forEach(btn => {
    const active = Number(btn.dataset.speed) === speed;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-checked', String(active));
  });
}

function toggleClockSpeedMenu(force) {
  const menu = $('#clock-speed-menu');
  const clock = $('#world-clock');
  if (!menu || !clock) return;
  const next = typeof force === 'boolean' ? force : menu.hidden;
  menu.hidden = !next;
  clock.classList.toggle('menu-open', next);
  clock.setAttribute('aria-expanded', String(next));
}

// Taxas por segundo mostradas no topo (e no pop-up de cada recurso): as mesmas contas, em um lugar só.
function hudRates() {
  const r = { ...rates(), stone: manorGatherRate('stone'), marble: 0, metal: 0 };
  state.buildings.filter(building => isPit(building) && isDone(building)).forEach(pit => {
    if (!pitHasExtractableReserve(pit)) return;
    const shown = pitRate(pit, assignedCrew(pit));
    if (pit.type === 'mine') r.metal += shown; else if (pit.quarryOrder === 'marble') r.marble += shown; else r.stone += shown;
  });
  return r;
}
// Pop-up pequeno ao passar o mouse sobre um recurso: quanto ele rende (ou gasta) por segundo agora.
const RATE_POP_IDS = ['gold', 'grain', 'timber', 'metal', 'ember', 'stone', 'marble'];
let ratePop = null;
let ratePopId = null;
let ratePopStat = null;
function resourceRateInfo(id) {
  const speed = state.speed || 1;
  const signed = (value, unit = '/s') => `${value < 0 ? '−' : '+'}${fineRate(Math.abs(value))}${unit}`;
  const r = hudRates();
  if (id === 'gold') {
    const tax = dailyTaxEstimate(), wages = dailyWages(), net = tax - wages;
    return { title: 'Ouro', amount: format(state.gold), lines: [['Impostos', `+${format(tax)}/dia`], ['Salários', `−${format(wages)}/dia`], ['Saldo', `${net < 0 ? '−' : '+'}${format(Math.abs(net))}/dia`], ['Por segundo', signed(net / 1440 * speed)]], note: 'Salários saem ao meio-dia; os impostos entram quando o cobrador entrega no Casarão.' };
  }
  if (id === 'grain') {
    const demand = foodDemand();
    return { title: 'Comida', amount: `${format(state.grain)} de ${storageCap()}`, lines: [['Produção', signed((r.grain + demand) * speed)], ['Consumo', signed(-demand * speed)], ['Saldo', signed(r.grain * speed)]], note: r.grain < 0 ? 'Consumindo mais do que produz.' : '' };
  }
  if (id === 'ember') {
    return { title: 'Ember', amount: format(state.ember || 0), noSpeed: true, lines: [['Restos no depósito', format(remainsCount())]], note: 'O Laboratório de Ember refina Dead Remains em Ember.' };
  }
  const info = {
    timber: { title: 'Madeira', amount: state.timber, rate: r.timber, none: 'Construa uma Cabana do Lenhador ou compre madeira na aba Mercado.' },
    stone: { title: 'Pedra de Construção', amount: state.stone || 0, rate: r.stone, none: 'Uma pedreira produz pedra; a aba Mercado também vende.' },
    marble: { title: 'Mármore', amount: state.marble || 0, rate: r.marble, none: 'Só a pedreira (ordem de mármore) produz.' },
    metal: { title: 'Metal', amount: state.metal || 0, rate: r.metal, none: 'Um Campo de Mineração produz minério.' },
  }[id];
  if (!info) return null;
  return { title: info.title, amount: format(info.amount), lines: [['Produção', signed(info.rate * speed)]], note: info.rate > 0 ? '' : info.none };
}
function renderRatePop() {
  if (!ratePop || !ratePopId || !ratePopStat) return;
  const info = resourceRateInfo(ratePopId);
  if (!info) { closeRatePop(); return; }
  // Os títulos nativos (exato / dica) dariam um segundo balão por cima deste.
  ratePopStat.removeAttribute('title');
  ratePopStat.querySelectorAll('[title]').forEach(el => el.removeAttribute('title'));
  const speed = state.speed || 1;
  ratePop.innerHTML = `<b>${info.title}</b><span class="rate-pop-amount">${info.amount}</span>
    ${info.lines.map(([label, value]) => `<div class="rate-pop-row"><span>${label}</span><em>${value}</em></div>`).join('')}
    ${speed > 1 && !info.noSpeed ? `<small>Velocidade ${speed}×</small>` : ''}${info.note ? `<small>${info.note}</small>` : ''}`;
  const rect = ratePopStat.getBoundingClientRect();
  ratePop.hidden = false;
  const left = Math.max(6, Math.min(window.innerWidth - ratePop.offsetWidth - 6, rect.left));
  ratePop.style.left = `${left}px`;
  ratePop.style.top = `${rect.bottom + 6}px`;
}
function closeRatePop() {
  ratePopId = null; ratePopStat = null;
  if (ratePop) ratePop.hidden = true;
}
function initRatePops() {
  ratePop = document.createElement('div');
  ratePop.className = 'rate-pop';
  ratePop.hidden = true;
  ratePop.setAttribute('role', 'tooltip');
  document.body.append(ratePop);
  $$('.resource-stat').forEach(stat => {
    const id = RATE_POP_IDS.find(key => stat.querySelector(`#${key}`));
    if (!id) return;
    const show = () => { ratePopId = id; ratePopStat = stat; renderRatePop(); };
    stat.addEventListener('mouseenter', show);
    stat.addEventListener('focusin', show);
    stat.addEventListener('mouseleave', closeRatePop);
    stat.addEventListener('focusout', closeRatePop);
  });
}
function updateHud() {
  const r = hudRates();
  setHudAmount('#gold', state.gold);
  state.grain = totalFood();
  setHudAmount('#grain', state.grain);
  $('#storage-cap').textContent = storageCap();
  $('#grain').closest('.stat').classList.toggle('full', storedUnits() >= storageCap() - 1);
  $('#happiness').textContent = Math.round(state.happiness);
  $('#happiness-label').textContent = happinessLabel(state.happiness);
  $('#favor').textContent = Math.round(state.favor ?? 50);
  renderDemandAlerts();
  $('#favor-label').textContent = `${favorLabel(state.favor ?? 50)}${state.demands?.length ? ` · ${state.demands.length} ${state.demands.length === 1 ? 'tributo' : 'tributos'}` : ''}`;
  $('#favor').closest('.stat').dataset.mood = (state.favor ?? 50) < 40 ? 'low' : (state.favor ?? 50) < 60 ? 'mid' : 'high';
  $('#happiness').closest('.stat').dataset.mood = state.happiness < 40 ? 'low' : state.happiness < 60 ? 'mid' : 'high';
  setHudAmount('#timber', state.timber);
  const goldNet = dailyTaxEstimate() - dailyWages();
  $('#gold-rate').textContent = `${goldNet < 0 ? '−' : '+'}${format(Math.abs(goldNet))}/dia`;
  $('#grain-rate').textContent = `${r.grain < 0 ? '−' : '+'}${Math.abs(r.grain).toFixed(1).replace('.', ',')}/s`;
  $('#grain-rate').classList.toggle('negative', r.grain < 0);
  $('#timber-rate').textContent = `+${rateNumber(r.timber)}/s`;
  setHudAmount('#stone', state.stone || 0);
  $('#stone-rate').textContent = `+${fineRate(r.stone)}/s`;
  setHudAmount('#marble', state.marble || 0);
  $('#marble-rate').textContent = `+${fineRate(r.marble)}/s`;
  state.metal = metalStockTotal(); // mantém o campo antigo para saves e integrações
  setHudAmount('#metal', state.metal || 0);
  $('#metal-rate').textContent = `+${fineRate(r.metal)}/s`;
  if ($('#ember')) { setHudAmount('#ember', state.ember || 0); $('#ember-rate').textContent = `${remainsCount()} ${remainsCount() === 1 ? 'resto' : 'restos'}`; }
  // Personagens: quantos existem e quantos o domínio comporta.
  const heroes = state.heroes.filter(hero => hero.alive).length;
  const heroCap = heroCapacity();
  const workers = state.workers.filter(worker => worker.alive).length;
  const workerCap = workerCapacity();
  $('#hero-count').textContent = heroes;
  $('#hero-cap').textContent = heroCap;
  $('#heroes-roster-btn').setAttribute('aria-label', `Abrir heróis: ${heroes} de ${heroCap}`);
  $('#hero-count').closest('.stat').classList.toggle('full', heroes >= heroCap);
  $('#worker-count').textContent = workers;
  $('#worker-cap').textContent = workerCap;
  $('#workers-roster-btn').setAttribute('aria-label', `Abrir camponeses: ${workers} de ${workerCap}`);
  refreshBuildAffordability();
  $('#tax-pct').textContent = `${state.taxPercent}%`;
  $('#tax-preview').textContent = `≈ ${format(dailyTaxEstimate())} de imposto · −${format(dailyWages())} de salários por dia`;
  updateGoal();
  const hh = Math.floor(state.minutes / 60) % 24;
  const mm = state.minutes % 60;
  $('#clock').textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  $('#date').textContent = `Dia ${Math.floor(state.minutes / 1440) + 1}`;
  renderRatePop();
  const speedTag = $('#clock-speed-tag');
  if (speedTag && speedTag.textContent !== `${state.speed || 1}×`) speedTag.textContent = `${state.speed || 1}×`;
  if ((state.goalStep || 0) >= activeGoals().length && !state.won) {
    state.won = true;
    say('Cenário conquistado: o domínio agora paga as próprias dívidas.', 'Os credores receberam a notícia. Infelizmente, também receberam o endereço.');
    if (state.campaignChapter && game.slot) { writeSave(game.slot); openCampaignResult(); }
  }
}

// Objetivos do Cenário 01, um depois do outro. O cenário termina quando o último é cumprido.
const SCENARIO_GOALS = [
  { title: 'Acumule 360 moedas',
    progress: () => ({ have: state.gold, need: 360, text: `${format(state.gold)} / 360` }),
    done: ['Dívidas quitadas. Os credores levaram as 360 moedas e deixaram o recibo.', 'Destrua um covil: na aba Heróis, ofereça uma recompensa para destruir um covil.'] },
  { title: 'Destrua um covil: na aba Heróis, ofereça uma recompensa para destruir um covil.',
    progress: () => { const destroyed = (state.lairs || []).some(lair => lair.destroyed); return { have: destroyed ? 1 : 0, need: 1, text: destroyed ? 'Covil destruído' : 'Nenhum covil destruído' }; },
    done: ['O covil foi destruído.', ''] },
  { title: 'Pão, Cerveja e Gente: 10 camponeses e uma Taverna',
    progress: () => {
      const people = state.workers.filter(worker => worker.alive).length;
      const tavern = state.buildings.some(building => building.type === 'tavern' && isDone(building));
      return { have: Math.min(10, people) + (tavern ? 1 : 0), need: 11, text: `${Math.min(10, people)} / 10 · ${tavern ? 'taverna aberta' : 'sem taverna'}` };
    },
    done: ['A Taverna lotou e ninguém foi enforcado esta semana. Recorde no Vale do Luto.', 'O vale funciona. Mal, mas funciona.'] },
];
const completedBuilding = type => state.buildings.some(building => building.type === type && isDone(building));
// onDone roda uma vez, quando o objetivo é cumprido (por exemplo, revelar o próximo covil da história).
const campaignGoal = (title, done, progress, onDone = null) => ({ title, done: [done], progress, onDone });
const campaignCheck = condition => ({ have: Number(condition), need: 1, text: condition ? 'Concluído' : 'Pendente' });
const lairDestroyed = id => (state.lairs || []).some(lair => lair.id === id && lair.destroyed);

// Capítulo 1 · A Herança da Mata. O posto foi abandonado por causa dos goblins: a história vai do telhado
// consertado até o Ninho goblin no fim da estrada. Os covis ficam nos Wilds tropicais (Map 02), em campo
// aberto, longe da estrada, da ponte e do riacho. nextSpawnAt é contado a partir do início do capítulo.
// Os bandidos da estrada continuam chegando pelo sistema de sempre.
const CHAPTER1_LAIRS = [
  { id: 'wolf-den-1', name: 'Covil de lobos', kind: 'wolf-den', level: 1, art: 'mordavia-wolf-den-l1-v01.png', mapId: 'wilds', mapSet: 2, x: 84, y: 16, active: true, nextSpawnAt: 90 },
  { id: 'goblin-den-l1', name: 'Acampamento goblin do leste', kind: 'goblin-den', level: 1, art: 'mordavia-goblin-den-l1-v01.png', mapId: 'wilds', mapSet: 2, x: 82, y: 98, active: true, nextSpawnAt: 240 },
  { id: 'goblin-den-l1b', name: 'Acampamento goblin do oeste', kind: 'goblin-den', level: 1, art: 'mordavia-goblin-den-l1-v01.png', mapId: 'wilds', mapSet: 2, x: 14, y: 132, active: true, nextSpawnAt: 480 },
  { id: 'goblin-den-l2', name: 'Ninho goblin', kind: 'goblin-den', level: 2, art: 'mordavia-goblin-den-l2-v01.png', mapId: 'wilds', mapSet: 2, x: 84, y: 200, active: false },
];
const TROPICALONE_LAIRS = [
  { id: 'wolf-den-1', name: 'Covil de lobos', kind: 'wolf-den', level: 1, art: 'mordavia-wolf-den-l1-v01.png', mapId: 'city', mapSet: 'tropicalone', x: 84, y: 140, active: true, nextSpawnAt: 90 },
  { id: 'goblin-den-l1', name: 'Acampamento goblin do leste', kind: 'goblin-den', level: 1, art: 'mordavia-goblin-den-l1-v01.png', mapId: 'city', mapSet: 'tropicalone', x: 82, y: 200, active: true, nextSpawnAt: 240 },
  { id: 'goblin-den-l1b', name: 'Acampamento goblin do oeste', kind: 'goblin-den', level: 1, art: 'mordavia-goblin-den-l1-v01.png', mapId: 'city', mapSet: 'tropicalone', x: 18, y: 186, active: true, nextSpawnAt: 480 },
  { id: 'goblin-den-l2', name: 'Ninho goblin', kind: 'goblin-den', level: 2, art: 'mordavia-goblin-den-l2-v01.png', mapId: 'city', mapSet: 'tropicalone', x: 76, y: 315, active: false },
];
// Missão em três etapas: cada etapa ensina um passo de uma mecânica. A missão termina quando a última etapa é cumprida.
const campaignMission = (title, done, steps, onDone = null) => ({ title, done: [done], steps, onDone, progress: () => campaignCheck(false) });
const missionStep = (title, progress) => ({ title, progress });
const checkStep = (title, condition) => missionStep(title, () => campaignCheck(condition()));
// Algo já foi produzido: no depósito ou ainda esperando transporte no prédio que fez.
const madeFood = id => (state.food?.[id] || 0) > 0 || !!state.madeFoods?.[id] || state.buildings.some(building => building.stock > 0 && (building.stockFood || building.produce) === id);
const bountyOn = id => (state.bounties || []).find(bounty => bounty.lairId === id);
const bountyTaken = id => { const bounty = bountyOn(id); return !!bounty && state.heroes.some(hero => hero.alive && hero.bountyId === bounty.id); };
const GOBLIN_CAMPS = ['goblin-den-l1', 'goblin-den-l1b'];
const campsDown = () => GOBLIN_CAMPS.filter(lairDestroyed).length;

// Capítulo 1: oito missões de três etapas. As primeiras ensinam o básico (moradia, fazenda, caça, comida e armas de
// nível 1, mercado); as últimas, recompensas e combate, até o Ninho goblin.
const CAMPAIGN_GOALS = [
  campaignMission('Reerga o posto', 'O posto voltou a ter telhado e trigo no celeiro. Os goblins da mata também notaram.', [
    checkStep('Construa um Casebre Pequeno (Construir · Casas)', () => completedBuilding('hut')),
    checkStep('Construa uma Fazenda de Trigo (Construir · Fazendas)', () => state.buildings.some(building => building.type === 'farm' && building.produce === 'wheat' && isDone(building))),
    checkStep('Espere os camponeses levarem a primeira colheita ao depósito', () => (state.food?.wheat || 0) > 0),
  ]),
  campaignMission('Caça e pesca', 'Comida fresca na despensa. Os goblins caçam nessa mesma mata; agora sabem que têm concorrência.', [
    checkStep('Na aba Ofícios, escolha Caçador ou Pescador para um camponês', () => state.workers.some(worker => worker.alive && (worker.profession === 'hunter' || worker.profession === 'fisher'))),
    checkStep('Espere a primeira caça abatida ou truta pescada', () => (state.wildMeatPiles || []).some(pile => pile.qty > 0) || madeFood('boarMeat') || madeFood('elkMeat') || madeFood('fish')),
    checkStep('Espere a carne ou a truta chegar ao depósito', () => madeFood('boarMeat') || madeFood('elkMeat') || madeFood('fish')),
  ]),
  campaignMission('Pão e carne na mesa', 'Pão no forno e javali no tempero. A ração aguenta a próxima semana, e o humor também.', [
    checkStep('Construa um Moinho: ele mói o trigo em farinha', () => completedBuilding('mill')),
    checkStep('Construa uma Padaria e asse o primeiro Pão', () => madeFood('bread')),
    checkStep('Plante Alho, construa um Açougue e prepare Javali ao alho', () => madeFood('garlicBoar')),
  ]),
  campaignMission('Armas para a milícia', 'Um arco curto não ganha guerra, mas um goblin a menos já ajuda.', [
    checkStep('Construa um Blacksmith (Construir · Produção)', () => completedBuilding('blacksmith')),
    checkStep('No Blacksmith, faça uma corda de arco com o tendão do alce', () => workshopHave('bowstring') > 0 || (state.craftedWeapons || []).some(weapon => weapon.catalogKey === 'shortBow')),
    checkStep('Construa uma Marcenaria de armas e encomende um Arco curto', () => (state.craftedWeapons || []).some(weapon => weapon.catalogKey === 'shortBow')),
  ]),
  // A dívida do tio: assim que o cofre tem 600, os credores aparecem e levam tudo (a mesma cobrança da construção livre).
  campaignMission('O primeiro negócio', 'Os credores do tio chegaram no mesmo dia, contaram as 360 moedas duas vezes e levaram todas. O mercador, com pena, contou onde os lobos dormem: na trilha que leva aos goblins.', [
    checkStep('Construa um Mercado (Construir · Produção)', () => completedBuilding('market')),
    checkStep('Venda uma mercadoria na aba Mercado', () => !!state.marketSaleMade),
    missionStep('Junte 360 de ouro no cofre: os credores do tio vêm cobrar a dívida', () => ({ have: Math.min(DEBT_GOLD, state.gold), need: DEBT_GOLD, text: `${format(state.gold)} / ${DEBT_GOLD} de ouro` })),
  ], () => { state.gold -= DEBT_GOLD; changeFavor(DEBT_FAVOR); updateHud(); }),
  campaignMission('O covil de lobos', 'Sem lobos, a trilha está aberta até os acampamentos goblins.', [
    checkStep('Na aba Heróis, ofereça uma recompensa pelo Covil de lobos', () => !!bountyOn('wolf-den-1') || lairDestroyed('wolf-den-1')),
    checkStep('Espere um herói aceitar a recompensa', () => bountyTaken('wolf-den-1') || lairDestroyed('wolf-den-1')),
    checkStep('Destrua o Covil de lobos', () => lairDestroyed('wolf-den-1')),
  ]),
  campaignMission('Os acampamentos goblins', 'Um goblin fugiu chorando para o sul. Os batedores foram atrás: o Ninho goblin fica no fim da estrada.', [
    checkStep('Ofereça uma recompensa por um acampamento goblin', () => GOBLIN_CAMPS.some(id => bountyOn(id)) || campsDown() > 0),
    missionStep('Destrua o primeiro acampamento goblin', () => ({ have: Math.min(1, campsDown()), need: 1, text: `${campsDown()} / 2 acampamentos` })),
    missionStep('Destrua o segundo acampamento goblin', () => ({ have: campsDown(), need: 2, text: `${campsDown()} / 2 acampamentos` })),
  ], () => { const nest = state.lairs.find(lair => lair.id === 'goblin-den-l2'); if (nest && !nest.destroyed) { nest.active = true; nest.nextSpawnAt = state.minutes + 120; renderLairs(); } }),
  campaignMission('O Ninho goblin', 'O Ninho caiu. Pela primeira vez em anos, a colheita passa a noite inteira no celeiro.', [
    missionStep('Aloje pelo menos 3 heróis (taverna, hotel ou guildas)', () => { const heroes = state.heroes.filter(hero => hero.alive).length; return { have: Math.min(3, heroes), need: 3, text: `${heroes} / 3 heróis` }; }),
    checkStep('Ofereça uma recompensa pelo Ninho goblin', () => !!bountyOn('goblin-den-l2') || lairDestroyed('goblin-den-l2')),
    checkStep('Destrua o Ninho goblin', () => lairDestroyed('goblin-den-l2')),
  ]),
];
// Um capítulo pode começar com poucas fazendas e receitas (limits). Construção livre e capítulos sem limits: tudo liberado.
// É a mesma regra para quem escolhe na mão e para a produção automática.
function chapterAllows(group, id) {
  const list = state?.campaignChapter ? CAMPAIGN_CHAPTERS[state.campaignChapter - 1]?.limits?.[group] : null;
  return !list || list.includes(id);
}
// Capítulo 1: três fazendas que alimentam as receitas iniciais.
// Trigo → farinha → Pão; Leite e carne de vaca → Queijo (farinha + leite) e Hambúrguer; Alho → Javali ao alho (com a caça).
// Armas de nível 1 sem mina: Cajado torto (madeira) e Arco curto (madeira + corda do tendão do alce).
const CHAPTER1_LIMITS = {
  farms: ['wheat', 'milk', 'garlic'],
  bakery: ['bread', 'cheese'],
  butcher: ['hamburger', 'garlicBoar'],
  weapons: ['crookedStaff', 'shortBow'],
};
const CAMPAIGN_CHAPTERS = [
  { title: 'A Herança da Mata', setting: 'Fronteira tropical', mapSet: 2, gold: 400, gap: () => 0, lairs: CHAPTER1_LAIRS, limits: CHAPTER1_LIMITS,
    art: 'mordavia-map02-city-v01.png', lead: 'O posto à beira da mata não foi abandonado por preguiça. Toda semana os goblins desciam dos Wilds, levavam a colheita, as galinhas e, numa noite ruim, o capataz. A família mandou você. Reerga a fazenda, alimente quem ficou e acabe com os goblins antes que eles acabem com a herança.', goals: CAMPAIGN_GOALS },
  { title: 'O Castelo da Estrada', setting: 'Vale do Luto', mapSet: 1, gold: 800, gap: () => DAYS_PER_MONTH * 1440,
    art: 'mordavia-map.webp', lead: 'A estrada da mata continua aberta. A comitiva chega ao vale para instalar um entreposto e conquistar o favor dos nobres.', goals: [
      campaignGoal('Estabeleça um mercado e uma taverna', 'A estrada ganhou um entreposto.', () => campaignCheck(completedBuilding('market') && completedBuilding('tavern'))),
      campaignGoal('Venda uma mercadoria e obtenha 58 de Favor', 'Os nobres reconheceram o entreposto.', () => campaignCheck(!!state.marketSaleMade && state.favor >= 58)),
    ] },
  { title: 'As Cinzas da Coroa', setting: 'Fronteira tropical', mapSet: 2, gold: 1000, gap: () => DAYS_PER_YEAR * 1440,
    art: 'mordavia-map02-wilds-v01.png', lead: 'O entreposto abastece a estrada. A Coroa agora espera que a fronteira produza metal e Ember para o domínio.', goals: [
      campaignGoal('Conclua um Blacksmith e um Laboratório de Ember', 'As oficinas estão prontas.', () => campaignCheck(completedBuilding('blacksmith') && completedBuilding('emberLab'))),
      campaignGoal('Refine Ember e produza ferro trabalhado', 'O domínio entregou o que a Coroa exigiu.', () => campaignCheck((state.ember || 0) > 0 && (state.metals.iron || 0) > 0)),
    ] },
];
const activeGoals = () => CAMPAIGN_CHAPTERS[state.campaignChapter - 1]?.goals || SCENARIO_GOALS;

// Missão com etapas (goal.steps): cada etapa ensina uma parte do jogo e libera a seguinte. Etapa cumprida
// não volta atrás, mesmo que o pão seja comido depois. state.goalSubStep guarda a etapa atual da missão.
function advanceGoalSteps(goal) {
  let sub = state.goalSubStep || 0;
  while (sub < goal.steps.length) {
    const { have, need } = goal.steps[sub].progress();
    if (have < need) break;
    sub++;
    state.goalSubStep = sub;
    if (sub < goal.steps.length) say(`Etapa concluída: ${goal.steps[sub - 1].title}. Agora: ${goal.steps[sub].title}.`, `Etapa concluída: ${goal.steps[sub - 1].title}.`);
  }
  return sub >= goal.steps.length;
}

function updateGoal() {
  const finished = (state.goalStep || 0) >= activeGoals().length;
  const step = Math.min(state.goalStep || 0, activeGoals().length - 1);
  const goal = activeGoals()[step];
  const complete = !finished && (goal.steps ? advanceGoalSteps(goal) : (() => { const { have, need } = goal.progress(); return have >= need; })());
  if (goal.steps) {
    const index = Math.min(state.goalSubStep || 0, goal.steps.length - 1);
    const current = goal.steps[index];
    const { have, need, text } = finished || complete ? { have: 1, need: 1, text: 'Concluído' } : current.progress();
    $('#objective-title').textContent = current.title;
    $('#objective-step').textContent = `${goal.title} · etapa ${index + 1} de ${goal.steps.length}`;
    $('#objective-text').textContent = text;
    $('#objective-bar').style.width = `${Math.max(0, Math.min(100, have / need * 100))}%`;
  } else {
    const { have, need, text } = goal.progress();
    $('#objective-title').textContent = goal.title;
    $('#objective-step').textContent = 'atual';
    $('#objective-text').textContent = text;
    $('#objective-bar').style.width = `${Math.max(0, Math.min(100, have / need * 100))}%`;
  }
  renderObjectiveJournal();
  if (finished || !complete) return;
  state.goalStep = (state.goalStep || 0) + 1;
  state.goalSubStep = 0;
  if (!state.campaignChapter && state.goalStep === 1) payDebt();
  say(...goal.done);
  goal.onDone?.();
  if (state.goalStep < activeGoals().length) updateGoal();
}

function renderObjectiveJournal() {
  const list = $('#objective-list');
  if (!list) return;
  const step = state.goalStep || 0;
  list.innerHTML = activeGoals().map((goal, index) => {
    const completed = index < step;
    const current = index === step;
    const status = completed ? 'Concluído' : current ? 'Atual' : 'A fazer';
    if (goal.steps) {
      const sub = completed ? goal.steps.length : current ? (state.goalSubStep || 0) : -1;
      const steps = goal.steps.map((item, i) => `<small class="objective-journal-step${i < sub ? ' done' : i === sub ? ' now' : ''}">${i + 1}. ${item.title}${i < sub ? ' · feito' : i === sub ? ` · agora (${item.progress().text})` : ''}</small>`).join('');
      return `<li class="objective-journal-item${current ? ' is-current' : ''}"><span>${status} · missão ${index + 1} de ${activeGoals().length}</span><b>${goal.title}</b>${completed ? `<small>${goal.done[0]}</small>` : steps}</li>`;
    }
    const detail = completed ? goal.done[0] : current ? goal.progress().text : '';
    return `<li class="objective-journal-item${current ? ' is-current' : ''}"><span>${status}</span><b>${goal.title}</b>${detail ? `<small>${detail}</small>` : ''}</li>`;
  }).join('');
}

// Primeiro objetivo cumprido: os credores levam as 360 moedas e os nobres dão Favor.
const DEBT_GOLD = 360;
const DEBT_FAVOR = 16;
function payDebt() {
  state.gold -= DEBT_GOLD;
  changeFavor(DEBT_FAVOR);
  if (game.slot) { menu.stack = []; showScreen('debtPaid'); }
}

const BRANCH_NAMES = { Bishop: 'Templo Bishop', Cleric: 'Treino Cleric', Elementalist: 'Torre dos Elementalistas', Warlock: 'Torre dos Arcanistas' };
function siteLabel(building) {
  if (building.type === 'manor') return 'O Casarão';
  const def = BUILDINGS.find(item => item.id === building.type);
  if (militaryLevel(building)) return MILITARY_INDUSTRIES[building.type].names[producerLevel(building)];
  return building.type === 'farm' ? building.produce === 'eggs' ? 'Galinheiro' : `Fazenda de ${farmType(building.produce).name}` : building.type === 'hut' ? (building.big ? 'Casebre Grande' : 'Casebre Pequeno') : building.branch ? (BRANCH_NAMES[building.branch] || `Guilda ${building.branch}`) : (def?.name || building.type);
}
function siteArt(building) {
  const industryLevel = ['woodworking', 'siegeWorks'].includes(building.type) ? producerLevel(building) + 1 : 0;
  const art = building.type === 'farm' ? farmType(building.produce).art : building.type === 'hut' && building.big ? 'hut-big' : industryLevel >= 1 && industryLevel <= 3 ? `${building.type}-l${industryLevel}` : ['woodworking', 'siegeWorks'].includes(building.type) ? (building.type === 'woodworking' ? 'lumber' : 'armory') : BUILDING_ART[building.type];
  if (building.type === 'taxOffice') return `tax-office-l${producerLevel(building) + 1}`;
  if (GUILD_BUILDING_ART[building.type]) return guildBuildingArt(building.type, guildTier(building), building.guildForm || building.branch);
  if (building.type === 'quarry' || building.type === 'mine') return `${building.type}-l${(building.level || 0) + 1}`;
  return PRODUCER_TYPES.includes(building.type) ? levelArt(art, building) : art;
}

// Vida do casarão: aparece acima dele só quando está ferido.
function renderManorHp() {
  const layer = $('#site-layer');
  if (!layer) return;
  let tag = $('.manor-hp', layer);
  const manor = MANOR();
  if (!(manor.damage > 0) || currentMapSet !== 1 || currentMap !== 'city') { tag?.remove(); return; }
  if (!tag) { tag = document.createElement('div'); tag.className = 'manor-hp'; layer.append(tag); }
  const hp = buildingHp(manor), maxHp = buildingMaxHp(manor);
  tag.style.setProperty('--x', `${manor.x}%`);
  tag.style.setProperty('--y', `${(manor.y - 9) / WORLD_Y_UNITS * 100}%`);
  tag.innerHTML = `<small>O Casarão · ${manor.noWood ? 'falta madeira' : manor.builderId != null ? 'consertando' : 'vida'} ${hp}/${maxHp}</small><i style="--hp:${Math.round(hp / maxHp * 100)}%"></i>`;
}

// O casarão caiu: o herdeiro morre lá dentro e o jogo acaba. O save fica como estava no último salvamento.
function manorFell() {
  state.gameOver = true;
  renderManorHp();
  say('O Casarão desabou. O herdeiro estava lá dentro.');
  menu.stack = [];
  showScreen('gameOver');
}

// Uma construção por botão no mapa, no ponto onde foi erguida.
// Progresso das obras por cima das árvores: uma cópia de cada construção em obra vai para a camada
// #progress-layer (acima das árvores e dos personagens), com tudo invisível menos o rótulo de progresso.
// Por ser a mesma construção, o rótulo cai exatamente no mesmo lugar em qualquer zoom.
function syncProgressGhosts() {
  const ghosts = $('#progress-layer');
  if (!ghosts) return;
  ghosts.replaceChildren(...$$('#site-layer .site.constructing').filter(site => !site.hidden).map(site => {
    const ghost = site.cloneNode(true);
    ghost.classList.add('progress-ghost');
    ghost.removeAttribute('id');
    ghost.setAttribute('tabindex', '-1');
    ghost.setAttribute('aria-hidden', 'true');
    $$('[id]', ghost).forEach(element => element.removeAttribute('id'));
    return ghost;
  }));
}
function renderSites() {
  queueMicrotask(syncProgressGhosts);
  const layer = $('#site-layer');
  const visibleBuildings = state.buildings.filter(building => isSingleMap() || ((building.mapId || 'city') === currentMap && (building.mapSet || 1) === currentMapSet));
  const ids = new Set(visibleBuildings.map(building => String(building.site)));
  $$('.site', layer).filter(site => !ids.has(site.dataset.site)).forEach(site => site.remove());
  const moving = state.movingSite != null;
  renderBountyFlags();
  renderManorHp();
  occlusionStamp = 0; // as construções mudaram: recalcula as caixas de oclusão no próximo quadro
  $('#map-scene').classList.toggle('placing', !!state.selectedBuild || moving || !!state.placingBounty);
  if (!state.selectedBuild && !moving) $('#placement-preview').hidden = true;
  visibleBuildings.forEach(building => {
    const idx = building.site;
    let site = $(`.site[data-site="${idx}"]`, layer);
    if (!site) {
      site = document.createElement('button');
      site.type = 'button';
      site.className = 'site built';
      site.dataset.site = String(idx);
      layer.append(site);
    }
    site.style.setProperty('--x', `${building.x}%`);
    site.style.setProperty('--y', `${building.y / WORLD_Y_UNITS * 100}%`);
    site.classList.toggle('selected', state.selectedSite === idx);
    site.classList.toggle('constructing', !!building.underConstruction);
    site.classList.toggle('moving', state.movingSite === idx);
    site.classList.toggle('ruined', !!building.ruined);
    site.style.zIndex = String(Math.round(building.y * 10));
    site.dataset.siege = SIEGE_DEPLOYMENTS[building.type]?.deploy || '';
    site.dataset.siegePhoto = SIEGE_PHOTO_CELLS[building.type] ? 'sheet' : '';
    site.dataset.fortificationAxis = isModularFortification(building.type) ? building.fortificationAxis || 'horizontal' : '';
    site.classList.toggle('siege-damaged', !!site.dataset.siege && (building.damage || 0) > 0);
    {
      const label = siteLabel(building);
      const art = building.type === 'farm' ? farmType(building.produce).art : building.type === 'hut' && building.big ? 'hut-big' : BUILDING_ART[building.type];
      const constructionStage = building.underConstruction
        ? ((building.type === 'quarry' || building.type === 'mine' ? (building.progress || 0) < BUILD_TIME * 0.4 : (building.progress || 0) < BUILD_TIME / 2) ? 'early' : 'mid')
        : null;
      site.classList.toggle('just-built', Date.now() - building.builtAt < 1400);
      // Upgrade: a animação continua de onde parou mesmo que o mapa seja redesenhado no meio dela.
      const upgradeAge = Date.now() - (building.upgradedAt || 0);
      const upgrading = !building.underConstruction && upgradeAge < UPGRADE_FX_MS;
      site.classList.toggle('just-upgraded', upgrading);
      site.style.setProperty('--up-delay', `${upgrading ? -upgradeAge : 0}ms`);
      site.dataset.art = art;
      site.dataset.type = building.type;
      const displayedArt = siteArt(building);
      const artAspect = options.buildingArtStyle === 'dark' || constructionStage || GUILD_UPGRADE_ART.has(displayedArt) ? BUILDING_ART_ASPECTS[displayedArt] || BUILDING_ART_ASPECTS[art] || 1 : displayedArt === 'manor' ? 1.5 : 1;
      // Reconstrução sem arte de obra própria: usa a versão desmoronada da foto da construção.
      const artStyle = buildingImageStyle(displayedArt, constructionStage, building);
      const shownStyle = building.ruined && typeof BuildingFire !== 'undefined' && artStyle === buildingImageStyle(displayedArt, null, building) ? BuildingFire.ruinStyle(building, artStyle) : artStyle;
      site.innerHTML = `<span class="building-art" style="--art-aspect:${artAspect};${shownStyle}" aria-hidden="true">${building.type === 'mill' && !building.underConstruction ? '<span class="mill-sails"></span>' : ''}</span>${upgrading ? `<span class="upgrade-burst" aria-hidden="true">${'<i></i>'.repeat(8)}<b>${building.upgradeText || 'Melhorado'}</b></span>` : ''}${building.underConstruction ? `<small class="build-progress">${constructionLabel(building)}</small><small class="build-spacer" aria-hidden="true">Em obra</small>` : `<small>${building.damage > 0 ? `${label} · ${building.ruined ? 'em ruínas' : 'vida'} ${buildingHp(building)}/${buildingMaxHp(building)}` : label}</small>`}`;
      site.setAttribute('aria-label', `${label}. Toque para ver opções.`);
    }
  });
  renderLairs();
  renderFishingSpots();
}

// Animação de upgrade: a construção pula, brilha, solta brasas e mostra o que ganhou.
const UPGRADE_FX_MS = 1800;
function markUpgrade(building, text) {
  building.upgradedAt = Date.now();
  building.upgradeText = text;
  setTimeout(renderSites, UPGRADE_FX_MS + 60);
}

// Se a construção cabe neste ponto: dentro do mapa, fora das áreas bloqueadas e longe das outras.

function renderLairs() {
  const layer = $('#lair-layer');
  if (!layer) return;
  const visibleIds = new Set();
  (state.lairs || []).filter(lair => lair.active).forEach(lair => {
    visibleIds.add(lair.id);
    let marker = $(`.lair-marker[data-lair="${lair.id}"]`, layer);
    if (!marker) { marker = document.createElement('button'); marker.type = 'button'; marker.className = 'lair-marker'; marker.dataset.lair = lair.id; layer.append(marker); }
    marker.style.left = `${lair.x}%`;
    marker.style.top = `${lair.y / WORLD_Y_UNITS * 100}%`;
    marker.style.zIndex = String(Math.round(lair.y * 10));
    marker.hidden = isSingleMap() ? false : ((lair.mapId || 'city') !== currentMap || (lair.mapSet || 1) !== currentMapSet);
    marker.classList.toggle('level-two', lair.level >= 2);
    marker.classList.toggle('selected', selectedLairId === lair.id);
    marker.setAttribute('aria-label', `${lair.name}. Clique para ver informações.`);
    marker.title = `${lair.name} · ver informações`;
    const image = `public/art/${lair.art}`;
    if (marker.dataset.image !== image) { marker.innerHTML = `<img src="${image}" alt=""><small>${lair.name}</small>`; marker.dataset.image = image; }
    const label = lair.damage > 0 ? `${lair.name} · vida ${lairHp(lair)}/${lairMaxHp(lair)}` : lair.name;
    if ($('small', marker).textContent !== label) $('small', marker).textContent = label;
  });
  (state.remainsPiles || []).forEach(pile => {
    visibleIds.add(pile.id);
    let marker = $(`.lair-marker[data-lair="${pile.id}"]`, layer);
    if (!marker) {
      marker = document.createElement('div');
      marker.className = 'lair-marker remains-pile';
      marker.dataset.lair = pile.id;
      const image = remainsImage(pile.materials ? 'D' : pile.grade);
      const label = pile.materials ? workshopLootName(pile.materials) : remainsName(pile.grade);
      marker.innerHTML = `<img src="${image}" alt=""><small>${label}</small>`;
      layer.append(marker);
    }
    marker.style.left = `${pile.x}%`;
    marker.style.top = `${pile.y / WORLD_Y_UNITS * 100}%`;
    marker.style.zIndex = String(Math.round(pile.y * 10));
    marker.classList.toggle('nekomata-remains', pile.grade === 'nekomataWild');
    marker.hidden = isSingleMap() ? false : ((pile.mapId || 'city') !== currentMap || (pile.mapSet || 1) !== currentMapSet);
    marker.setAttribute('aria-label', pile.materials ? workshopLootName(pile.materials) : remainsName(pile.grade));
  });
  // Ouro caído (bolsa de cobrador ou de herói morto por monstro): fica no chão até alguém recolher.
  (state.goldPiles || []).forEach(pile => {
    visibleIds.add(pile.id);
    let marker = $(`.lair-marker[data-lair="${pile.id}"]`, layer);
    if (!marker) {
      marker = document.createElement('div');
      marker.className = 'lair-marker remains-pile gold-pile';
      marker.dataset.lair = pile.id;
      marker.innerHTML = '<img src="public/art/icon-coin-photo-v01.png" alt=""><small></small>';
      layer.append(marker);
    }
    const label = `${format(pile.gold)} de ouro caído`;
    if ($('small', marker).textContent !== label) $('small', marker).textContent = label;
    marker.style.left = `${pile.x}%`;
    marker.style.top = `${pile.y / WORLD_Y_UNITS * 100}%`;
    marker.style.zIndex = String(Math.round(pile.y * 10));
    marker.hidden = isSingleMap() ? false : (pile.mapId !== currentMap || pile.mapSet !== currentMapSet);
    marker.setAttribute('aria-label', label);
  });
  WILD_HERB_NODES.forEach(node => {
    const id = `wild-herb-${node.id}`;
    visibleIds.add(id);
    let marker = $(`.lair-marker[data-lair="${id}"]`, layer);
    if (!marker) {
      marker = document.createElement('div');
      marker.className = 'lair-marker wild-herb-marker';
      marker.dataset.lair = id;
      marker.innerHTML = `<img src="public/art/apothecary-photoreal-v01/plant-${node.herb}.png" alt=""><small>${node.name}</small>`;
      layer.append(marker);
    }
    marker.style.left = `${node.x}%`;
    marker.style.top = `${node.y / WORLD_Y_UNITS * 100}%`;
    marker.style.zIndex = String(Math.round(node.y * 10));
    marker.hidden = (state.herbRegrowth?.[node.id] || 0) > state.minutes || (!isSingleMap() && (currentMap !== 'wilds' || currentMapSet !== node.mapSet));
    marker.setAttribute('aria-label', `${node.name}, planta silvestre`);
    marker.title = `${node.name} · erva silvestre`;
  });
  (state.wildMeatPiles || []).forEach(pile => {
    visibleIds.add(pile.id);
    let marker = $(`.lair-marker[data-lair="${pile.id}"]`, layer);
    if (!marker) { marker = document.createElement('div'); marker.className = 'lair-marker remains-pile meat-pile'; marker.dataset.lair = pile.id; layer.append(marker); }
    marker.style.left = `${pile.x}%`; marker.style.top = `${pile.y / WORLD_Y_UNITS * 100}%`;
    marker.style.zIndex = String(Math.round(pile.y * 10));
    marker.hidden = isSingleMap() ? false : ((pile.mapId || 'wilds') !== currentMap || (pile.mapSet || 2) !== currentMapSet);
    const name = foodName(pile.food);
    marker.setAttribute('aria-label', `${format(pile.qty)} de ${name} no chão`);
    const image = `public/art/${pile.food === 'boarMeat' ? 'wild-boar-fallen-photo-v01.png' : 'elk-fallen-photo-v01.png'}`;
    if (marker.dataset.image !== image) { marker.innerHTML = `<img src="${image}" alt=""><small></small>`; marker.dataset.image = image; }
    $('small', marker).textContent = `${format(pile.qty)} · ${name}`;
  });
  $$('.lair-marker', layer).filter(marker => !visibleIds.has(marker.dataset.lair)).forEach(marker => marker.remove());
  if (selectedLairId) renderInspector();
}

function extractionPlaces(type, mapId = currentMap, mapSet = currentMapSet) {
  if (isSingleMap()) {
    if (type === 'quarry') return [{ id: 'tropicalone-stone-quarry', x: 20, y: 52, type: 'quarry', mapId: 'city', mapSet: 'tropicalone' }];
    if (type === 'mine') return [{ id: 'tropicalone-metal-mine', x: 78, y: 226, rank: 'IV', type: 'mine', mapId: 'city', mapSet: 'tropicalone' }];
  }
  if (type === 'quarry') return [];
  const marked = (worldScenario?.places || []).filter(place => place.type === type)
    .map(place => ({ ...place, mapId: place.mapId || 'wilds' }))
    .filter(place => place.mapId === mapId);
  if (marked.length) return marked.map(place => type === 'mine' ? { ...place, rank: METAL_DEPOSIT_RANKS.some(rank => rank.id === place.rank) ? place.rank : 'II' } : place);
  // Esses pontos ja estao pintados no mapa dos Wilds; servem mesmo sem marcador do editor.
  const defaults = {
    quarry: { id: `map-${mapSet}-stone-quarry`, x: 22, y: mapSet === 2 ? 19 : 18 },
    // Ponto fixo original do Campo de Mineração em Wilds.
    mine: { id: `map-${mapSet}-metal-mine`, x: mapSet === 2 ? 84 : 72, y: mapSet === 2 ? 14 : 61, rank: mapSet === 2 ? 'IV' : 'II' },
  };
  if (mapId !== 'wilds' || !defaults[type]) return [];
  const places = [{ ...defaults[type], type, mapId: 'wilds' }];
  if (type === 'mine' && mapSet === 1) places.push({ ...places[0], x: 37, y: 100 });
  return places;
}

// Áreas desenhadas na arte de Wilds (mapa 1) onde nada pode ser construído: a pedreira, a mina de ouro e o riacho.
// x em % da largura, y de 0 a 200, medidos sobre mordavia-wilds-map.webp.
const WILDS_PAINTED = {
  1: {
    areas: [
      { name: 'a pedreira desenhada no mapa', x1: 4, x2: 48, y1: 8, y2: 46 },
      { name: 'a mina de ouro desenhada no mapa', x1: 64, x2: 90, y1: 62, y2: 95 },
    ],
    river: [[4, 70], [13, 68], [24, 65], [34, 61], [42, 59], [53, 59], [62, 56], [75, 54], [83, 52], [89, 51], [98, 49]],
  },
  2: {
    areas: [
      { name: 'a pedreira desenhada no mapa', x1: 3, x2: 39, y1: 5, y2: 31 },
      { name: 'a mina de ouro desenhada no mapa', x1: 70, x2: 99, y1: 3, y2: 28 },
    ],
    river: [[100, 128], [84, 132], [68, 136], [52, 139], [38, 145], [24, 152], [8, 162], [11, 173], [27, 184], [50, 193], [76, 198], [100, 200]],
  },
};
function paintedProblem(x, y, mapSet = currentMapSet, buildingType = null) {
  const painted = WILDS_PAINTED[mapSet];
  if (!painted) return null;
  const area = painted.areas.find(item => x >= item.x1 && x <= item.x2 && y >= item.y1 && y <= item.y2);
  if (area && !((area.name.includes('pedreira') && buildingType === 'quarry') || (area.name.includes('mina') && buildingType === 'mine'))) return `Não dá para construir em cima d${area.name.slice(0, 1) === 'a' ? '' : 'e '}${area.name}.`;
  const near = painted.river.slice(1).some(([bx, by], i) => {
    const [ax, ay] = painted.river[i];
    const dx = bx - ax, dy = (by - ay) * Y_TO_X_SCALE, px = x - ax, py = (y - ay) * Y_TO_X_SCALE;
    const t = Math.max(0, Math.min(1, (px * dx + py * dy) / (dx * dx + dy * dy)));
    return Math.hypot(px - t * dx, py - t * dy) < 5;
  });
  return near ? 'Não dá para construir em cima do riacho.' : null;
}
function protectedWildsDeposits(mapSet = currentMapSet) {
  const quarry = (worldScenario?.places || []).find(place => place.type === 'quarry' && (place.mapId || 'wilds') === 'wilds')
    || { id: `map-${mapSet}-stone-quarry`, x: 22, y: 18 };
  const gold = extractionPlaces('mine', 'wilds', mapSet)[0] || { id: `map-${mapSet}-metal-mine`, x: 72, y: 61 };
  return [
    { building: 'quarry', place: quarry, name: 'pedra' },
    { building: 'mine', place: gold, name: 'ouro' },
  ];
}

// Faixas de água visíveis nos mapas Wilds. Coordenadas em unidades do mapa (x%, y 0–200).
// O corredor impede qualquer prédio de cobrir riachos, piscinas e cachoeiras.
const WILDS_WATERWAYS = {
  1: [
    [[0, 75], [17, 68], [29, 64], [40, 59], [52, 53], [64, 50], [75, 54], [88, 60], [100, 57]],
    [[0, 91], [9, 87], [18, 84]],
  ],
  2: [
    [[100, 128], [84, 132], [68, 136], [52, 139], [38, 145], [24, 152], [8, 162], [11, 173], [27, 184], [50, 193], [76, 198], [100, 200]],
  ],
};
// Cursos d'água pintados também no mapa da cidade, no mesmo sistema de coordenadas.
const CITY_WATERWAYS = {
  2: [
    [[0, 168], [12, 164], [24, 158], [35, 153], [44, 150], [50, 152], [56, 157], [61, 163], [68, 168], [77, 171], [88, 173], [100, 169]],
    [[0, 188], [8, 184], [16, 181]],
  ],
};
// Travessia da ponte fixa de City no mapa tropical: segue a estrada central sobre o riacho.
const CITY_MAP02_BRIDGE = [{ x: 39, y: 137 }, { x: 45, y: 153 }];
const WILDS_MAP02_BRIDGE = [{ x: 37, y: 140 }, { x: 68, y: 148 }];

function onCityMap02Bridge(x, y) {
  const [a, b] = CITY_MAP02_BRIDGE;
  const px = x, py = y * Y_TO_X_SCALE;
  const ax = a.x, ay = a.y * Y_TO_X_SCALE, bx = b.x, by = b.y * Y_TO_X_SCALE;
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy)) <= 4.2;
}

function onWildsMap02Bridge(x, y) {
  const [a, b] = WILDS_MAP02_BRIDGE;
  const px = x, py = y * Y_TO_X_SCALE;
  const ax = a.x, ay = a.y * Y_TO_X_SCALE, bx = b.x, by = b.y * Y_TO_X_SCALE;
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy)) <= 8.5;
}

function onMapBridge(x, y, mapId = currentMap, mapSet = currentMapSet) {
  if (mapSet === 2) {
    if (mapId === 'city') return onCityMap02Bridge(x, y);
    if (mapId === 'wilds') return onWildsMap02Bridge(x, y);
  }
  if (typeof state !== 'undefined' && state?.buildings) {
    for (const b of state.buildings) {
      if ((b.type === 'bridge' || SIEGE_DEPLOYMENTS[b.type]?.deploy === 'bridge') &&
          isDone(b) && (b.mapId || 'city') === mapId && (b.mapSet || 1) === mapSet) {
        if (Math.hypot(b.x - x, (b.y - y) * Y_TO_X_SCALE) <= 5.5) return true;
      }
    }
  }
  return false;
}

function waterDistance(x, y, mapId = currentMap, mapSet = currentMapSet) {
  const waterways = mapId === 'wilds' ? WILDS_WATERWAYS[mapSet] : CITY_WATERWAYS[mapSet];
  const py = y * Y_TO_X_SCALE;
  let closest = Infinity;
  for (const path of waterways || []) for (let index = 0; index < path.length - 1; index++) {
    const [ax, ayRaw] = path[index], [bx, byRaw] = path[index + 1];
    const ay = ayRaw * Y_TO_X_SCALE, by = byRaw * Y_TO_X_SCALE;
    const dx = bx - ax, dy = by - ay;
    const lengthSq = dx * dx + dy * dy;
    const t = lengthSq ? Math.max(0, Math.min(1, ((x - ax) * dx + (py - ay) * dy) / lengthSq)) : 0;
    closest = Math.min(closest, Math.hypot(x - (ax + t * dx), py - (ay + t * dy)));
  }
  return closest;
}
function nearWater(x, y, mapId = currentMap, mapSet = currentMapSet, clearance = 2.7) { return waterDistance(x, y, mapId, mapSet) <= clearance; }
function nearWildsWater(x, y, mapSet = currentMapSet) { return nearWater(x, y, 'wilds', mapSet); }

function movementBlockedByWater(actor, x1, y1, x2, y2) {
  const mapId = actor.mapId || 'city', mapSet = actor.mapSet || 1;
  if ([ [x1, y1], [(x1 + x2) / 2, (y1 + y2) / 2], [x2, y2] ].every(([x, y]) => onMapBridge(x, y, mapId, mapSet))) return false;
  const distance = Math.hypot(x2 - x1, (y2 - y1) * Y_TO_X_SCALE);
  const steps = Math.max(1, Math.ceil(distance / 0.65));
  const startDistance = waterDistance(x1, y1, mapId, mapSet);
  const escapingWater = startDistance < 3.4;
  let previousDistance = startDistance;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const cx = x1 + (x2 - x1) * t, cy = y1 + (y2 - y1) * t;
    if (onMapBridge(cx, cy, mapId, mapSet)) continue;
    const currentDistance = waterDistance(cx, cy, mapId, mapSet);
    if (currentDistance < 3.4 && (!escapingWater || currentDistance + 0.05 < previousDistance)) return true;
    previousDistance = currentDistance;
  }
  return false;
}

const NAV_CELL_SIZE = 2;
const NAV_COLS = 51;
const NAV_ROWS = 171;
const NAV_GRIDS = new Map();
const navIndex = (col, row) => row * NAV_COLS + col;
const navPoint = index => ({ x: index % NAV_COLS * NAV_CELL_SIZE, y: Math.floor(index / NAV_COLS) * NAV_CELL_SIZE });
function terrainGridFor(actor) {
  const mapId = actor.mapId || 'city', mapSet = actor.mapSet || 1;
  const key = `${mapId}:${mapSet}`;
  if (NAV_GRIDS.has(key)) return NAV_GRIDS.get(key);
  const grid = new Uint8Array(NAV_COLS * NAV_ROWS);
  const rows = isSingleMap() ? NAV_ROWS : 101;
  for (let row = 1; row < rows - 1; row++) for (let col = 1; col < NAV_COLS - 1; col++) {
    const { x, y } = navPoint(navIndex(col, row));
    const blocked = forestTrunkAt(x, y, mapId, mapSet) || nearWater(x, y, mapId, mapSet, 3.4)
      && !onMapBridge(x, y, mapId, mapSet);
    if (!blocked) grid[navIndex(col, row)] = 1;
  }
  NAV_GRIDS.set(key, grid);
  return grid;
}
function closestNavCell(grid, point) {
  const col0 = Math.max(1, Math.min(NAV_COLS - 2, Math.round(point.x / NAV_CELL_SIZE)));
  const row0 = Math.max(1, Math.min(NAV_ROWS - 2, Math.round(point.y / NAV_CELL_SIZE)));
  let best = -1, bestDistance = Infinity;
  for (let radius = 0; radius <= 5 && best < 0; radius++) {
    for (let row = Math.max(1, row0 - radius); row <= Math.min(NAV_ROWS - 2, row0 + radius); row++) {
      for (let col = Math.max(1, col0 - radius); col <= Math.min(NAV_COLS - 2, col0 + radius); col++) {
        if (Math.max(Math.abs(col - col0), Math.abs(row - row0)) !== radius) continue;
        const index = navIndex(col, row);
        if (!grid[index]) continue;
        const candidate = navPoint(index);
        const distance = Math.hypot(candidate.x - point.x, (candidate.y - point.y) * Y_TO_X_SCALE);
        if (distance < bestDistance) { best = index; bestDistance = distance; }
      }
    }
  }
  return best;
}
function terrainPath(actor, target) {
  const grid = terrainGridFor(actor);
  const start = closestNavCell(grid, actor), end = closestNavCell(grid, target);
  if (start < 0 || end < 0) return [];
  const goal = navPoint(end);
  const score = new Float64Array(grid.length); score.fill(Infinity); score[start] = 0;
  const previous = new Int32Array(grid.length); previous.fill(-1);
  const closed = new Uint8Array(grid.length), heap = [];
  const heuristic = index => { const p = navPoint(index); return Math.hypot(goal.x - p.x, (goal.y - p.y) * Y_TO_X_SCALE); };
  const push = item => {
    let i = heap.length; heap.push(item);
    while (i > 0) { const parent = (i - 1) >> 1; if (heap[parent].f <= item.f) break; heap[i] = heap[parent]; i = parent; }
    heap[i] = item;
  };
  const pop = () => {
    const first = heap[0], last = heap.pop();
    if (heap.length) {
      let i = 0;
      while (true) {
        const left = i * 2 + 1, right = left + 1;
        if (left >= heap.length) break;
        const child = right < heap.length && heap[right].f < heap[left].f ? right : left;
        if (heap[child].f >= last.f) break;
        heap[i] = heap[child]; i = child;
      }
      heap[i] = last;
    }
    return first;
  };
  push({ index: start, f: heuristic(start) });
  const offsets = [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];
  while (heap.length) {
    const current = pop(), index = current.index;
    if (closed[index]) continue;
    if (index === end) {
      const path = [];
      for (let at = end; at >= 0; at = previous[at]) { path.unshift(navPoint(at)); if (at === start) break; }
      return path;
    }
    closed[index] = 1;
    const col = index % NAV_COLS, row = Math.floor(index / NAV_COLS);
    for (const [dc, dr] of offsets) {
      const nc = col + dc, nr = row + dr;
      if (nc < 1 || nc >= NAV_COLS - 1 || nr < 1 || nr >= NAV_ROWS - 1) continue;
      const next = navIndex(nc, nr);
      if (!grid[next] || closed[next]) continue;
      if (dc && dr && (!grid[navIndex(col + dc, row)] || !grid[navIndex(col, row + dr)])) continue;
      const fromPoint = navPoint(index), toPoint = navPoint(next);
      if (movementBlockedByTerrain(actor, fromPoint.x, fromPoint.y, toPoint.x, toPoint.y)) continue;
      const distance = Math.hypot(dc * NAV_CELL_SIZE, dr * NAV_CELL_SIZE * Y_TO_X_SCALE);
      const nextScore = score[index] + distance;
      if (nextScore >= score[next]) continue;
      score[next] = nextScore; previous[next] = index;
      push({ index: next, f: nextScore + heuristic(next) });
    }
  }
  return [];
}

function fishingBankPoint(actor, spot) {
  const candidates = [];
  for (const radius of [4.2, 5, 6, 7]) {
    for (let i = 0; i < 32; i++) {
      const angle = i * Math.PI * 2 / 32;
      const point = {
        x: Math.max(1, Math.min(99, spot.x + Math.cos(angle) * radius)),
        y: Math.max(1, Math.min(198, spot.y + Math.sin(angle) * radius / Y_TO_X_SCALE)),
      };
      const destinationY = Math.min(198, point.y + 1.2);
      if (nearWater(point.x, destinationY, spot.mapId, spot.mapSet, 3.4)) continue;
      if (movementBlockedByWater(actor, actor.x, actor.y, point.x, destinationY)) continue;
      candidates.push({ ...point, distance: Math.hypot(point.x - actor.x, (point.y - actor.y) * Y_TO_X_SCALE) });
    }
    if (candidates.length) break;
  }
  return candidates.sort((a, b) => a.distance - b.distance)[0] || { x: spot.x, y: spot.y };
}

function renderFishingSpots() {
  const layer = $('#fishing-layer');
  if (!layer) return;
  FISHING_SPOTS.forEach((spot, index) => {
    let marker = $(`.fishing-spot[data-spot="${spot.site}"]`, layer);
    if (!marker) {
      marker = document.createElement('button');
      marker.type = 'button';
      marker.className = 'fishing-spot';
      marker.dataset.spot = spot.site;
      marker.innerHTML = '<span class="fishing-jump" aria-hidden="true"></span><i aria-hidden="true"></i><small>Pesca · atribuir camponês</small>';
      marker.addEventListener('pointerdown', event => {
        if (event.button !== 0 || !event.target.closest('.fishing-jump')) return;
        event.stopPropagation();
        marker.setPointerCapture(event.pointerId);
      });
      marker.addEventListener('click', event => { event.stopPropagation(); selectFishingSpot(spot.site); });
      layer.append(marker);
    }
    marker.style.left = `${spot.x}%`;
    marker.style.top = `${spot.y / WORLD_Y_UNITS * 100}%`;
    marker.style.setProperty('--jump-delay', `${(index % 2) * -1.35}s`);
    marker.hidden = isSingleMap() ? (spot.mapSet !== 'tropicalone') : (currentMap !== spot.mapId || currentMapSet !== spot.mapSet);
    marker.classList.toggle('selected', selectedFishingSpotId === spot.site);
    const assigned = state.workers.filter(worker => worker.alive && worker.profession === 'fisher' && worker.jobSite === spot.site).length;
    marker.setAttribute('aria-label', `${spot.name}. ${format(fishingStock(spot))} de peixe disponível. ${assigned} camponeses atribuídos. Clique para escolher um camponês.`);
    marker.title = `${spot.name} · ${assigned} camponeses · clique para atribuir`;
  });
}

// A prévia e a construção usam o ponto escolhido pelo jogador.
function snapPlacement(type, x, y) {
  return isModularFortification(type) ? snapFortification(x, y, fortificationAxis) : { x, y };
}

function selectFishingSpot(site) {
  if (!FISHING_SPOTS.some(spot => spot.site === site)) return;
  selectedFishingSpotId = site;
  state.selectedSite = null;
  selectedLairId = null;
  state.selectedBuild = null;
  renderInspector();
  renderLairs();
  renderSites();
  renderFishingSpots();
  renderPanel();
}

const fishingAuto = spot => state.fishingModes?.[spot.site] === 'auto';
function fishingSpotInfoHTML(spot) {
  const assigned = state.workers.filter(worker => worker.alive && worker.profession === 'fisher' && worker.jobSite === spot.site);
  const workers = state.workers.filter(worker => worker.alive).map(worker => {
    const alreadyHere = assigned.includes(worker);
    const awayOnOtherMap = worker.mapId === 'wilds' && (worker.mapSet || 1) !== spot.mapSet;
    const unavailable = worker.buildSite != null || !!worker.carrying || awayOnOtherMap;
    const detail = worker.buildSite != null ? 'terminando uma obra' : worker.carrying ? 'terminando uma entrega' : awayOnOtherMap ? 'está em outra área das Wilds' : peasantActivity(worker);
    const action = alreadyHere ? 'Atribuído aqui' : worker.profession === 'fisher' ? 'Transferir para cá' : 'Atribuir a este ponto';
    if (alreadyHere) return `<button type="button" class="pit-worker here" data-fishing-remove="${worker.id}" ${worker.carrying?.food === 'fish' ? 'disabled title="Espere a entrega das Trutas"' : ''}><b>${worker.name}</b><small>${worker.carrying?.food === 'fish' ? 'Terminando entrega' : 'Atribuído · retirar'}</small></button>`;
    return `<button type="button" class="pit-worker" data-fishing-assign="${worker.id}" data-fishing-spot="${spot.site}" ${unavailable ? 'disabled' : ''}><b>${worker.name}</b><small>${unavailable ? detail : action}</small></button>`;
  }).join('');
  return `<section class="inspector" aria-label="${spot.name}">
    <button type="button" class="inspector-back" data-inspector-close aria-label="Fechar ponto de pesca" title="Fechar">×</button>
    <header class="inspector-id"><span class="fishing-inspector-mark" aria-hidden="true">≈</span><div><h3>${spot.name}</h3><small>Ponto fixo de pesca · ${spot.mapId === 'city' ? 'Cidade' : 'Wilds'}</small></div></header>
    <dl class="inspector-stats"><div><dt>Peixes disponíveis</dt><dd>${format(fishingStock(spot))} / ${FISHING_CAP}</dd></div><div><dt>Recuperação</dt><dd>${FISHING_RECOVERY} peixes por hora</dd></div><div><dt>Produção base</dt><dd>${hn(FISHING_RATE)} Truta/s por pescador</dd></div><div><dt>Pescadores aqui</dt><dd>${assigned.length}</dd></div></dl>
    <section class="inspector-section fishing-mode-section"><h4>Produção</h4><div class="fishing-mode-control" role="group" aria-label="Modo de pesca">
      <button type="button" class="hut-upgrade" data-fishing-mode="${spot.site}" data-mode="auto" aria-pressed="${fishingAuto(spot)}"><span class="mode-indicator" aria-hidden="true">${fishingAuto(spot) ? '✓' : ''}</span>Auto</button>
      <button type="button" class="hut-upgrade" data-fishing-mode="${spot.site}" data-mode="manual" aria-pressed="${!fishingAuto(spot)}"><span class="mode-indicator" aria-hidden="true">${!fishingAuto(spot) ? '✓' : ''}</span>Manual</button>
    </div><p class="fishing-mode-status" role="status"><b>Modo atual: ${fishingAuto(spot) ? 'AUTO' : 'MANUAL'}</b><span>${fishingAuto(spot) ? 'Pesca só até atender a demanda de truta.' : 'Pesca continuamente com a equipe atribuída.'}</span></p></section>
    <section class="inspector-section"><h4>Equipe de pesca · clique para atribuir ou retirar</h4><div class="pit-crew fishing-crew">${workers || '<div class="empty-state">Nenhum camponês disponível.</div>'}</div></section>
  </section>`;
}

function placementProblem(x, y, ignoreSite = null) {
  const moving = state.movingSite != null ? state.buildings.find(building => building.site === state.movingSite) : null;
  const type = moving?.type || state.selectedBuild;
  if (['woodworking', 'siegeWorks'].includes(type) && state.buildings.some(building => building.type === type && building.site !== ignoreSite)) return type === 'woodworking' ? 'Este domínio já possui uma Marcenaria de armas. Amplie a existente para avançar de nível.' : 'Este domínio já possui uma Oficina de cerco. Amplie a existente para avançar de nível.';
  if (type === 'taxOffice' && state.buildings.some(building => building.type === 'taxOffice' && buildingMapId(building) === currentMap && (building.mapSet || 1) === currentMapSet && building.site !== ignoreSite)) return 'Este mapa já possui um Centro de Cobrança.';
  if (type === 'mine' && !isSingleMap() && currentMap !== 'wilds') return 'Minas s\u00f3 podem ser constru\u00eddas em Wilds.';
  if (type === 'mine' && state.buildings.some(building => building.type === 'mine' && (building.mapId || 'city') === (isSingleMap() ? 'city' : 'wilds') && (building.mapSet || 1) === currentMapSet && building.site !== ignoreSite)) return 'Este ponto permite uma única Mina.';
  if (type === 'quarry' && !isSingleMap() && currentMap === 'city' && state.buildings.some(building => building.type === 'quarry' && (building.mapId || 'city') === 'city' && building.site !== ignoreSite)) return 'City permite apenas uma pedreira.';
  const maxY = isSingleMap() ? 335 : 196;
  if (x < 6 || x > 94 || y < 4 || y > maxY) return 'Fora do mapa.';
  if (isModularFortification(type)) {
    const segment = { x, y, fortificationAxis };
    for (const end of [-FORTIFICATION_LENGTH / 2, FORTIFICATION_LENGTH / 2]) {
      const point = wallPoint(segment, end, 0);
      if (point.x < 6 || point.x > 94 || point.y < 4 || point.y > maxY) return 'A seção precisa caber inteira no mapa.';
      if (currentMap === 'wilds' && nearWildsWater(point.x, point.y, currentMapSet)) return 'A seção não pode terminar no riacho.';
    }
  }
  const bridge = SIEGE_DEPLOYMENTS[type]?.deploy === 'bridge';
  const onWater = currentMap === 'wilds' && nearWildsWater(x, y, currentMapSet);
  if (bridge && !onWater) return 'Instale a ponte sobre o riacho nas Wilds.';
  if (!bridge && onWater) return 'Não é possível construir sobre a água do riacho.';
  if (currentMap === 'wilds' && !bridge && paintedProblem(x, y, currentMapSet, type)) return paintedProblem(x, y, currentMapSet, type);
  if (currentMap === 'wilds' && !WILDS_PAINTED[currentMapSet]) {
    const blockedDeposit = protectedWildsDeposits(currentMapSet).find(({ building, place }) => building !== type
      && Math.hypot(place.x - x, (place.y - y) * Y_TO_X_SCALE) <= 5.5);
    if (blockedDeposit) return `Depósito de ${blockedDeposit.name} reservado para ${blockedDeposit.building === 'quarry' ? 'a Pedreira' : 'o Campo de Mineração'}.`;
  }
  if (type === 'mine') {
    const deposits = extractionPlaces(type);
    if (!deposits.length) return 'Este mapa n\u00e3o tem um dep\u00f3sito de metal marcado.';
    const deposit = deposits.find(place => Math.hypot(place.x - x, (place.y - y) * Y_TO_X_SCALE) <= (isSingleMap() ? 8 : 5.5));
    if (!deposit) return 'Construa junto ao dep\u00f3sito de metais marcado no mapa.';
  }
  const crowded = state.buildings.some(building => building.site !== ignoreSite && (isSingleMap() || ((building.mapId || 'city') === currentMap && (building.mapSet || 1) === currentMapSet)) && (isModularFortification(type) && isModularFortification(building.type)
      ? fortificationsOverlap({ x, y, fortificationAxis }, building)
      : Math.hypot(building.x - x, (building.y - y) * Y_TO_X_SCALE) < siegePlacementSpacing(type, building)));
  if (crowded) return 'Encostado demais em outra construção.';
  if (forestTrunkAt(x, y, currentMap, currentMapSet, 4)) return 'Há um tronco na área da construção.';
  return null;
}

function migrateLegacyExtractionSites() {
  const used = new Set(state.buildings.filter(building => building.resourcePlaceId).map(building => `${building.mapSet || 1}:${building.resourcePlaceId}`));
  state.buildings.filter(building => building.type === 'mine' && (building.mapId || 'city') === 'city').forEach(building => {
    const deposits = extractionPlaces(building.type);
    const deposit = deposits.find(place => !used.has(`${building.mapSet || 1}:${place.id}`)) || deposits[0];
    building.mapId = 'wilds';
    if (deposit) {
      building.x = deposit.x;
      building.y = deposit.y;
      building.resourcePlaceId = deposit.id;
      if (building.type === 'mine') building.depositRank = deposit.rank || 'II';
      used.add(`${building.mapSet || 1}:${deposit.id}`);
    }
  });
}


function worldPoint(event) {
  const rect = $('#map-world').getBoundingClientRect();
  return { x: (event.clientX - rect.left) / rect.width * 100, y: (event.clientY - rect.top) / rect.height * WORLD_Y_UNITS };
}

function showPlacementPreview(event) {
  const preview = $('#placement-preview');
  const item = BUILDINGS.find(building => building.id === state.selectedBuild);
  const moving = state.movingSite != null ? state.buildings.find(building => building.site === state.movingSite) : null;
  if ((!item && !moving) || event.target.closest('.map-tools, .menu-btn')) { preview.hidden = true; return; }
  const { x, y } = snapPlacement(moving?.type || item?.id, ...Object.values(worldPoint(event)));
  const art = moving ? siteArt(moving) : item.id === 'farm' ? farmType(state.selectedFarmType).art : BUILDING_ART[item.id];
  preview.hidden = false;
  preview.style.setProperty('--x', `${x}%`);
  preview.style.setProperty('--y', `${y / WORLD_Y_UNITS * 100}%`);
  preview.style.zIndex = String(Math.round(y * 10) + 1);
  preview.dataset.art = art;
  preview.dataset.siege = SIEGE_DEPLOYMENTS[moving?.type || item?.id]?.deploy || '';
  const previewType = moving?.type || item?.id;
  preview.dataset.siegePhoto = SIEGE_PHOTO_CELLS[previewType] ? 'sheet' : '';
  preview.dataset.fortificationAxis = isModularFortification(moving?.type || item?.id) ? fortificationAxis : '';
  if (SIEGE_PHOTO_CELLS[previewType]) {
    const [column, row] = SIEGE_PHOTO_CELLS[previewType];
    preview.style.backgroundImage = "url('public/art/military-v01/siege-equipment-sheet-v01.png')";
    preview.style.backgroundSize = '400% 400%';
    preview.style.backgroundPosition = `${column * 100 / 3}% ${row * 100 / 3}%`;
  } else applyBuildingImage(preview, art, null, moving);
  preview.classList.toggle('invalid', !!placementProblem(x, y, moving ? moving.site : null));
}

function workerIsWorkingIndoors(actor) {
  if (actor.className !== 'Peasant' || actor.carrying || actor.buildSite != null) return false;
  const workplace = actor.workplace || state.buildings.find(building => building.site === actor.jobSite);
  if (!workplace || (!['mill', 'bakery', 'butcher', 'emberLab', 'blacksmith'].includes(workplace.type) && !militaryLevel(workplace))) return false;
  if ((actor.mapId || 'city') !== (workplace.mapId || 'city') || (actor.mapSet || 1) !== (workplace.mapSet || 1)) return false;
  const doorY = Math.min(isSingleMap() ? 335 : 198, workplace.y + 1.2);
  // Esconde o trabalhador durante todo o tempo em que ocupa a construção, sem piscar entre ciclos de trabalho.
  return Math.hypot(actor.x - workplace.x, actor.y - doorY) < 2.6;
}

const NEKOMATA_FRAME_MS = { base: 130.787, atk: 142.361, move: 55.556, 'move-left': 55.556, cast: 138.889, special: 84.491, hit: 52.083, death: 92.593 };
const NEKOMATA_BOX = { base: [4.7, 2.32857, 0.05714], atk: [4.95, 2.90714, 0.09286], move: [4.71429, 2.17143, 0.07143], 'move-left': [4.71429, 2.17143, 0.07143], cast: [4.91429, 2.7, 0.22857], special: [4.9, 3, 0.3], hit: [4.65714, 2.97143, 0.12857], death: [5.05714, 1.82857, 0.17143] };
const NEKOMATA_CLIP_SLOT = { base: 0, atk: 1, move: 2, 'move-left': 3, cast: 4, special: 5, hit: 6, death: 7 };
let nekomataDeaths = [];
function nekomataFrame(actor) {
  const clip = actor.nekoDeathClock != null ? 'death' : actor.nekoHitClock != null ? 'hit' : actor.attackAnim > 0 ? (actor.nekoAttackClip || 'atk') : actor.nekoMoving ? (actor.side === 'left' ? 'move-left' : 'move') : 'base';
  const clock = clip === 'death' ? actor.nekoDeathClock : clip === 'hit' ? actor.nekoHitClock : ['atk', 'cast', 'special'].includes(clip) ? actor.actionClock || 0 : clip === 'base' ? actor.nekoIdleClock || 0 : actor.walkClock || 0;
  let frame = Math.floor(clock * 1000 / NEKOMATA_FRAME_MS[clip]);
  if (clip === 'base') frame %= 36;
  else if (clip === 'move' || clip === 'move-left') frame %= 36;
  else frame = Math.min(35, frame);
  return { clip, frame: frame + 1 };
}
// Oclusão por construção: a caixa de cada casa (em coordenadas do mundo) e a linha do meio do sprite.
// Personagem dentro da casa na metade de CIMA fica atrás dela; da metade de BAIXO para a frente, na frente.
let occlusionBoxes = [];
let occlusionStamp = 0;
function refreshOcclusionBoxes() {
  occlusionStamp = performance.now();
  occlusionBoxes = [];
  const world = $('#map-world');
  const wr = world?.getBoundingClientRect();
  if (!wr || !wr.width || !wr.height) return;
  $$('#site-layer .site.built').forEach(site => {
    const art = site.querySelector('.building-art');
    if (!art) return;
    const r = art.getBoundingClientRect();
    if (r.width < 12 || r.height < 12) return;
    const left = (r.left - wr.left) / wr.width * 100, right = (r.right - wr.left) / wr.width * 100;
    const top = (r.top - wr.top) / wr.height * WORLD_Y_UNITS, bottom = (r.bottom - wr.top) / wr.height * WORLD_Y_UNITS;
    const inset = (right - left) * 0.12; // as bordas do sprite são quase transparentes
    // A linha de divisão é o meio da área do CHÃO da casa (a faixa de baixo do sprite), não o meio do desenho:
    // quem tem os pés acima dela está atrás da casa; quem está abaixo dela (na porta, na frente) fica na frente.
    // Um personagem "na altura da janela" estaria dentro da parede, então ali ele sempre fica atrás.
    occlusionBoxes.push({ left: left + inset, right: right - inset, top, mid: bottom - (bottom - top) * 0.14 });
  });
}
const isBehindBuilding = actor => occlusionBoxes.some(box => actor.x > box.left && actor.x < box.right && actor.y >= box.top && actor.y < box.mid);
function renderHeroes() {
  const layer = $('#hero-layer');
  const behindLayer = $('#hero-layer-behind') || layer;
  if (performance.now() - occlusionStamp > 700) refreshOcclusionBoxes();
  const active = new Set();
  // Build the lookup once per render, instead of scanning every DOM child for every actor.
  const tokensByActor = new Map();
  for (const parent of behindLayer === layer ? [layer] : [layer, behindLayer]) {
    for (const node of parent.children) {
      if (node.dataset.actor && !tokensByActor.has(node.dataset.actor)) tokensByActor.set(node.dataset.actor, node);
    }
  }
  const heroIds = new Set(state.heroes.map(hero => hero.id));
  [...state.heroes, ...state.workers, ...(state.bandits || []), ...(window.Monarch?.summons() || []), ...nekomataDeaths].filter(actor => (actor.alive || actor.nekoDeathClock != null) && !workerIsWorkingIndoors(actor) && (isSingleMap() || ((actor.mapId || 'city') === currentMap && (actor.mapSet || 1) === currentMapSet))).forEach(actor => {
    active.add(String(actor.id));
    let token = tokensByActor.get(String(actor.id));
    if (!token) {
      token = document.createElement('button');
      token.type = 'button';
      token.dataset.actor = String(actor.id);
      token.setAttribute('aria-label', `${actor.name}, ${actor.className}`);
      token.title = `Clique para abrir a ficha de ${actor.name}`;
      const art = actorArt(actor);
      token.innerHTML = art
        ? `<span class="character-sprite" style="background-image:url('public/art/${art}-walk-v01.${art.startsWith('bandit') || art.startsWith('skeleton-v02') || art.startsWith('zombie-v01') || ['corrosive-slime', 'giant-spider'].includes(actor.kind) || art.startsWith('mordavian-wolf-v01') || art.startsWith('mordavian-goblin-v01') || art.startsWith('mordavian-troll-v01') ? 'png' : 'webp'}')" aria-hidden="true"></span><span class="character-name">${actor.name}</span>`
        : actor.className === 'Monster' ? `<span class="monster-skull" aria-hidden="true">☠</span><span class="character-name">${actor.name}</span>`
        : `<span class="hero-face">${actor.className[0]}</span><span class="character-name">${actor.name}</span>`;
      token.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        if (!actor.alive) return;
        if (state.selectedBuild) return;
        // Clique esquerdo num inimigo abre o pop-up de recompensa pela cabeça dele (valor escolhido ali mesmo).
        if (isHostile(actor)) {
          openBountyPopup({ kind: 'monster', id: actor.id }, event);
          return;
        }
        openActorSheet(actor.id);
      });
      // Botão direito num inimigo: a ficha dele (o esquerdo é a recompensa).
      token.addEventListener('contextmenu', event => {
        if (!isHostile(actor)) return;
        event.preventDefault();
        event.stopPropagation();
        if (actor.alive) openActorSheet(actor.id);
      });
      token.insertAdjacentHTML('beforeend', '<span class="hp-bar" aria-hidden="true"><i></i></span>');
      layer.append(token);
      tokensByActor.set(String(actor.id), token);
    }
    const targetLayer = isBehindBuilding(actor) ? behindLayer : layer;
    if (token.parentElement !== targetLayer) targetLayer.append(token);
    const hurt = actor.hp != null && actor.hp < maxHpOf(actor);
    token.className = `character${heroIds.has(actor.id) ? ' hero' : ''}${actor.className === 'Peasant' ? ' worker' : ''}${actor.profession === 'fisher' ? ' fisher' : ''}${actor.className === 'Bandit' ? ' bandit' : ''}${actor.className === 'Monster' ? ' bandit monster' : ''}${actor.className === 'Wildlife' ? ' wildlife' : ''}${actor.kind === 'boar' ? ' wild-boar' : actor.kind === 'elk' ? ' elk' : actor.kind === 'wolf' ? ' wolf' : actor.kind === 'nekomata' ? ' nekomata' : actor.kind === 'goblin' ? ' goblin' : actor.kind === 'troll' ? ' troll' : actor.kind === 'zombie' ? ' zombie' : ''}${actor.summon ? ' summon' : ''}${actor.mfx?.convert ? ' converted' : ''}${hurt ? ' hurt' : ''}${state.selectedActor === actor.id ? ' selected' : ''}`;
    if (hurt) token.style.setProperty('--hp', `${Math.max(0, Math.round(hpOf(actor) / maxHpOf(actor) * 100))}%`);
    token.style.left = `${actor.x}%`;
    token.style.top = `${actor.y / WORLD_Y_UNITS * 100}%`;
    token.style.zIndex = String(Math.round(actor.y * 10));
      token.dataset.facing = actor.action === 'fight' ? 'side' : actor.facing || 'front';
    token.dataset.side = actor.side || 'right';
    token.classList.toggle('giant-spider', actor.kind === 'giant-spider');
    token.classList.toggle('spider-webbed', isSpiderWebbed(actor));
    token.dataset.haul = actor.className === 'Peasant' && actor.carrying ? (actor.handcart ? 'cart' : 'pack') : '';
    if (actorArt(actor)) {
      const art = actorArt(actor);
      const sheet = actorSheet(actor);
      const elkView = actor.kind === 'elk' && actor.facing === 'back' && ['idle', 'walk'].includes(sheet) ? 'back' : 'side';
      const wildlifeSpriteFile = actor.className === 'Wildlife'
        ? actor.kind === 'elk' && elkView === 'back' ? 'elk-walk-back-redone-v01.png' : WILDLIFE_SPRITE_SHEETS[actor.kind]?.[sheet]
        : null;

      // A caminhada de costas tem uma tira própria: a cesta permanece na mesma mão
      // e os quatro quadros mantêm a passada alternada sem espelhar metade do ciclo.
      const backWalk = false;
      const verticalTrollWalk = actor.kind === 'troll' && sheet === 'walk' && ['up', 'down'].includes(actor.walkDirection);
      const extension = actor.profession === 'fisher' && sheet === 'fishing' || actor.className === 'Wildlife' || (art === 'peasant' && ['build', 'work', 'fight'].includes(sheet)) || (art === 'female-peasant' && ['work', 'fight'].includes(sheet)) || art.startsWith('bandit') || art.startsWith('skeleton-v02') || art.startsWith('zombie-v01') || ['corrosive-slime', 'giant-spider'].includes(actor.kind) || art.startsWith('mordavian-wolf-v01') || art.startsWith('mordavian-goblin-v01') || art.startsWith('mordavian-troll-v01') ? 'png' : 'webp';
      const nekoFrame = actor.kind === 'nekomata' ? nekomataFrame(actor) : null;
      if (nekoFrame) {
        const [width, height, foot] = NEKOMATA_BOX[nekoFrame.clip];
        token.style.setProperty('--neko-width', `${width / 4.7 * 100}%`);
        token.style.setProperty('--neko-height', `${height / 2.32857 * 100}%`);
        token.style.setProperty('--neko-bottom', `${(0.05714 - foot) / 2.32857 * 100}%`);
      }
      const guildClip = sheet === 'idle' || sheet === 'action' ? sheet : 'walk';
      const moonwardenSprite = MOONWARDEN_SPRITE_FILES[art]?.[guildClip];
      const guildSprite = moonwardenSprite ? `${art}-${moonwardenSprite}.png`
        : guildHeroArt(actor) ? `${art}-${guildClip}-v${{ idle: '03', walk: '02', action: '01' }[guildClip]}.webp` : null;
      const carryingSprite = actor.className === 'Peasant' && actor.carrying && sheet === 'walk'
        ? `${art}-carry-${actor.handcart ? 'cart' : 'pack'}-v01.png` : null;
      const fishingSprite = actor.profession === 'fisher' && sheet === 'fishing' ? `${art}-fishing-v01.png` : null;
      const spriteFile = actor.profession === 'collector' ? (sheet === 'fight' ? 'tax-collector-fight-side-v01.png' : 'tax-collector-walk-v02.png') : guildSprite || (nekoFrame ? 'nekomata-media36-v01/nekomata-atlas-24x12-v02.png' : carryingSprite || fishingSprite || (art === 'lancer' && sheet === 'action' ? 'lancer-action-alpha-v02.png' : art === 'peasant' && sheet === 'walk' ? 'peasant-walk-v03.png' : verticalTrollWalk ? 'mordavian-troll-v01-walk-vertical-v01.png' : art === 'female-peasant' && sheet === 'work' ? 'female-peasant-work-v02.png' : art === 'peasant' && sheet === 'fight' ? 'peasant-fight-side-v01.png' : art === 'female-peasant' && sheet === 'fight' ? 'female-peasant-fight-side-v01.png' : art === 'skeleton-v02' && sheet === 'action' ? 'skeleton-v02-action-v02.png' : wildlifeSpriteFile || `${art}-${sheet}-v01.${extension}`));
      if (token.dataset.spriteFile !== spriteFile) {
        $('.character-sprite', token).style.backgroundImage = `url('public/art/${spriteFile}')`;
        token.dataset.spriteFile = spriteFile;
        token.dataset.sheet = sheet;
        token.dataset.art = art;
      }
      if (nekoFrame) {
        const sprite = $('.character-sprite', token);
        const cell = nekoFrame.frame - 1;
        const clip = NEKOMATA_CLIP_SLOT[nekoFrame.clip];
        const atlasColumn = (clip % 4) * 6 + cell % 6;
        const atlasRow = Math.floor(clip / 4) * 6 + Math.floor(cell / 6);
        sprite.style.backgroundSize = '2400% 1200%';
        sprite.style.backgroundPosition = `${atlasColumn / 23 * 100}% ${atlasRow / 11 * 100}%`;
      } else {
        $('.character-sprite', token).style.removeProperty('background-size');
        $('.character-sprite', token).style.removeProperty('background-position');
      }
      token.dataset.backWalk = backWalk ? 'true' : 'false';
      token.dataset.verticalWalk = verticalTrollWalk ? 'true' : 'false';
      if (actor.kind === 'elk') {
        token.dataset.elkView = sheet === 'action' ? 'side' : elkView;
        token.dataset.elkFrame = String(actor.frame || 0);
      }
      const elkBackView = actor.kind === 'elk' && elkView === 'back';
      const flipSprite = elkBackView ? false : guildSprite ? token.dataset.side === 'left' : actor.kind === 'nekomata' ? (token.dataset.side === 'left' && nekoFrame.clip !== 'move-left') : !verticalTrollWalk && actor.action !== 'fight' && token.dataset.side === 'left'; token.style.setProperty('--sprite-scale-x', flipSprite ? -1 : 1);
    }
    token.style.setProperty('--frame-x', `${(actor.frame || 0) * 100 / 3}%`);
    // Recompensa pela cabeça: a placa acompanha a caveira.
    const wanted = actor.className === 'Monster' ? (state.bounties || []).find(bounty => bounty.target === actor.id) : null;
    let tag = token.querySelector('.wanted-tag');
    if (wanted) {
      if (!tag) { tag = document.createElement('span'); tag.className = 'wanted-tag'; token.append(tag); }
      if (tag.textContent !== String(wanted.reward)) tag.textContent = String(wanted.reward);
    } else if (tag) tag.remove();
  });
  [...tokensByActor.values()].filter(node => !active.has(node.dataset.actor)).forEach(node => node.remove());
}

function heroCard(hero) {
  const nextInfo = guildHeroArt(hero) ? 'A forma acompanha o nível da guilda.' : hero.prestige ? `Caminho de prestígio: ${hero.prestige}` : hero.level >= 15 ? 'A guilda disponível mais próxima define a especialização.' : `${15 - hero.level} ${15 - hero.level === 1 ? 'nível' : 'níveis'} até o prestígio`;
  return `<article class="hero-card">
    ${actorPortraitHTML(hero, 'hero-portrait', true)}
    <div class="hero-details"><b>${hero.name}</b><small>${actorLabel(hero)}</small>${actorMainHandHTML(hero)}${hero.trait ? `<small class="hero-trait"><b>${hero.trait}.</b> ${TRAITS[hero.trait] || ''}</small>` : ''}<small>${nextInfo}</small><small>Alcoolismo · penalidade ${Math.floor(alcoholismOf(hero))}/100</small><small>Saciedade: ${formatMass(heroSatiety(hero))}/100 · ${heroHungerBand(hero)[1]}</small><small>Bolsa: ${format(purseOf(hero))} de ouro</small></div>
    <div class="hero-xp">NÍV. ${hero.level}<i style="--xp:${hero.level >= HEIR_MAX_LEVEL ? 100 : Math.round((hero.xp || 0) / xpToNext(hero.level) * 100)}%"></i><button type="button" class="card-sheet-btn" data-actor-sheet="${hero.id}" aria-label="Abrir ficha de ${hero.name}">FICHA</button></div>
  </article>`;
}

function workerCard(worker) {
  return `<article class="hero-card worker-card">
    ${actorPortraitHTML(worker, 'hero-portrait', true)}
    <div class="hero-details"><b>${worker.name}</b><small>${actorLabel(worker)}</small>${actorMainHandHTML(worker)}<small>${homeOf(worker) ? 'Mora no casebre.' : 'Mora no casarão, como as dívidas.'} ${workplaceOf(worker) ? `Trabalha ${workPlaceName(workplaceOf(worker))}.` : 'Sem fazenda pra trabalhar.'}</small><small class="worker-task">Agora: ${peasantActivity(worker)}.</small><label class="prof-select"><span>Ofício</span><select data-profession="${worker.id}"${worker.profession === 'collector' ? ' disabled' : ''}><option value="">Nenhum</option>${worker.profession === 'fisher' ? '<option value="fisher" selected disabled>Pescador · atribuído no mapa</option>' : ''}${worker.profession === 'collector' ? '<option value="collector" selected>Cobrador · ofício da mansão</option>' : ''}${Object.entries(PROFESSIONS).filter(([id]) => id !== 'fisher' && id !== 'collector').map(([id, prof]) => `<option value="${id}"${worker.profession === id ? ' selected' : ''}>${isFemalePeasant(worker) ? prof.fem : prof.name}</option>`).join('')}</select></label>${worker.profession === 'hunter' ? `<div><button type="button" class="hut-upgrade" data-hunt-mode="${worker.id}" data-mode="auto" aria-pressed="${worker.huntMode === 'auto'}">Auto</button>
    <button type="button" class="hut-upgrade" data-hunt-mode="${worker.id}" data-mode="manual" aria-pressed="${worker.huntMode !== 'auto'}">Manual</button>
    ${worker.huntMode === 'auto' ? '' : `<select data-hunt-prey="${worker.id}" aria-label="Alvo da caça"><option value="">Qualquer presa</option><option value="boar" ${worker.huntPrey === 'boar' ? 'selected' : ''}>Javali</option><option value="elk" ${worker.huntPrey === 'elk' ? 'selected' : ''}>Alce</option></select>`}</div>` : ''}<small>Bolsa: ${format(purseOf(worker))} de ouro</small></div>
    <div class="hero-xp">NÍV. ${worker.level || 1}<i style="--xp:${(worker.level || 1) >= HEIR_MAX_LEVEL ? 100 : Math.round((worker.xp || 0) / xpToNext(worker.level || 1) * 100)}%"></i><button type="button" class="card-sheet-btn" data-actor-sheet="${worker.id}" aria-label="Abrir ficha de ${worker.name}">FICHA</button><button type="button" data-worker-cart="${worker.id}" ${!worker.handcart && workshopHave('handcart') < 1 ? 'disabled' : ''}>${worker.handcart ? 'Guardar carrinho' : 'Atribuir carrinho'}</button></div>
  </article>`;
}

// O inspetor dos covis usa o mesmo painel de informações das construções.
const NEKOMATA_PREVIEW = 'public/art/nekomata-media36-v01/base-media36-v01/base-1.png';

function lairInfoHTML(lair) {
  const den = CREATURE_DENS.includes(lair.kind);
  const level = lair.level || 1;
  const bounty = (state.bounties || []).find(item => item.lairId === lair.id);
  const creature = lair.kind === 'wolf-den' ? 'Lobo mordaviano'
    : lair.kind === 'goblin-den' ? 'Goblin'
    : lair.kind === 'troll-den' ? 'Troll'
    : lair.kind === 'corrosive-slime-den' ? 'Slime corrosivo'
    : lair.kind === 'giant-spider-den' ? 'Aranha gigante'
    : lair.kind === 'nekomata-den' ? 'Nekomata'
    : lair.kind === 'cemetery' ? (level >= 2 ? 'Zumbi' : 'Caveira')
    : 'Criatura';
  const activity = den ? 'Solta uma criatura a cada 12 horas de jogo.'
    : lair.kind === 'cemetery' ? `${creature}s surgem às 22h, uma vez por noite.`
    : 'Local perigoso nos Wilds.';
  const stats = [
    ['Estado', bounty ? `Recompensa ativa · ${format(bounty.reward)} de ouro` : 'Ativo'],
    ['Ameaça', creature],
    ['Atividade', activity],
    ...(lair.kind === 'corrosive-slime-den' ? [
      ['Corrosão', `${Math.round(CORROSIVE_SLIME.equipmentLossChance * 100)}% de chance de perder uma peça equipada sorteada por herói em cada encontro.`],
    ] : []),
    ...(lair.kind === 'giant-spider-den' ? [['Emboscada', `Prende um herói com teia por ${GIANT_SPIDER.webDuration} minutos de jogo.`]] : []),
  ];
  const hp = den ? lairHp(lair) : 0;
  const maxHp = den ? lairMaxHp(lair) : 1;
  return `<section class="inspector" aria-label="${lair.name}">
    <button type="button" class="inspector-back" data-inspector-close aria-label="Fechar informações do covil" title="Fechar">×</button>
    <header class="inspector-id">
      <img class="inspector-thumb" src="public/art/${lair.art}" alt="">
      <div><h3>${lair.name}</h3><small>Nível ${level}${den ? ' · Covil de criaturas' : ' · Cemitério'}</small></div>
    </header>
    ${lair.kind === 'nekomata-den' ? `<figure class="nekomata-preview"><img src="${NEKOMATA_PREVIEW}" alt="Nekomata"><figcaption>Nekomata</figcaption></figure>` : ''}
    ${den ? `<div class="inspector-hp${hp < maxHp ? ' hurt' : ''}" title="Vida do covil"><span>Vida</span><i style="--hp:${Math.round(hp / maxHp * 100)}%"></i><b>${hp} / ${maxHp}</b></div>` : ''}
    <dl class="inspector-stats">${stats.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
    ${den && !bounty ? `<section class="inspector-section"><button type="button" class="hut-upgrade hunt-btn" data-bounty-lair="${lair.id}">Destruir · ${format(state.bountyAmount)} ouro</button></section>` : ''}
  </section>`;
}

// A ficha da construção abre num menu próprio em cima do mapa (mover, melhorar, demolir).
// A aba Construir fica sempre com a lista de construções.
function inspectorHTML() {
    const selectedLair = selectedLairId == null ? null : (state.lairs || []).find(lair => lair.id === selectedLairId && lair.active);
    if (selectedLair) return lairInfoHTML(selectedLair);
    if (selectedLairId != null) selectedLairId = null;
    if (selectedFishingSpotId != null) {
      const spot = FISHING_SPOTS.find(item => item.site === selectedFishingSpotId);
      if (spot && currentMap === spot.mapId && currentMapSet === spot.mapSet) return fishingSpotInfoHTML(spot);
      selectedFishingSpotId = null;
    }
    const selectedFarm = state.selectedSite === null ? null : state.buildings.find(building => building.site === state.selectedSite && building.type === 'farm' && isDone(building));
    const selectedBuilding = state.selectedSite === null ? null : state.buildings.find(building => building.site === state.selectedSite);
    const selectedArmory = state.selectedSite === null ? null : state.buildings.find(building => building.site === state.selectedSite && building.type === 'armory' && isDone(building));
    const selectedProducer = state.selectedSite === null ? null : state.buildings.find(building => building.site === state.selectedSite && PRODUCER_TYPES.includes(building.type) && isDone(building));
    const selectedHut = state.selectedSite === null ? null : state.buildings.find(building => building.site === state.selectedSite && building.type === 'hut' && isDone(building));
    const selectedLumber = state.selectedSite === null ? null : state.buildings.find(building => building.site === state.selectedSite && building.type === 'lumber' && isDone(building));
    const selectedPit = state.selectedSite === null ? null : state.buildings.find(building => building.site === state.selectedSite && isPit(building) && isDone(building));
    const selectedDepot = state.selectedSite === null ? null : state.buildings.find(building => building.site === state.selectedSite && building.type === 'depot' && isDone(building));
    const selectedGuild = state.selectedSite === null ? null : state.buildings.find(building => building.site === state.selectedSite && isDone(building) && BUILDINGS.find(item => item.id === building.type)?.heroClass);
    const currentFarmType = selectedFarm ? farmType(selectedFarm.produce).id : state.selectedFarmType;
    const inspectorActions = selectedBuilding ? `${selectedProducer ? crewListHTML(selectedProducer, PRODUCER_MAX_CREW, worker => { const skill = SKILL_OF_TYPE[selectedProducer.type]; return skill ? `Nível ${Math.floor(worker.skills?.[skill] || 0)}` : `Nv ${worker.level || 1}`; }) : ''}
      ${selectedFarm ? `<section class="inspector-section" aria-label="Tipo de fazenda"><h4>Produção</h4>
        <div class="farm-type-grid compact">${FARM_TYPES.filter(type => chapterAllows('farms', type.id)).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')).map(type => {
          const crewMultiplier = 1 + crewWork(selectedFarm);
          const rate = type.grain[producerLevel(selectedFarm)] * FARM_OUTPUT_MULTIPLIER * crewMultiplier;
          const secondaryRate = type.secondary ? rate * FARM_ANIMAL_RATE : 0;
          return `<button class="farm-type${currentFarmType === type.id ? ' selected' : ''}" data-farm-type="${type.id}" aria-pressed="${currentFarmType === type.id}" title="${rateNumber(rate)} de ${foodName(type.foodId || type.id)}/s${type.secondary ? ` · ${rateNumber(secondaryRate)} de ${foodName(type.secondary)}/s` : ''}"><img src="public/art/${type.icon || `${type.art}-v01.webp`}" alt=""><b>${type.name}</b></button>`;
        }).join('')}</div></section>` : ''}
      ${selectedProducer?.type === 'bakery' ? bakeryRecipeBoxHTML(selectedProducer) : ''}
      ${selectedProducer?.type === 'butcher' ? butcherRecipeBoxHTML(selectedProducer) : ''}
      ${selectedProducer?.type === 'blacksmith' ? blacksmithRecipeBoxHTML(selectedProducer) : ''}
      ${selectedProducer ? producerBoxHTML(selectedProducer) : ''}
      ${selectedBuilding && isDone(selectedBuilding) && selectedBuilding.type === 'taxOffice' ? taxOfficeHTML(selectedBuilding) : ''}
      ${selectedBuilding && isDone(selectedBuilding) && militaryLevel(selectedBuilding) ? militaryIndustryHTML(selectedBuilding) : ''}
      ${selectedBuilding && isDone(selectedBuilding) ? siegeControlsHTML(selectedBuilding) : ''}
      ${selectedHut && !selectedHut.big ? `<section class="inspector-section"><h4>Ampliação</h4><button type="button" class="hut-upgrade" data-hut-upgrade="${selectedHut.site}">Casebre Grande · +3 vagas · ${costHTML(HUT_UPGRADE.gold, HUT_UPGRADE.wood, HUT_UPGRADE.stone)}</button></section>` : ''}
      ${selectedGuild ? guildBoxHTML(selectedGuild) : ''}
      ${selectedDepot ? depotBoxHTML(selectedDepot) : ''}
      ${selectedLumber ? lumberBoxHTML(selectedLumber) : ''}
      ${selectedPit ? pitBoxHTML(selectedPit) : ''}
      ${selectedArmory ? armoryBoxHTML(selectedArmory) : ''}` : '';
  return selectedBuilding ? buildingInfoHTML(selectedBuilding, inspectorActions) : '';
}

function renderInspector() {
  const box = $('#site-inspector');
  if (!box) return;
  const keepScroll = box.scrollTop;
  const html = inspectorHTML();
  box.hidden = !html;
  box.innerHTML = html;
  if (html) bindPanel(box);
  box.scrollTop = keepScroll;
}

function bindPanel(host) {
  $$('[data-production-mode]', host).forEach(button => button.addEventListener('click', () => {
    const building = state.buildings.find(item => item.site === Number(button.dataset.productionMode));
    if (!building || !AUTO_PRODUCTION_TYPES.includes(building.type)) return;
    building.productionMode = button.dataset.mode;
    if (automaticProduction(building)) planAutomaticProduction();
    renderPanel(); renderSites(); updateHud();
  }));
  $$('[data-build-category]', host).forEach(section => section.addEventListener('toggle', () => {
    if (section.open) closedBuildCategories.delete(section.dataset.buildCategory);
    else closedBuildCategories.add(section.dataset.buildCategory);
  }));
  bindMilitaryInspector(host);
  $$('.build-card', host).forEach(button => button.addEventListener('click', () => chooseBuild(button.dataset.build)));
  $$('[data-farm-type]', host).forEach(button => button.addEventListener('click', () => chooseFarmType(button.dataset.farmType)));
  $$('[data-bakery-recipe]', host).forEach(button => button.addEventListener('click', () => chooseBakeryRecipe(button.dataset.bakeryRecipe)));
  $$('[data-bakery-recipe2]', host).forEach(button => button.addEventListener('click', () => chooseBakerySecondRecipe(button.dataset.bakeryRecipe2)));
  $$('[data-butcher-recipe]', host).forEach(button => button.addEventListener('click', () => chooseButcherRecipe(button.dataset.butcherRecipe)));
  $$('[data-butcher-recipe2]', host).forEach(button => button.addEventListener('click', () => chooseButcherSecondRecipe(button.dataset.butcherRecipe2)));
  $$('[data-blacksmith-recipe]', host).forEach(button => button.addEventListener('click', () => chooseBlacksmithRecipe(button.dataset.blacksmithRecipe)));
  $$('[data-weapon-recipe]', host).forEach(select => select.addEventListener('change', () => {
    const smith = state.buildings.find(item => item.site === Number(select.dataset.weaponRecipe));
    if (smith) { smith.weaponRecipe = select.value; renderPanel(); }
  }));

  $$('[data-place-weapon-order]', host).forEach(button => button.addEventListener('click', () => placeWeaponOrder(Number(button.dataset.placeWeaponOrder))));
  $$('[data-cancel-weapon-order]', host).forEach(button => button.addEventListener('click', () => cancelWeaponOrder(Number(button.dataset.cancelWeaponOrder))));
  $$('[data-weapon-repair]', host).forEach(button => button.addEventListener('click', () => orderWeaponRepair(Number(button.dataset.smith), button.dataset.weaponRepair, button.dataset.part)));
  $$('[data-guild-upgrade]', host).forEach(button => button.addEventListener('click', () => upgradeGuild(Number(button.dataset.guildUpgrade), button.dataset.branch || null)));
  $$('[data-ration]', host).forEach(button => button.addEventListener('click', () => { state.ration = Number(button.dataset.ration); say(`Ração ${RATIONS[state.ration].label.toLowerCase()}.`); renderPanel(); updateHud(); }));
  $('[data-hero-rations]', host)?.addEventListener('click', () => {
    state.heroEmergencyRations = !state.heroEmergencyRations;
    if (!state.heroEmergencyRations) state.heroes.filter(hero => hero.foodOrder?.site === 'municipal').forEach(clearHeroFoodOrder);
    renderPanel();
  });
  $$('[data-diet]', host).forEach(button => button.addEventListener('click', () => { state.diet[button.dataset.diet] = !state.diet[button.dataset.diet]; renderPanel(); }));
  $$('[data-market-trade]', host).forEach(button => button.addEventListener('click', () => trade(selectedMarket(), button.dataset.marketTrade, button.dataset.marketAction, Number(button.dataset.amount), button.dataset.instance || undefined)));
  $$('[data-basic-trade]', host).forEach(button => button.addEventListener('click', () => basicTrade(button.dataset.basicTrade, Number(button.dataset.amount), button.dataset.basicTradeAction || 'buy')));
  $$('[data-metal-trade]', host).forEach(button => button.addEventListener('click', () => metalTrade(button.dataset.metalTrade, button.dataset.metalAction, Number(button.dataset.amount))));
  $('[data-market-site]', host)?.addEventListener('change', event => { state.selectedSite = state.marketSite = Number(event.target.value); renderPanel(); });
  $$('[data-pit]', host).forEach(button => button.addEventListener('click', () => togglePitWorker(Number(button.dataset.pit), button.dataset.worker)));
  $$('[data-seam-pit]', host).forEach(select => select.addEventListener('change', () => {
    const pit = state.buildings.find(building => building.site === Number(select.dataset.seamPit) && building.type === 'mine');
    const seam = pitSeams(pit).find(item => item.id === select.value);
    if (!pit || !seam || (seam.access === 'deep' && (pit.level || 0) < 1)) return;
    pit.productionMode = 'manual'; pit.selectedSeamId = seam.id; pit.workStatus = seam.remainingGrams > 0 ? 'Veio selecionado' : 'Veio esgotado';
    renderPanel(); renderSites();
  }));
  $$('[data-quarry-face]', host).forEach(select => select.addEventListener('change', () => {
    const pit = state.buildings.find(building => building.site === Number(select.dataset.quarryFace) && building.type === 'quarry');
    const face = stoneDepositForPit(pit)?.faces.find(item => item.id === select.value);
    if (!pit || !face || face.benchLevel > (pit.level || 0)) return;
    pit.productionMode = 'manual'; pit.quarryFaceId = face.id; renderPanel(); renderSites();
  }));
  $$('[data-quarry-order]', host).forEach(select => select.addEventListener('change', () => {
    const pit = state.buildings.find(building => building.site === Number(select.dataset.quarryOrder) && building.type === 'quarry');
    const order = QUARRY_ORDERS.find(item => item.id === select.value);
    if (!pit || !order || order.level > (pit.level || 0)) return;
    if (pit.quarryWork && pit.quarryWork.order !== order.id) {
      if (!pit.quarryWork.separated && pit.quarryWork.blankId) {
        const deposit = stoneDepositForPit(pit), blank = deposit?.faces.flatMap(face => face.blanks).find(piece => piece.id === pit.quarryWork.blankId);
        if (blank?.reservedBy === `quarry:${pit.site}`) delete blank.reservedBy;
      }
      pit.quarryWork = null;
    }
    pit.productionMode = 'manual'; pit.quarryOrder = order.id; renderPanel(); renderSites();
  }));
  $$('[data-pit-upgrade]', host).forEach(button => button.addEventListener('click', () => upgradePit(Number(button.dataset.pitUpgrade))));
  $$('[data-forest-policy]', host).forEach(select => select.addEventListener('change', () => {
    const camp = state.buildings.find(item => item.type === 'lumber' && item.site === Number(select.dataset.forestPolicy));
    if (!camp) return;
    camp.forestPolicy = select.value;
    if (camp.forestPolicy) camp.grove = '';
    lumberCrew(camp).forEach(worker => {
      dispatchForestLoad(worker);
      worker.forestCamp = null;
      worker.route = [];
      worker.finalPoint = null;
      worker.wait = 0;
      worker.actionTime = 0;
    });
    renderPanel(); updateHud();
  }));
  $$('[data-lumber-grove]', host).forEach(select => select.addEventListener('change', () => {
    const camp = state.buildings.find(item => item.site === Number(select.dataset.lumberGrove));
    if (camp?.type === 'lumber') {
      camp.productionMode = 'manual';
      camp.grove = select.value;
      if (camp.grove) camp.forestPolicy = '';
      lumberCrew(camp).forEach(worker => { dispatchForestLoad(worker); worker.lumberTarget = null; });
      renderPanel();
    }
  }));
  $$('[data-lumber]', host).forEach(button => button.addEventListener('click', () => setLumberCrew(Number(button.dataset.lumber), Number(button.dataset.change))));
  $$('[data-fishing-mode]', host).forEach(button => button.addEventListener('click', () => {
    state.fishingModes ||= {};
    state.fishingModes[button.dataset.fishingMode] = button.dataset.mode;
    renderPanel();
  }));
  $$('[data-fishing-assign]', host).forEach(button => button.addEventListener('click', () => assignFisherToSpot(button.dataset.fishingAssign, button.dataset.fishingSpot)));
  $$('[data-fishing-remove]', host).forEach(button => button.addEventListener('click', () => removeFisherFromSpot(button.dataset.fishingRemove)));
  $$('[data-inspector-close]', host).forEach(button => button.addEventListener('click', () => { if (state.movingSite != null) cancelMove(); state.selectedSite = null; selectedLairId = null; selectedFishingSpotId = null; renderLairs(); renderSites(); renderFishingSpots(); renderPanel(); }));
  $$('[data-move-site]', host).forEach(button => button.addEventListener('click', () => (state.movingSite === Number(button.dataset.moveSite) ? cancelMove() : startMove(Number(button.dataset.moveSite)))));
  $$('[data-open-market]', host).forEach(button => button.addEventListener('click', () => { state.marketSite = state.selectedSite; state.tab = 'market'; $$('.tab').forEach(tab => { const active = tab.dataset.tab === state.tab; tab.classList.toggle('active', active); tab.setAttribute('aria-selected', String(active)); }); renderPanel(); }));
  $$('[data-bounty-amount]', host).forEach(button => button.addEventListener('click', () => { state.bountyAmount = Number(button.dataset.bountyAmount); renderPanel(); }));
  $$('[data-bounty-input]', host).forEach(input => input.addEventListener('change', () => { state.bountyAmount = Math.max(5, Math.round(Number(input.value) || 25)); renderPanel(); }));
  $$('[data-bounty-place]', host).forEach(button => button.addEventListener('click', () => (state.placingBounty ? cancelBountyPlacement() : startBountyPlacement())));
  $$('[data-bounty-preset]', host).forEach(button => button.addEventListener('click', () => createBounty(BOUNTY_PRESETS[button.dataset.bountyPreset])));
  $$('[data-bounty-hunt]', host).forEach(button => button.addEventListener('click', () => huntBounty(button.dataset.bountyHunt)));
  $$('[data-bounty-lair]', host).forEach(button => button.addEventListener('click', () => { lairBounty(button.dataset.bountyLair); renderPanel(); }));
  $('[data-add-collector]', host)?.addEventListener('click', addCollector);
  $$('[data-collector-step]', host).forEach(button => button.addEventListener('click', () => setCollectorTarget(collectorTarget() + Number(button.dataset.collectorStep))));
  $$('[data-collector-dismiss]', host).forEach(button => button.addEventListener('click', () => dismissCollector(button.dataset.collectorDismiss)));
  $('[data-theft-cap]', host)?.addEventListener('change', event => {
    const cap = event.target.valueAsNumber;
    if (!Number.isFinite(cap) || cap < 0) { renderPanel(); return; }
    taxState().theftGoldCap = money(cap);
    taxLog({ kind: 'teto de roubo alterado', amount: taxState().theftGoldCap });
  });
  $$('[data-tax-rate]', host).forEach(button => button.addEventListener('click', () => changeTaxRate(button.dataset.taxRate, Number(button.dataset.step))));
  $$('[data-bounty-gold]', host).forEach(button => button.addEventListener('click', () => { goldBounty(button.dataset.bountyGold); renderPanel(); }));
  $$('[data-bounty-cancel]', host).forEach(button => button.addEventListener('click', () => cancelBounty(button.dataset.bountyCancel)));
  $$('[data-deliver]', host).forEach(button => button.addEventListener('click', () => deliverDemand(button.dataset.deliver)));
  $$('[data-monarch-buy]', host).forEach(button => button.addEventListener('click', () => {
    const select = $(`[data-monarch-pick="${button.dataset.monarchBuy}"]`, host);
    if (select) buyMonarchItem(button.dataset.monarchBuy, select.value);
  }));
  $$('[data-armory-upgrade]', host).forEach(button => button.addEventListener('click', () => upgradeArmory(Number(button.dataset.armoryUpgrade))));
  $$('[data-tax-office-upgrade]', host).forEach(button => button.addEventListener('click', () => upgradeTaxOffice(Number(button.dataset.taxOfficeUpgrade))));
  $$('[data-producer-upgrade]', host).forEach(button => button.addEventListener('click', () => upgradeProducer(Number(button.dataset.producerUpgrade))));
  $$('[data-depot-upgrade]', host).forEach(button => button.addEventListener('click', () => upgradeDepot(Number(button.dataset.depotUpgrade))));
  $$('[data-hut-upgrade]', host).forEach(button => button.addEventListener('click', () => upgradeHut(Number(button.dataset.hutUpgrade))));
  $$('[data-hunt-mode]', host).forEach(button => button.addEventListener('click', () => {
    const hunter = findActor(button.dataset.huntMode);
    if (hunter?.profession === 'hunter') { hunter.huntMode = button.dataset.mode; renderPanel(); }
  }));
  $$('[data-hunt-prey]', host).forEach(select => select.addEventListener('change', () => {
    const hunter = findActor(select.dataset.huntPrey);
    if (hunter?.profession === 'hunter') hunter.huntPrey = select.value;
  }));
  $$('[data-profession]', host).forEach(select => select.addEventListener('change', () => setProfession(select.dataset.profession, select.value)));
  $$('[data-worker-cart]', host).forEach(button => button.addEventListener('click', () => {
    const worker = findActor(button.dataset.workerCart);
    if (!worker?.alive || worker.carrying) { say('Aguarde a entrega da carga para trocar o carrinho.'); return; }
    if (!worker.handcart && workshopHave('handcart') < 1) return;
    changeWorkshopStock('handcart', worker.handcart ? 1 : -1);
    worker.handcart = !worker.handcart;
    renderPanel();
  }));
  $$('[data-actor-locate]', host).forEach(portrait => {
    const locate = () => focusActorOnMap(portrait.dataset.actorLocate);
    portrait.addEventListener('click', locate);
    portrait.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      locate();
    });
  });
  $$('[data-actor-sheet]', host).forEach(button => button.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    openActorSheet(button.dataset.actorSheet);
  }));
  $$('[data-demolish]', host).forEach(button => button.addEventListener('click', () => demolishBuilding(Number(button.dataset.demolish))));
  $$('[data-cancel-construction]', host).forEach(button => button.addEventListener('click', () => cancelConstruction(Number(button.dataset.cancelConstruction))));
}

// A aba Construir mostra as construções agrupadas por tipo, uma seção embaixo da outra.
const BUILD_CATEGORIES = [
  { id: 'houses', name: 'Casas', types: ['hut', 'depot'] },
  { id: 'farms', name: 'Fazendas', types: ['farm'] },
  { id: 'extraction', name: 'Extração', types: ['lumber', 'quarry', 'mine'] },
  { id: 'production', name: 'Produção', types: ['mill', 'bakery', 'emberLab', 'butcher', 'blacksmith', 'woodworking', 'siegeWorks'] },
  { id: 'commerce', name: 'Comércio', types: ['market', 'tavern', 'hotel', 'armory', 'taxOffice'] },
  { id: 'siege', name: 'Equipamento de cerco', types: Object.keys(SIEGE_DEPLOYMENTS) },
  { id: 'guilds', name: 'Guildas', types: ['warrior', 'archer', 'lancer', 'blackMage', 'conjurer', 'healer', 'moonwarden', 'vanguard'] },
];
const buildCardHTML = item => {
  const cityQuarryExists = item.id === 'quarry' && currentMap === 'city' && state.buildings.some(building => building.type === 'quarry' && (building.mapId || 'city') === 'city');
  const officeExists = item.id === 'taxOffice' && state.buildings.some(building => building.type === 'taxOffice' && buildingMapId(building) === currentMap && (building.mapSet || 1) === currentMapSet);
  const industryExists = ['woodworking', 'siegeWorks'].includes(item.id) && state.buildings.some(building => building.type === item.id);
  const blocked = officeExists || industryExists || (item.id === 'mine' && currentMap !== 'wilds') || cityQuarryExists;
  const reason = industryExists ? item.id === 'woodworking' ? 'A Marcenaria única do domínio já foi construída; amplie-a para avançar de nível.' : 'A Oficina de cerco única do domínio já foi construída; amplie-a para avançar de nível.' : officeExists ? 'Este mapa já possui um Centro de Cobrança.' : cityQuarryExists ? 'A única pedreira de City já foi construída.' : blocked ? item.id === 'mine' ? 'Disponível apenas nas Wilds.' : 'Disponível apenas na City.' : item.id === 'quarry' && currentMap === 'city' ? 'Pedreira inicial de baixa reserva · City permite uma; Wilds não tem limite.' : item.detail;
  const art = item.id === 'farm' ? farmType(state.selectedFarmType).art : BUILDING_ART[item.id];
  const preview = item.finishedItem ? siegeThumbHTML(item.id) : item.id === 'quarry' || item.id === 'mine'
    ? `<span class="building-sprite-sheet" style="${buildingImageStyle(art)}" aria-hidden="true"></span>`
    : `<img src="${buildingImage(art)}" alt="">`;
  const missing = buildShortfall(item);
  return `<button class="build-card${state.selectedBuild === item.id ? ' selected' : ''}${missing.length ? ' short' : ''}" data-build="${item.id}" aria-label="${item.finishedItem ? `Instalar ${item.name}, requer uma unidade no depósito` : `Construir ${item.id === 'farm' ? `Fazenda de ${farmType(state.selectedFarmType).name}` : item.name}, custa ${item.cost} moedas, ${item.wood} madeira e ${buildingStoneCost(item)} pedra de construção`}" title="${reason}" ${blocked ? 'disabled aria-disabled="true"' : ''}>
        <span class="build-preview">${preview}${item.id === 'mill' ? '<span class="mill-sails"></span>' : ''}</span><span class="build-copy"><b>${item.name}${item.id === 'farm' ? ` · ${farmType(state.selectedFarmType).name}` : ''}</b><small>${reason}</small><em class="build-missing">${missing.length ? `Falta ${missing.join(', ')}` : ''}</em></span><span class="build-cost">${item.finishedItem ? `${format(workshopHave(item.id))} no depósito` : costHTML(item.cost, item.wood, buildingStoneCost(item))}</span></button>`;
};
const buildCategoryOf = id => BUILD_CATEGORIES.find(category => category.types.includes(id))?.id || (BUILDINGS.find(item => item.id === id)?.heroClass ? 'guilds' : 'houses');

// O que falta para pagar uma construção. A mesma conta decide se a obra pode começar (chooseBuild)
// e o aviso "Falta ..." da carta.
function buildShortfall(item) {
  if (item.finishedItem) return workshopHave(item.id) >= 1 ? [] : [`1 unidade de ${item.name} no depósito`];
  return constructionCostShortfall({ gold: item.cost, wood: item.wood, stone: buildingStoneCost(item) });
}
// O saldo muda sem redesenhar o painel: as cartas visíveis atualizam só o aviso do que falta.
function refreshBuildAffordability() {
  if (state.tab !== 'build') return;
  $$('#panel-view .build-card[data-build]').forEach(card => {
    const item = BUILDINGS.find(building => building.id === card.dataset.build);
    const note = card.querySelector('.build-missing');
    if (!item || !note) return;
    const missing = buildShortfall(item);
    card.classList.toggle('short', missing.length > 0);
    const text = missing.length ? `Falta ${missing.join(', ')}` : '';
    if (note.textContent !== text) note.textContent = text;
    const count = item.finishedItem && card.querySelector('.build-cost');
    if (count) count.textContent = `${format(workshopHave(item.id))} no depósito`;
  });
}

let panelTabShown = null;
const panelScroll = {};
const closedBuildCategories = new Set();
function openRosterPanel(tabName) {
  state.tab = tabName;
  $$('.tab').forEach(tab => {
    const active = tab.dataset.tab === tabName;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  renderPanel();
  $('#panel-view').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
// keepInspector: a atualização automática do painel lateral (abas Alimentos e Mercado, a cada segundo) não refaz o
// painel da construção aberta; refazer ali a cada segundo engolia cliques (escalar camponês na cabana falhava).
function renderPanel({ keepInspector = false } = {}) {
  const host = $('#panel-view');
  // A lista nunca volta pro começo sozinha: cada aba lembra onde estava.
  if (panelTabShown) panelScroll[panelTabShown] = host.scrollTop;
  const keepScroll = panelScroll[state.tab] || 0;
  if (state.tab === 'build') {
    const selectedFarm = null;
    const farmChoice = state.selectedBuild === 'farm';
    const currentFarmType = state.selectedFarmType;
    const farmSelector = farmChoice ? `<section class="farm-selector" aria-label="Tipo de fazenda"><div class="farm-selector-heading"><b>${selectedFarm ? 'Produção desta fazenda' : 'Escolha a produção da fazenda'}</b><small>${selectedFarm ? 'Toque para trocar a produção' : 'Depois toque no mapa'}</small></div>
        <div class="farm-type-grid">${FARM_TYPES.filter(type => chapterAllows('farms', type.id)).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')).map(type => {
          const level = selectedFarm ? producerLevel(selectedFarm) : 0;
          const multiplier = FARM_OUTPUT_MULTIPLIER * (selectedFarm ? 1 + crewWork(selectedFarm) : 1);
          const rate = type.grain[level] * multiplier;
          const secondaryRate = type.secondary ? rate * FARM_ANIMAL_RATE : 0;
          return `<button class="farm-type${currentFarmType === type.id ? ' selected' : ''}" data-farm-type="${type.id}" aria-pressed="${currentFarmType === type.id}"><img src="public/art/${type.icon || `${type.art}-v01.webp`}" alt=""><span><b>${type.name}</b><small>+${rateNumber(rate)} ${foodName(type.foodId || type.id)}/s</small>${type.secondary ? `<small>+${rateNumber(secondaryRate)} ${foodName(type.secondary)}/s</small>` : ''}</span></button>`;
        }).join('')}</div></section>` : '';
    host.innerHTML = `<div class="panel-title"><h3>Erga o domínio</h3><span>Escolha uma carta e toque no mapa</span></div>
      ${fortificationAxisHTML(state.selectedBuild)}
      ${[...BUILD_CATEGORIES].sort((a, b) => (a.id === 'siege') - (b.id === 'siege') || a.name.localeCompare(b.name, 'pt-BR')).map(category => `<details class="build-section" data-build-category="${category.id}" ${closedBuildCategories.has(category.id) ? '' : 'open'}><summary class="build-section-title">${category.name}</summary><div class="build-grid">${BUILDINGS.filter(item => buildCategoryOf(item.id) === category.id).sort((a, b) => (a.id === 'siegeWorks') - (b.id === 'siegeWorks') || a.name.localeCompare(b.name, 'pt-BR')).map(buildCardHTML).join('')}</div>${category.id === 'farms' ? farmSelector : ''}</details>`).join('')}
      <p class="build-note">Construções comuns usam ouro, madeira e Pedra de Construção. A pedreira inicial não exige pedra.</p>`;
  } else if (state.tab === 'heroes') {
    host.innerHTML = `<div class="panel-title"><h3>Companhia autônoma</h3><span>${state.heroes.filter(h => h.alive).length}/${heroCapacity()} hóspedes</span></div>
      ${bountyPanelHTML()}
      <div class="hero-list">${state.heroes.filter(h => h.alive).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')).map(heroCard).join('') || '<div class="empty-state">Nenhum herói. Ninguém foi corajoso, ou burro, o bastante.<br>Construa uma taverna ou guilda.</div>'}</div>
      <p class="build-note">Você não manda nos heróis. Eles fazem o que querem.</p>`;
  } else if (state.tab === 'workers') {
    host.innerHTML = `<div class="panel-title"><h3>Ofícios dos camponeses</h3><span>${state.workers.filter(worker => worker.alive).length} no domínio</span></div>
      <p class="build-note">Para pescar, abra Wilds, clique em um marcador <b>Pesca</b> no riacho e atribua um camponês naquele ponto.</p>
      <div class="hero-list">${state.workers.filter(worker => worker.alive).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')).map(workerCard).join('') || '<div class="empty-state">Nenhum camponês. Construa um casebre para receber trabalhadores.</div>'}</div>`;
  } else if (state.tab === 'food') {
    host.innerHTML = foodPanelHTML();
  } else if (state.tab === 'economy') {
    host.innerHTML = economyPanelHTML();
  } else if (state.tab === 'market') {
    host.innerHTML = marketPanelHTML();
  }
  host.scrollTop = keepScroll;
  panelTabShown = state.tab;
  document.body.classList.toggle('heroes-roster-open', state.tab === 'heroes');
  bindPanel(host);
  if (!keepInspector) renderInspector();
}

// Inspetor da construção selecionada, no padrão dos jogos de construir cidade: quem é, vida, o que faz,
// as ações dela e, por último, pequeno no rodapé, mudar de lugar.
function buildingInfoHTML(building, actions = '') {
  const def = BUILDINGS.find(item => item.id === building.type);
  const alive = state.workers.filter(worker => worker.alive);
  const workersHere = alive.filter(worker => worker.buildSite == null && workplaceOf(worker)?.site === building.site);
  const names = list => list.length ? list.map(actor => actor.name).join(', ') : 'ninguém';
  const lines = [];
  const repairer = needsBuilder(building) && building.builderId != null ? findActor(building.builderId) : null;
  if (building.damage > 0) lines.push(['Conserto', `${building.noWood ? 'Parado: falta madeira' : repairer ? `${repairer.name} está consertando` : 'Esperando um camponês livre'} · ${Math.ceil(building.damage / REPAIR_HP_PER_WOOD)} madeira`]);
  if (building.type === 'farm') {
    const type = farmType(building.produce);
    const effectiveRate = farmOutput(building) * (1 + crewWork(building));
    const effectiveSecondaryRate = farmSecondaryRate(building) * (1 + crewWork(building));
    lines.push(['Produz', `${rateNumber(effectiveRate)} de ${foodName(farmFoodId(building))}/s${type.secondary ? ` · ${rateNumber(effectiveSecondaryRate)} de ${foodName(type.secondary)}/s` : ''}${building.produce === 'wheat' ? ' (vai pro moinho)' : ''}`]);
    lines.push(['Nível', `${producerLevel(building) + 1} de ${PRODUCER_LEVELS.length}`]);
    lines.push(['Esperando carregador', `${format(building.stock || 0)} de ${FARM_STOCK_CAP}`]);
    if (type.secondary) lines.push(['Chifres aguardando', farmHornLabel(building)]);
    if (type.secondary) lines.push(['Carne aguardando', `${format(building.secondaryStock || 0)} de ${FARM_STOCK_CAP}`]);
    if (crewWork(building)) lines.push(['Ferramentas e profissão', `+${Math.round(crewWork(building) * 100)}% de produção`]);
    lines.push(['Trabalhando', `${workersHere.length}: ${names(workersHere)}`]);
  } else if (building.type === 'mill') {
    lines.push(['Mói', `${rateNumber(millRate(building))} de trigo em farinha por segundo`]);
    lines.push(['Nível', `${producerLevel(building) + 1} de ${PRODUCER_LEVELS.length}`]);
    lines.push(['No moinho', `${format(building.input || 0)} de trigo · ${format(building.stock || 0)} de farinha esperando`]);
    lines.push(['No depósito', `${format(state.food.wheat || 0)} de trigo · ${format(state.food.flour || 0)} de farinha`]);
    lines.push(['Trabalhando', `${workersHere.length}: ${names(workersHere)}`]);
  } else if (building.type === 'bakery') {
    const recipe = bakeryActiveRecipe(building);
    const pantry = building.pantry || {};
    lines.push(['Assa', `${rateNumber(bakeRate(building) * (1 + crewWork(building)) * recipeOutput(recipe))} de ${recipe.name.toLowerCase()} por segundo`]);
    lines.push(['Receita', `${recipeInputsText(recipe)} → ${recipeOutput(recipe)} por lote de ${recipe.name.toLowerCase()}`]);
    lines.push(['Nível', `${producerLevel(building) + 1} de ${PRODUCER_LEVELS.length}`]);
    lines.push(['No forno', `${recipeStockText(recipe, pantry)} · ${format(building.stock || 0)} de ${foodName(building.stockFood || recipe.id)} esperando`]);
    lines.push(['No depósito', recipeStockText(recipe, state.food)]);
    if (crewWork(building)) lines.push(['Ferramentas e profissão', `+${Math.round(crewWork(building) * 100)}% de produção`]);
    lines.push(['Trabalhando', `${workersHere.length}: ${names(workersHere)}`]);
  } else if (building.type === 'butcher') {
    const recipe = butcherActiveRecipe(building), pantry = building.pantry || {};
    lines.push(['Processa', `${rateNumber(butcherRate(building) * (1 + crewWork(building)) * recipeOutput(recipe))} de ${recipe.name} por segundo`]);
    lines.push(['Receita', `${recipeInputsText(recipe)} → ${recipeOutput(recipe)} por lote · alimenta ${foodFeeds(recipe.id)}×`]);
    lines.push(['Nível', `${producerLevel(building) + 1} de ${BUTCHER_MAX_LEVEL}`]);
    lines.push(['Matéria-prima', recipeStockText(recipe, pantry)]);
    lines.push(['Produto pronto', `${format(building.stock || 0)} de ${foodName(building.stockFood || recipe.id)}`]);
    if (crewWork(building)) lines.push(['Culinária', `+${Math.round(crewWork(building) * 100)}% de produção`]);
    lines.push(['Trabalhando', `${workersHere.length}: ${names(workersHere)}`]);
  } else if (building.type === 'emberLab') {
    lines.push(['Refina', `${rateNumber(labRate(building))} Dead Remains por segundo`]);
    lines.push(['Nível', `${producerLevel(building) + 1} de ${PRODUCER_LEVELS.length}`]);
    lines.push(['Rende', REMAINS_GRADES.map(grade => `${grade.id} → ${grade.ember} de Ember`).join(' · ')]);
    lines.push(['No laboratório', building.input?.length ? `${building.input.join(', ')} · ${Math.floor((building.progress || 0) * 100)}% do primeiro` : 'nada']);
    lines.push(['No depósito', REMAINS_GRADES.map(grade => `${grade.id} ${state.remains?.[grade.id] || 0}`).join(' · ')]);
    lines.push(['Ember', format(state.ember || 0)]);
    lines.push(['Trabalhando', `${workersHere.length}: ${names(workersHere)}`]);
  } else if (building.type === 'blacksmith') {
    const recipe = blacksmithRecipe(building);
    lines.push(['Produz', `${rateNumber(blacksmithRate(building))} ${recipe.name} por segundo`]);
    lines.push(['Receita', `${Object.entries(recipe.needs).map(([id, qty]) => `${qty} ${METAL_NAMES[id]}`).join(' + ')} → ${Object.entries(recipe.makes).map(([id, qty]) => `${qty} ${METAL_NAMES[id]}`).join(' + ')}`]);
    if (building.weaponStatus) lines.push(['Forja e reparos', building.weaponStatus]);
    lines.push(['Metais guardados', METAL_STOCK.map(id => `${formatMetalAmount(id, state.metals[id] || 0)} ${METAL_NAMES[id]}`).join(' · ')]);
    if (crewWork(building)) lines.push(['Ofício', `+${Math.round(crewWork(building) * 100)}% de produção`]);
    lines.push(['Trabalhando', `${workersHere.length}: ${names(workersHere)}`]);
  } else if (building.type === 'hut') {
    const residents = alive.filter(worker => worker.homeSite === building.site);
    lines.push(['Moradores', `${residents.length} de ${building.big ? 5 : 2}: ${names(residents)}`]);
  } else if (building.type === 'depot') {
    lines.push(['Guarda', `${depotCap(building)} unidades`]);
    lines.push(['Ocupação total', `${Math.floor(storedUnits())} de ${storageCap()}`]);
  } else if (building.type === 'lumber') {
    const crew = workingCrew(building);
    const grove = state.groves.find(item => item.id === building.grove);
    lines.push(['Produz', `${fineRate(lumberRateOf(building) * manorBonusMultiplier('administration'))} de madeira por segundo`]);
    if (grove) lines.push(['Bosque', `${workshopName(grove.id)} · ${grove.logs} toras visuais restantes`]);
    // A lista mostra todo mundo escalado na cabana, estando ou não no posto naquele instante.
    const assigned = lumberCrew(building);
    lines.push(['Lenhadores', `${assigned.length} de 3: ${names(assigned)}`]);
  } else if (isPit(building)) {
    const crew = lumberCrew(building);
    lines.push(['Produz', building.type === 'mine' ? `${fineRate(pitRate(building, assignedCrew(building)))} kg/s de rocha bruta` : `${fineRate(pitRate(building, assignedCrew(building)))} kg/s de ${building.quarryOrder === 'marble' ? 'Mármore' : 'Pedra de Construção'}`]);
    if (building.type === 'mine') {
      const rank = metalRankData(building);
      lines.push(['Depósito', `Ranking ${rank.id} · ${rank.name}`]);
      lines.push(['Veios disponíveis', pitSeams(building).map(seam => `${oreName(seam.mineral)} · ${seam.access === 'deep' ? 'profundo' : 'raso'} · ${seam.gradePpm} ppm`).join(' · ')]);
    }
    if (crewWork(building)) lines.push(['Ferramentas', `+${Math.round(crewWork(building) * 100)}% de produção`]);
    lines.push(['No estoque', building.type === 'mine' ? METAL_STOCK.map(id => `${formatMetalAmount(id, state.metals[id] || 0)} ${METAL_NAMES[id]}`).join(' · ') : `${formatMass(state.stone || 0)} kg Pedra de Construção · ${formatMass(state.marble || 0)} kg Mármore`]);
  } else if (building.type === 'market') {
    lines.push(['Nível', producerLevel(building) + 1]);
    lines.push(['Estoque', `${marketUsed(building)}/${marketCapacity(building)} vagas`]);
  } else if (building.type === 'tavern') {
    const drinkers = [...state.heroes, ...state.workers].filter(actor => actor.alive && isDrinking(actor));
    const guest = state.heroes.filter(hero => hero.alive && hero.homeSite === building.site);
    lines.push(['Faz', 'Uma cama para um herói, bebida e imposto']);
    lines.push(['Hóspede', `${guest.length} de 1: ${names(guest)}`]);
    lines.push(['Bebendo agora', `${drinkers.length}: ${names(drinkers)}`]);
    lines.push(['Imposto de entretenimento', `${Math.round(taxRate('entertainment') * 100)}% sobre o consumo`]);
  } else if (building.type === 'hotel') {
    const guests = state.heroes.filter(hero => hero.alive && hero.homeSite === building.site);
    lines.push(['Faz', '+4 camas para heróis']);
    lines.push(['Hóspedes', `${guests.length} de 4: ${names(guests)}`]);
    lines.push(['Heróis no domínio', `${state.heroes.filter(hero => hero.alive).length} de ${heroCapacity()}`]);
  } else if (building.type === 'armory') {
    const geared = [...state.heroes, ...state.workers].filter(actor => actor.alive && Object.keys(gearOf(actor)).length).length;
    lines.push(['Vende', `Equipamento até o tier ${ARMORY_LEVELS[Math.min(building.level || 0, ARMORY_LEVELS.length - 1)].tierCap}`]);
    lines.push(['Equipados', `${geared} personagens`]);
  } else if (def.heroClass) {
    const recruits = state.heroes.filter(hero => hero.alive && hero.guildSite === building.site);
    lines.push(['Recruta', GUILD_FORMS[def.id] ? guildForm(building) : building.branch || def.heroClass]);
    lines.push(['Heróis daqui', `${recruits.length}: ${names(recruits)}`]);
  }
  const moving = state.movingSite === building.site;
  const hp = buildingHp(building), maxHp = buildingMaxHp(building);
  const level = militaryLevel(building) ? `Nível ${producerLevel(building) + 1} de 3` : PRODUCER_TYPES.includes(building.type) ? `Nível ${producerLevel(building) + 1} de ${building.type === 'butcher' ? BUTCHER_MAX_LEVEL : building.type === 'blacksmith' ? BLACKSMITH_RATE.length : PRODUCER_LEVELS.length}`
    : building.type === 'armory' ? `Nível ${(building.level || 0) + 1} de ${ARMORY_LEVELS.length}`
    : building.type === 'depot' ? `Nível ${(building.level || 0) + 1} de ${STORAGE_LEVELS.length}`
    : def?.heroClass ? `Nível ${guildTier(building) + 1} de ${GUILD_FORMS[def.id]?.length || 3}` : building.type === 'hut' ? (building.big ? 'Grande' : 'Pequeno') : '';
  // Obra nova ainda não funciona: mostra o que ela vai fazer. Reforma mostra os dados de antes, parados até acabar.
  const obra = building.underConstruction ? constructionStatus(building) : null;
  const reform = obra && (building.pendingUpgrade || building.armoryUpgradeTo);
  const workName = building.armoryUpgradeTo ? `Reforma do Arsenal · nível ${building.armoryUpgradeTo}` : building.upgradeLabel || 'Construção';
  const state_ = building.ruined ? (obra ? 'Desabou, em reconstrução' : 'Em ruínas, parada') : obra ? (reform ? 'Em reforma, parada até acabar' : 'Em obra') : building.damage > 0 ? 'Danificada, funcionando' : 'Pronta, funcionando';
  const obraLines = obra ? [['Obra', workName], ['Pedreiro', `<span data-obra-builder>${obra.builder}</span>`], ['Falta', `<span data-obra-eta>${obra.eta}</span>`]] : [];
  const body = obra && !reform ? [['Quando pronta', def?.detail || '']] : lines.filter(([label]) => label !== 'Nível');
  const stats = [['Estado', state_], ...obraLines, ...body];
  if (SIEGE_DEPLOYMENTS[building.type]) stats.push(['Reparo', `1 madeira por ${REPAIR_HP_PER_WOOD} pontos de vida`]);
  return `<section class="inspector" aria-label="${siteLabel(building)}">
    <button type="button" class="inspector-back" data-inspector-close aria-label="Fechar" title="Fechar">×</button>
    <header class="inspector-id">
      ${SIEGE_DEPLOYMENTS[building.type] ? siegeThumbHTML(building.type, 'inspector-thumb') : building.type === 'quarry' || building.type === 'mine' ? `<span class="inspector-thumb building-sprite-sheet" style="${buildingImageStyle(siteArt(building))}" aria-hidden="true"></span>` : `<img class="inspector-thumb" src="${buildingImage(siteArt(building), null, building)}" alt="">`}
      <div><h3>${siteLabel(building)}</h3><small>${[def?.name === siteLabel(building) ? '' : def?.name, level].filter(Boolean).join(' · ')}</small></div>
    </header>
    ${obra ? `<div class="inspector-hp obra" data-obra-bar title="Progresso da obra" style="--hp:${obra.pct}%"><span>Obra</span><i></i><b>${obra.pct}%</b></div>` : ''}
    ${obra && !reform ? '' : `<div class="inspector-hp${building.ruined ? ' ruined' : building.damage > 0 ? ' hurt' : ''}" title="Vida da construção"><span>Vida</span><i style="--hp:${Math.round(hp / maxHp * 100)}%"></i><b>${hp} / ${maxHp}</b></div>`}
    <dl class="inspector-stats">${stats.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
    ${CREW_TYPES.includes(building.type) && !building.ruined ? actions : ''}
    ${AUTO_PRODUCTION_TYPES.includes(building.type) && isDone(building) ? productionModeHTML(building) : ''}
    ${building.ruined || CREW_TYPES.includes(building.type) ? '' : actions}
    ${(building.type === 'market' && (isDone(building) || building.ruined)) ? '<section class="inspector-section"><button type="button" class="hut-upgrade" data-open-market>Abrir o Mercado</button></section>' : ''}
    ${building.type === 'market' && isDone(building) ? producerBoxHTML(building) : ''}
    ${buildingTaxHTML(building)}
    ${obra ? `<footer class="inspector-foot construction-actions"><button type="button" class="cancel-construction" data-cancel-construction="${building.site}">Cancelar obra</button><small>Ouro e madeira já gastos não são devolvidos.</small></footer>` : `<footer class="inspector-foot">${moving ? `<span>Toque no novo lugar no mapa. Esc cancela.</span>${fortificationAxisHTML(building.type)}` : ''}<button type="button" class="move-site-btn" data-move-site="${building.site}">${moving ? 'Cancelar mudança' : 'Mudar de lugar'}</button>${moving ? '' : `<button type="button" class="demolish-btn${state.demolishArmed === building.site ? ' armed' : ''}" data-demolish="${building.site}">${state.demolishArmed === building.site ? 'Confirmar demolição' : 'Demolir'}</button>`}</footer>`}
  </section>`;
}

// Cancelar uma obra em andamento remove a construção nova ou volta uma melhoria ao nível anterior.
function cancelConstruction(site) {
  const building = state.buildings.find(item => item.site === site && item.underConstruction);
  if (!building) return;
  const name = buildingName(building);
  const upgrade = !!(building.pendingUpgrade || building.armoryUpgradeTo);
  taxLog({ kind: 'obra cancelada', site, upgrade });
  const worker = building.builderId != null ? findActor(building.builderId) : null;
  if (worker) { worker.buildSite = null; worker.route = []; worker.finalPoint = null; worker.wait = 0; worker.headingToWork = false; }
  building.builderId = null;
  if (upgrade) {
    delete building.pendingUpgrade;
    delete building.upgradeLabel;
    delete building.armoryUpgradeTo;
    building.underConstruction = false;
    building.progress = BUILD_TIME;
    if (state.selectedSite === site) state.selectedSite = site;
  } else {
    state.buildings = state.buildings.filter(item => item !== building);
    if (state.selectedSite === site) state.selectedSite = null;
  }
  state.demolishArmed = null;
  assignBuilders();
  renderSites(); renderPanel(); renderHeroes(); updateHud();
  say(upgrade ? `Obra de melhoria de ${name} cancelada. A construção manteve o nível anterior; os custos gastos não foram devolvidos.` : `Obra de ${name} cancelada e removida. Os custos gastos não foram devolvidos.`);
}

// Demolir: primeiro clique arma, segundo confirma. Não devolve ouro nem madeira.
// Quem morava, trabalhava ou se hospedava ali fica sem o lugar e volta para o casarão.
function demolishBuilding(site) {
  const building = state.buildings.find(item => item.site === site);
  if (!building) return;
  if (building.type === 'hut') {
    const capacityAfterDemolition = workerCapacity() - (building.big ? 5 : 2);
    if (state.workers.filter(worker => worker.alive).length > capacityAfterDemolition) {
      say('Não é possível demolir essa moradia: a vila ficaria com mais camponeses do que vagas. Libere as vagas primeiro.');
      return;
    }
  }
  if (building.type === 'blacksmith' && (building.weaponOrder || building.weaponJob || building.repairJob)) { say('Finalize a entrega ou cancele a ordem antes de demolir o Blacksmith.'); return; }
  if (building.militaryJob) { say('Conclua ou cancele a ordem antes de demolir a oficina.'); return; }
  if (building.type === 'market' && marketUsed(building)) { say('Retire todo o estoque antes de demolir o Mercado.'); return; }
  if (building.type === 'tavern') flushTavernSales();
  if (building.taxVault > 0 || building.taxDebt > 0) { say('Quite os impostos antes da demolição.'); return; }
  if (state.demolishArmed !== site) {
    state.demolishArmed = site;
    renderPanel();
    say(`${siteLabel(building)}: clique de novo em Confirmar demolição. Não tem volta nem reembolso.`);
    return;
  }
  state.demolishArmed = null;
  if (building.cash > 0) {
    state.gold = money(state.gold + building.cash);
    taxLog({ kind: 'encerramento de caixa', site, amount: building.cash });
  }
  if (building.type === 'taxOffice') officeCollectors(site).forEach(worker => dismissCollector(worker.id, { keepTarget: true }));
  state.buildings = state.buildings.filter(item => item !== building);
  [...state.heroes, ...state.workers].forEach(actor => {
    let touched = false;
    if (actor.homeSite === site) { actor.homeSite = null; touched = true; }
    if (actor.guildSite === site) { actor.guildSite = null; touched = true; }
    if (actor.jobSite === site) { actor.jobSite = null; touched = true; }
    if (actor.buildSite === site) { actor.buildSite = null; touched = true; }
    if (actor.recruitedFromSite === site) actor.recruitedFromSite = null;
    if (actor.workplace === building || actor.workplace?.site === site) { actor.workplace = null; touched = true; }
    if (actor.tavernSpot?.site === site) { actor.tavernSpot = null; touched = true; }
    if (touched) { actor.route = []; actor.finalPoint = null; actor.wait = 0; actor.workTrip = false; }
  });
  (state.bandits || []).forEach(monster => { if (monster.targetSite === site) monster.targetSite = null; });
  if (state.selectedSite === site) state.selectedSite = null;
  if (state.movingSite === site) state.movingSite = null;
  assignBuilders();
  renderSites(); renderPanel(); renderHeroes(); updateHud();
  say(`${siteLabel(building)}: demolido. Os vizinhos levaram as tábuas antes da poeira baixar.`);
}

// Mudar de lugar: a construção pronta vai inteira para outro ponto livre, sem custo.
function startMove(site) {
  const building = state.buildings.find(item => item.site === site && isDone(item));
  if (!building) return;
  state.selectedBuild = null;
  state.movingSite = site;
  if (isModularFortification(building.type)) fortificationAxis = building.fortificationAxis || 'horizontal';
  state.selectedSite = site;
  renderSites(); renderPanel();
  say(`${siteLabel(building)}: toque no novo lugar. Esc cancela.`);
}
function cancelMove() {
  if (state.movingSite == null) return;
  state.movingSite = null;
  renderSites(); renderPanel();
  say('Mudança cancelada. Ninguém queria carregar nada mesmo.');
}
function moveBuilding(x, y) {
  const building = state.buildings.find(item => item.site === state.movingSite);
  if (!building) { state.movingSite = null; return; }
  ({ x, y } = snapPlacement(building.type, x, y));
  const problem = placementProblem(x, y, building.site);
  if (problem) { say(problem); return; }
  building.x = Math.round(x * 10) / 10;
  building.y = Math.round(y * 10) / 10;
  if (isModularFortification(building.type)) building.fortificationAxis = fortificationAxis;
  state.movingSite = null;
  [...state.heroes, ...state.workers].forEach(actor => { if (actor.tavernSpot?.site === building.site) actor.tavernSpot = null; actor.route = []; });
  renderSites(); renderPanel();
  say(`${siteLabel(building)} mudou de lugar. Os camponeses vão reclamar do caminho novo.`);
}

function chooseBuild(id) {
  state.placingBounty = false;
  const item = BUILDINGS.find(building => building.id === id);
  const missing = buildShortfall(item);
  if (missing.length) {
    showConstructionWarning(item.name, missing);
    return;
  }
  if (state.selectedBuild === id) { cancelPlacement(); return; }
  state.movingSite = null;
  state.selectedBuild = id;
  state.selectedSite = null;
  selectedLairId = null;
  renderSites(); renderPanel();
  say(id === 'farm' ? 'Escolha alho, trigo, suínos, ovos, leite, batatas, cenouras ou tomates e toque onde quiser no mapa. A produção das hortaliças pode ser trocada no painel. Esc cancela.' : `${item.name}: toque onde quiser no mapa. Esc cancela.`, `${item.name} procura um terreno. E alguém pra pagar.`);
}

function cancelPlacement() {
  if (!state.selectedBuild) return;
  state.selectedBuild = null;
  renderSites(); renderPanel();
  say('Obra cancelada. Os pedreiros nem notaram.');
}

function chooseFarmType(id) {
  if (!chapterAllows('farms', id)) return;
  const type = farmType(id);
  if (state.selectedBuild === 'farm') {
    state.selectedFarmType = type.id;
    renderPanel();
    say(`Fazenda de ${type.name}. Toque onde quiser no mapa.`);
    return;
  }
  const farm = state.buildings.find(building => building.site === state.selectedSite && building.type === 'farm' && isDone(building));
  if (!farm) return;
  if (farm.produce !== type.id) { farm.stock = 0; farm.secondaryStock = 0; }
  farm.produce = type.id;
  farm.productionMode = 'manual';
  state.selectedFarmType = type.id;
  renderSites(); renderPanel(); updateHud();
  say(`Fazenda agora produz ${type.name.toLowerCase()}.`, `A fazenda mudou sua produção para ${type.name.toLowerCase()}.`);
}

// Padaria: troca a fornada. Os ingredientes já no forno ficam; a fornada antiga sai primeiro.
function chooseBakeryRecipe(id) {
  const bakery = state.buildings.find(building => building.site === state.selectedSite && building.type === 'bakery' && isDone(building));
  if (!bakery) return;
  const recipe = BAKERY_RECIPES.find(item => item.id === id);
  if (!recipe) return;
  if (!recipeIsUnlocked(bakery, recipe)) { say(`${recipe.name} só fica disponível no nível ${recipe.level} da padaria.`); return; }
  if (bakery.stock > 0) bakery.stockFood ||= bakeryActiveRecipe(bakery).id;
  bakery.produce = recipe.id;
  bakery.productionMode = 'manual';
  renderSites(); renderPanel(); updateHud();
  say(`A padaria agora assa ${recipe.name.toLowerCase()}: ${recipeInputsText(recipe)}.`, `A padaria mudou a fornada para ${recipe.name.toLowerCase()}.`);
}
function chooseBakerySecondRecipe(id) {
  const bakery = state.buildings.find(building => building.site === state.selectedSite && building.type === 'bakery' && isDone(building));
  if (!bakery || lumberCrew(bakery).length < 2) return;
  if (!id || bakery.produce2 === id) { bakery.produce2 = null; renderSites(); renderPanel(); updateHud(); return; }
  const recipe = BAKERY_RECIPES.find(item => item.id === id);
  if (!recipe) return;
  if (!recipeIsUnlocked(bakery, recipe)) { say(`${recipe.name} só fica disponível no nível ${recipe.level} da padaria.`); return; }
  if ((bakery.stock2 || 0) > 0) bakery.stockFood2 ||= bakerySecondRecipe(bakery)?.id;
  bakery.produce2 = recipe.id;
  renderSites(); renderPanel(); updateHud();
  say(`A padaria agora também assa ${recipe.name.toLowerCase()}: ${recipeInputsText(recipe)}.`);
}
function chooseButcherRecipe(id) {
  const butcher = state.buildings.find(building => building.site === state.selectedSite && building.type === 'butcher' && isDone(building));
  if (!butcher) return;
  const recipe = BUTCHER_RECIPES.find(item => item.id === id && recipeIsUnlocked(butcher, item));
  if (!recipe) return;
  if (butcher.stock > 0) butcher.stockFood ||= butcherActiveRecipe(butcher).id;
  butcher.produce = recipe.id;
  butcher.productionMode = 'manual';
  renderSites(); renderPanel(); updateHud();
  say(`O açougue agora prepara ${butcherActiveRecipe(butcher).name.toLowerCase()}.`);
}
function chooseButcherSecondRecipe(id) {
  const butcher = state.buildings.find(building => building.site === state.selectedSite && building.type === 'butcher' && isDone(building));
  if (!butcher || lumberCrew(butcher).length < 2) return;
  if (!id || butcher.produce2 === id) { butcher.produce2 = null; renderSites(); renderPanel(); updateHud(); return; }
  const recipe = BUTCHER_RECIPES.find(item => item.id === id && recipeIsUnlocked(butcher, item));
  if (!recipe) return;
  if ((butcher.stock2 || 0) > 0) butcher.stockFood2 ||= butcherSecondRecipe(butcher)?.id;
  butcher.produce2 = recipe.id;
  renderSites(); renderPanel(); updateHud();
  say(`O açougue agora também prepara ${recipe.name.toLowerCase()}.`);
}
function chooseBlacksmithRecipe(id) {
  const blacksmith = state.buildings.find(building => building.site === state.selectedSite && building.type === 'blacksmith' && isDone(building));
  const recipe = BLACKSMITH_RECIPES.find(item => item.id === id && item.minLevel <= producerLevel(blacksmith) + 1);
  if (!blacksmith || !recipe) return;
  blacksmith.produce = recipe.id;
  blacksmith.productionMode = 'manual';
  blacksmith.refineProgress = 0;
  renderSites(); renderPanel(); updateHud();
  say(`Blacksmith agora produz ${recipe.name}.`);
}
const workshopName = id => WORKSHOP_NAMES[id] || METAL_NAMES[id] || id;
const workshopPool = id => id === 'timber' || id === 'ember' || id === 'charcoal' || id === 'stone' ? state : WORKSHOP_NAMES[id] ? state.workshopStock : state.metals;
const workshopHave = id => workshopPool(id)[id] || 0;
const workshopSpace = id => id === 'timber' || id === 'ember' ? 0 : WORKSHOP_NAMES[id] ? 1 : .01;
function changeWorkshopStock(id, qty) {
  workshopPool(id)[id] = workshopHave(id) + qty;
}
function reserveWeaponMaterials(needs) {
  if (Object.entries(needs).some(([id, qty]) => workshopHave(id) + 1e-9 < qty)) return false;
  Object.entries(needs).forEach(([id, qty]) => changeWorkshopStock(id, -qty));
  return true;
}
function releaseWeaponMaterials(needs = {}) {
  Object.entries(needs).forEach(([id, qty]) => changeWorkshopStock(id, qty));
}
function placeWeaponOrder(site, manual = true) {
  const smith = state.buildings.find(item => item.site === site && item.type === 'blacksmith' && isDone(item));
  const recipe = smith ? smithWeaponRecipe(smith) : null;
  if (!smith || !recipe || producerLevel(smith) + 1 < recipe.minLevel || smith.weaponOrder || smith.weaponJob || smith.repairJob) return;
  if (!reserveWeaponMaterials(recipe.needs)) { say('Falta material para esta arma. A ordem não foi criada.'); return; }
  smith.weaponOrder = { recipeKey: recipe.key, reserved: recipe.needs };
  smith.weaponStatus = 'Ordem aguardando a forja';
  if (!manual) return true;
  smith.productionMode = 'manual';
  say(`Ordem aberta para ${recipe.name}. Os materiais estão reservados no Blacksmith.`);
  renderPanel(); updateHud();
}
function cancelWeaponOrder(site) {
  const smith = state.buildings.find(item => item.site === site && item.type === 'blacksmith');
  if (!smith) return;
  const pending = smith.weaponOrder || smith.weaponJob || smith.repairJob;
  if (!pending || pending.output) return;
  smith.productionMode = 'manual';
  releaseWeaponMaterials(pending.reserved || {});
  taxLog({ kind: 'ordem de forja cancelada', site, materiaisDevolvidos: { ...pending.reserved } });
  smith.weaponOrder = null; smith.weaponJob = null; smith.repairJob = null; smith.weaponStatus = 'Ordem cancelada · materiais devolvidos';
  renderPanel(); updateHud();
  say('Ordem do Blacksmith cancelada. Os insumos reservados voltaram ao estoque.');
}
function orderWeaponRepair(site, weaponId, part) {
  const smith = state.buildings.find(item => item.site === site && item.type === 'blacksmith' && isDone(item));
  const weapon = craftedWeapon(weaponId);
  if (!smith || !weapon?.crafted || !['edge', 'body'].includes(part) || ['market', 'workshop', 'stolen'].includes(weapon.location) || weaponUnderRepair(weaponId) || smith.weaponOrder || smith.weaponJob || smith.repairJob) return;
  const material = part === 'edge' ? weapon.edgeMaterial : weapon.bodyMaterial;
  if (part === 'edge' && !weapon.sharp) return;
  const value = part === 'edge' ? weapon.edgeCondition : weapon.structuralCondition;
  const max = part === 'edge' ? weapon.edgeMax : weapon.structuralMax;
  if (value >= max - 1e-6) return;
  const needs = { [material]: .25 };
  if (!reserveWeaponMaterials(needs)) { say(`Falta ${METAL_NAMES[material] || material} para esse reparo.`); return; }
  smith.repairJob = { id: `weapon-repair-${site}-${state.ticks}`, weaponId, part, reserved: needs, elapsed: 0, required: 30 };
  smith.weaponStatus = `Reparo de ${part === 'edge' ? 'gume' : 'estrutura'} em produção`;
  renderPanel(); updateHud();
}

// Obras e melhorias: um camponês trabalha no local durante dois minutos de jogo.
// A habilidade de construção e as ferramentas dele aceleram (veja progressConstruction).
const BUILD_TIME = 120;
const buildingName = building => building.type === 'manor' ? 'o Casarão' : building.type === 'farm' ? building.produce === 'eggs' ? 'Galinheiro' : `Fazenda de ${farmType(building.produce).name}` : building.type === 'bakery' ? 'Padaria' : BUILDINGS.find(item => item.id === building.type)?.name || 'Construção';

function placeBuilding(x, y) {
  const item = BUILDINGS.find(building => building.id === state.selectedBuild);
  if (!item) return;
  ({ x, y } = snapPlacement(item.id, x, y));
  const problem = placementProblem(x, y);
  if (problem) { say(problem); return; }
  if (state.gold < item.cost || state.timber < item.wood || state.stone < buildingStoneCost(item)) {
    showConstructionWarning(item.name, constructionCostShortfall({ gold: item.cost, wood: item.wood, stone: buildingStoneCost(item) }));
    return;
  }
  if (item.finishedItem && !reserveWeaponMaterials({ [item.id]: 1 })) { showConstructionWarning(item.name, [`1 unidade de ${item.name} no depósito`]); return; }
  state.gold -= item.cost;
  state.timber -= item.wood;
  state.stone -= buildingStoneCost(item);
  const site = state.nextBuildingId++;
  const resourcePlace = item.id === 'mine' ? extractionPlaces(item.id).find(place => Math.hypot(place.x - x, (place.y - y) * Y_TO_X_SCALE) <= 5.5) : null;
  const quarryInitialUnits = currentMap === 'city' ? 2400 : 20000;
  const buildsOnSite = !item.finishedItem || isModularFortification(item.id);
  const building = { site, mapId: currentMap, mapSet: currentMapSet, resourcePlaceId: item.id === 'quarry' ? `quarry-${currentMapSet}-${site}` : resourcePlace?.id || null, quarryInitialUnits: item.id === 'quarry' ? quarryInitialUnits : undefined, depositRank: item.id === 'mine' ? (resourcePlace?.rank || (currentMapSet === 2 ? 'IV' : 'II')) : null, type: item.id, produce: ['bakery', 'blacksmith'].includes(item.id) ? (item.id === 'bakery' ? 'bread' : 'iron') : item.id === 'farm' ? state.selectedFarmType : null, branch: null, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, builtAt: Date.now(), underConstruction: buildsOnSite, progress: buildsOnSite ? 0 : BUILD_TIME, builderId: null };
  if (isModularFortification(item.id)) building.fortificationAxis = fortificationAxis;
  if (item.id === 'mine' && resourcePlace) {
    const deposit = ensureMineralDeposit(resourcePlace, currentMapSet);
    const starterIron = deposit.seams.find(seam => seam.mineral === 'iron' && seam.access === 'shallow');
    building.selectedSeamId = starterIron?.id || deposit.seams[0]?.id || null;
    building.stockGrams = 0;
  } else if (item.id === 'quarry') {
    const deposit = stoneDepositForPit(building);
    building.quarryFaceId = deposit.faces[0]?.id || null;
    building.quarryOrder = 'rubble';
    quarryInventory(building);
    building.stockStone = 0;
  }
  state.buildings.push(building);
  state.selectedBuild = null;
  // A obra nova não fica selecionada: a janela dela só abre quando o jogador clica na construção.
  state.selectedSite = null;
  assignBuilders();
  renderSites(); renderPanel(); updateHud();
  if (!buildsOnSite) { say(buildingName(building) + ' instalado.'); return; }
  const builder = building.builderId != null ? findActor(building.builderId) : null;
  say(builder ? `Obra de ${buildingName(building)} iniciada. ${builder.name} vai trabalhar nela por dois minutos.` : `Obra de ${buildingName(building)} marcada. Falta um camponês livre pra trabalhar nela.`);
}

function busyBuilders() {
  return new Set(repairSites().filter(building => needsBuilder(building) && building.builderId != null).map(building => String(building.builderId)));
}

// Cada obra sem camponês recebe o primeiro camponês livre.
function assignBuilders() {
  repairSites().filter(needsBuilder).sort((a, b) => Number(!!b.underConstruction) - Number(!!a.underConstruction)).forEach(building => {
    const current = building.builderId != null ? findActor(building.builderId) : null;
    if (current && current.alive) return;
    const busy = busyBuilders();
    // Quem já tem posto (Casarão, cabana, mina...) só é chamado para a obra se não houver ninguém livre.
    const rank = candidate => (candidate.workplace || candidate.manorJob) ? 3 : candidate.profession === 'builder' ? 0 : !candidate.profession ? 1 : 2;
    const worker = state.workers.filter(candidate => candidate.alive && candidate.profession !== 'collector' && !busy.has(String(candidate.id))).sort((a, b) => rank(a) - rank(b))[0];
    building.builderId = worker ? worker.id : null;
    if (worker) { interruptTavernVisit(worker); worker.buildSite = building.site; worker.route = []; worker.finalPoint = null; worker.wait = 0; }
  });
}

// A cada BUILD_ACTION_SECONDS de obra ou conserto, uma ação de profissão.
function buildPractice(worker, dt, repairing) {
  const every = BUILD_ACTION_SECONDS / (1 + tradeBuildBonus(worker, repairing) / 2);
  worker.buildClock = (worker.buildClock || 0) + dt;
  while (worker.buildClock >= every) { worker.buildClock -= every; gainTrade(worker, 'build'); }
}

// O camponês trabalha ao lado da obra, na base. O rótulo de progresso fica no alto da obra, longe dele.
const buildSpot = building => ({ x: building.x + (building.x > 92 ? -5 : 5), y: building.y });

// Uma vez por segundo de jogo: a obra avança só com o camponês no local.
function progressConstruction(dt) {
  assignBuilders();
  repairSites().filter(needsBuilder).forEach(building => {
    const worker = building.builderId != null ? findActor(building.builderId) : null;
    const spot = buildSpot(building);
    if (!building.underConstruction) {
      building.noWood = (state.timber || 0) <= 0;
      if (worker && Math.hypot(worker.x - spot.x, worker.y - spot.y) < 1.5) {
        // Conserto custa madeira: sem madeira no estoque, o camponês fica parado esperando.
        const wanted = Math.min(building.damage, REPAIR_RATE * dt * (1 + tradeBuildBonus(worker, true) / 2 + gearBonus(worker, 'build')));
        const repaired = Math.min(wanted, Math.max(0, state.timber) * REPAIR_HP_PER_WOOD);
        state.timber = Math.max(0, state.timber - repaired / REPAIR_HP_PER_WOOD);
        building.noWood = repaired < wanted;
        building.damage = Math.max(0, building.damage - repaired);
        if (repaired > 0) buildPractice(worker, dt, true);
        if (building.damage <= 0) {
          building.damage = 0;
          building.ruined = false;
          building.builderId = null;
          worker.buildSite = null; worker.route = []; worker.finalPoint = null; worker.wait = 0;
          renderSites(); renderManorHp();
          say(`${siteLabel(building)} consertad${building.type === 'manor' ? 'o' : 'a'} por ${worker.name}. Até o próximo monstro.`);
          return;
        }
      }
      if (building.type === 'manor') { renderManorHp(); return; }
      const label = $(`.site[data-site="${building.site}"] small`);
      if (label) label.textContent = `${siteLabel(building)} · ${building.ruined ? 'em ruínas' : building.noWood ? 'falta madeira' : 'consertando'} ${buildingHp(building)}/${buildingMaxHp(building)}`;
      return;
    }
    if (worker && Math.hypot(worker.x - spot.x, worker.y - spot.y) < 1.5) {
      const previousProgress = building.progress || 0;
      building.progress = Math.min(BUILD_TIME, previousProgress + dt * (1 + tradeBuildBonus(worker, false) / 2 + gearBonus(worker, 'build')));
      buildPractice(worker, dt, false);
      if (building.progress >= BUILD_TIME) { completeBuilding(building); return; }
      if (previousProgress < BUILD_TIME / 2 && building.progress >= BUILD_TIME / 2) renderSites();
    }
    $$(`.site[data-site="${building.site}"] .build-progress`).forEach(label => { label.textContent = constructionLabel(building); });
    refreshConstructionInspector(building);
  });
}

// Situação da obra para o inspetor: quanto falta, quem está nela e quanto tempo de trabalho resta.
function constructionStatus(building) {
  const worker = building.builderId != null ? findActor(building.builderId) : null;
  const waitingWood = !building.underConstruction && (state.timber || 0) <= 0;
  const progress = building.progress || 0;
  const pct = Math.floor(progress / BUILD_TIME * 100);
  const spot = buildSpot(building);
  const onSite = worker && Math.hypot(worker.x - spot.x, worker.y - spot.y) < 1.5;
  const builder = waitingWood ? 'Sem madeira · camponês liberado' : worker ? `${worker.name}, ${onSite ? 'trabalhando' : 'a caminho'}` : 'Esperando um camponês livre';
  let eta = waitingWood ? 'Parada sem madeira' : 'Parada sem camponês';
  if (worker) {
    const left = Math.ceil((BUILD_TIME - progress) / (1 + tradeBuildBonus(worker, false) / 2 + gearBonus(worker, 'build')));
    eta = `${left >= 60 ? `${Math.floor(left / 60)} min ` : ''}${left % 60 || left < 60 ? `${left % 60} s` : ''}`.trim() + ' de trabalho';
  }
  return { pct, builder, eta };
}
function refreshConstructionInspector(building) {
  if (state.selectedSite !== building.site) return;
  const box = $('#site-inspector');
  if (!box || box.hidden) return;
  const status = constructionStatus(building);
  const bar = $('[data-obra-bar]', box);
  if (bar) { bar.style.setProperty('--hp', `${status.pct}%`); $('b', bar).textContent = `${status.pct}%`; }
  const builder = $('[data-obra-builder]', box); if (builder) builder.textContent = status.builder;
  const eta = $('[data-obra-eta]', box); if (eta) eta.textContent = status.eta;
}

function constructionLabel(building) {
  const worker = building.builderId != null ? findActor(building.builderId) : null;
  const work = building.armoryUpgradeTo ? `Reforma do Arsenal · nível ${building.armoryUpgradeTo} · ` : building.upgradeLabel ? `${building.upgradeLabel} · ` : 'Em obra · ';
  return `${work}${Math.floor((building.progress || 0) / BUILD_TIME * 100)}%${worker ? '' : ' · sem camponês'}`;
}

function completeBuilding(building) {
  const item = BUILDINGS.find(entry => entry.id === building.type);
  const worker = building.builderId != null ? findActor(building.builderId) : null;
  if (building.pendingUpgrade) {
    const upgrade = building.pendingUpgrade;
    delete building.pendingUpgrade;
    delete building.upgradeLabel;
    building.underConstruction = false;
    building.progress = BUILD_TIME;
    building.builderId = null;
    if (worker) { worker.buildSite = null; worker.route = []; worker.finalPoint = null; worker.wait = 0; }
    finishUpgrade(building, upgrade);
    markUpgrade(building, upgrade.kind === 'hut' ? 'Casebre Grande' : upgrade.kind === 'fortification' ? 'Nível 2' : `Nível ${buildingLevel(building) + 1}`);
    assignBuilders();
    renderSites(); renderPanel(); renderHeroes(); updateHud();
    return;
  }
  if (building.type === 'armory' && building.armoryUpgradeTo) {
    const level = building.armoryUpgradeTo;
    building.level = level - 1;
    delete building.armoryUpgradeTo;
    building.underConstruction = false;
    building.progress = BUILD_TIME;
    building.builtAt = Date.now();
    building.builderId = null;
    if (worker) { worker.buildSite = null; worker.route = []; worker.finalPoint = null; worker.wait = 0; }
    gainHeirXp(25);
    markUpgrade(building, `Nível ${level}`);
    assignBuilders();
    renderSites(); renderPanel(); updateHud();
    setTimeout(() => $(`.site[data-site="${building.site}"]`)?.classList.remove('just-built'), 1400);
    say(`Reforma concluída. Arsenal no nível ${level}, equipamento até tier ${ARMORY_LEVELS[level - 1].tierCap}.`);
    return;
  }
  const rebuilt = !!building.ruined;
  building.underConstruction = false;
  building.ruined = false;
  building.progress = BUILD_TIME;
  building.builtAt = Date.now();
  building.builderId = null;
  if (worker) { worker.buildSite = null; worker.route = []; worker.finalPoint = null; worker.wait = 0; }
  if (rebuilt) say(`${siteLabel(building)} reconstruída${worker ? ` por ${worker.name}` : ''}.`);
  else gainHeirXp(25);
  if (building.type === 'taxOffice') syncTaxOffices();
  // Fazenda ou moinho novo: todo mundo é redistribuído para ninguém ficar vazio.
  if (PRODUCER_TYPES.includes(item.id)) state.workers.forEach(worker => { worker.jobSite = null; });
  assignBuilders();
  renderSites(); renderPanel(); updateHud();
  setTimeout(() => $(`.site[data-site="${building.site}"]`)?.classList.remove('just-built'), 1400);
  const name = buildingName(building);
  const credit = worker ? ` ${worker.name} terminou a obra.` : '';
  say(`${name} erguida.${credit}`);
}

function recruit(className, origin, prestige = null, guildResident = false) {
  if (!origin || state.heroes.filter(hero => hero.alive).length >= heroCapacity()) return null;
  const lodging = guildResident ? null : freeLodging();
  if (guildResident && state.heroes.some(hero => hero.alive && hero.guildSite === origin.site)) {
    say('Esta guilda já tem seu único morador.');
    return null;
  }
  if (!guildResident && !lodging) {
    say('Sem cama na taverna ou no hotel. O herói foi embora ofendido.');
    return null;
  }
  const hero = { id: Date.now() + Math.random(), name: heroName(), className, prestige, trait: pick(Object.keys(TRAITS)), level: 1, xp: 0, x: origin.x, y: origin.y, alive: true, mapId: origin.mapId || 'city', mapSet: origin.mapSet || state.mapSet, guildSite: guildResident ? origin.site : null, recruitedFromSite: origin.site ?? null, homeSite: lodging?.site ?? null, purse: HERO_START_PURSE, gear: STARTER_WEAPON[className] ? { weapon: STARTER_WEAPON[className] } : {} };
  if (guildResident && GUILD_FORMS[origin.type]) hero.guildForm = guildForm(origin);
  if (className === 'MoonWarden') hero.gear.offhand = 'plankShield';
  state.heroes.push(hero);
  gainHeirXp(10);
  renderHeroes();
  updateHud();
  return hero;
}

function freeWorkerHome() {
  const workers = state.workers.filter(worker => worker.alive);
  const hut = state.buildings.find(building => hutHouses(building)
    && workers.filter(worker => worker.homeSite === building.site).length < (building.big ? 5 : 2));
  if (hut) return hut;
  const manorResidents = workers.filter(worker => worker.home === 'manor' || worker.homeSite == null).length;
  return manorResidents < MANOR_WORKER_SLOTS ? MANOR() : null;
}

function populationArrival(elapsedHours = 1, currentHour = Math.floor(state.minutes / 60), prevHour = currentHour - 1) {
  for (let h = 0; h < elapsedHours; h++) workerArrival();
  const twoHoursElapsed = Math.max(0, Math.floor(currentHour / 2) - Math.floor(prevHour / 2));
  for (let h = 0; h < twoHoursElapsed; h++) heroArrival();
}

function workerArrival() {
  if (state.workers.filter(worker => worker.alive).length >= workerCapacity()) return null;
  const home = freeWorkerHome();
  if (!home) return null;
  const worker = hireWorker(home, Math.random() < 0.5);
  if (worker) say(`${worker.name} chegou ao domínio e foi morar ${home.site === 'manor' ? 'no casarão' : `em ${buildingName(home)}`}.`);
  return worker;
}

function heroArrival() {
  if (state.heroes.filter(hero => hero.alive).length >= heroCapacity()) return null;
  if (manorHeroes() < MANOR_HERO_SLOTS) {
    const className = pick(BASE_HERO_CLASSES);
    const hero = { id: Date.now() + Math.random(), name: heroName(), className, prestige: null, trait: pick(Object.keys(TRAITS)), level: 1, xp: 0, x: MANOR_DOOR.x, y: MANOR_DOOR.y, alive: true, mapId: 'city', mapSet: state.mapSet, home: 'manor', guildSite: null, recruitedFromSite: null, homeSite: null, purse: HERO_START_PURSE, gear: STARTER_WEAPON[className] ? { weapon: STARTER_WEAPON[className] } : {} };
    state.heroes.push(hero);
    gainHeirXp(10);
    renderHeroes();
    updateHud();
    say(`${hero.name}, ${className}, bateu na porta do casarão nesta hora. Tinha cama vaga, e ninguém teve coragem de recusar.`);
    return hero;
  }
  const emptyGuild = state.buildings.find(building => BUILDINGS.some(item => item.id === building.type && item.heroClass)
    && isDone(building) && !state.heroes.some(hero => hero.alive && hero.guildSite === building.site));
  if (emptyGuild) {
    const hero = recruit(BUILDINGS.find(item => item.id === emptyGuild.type).heroClass, emptyGuild, null, true);
    if (hero) say(`${hero.name}, ${hero.className}, chegou para ocupar a vaga livre na guilda.`);
    return hero;
  }
  const lodging = freeLodging();
  if (!lodging) return null;
  const guildClasses = BUILDINGS.filter(item => item.heroClass && !GUILD_FORMS[item.id] && state.buildings.some(built => built.type === item.id && isDone(built))).map(item => item.heroClass);
  const arrivals = lodging.type === 'hotel' && guildClasses.length ? guildClasses : BASE_HERO_CLASSES;
  const className = pick(arrivals);
  const hero = recruit(className, lodging);
  if (hero) say(`${hero.name}, ${className}, chegou ao domínio. Ninguém perguntou de onde.`);
  return hero;
}

const HUT_UPGRADE = { gold: 45, wood: 36, stone: 27 };
// Melhoria vira obra: o ouro e a madeira saem na hora, e o efeito só vale quando o camponês termina.
function startUpgrade(building, upgrade, label) {
  building.pendingUpgrade = upgrade;
  building.upgradeLabel = label;
  building.underConstruction = true;
  building.progress = 0;
  building.builderId = null;
  assignBuilders();
  renderSites(); renderPanel(); updateHud();
  const worker = building.builderId != null ? findActor(building.builderId) : null;
  say(worker ? `${label}: obra iniciada. ${worker.name} vai trabalhar nela por dois minutos.` : `${label}: obra iniciada. Falta um camponês livre para trabalhar nela.`);
}
function finishUpgrade(building, upgrade) {
  gainHeirXp(25);
  if (upgrade.kind === 'hut') {
    building.big = true;
    say('Casebre Grande pronto. Agora tem cinco vagas.');
  } else if (upgrade.kind === 'depot') {
    building.level = (building.level || 0) + 1;
    say(`Depósito de Provisões ampliado para ${depotCap(building)} unidades. Os ratos agradecem o espaço extra.`);
  } else if (upgrade.kind === 'pit') {
    building.level = 1;
    building.derrick ||= { capacityKg: 160, shared: true };
    building.sharedCart ||= { capacityKg: 160, route: 'quarry-city', cargoId: null, cargo: null, tripRemaining: 0 };
    say(`${buildingName(building)} no nível 2: quatro vagas e acesso ampliado ao depósito.`);
  } else if (upgrade.kind === 'fortification') {
    const oldHp = buildingMaxHp(building);
    building.type = upgrade.type;
    building.damage = Math.min(oldHp, building.damage || 0);
    say(siteLabel(building) + ' · reforço concluído.');
  } else if (upgrade.kind === 'taxOffice') {
    building.level = producerLevel(building) + 1;
    syncTaxOffices();
    say(`Centro de Cobrança no nível ${building.level + 1}.`);
  } else if (upgrade.kind === 'military') {
    building.level = producerLevel(building) + 1;
    say(siteLabel(building) + ' · ampliação concluída.');
  } else if (upgrade.kind === 'producer') {
    building.level = producerLevel(building) + 1;
    say(building.type === 'market' ? `Mercado ampliado para ${marketCapacity(building)} vagas.` : building.type === 'mill' ? `Moinho no nível ${building.level + 1}: mói ${rateNumber(millRate(building))} de trigo por segundo.` : building.type === 'emberLab' ? `Laboratório de Ember no nível ${building.level + 1}: refina ${rateNumber(labRate(building))} Dead Remains por segundo. Os vapores também melhoraram.` : building.type === 'bakery' ? `Padaria no nível ${building.level + 1}: ${rateNumber(bakeRate(building))} fornadas por segundo. O forno esquenta mais; o padeiro, também.` : building.type === 'butcher' ? `Açougue no nível ${building.level + 1}: processa ${rateNumber(butcherRate(building))} por segundo.` : `${buildingName(building)} no nível ${building.level + 1}: ${rateNumber(farmOutput(building))} por segundo. A terra não pediu, mas aceitou.`);
  } else if (upgrade.kind === 'guild') {
    const def = BUILDINGS.find(item => item.id === building.type);
    if (GUILD_FORMS[building.type]) {
      building.tier = upgrade.tier + 1;
      building.guildForm = upgrade.branch;
      const resident = state.heroes.find(hero => hero.alive && hero.guildSite === building.site);
      if (resident) {
        const life = hpOf(resident) / maxHpOf(resident);
        resident.guildForm = guildForm(building);
        resident.hp = Math.max(1, Math.round(life * maxHpOf(resident)));
      }
      say(`${def.name} chegou ao nível ${building.tier + 1}. Forma disponível: ${guildForm(building)}.`);
    } else if (upgrade.tier === 0) {
      building.tier = 1;
      say(`${def.name} chegou ao nível 2.`);
    } else {
      building.tier = 2;
      building.branch = upgrade.branch;
      say(`${def.name} chegou ao nível 3 e forma ${upgrade.branch}.`);
    }
  }
}

function upgradeHut(site) {
  const hut = state.buildings.find(building => building.site === site && building.type === 'hut');
  if (!hut || hut.big || hut.underConstruction) return;
  if (state.gold < HUT_UPGRADE.gold || state.timber < HUT_UPGRADE.wood || state.stone < HUT_UPGRADE.stone) { showConstructionWarning('Ampliação do casebre', constructionCostShortfall(HUT_UPGRADE)); return; }
  state.gold -= HUT_UPGRADE.gold;
  state.timber -= HUT_UPGRADE.wood;
  state.stone -= HUT_UPGRADE.stone;
  startUpgrade(hut, { kind: 'hut' }, 'Ampliação para Casebre Grande');
}

const MANOR_WORKER_SLOTS = 5;
const hutHouses = building => building.type === 'hut' && (isDone(building) || building.ruined || !!building.pendingUpgrade);
const workerCapacity = () => MANOR_WORKER_SLOTS + state.buildings.filter(hutHouses).reduce((sum, hut) => sum + (hut.big ? 5 : 2), 0);
function hireWorker(home, female) {
  if (state.workers.filter(worker => worker.alive).length >= workerCapacity()) return null;
  const n = state.workers.length + 1;
  const worker = {
    id: `worker-${Date.now()}-${n}`,
    name: peasantName(female),
    level: 1, xp: 0,
    className: 'Peasant',
    spriteId: female ? 'female-peasant' : 'peasant',
    portraitId: female ? 'female-peasant' : 'male-peasant',
    x: home.x, y: home.y, alive: true, mapId: home.mapId || 'city', mapSet: home.mapSet || state.mapSet, workTrip: false, ...(home.site === 'manor' ? { home: 'manor' } : { homeSite: home.site }), purse: WORKER_START_PURSE,
  };
  state.workers.push(worker);
  renderHeroes();
  updateHud();
  if (state.tab === 'heroes' || state.tab === 'workers') renderPanel();
  return worker;
}

function ensureFarmWorkers() {
  state.buildings.filter(building => ['farm', 'mill'].includes(building.type) && isDone(building)).forEach(building => {
    const worker = state.workers.find(candidate => candidate.alive && (
      candidate.homeSite === building.site || candidate.jobSite === building.site || candidate.workplace?.site === building.site
    ));
    if (worker) {
      if (worker.homeSite === building.site && !worker.workplace) worker.jobSite = building.site;
      return;
    }
  });
}

// Nível 1 traz um morador da guilda; níveis 2 e 3 trazem heróis extras, alojados em taverna/hotel.
const GUILD_UPGRADES = [{ gold: 60, wood: 48, stone: 36 }, { gold: 90, wood: 72, stone: 54 }];
const guildTier = guild => guild.tier ?? (guild.branch ? 2 : 0);
const guildForm = guild => guild.guildForm || GUILD_FORMS[guild.type][guildTier(guild)][0];
function upgradeGuild(site, branch) {
  const guild = state.buildings.find(building => building.site === site);
  const def = guild && BUILDINGS.find(item => item.id === guild.type);
  if (!def?.heroClass || guild.underConstruction) return;
  const tier = guildTier(guild);
  const cost = GUILD_UPGRADES[tier];
  if (!cost) return;
  const forms = GUILD_FORMS[def.id];
  if (forms ? !forms[tier + 1]?.includes(branch) : tier === 1 && !PRESTIGE[def.heroClass]?.includes(branch)) return;
  if (state.gold < cost.gold || state.timber < cost.wood || state.stone < cost.stone) { showConstructionWarning(`Ampliação de ${def.name}`, constructionCostShortfall(cost)); return; }
  state.gold -= cost.gold;
  state.timber -= cost.wood;
  state.stone -= cost.stone;
  startUpgrade(guild, { kind: 'guild', tier, branch }, `${def.name} para o nível ${tier + 2}`);
}

function guildBoxHTML(guild) {
  const def = BUILDINGS.find(item => item.id === guild.type);
  const tier = guildTier(guild);
  const members = state.heroes.filter(hero => hero.alive && hero.guildSite === guild.site).length;
  const cost = GUILD_UPGRADES[tier];
  let actions = '';
  const forms = GUILD_FORMS[def.id];
  if (forms) {
    const next = forms[tier + 1];
    actions = `<p class="storage-items">Nível ${tier + 1} · ${guildForm(guild)}</p>`;
    if (next) actions += `<div class="guild-branches">${next.map(form =>
      `<button type="button" class="hut-upgrade" data-guild-upgrade="${guild.site}" data-branch="${form}">Nível ${tier + 2} · ${form} · ${costHTML(cost.gold, cost.wood, cost.stone)}</button>`
    ).join('')}</div>`;
  } else if (tier === 0) actions = `<button type="button" class="hut-upgrade" data-guild-upgrade="${guild.site}">Nível 2 · ${costHTML(cost.gold, cost.wood, cost.stone)}</button>`;
  else if (tier === 1) actions = `<p class="storage-items">Nível 3: escolha a especialização (${costHTML(cost.gold, cost.wood, cost.stone)}).</p>
      <div class="guild-branches">${PRESTIGE[def.heroClass].map(path => `<button type="button" class="hut-upgrade" data-guild-upgrade="${guild.site}" data-branch="${path}">${path}</button>`).join('')}</div>`;
  else actions = `<p class="storage-items">Especializada em ${guild.branch}. Guilda no nível máximo.</p>`;
  return `<section class="inspector-section"><h4>Melhoria · ${members}/1 morador na guilda</h4>${actions}</section>`;
}

function assignPrestige(hero) {
  if (!hero || hero.prestige) return;
  const guildType = GUILD_FOR[hero.className];
  const available = state.buildings.filter(b => b.type === guildType && b.branch && isDone(b));
  if (!available.length) return;
  const nearest = available.sort((a, b) => {
    const da = Math.hypot(a.x - hero.x, a.y - hero.y);
    const db = Math.hypot(b.x - hero.x, b.y - hero.y);
    return da - db;
  })[0];
  hero.prestige = nearest.branch;
  say((PROMO_MSG[hero.prestige] || (n => `${n} virou ${hero.prestige}.`))(hero.name));
}

function nearestNode(actor) {
  return PATH_NODES.reduce((best, node, index) =>
    Math.hypot(node.x - actor.x, node.y - actor.y) < Math.hypot(PATH_NODES[best].x - actor.x, PATH_NODES[best].y - actor.y) ? index : best, 0);
}

function shortestPath(start, finish) {
  const queue = [start];
  const previous = new Map([[start, null]]);
  for (let head = 0; head < queue.length && !previous.has(finish); head++) {
    PATH_NODES[queue[head]].links.forEach(next => {
      if (!previous.has(next)) { previous.set(next, queue[head]); queue.push(next); }
    });
  }
  if (!previous.has(finish)) return [];
  const path = [];
  for (let node = finish; node !== null; node = previous.get(node)) path.unshift(node);
  return path;
}

// Menor rota caminhável até um ponto: mede os metros das trilhas e compara todas as entradas possíveis.
function roadPathsFrom(actor) {
  const count = PATH_NODES.length;
  const distances = PATH_NODES.map(node => Math.hypot(node.x - actor.x, node.y - actor.y));
  const previous = Array(count).fill(null), visited = new Set();
  while (visited.size < count) {
    let current = -1;
    for (let i = 0; i < count; i++) if (!visited.has(i) && (current < 0 || distances[i] < distances[current])) current = i;
    if (current < 0 || !Number.isFinite(distances[current])) break;
    visited.add(current);
    PATH_NODES[current].links.forEach(next => {
      const edge = Math.hypot(PATH_NODES[next].x - PATH_NODES[current].x, PATH_NODES[next].y - PATH_NODES[current].y);
      if (distances[current] + edge < distances[next]) { distances[next] = distances[current] + edge; previous[next] = current; }
    });
  }
  return { distances, previous };
}
function pathFromTree(tree, finish) {
  const path = [];
  for (let node = finish; node !== null; node = tree.previous[node]) path.unshift(node);
  return path;
}
function roadDistanceTo(actor, point) {
  const tree = roadPathsFrom(actor);
  return Math.min(...PATH_NODES.map((node, i) => tree.distances[i] + Math.hypot(node.x - point.x, node.y - point.y)));
}
function taskDistance(actor, place) {
  const fromMap = actor.mapId || 'city', fromSet = actor.mapSet || 1;
  const toMap = buildingMapId(place), toSet = place.mapSet || fromSet;
  const maxY = isSingleMap() ? 335 : 198;
  const point = { x: place.x, y: Math.min(maxY, place.y + 1.2) };
  if (isSingleMap() || (fromMap === toMap && fromSet === toSet)) return roadDistanceTo(actor, point);
  const gate = PATH_NODES[18], exit = WILDS_ROAD_EXIT[toSet === 2 ? 2 : 1];
  if (fromMap === 'city') return roadDistanceTo(actor, gate) + 8 + Math.hypot(exit.x - point.x, exit.y - point.y);
  return Math.hypot(actor.x - exit.x, actor.y - exit.y) + 8 + roadDistanceTo(gate, point);
}
function routeToPoint(actor, point) {
  actor.terrainRoute = null;
  const tree = roadPathsFrom(actor);
  let finish = 0, best = Infinity;
  PATH_NODES.forEach((node, i) => {
    const cost = tree.distances[i] + Math.hypot(node.x - point.x, node.y - point.y);
    if (cost < best) { best = cost; finish = i; }
  });
  actor.route = pathFromTree(tree, finish);
  actor.goal = finish;
  const maxY = isSingleMap() ? 335 : 198;
  actor.finalPoint = { x: point.x, y: Math.min(maxY, point.y + 1.2) };
  return best;
}

function routeActor(actor, finish) {
  actor.terrainRoute = null;
  const path = shortestPath(nearestNode(actor), finish);
  if (path.length && Math.hypot(PATH_NODES[path[0]].x - actor.x, PATH_NODES[path[0]].y - actor.y) < 0.5) path.shift();
  actor.route = path;
  actor.goal = finish;
}

function homeOf(actor) {
  return actor && actor.homeSite != null ? state.buildings.find(building => building.site === actor.homeSite) || null : null;
}

function workplaceOf(actor) {
  if (actor?.profession === 'collector') { actor.workplace = null; actor.jobSite = null; return { type: 'collector', name: 'na rota dos impostos', mapId: 'city', x: MANOR_DOOR.x, y: MANOR_DOOR.y }; }
  if (actor?.workplace) return actor.workplace;
  if (actor?.profession === 'fisher') {
    const current = FISHING_SPOTS.find(item => item.site === actor.jobSite);
    const crew = spot => state.workers.filter(worker => worker.alive && worker !== actor && worker.profession === 'fisher' && worker.jobSite === spot.site).length;
    const spot = current || [...FISHING_SPOTS].sort((a, b) => crew(a) - crew(b))[0];
    if (actor) actor.jobSite = spot.site;
    return spot;
  }
  if (actor?.profession === 'hunter') { actor.jobSite = null; return { type: 'hunting', name: 'no campo perto da cidade', mapId: 'city', mapSet: huntMapSet(), x: 48, y: 98 }; }
  // Lenhador entra sozinho numa Cabana do Lenhador com vaga.
  if (actor?.profession === 'woodcutter') {
    const camp = state.buildings.find(building => building.type === 'lumber' && isDone(building) && lumberCrew(building).length < 3);
    if (camp) { actor.workplace = camp; actor.jobSite = null; return camp; }
  }
  if (actor?.profession === 'miner') {
    const pit = state.buildings.find(building => isPit(building) && isDone(building) && lumberCrew(building).length < workerLimitForPit(building));
    if (pit) { actor.workplace = pit; actor.jobSite = null; return pit; }
  }
  const all = state.buildings.filter(building => PRODUCER_TYPES.includes(building.type) && isDone(building));
  if (!all.length) return null;
  // Com profissão, só os lugares dela; se não houver nenhum, faz o que estiver disponível.
  const own = all.filter(building => PROFESSIONS[actor?.profession]?.types.includes(building.type));
  const places = own.length ? own : all;
  // Posto manual continua fixo. Generalistas sem posto escolhem o trabalho caminhável mais próximo;
  // uma pequena penalidade por equipe evita concentrar todos no mesmo prédio quando há opções perto.
  const current = actor && places.find(place => place.site === actor.jobSite);
  if (current) return current;
  const crew = site => state.workers.filter(worker => worker.alive && worker !== actor && !worker.workplace && worker.jobSite === site).length;
  const cost = place => taskDistance(actor || { x: 42, y: 39 }, place) + crew(place.site) * 5;
  const best = places.reduce((best, place) => cost(place) < cost(best) ? place : best);
  if (actor) actor.jobSite = best.site;
  return best;
}

function workerDestination(actor) {
  const workplace = workplaceOf(actor);
  if (!workplace) return 5;
  return nearestNode(workplace);
}

// Cada personagem anda na própria faixa da trilha: um desvio fixo, tirado do id, para ninguém andar em cima do outro.
function laneOffset(actor) {
  if (!actor.lane) {
    let hash = 0;
    for (const ch of String(actor.id)) hash = (hash * 31 + ch.charCodeAt(0)) | 0;
    hash >>>= 0;
    const angle = (hash % 360) * Math.PI / 180, radius = 0.7 + (Math.floor(hash / 360) % 100) / 100 * 1.3;
    actor.lane = { x: Math.round(Math.cos(angle) * radius * 100) / 100, y: Math.round(Math.sin(angle) * radius * 100) / 100 };
  }
  return actor.lane;
}

// Camponês sem trabalho passeia pela vila: escolhe um ponto da trilha que nenhum outro ocioso escolheu
// e para um pouco fora dela. Ficam longe do covil e da estrada velha.
const IDLE_NODES = [1, 2, 3, 4, 5, 6, 10, 12];
function idleSpot(actor) {
  const taken = state.workers.filter(other => other !== actor && other.alive && other.idleNode != null).map(other => other.idleNode);
  const free = IDLE_NODES.filter(node => !taken.includes(node) && node !== actor.idleNode);
  const node = pick(free.length ? free : IDLE_NODES.filter(node => node !== actor.idleNode));
  const base = PATH_NODES[node], angle = Math.random() * Math.PI * 2, radius = 2 + Math.random() * 3;
  actor.idleNode = node;
  return { node, point: { x: Math.max(2, Math.min(98, base.x + Math.cos(angle) * radius)), y: Math.min(198, base.y + Math.sin(angle) * radius) } };
}

function nextActorGoal(actor) {
  if (actor.className === 'Peasant') {
    if (actor.profession === 'collector') { collectorRoutine(actor); return; }
    if (tavernPause(actor)) return;
    if (actor.buildSite != null) {
      const site = buildSiteOf(actor);
      if (site) {
        if (travelToMap(actor, site.mapId || 'city', site.mapSet || actor.mapSet || 1)) {
          actor.headingToWork = false;
          actor.task = `Indo construir ${buildingName(site)}`;
          return;
        }
        const spot = buildSpot(site);
        actor.headingToWork = false;
        actor.task = `${site.underConstruction ? 'Construindo' : 'Consertando'} ${buildingName(site)}`;
        if (Math.hypot(actor.x - spot.x, actor.y - spot.y) < 1.2) { actor.wait = 1.5; actor.actionTime = 1.5; actor.actionClock = 0; return; }
        if (buildingMapId(site) === 'wilds') { actor.route = []; actor.finalPoint = spot; }
        else routeToPoint(actor, spot);
        return;
      }
      actor.buildSite = null;
    }
    if (manorProjectRoutine(actor)) return;
    if (actor.manorJob && actor.workplace?.type === 'manor' && !actor.carrying) { manorGatherRoutine(actor); return; }
    if (actor.manorJob && actor.workplace?.type !== 'manor') clearManorJob(actor);
    if (actor.profession === 'fisher') { fishingRoutine(actor, workplaceOf(actor)); return; }
    if (actor.profession === 'hunter') { hunterRoutine(actor); return; }
    // Carne de caça no chão não pode apodrecer: camponês sem ofício e sem posto (ou que já está levando carne) recolhe
    // e entrega no depósito, mesmo sem caçador. Só recolhe e entrega; quem abate são os caçadores e os arqueiros.
    if (actor.huntHaul || (!actor.workplace && !actor.profession && !actor.carrying && groundMeatFor(actor))) {
      actor.huntHaul = true;
      hunterRoutine(actor);
      if (!actor.carrying && !groundMeatFor(actor)) actor.huntHaul = false;
      return;
    }
    const job = workplaceOf(actor);
    if (actor.carrying?.materials || (job?.type === 'lumber' && isDone(job) && job.grove)) {
      lumberDeliveryRoutine(actor, job);
      return;
    }
    if (actor.workplace && militaryLevel(actor.workplace) && isDone(actor.workplace)) { militaryWorkerRoutine(actor, actor.workplace); return; }
    if (job && job.type === 'bakery' && isDone(job)) { bakeRoutine(actor, job); return; }
    if (job && job.type === 'butcher' && isDone(job)) { butcherRoutine(actor, job); return; }
    if (job && job.type === 'emberLab' && isDone(job)) { labRoutine(actor, job); return; }
    if (job && isPit(job) && isDone(job)) { pitRoutine(actor, job); return; }
    if (job?.type === 'lumber' && isDone(job)) { forestryRoutine(actor, job); return; }
    if (job && ['farm', 'mill'].includes(job.type) && isDone(job)) { haulRoutine(actor, job); return; }
    const home = homeOf(actor) || (buildingMapId(job) === 'wilds' ? MANOR() : null);
    const workplace = actor.workTrip ? null : workplaceOf(actor);
    if (!workplace && !job && !actor.workTrip) {
      const spot = idleSpot(actor);
      actor.task = 'À toa, sem fazenda pra trabalhar';
      routeToPoint(actor, spot.point);
      actor.headingToWork = false;
      actor.workTrip = true;
      return;
    }
    if (workplace || job) actor.idleNode = null;
    actor.task = workplace ? (workplace.type === 'lumber' ? 'Cortando lenha na Cabana do Lenhador' : isPit(workplace) ? `Tirando ${PIT_GOODS[workplace.type].name} ${workPlaceName(workplace)}` : `Indo trabalhar ${workPlaceName(workplace)}`) : home ? 'Voltando pra casa' : job ? 'Voltando pro casarão' : 'À toa, sem fazenda pra trabalhar';
    const target = actor.workTrip ? home : workplace;
    if (target && travelToMap(actor, target.mapId || 'city', target.mapSet || actor.mapSet || 1)) {
      actor.headingToWork = !!workplace && !actor.workTrip;
      actor.task = actor.workTrip ? 'Voltando para casa' : `Indo trabalhar ${workPlaceName(workplace)}`;
      return;
    }
    if (target && buildingMapId(target) === 'wilds') { actor.route = []; actor.finalPoint = { x: target.x, y: Math.min(198, target.y + 1.2) }; }
    else if (target) routeToPoint(actor, target);
    else actor.finalPoint = null;
    actor.headingToWork = !!workplace;
    actor.workTrip = !actor.workTrip;
    return;
  }
  if (heroFoodStep(actor)) return;
  if (actor.remains) { carryRemainsStep(actor); return; }
  const current = actor.bountyId ? (state.bounties || []).find(bounty => bounty.id === actor.bountyId && String(bounty.takenBy) === String(actor.id)) : null;
  if (current) { bountyStep(actor, current); return; }
  actor.bountyId = null;
  if (manorHeroRoutine(actor)) return;
  if (resumeHeroFoodTrip(actor)) return;
  if (heroIncomeStep(actor) || heroPaidServiceStep(actor)) return;
  if (actor.workshopLoot) {
    if (travelToMap(actor, 'city', actor.mapSet || 1)) return;
    const store = nearestStorage(actor);
    if (!isAt(actor, store)) { walkTo(actor, store); return; }
    if (depositWorkshopLoad(actor.workshopLoot)) actor.workshopLoot = null;
    else { actor.task = 'Esperando espaço no depósito para o saque'; actor.wait = 5; }
    return;
  }
  if (remainsPileStep(actor)) return;
  if (heroHerbStep(actor)) return;
  if (heroCanHunt(actor)) {
    // Arqueiros caçam no campo perto da cidade: a presa mais próxima vira alvo e o combate faz o resto.
    const prey = pendingGroundMeat() < 3
      ? (state.bandits || []).filter(item => item.alive && item.className === 'Wildlife' && (item.mapId || 'city') === (actor.mapId || 'city') && (item.mapSet || 1) === (actor.mapSet || 1))
        .sort((a, b) => distanceTo(actor, a) - distanceTo(actor, b))[0]
      : null;
    actor.hungerHunt = prey?.id || null;
    if (prey) actor.task = 'Caçando perto da cidade';
  }
  if ((actor.mapId || 'city') !== 'city') { actor.task = 'Voltando dos Wilds'; travelToMap(actor, 'city', actor.mapSet || 1); return; }
  if (tavernPause(actor)) return;
  const offer = considerBounties(actor);
  if (offer) { bountyStep(actor, offer); return; }
  const patrol = PATROLS[actor.className] || PATROLS.other;
  let destination = patrol[(actor.patrolIndex || 0) % patrol.length];
  actor.patrolIndex = (actor.patrolIndex || 0) + 1;
  if (destination === nearestNode(actor)) {
    destination = patrol[actor.patrolIndex % patrol.length];
    actor.patrolIndex++;
  }
  routeActor(actor, destination);
}

let lastActorFrame = 0;
let actorMovementErrorReported = false;
function reportActorMovementError(error) {
  if (actorMovementErrorReported) return;
  actorMovementErrorReported = true;
  console.error('Falha isolada no ciclo de movimento dos personagens:', error);
  const line = $('#event-line');
  if (line) line.textContent = 'Um personagem teve um erro de movimento; os camponeses seguem por uma rota de recuperação.';
}
function animateActors(now) {
  if (!game.running) { lastActorFrame = now; return; }
  const delta = Math.min(0.05, lastActorFrame ? (now - lastActorFrame) / 1000 : 0) * state.speed;
  lastActorFrame = now;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  [...state.heroes, ...state.workers].filter(actor => actor.alive).forEach(actor => {
    try {
    if (actor.className !== 'Peasant' && !isSpiderWebbed(actor) && window.Monarch?.chargeStep(actor, delta, reducedMotion)) return;
    if (actor.className === 'Peasant' ? (peasantHuntStep(actor, delta, reducedMotion) || peasantDefenseStep(actor, delta, reducedMotion)) : heroCombatStep(actor, delta, reducedMotion)) return;
    if (isSpiderWebbed(actor)) { animateWalk(actor, false, delta, reducedMotion); return; }
    const construction = actor.className === 'Peasant' && actor.buildSite != null
      ? buildSiteOf(actor)
      : null;
    if (construction) {
      const spot = buildSpot(construction);
      if (Math.hypot(actor.x - spot.x, actor.y - spot.y) < 1.5) {
        actor.actionClock = (actor.action === 'build' ? actor.actionClock || 0 : 0) + delta;
        actor.action = 'build';
        actor.frame = reducedMotion && actor.className !== 'Peasant' ? 0 : Math.floor(actor.actionClock * 5) % 4;
        return;
      }
    }
    if (actor.wait > 0) {
      actor.wait = Math.max(0, actor.wait - delta);
      if (guildHeroArt(actor) && !(actor.actionTime > 0)) { animateIdle(actor, delta, reducedMotion); return; }
      actor.action = actor.actionTime > 0 ? (actor.className === 'Peasant' ? (actor.pickupAnim ? 'collect' : 'work') : 'action') : 'walk';
      if (actor.actionTime > 0) actor.actionTime = Math.max(0, actor.actionTime - delta);
      if (actor.actionTime <= 0) actor.pickupAnim = false;
      actor.actionClock = (actor.actionClock || 0) + delta;
      actor.frame = ['action', 'collect', 'work'].includes(actor.action) && (!reducedMotion || actor.className === 'Peasant') ? Math.floor(actor.actionClock * 5) % 4 : 0;
      return;
    }
    if (!actor.route) actor.route = [];
    if (!actor.route.length && !actor.finalPoint) nextActorGoal(actor);
    let remaining = (actor.className === 'Peasant' ? 3.1 : 4.2) * (1 + gearBonus(actor, 'speed')) * (actor.className === 'Peasant' && actor.handcart && actor.carrying ? 1.5 : 1) * delta * (window.Monarch?.moveMul(actor) ?? 1);
    let moved = false;
    while (remaining > 0 && (actor.route.length || actor.finalPoint)) {
      const onTrail = actor.route.length > 0;
      const lane = onTrail ? laneOffset(actor) : null;
      const routeTarget = onTrail ? { x: PATH_NODES[actor.route[0]].x + lane.x, y: Math.min(198, PATH_NODES[actor.route[0]].y + lane.y) } : actor.finalPoint;
      const routeKey = routeTarget ? `${Math.round(routeTarget.x * 2)}:${Math.round(routeTarget.y * 2)}` : '';
      if (actor.terrainRoute?.length && actor.terrainRouteKey !== routeKey) actor.terrainRoute = null;
      const onTerrainRoute = actor.terrainRoute?.length > 0;
      const node = onTerrainRoute ? actor.terrainRoute[0] : routeTarget;
      const waypoint = siegePassage(actor, node, remaining);
      const dx = waypoint.x - actor.x, dy = waypoint.y - actor.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 0.001 && waypoint !== node) break;
      if (distance < 0.001) {
        if (onTerrainRoute) { actor.terrainRoute.shift(); if (!actor.terrainRoute.length) actor.terrainRoute = null; }
        else if (onTrail) actor.route.shift(); else actor.finalPoint = null;
        continue;
      }
      actor.facing = dy < -0.2 ? 'back' : dy > 0.2 ? 'front' : (actor.facing || 'front');
      if (Math.abs(dx) > 0.2) actor.side = dx < 0 ? 'left' : 'right';
      const step = Math.min(distance, remaining);
      const nextX = actor.x + dx / distance * step;
      const nextY = actor.y + dy / distance * step;
      if (movementBlockedByTerrain(actor, actor.x, actor.y, nextX, nextY)) {
        const detour = terrainPath(actor, routeTarget);
        if (detour.length > 1) {
          actor.terrainRoute = detour;
          actor.terrainRouteKey = routeKey;
          break;
        }
        if (detour.length === 1 && Math.hypot(actor.x - routeTarget.x, (actor.y - routeTarget.y) * Y_TO_X_SCALE) < 1.6) {
          if (onTrail) actor.route.shift(); else actor.finalPoint = null;
          continue;
        }
        actor.route = [];
        actor.finalPoint = null;
        actor.goal = null;
        actor.terrainRoute = null;
        if (actor.profession === 'fisher') actor.fishingBank = null;
        actor.wait = 0.5;
        break;
      }
      actor.x = nextX;
      actor.y = nextY;
      remaining -= step;
      moved = true;
      if (waypoint !== node) break;
      if (step >= distance - 0.001) {
        actor.x = node.x; actor.y = node.y;
        if (onTerrainRoute) { actor.terrainRoute.shift(); if (!actor.terrainRoute.length) actor.terrainRoute = null; }
        else if (onTrail) actor.route.shift(); else actor.finalPoint = null;
        if (!actor.route.length && !actor.finalPoint) {
          // Quem trabalha tem ritmo fixo; quem só anda para um tempo diferente a cada vez, para ninguém andar em fila sincronizada.
          actor.wait = actor.className === 'Peasant' ? (actor.headingToWork ? 2.3 / taskSpeed(actor, workplaceOf(actor)) : 1.8 + Math.random() * 3) : 1.2;
          if (actor.className === 'Peasant' && actor.headingToWork && isPit(workplaceOf(actor))) gainTrade(actor, workplaceOf(actor).type);
          if (actor.className === 'Peasant' && actor.headingToWork) { actor.actionTime = actor.wait; actor.actionClock = 0; gainActorXp(actor, 13); actor.headingToWork = false; }
          actor.goal = null;
        }
      }
    }
    if (!moved && guildHeroArt(actor)) animateIdle(actor, delta, reducedMotion);
    else animateWalk(actor, moved, delta, reducedMotion);
    } catch (error) {
      actor.route = [];
      actor.terrainRoute = null;
      actor.wait = 0;
      actor.goal = null;
      if (actor.className === 'Peasant') {
        // Keep a failed peasant AI from freezing the visible villager in place.
        // Walk to the next connected road node; normal job logic resumes there.
        const node = PATH_NODES[nearestNode(actor)];
        const next = node?.links?.[0];
        actor.finalPoint = next == null ? null : { x: PATH_NODES[next].x, y: PATH_NODES[next].y };
      } else {
        actor.finalPoint = null;
      }
      reportActorMovementError(error);
    }
  });
  nekomataDeaths.forEach(actor => { actor.nekoDeathClock += delta; });
  nekomataDeaths = nekomataDeaths.filter(actor => actor.nekoDeathClock < NEKOMATA_FRAME_MS.death * 36 / 1000);
  (state.bandits || []).filter(bandit => bandit.alive).forEach(bandit => {
    if (bandit.kind === 'nekomata') {
      bandit.nekoIdleClock = (bandit.nekoIdleClock || 0) + delta;
      if (bandit.nekoHitClock != null) {
        bandit.nekoHitClock += delta;
        if (bandit.nekoHitClock >= NEKOMATA_FRAME_MS.hit * 36 / 1000) bandit.nekoHitClock = null;
      }
    }
    // Atordoado, derrubado, empurrado ou convertido pelo Monarca: quem decide o passo é ele.
    try {
      if (!isWildlife(bandit) && window.Monarch?.enemyStep(bandit, delta, reducedMotion)) return;
      if (isWildlife(bandit)) { wildlifeStep(bandit, delta, reducedMotion); return; }
      (bandit.className === 'Monster' ? monsterStep : banditStep)(bandit, delta, reducedMotion);
    } catch (error) {
      bandit.route = [];
      bandit.finalPoint = null;
      bandit.wait = 0;
      reportActorMovementError(error);
    }
  });
  try { window.Monarch?.step(delta, reducedMotion); } catch (error) { reportActorMovementError(error); }
  try { renderHeroes(); } catch (error) { reportActorMovementError(error); }
}

function tick() {
  if (!game.running) return;
  grantStartingStock(state);
  state.ticks++;
  state.playSeconds = (state.playSeconds || 0) + 1;
  if (state.playSeconds % 900 === 0 && Math.random() < 0.15) spawnRandomNekomata();
  if (options.autosave && state.playSeconds % (options.autosave * 60) === 0) writeSave(game.slot);
  if (state.ticks % 10 === 1 && planAutomaticProduction()) renderSites();
  const r = rates();
  const productionTime = state.speed * manorBonusMultiplier('administration');
  feedWorkers(state.speed, productionTime);
  // Não refaz com uma lista aberta ou o mouse em cima de um controle: a escolha da vaga não pode ser engolida.
  if (!$('#inventory-layer').hidden && manorWindowView === 'inventory' && state.ticks % 5 === 0 && !document.querySelector('#inventory-content :is(select:focus, select:hover, button:hover)')) renderManorInventory();
  progressConstruction(state.speed);
  advanceManorProjects(state.speed);
  advanceManorVisits(state.speed);
  state.grain = totalFood();
  if ((state.tab === 'food' || state.tab === 'market') && !document.querySelector('#panel-view :is(button:hover, select:hover, select:focus)')) renderPanel({ keepInspector: true });
  if (state.tab === 'heroes' && state.ticks % 5 === 0 && !document.querySelector('#panel-view :is(button:hover, button:focus)')) renderPanel({ keepInspector: true });
  if (state.tab === 'economy' && state.ticks % 10 === 0 && !document.querySelector('#panel-view button:hover, #panel-view input:focus, #panel-view details[open]')) renderPanel({ keepInspector: true });
  state.timber += r.timber * state.speed;
  state.stone = (state.stone || 0) + r.stone * state.speed;
  state.marble = (state.marble || 0) + r.marble * state.speed;
  advanceMines(productionTime);
  processMetalworks(productionTime);
  processMilitaryIndustries(productionTime);
  if (state.selectedSite != null && state.buildings.some(building => building.site === state.selectedSite && (building.type === 'blacksmith' || militaryLevel(building) || SIEGE_DEPLOYMENTS[building.type]))
      && !document.querySelector('#site-inspector :is(button:hover, select:hover, select:focus)')) renderInspector();
  accrueTavern(state.speed);
  if (state.minutes % 60 < state.speed) {
    if (state.heroes.some(hero => hero.alive && heroSatiety(hero) <= HERO_NEEDS.seekAt)) prepareTavernMeals();
    prepareHeroMedicine();
    shopAtArmory(); shopAtMarket(); processDemands(); processBounties(); flushTavernSales(); ensureCollector(); syncTaxOffices();
  }
  for (let minute = 0; minute < state.speed; minute++) {
    state.minutes++;
    advanceHeroNeeds(1);
  }
  if (state.nextCollectorAt != null) {
    ensureCollector();
    syncTaxOffices();
  }
  advanceForests();
  const prevHour = Math.floor((state.minutes - state.speed) / 60);
  const currentHour = Math.floor(state.minutes / 60);
  const elapsedHours = currentHour - prevHour;
  if (elapsedHours > 0) {
    FISHING_SPOTS.forEach(spot => { state.fishingStock[spot.site] = Math.min(FISHING_CAP, fishingStock(spot) + FISHING_RECOVERY * elapsedHours); });
    populationArrival(elapsedHours, currentHour, prevHour);
  }
  if (selectedFishingSpotId != null && !document.querySelector('#site-inspector :is(button:hover, button:focus)')) renderInspector();
  if (Math.floor((state.minutes - WAGE_MINUTE) / 1440) > Math.floor((state.minutes - state.speed - WAGE_MINUTE) / 1440)) payWages();
  if (Math.floor(state.minutes / 1440) > Math.floor((state.minutes - state.speed) / 1440)) {
    gainHeirXp(40); collectTaxes();
    if (Math.floor(state.minutes / 1440) % DAYS_PER_WEEK === 0) applyWeeklyMood();
    if (Math.floor(state.minutes / 1440) % DAYS_PER_YEAR === 0) newYear();
  }
  // Heróis ganham experiência só em combate (golpes e curas). Aqui chegam os bandos e todos se recuperam.
  combatTick(state.speed);
  processGoldPiles();
  const minuteOfDay = state.minutes % 1440;
  if (minuteOfDay >= 1200 && minuteOfDay - state.speed < 1200) say(NIGHT_MSG[Math.floor(state.minutes / 1440) % NIGHT_MSG.length]);
  updateHud();
}

// ==========================================================================
// Herdeiros: cinco casas de Mordavia, um herdeiro e uma herdeira em cada.
// ==========================================================================
const HOUSES = {
  vaelmont: { name: 'Casa Vaelmont', motto: 'O sangue é velho. A dívida, mais ainda.', colors: ['#6b1717', '#151313'], ink: '#e9cf9a', pattern: 'pale', letter: 'V',
    about: 'Nobreza antiga, castelo hipotecado e um retrato de família que ninguém tem coragem de tirar da parede.' },
  grenholt: { name: 'Casa Grenholt', motto: 'Quem uiva por último uiva sozinho.', colors: ['#6a7076', '#1e2328'], ink: '#f1e6cf', pattern: 'fess', letter: 'G',
    about: 'Caçadores de lobo das montanhas. Dizem que há lobo no sangue deles. Eles não negam.' },
  montalvo: { name: 'Casa Montalvo', motto: 'Tudo tem preço. Inclusive o luto.', colors: ['#21412a', '#b48c3c'], ink: '#f4e3b0', pattern: 'bend', letter: 'M',
    about: 'Mercadores de sal, de grão e de dívidas alheias. Ficaram ricos e faliram tantas vezes que perderam a conta.' },
  salazar: { name: 'Casa Salazar', motto: 'A chama recorda o sangue.', colors: ['#7a2d1d', '#c19a4a'], ink: '#f4e3b0', pattern: 'quarterly', letter: 'S',
    about: 'Uma linhagem ibérica antiga, moldada por séculos de encontros entre povos latinos, ibéricos e norte-africanos do Mediterrâneo.' },
  lucerna: { name: 'Casa Lucerna', motto: 'Enterramos todo mundo. Um dia, a gente também.', colors: ['#3d2549', '#d9cfb6'], ink: '#2a1a31', pattern: 'chevron', letter: 'L',
    about: 'Coveiros, carpideiras e padres de aluguel. Nenhuma família de Mordavia conhece tantos mortos pelo nome.' },
  kastrell: { name: 'Casa Kastrell', motto: 'Prontos pra guerra. A guerra é que se atrasou.', colors: ['#1e2f50', '#8d939d'], ink: '#efe6d2', pattern: 'quarterly', letter: 'K',
    about: 'Família de soldados que treina para uma guerra que nunca chega. Os duelos entre primos ajudam a passar o tempo.' },
};

const HEIRS = [
  { id: 'radu', name: 'Lucien Vaelmont', house: 'vaelmont', gender: 'm', age: 19, tie: 'Sobrinho do falecido.', about: 'Vendeu o cavalo pra pagar o funeral do cavalo. Ainda acha que foi um bom negócio.' },
  { id: 'costel', name: 'Bran Grenholt', house: 'grenholt', gender: 'm', age: 20, tie: 'Primo, por um casamento que ninguém aprovou.', about: 'Caça lobos desde os doze. Os lobos caçam ele de volta. Empate técnico.' },
  { id: 'mircea', name: 'Teodoro Montalvo', house: 'montalvo', gender: 'm', age: 22, tie: 'Credor do falecido. Também é parente.', about: 'Sabe o preço de tudo. O valor, ele cobra à parte.' },
  { id: 'toma', name: 'Inácio Lucerna', house: 'lucerna', gender: 'm', age: 21, tie: 'Enterrou o falecido. E o pai dele.', about: 'Coveiro de terceira geração. Os clientes nunca reclamam.' },
  { id: 'petru', name: 'Darian Kastrell', house: 'kastrell', gender: 'm', age: 18, tie: 'Afilhado do falecido.', about: 'Treinado pra guerra desde criança. A guerra nunca veio buscar ele.' },
  { id: 'ileana', name: 'Odette Vaelmont', house: 'vaelmont', gender: 'f', age: 17, tie: 'Sobrinha do falecido.', about: 'Herdou o orgulho da família. Só o orgulho. O resto foi penhorado.' },
  { id: 'doina', name: 'Wren Grenholt', house: 'grenholt', gender: 'f', age: 16, tie: 'Prima distante. A uma distância segura.', about: 'Uiva na lua cheia. Jura que é canto.' },
  { id: 'viorica', name: 'Lavinia Montalvo', house: 'montalvo', gender: 'f', age: 18, tie: 'Viúva do sobrinho do falecido.', about: 'Já faliu três vezes. Na prática, é uma especialista.' },
  { id: 'zoia', name: 'Amara Lucerna', house: 'lucerna', gender: 'f', age: 17, tie: 'Parente, segundo os mortos.', about: 'Conversa com os mortos. Eles respondem mais que os vivos.' },
  { id: 'anca', name: 'Rowena Kastrell', house: 'kastrell', gender: 'f', age: 16, tie: 'Neta do irmão do falecido.', about: 'Duelou com metade da corte. A outra metade foi embora do reino.' },
  { id: 'isabel-salazar', name: 'Isabel Salazar', house: 'salazar', gender: 'f', age: 21, tie: 'Descendente do mesmo ramo antigo da família Salazar.', about: 'Aprendeu que a elegância também é uma armadura — e que uma família sobrevive melhor quando sabe mudar sem esquecer de onde veio.' },
  { id: 'afonso-salazar', name: 'Afonso Salazar', house: 'salazar', gender: 'm', age: 21, tie: 'Herdeiro de um ramo antigo da Casa Salazar.', about: 'Criado entre os salões da corte, aprendeu cedo que nome, presença e lealdade também decidem disputas.' },
  // Os nobres das casas também podem herdar. Os retratos deles ficam em noble-portraits-v01.
  { id: 'anselm', name: 'Anselm Grenholt', house: 'grenholt', gender: 'm', age: 21, portrait: 'noble-portraits-v01/grenholt', tie: 'Caçador-Mor das Montanhas. Primo do falecido, pelo lado dos lobos.', about: 'Os cães dele comem melhor que os camponeses. Ele acha justo: os cães trabalham mais.' },
  { id: 'ottokar', name: 'Ottokar Lucerna', house: 'lucerna', gender: 'm', age: 22, portrait: 'noble-portraits-v01/lucerna', tie: 'Padre-Conde. Rezou a missa do falecido e leu o testamento na mesma tarde.', about: 'Mede a porta de quem visita. Pra saber se o caixão passa.' },
  { id: 'severina', name: 'Severina Montalvo', house: 'montalvo', gender: 'f', age: 20, portrait: 'noble-portraits-v01/montalvo', tie: 'Credora do falecido. Veio cobrar e saiu com a herança.', about: 'Anota tudo num livro de capa vermelha. Seu nome já está lá, sublinhado duas vezes.' },
  { id: 'ilka', name: 'Ilka Kastrell', house: 'kastrell', gender: 'f', age: 19, portrait: 'noble-portraits-v01/kastrell', tie: 'Baronesa e marechal de uma guerra que nunca veio.', about: 'Abastece um exército há anos pra uma guerra que não chega. Desta vez, jura ela, vem.' },
  { id: 'brunhilde', name: 'Brunhilde Vaelmont', house: 'vaelmont', gender: 'f', age: 18, portrait: 'noble-portraits-v01/vaelmont', tie: 'Tia-avó do falecido. A idade verdadeira dela é segredo de família.', about: 'Ninguém sobrevive ao chá dela por muito tempo. Ela jura que é a receita da família.' },
  { id: 'godefroy-vaelmont', name: 'Godefroy Vaelmont', house: 'vaelmont', gender: 'm', age: 20, tie: 'Herdeiro de um ramo cortesão da Casa Vaelmont.', about: 'Aprendeu que um brasão abre portas; a dívida da família costuma fechá-las.' },
  { id: 'henri-kastrell', name: 'Henri Kastrell', house: 'kastrell', gender: 'm', age: 21, tie: 'Segundo filho de uma linhagem nobre da Casa Kastrell.', about: 'Prefere tratados a torneios, embora vista ambos com o mesmo cuidado.' },
  { id: 'eleonore-grenholt', name: 'Éléonore Grenholt', house: 'grenholt', gender: 'f', age: 20, tie: 'Herdeira de um ramo antigo da Casa Grenholt.', about: 'Combina graça cortesã e determinação; até os rivais lembram de sua presença.' },
  { id: 'adelaide-vaelmont', name: 'Adélaïde Vaelmont', house: 'vaelmont', gender: 'f', age: 20, tie: 'Herdeira de um ramo cortesão da Casa Vaelmont.', about: 'Conhece os códigos da corte e sabe quando um sorriso vale mais do que um brasão.' },
  { id: 'gautier-lucerna', name: 'Gautier Lucerna', house: 'lucerna', gender: 'm', age: 22, tie: 'Herdeiro de um ramo menor da Casa Lucerna.', about: 'Seu nariz já foi assunto em três banquetes; os contratos que lê, esses ninguém esquece.' },
];
const heirById = id => HEIRS.find(heir => heir.id === id) || null;

// Brasão da casa, desenhado em SVG (escudo com divisão heráldica e a inicial da casa).
function crestSVG(houseId, size = 64) {
  const h = HOUSES[houseId];
  if (!h) return '';
  const [a, b] = h.colors;
  const shield = 'M4 4H60V34C60 54 46 66 32 72C18 66 4 54 4 34Z';
  const fields = {
    pale: `<rect x="0" y="0" width="32" height="76" fill="${a}"/><rect x="32" y="0" width="32" height="76" fill="${b}"/>`,
    fess: `<rect x="0" y="0" width="64" height="30" fill="${a}"/><rect x="0" y="30" width="64" height="46" fill="${b}"/>`,
    bend: `<rect x="0" y="0" width="64" height="76" fill="${a}"/><path d="M-6 8L8 -6L74 60L60 74Z" fill="${b}"/>`,
    chevron: `<rect x="0" y="0" width="64" height="76" fill="${a}"/><path d="M4 50L32 24L60 50V62L32 36L4 62Z" fill="${b}"/>`,
    quarterly: `<rect x="0" y="0" width="32" height="34" fill="${a}"/><rect x="32" y="0" width="32" height="34" fill="${b}"/><rect x="0" y="34" width="32" height="42" fill="${b}"/><rect x="32" y="34" width="32" height="42" fill="${a}"/>`,
  };
  const clip = `crest-${houseId}-${Math.random().toString(36).slice(2, 7)}`;
  return `<svg class="crest" width="${size}" height="${Math.round(size * 76 / 64)}" viewBox="0 0 64 76" aria-hidden="true">
    <defs><clipPath id="${clip}"><path d="${shield}"/></clipPath></defs>
    <g clip-path="url(#${clip})">${fields[h.pattern]}</g>
    <path d="${shield}" fill="none" stroke="#c9a464" stroke-width="2.4"/>
    <path d="${shield}" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="1" transform="translate(0 1)"/>
    <text x="32" y="44" text-anchor="middle" font-family="'Pirata One', Georgia, serif" font-size="30" fill="${h.ink}" stroke="#000" stroke-opacity=".35" stroke-width=".8">${h.letter}</text>
  </svg>`;
}

// Nível do herdeiro (1 a 30) e experiência.
const HEIR_MAX_LEVEL = 30;
// Mesma tabela do Ember Ashes (expToLevel): experiência para passar do nível atual ao próximo.
const xpToNext = level => { const c = Math.max(1, Math.min(HEIR_MAX_LEVEL - 1, level)); return c >= 28 ? 600 : c >= 23 ? 500 : c >= 18 ? 400 : c >= 13 ? 300 : c >= 8 ? 225 : c >= 3 ? 150 : 100; };
const LEVEL_MSG = [
  n => `${n} subiu de nível. Ninguém notou.`,
  n => `${n} subiu de nível. A família mandou parabéns e uma conta.`,
  n => `${n} subiu de nível. Os credores também.`,
  n => `${n} subiu de nível. A fazenda continua do mesmo jeito.`,
];
function gainHeirXp(amount) {
  if (!state.heir || state.heirLevel >= HEIR_MAX_LEVEL) return;
  state.heirXp += amount;
  let gainedLevels = 0;
  while (state.heirLevel < HEIR_MAX_LEVEL && state.heirXp >= xpToNext(state.heirLevel)) {
    state.heirXp -= xpToNext(state.heirLevel);
    state.heirLevel++;
    state.heirAttributePoints = (state.heirAttributePoints || 0) + 6;
    gainedLevels++;
  }
  if (state.heirLevel >= HEIR_MAX_LEVEL) state.heirXp = 0;
  const heir = heirById(state.heir);
  if (gainedLevels && heir) say(`${pick(LEVEL_MSG)(heir.name.split(' ')[0])} Nível ${state.heirLevel}: +${gainedLevels * 6} pontos para distribuir na ficha.`);
}

// Equipamento básico do herdeiro, com ícones provisórios em pixel art (12 x 12).
const PIXEL_COLORS = {
  k: '#1a1410', g: '#d6a94a', G: '#f2d27a', d: '#8a6420', w: '#7a4b26', W: '#a8703c', r: '#7c1f1a', R: '#b8382c',
  b: '#2f5f9a', B: '#7fb2e6', s: '#9aa0a6', S: '#d8dde2', c: '#b0642e', C: '#e09056', o: '#d8cfb6', O: '#a89c80', x: '#3c9a5a',
};
const RING = ['............', '.....kk.....', '....kxxk....', '....kxxk....', '...kcCCck...', '..kcckkcck..', '.kck....kck.', '.kck....kck.', '.kck....kck.', '..kcckkcck..', '...kcccck...', '....kkkk....'];
const PIXEL_ART = {
  scepter: ['.........kk.', '........kRRk', '........kRRk', '.......kgkk.', '......kgk...', '.....kwk....', '....kwk.....', '...kwk......', '..kwk.......', '.kgk........', 'kgk.........', '.k..........'],
  orb: ['.....kk.....', '....kggk....', '.....kk.....', '...kkkkkk...', '..kbBbbbbk..', '.kbBbbbbbbk.', '.kggggggggk.', '.kbbbbbbbbk.', '.kbbbbbbbbk.', '..kbbbbbbk..', '...kkkkkk...', '............'],
  mantle: ['....kkkk....', '...kgRRgk...', '..kRRggRRk..', '..kRRRRRRk..', '.kRRrRRrRRk.', '.kRrRRRRrRk.', '.kRrRRRRrRk.', 'kRrRRRRRRrRk', 'kRrRRRRRRrRk', 'krRRRRRRRRrk', 'krrRrRRrRrrk', 'kkkkkkkkkkkk'],
  crown: ['............', '.k...kk...k.', 'kSk.kSSk.kSk', 'kSk.kSSk.kSk', 'kSSkSSSSkSSk', 'kSSSSSSSSSSk', 'ksRssbbssRsk', 'kSSSSSSSSSSk', 'kssssssssssk', '.kkkkkkkkkk.', '............', '............'],
  medallion: ['.k........k.', '.kk......kk.', '..kk....kk..', '...kk..kk...', '....kkkk....', '...kggggk...', '..kgGggggk..', '..kgggrggk..', '..kggrrggk..', '..kgggggdk..', '...kddddk...', '....kkkk....'],
  ringCopper: RING,
  ringBone: RING.map(row => row.replace(/c/g, 'o').replace(/C/g, 'O').replace(/x/g, 'R')),
};
PIXEL_ART.coin = ['....kkkk....', '..kkGGGgkk..', '.kGGgggggdk.', '.kGgkkkkgdk.', 'kGgkggggkgdk', 'kGgkgGggkgdk', 'kggkggggkgdk', 'kggkggggkddk', '.kgdkkkkddk.', '.kddddddddk.', '..kkddddkk..', '....kkkk....'];
PIXEL_ART.logs = ['............', '............', '.kkkkkkkkkk.', 'kwWwwWwwwkWk', 'kwwwwwwWwkdk', '.kkkkkkkkkk.', '.kkkkkkkkkk.', 'kwwWwwwwWkWk', 'kwwwwWwwwkdk', '.kkkkkkkkkk.', '............', '............'];

// Custo com ícones: moeda para ouro, lenha para madeira.
function costHTML(gold, wood, stone = 0) {
  const ico = name => pixelIcon(name, 14).replace('class="pixel-icon"', 'class="pixel-icon cost-ico"');
  const stoneIcon = '<img class="pixel-icon cost-ico" src="public/art/icon-stone-photo-v01.png" width="14" height="14" alt="" aria-hidden="true">';
  return `<span class="cost-pair"><span class="cost-item" title="${gold} de ouro">${ico('coin')}${gold}</span><span class="cost-item" title="${wood} de madeira">${ico('logs')}${wood}</span>${stone ? `<span class="cost-item" title="${stone} de Pedra de Construção">${stoneIcon}${stone}</span>` : ''}</span>`;
}

function pixelIcon(name, size = 48) {
  if (!PIXEL_ART[name]) return '';
  const asset = { ringCopper: 'ring-copper', ringBone: 'ring-bone' }[name] || name;
  return `<img class="pixel-icon" src="public/art/icon-${asset}-photo-v01.png" width="${size}" height="${size}" alt="" aria-hidden="true" decoding="async">`;
}

const EQUIP_SLOTS = [
  { slot: 'scepter', label: 'Cetro' }, { slot: 'orb', label: 'Globo' }, { slot: 'mantle', label: 'Manto' }, { slot: 'crown', label: 'Coroa' },
  { slot: 'medallion', label: 'Medalhão' }, { slot: 'ring1', label: 'Anel I' }, { slot: 'ring2', label: 'Anel II' },
];
const ITEMS = {
  pineScepter: { name: 'Cetro de Pinho', slot: 'scepter', tier: 1, price: 0, bonus: {}, icon: 'scepter', about: 'Pintado de dourado. A tinta descasca quando você aponta pra alguém.' },
  crackedOrb: { name: 'Globo Rachado', slot: 'orb', tier: 1, price: 0, bonus: {}, icon: 'orb', about: 'Representa o mundo. A rachadura também.' },
  wornMantle: { name: 'Manto Puído', slot: 'mantle', tier: 1, price: 0, bonus: {}, icon: 'mantle', about: 'Era vermelho real. Hoje é vermelho tanto faz.' },
  tinCrown: { name: 'Coroa de Lata', slot: 'crown', tier: 1, price: 0, bonus: {}, icon: 'crown', about: 'Brilha bem de longe. De perto, faz barulho.' },
  familyMedallion: { name: 'Medalhão da Família', slot: 'medallion', tier: 1, price: 0, bonus: {}, icon: 'medallion', about: 'Tem o brasão da casa na frente e o nome de um credor atrás.' },
  copperRing: { name: 'Anel de Cobre', slot: 'ring', tier: 1, price: 0, bonus: {}, icon: 'ringCopper', about: 'Deixa o dedo verde. Nobreza tem seu preço.' },
  boneRing: { name: 'Anel de Osso', slot: 'ring', tier: 1, price: 0, bonus: {}, icon: 'ringBone', about: 'Ninguém sabe de quem é o osso. Melhor assim.' },
};
function BASIC_EQUIPMENT() { return { scepter: 'pineScepter', orb: 'crackedOrb', mantle: 'wornMantle', crown: 'tinCrown', medallion: 'familyMedallion', ring1: 'copperRing', ring2: 'boneRing' }; }

// Equipamento do monarca: 10 tiers por peça. O tier 1 é o que veio com a herança; os outros
// se compram no Arsenal com o ouro do cofre, e cada nível do Arsenal libera até o seu tierCap.
// Bônus: atributo principal +2 por tier acima do 1, secundário +1 (Mana vale o triplo).
const MONARCH_TIER_PRICE = [0, 18, 35, 65, 100, 150, 210, 295, 405, 560];
const MONARCH_LINES = {
  scepter: { icon: 'scepter', main: 'MAG', side: 'CHA', items: [
    ['ashScepter', 'Cetro de Freixo', 'Não é ouro, mas aponta igual.'],
    ['oldBronzeScepter', 'Cetro de Bronze Velho', 'Herdado de um prefeito que sumiu.'],
    ['villageJudgeScepter', 'Cetro do Juiz de Aldeia', 'Já condenou três galinhas e um primo.'],
    ['beatenSilverScepter', 'Cetro de Prata Batida', 'A prata é verdadeira. O brasão, discutível.'],
    ['mourningValeScepter', 'Cetro do Vale do Luto', 'Os camponeses abaixam a cabeça. Por hábito.'],
    ['onyxScepter', 'Cetro de Ônix', 'Pesa na mão e na consciência.'],
    ['baronScepter', 'Cetro do Barão', 'Um barão morreu segurando. Não soltou fácil.'],
    ['ashenScepter', 'Cetro das Cinzas', 'Esquenta quando alguém mente. Vive quente.'],
    ['forgottenKingScepter', 'Cetro do Rei Esquecido', 'Mordavia já teve um rei. Ninguém lembra o nome, só o cetro.'],
  ] },
  orb: { icon: 'orb', main: 'INT', side: 'WIS', items: [
    ['blownGlassOrb', 'Globo de Vidro Soprado', 'Mostra o mundo. Embaçado, como ele é.'],
    ['brassOrb', 'Globo de Latão', 'Gira. Ninguém sabe pra quê.'],
    ['cartographerOrb', 'Globo do Cartógrafo', 'Tem o mapa da região. Com erros de propósito.'],
    ['silverOrb', 'Globo de Prata', 'Reflete o rosto do dono. Melhor não olhar muito.'],
    ['rockCrystalOrb', 'Globo de Cristal de Rocha', 'Prevê o tempo. Sempre chuva.'],
    ['astrologerOrb', 'Globo do Astrólogo', 'As estrelas dizem que você vai pagar caro por ele.'],
    ['blackAmberOrb', 'Globo de Âmbar Negro', 'Tem um inseto dentro. Ele pisca.'],
    ['livingAshOrb', 'Globo das Cinzas Vivas', 'A fumaça lá dentro forma nomes de devedores.'],
    ['wholeWorldOrb', 'Globo do Mundo Inteiro', 'Contém Mordavia inteira. Ela não sabe.'],
  ] },
  mantle: { icon: 'mantle', main: 'MP', side: 'CHA', items: [
    ['dyedWoolMantle', 'Manto de Lã Tingida', 'Vermelho de beterraba. Desbota na chuva.'],
    ['marketFeltMantle', 'Manto de Feltro do Mercado', 'Comprado de um mercador que jurou que era nobre.'],
    ['wornVelvetMantle', 'Manto de Veludo Gasto', 'Veludo de verdade. Gasto de verdade.'],
    ['foxCollarMantle', 'Manto com Gola de Raposa', 'A raposa ainda tem opinião.'],
    ['fakeErmineMantle', 'Manto de Arminho Falso', 'Coelho pintado. Ninguém tem coragem de dizer.'],
    ['councilMantle', 'Manto do Conselho', 'Usado em reuniões longas. Esconde o cochilo.'],
    ['trueErmineMantle', 'Manto de Arminho Verdadeiro', 'Agora sim. Os coelhos estão aliviados.'],
    ['goldThreadMantle', 'Manto Bordado a Ouro', 'Cada fio de ouro é um imposto de alguém.'],
    ['coronationMantle', 'Manto da Coroação', 'Feito para a coroação de um rei que não veio. Serve em você.'],
  ] },
  crown: { icon: 'crown', main: 'CHA', side: 'WIS', items: [
    ['copperDiadem', 'Diadema de Cobre', 'Fica verde na testa. Lembra de onde você veio.'],
    ['beatenIronCrown', 'Coroa de Ferro Batido', 'O ferreiro bateu com raiva. Dá pra ver.'],
    ['bronzeCrown', 'Coroa de Bronze', 'Brilha o bastante para ser roubada.'],
    ['fineSilverCrown', 'Coroa de Prata Fina', 'Fina demais para guerra. Ótima para jantar.'],
    ['garnetCrown', 'Coroa com Granadas', 'Pedras vermelhas. Dizem que são granadas.'],
    ['valeCrown', 'Coroa do Vale', 'O povo do Vale do Luto reconhece. E reclama.'],
    ['oldGoldCrown', 'Coroa de Ouro Velho', 'Ouro antigo, derretido de outras coroas menos sortudas.'],
    ['ashAndGoldCrown', 'Coroa de Cinzas e Ouro', 'Leve como cinza. Pesada como herança.'],
    ['mordaviaCrown', 'Coroa de Mordavia', 'A verdadeira. Ou a melhor cópia já feita.'],
  ] },
  medallion: { icon: 'medallion', main: 'WIS', side: 'MP', items: [
    ['pewterMedallion', 'Medalhão de Estanho', 'O brasão está ao contrário. Ninguém percebeu ainda.'],
    ['engravedCopperMedallion', 'Medalhão de Cobre Gravado', 'Gravado à mão. A mão tremia.'],
    ['guildMedallion', 'Medalhão da Guilda', 'Abre portas. Algumas.'],
    ['houseSilverMedallion', 'Medalhão de Prata da Casa', 'O brasão certo, desta vez.'],
    ['portraitMedallion', 'Medalhão com Retrato', 'Tem o retrato de uma tia. Ela ainda observa.'],
    ['oathMedallion', 'Medalhão do Juramento', 'Jurado diante de testemunhas. Elas morreram.'],
    ['baronGoldMedallion', 'Medalhão de Ouro do Barão', 'Prova que você é barão. Ou que roubou um.'],
    ['ashMedallion', 'Medalhão das Cinzas', 'Guarda as cinzas de um antepassado. Ele pesa.'],
    ['firstHeirMedallion', 'Medalhão do Primeiro Herdeiro', 'O primeiro dono fundou a casa. O segundo a perdeu.'],
  ] },
  ring: { icon: 'ringCopper', main: 'MAG', side: 'INT', items: [
    ['brassRing', 'Anel de Latão', 'Brilha como ouro por uma semana.'],
    ['carvedBoneRing', 'Anel de Osso Entalhado', 'Entalhado por um coveiro com tempo livre.', 'ringBone'],
    ['plainSilverRing', 'Anel de Prata Lisa', 'Liso. Sem brasão, sem dívida.'],
    ['signetRing', 'Anel de Sinete', 'Sela cartas. As respostas demoram.'],
    ['jadeRing', 'Anel de Jade', 'Jade de verdade, trazido de longe por alguém que não voltou.'],
    ['wolfBoneRing', 'Anel de Osso de Lobo', 'Lobo grande. Dedo pequeno.', 'ringBone'],
    ['rubyGoldRing', 'Anel de Ouro com Rubi', 'O rubi pisca no escuro. Não pergunte.'],
    ['ashRing', 'Anel das Cinzas', 'Morno o tempo todo. Como uma brasa que não apaga.', 'ringBone'],
    ['forgottenKingRing', 'Anel do Rei Esquecido', 'Faz par com o cetro. Os dois esperam alguém.'],
  ] },
};
Object.entries(MONARCH_LINES).forEach(([slot, line]) => line.items.forEach(([id, name, about, icon], i) => {
  const tier = i + 2, step = tier - 1, mana = key => (key === 'MP' ? 3 : 1);
  ITEMS[id] = { name, slot, tier, price: MONARCH_TIER_PRICE[tier - 1], icon: icon || line.icon, about,
    bonus: { [line.main]: 2 * step * mana(line.main), [line.side]: step * mana(line.side) } };
}));
const monarchEquipment = () => state.equipment || (state.equipment = BASIC_EQUIPMENT());
const monarchBonus = key => Object.values(monarchEquipment()).reduce((sum, id) => sum + (ITEMS[id]?.bonus?.[key] || 0), 0);
const monarchBonusText = bonus => Object.entries(bonus).map(([key, value]) => `+${value} ${key}`).join(' ');

// Loja do monarca no Arsenal: uma linha por slot, com o que este Arsenal libera e é melhor que o atual.
function monarchShopHTML(tierCap) {
  const equipped = monarchEquipment();
  const rows = EQUIP_SLOTS.map(({ slot, label }) => {
    const current = ITEMS[equipped[slot]];
    const kind = slot.startsWith('ring') ? 'ring' : slot;
    const options = Object.entries(ITEMS).filter(([, item]) => item.slot === kind && item.tier === (current?.tier || 0) + 1 && item.tier <= tierCap).sort((a, b) => a[1].tier - b[1].tier);
    // Pré-seleciona sempre o próximo tier para a progressão não saltar níveis.
    const pick = (options[0] || [])[0];
    return `<div class="monarch-shop-row"><span class="monarch-shop-slot">${current ? pixelIcon(current.icon, 24) : ''}<span><small>${label}</small><b>${current ? `${current.name} · T${current.tier}` : 'Vazio'}</b></span></span>
      ${options.length ? `<select data-monarch-pick="${slot}" aria-label="Escolher ${label.toLowerCase()}">${options.map(([id, item]) => `<option value="${id}"${id === pick ? ' selected' : ''}>T${item.tier} · ${item.price} ouro · ${item.name} · ${monarchBonusText(item.bonus)}</option>`).join('')}</select>
      <button type="button" class="monarch-buy" data-monarch-buy="${slot}">Comprar</button>` : `<em>${(current?.tier || 0) >= 10 ? 'Melhor que isso não existe' : 'Nada melhor neste nível'}</em>`}</div>`;
  });
  return `<p class="storage-items">O monarca paga com o cofre. A peça antiga vai pro fundo do baú.</p><div class="monarch-shop">${rows.join('')}</div>`;
}

function buyMonarchItem(slot, id) {
  const item = ITEMS[id];
  const current = ITEMS[monarchEquipment()[slot]];
  const kind = slot.startsWith('ring') ? 'ring' : slot;
  if (!item || item.slot !== kind || item.tier !== (current?.tier || 0) + 1) { say('O equipamento só avança para o próximo tier.'); return; }
  if (item.tier > armoryTier()) { say('O Arsenal ainda não vende isso. Melhore o Arsenal.'); return; }
  if (state.gold < item.price) { say(`Falta ouro. ${item.name} custa ${item.price}.`); return; }
  state.gold -= item.price;
  recordSale(openArmory(), item.price, 'equipment', item.name);
  monarchEquipment()[slot] = id;
  say(`${item.name} agora é do monarca. O cofre emagreceu ${item.price}.`);
  updateHud();
  renderPanel();
}

// ==========================================================================
// Equipamento de heróis e camponeses. Cada um compra no Arsenal com a própria bolsa, pela ordem
// de prioridade que acha mais importante; o ouro da venda vai pro cofre do monarca.
// Cada nível do Arsenal libera o teto de tier definido em ARMORY_LEVELS.
// ==========================================================================
const HERO_SLOTS = [
  { slot: 'weapon', label: 'Arma' }, { slot: 'offhand', label: 'Mão secundária' }, { slot: 'head', label: 'Cabeça' }, { slot: 'body', label: 'Armadura' },
  { slot: 'hands', label: 'Mãos' }, { slot: 'feet', label: 'Pés' }, { slot: 'cloak', label: 'Capa' }, { slot: 'amulet', label: 'Amuleto' },
  { slot: 'ring1', label: 'Anel I' }, { slot: 'ring2', label: 'Anel II' },
];
// Usa as classes de arte que existem no catálogo de equipamento.
const PEASANT_SLOTS = [
  { slot: 'tool', label: 'Ferramenta' }, { slot: 'clothes', label: 'Roupa' }, { slot: 'hands', label: 'Mãos' }, { slot: 'feet', label: 'Pés' }, { slot: 'head', label: 'Cabeça' },
];
const MELEE = ['MoonWarden', 'Warrior', 'Lancer', 'Healer'];
const FRONT = ['MoonWarden', 'Warrior', 'Lancer'];
const CASTERS = ['Black Mage', 'Conjurer'];
// bonus: atk, def, mag, hp, dex (heróis) · work (produção, fração), carry (carga extra), speed (passo, fração) (camponeses)
const GEAR = {
  rustySword: { name: 'Espada Enferrujada', slot: 'weapon', tier: 1, price: 10, classes: ['Warrior'], bonus: { atk: 2 }, about: 'A ferrugem também corta. Mais devagar.' },
  warAxe: { name: 'Machado de Guerra', slot: 'weapon', tier: 2, price: 40, classes: ['Warrior', 'MoonWarden'], bonus: { atk: 5 }, about: 'Pesado o bastante pra resolver discussões.' },
  valeGreatsword: { name: 'Montante do Vale', slot: 'weapon', tier: 3, price: 110, classes: ['Warrior', 'Vanguard'], bonus: { atk: 9 }, about: 'Forjado pra um herói. Vendido pra quem pagou.' },
  shortBow: { name: 'Arco Curto', slot: 'weapon', tier: 1, price: 10, classes: ['Archer'], bonus: { atk: 2, dex: 1 }, about: 'Curto no alcance e na paciência.' },
  yewBow: { name: 'Arco Longo de Teixo', slot: 'weapon', tier: 2, price: 40, classes: ['Archer'], bonus: { atk: 4, dex: 2 }, about: 'Teixo de cemitério. Por isso acerta.' },
  hornBow: { name: 'Arco de Chifre', slot: 'weapon', tier: 3, price: 110, classes: ['Archer'], bonus: { atk: 7, dex: 3 }, about: 'O dono anterior era o bicho do chifre.' },
  ashSpear: { name: 'Lança de Freixo', slot: 'weapon', tier: 1, price: 10, classes: ['Lancer'], bonus: { atk: 2 }, about: 'Um pau comprido com opinião na ponta.' },
  halberd: { name: 'Alabarda', slot: 'weapon', tier: 2, price: 40, classes: ['Lancer'], bonus: { atk: 5 }, about: 'Machado, lança e gancho. Indecisa, mas eficiente.' },
  knightLance: { name: 'Lança de Cavaleiro', slot: 'weapon', tier: 3, price: 110, classes: ['Lancer'], bonus: { atk: 9 }, about: 'Feita pra cavalo. Ninguém aqui tem cavalo.' },
  crookedStaff: { name: 'Cajado Torto', slot: 'weapon', tier: 1, price: 10, classes: ['Black Mage'], bonus: { mag: 2 }, about: 'Torto de nascença. A magia sai torta também.' },
  scorchedTome: { name: 'Grimório Chamuscado', slot: 'weapon', tier: 1, price: 10, classes: ['Conjurer'], bonus: { mag: 2 }, about: 'Faltam páginas. As que sobraram mordem.' },
  ebonyStaff: { name: 'Cajado de Ébano', slot: 'weapon', tier: 2, price: 45, classes: CASTERS, bonus: { mag: 5 }, about: 'Preto, lustroso e frio ao toque. Como o dono.' },
  skullStaff: { name: 'Cajado de Caveira', slot: 'weapon', tier: 3, price: 120, classes: CASTERS, bonus: { mag: 9 }, about: 'A caveira às vezes dá palpite.' },
  woodenMace: { name: 'Maça de Madeira', slot: 'weapon', tier: 1, price: 10, classes: ['Healer'], bonus: { atk: 1, mag: 1 }, about: 'Cura de um lado, machuca do outro.' },
  blessedMace: { name: 'Maça Benta', slot: 'weapon', tier: 2, price: 40, classes: ['Healer'], bonus: { atk: 2, mag: 3 }, about: 'Abençoada por um padre bêbado. Conta igual.' },
  reliquaryMace: { name: 'Maça Relicário', slot: 'weapon', tier: 3, price: 110, classes: ['Healer'], bonus: { atk: 4, mag: 5 }, about: 'Tem um dedo de santo dentro. Dizem.' },
  plankShield: { name: 'Escudo de Tábuas', slot: 'offhand', tier: 1, price: 8, classes: MELEE, bonus: { def: 2 }, about: 'Era uma porta. Ainda range.' },
  ironShield: { name: 'Escudo de Ferro', slot: 'offhand', tier: 2, price: 35, classes: MELEE, bonus: { def: 4 }, about: 'Amassado nos lugares certos.' },
  towerShield: { name: 'Escudo-Torre', slot: 'offhand', tier: 3, price: 95, classes: FRONT, bonus: { def: 7 }, about: 'Dá pra morar atrás dele.' },
  quiver: { name: 'Aljava de Couro', slot: 'offhand', tier: 1, price: 8, classes: ['Archer'], bonus: { dex: 2 }, about: 'Cabe flecha, pão e arrependimento.' },
  boneTalisman: { name: 'Talismã de Osso', slot: 'offhand', tier: 1, price: 8, classes: CASTERS, bonus: { mag: 1 }, about: 'Chacoalha quando alguém mente.' },
  crystalFocus: { name: 'Foco de Cristal', slot: 'offhand', tier: 2, price: 35, classes: CASTERS, bonus: { mag: 3 }, about: 'Concentra a magia. E o sol, se esquecer na janela.' },
  leatherHood: { name: 'Capuz de Couro', slot: 'head', tier: 1, price: 6, bonus: { def: 1 }, about: 'Protege da chuva. Do resto, nem tanto.' },
  ironHelm: { name: 'Elmo de Ferro', slot: 'head', tier: 2, price: 30, classes: MELEE, bonus: { def: 3 }, about: 'Ouve-se o mar dentro dele. Não tem mar aqui.' },
  greatHelm: { name: 'Elmo Fechado', slot: 'head', tier: 3, price: 80, classes: FRONT, bonus: { def: 5 }, about: 'Não se vê nada. Mas também não se é visto.' },
  pointyHat: { name: 'Chapéu Pontudo', slot: 'head', tier: 2, price: 30, classes: CASTERS, bonus: { mag: 2 }, about: 'Ninguém sabe se ajuda. Ninguém arrisca tirar.' },
  paddedJerkin: { name: 'Gibão Acolchoado', slot: 'body', tier: 1, price: 12, bonus: { def: 2, hp: 3 }, about: 'Recheado de palha e esperança.' },
  studdedLeather: { name: 'Couro Tachonado', slot: 'body', tier: 2, price: 45, classes: ['Archer'], bonus: { def: 3, dex: 2 }, about: 'Leve, firme e com cheiro de curtume.' },
  chainmail: { name: 'Cota de Malha', slot: 'body', tier: 2, price: 50, classes: MELEE, bonus: { def: 5, hp: 5 }, about: 'Mil argolinhas, cada uma com um furo.' },
  arcaneRobe: { name: 'Manto Arcano', slot: 'body', tier: 2, price: 45, classes: [...CASTERS, 'Healer'], bonus: { mag: 3, hp: 3 }, about: 'Bordado com runas. Uma diz "lavar à mão".' },
  plateArmor: { name: 'Armadura de Placas', slot: 'body', tier: 3, price: 130, classes: FRONT, bonus: { def: 9, hp: 8 }, about: 'Leva meia hora pra vestir e a vida toda pra pagar.' },
  leatherGloves: { name: 'Luvas de Couro', slot: 'hands', tier: 1, price: 5, bonus: { dex: 1 }, about: 'Firmes no punho. Furadas no dedão.' },
  ironGauntlets: { name: 'Manoplas de Ferro', slot: 'hands', tier: 2, price: 25, classes: MELEE, bonus: { def: 2, atk: 1 }, about: 'Ótimas pra socar. Péssimas pra coçar.' },
  wornBoots: { name: 'Botas Gastas', slot: 'feet', tier: 1, price: 5, bonus: { dex: 1 }, about: 'Já andaram mais que o dono.' },
  travelBoots: { name: 'Botas de Viagem', slot: 'feet', tier: 2, price: 22, bonus: { dex: 2, hp: 2 }, about: 'Feitas pra ir longe. Ninguém volta pra reclamar.' },
  steelGreaves: { name: 'Grevas de Aço', slot: 'feet', tier: 3, price: 70, classes: FRONT, bonus: { def: 4 }, about: 'Chutam portas. E canelas.' },
  woolCloak: { name: 'Capa de Lã', slot: 'cloak', tier: 1, price: 6, bonus: { hp: 2 }, about: 'Esquenta e pinica na mesma medida.' },
  travelerCloak: { name: 'Capa de Viajante', slot: 'cloak', tier: 2, price: 25, bonus: { hp: 4, def: 1 }, about: 'Tem bolso secreto. Vazio.' },
  shadowCloak: { name: 'Capa das Sombras', slot: 'cloak', tier: 3, price: 75, bonus: { dex: 3, def: 2 }, about: 'Some no escuro. O dono também, às vezes.' },
  garlicAmulet: { name: 'Amuleto de Alho', slot: 'amulet', tier: 1, price: 6, bonus: { def: 1 }, about: 'Afasta strigoi e amizades.' },
  silverAmulet: { name: 'Amuleto de Prata', slot: 'amulet', tier: 2, price: 35, bonus: { mag: 2, def: 1 }, about: 'Prata de verdade. Quase toda.' },
  saintReliquary: { name: 'Relicário de Santo', slot: 'amulet', tier: 3, price: 90, bonus: { hp: 6, mag: 2 }, about: 'Ossinho de santo. De qual santo, ninguém garante.' },
  ironRing: { name: 'Anel de Ferro', slot: 'ring', tier: 1, price: 8, bonus: { atk: 1 }, about: 'Deixa marca no dedo e na cara dos outros.' },
  silverRing: { name: 'Anel de Prata', slot: 'ring', tier: 2, price: 30, bonus: { def: 2 }, about: 'Brilha o suficiente pra ser roubado.' },
  rubyRing: { name: 'Anel de Rubi', slot: 'ring', tier: 3, price: 85, bonus: { atk: 3, mag: 3 }, about: 'Vermelho como a dívida que ele custou.' },
  // Camponeses. Itens com prof são da profissão; sem profissão o camponês só compra o básico (sem prof).
  oldSickle: { name: 'Foice Velha', slot: 'tool', tier: 1, price: 5, peasant: true, prof: ['farmer'], bonus: { work: 0.1 }, about: 'Cega, mas insiste.' },
  ironHoe: { name: 'Enxada de Ferro', slot: 'tool', tier: 2, price: 15, peasant: true, prof: ['farmer'], bonus: { work: 0.2 }, about: 'A terra cede. As costas também.' },
  greatScythe: { name: 'Gadanha', slot: 'tool', tier: 3, price: 30, peasant: true, prof: ['farmer'], bonus: { work: 0.3 }, about: 'Corta trigo e conversa fiada.' },
  flourSieve: { name: 'Peneira de Farinha', slot: 'tool', tier: 1, price: 5, peasant: true, prof: ['miller'], bonus: { work: 0.1 }, about: 'Separa a farinha do resto. O resto é a maior parte.' },
  millPick: { name: 'Picão de Mó', slot: 'tool', tier: 2, price: 15, peasant: true, prof: ['miller'], bonus: { work: 0.2 }, about: 'Afia a pedra do moinho. E a paciência.' },
  millwrightKit: { name: 'Ferramentas de Moleiro', slot: 'tool', tier: 3, price: 30, peasant: true, prof: ['miller'], bonus: { work: 0.3 }, about: 'Conserta engrenagem, pá e eixo. Menos a vida.' },
  hatchet: { name: 'Machadinha', slot: 'tool', tier: 1, price: 5, peasant: true, prof: ['woodcutter'], bonus: { work: 0.1 }, about: 'Pequena, mas não se ofende.' },
  woodAxe: { name: 'Machado de Lenhador', slot: 'tool', tier: 2, price: 15, peasant: true, prof: ['woodcutter'], bonus: { work: 0.2 }, about: 'As árvores do vale já ouviram falar dele.' },
  bowSaw: { name: 'Serra de Arco', slot: 'tool', tier: 3, price: 30, peasant: true, prof: ['woodcutter'], bonus: { work: 0.3 }, about: 'Range como gente. Corta melhor que gente.' },
  mallet: { name: 'Maço de Madeira', slot: 'tool', tier: 1, price: 5, peasant: true, prof: ['builder'], bonus: { build: 0.1 }, about: 'Bate prego, bate dedo.' },
  masonHammer: { name: 'Martelo de Pedreiro', slot: 'tool', tier: 2, price: 15, peasant: true, prof: ['builder'], bonus: { build: 0.2 }, about: 'Ergue parede. Às vezes reta.' },
  smithTools: { name: 'Ferramentas de Ferreiro', slot: 'tool', tier: 3, price: 30, peasant: true, prof: ['builder'], bonus: { build: 0.3 }, about: 'Martelo, tenaz e lima. Resolve até dobradiça.' },
  workClothes: { name: 'Roupa de Trabalho', slot: 'clothes', tier: 1, price: 4, peasant: true, bonus: { carry: 1 }, about: 'Remendada sobre remendo.' },
  farmSmock: { name: 'Bata de Lavrador', slot: 'clothes', tier: 2, price: 10, peasant: true, prof: ['farmer', 'woodcutter'], bonus: { carry: 2 }, about: 'Bolsos fundos e cheiro de terra.' },
  leatherApron: { name: 'Avental de Couro', slot: 'clothes', tier: 2, price: 10, peasant: true, prof: ['miller', 'builder'], bonus: { carry: 2 }, about: 'Segura farinha, cal e reclamação.' },
  smithApron: { name: 'Avental de Ferreiro', slot: 'clothes', tier: 3, price: 20, peasant: true, prof: ['builder'], bonus: { carry: 3 }, about: 'Aguenta brasa, ferro e patrão.' },
  woolGloves: { name: 'Luvas de Lã', slot: 'hands', tier: 1, price: 3, peasant: true, bonus: { work: 0.05 }, about: 'Quentinhas até molhar.' },
  workGloves: { name: 'Luvas de Couro Grosso', slot: 'hands', tier: 2, price: 8, peasant: true, bonus: { work: 0.1 }, about: 'Calo é pra quem não tem.' },
  smithGloves: { name: 'Luvas de Ferreiro', slot: 'hands', tier: 3, price: 16, peasant: true, prof: ['builder', 'woodcutter'], bonus: { work: 0.1, build: 0.15 }, about: 'Pega carvão em brasa. Não recomendado.' },
  clogs: { name: 'Tamancos', slot: 'feet', tier: 1, price: 3, peasant: true, bonus: { speed: 0.05 }, about: 'Dá pra ouvir chegando.' },
  workBoots: { name: 'Botas de Trabalho', slot: 'feet', tier: 2, price: 8, peasant: true, bonus: { speed: 0.1 }, about: 'Lama não entra. Quase.' },
  hobnailBoots: { name: 'Botas Ferradas', slot: 'feet', tier: 3, price: 16, peasant: true, prof: ['woodcutter', 'builder'], bonus: { speed: 0.15 }, about: 'Pregos na sola, firmeza no passo.' },
  strawHat: { name: 'Chapéu de Palha', slot: 'head', tier: 1, price: 2, peasant: true, bonus: { work: 0.05 }, about: 'Protege do sol. Sol aqui é raro.' },
  wideHat: { name: 'Chapéu de Abas Largas', slot: 'head', tier: 2, price: 6, peasant: true, prof: ['farmer'], bonus: { work: 0.1 }, about: 'Sombra pra ele e pra quem estiver do lado.' },
};
Object.values(GEAR).forEach(item => { if (item.price > 0) item.price = Math.max(1, Math.ceil(item.price * 0.7)); });
const METAL_WEAPON_PROFILE = {
  copper: { structural: .75, wear: 1.6 }, arsenicalCopper: { structural: .9, wear: 1.25 }, bronze: { structural: 1, wear: 1 },
  iron: { structural: 1.1, wear: 1.2 }, castIron: { structural: .85, wear: 1 }, steel: { structural: 1.25, wear: .7 },
  crucibleSteel: { structural: 1.3, wear: .6 }, meteoriteIron: { structural: 1.1, wear: 1.1 },
};
const WEAPON_PATTERNS = [
  { id: 'dagger', name: 'Adaga', base: 'rustySword', classes: MELEE, sharp: true, cost: 1, designs: { copper: ['copper'], arsenicalCopper: ['arsenicalCopper'], bronze: ['bronze'], iron: ['iron'], steel: ['steel'], crucibleSteel: ['crucibleSteel'], meteoriteIron: ['meteoriteIron'] } },
  { id: 'spear', name: 'Lança', base: 'ashSpear', classes: ['Lancer'], sharp: true, shaft: 1, cost: 2, designs: { copper: ['copper'], arsenicalCopper: ['arsenicalCopper'], bronze: ['bronze'], iron: ['iron'], steel: ['steel'] } },
  { id: 'axe', name: 'Machado', base: 'warAxe', classes: ['Warrior', 'MoonWarden'], sharp: true, handle: 1, cost: 3, designs: { bronze: ['bronze'], iron: ['iron'], steelEdge: ['iron', 'steel'], steel: ['steel'] } },
  { id: 'mace', name: 'Maça', base: 'woodenMace', classes: MELEE, sharp: false, handle: 1, cost: 3, designs: { bronze: ['bronze'], iron: ['iron'], castIron: ['castIron'] } },
  { id: 'sword', name: 'Espada', base: 'rustySword', classes: ['Warrior'], sharp: true, grip: 1, cost: 4, designs: { bronze: ['bronze'], iron: ['iron'], steelEdge: ['iron', 'steel'], steel: ['steel'], crucibleSteel: ['crucibleSteel'] } },
];
const WEAPON_MATERIAL_LABELS = { copper: 'Cobre', arsenicalCopper: 'Cobre arsenical', bronze: 'Bronze', iron: 'Ferro trabalhado', castIron: 'Ferro fundido', steel: 'Aço', steelEdge: 'Ferro trabalhado com gume de aço', crucibleSteel: 'Aço de cadinho', meteoriteIron: 'Ferro meteórico' };
const weaponPattern = id => WEAPON_PATTERNS.find(item => item.id === id) || WEAPON_PATTERNS[0];
const weaponMinLevel = material => ['steel', 'steelEdge', 'castIron', 'crucibleSteel', 'meteoriteIron'].includes(material) ? 2 : 1;
function weaponDesign(patternId, materialId) {
  const pattern = weaponPattern(patternId), materials = pattern.designs[materialId];
  if (!materials) return null;
  const needs = {};
  if (materials.length === 1) needs[materials[0]] = pattern.cost;
  else { needs[materials[0]] = pattern.cost - 1; needs[materials[1]] = 1; }
  if (pattern.shaft || pattern.handle || pattern.grip) needs.timber = pattern.shaft || pattern.handle || pattern.grip;
  return { pattern, materialId, materials, needs, body: materials[0], edge: pattern.sharp ? materials.at(-1) : null, name: `${pattern.name} de ${WEAPON_MATERIAL_LABELS[materialId]}` };
}
const NAMED_WEAPON_RECIPES = [
  ['rustySword', 1, 60, { iron: .65, timber: 1, charcoal: .10 }],
  ['warAxe', 1, 90, { iron: 1.25, ashBlank: 1, leatherStrip: 1, charcoal: .25 }],
  ['valeGreatsword', 2, 180, { steel: 1.75, iron: .35, ashBlank: 1, leatherStrip: 2, charcoal: .50 }],
  ['shortBow', 1, 45, { timber: 2, bowstring: 1 }],
  ['yewBow', 1, 90, { yewStave: 1, bowstring: 1, leatherStrip: 1 }],
  ['hornBow', 2, 150, { yewStave: 1, hornPlate: 2, sinew: 2, bowstring: 1, hideGlue: 1 }],
  ['ashSpear', 1, 55, { ashBlank: 1, iron: .45, charcoal: .10 }],
  ['halberd', 1, 110, { ashBlank: 1, iron: 1.50, leatherStrip: 1, charcoal: .30 }],
  ['knightLance', 2, 140, { ashBlank: 2, steel: .75, iron: .30, leatherStrip: 2, charcoal: .30 }],
  ['crookedStaff', 1, 35, { timber: 2 }],
  ['scorchedTome', 1, 75, { parchment: 3, ink: 1, timber: 1, leatherStrip: 1, charcoal: .10 }],
  ['ebonyStaff', 1, 85, { ebonyBlank: 1, copper: .20, leatherStrip: 1 }],
  ['skullStaff', 2, 125, { ebonyBlank: 1, recoveredSkull: 1, iron: .25, leatherStrip: 1, ember: 1, charcoal: .10 }],
  ['woodenMace', 1, 40, { timber: 2 }],
  ['blessedMace', 1, 100, { ashBlank: 1, iron: .80, silver: .05, leatherStrip: 1, ember: 1, charcoal: .20 }],
  ['reliquaryMace', 2, 155, { ashBlank: 1, steel: 1.20, silver: .10, recoveredBone: 1, leatherStrip: 2, ember: 2, charcoal: .35 }],
].map(([key, minLevel, work, needs]) => ({ key, minLevel, work, needs, definition: { ...GEAR[key], iconKey: key }, name: GEAR[key].name, price: GEAR[key].price }));
const WEAPON_BASE_PRICES = { dagger: 7, spear: 13, axe: 20, mace: 17, sword: 25 };
const WEAPON_PRICE_ADJUSTMENT = { copper: 0, arsenicalCopper: 2, bronze: 3, iron: 6, castIron: 9, steelEdge: 14, steel: 20, crucibleSteel: 32, meteoriteIron: 39 };
const WEAPON_WORK = { dagger: 60, spear: 60, axe: 90, mace: 90, sword: 120 };
const VARIANT_WEAPON_RECIPES = WEAPON_PATTERNS.flatMap(pattern => Object.keys(pattern.designs).map(material => {
  const design = weaponDesign(pattern.id, material);
  const price = WEAPON_BASE_PRICES[pattern.id] + WEAPON_PRICE_ADJUSTMENT[material];
  return { ...design, key: `variant:${pattern.id}:${material}`, minLevel: weaponMinLevel(material), work: WEAPON_WORK[pattern.id], price,
    definition: { ...GEAR[pattern.base], iconKey: `pattern:${pattern.id}`, name: design.name, crafted: true, tier: 1, price, classes: pattern.classes } };
}));
const WEAPON_RECIPES = [...NAMED_WEAPON_RECIPES, ...VARIANT_WEAPON_RECIPES];
const WEAPON_CATALOG = new Map(WEAPON_RECIPES.map(recipe => [recipe.key, recipe]));
if (WEAPON_CATALOG.size !== 40 || WEAPON_CATALOG.size !== WEAPON_RECIPES.length ||
    Object.entries(GEAR).filter(([, item]) => item.slot === 'weapon').some(([id]) => !WEAPON_CATALOG.has(id))) {
  throw new Error('Catálogo de armas com receitas ausentes ou duplicadas.');
}
const WOODWORKING_WEAPONS = new Set(['shortBow', 'yewBow', 'hornBow', 'crookedStaff', 'woodenMace', 'ebonyStaff', 'skullStaff']);
for (const recipe of MILITARY_RECIPES.woodworking.filter(item => item.weapon || item.equipment)) {
  const base = WEAPON_CATALOG.get(recipe.weapon);
  const definition = base?.definition || GEAR[recipe.equipment];
  if (recipe.id === recipe.weapon) continue;
  const bonus = { ...definition.bonus };
  if (recipe.weapon) {
    const stat = Object.hasOwn(bonus, 'mag') ? 'mag' : 'atk';
    bonus[stat] = (bonus[stat] || 0) + Math.max(0, recipe.level - definition.tier) + (recipe.work >= 70 ? 1 : 0);
  }
  const price = Math.max(definition.price, Math.ceil(recipe.work * 0.35));
  WEAPON_CATALOG.set(recipe.id, {
    key: recipe.id, name: recipe.name, price, work: recipe.work, minLevel: recipe.level, needs: recipe.needs,
    definition: { ...definition, tier: recipe.level, name: recipe.name, price, bonus },
  });
}
function makeWeapon(recipe) {
  const weapon = { ...recipe.definition, id: `forged-${++state.nextWeaponId}`, catalogKey: recipe.key, manufactured: true, location: 'workshop' };
  if (!recipe.pattern) return weapon;
  const body = METAL_WEAPON_PROFILE[recipe.body], edge = METAL_WEAPON_PROFILE[recipe.edge || recipe.body];
  return { ...weapon, patternId: recipe.pattern.id, materialId: recipe.materialId, bodyMaterial: recipe.body,
    edgeMaterial: recipe.edge || recipe.body, sharp: recipe.pattern.sharp,
    structuralMultiplier: body.structural, wearMultiplier: edge.wear, structuralMax: 100 * body.structural, structuralCondition: 100 * body.structural,
    edgeMax: 100, edgeCondition: recipe.pattern.sharp ? 100 : 0,
    about: `Corpo: ${METAL_NAMES[recipe.body]}${recipe.edge ? ` · gume/ponta: ${METAL_NAMES[recipe.edge]}` : ''}.` };
}
const weaponUnderRepair = id => state.buildings.some(building => building.repairJob?.weaponId === id);
const craftedWeapon = id => (state.craftedWeapons || []).find(item => item.id === id) || null;
const gearItem = id => GEAR[id] || craftedWeapon(id);
const STARTER_WEAPON = { MoonWarden: 'warAxe', Vanguard: 'valeGreatsword', Warrior: 'rustySword', Archer: 'shortBow', Lancer: 'ashSpear', 'Black Mage': 'crookedStaff', Conjurer: 'scorchedTome', Healer: 'woodenMace' };
const EQUIPMENT_ITEM_ICONS = {
  rustySword: 'public/art/equipment/icon-warrior-t01-mainHand-photo-v01.png',
  warAxe: 'public/art/equipment/icon-warrior-t02-mainHand-photo-v01.png',
  valeGreatsword: 'public/art/equipment/icon-warrior-t03-mainHand-photo-v01.png',
  shortBow: 'public/art/equipment/icon-hunter-t01-mainHand-photo-v01.png',
  yewBow: 'public/art/equipment/icon-hunter-t02-mainHand-photo-v01.png',
  hornBow: 'public/art/equipment/item-icons-v01/hornBow-photo-v01.png',
  ashSpear: 'public/art/equipment/item-icons-v01/ashSpear-photo-v01.png',
  halberd: 'public/art/equipment/item-icons-v01/halberd-photo-v01.png',
  knightLance: 'public/art/equipment/item-icons-v01/knightLance-photo-v01.png',
  crookedStaff: 'public/art/equipment/icon-mage-t01-mainHand-photo-v01.png',
  scorchedTome: 'public/art/equipment/item-icons-v01/scorchedTome-photo-v01.png',
  ebonyStaff: 'public/art/equipment/icon-mage-t02-mainHand-photo-v01.png',
  skullStaff: 'public/art/equipment/item-icons-v01/skullStaff-photo-v01.png',
  woodenMace: 'public/art/equipment/icon-priest-t01-mainHand-photo-v01.png',
  blessedMace: 'public/art/equipment/item-icons-v01/blessedMace-photo-v01.png',
  reliquaryMace: 'public/art/equipment/icon-priest-t03-mainHand-photo-v01.png',
  oldSickle: 'public/art/equipment/item-icons-v01/oldSickle-photo-v01.png',
  ironHoe: 'public/art/equipment/item-icons-v01/ironHoe-photo-v01.png',
  greatScythe: 'public/art/equipment/item-icons-v01/greatScythe-photo-v01.png',
  flourSieve: 'public/art/equipment/item-icons-v01/flourSieve-photo-v01.png',
  millPick: 'public/art/equipment/item-icons-v01/millPick-photo-v01.png',
  millwrightKit: 'public/art/equipment/item-icons-v01/millwrightKit-photo-v02.png',
  hatchet: 'public/art/equipment/item-icons-v01/hatchet-photo-v01.png',
  woodAxe: 'public/art/equipment/item-icons-v01/woodAxe-photo-v01.png',
  bowSaw: 'public/art/equipment/item-icons-v01/bowSaw-photo-v01.png',
  mallet: 'public/art/equipment/item-icons-v01/mallet-photo-v01.png',
  masonHammer: 'public/art/equipment/item-icons-v01/masonHammer-photo-v01.png',
  smithTools: 'public/art/equipment/item-icons-v01/smithTools-photo-v01.png',
  'pattern:dagger': 'public/art/equipment/item-icons-v01/craftedDagger-photo-v01.png',
  'pattern:spear': 'public/art/equipment/item-icons-v01/ashSpear-photo-v01.png',
  'pattern:axe': 'public/art/equipment/icon-warrior-t02-mainHand-photo-v01.png',
  'pattern:mace': 'public/art/equipment/item-icons-v01/blessedMace-photo-v01.png',
  'pattern:sword': 'public/art/equipment/icon-warrior-t01-mainHand-photo-v01.png',
};
function gearIconHTML(item, label = '', itemKey = '') {
  const key = EQUIPMENT_ITEM_ICONS[itemKey] ? itemKey : item?.iconKey || (item?.patternId ? `pattern:${item.patternId}` : '');
  const path = EQUIPMENT_ITEM_ICONS[key];
  if (path && ['weapon', 'tool'].includes(item?.slot)) {
    return `<span class="gear-icon weapon-icon"><img src="${path}" alt="" aria-hidden="true" decoding="async" loading="lazy"></span>`;
  }
  return `<span class="gear-icon" aria-hidden="true">${label[0] || '·'}</span>`;
}
function actorMainHandHTML(actor) {
  const peasant = actor.className === 'Peasant';
  const slot = peasant ? 'tool' : 'weapon';
  const itemId = gearOf(actor)[slot];
  const item = gearItem(itemId);
  const label = peasant ? 'Ferramenta' : 'Arma';
  return `<div class="hero-equipped">${item ? `${gearIconHTML(item, label, itemId)}<span>${label}: ${item.name}</span>` : `<small>${label}: vazia</small>`}</div>`;
}
// Cada herói compra na ordem que acha mais importante. A mania muda a ordem.
const SLOT_PRIORITY = {
  default: ['weapon', 'body', 'head', 'offhand', 'feet', 'hands', 'cloak', 'amulet', 'ring1', 'ring2'],
  Valente: ['weapon', 'hands', 'ring1', 'body', 'offhand', 'head', 'feet', 'cloak', 'amulet', 'ring2'],
  Teimoso: ['weapon', 'ring1', 'ring2', 'body', 'head', 'offhand', 'hands', 'feet', 'cloak', 'amulet'],
  Covarde: ['body', 'head', 'offhand', 'feet', 'cloak', 'hands', 'amulet', 'weapon', 'ring1', 'ring2'],
  Amaldiçoado: ['amulet', 'body', 'head', 'cloak', 'weapon', 'offhand', 'feet', 'hands', 'ring1', 'ring2'],
  Ganancioso: ['ring1', 'ring2', 'amulet', 'weapon', 'body', 'head', 'offhand', 'cloak', 'feet', 'hands'],
  Bêbado: ['cloak', 'feet', 'weapon', 'body', 'head', 'offhand', 'hands', 'amulet', 'ring1', 'ring2'],
};
// Ofício: você escolhe onde o camponês trabalha. Sem ofício ele faz o que houver e não compra ferramenta de ofício.
// O que ele sabe fazer são as profissões de data/peasant-professions.js (abaixo), que sobem com o trabalho.
const PROFESSIONS = {
  farmer: { name: 'Fazendeiro', fem: 'Fazendeira', skill: 'farming', types: ['farm'] },
  miller: { name: 'Moleiro', fem: 'Moleira', skill: 'milling', types: ['mill'] },
  cook: { name: 'Cozinheiro', fem: 'Cozinheira', skill: 'cooking', types: ['bakery', 'butcher'] },
  fisher: { name: 'Pescador', fem: 'Pescadora', skill: 'fishing', types: [] },
  hunter: { name: 'Caçador', fem: 'Caçadora', skill: 'hunting', types: [] },
  woodcutter: { name: 'Lenhador', fem: 'Lenhadora', skill: 'woodcutting', types: ['lumber'] },
  miner: { name: 'Minerador', fem: 'Mineradora', skill: 'mining', types: ['quarry', 'mine'] },
  builder: { name: 'Pedreiro', fem: 'Pedreira', skill: 'building', types: [] },
  // Vem do ofício da mansão (um por vez); não aparece na lista de ofícios para escolher.
  collector: { name: 'Cobrador', fem: 'Cobradora', skill: 'hauling', types: [] },
};
// Habilidades de 0 a 100. Sobem devagar com o que o camponês faz, e mais devagar quanto mais alto.
const SKILLS = [
  { id: 'farming', name: 'Lavoura' }, { id: 'milling', name: 'Moagem' }, { id: 'woodcutting', name: 'Lenha' }, { id: 'mining', name: 'Mineração' },
  { id: 'building', name: 'Construção' }, { id: 'hauling', name: 'Carga' }, { id: 'cooking', name: 'Culinária' }, { id: 'fishing', name: 'Pesca' }, { id: 'hunting', name: 'Caça' },
  { id: 'alcoholism', name: 'Alcoolismo · penalidade' },
];
const SKILL_OF_TYPE = { farm: 'farming', mill: 'milling', bakery: 'cooking', butcher: 'cooking', lumber: 'woodcutting', quarry: 'mining', mine: 'mining' };
const skillOf = (actor, id) => actor?.skills?.[id] || 0;
// ==========================================================================
// Profissões (data/peasant-professions.js). Todo camponês começa generalista, com as sete no nível 1.
// Cada trabalho feito no jogo rende XP para a profissão ligada a ele pelo "hook" da ação.
// No nível 50 a profissão para e libera a especialização, escolhida uma vez na ficha.
// ==========================================================================
const TRADE_DATA = window.PEASANT_PROFESSIONS || { maxLevel: 50, levelTable: [], masteryRanks: [0], attributes: {}, professions: [] };
const TRADES = TRADE_DATA.professions;
const TRADE_MAX = TRADE_DATA.maxLevel;
const TRADE_BY_KEY = Object.fromEntries(TRADES.map(trade => [trade.key, trade]));
const TRADE_HOOKS = {};
TRADES.forEach(trade => trade.actions.forEach(action => { if (action.hook) TRADE_HOOKS[action.hook] = { trade: trade.key, action }; }));
// Cada segundo de obra ou conserto conta como um pedaço do "consertar equipamento de madeira".
const BUILD_ACTION_SECONDS = 3;
const hookOf = building => building.type === 'farm' ? `farm:${farmType(building.produce).id}` : building.type;
// Rendimento extra que só vale num tipo de trabalho.
const HOOK_YIELD = { lumber: 'woodYieldPercent', quarry: 'oreYieldPercent', mine: 'oreYieldPercent', 'farm:wheat': 'harvestYieldPercent', 'farm:garlic': 'harvestYieldPercent', 'farm:onion': 'harvestYieldPercent', 'farm:bacon': 'animalYieldPercent', 'farm:milk': 'animalYieldPercent', 'farm:eggs': 'animalYieldPercent' };
const EFFECT_LABELS = {
  workSpeedPercent: 'trabalho', yieldPercent: 'rendimento', toolDurabilityPercent: 'durabilidade da ferramenta', doubleYieldChancePercent: 'chance de render dobrado',
  growthTimePercent: 'tempo de crescimento', harvestYieldPercent: 'colheita', animalYieldPercent: 'rendimento dos animais', animalDeathChancePercent: 'chance de animal morrer',
  catchChancePercent: 'chance de pegar', rareCatchChancePercent: 'chance de pegar coisa rara', repairAmountPercent: 'conserto', buildSpeedPercent: 'obra',
  fuelCostPercent: 'gasto de carvão', masterworkChancePercent: 'chance de obra-prima', foodSpoilagePercent: 'comida estragando', mealHappinessBonus: 'felicidade por refeição',
  woodYieldPercent: 'madeira', oreYieldPercent: 'minério', yieldPerSwingPercent: 'rendimento por golpe', gemChancePercent: 'chance de gema',
  herbYieldPercent: 'ervas', rareHerbChancePercent: 'chance de erva rara', breedingSpeedPercent: 'reprodução', tamingSpeedPercent: 'doma', beastHpPercent: 'vida das feras',
  fishYieldPercent: 'peixe', treasureChancePercent: 'chance de tesouro', hideQualityPercent: 'qualidade do couro', gameYieldPercent: 'carne de caça',
  clothArmorQualityPercent: 'qualidade de roupa e couro', constructionWoodCostPercent: 'madeira gasta em obra', armorQualityPercent: 'qualidade da armadura', batchSizeBonus: 'peças por fornada',
  bladeQualityPercent: 'qualidade da lâmina', mealBuffDurationPercent: 'duração do efeito da comida', mealQualityPercent: 'qualidade da comida', storageCapacityPercent: 'espaço de depósito',
  xpGainPercent: 'XP',
};
// Efeitos que o jogo já usa; os outros ficam guardados até a parte do jogo existir.
const LIVE_EFFECTS = new Set(['workSpeedPercent', 'yieldPercent', 'woodYieldPercent', 'oreYieldPercent', 'harvestYieldPercent', 'animalYieldPercent', 'growthTimePercent', 'buildSpeedPercent', 'repairAmountPercent', 'xpGainPercent']);
// mark: põe * nos efeitos que o jogo ainda não usa.
const effectText = (effects, mark = false) => Object.entries(effects).map(([key, value]) => {
  const sign = value > 0 ? '+' : '−';
  if (TRADE_DATA.attributes[key]) return `${sign}${Math.abs(value)} ${TRADE_DATA.attributes[key].name}`;
  return `${sign}${Math.abs(value)}${key.endsWith('Percent') ? '%' : ''} ${EFFECT_LABELS[key] || key}${mark && !LIVE_EFFECTS.has(key) ? '*' : ''}`;
}).join(', ');
function tradeOf(actor, key) {
  actor.trades = actor.trades || {};
  return actor.trades[key] || (actor.trades[key] = { xp: 0, level: 1, spec: null, mastery: 0 });
}
const tradeLevel = (actor, key) => actor?.trades?.[key]?.level || 1;
const tradeSpec = (actor, key) => TRADE_BY_KEY[key]?.specializations?.find(spec => spec.key === actor?.trades?.[key]?.spec) || null;
const masteryRank = progress => (TRADE_DATA.masteryRanks || [0]).filter(start => (Number(progress?.mastery) || 0) >= start).length;
// Passivos ganhos e bônus da especialização, somados.
function tradeEffects(actor, key) {
  const trade = TRADE_BY_KEY[key];
  const total = {};
  if (!trade || !actor?.trades?.[key]) return total;
  const add = effects => Object.entries(effects).forEach(([id, value]) => { total[id] = (total[id] || 0) + value; });
  trade.passives.filter(passive => passive.level <= tradeLevel(actor, key)).forEach(passive => add(passive.effects));
  const spec = tradeSpec(actor, key);
  if (spec) add(spec.bonus);
  return total;
}
// Pontos de atributo de todas as profissões, já convertidos em atributos de luta (hp, atk, def, dex, mag).
function tradeCombat(actor) {
  const combat = {};
  if (!actor?.trades) return combat;
  TRADES.forEach(trade => Object.entries(tradeEffects(actor, trade.key)).forEach(([id, points]) => {
    Object.entries(TRADE_DATA.attributes[id]?.combat || {}).forEach(([stat, per]) => { combat[stat] = (combat[stat] || 0) + points * per; });
  }));
  return combat;
}
const tradeAttribute = (actor, id) => TRADES.reduce((sum, trade) => sum + (tradeEffects(actor, trade.key)[id] || 0), 0);
// Bônus total da profissão ligada a esse trabalho (0,1 = +10%). No trabalho ele se divide no meio:
// metade aumenta a produção do lugar (crewWork) e metade encurta cada tarefa (taskSpeed).
// Na obra e no conserto é igual: metade no avanço da obra, metade no ritmo de cada ação (buildPractice).
function tradeWorkBonus(actor, hook) {
  const link = TRADE_HOOKS[hook];
  if (!link) return 0;
  const fx = tradeEffects(actor, link.trade);
  return ((fx.workSpeedPercent || 0) + (fx.yieldPercent || 0) + (fx[HOOK_YIELD[hook]] || 0) - (hook.startsWith('farm:') ? fx.growthTimePercent || 0 : 0)) / 100;
}
const taskSpeed = (actor, place) => 1 + (place ? tradeWorkBonus(actor, hookOf(place)) / 2 : 0);
function tradeBuildBonus(actor, repairing) {
  const fx = tradeEffects(actor, TRADE_HOOKS.build?.trade);
  return ((fx.workSpeedPercent || 0) + (fx.buildSpeedPercent || 0) + (repairing ? fx.repairAmountPercent || 0 : 0)) / 100;
}
// Uma ação feita no mundo: xp = baseXp × max(0,25; 1 − 0,03 × (nível − nível da ação)) × (1 + xpGainPercent / 100).
function gainTrade(actor, hook) {
  if (!actor || actor.className !== 'Peasant') return;
  const link = TRADE_HOOKS[hook];
  if (!link) return;
  const trade = TRADE_BY_KEY[link.trade];
  const progress = tradeOf(actor, trade.key);
  const xp = Math.round(link.action.baseXp * Math.max(0.25, 1 - 0.03 * (progress.level - link.action.level)) * (1 + (tradeEffects(actor, trade.key).xpGainPercent || 0) / 100));
  if (progress.level >= TRADE_MAX) {
    // Sem especialização escolhida, o XP se perde. Com ela, vira maestria.
    if (!progress.spec) return;
    const before = masteryRank(progress);
    progress.mastery = (progress.mastery || 0) + xp;
    const rank = masteryRank(progress);
    if (rank > before) say(`${actor.name} chegou ao rank ${rank} de ${tradeSpec(actor, trade.key).name}. Liberou ${tradeSpec(actor, trade.key).unlocks.filter(unlock => unlock.rank === rank).map(unlock => unlock.name).join(', ')}.`);
    return;
  }
  progress.xp += xp;
  const before = progress.level;
  while (progress.level < TRADE_MAX && progress.xp >= TRADE_DATA.levelTable[progress.level].totalXp) progress.level++;
  for (let level = before + 1; level <= progress.level; level++) {
    const passive = trade.passives.find(item => item.level === level);
    const unlocked = trade.unlocks.filter(unlock => unlock.level === level).map(unlock => unlock.name);
    if (level === TRADE_MAX) say(`${actor.name} chegou ao nível ${TRADE_MAX} de ${trade.name}. Ganhou ${passive?.name || 'nada'} e agora escolhe a especialização, na ficha. Pra sempre.`);
    else if (passive) say(`${actor.name} chegou ao nível ${level} de ${trade.name} e ganhou ${passive.name} (${effectText(passive.effects)}).${unlocked.length ? ` Liberou ${unlocked.join(', ')}.` : ''} Ninguém comemorou.`);
  }
}
const UNLOCK_TYPES = { tool: 'Ferramenta', recipe: 'Receita', action: 'Ação' };
const unlockLine = (unlock, got, tag) => `<li class="${got ? 'got' : ''}"><em>${tag}</em> ${UNLOCK_TYPES[unlock.type] || unlock.type}: <b>${unlock.name}</b>${unlock.about ? ` · ${unlock.about}` : ''}</li>`;
// Ficha do camponês: as sete profissões, com XP, passivos, o que liberam e a especialização.
function tradesHTML(actor) {
  const place = actor.buildSite != null ? null : workplaceOf(actor);
  const current = actor.buildSite != null ? TRADE_HOOKS.build?.trade : place ? TRADE_HOOKS[hookOf(place)]?.trade : null;
  const table = TRADE_DATA.levelTable || [];
  const rows = TRADES.filter(Boolean).map(trade => {
    const stored = actor.trades?.[trade.key] || {};
    const level = Math.max(1, Math.min(TRADE_MAX, Math.floor(Number(stored.level) || 1)));
    const progress = { ...stored, level, xp: Number.isFinite(Number(stored.xp)) ? Number(stored.xp) : (table[level - 1]?.totalXp || 0), mastery: Number(stored.mastery) || 0 };
    const spec = tradeSpec(actor, trade.key);
    const maxed = progress.level >= TRADE_MAX;
    let fill = 100, status;
    if (spec) {
      const rank = masteryRank(progress);
      const start = TRADE_DATA.masteryRanks[rank - 1], next = TRADE_DATA.masteryRanks[rank];
      if (next != null) fill = ((progress.mastery || 0) - start) / (next - start) * 100;
      status = `${spec.name} · rank ${rank}${next != null ? ` · ${format(progress.mastery || 0)}/${format(next)} de maestria` : ' · maestria completa'}`;
    } else if (maxed) status = 'Pronto para especializar';
    else {
      const from = table[progress.level - 1]?.totalXp || 0;
      const to = table[progress.level]?.totalXp ?? from + (table[progress.level - 1]?.xpToNext || 1);
      fill = to > from ? (progress.xp - from) / (to - from) * 100 : 0;
      status = `${format(progress.xp - from)}/${format(to - from)} XP`;
    }
    const actions = (trade.actions || []).map(action => `${action.name}${action.hook ? '' : '*'}`).join(', ');
    const passives = (trade.passives || []).map(passive => `<li class="${progress.level >= passive.level ? 'got' : ''}"><em>Nv ${passive.level}</em> <b>${passive.name}</b> · ${effectText(passive.effects || {}, true)}</li>`).join('');
    const unlocks = (trade.unlocks || []).map(unlock => unlockLine(unlock, progress.level >= unlock.level, `Nv ${unlock.level}`)).join('');
    const specs = spec
      ? `<p class="trade-note"><b>${spec.option} · ${spec.name}</b>: ${spec.focus}. ${effectText(spec.bonus || {}, true)}.</p><ul>${(spec.unlocks || []).map(unlock => unlockLine(unlock, masteryRank(progress) >= unlock.rank, `Rank ${unlock.rank}`)).join('')}</ul>`
      : maxed
        ? `<p class="trade-note">Escolha uma. É definitiva.</p><div class="trade-specs">${(trade.specializations || []).map(item => `<button type="button" class="trade-spec" data-action="pick-spec" data-id="${actor.id}" data-trade="${trade.key}" data-spec="${item.key}"><b>${item.option} · ${item.name}</b><small>${item.focus}. ${effectText(item.bonus || {}, true)}</small></button>`).join('')}</div>`
        : `<ul>${(trade.specializations || []).map(item => `<li><em>Nv ${TRADE_DATA.specializationLevel}</em> <b>${item.option} · ${item.name}</b> · ${item.focus}</li>`).join('')}</ul>`;
    return `<details class="trade${current === trade.key ? ' main' : ''}${maxed && !spec ? ' ready' : ''}"><summary><span class="trade-name">${trade.name}</span><span class="trade-bar"><i style="width:${Math.max(0, Math.min(100, fill))}%"></i></span><b>${progress.level}</b><small>${status}</small></summary>
      <div class="trade-body"><p class="trade-note">${trade.area}. Sobe com: ${actions}.</p>
        <div class="trade-sub">PASSIVOS</div><ul>${passives}</ul>
        <div class="trade-sub">LIBERA</div><ul>${unlocks}</ul>
        <div class="trade-sub">ESPECIALIZAÇÃO</div>${specs}</div></details>`;
  });
  return `<div class="sheet-section-label">PROFISSÕES</div><div class="trade-list">${rows.join('')}</div>
    <p class="trade-note">* Ainda sem lugar no jogo: a ação não rende XP e o efeito não muda nada. Receitas e ferramentas ficam liberadas, mas ainda não há oficina para fazê-las.</p>`;
}
function chooseSpecialization(id, key, specKey) {
  const actor = findActor(id);
  const trade = TRADE_BY_KEY[key];
  const spec = trade?.specializations.find(item => item.key === specKey);
  if (!actor || !spec) return;
  const progress = tradeOf(actor, key);
  if (progress.level < TRADE_DATA.specializationLevel || progress.spec) return;
  progress.spec = spec.key;
  progress.mastery = 0;
  say(`${actor.name} agora é ${spec.name}. Não tem volta, como quase tudo em Mordavia.`);
}
function gainSkill(actor, id, amount) {
  if (!actor || actor.className !== 'Peasant') return;
  actor.skills = actor.skills || {};
  const now = actor.skills[id] || 0;
  actor.skills[id] = Math.min(100, now + amount * (1 - now / 110));
}
const professionName = actor => { const prof = PROFESSIONS[actor.profession]; return prof ? (isFemalePeasant(actor) ? prof.fem : prof.name) : 'Nenhum, faz o que aparece'; };
function setProfession(id, profession) {
  const worker = findActor(id);
  if (!worker || worker.className !== 'Peasant') return;
  worker.profession = PROFESSIONS[profession] ? profession : null;
  interruptTavernVisit(worker);
  worker.jobSite = null;
  if (worker.workplace?.type === 'lumber' && worker.profession !== 'woodcutter') worker.workplace = null;
  if (isPit(worker.workplace) && worker.profession && worker.profession !== 'miner') worker.workplace = null;
  worker.route = []; worker.finalPoint = null; worker.wait = 0;
  workplaceOf(worker);
  renderPanel();
  say(worker.profession ? `${worker.name} agora é ${professionName(worker).toLowerCase()}. Ninguém perguntou se queria.` : `${worker.name} ficou sem ofício. Vai fazer o que aparecer.`);
}
function assignFisherToSpot(workerId, spotId) {
  const worker = findActor(workerId), spot = FISHING_SPOTS.find(item => item.site === spotId);
  if (!worker || worker.className !== 'Peasant' || !worker.alive || !spot || worker.buildSite != null || worker.carrying) return;
  worker.profession = 'fisher';
  worker.jobSite = spot.site;
  worker.workplace = null;
  interruptTavernVisit(worker);
  worker.workTrip = false;
  worker.route = [];
  worker.goal = null;
  worker.finalPoint = null;
  worker.wait = 0;
  worker.actionTime = 0;
  worker.actionClock = 0;
  worker.fishingBank = null;
  say(`${worker.name} foi atribuído ao ${spot.name}. Está indo pescar.`);
  renderHeroes();
  renderFishingSpots();
  renderPanel();
}
function removeFisherFromSpot(workerId) {
  const worker = findActor(workerId);
  if (!worker || worker.className !== 'Peasant' || worker.profession !== 'fisher' || worker.carrying?.food === 'fish') return;
  worker.profession = null;
  worker.jobSite = null;
  worker.workplace = null;
  worker.workTrip = false;
  worker.fishingBank = null;
  worker.route = [];
  worker.goal = null;
  worker.finalPoint = null;
  worker.wait = 0;
  say(`${worker.name} foi retirado do ponto de pesca.`);
  renderHeroes();
  renderFishingSpots();
  renderPanel();
}
const PEASANT_PRIORITY = ['tool', 'clothes', 'feet', 'hands', 'head'];
const ARMORY_LEVELS = [
  { gold: 0, wood: 0, stone: 0, tierCap: 3 },
  { gold: 60, wood: 48, stone: 36, tierCap: 5 },
  { gold: 100, wood: 84, stone: 63, tierCap: 8 },
  { gold: 180, wood: 144, stone: 108, tierCap: 10 },
];
const BONUS_LABELS = { atk: 'Ataque', def: 'Defesa', mag: 'Magia', hp: 'Vida', dex: 'Destreza', work: 'trabalho', carry: 'carga', speed: 'passo', build: 'obra' };
const gearOf = actor => actor.gear || (actor.gear = {});
const slotsFor = actor => actor.className === 'Peasant' ? PEASANT_SLOTS
  : actor.guildForm === 'Grande Lobo' ? []
  : actor.className === 'Vanguard' ? HERO_SLOTS.filter(({ slot }) => slot !== 'offhand') : HERO_SLOTS;
const slotKind = slot => slot.startsWith('ring') ? 'ring' : slot;
const fitsSlot = (item, actor, slot) => (actor.guildForm !== 'Grande Lobo' && !(actor.className === 'Vanguard' && slot === 'offhand')) && item.slot === slotKind(slot) && (actor.className === 'Peasant' ? !!item.peasant && (!item.prof || item.prof.includes(actor.profession)) : !item.peasant && (!item.classes || item.classes.includes(actor.className)));
const gearBonus = (actor, key) => actor.guildForm === 'Grande Lobo' ? 0 : Object.values(gearOf(actor)).reduce((sum, id) => {
  const item = gearItem(id);
  if (!item || (item.crafted && ((item.structuralCondition || 0) <= 0 || (key === 'atk' && item.sharp && (item.edgeCondition || 0) <= 0)))) return sum;
  return sum + (item.bonus?.[key] || 0);
}, 0);
const bonusText = bonus => Object.entries(bonus).map(([key, value]) => ['work', 'speed', 'build'].includes(key) ? `+${Math.round(value * 100)}% ${BONUS_LABELS[key]}` : `+${value} ${BONUS_LABELS[key]}`).join(', ');
const carryLoad = actor => (CARRY_LOAD + gearBonus(actor, 'carry') + Math.floor(skillOf(actor, 'hauling') / 25)) * (actor.handcart ? 2 : 1);
// Bônus de trabalho de quem está escalado nesta construção: equipamento e metade do bônus da profissão.
function crewWork(building) {
  return state.workers.filter(worker => worker.alive && worker.buildSite == null && (worker.workplace ? worker.workplace.site : worker.jobSite) === building.site)
    .reduce((sum, worker) => sum + gearBonus(worker, 'work') + tradeWorkBonus(worker, hookOf(building)) / 2, 0);
}
const armoryTier = () => state.buildings.filter(building => building.type === 'armory' && isDone(building))
  .reduce((best, armory) => Math.max(best, ARMORY_LEVELS[Math.min(armory.level || 0, ARMORY_LEVELS.length - 1)].tierCap), 0);
function weaponStockForSale() {
  return marketBuildings().filter(isDone).flatMap(market => marketEntries(market).filter(entry => entry.instance).map(entry => ({
    market, entry, id: entry.instance, item: craftedWeapon(entry.instance),
  })).filter(({ item, entry }) => item?.location === 'market' && item.catalogKey === entry.key));
}
function canSwapWeapon(actor, item, fromInventory) {
  if (!fitsSlot(item, actor, item.slot) || weaponUnderRepair(item.id)) return false;
  const previous = craftedWeapon(gearOf(actor)[item.slot]);
  if (previous && weaponUnderRepair(previous.id)) return false;
  return !previous || storedUnits() + (fromInventory ? 0 : 1) <= storageCap() + 1e-6;
}
function swapWeapon(actor, item, fromInventory) {
  if (!canSwapWeapon(actor, item, fromInventory)) return false;
  const previous = craftedWeapon(gearOf(actor)[item.slot]);
  if (fromInventory) {
    const index = state.items.indexOf(item.id);
    if (index < 0 || item.location !== 'inventory') return false;
    state.items.splice(index, 1);
  }
  if (previous) {
    state.items.push(previous.id);
    previous.location = 'inventory';
  }
  item.location = actor.id;
  gearOf(actor)[item.slot] = item.id;
  return true;
}
function bestPurchase(actor, tier) {
  const order = actor.className === 'Peasant' ? PEASANT_PRIORITY.filter(slot => actor.profession || slot !== 'tool') : (SLOT_PRIORITY[actor.trait] || SLOT_PRIORITY.default);
  for (const slot of order) {
    const current = gearItem(gearOf(actor)[slot]);
    const options = slot === 'weapon' ? weaponStockForSale()
      : [...weaponStockForSale().filter(({ item }) => item.slot === slot),
        ...Object.entries(GEAR).filter(([, item]) => item.slot !== 'weapon').map(([id, item]) => ({ id, item }))];
    const upgrade = options.filter(({ item }) => item.tier <= tier && item.price <= purseOf(actor)
      && (slot === 'weapon' ? weaponIsUpgrade(actor, item, item.catalogKey)
        : fitsSlot(item, actor, slot) && item.tier > (current?.tier || 0)));
    if (upgrade.length) return { ...upgrade.sort((a, b) => b.item.tier - a.item.tier)[0], slot };
  }
  return null;
}
function completeArmoryPurchase(actor, buy) {
  const price = buy.item.price;
  if (purseOf(actor) < price) return false;
  if (buy.entry) {
    if (buy.item.tier > armoryTier() || !marketBuildings().includes(buy.market) || !isDone(buy.market) || !marketEntries(buy.market).includes(buy.entry)
        || buy.entry.instance !== buy.item.id || buy.item.location !== 'market' || !swapWeapon(actor, buy.item, false)) return false;
    removeMarketStock(buy.market, buy.entry, 1);
    recordMarketSale(buy.entry.key, 1);
  } else {
    const previous = craftedWeapon(gearOf(actor)[buy.slot]);
    if (previous) {
      if (storedUnits() + 1 > storageCap() + 1e-6) return false;
      previous.location = 'inventory';
      state.items.push(previous.id);
    }
    gearOf(actor)[buy.slot] = buy.id;
  }
  actor.purse = purseOf(actor) - price;
  // Arma vem do estoque de um Mercado; o resto do equipamento é vendido pelo Arsenal.
  const category = 'equipment';
  if (buy.entry?.owner === 'merchant') recordMerchantSale(buy.market, price, category, buy.item.name);
  else recordSale(buy.market || openArmory(), price, category, buy.item.name);
  state.armorySales = (state.armorySales || 0) + price;
  return true;
}
// Uma vez por hora de jogo: quem está livre pode passar no Arsenal. No máximo uma compra por dia por pessoa.
function shopAtArmory() {
  const tier = armoryTier();
  if (!tier) return;
  const day = Math.floor(state.minutes / 1440);
  [...state.heroes, ...state.workers].filter(actor => actor.alive && actor.buildSite == null && !(actor.drinkUntil > state.minutes) && actor.lastShopDay !== day).forEach(actor => {
    if (actor.className !== 'Peasant' && heroSatiety(actor) <= HERO_NEEDS.seekAt) return;
    if (Math.random() > 0.3) return;
    const buy = bestPurchase(actor, tier);
    if (!buy || !completeArmoryPurchase(actor, buy)) return;
    actor.lastShopDay = day;
    say(`${actor.name} comprou ${buy.item.name} no Arsenal por ${buy.item.price} de ouro.`, `${actor.name} saiu do Arsenal com ${buy.item.name}. E com a bolsa mais leve.`);
  });
}
function weaponIsUpgrade(actor, item, key) {
  if (!fitsSlot(item, actor, 'weapon')) return false;
  const currentId = gearOf(actor).weapon;
  const current = gearItem(currentId);
  return item.tier > (current?.tier || 0) || (!current?.manufactured && item.tier === current?.tier
    && (key === currentId || (item.bonus.atk || 0) > (current.bonus.atk || 0)));
}
function automaticWeaponDemand() {
  const tier = armoryTier() || 3;
  const stock = new Map();
  const stocked = new Set([
    ...state.items,
    ...marketBuildings().flatMap(market => marketEntries(market).map(entry => entry.instance).filter(Boolean)),
    ...state.buildings.map(building => building.weaponJob?.output?.id).filter(Boolean),
  ]);
  for (const id of stocked) {
    const key = craftedWeapon(id)?.catalogKey;
    if (key) stock.set(key, (stock.get(key) || 0) + 1);
  }
  for (const building of state.buildings) {
    const key = building.weaponOrder?.recipeKey || (building.weaponJob?.output ? null : building.weaponJob?.recipeKey);
    if (key) stock.set(key, (stock.get(key) || 0) + 1);
  }
  const demand = new Map();
  for (const recipe of WEAPON_RECIPES) {
    if (recipe.definition.tier > tier || stock.get(recipe.key)) continue;
    const buyers = state.heroes.filter(hero => hero.alive && weaponIsUpgrade(hero, recipe.definition, recipe.key));
    if (!buyers.length) continue;
    const affordable = buyers.filter(hero => purseOf(hero) >= recipe.price).length;
    demand.set(recipe.key, affordable * 12 + buyers.length * 2 + Math.min(20, marketDemand(recipe.key)) - recipe.price / 100);
  }
  return demand;
}
function workshopRequirements(recipe) {
  const needs = {}, plannedBatches = {};
  function add(id, qty) {
    needs[id] = (needs[id] || 0) + qty;
    const shortage = Math.max(0, needs[id] - workshopHave(id));
    if (!shortage) return;
    const source = BLACKSMITH_RECIPES.find(item => item.makes[id] && item.id === id);
    if (!source) return;
    const total = Math.ceil(shortage / source.makes[id]);
    const batches = total - (plannedBatches[id] || 0);
    if (batches <= 0) return;
    plannedBatches[id] = total;
    for (const [input, amount] of Object.entries(source.needs)) add(input, amount * batches);
    if (source.fuel) add('charcoal', source.fuel * batches);
  }
  for (const [id, qty] of Object.entries(recipe?.needs || {})) add(id, qty);
  return needs;
}
function automaticMarketStock(market, foodNeeds) {
  const free = marketCapacity(market) - marketUsed(market);
  if (free <= 0) { market.autoStatus = 'Estoque cheio'; return; }
  const openMarkets = marketBuildings().filter(isDone);
  const weapon = state.items.map(craftedWeapon).filter(item => {
    if (!item?.catalogKey || weaponUnderRepair(item.id) || openMarkets.some(shop => marketEntries(shop).some(entry => entry.key === item.catalogKey))) return false;
    return state.heroes.some(hero => hero.alive && weaponIsUpgrade(hero, item, item.catalogKey));
  }).sort((a, b) => marketDemand(b.catalogKey) - marketDemand(a.catalogKey))[0];
  if (weapon && trade(market, weapon.catalogKey, 'stock', 1, weapon.id, false)) {
    market.autoStatus = 'Abastecendo armas compatíveis';
    return;
  }
  if (free <= 5) { market.autoStatus = 'Reservando as últimas 5 vagas para armas'; return; }
  const goods = MARKET_GOODS.filter(good => stockOf(good.id) >= commodityReserve(good.id) + (foodNeeds[good.id] || 0) + 1
    && (marketEntry(market, good.id, 'estate')?.qty || 0) < Math.min(10, 2 + Math.floor(marketDemand(good.id))));
  goods.sort((a, b) => marketDemand(b.id) - marketDemand(a.id) || stockOf(b.id) - stockOf(a.id));
  if (goods.length && trade(market, goods[0].id, 'stock', 1, undefined, false)) {
    market.autoStatus = `Abastecendo ${goods[0].name}`;
  } else market.autoStatus = 'Aguardando excedentes ou vendas';
}

const workingFarmStock = farm => (farm.stock || 0) + (farm.secondaryStock || 0);
const commodityReserve = id => id === 'timber' ? 40 : 6 + (state.diet[id] ? 2 * eaters() : 0);
function industryFoodDemand(buildings) {
  const foodNeeds = {};
  for (const building of buildings) {
    const recipe = building.type === 'bakery' ? bakeryActiveRecipe(building) : building.type === 'butcher' ? butcherActiveRecipe(building) : null;
    for (const [id, qty] of Object.entries(recipe ? recipeNeeds(recipe) : {})) foodNeeds[id] = (foodNeeds[id] || 0) + qty * 4;
    if (building.type === 'mill' && !productionPaused(building)) foodNeeds.wheat = (foodNeeds.wheat || 0) + 8;
  }
  return foodNeeds;
}
function planAutomaticProduction() {
  const buildings = state.buildings.filter(isDone);
  const automatic = buildings.filter(automaticProduction);
  if (!automatic.length && !buildings.some(building => militaryLevel(building))) { state.huntingDemand = {}; return; }
  const demand = automaticWeaponDemand();
  const recipes = allowedWeaponRecipes().filter(recipe => demand.has(recipe.key)).sort((a, b) => demand.get(b.key) - demand.get(a.key));
  const smiths = buildings.filter(building => building.type === 'blacksmith');
  const plannedIndustry = buildings.filter(building => militaryLevel(building) && !building.militaryJob)
    .map(building => {
      const recipes = militaryRecipes(building);
      const chosen = recipes.find(recipe => recipe.id === building.militaryRecipe) || recipes[0];
      return chosen?.level <= producerLevel(building) + 1 ? chosen : null;
    })
    .filter(Boolean);
  const bestWeapon = recipes.find(recipe => smiths.some(smith => producerLevel(smith) + 1 >= recipe.minLevel
    && (automaticProduction(smith) || smith.weaponRecipe === recipe.key)));
  const needs = {};
  for (const recipe of [...plannedIndustry, bestWeapon].filter(Boolean)) {
    for (const [id, qty] of Object.entries(recipe.needs)) needs[id] = (needs[id] || 0) + qty;
  }
  const workshop = workshopRequirements({ needs });
  state.huntingDemand = { elk: Math.max(0, (workshop.sinew || 0) - workshopHave('sinew')), hide: Math.max(0, (workshop.rawHide || 0) - workshopHave('rawHide')) };
  const foodNeeds = industryFoodDemand(buildings);
  const commodityScore = id => commodityReserve(id) + (foodNeeds[id] || 0) + Math.min(20, marketDemand(id)) - stockOf(id);
  let artChanged = false;
  for (const building of automatic) {
    const previous = building.produce;
    building.autoIdle = false;
    switch (building.type) {
      case 'market':
        automaticMarketStock(building, foodNeeds);
        break;
      case 'farm': {
        const options = FARM_TYPES.filter(type => chapterAllows('farms', type.id)).map(type => {
          const id = type.foodId || type.id;
          const peers = buildings.filter(peer => peer !== building && peer.type === 'farm' && peer.produce === type.id).length;
          return { id: type.id, score: commodityScore(id) + (type.secondary ? Math.max(0, commodityScore(type.secondary)) / 2 : 0)
            + (type.id === 'milk' ? Math.max(0, (workshop.cattleHorn || 0) - workshopHave('cattleHorn')) * 12 : 0) - peers * 12 };
        }).sort((a, b) => b.score - a.score);
        const current = options.find(option => option.id === building.produce);
        if (!current || options[0].score > current.score + 2) {
          if (workingFarmStock(building) > 1e-6) building.autoIdle = true;
          else building.produce = options[0].id;
        }
        if (current && options[0].score < -5) building.autoIdle = true;
        building.autoStatus = farmType(building.produce).name + (building.autoIdle ? ' · aguardando' : '');
        break;
      }
      case 'bakery':
      case 'butcher': {
        const choices = building.type === 'bakery' ? BAKERY_RECIPES : BUTCHER_RECIPES;
        const current = building.type === 'bakery' ? bakeryActiveRecipe(building) : butcherActiveRecipe(building);
        const next = choices.filter(recipe => recipeIsUnlocked(building, recipe) && Object.entries(recipeNeeds(recipe)).every(([id, qty]) => (building.pantry?.[id] || 0) + stockOf(id) >= qty))
          .sort((a, b) => commodityScore(b.id) - commodityScore(a.id))[0];
        if (next && !(building.stock > 0)) building.produce = next.id;
        building.autoIdle = !!next && commodityScore(next.id) < -5;
        building.autoStatus = (choices.find(recipe => recipe.id === building.produce) || current).name;
        break;
      }
      case 'blacksmith': {
        if (building.weaponJob || building.weaponOrder || building.repairJob || building.metalJob) break;
        const ready = recipes.find(recipe => demand.has(recipe.key) && recipe.minLevel <= producerLevel(building) + 1
          && Object.entries(recipe.needs).every(([id, qty]) => workshopHave(id) + 1e-9 >= qty));
        if (ready) {
          building.weaponRecipe = ready.key;
          if (placeWeaponOrder(building.site, false)) demand.delete(ready.key);
          building.autoStatus = ready.name;
          break;
        }
        const refining = BLACKSMITH_RECIPES.filter(recipe => {
          const scale = refinementScale(recipe);
          return recipe.minLevel <= producerLevel(building) + 1 && scale > 0 && (!recipe.component || scale === 1)
            && workshopHave('charcoal') + 1e-9 >= recipe.fuel * scale
            && Object.keys(recipe.makes).some(id => (workshop[id] || 0) > workshopHave(id));
        })
          .sort((a, b) => (workshop[b.id] || 0) - workshopHave(b.id) - ((workshop[a.id] || 0) - workshopHave(a.id)))[0];
        if (refining) building.produce = refining.id;
        else building.autoIdle = true;
        building.autoStatus = refining?.name || (bestWeapon ? `Buscando insumos para ${bestWeapon.name}` : 'Aguardando demanda de armas');
        break;
      }
      case 'lumber': {
        const grove = buildingMapId(building) === 'wilds' && (building.mapSet || 1) === WILDLIFE_MAP_SET && state.groves.find(item => item.logs > 0 && workshopHave(item.id) < (workshop[item.id] || 0));
        building.grove = grove?.id || '';
        const timberGoal = commodityReserve('timber') + Math.max(20, Math.ceil(marketDemand('timber'))) + (workshop.timber || 0);
        building.autoIdle = !grove && state.timber >= timberGoal;
        building.autoStatus = grove?.name || (building.autoIdle ? 'Reserva de madeira atendida' : 'Madeira comum');
        break;
      }
      case 'mine': {
        const seams = pitSeams(building).filter(seam => seam.remainingGrams > 0 && (seam.access !== 'deep' || building.level >= 1));
        const shortage = seam => (workshop[MINERAL_SEAMS[seam.mineral].id] || 0) - workshopHave(MINERAL_SEAMS[seam.mineral].id);
        const next = seams.sort((a, b) => shortage(b) - shortage(a))[0];
        const previous = selectedSeam(building);
        const clearingStock = building.stockGrams > 0 && next && next.id !== previous?.id;
        if (next && !clearingStock) building.selectedSeamId = next.id;
        building.autoIdle = clearingStock || !next || shortage(next) <= 0;
        building.autoStatus = clearingStock ? 'Entregando o minério antes de trocar de veio'
          : building.autoIdle ? 'Aguardando demanda de minério' : oreName(next.mineral);
        break;
      }
      case 'quarry': {
        const nextOrder = building.level >= 1 && state.stone >= 40 && state.marble < 25 ? 'marble' : 'rubble';
        const clearingStone = nextOrder !== building.quarryOrder && (building.stockStone > 0 || building.stockMarble > 0);
        if (!building.quarryWork && !clearingStone) {
          building.quarryOrder = nextOrder;
          const deposit = stoneDepositForPit(building);
          if (selectedQuarryFace(building)?.looseMassKg <= 0) {
            const face = deposit?.faces.find(item => item.benchLevel <= (building.level || 0) && item.looseMassKg > 0);
            if (face) building.quarryFaceId = face.id;
          }
        }
        building.autoIdle = !building.quarryWork && (clearingStone || (building.quarryOrder === 'marble' ? state.marble >= 25 : state.stone >= 80));
        building.autoStatus = clearingStone ? 'Entregando a pedra antes de trocar a produção' : building.autoIdle ? 'Reserva de pedra atendida' : QUARRY_ORDERS.find(order => order.id === building.quarryOrder)?.label || 'Pedra de Construção';
        break;
      }
      case 'mill':
        building.autoIdle = commodityScore('flour') < -5;
        building.autoStatus = building.autoIdle ? 'Reserva de farinha atendida' : 'Moendo trigo';
        break;
      case 'emberLab':
        building.autoIdle = state.ember >= Math.max(4, workshop.ember || 0);
        building.autoStatus = building.autoIdle ? 'Reserva de Ember atendida' : 'Processando Dead Remains';
        break;
    }
    artChanged ||= previous !== building.produce;
  }
  return artChanged;
}
function shopAtMarket() {
  const day = Math.floor(state.minutes / 1440);
  const markets = marketBuildings().filter(isDone);
  if (!markets.some(market => marketEntries(market).some(entry => !entry.instance))) return;
  for (const actor of [...state.heroes, ...state.workers]) {
    if (!actor.alive || actor.buildSite != null || actor.lastMarketDay === day || actor.drinkUntil > state.minutes || Math.random() > .3) continue;
    for (const market of markets) {
      const entry = marketEntries(market).find(stock => {
        const good = MARKET_GOODS.find(item => item.id === stock.key);
        return good && availableMarketFood(market, stock) >= 1 && good.buy <= purseOf(actor)
          && (actor.className === 'Peasant' || (!HERO_FOOD[stock.key] && heroSatiety(actor) > HERO_NEEDS.seekAt));
      });
      if (!entry) continue;
      const good = MARKET_GOODS.find(item => item.id === entry.key);
      removeMarketStock(market, entry, 1);
      recordMarketSale(entry.key, 1);
      actor.purse = purseOf(actor) - good.buy;
      actor.lastMarketDay = day;
      if (entry.owner === 'merchant') recordMerchantSale(market, good.buy, goodsCategory(good.id), good.name);
      else recordSale(market, good.buy, goodsCategory(good.id), good.name);
      say(`${actor.name} comprou ${good.name} no Mercado por ${good.buy} de ouro.`);
      break;
    }
  }
}
function upgradeArmory(site) {
  const armory = state.buildings.find(building => building.site === site && building.type === 'armory' && isDone(building));
  const nextIndex = (armory?.level || 0) + 1;
  const next = armory && ARMORY_LEVELS[nextIndex];
  if (!next) return;
  if (state.gold < next.gold || state.timber < next.wood || state.stone < next.stone) { showConstructionWarning('Ampliação do Arsenal', constructionCostShortfall(next)); return; }
  state.gold -= next.gold;
  state.timber -= next.wood;
  state.stone -= next.stone;
  armory.armoryUpgradeTo = nextIndex + 1;
  armory.underConstruction = true;
  armory.progress = 0;
  armory.builderId = null;
  assignBuilders();
  renderSites(); renderPanel(); updateHud();
  const worker = armory.builderId != null ? findActor(armory.builderId) : null;
  say(worker ? `Reforma do Arsenal para o nível ${nextIndex + 1} iniciada. ${worker.name} vai trabalhar nela.` : `Reforma do Arsenal para o nível ${nextIndex + 1} iniciada. Falta um camponês livre para a obra.`);
}
function armoryBoxHTML(armory) {
  const level = armory.level || 0;
  const next = ARMORY_LEVELS[level + 1];
  const tierCap = ARMORY_LEVELS[Math.min(level, ARMORY_LEVELS.length - 1)].tierCap;
  const forSale = [
    ...Object.entries(GEAR).filter(([, item]) => item.slot !== 'weapon').map(([iconKey, item]) => ({ item, iconKey, recipeKey: null })),
    ...[...WEAPON_CATALOG.entries()].map(([recipeKey, recipe]) => ({ item: recipe.definition, iconKey: recipe.definition.iconKey || recipeKey, recipeKey })),
  ].filter(({ item }) => item.tier <= tierCap).sort((a, b) => (a.item.peasant === b.item.peasant ? 0 : a.item.peasant ? 1 : -1) || a.item.tier - b.item.tier || a.item.price - b.item.price);
  const saleStock = weaponStockForSale();
  return `<section class="inspector-section"><h4>Melhoria</h4>
    ${next ? `<button type="button" class="hut-upgrade" data-armory-upgrade="${armory.site}">Nível ${level + 2} · até tier ${next.tierCap} · ${costHTML(next.gold, next.wood, next.stone)}</button>` : '<p class="storage-items">Nível máximo. O ferreiro já não dorme.</p>'}</section>
    <section class="inspector-section"><h4>Loja do monarca · até tier ${tierCap}</h4>${monarchShopHTML(tierCap)}</section>
    <details class="inspector-section"><summary>À venda para heróis e camponeses · ${forSale.length} itens</summary>
    <p class="storage-items">Heróis e camponeses compram sozinhos, com o próprio ouro. As armas vêm do estoque dos Mercados abertos. O ouro vai para o dono da mercadoria.</p>
    <ul class="shop-list">${forSale.map(({ item, iconKey, recipeKey }) => `<li>${gearIconHTML(item, item.name, iconKey)}<span><b>${item.name}</b><small>${item.peasant ? (item.prof ? item.prof.map(id => PROFESSIONS[id].name).join(', ') : 'Qualquer camponês') : item.classes ? item.classes.join(', ') : 'Qualquer herói'} · ${bonusText(item.bonus)}${item.slot === 'weapon' ? ` · ${saleStock.filter(stock => stock.entry.key === recipeKey).length || 'Sem estoque'}` : ''}</small></span><em>${item.price}</em></li>`).join('')}</ul></details>`;
}
function gearHTML(actor) {
  if (actor.className === 'Bandit' || actor.className === 'Monster') return '';
  return `<div class="sheet-section-label">EQUIPAMENTO</div><div class="equip-grid">${slotsFor(actor).map(({ slot, label }) => {
    const item = gearItem(gearOf(actor)[slot]);
    const condition = item?.crafted ? `<em>Estrutura ${formatMass(item.structuralCondition)}/${formatMass(item.structuralMax)}${item.sharp ? ` · gume ${formatMass(item.edgeCondition)}/${formatMass(item.edgeMax)}` : ''}</em>` : '';
    return `<div class="equip-slot${item ? '' : ' empty'}">${gearIconHTML(item, label, gearOf(actor)[slot])}<span><small>${label}</small><b>${item ? item.name : 'Vazio'}</b><em>${item ? `${bonusText(item.bonus)}. ${item.about}` : ''}</em>${condition}</span></div>`;
  }).join('')}</div>${actor.className !== 'Peasant' ? craftedWeaponOptionsHTML(actor) : ''}`;
}
function craftedWeaponOptionsHTML(actor) {
  const candidates = (state.items || []).map(id => craftedWeapon(id)).filter(item => item && fitsSlot(item, actor, item.slot));
  if (!candidates.length) return '';
  return `<section class="inspector-section"><h4>Equipamentos fabricados no depósito</h4><div class="pit-crew">${candidates.map(item => `<button type="button" class="pit-worker" data-action="equip-crafted-weapon" data-actor="${actor.id}" data-item="${item.id}"><b>${item.name}</b><small>${item.crafted ? `${WEAPON_MATERIAL_LABELS[item.materialId]} · estrutura ${formatMass(item.structuralCondition)}/${formatMass(item.structuralMax)}${item.sharp ? ` · gume ${formatMass(item.edgeCondition)}/${formatMass(item.edgeMax)}` : ''} · ` : ''}${bonusText(item.bonus)}</small></button>`).join('')}</div></section>`;
}
function equipCraftedWeapon(actorId, itemId) {
  const actor = findActor(actorId), item = craftedWeapon(itemId);
  if (!actor || actor.className === 'Peasant' || !item || !fitsSlot(item, actor, item.slot) || !(state.items || []).includes(itemId)) return;
  if (!swapWeapon(actor, item, true)) { say('O equipamento está em reparo ou o depósito está cheio.'); return; }
  say(`${actor.name} equipou ${item.name}.`);
  updateHud(); renderPanel(); renderMenu();
}

// Tabelas de atributos de combate: [Vida, Ataque, Magia, Defesa, Destreza] no nível 1; mov = Movimento.
// Todas as classes crescem no mesmo ritmo (+16% do valor inicial por nível, até o nível 30). Assim o equilíbrio
// entre classes é o mesmo no nível 1 e no 30, e só a diferença de nível muda quem leva vantagem.
// Referência contra um Salteador do mesmo nível (golpes para matá-lo / golpes que ele precisa):
// Warrior 3/12, Heavy Knight 4/18, Paladin 4/13, Lancer 3/8, Archer 3/5, Assassin 2/5, Mage 2/4, Healer 7/7, Camponês −/5.
const STAT_GROWTH = 0.16;
const statTable = (mov, base) => ({
  mov, stats: Array.from({ length: 30 }, (_, i) => base.map(value => Math.round(value * (1 + STAT_GROWTH * i)))),
});
const EMBER_CLASSES = {
  swordsman: statTable(5, [40, 11, 0, 10, 4]),
  moonwardenWerewolf: statTable(5, [49, 14, 0, 12, 5]),
  moonwardenGreatWolf: statTable(6, [58, 22, 0, 14, 8]),
  vanguard: { mov: 5, stats: [
    [34, 9, 5, 6, 3], [38, 11, 6, 8, 4], [42, 13, 7, 10, 5], [46, 15, 8, 12, 6], [50, 17, 9, 14, 7],
    [54, 19, 10, 16, 8], [58, 21, 11, 18, 9], [62, 23, 12, 20, 10], [66, 25, 13, 22, 11], [70, 27, 14, 24, 12],
    [74, 29, 15, 26, 13], [78, 31, 16, 28, 14], [82, 33, 17, 30, 15], [86, 35, 18, 32, 16], [90, 37, 19, 34, 17],
    [94, 39, 20, 36, 18], [98, 41, 21, 38, 19], [102, 43, 22, 40, 20], [106, 45, 23, 42, 21], [110, 47, 24, 44, 22],
    [114, 49, 25, 46, 23], [118, 51, 26, 48, 24], [122, 53, 27, 50, 25], [126, 55, 28, 52, 26], [130, 57, 29, 54, 27],
    [134, 59, 30, 56, 28], [138, 61, 31, 58, 29], [142, 63, 32, 60, 30], [146, 65, 33, 62, 31], [150, 67, 34, 64, 32],
  ] },
  archer: statTable(6, [26, 11, 0, 4, 8]),
  lancer: statTable(5, [34, 11, 0, 7, 5]),
  mage: statTable(5, [22, 3, 14, 3, 6]),
  conjurer: statTable(5, [20, 3, 12, 2, 8]),
  healer: statTable(5, [30, 6, 8, 6, 6]),
  paladin: statTable(5, [42, 9, 6, 11, 4]),
  heavyKnight: statTable(4, [50, 10, 0, 15, 3]),
  ranger: statTable(6, [28, 12, 0, 5, 9]),
  assassin: statTable(6, [26, 15, 0, 4, 12]),
  templar: statTable(5, [36, 11, 4, 9, 4]),
  elementalist: statTable(5, [24, 3, 16, 3, 7]),
  warlock: statTable(5, [24, 3, 17, 3, 6]),
  sorcerer: statTable(5, [22, 3, 14, 3, 9]),
  necromancer: statTable(5, [24, 3, 14, 4, 7]),
  bishop: statTable(5, [30, 5, 11, 6, 7]),
  cleric: statTable(5, [36, 9, 8, 9, 5]),
  peasant1: statTable(4, [30, 6, 0, 5, 3]),
  villagerF1: statTable(4, [28, 5, 0, 4, 5]),
  captain: statTable(4, [60, 11, 0, 7, 4]),
  rogue: statTable(6, [25, 8, 0, 3, 5]),
  brigandCrossbowman: statTable(3, [20, 9, 0, 2, 6]),
};

// Cada classe do jogo usa a tabela da classe equivalente do Ember. Sentinel não existe no Ember e usa a do Lanceiro;
// o herdeiro usa a do Capitão; camponeses usam Camponês e Aldeã.
const CLASS_TABLE = {
  MoonWarden: 'swordsman', 'Lobisomem de machado e escudo': 'moonwardenWerewolf', 'Grande Lobo': 'moonwardenGreatWolf',
  Vanguard: 'vanguard', Swordsmaster: 'vanguard', WarBringer: 'vanguard',
  Warrior: 'swordsman', Archer: 'archer', Lancer: 'lancer', 'Black Mage': 'mage', Conjurer: 'conjurer', Healer: 'healer',
  Paladin: 'paladin', 'Heavy Knight': 'heavyKnight', Ranger: 'ranger', Assassin: 'assassin', Sentinel: 'lancer', Templar: 'templar',
  Elementalist: 'elementalist', Warlock: 'warlock', Sorcerer: 'sorcerer', Necromancer: 'necromancer', Bishop: 'bishop', Cleric: 'cleric',
};
const isFemalePeasant = actor => actor.spriteId === 'female-peasant';
function tableFor(actor) {
  if (actor === 'heir') return EMBER_CLASSES.captain;
  if (actor.className === 'Bandit') return EMBER_CLASSES[actor.kind === 'crossbow' ? 'brigandCrossbowman' : 'rogue'];
  if (actor.kind === 'corrosive-slime') return CORROSIVE_SLIME_TABLE;
  if (actor.kind === 'giant-spider') return GIANT_SPIDER_TABLE;
  if (actor.className === 'Monster') return SKELETON_TABLE;
  if (actor.className === 'Peasant') return EMBER_CLASSES[isFemalePeasant(actor) ? 'villagerF1' : 'peasant1'];
  return EMBER_CLASSES[CLASS_TABLE[actor.guildForm || actor.prestige] || CLASS_TABLE[actor.className]] || EMBER_CLASSES.swordsman;
}
function attributesAt(table, level) {
  const [hp, atk, mag, def, dex] = table.stats[Math.max(1, Math.min(HEIR_MAX_LEVEL, level)) - 1];
  return { hp, atk, mag, def, dex, mov: table.mov };
}
function attributesHTML(attrs, actor = null) {
  const rows = [['Vida', attrs.hp, 'hp'], ['Ataque', attrs.atk, 'atk'], ['Magia', attrs.mag, 'mag'], ['Defesa', attrs.def, 'def'], ['Destreza', attrs.dex, 'dex'], ['Movimento', attrs.mov, null]];
  return `<div class="sheet-section-label">ATRIBUTOS</div><dl class="attr-grid">${rows.map(([label, value, key]) => { const extra = actor && key ? statBonus(actor, key) : 0; return `<div><dt>${label}</dt><dd>${value + extra}${extra ? `<small class="attr-bonus">+${extra}</small>` : ''}</dd></div>`; }).join('')}</dl>`;
}
// Atributos-base do Monarca. Depois do nível 1, o jogador recebe pontos para distribuir.
const HEIR_STATS = [
  { key: 'CHA', name: 'Carisma', base: 8, pointsValue: 1, effect: '+0,5% de potência das auras e +0,5 MP máximo por ponto.' },
  { key: 'MAG', name: 'Magia', base: 10, pointsValue: 1, effect: 'Aumenta o dano das magias conforme o % de MAG de cada magia.' },
  { key: 'INT', name: 'Inteligência', base: 9, pointsValue: 1, effect: 'Aumenta a regeneração de MP e concede +0,5 MP máximo por ponto.' },
  { key: 'WIS', name: 'Sabedoria', base: 7, pointsValue: 1, effect: 'Aumenta a regeneração de MP e concede +0,5 MP máximo por ponto.' },
  { key: 'RES', name: 'Resistência', base: 10, pointsValue: 1, effect: '+3 de vida ao casarão por ponto.' },
];
// Valor final de um atributo: base + pontos distribuídos + equipamento.
function heirStat(key) {
  const stat = HEIR_STATS.find(item => item.key === key);
  return stat ? stat.base + (state.heirAttributes?.[key] || 0) * stat.pointsValue + monarchBonus(key) : 0;
}
function heirAttributesHTML() {
  return `<div class="sheet-section-label">ATRIBUTOS · ${state.heirAttributePoints || 0} PONTOS PARA DISTRIBUIR</div><dl class="attr-grid heir-attrs">${HEIR_STATS.map(stat => { const spent = state.heirAttributes?.[stat.key] || 0, base = stat.base + spent * stat.pointsValue, extra = monarchBonus(stat.key), total = base + extra; return `<div title="${stat.name}: base ${stat.base} + ${spent} ponto(s)${stat.pointsValue !== 1 ? ` × ${stat.pointsValue}` : ''}${extra ? ` + ${extra} do equipamento` : ''}. ${stat.effect}"><dt>${stat.key}</dt><dd>${total}${extra ? `<i>+${extra}</i>` : ''}</dd><small>${stat.name} · ${spent} distribuídos</small><div class="heir-stat-controls"><button type="button" data-action="heir-stat-down" data-stat="${stat.key}" aria-label="Retirar 1 ponto de ${stat.name}" ${spent ? '' : 'disabled'}>−</button><button type="button" data-action="heir-stat-up" data-stat="${stat.key}" aria-label="Adicionar 1 ponto a ${stat.name}" ${state.heirAttributePoints ? '' : 'disabled'}>+</button></div></div>`; }).join('')}</dl>`;
}

function adjustHeirAttribute(key, amount) {
  const stat = HEIR_STATS.find(item => item.key === key);
  if (!stat || !Number.isInteger(amount) || Math.abs(amount) !== 1) return;
  const spent = state.heirAttributes?.[key] || 0;
  if (amount > 0) {
    if ((state.heirAttributePoints || 0) < 1) return;
    state.heirAttributes[key] = spent + 1;
    state.heirAttributePoints--;
  } else {
    if (spent < 1) return;
    state.heirAttributes[key] = spent - 1;
    state.heirAttributePoints = (state.heirAttributePoints || 0) + 1;
  }
  window.Monarch?.attributesChanged();
  if (game.slot) writeSave(game.slot);
  renderMenu();
}

function levelHTML(level, xp) {
  const maxed = level >= HEIR_MAX_LEVEL;
  return `<div class="sheet-level">
    <div class="sheet-level-head"><b>Nível ${level}</b><span>de ${HEIR_MAX_LEVEL}</span><small>${maxed ? 'Nível máximo. O tédio também.' : `${xp} / ${xpToNext(level)} XP`}</small></div>
    <div class="xp-bar"><i style="width:${maxed ? 100 : Math.round(xp / xpToNext(level) * 100)}%"></i></div></div>`;
}
// Experiência de heróis e camponeses, na mesma regra do Ember (1 a 30).
// O herdeiro fica com uma parte do XP de cada súdito (herói ou camponês do domínio), sem tirar nada dele.
const HEIR_SUBJECT_SHARE = 0.1;
function gainActorXp(actor, amount) {
  actor.level = actor.level || 1;
  actor.xp = actor.xp || 0;
  if (actor.level >= HEIR_MAX_LEVEL) return 0;
  if (state.workers.includes(actor) || state.heroes.includes(actor)) gainHeirXp(amount * HEIR_SUBJECT_SHARE);
  actor.xp += amount;
  let gained = 0;
  while (actor.level < HEIR_MAX_LEVEL && actor.xp >= xpToNext(actor.level)) { actor.xp -= xpToNext(actor.level); actor.level++; gained++; }
  if (actor.level >= HEIR_MAX_LEVEL) actor.xp = 0;
  return gained;
}
const PEASANT_EPITHETS = ['Três Dedos', 'Sem Sorte', 'do Brejo', 'da Vala', 'de Ninguém', 'do Poço', 'Olho Torto', 'Dente Mole', ...EXTRA_EPITHETS];
function peasantName(female) {
  const firsts = FIRST_NAMES.filter((_, i) => (i % 2 === 1) === female);
  return personName(firsts, PEASANT_EPITHETS);
}
const actorLabel = actor => actor.className === 'Wildlife' ? `${WILDLIFE_NAMES[actor.kind] || 'Animal selvagem'}` : actor.kind === 'giant-spider' ? `Aranha gigante · nível ${actor.level || 1}` : actor.kind === 'corrosive-slime' ? `Slime corrosivo · nível ${actor.level || 1}` : actor.className === 'Monster' ? `Caveira · nível ${actor.level || 1}` : actor.className === 'Bandit' ? (actor.kind === 'crossbow' ? 'Ladrão de besta' : 'Ladrão de espada') : actor.className === 'Peasant' ? (actor.profession === 'collector' ? 'Cobrador' : isFemalePeasant(actor) ? 'Camponesa' : 'Camponês') : `${actor.className}${actor.guildForm && actor.guildForm !== actor.className ? ` · ${actor.guildForm}` : actor.prestige ? ` · ${actor.prestige}` : ''}`;
const findActor = id => [...state.heroes, ...state.workers, ...(state.bandits || [])].find(actor => String(actor.id) === String(id)) || null;
function openActorSheet(actorId) {
  const actor = findActor(actorId);
  if (!actor?.alive) return;
  state.selectedActor = actor.id;
  menu.stack = [];
  showScreen('actor', { id: actor.id });
}
function actorOrigin(actor) {
  if (actor.className === 'Bandit') return 'Veio pela estrada velha atrás do que não é dele.';
  if (actor.className === 'Monster') return 'Levantou do cemitério dos Wilds. Ninguém sabe o que quer. Ela também não.';
  if (actor.className === 'Peasant' && homeOf(actor)) return 'Veio morar no casebre. Não tinha pra onde ir mesmo.';
  if (actor.className === 'Peasant') return actor.workplace ? `Veio com ${actor.workplace.type === 'mill' ? 'o moinho' : 'a fazenda'}. Não tinha pra onde ir mesmo.` : 'Veio junto com o casarão, como as dívidas.';
  if (actor.home === 'manor') return 'Veio junto com o casarão. Ninguém lembra de ter contratado.';
  return 'Chegou atraído pelas construções do domínio. Ninguém perguntou de onde.';
}


// ==========================================================================
// Comida e felicidade, no estilo Lords of the Realm: estoque por alimento, ração escolhida
// e cardápio servido. Carne e variedade alegram; ração pequena e fome entristecem.
// ==========================================================================
// feeds: quanto cada unidade alimenta. O pão é a base (1×): 1 de pão mata 1 de fome.
// baked: sai da Padaria, não de fazenda nem moinho.
const FOOD_TYPES = [
  { id: 'flour', name: 'Farinha', art: 'mill-body', mood: 2, feeds: 1, note: 'Sai do moinho. Eles que cozinhem em casa.' },
  { id: 'wheat', name: 'Trigo', art: 'farm-wheat', raw: true, feeds: 0, note: 'Cru não serve pra nada. Vai pro moinho virar farinha.' },
  { id: 'garlic', name: 'Alho', art: 'farm-garlic', mood: 1, feeds: 1, note: 'Afasta strigoi. E todo o resto também.' },
  { id: 'onion', name: 'Cebolas', art: 'farm-onion', icon: 'apothecary-photoreal-v01/icon-onion.png', mood: 1, feeds: 1, note: 'Colhida na fazenda e usada em receitas da padaria.' },
  { id: 'pork', name: 'Suínos', art: 'farm-bacon', raw: true, feeds: 0, note: 'Matéria-prima do açougue.' },
  { id: 'chicken', name: 'Carne de frango', art: 'farm-eggs', raw: true, feeds: 0, note: 'Produção secundária do galinheiro; matéria-prima do açougue.' },
  { id: 'beef', name: 'Carne de vaca', art: 'farm-milk', raw: true, feeds: 0, note: 'Produção secundária da fazenda de leite; matéria-prima do açougue.' },
  { id: 'bacon', name: 'Bacon', art: 'farm-bacon', icon: 'icon-market-bacon-photo-v01.png', meat: true, mood: 2, feeds: 1, note: 'Processado no açougue a partir de suínos.' },
  { id: 'eggs', name: 'Ovos', art: 'farm-eggs', mood: 1, feeds: 2, note: 'Variedade. Os camponeses notam.' },
  { id: 'milk', name: 'Leite', art: 'farm-milk', mood: 1, feeds: 1, note: 'Variedade. Às vezes azeda antes.' },
  { id: 'bread', name: 'Pão', art: 'bread', baked: true, mood: 2, feeds: 1, note: 'Da padaria. Duro como a vida, mas é pão.' },
  { id: 'cheese', name: 'Queijo', art: 'cheese', baked: true, mood: 2, feeds: 2, note: 'Da padaria. Farinha e leite que resolveram durar mais.' },
  { id: 'quiche', name: 'Quiche Lorraine', art: 'quiche', baked: true, meat: true, mood: 3, feeds: 4, note: 'Da padaria. Comida de nobre na mesa de servo. Ninguém conta pro Barão.' },
  { id: 'sausage', name: 'Linguiça', art: 'sausage', meat: true, mood: 2, feeds: 1, note: 'Processada no açougue.' },
  { id: 'nuggets', name: 'Chicken Nuggets', art: 'chicken-nuggets', meat: true, mood: 2, feeds: 1, note: 'Processado no açougue.' },
  { id: 'wings', name: 'Buffalo Wings', art: 'buffalo-wings', meat: true, mood: 2, feeds: 1, note: 'Processadas no açougue.' },
  { id: 'hamburger', name: 'Hambúrguer', art: 'hamburger', meat: true, mood: 2, feeds: 1, note: 'Processado no açougue.' },
  { id: 'steak', name: 'Filé', art: 'steak', meat: true, mood: 2, feeds: 1, note: 'Processado no açougue.' },
  { id: 'parmesanSteak', name: 'Filé à Parmegiana', art: 'parmesan-steak', baked: true, meat: true, mood: 3, feeds: 3, note: 'Filé com queijo, preparado no açougue.' },
  { id: 'boarMeat', name: 'Carne de Javali', art: 'boar-meat', icon: 'boar-meat-v01.png', raw: true, feeds: 0, note: 'Carne crua recolhida dos javalis; vai para o açougue.' },
  { id: 'elkMeat', name: 'Carne de Alce', art: 'elk-meat', icon: 'elk-meat-v01.png', raw: true, feeds: 0, note: 'Carne crua recolhida dos alces; vai para o açougue.' },
  { id: 'roastBoar', name: 'Javali Assado', art: 'roast-boar', icon: 'roast-boar-v01.png', meat: true, mood: 2, feeds: 2, note: 'Carne de javali assada no açougue.' },
  { id: 'garlicBoar', name: 'Javali ao Alho', art: 'garlic-boar', icon: 'garlic-boar-v01.png', meat: true, mood: 3, feeds: 4, note: 'Javali assado com alho no açougue.' },
  { id: 'roastElk', name: 'Alce Assado', art: 'roast-elk', icon: 'roast-elk-v01.png', meat: true, mood: 2, feeds: 2, note: 'Carne de alce assada no açougue.' },
  { id: 'elkStew', name: 'Ensopado de Alce', art: 'elk-stew', icon: 'elk-stew-v01.png', meat: true, mood: 3, feeds: 4, note: 'Ensopado de alce com leite e batatas, feito no açougue.' },
  { id: 'elkGarlic', name: 'Alce ao Alho', art: 'garlic-boar', icon: 'elk-garlic-roast-icon-v01.png', meat: true, mood: 3, feeds: 4, note: 'Alce assado com alho no açougue.' },
  { id: 'elkPie', name: 'Torta Rústica de Alce', icon: 'elk-pie-icon-v01.png', baked: true, meat: true, mood: 4, feeds: 5, note: 'Alce, cebola e ovo assados em massa na padaria.' },
  { id: 'garlicFlatbread', name: 'Pão achatado de alho', icon: 'icon-food-garlic-flatbread-photo-v01.webp', baked: true, mood: 2, feeds: 1, note: 'Farinha e alho assados juntos na padaria.' },
  { id: 'onionFlatbread', name: 'Pão de cebola', icon: 'onion-industry-v01/onion-flatbread.png', baked: true, mood: 2, feeds: 1, note: 'Pão rústico assado com cebola.' },
  { id: 'onionTart', name: 'Torta de cebola e queijo', icon: 'onion-industry-v01/onion-tart.png', baked: true, mood: 3, feeds: 3, note: 'Cebolas e queijo assados em massa com ovos.' },
  { id: 'onionBaconPie', name: 'Torta de cebola e bacon', icon: 'onion-industry-v01/onion-bacon-pie.png', baked: true, meat: true, mood: 4, feeds: 4, note: 'Torta de cebola com bacon e leite.' },
  { id: 'potatoLoaf', name: 'Pão de batata', icon: 'icon-food-potato-loaf-photo-v01.webp', baked: true, mood: 2, feeds: 1, note: 'Pão reforçado com batata e leite.' },
  { id: 'vegetablePie', name: 'Torta de hortaliças', icon: 'icon-food-vegetable-pie-photo-v01.webp', baked: true, mood: 3, feeds: 3, note: 'Farinha, ovos, batata e cenoura assados.' },
  { id: 'tomatoTart', name: 'Torta de tomate e queijo', icon: 'icon-food-tomato-tart-photo-v01.webp', baked: true, mood: 3, feeds: 3, note: 'Tomate e queijo numa massa de ovos.' },
  { id: 'fishPie', name: 'Torta de truta', icon: 'icon-food-fish-pie-photo-v01.webp', baked: true, meat: true, mood: 4, feeds: 4, note: 'Truta, ovos e leite em massa de farinha.' },
  { id: 'porkStew', name: 'Ensopado de porco', icon: 'icon-food-pork-stew-photo-v01.webp', meat: true, mood: 3, feeds: 4, note: 'Porco, batata e cenoura cozidos juntos.' },
  { id: 'chickenStew', name: 'Ensopado de frango', icon: 'icon-food-chicken-stew-photo-v01.webp', meat: true, mood: 3, feeds: 4, note: 'Frango, batata, cenoura e leite.' },
  { id: 'beefStew', name: 'Ensopado de carne', icon: 'icon-food-beef-stew-photo-v01.webp', meat: true, mood: 4, feeds: 5, note: 'Carne, batata, tomate e alho.' },
  { id: 'stuffedTomatoes', name: 'Tomates recheados', icon: 'icon-food-stuffed-tomatoes-photo-v01.webp', meat: true, mood: 3, feeds: 2, note: 'Tomates recheados com carne e alho.' },
  { id: 'fishStew', name: 'Ensopado de truta', icon: 'icon-food-fish-stew-photo-v01.webp', meat: true, mood: 3, feeds: 4, note: 'Truta, batata, cenoura e leite.' },
  { id: 'hunterPlatter', name: 'Prato do caçador', icon: 'icon-food-hunter-platter-photo-v01.webp', meat: true, mood: 4, feeds: 3, note: 'Caças variadas assadas com batata e alho.' },
  { id: 'farmersFeast', name: 'Banquete da colheita', icon: 'icon-food-farmers-feast-photo-v01.webp', meat: true, mood: 5, feeds: 4, note: 'Carne, ovo e hortaliças preparados para partilhar.' },
  { id: 'potato', name: 'Batatas', art: 'farm-vegetables', icon: 'potato-v01.png', mood: 1, feeds: 2, note: 'Colheita da Fazenda de Hortaliças; também ingrediente do Ensopado de Alce.' },
  { id: 'carrot', name: 'Cenouras', art: 'farm-vegetables', icon: 'carrot-v01.png', mood: 1, feeds: 1, note: 'Colheita da Fazenda de Hortaliças.' },
  { id: 'tomato', name: 'Tomates', art: 'farm-vegetables', icon: 'tomato-v01.png', mood: 1, feeds: 1, note: 'Colheita da Fazenda de Hortaliças.' },
  { id: 'fish', name: 'Truta', art: 'fish', meat: true, mood: 2, feeds: 2, note: 'Alimento direto da pesca; vale 2× e não passa pelo açougue.' },
];
const foodIcon = food => food.icon || `${food.art}-v01.webp`;
const foodFeeds = id => FOOD_TYPES.find(food => food.id === id)?.feeds ?? 1;
const HERO_NEEDS = {
  hungerPerHour: 5, seekAt: 40, emergencyAt: 20, reservationMinutes: 120,
  starvationHpPerHour: .12, staminaPerMinute: 2, attackStamina: 2,
  lodgingPrice: 6, lodgingMinutes: 60, healingPrice: 8, healingFraction: .35,
  activity: { sleeping: .5, resting: .75, idle: 1, walking: 1.25, exploring: 1.5, combat: 2 },
  bands: [
    [80, 'Bem alimentado', 1.05, 1, 1], [60, 'Satisfeito', 1, 1, 1],
    [40, 'Com fome', .95, 1, 1], [20, 'Faminto', 1, .85, .90],
    [Number.MIN_VALUE, 'Desnutrido', 1, .70, .80], [0, 'Inanição', 1, 1, 1],
  ],
  monsterGold: { 1: [2, 5], 2: [4, 10], 3: [8, 20], 4: [15, 35], 5: [25, 60], 6: [50, 100], elite: [100, 250], boss: [250, 1000] },
};
// Cadastro comercial de alimentos próprios para consumo. Farinha, carne crua e ovos crus ficam fora.
const HERO_FOOD = Object.fromEntries([
  [12, 2, ['garlic', 'onion']], [16, 3, ['carrot', 'tomato', 'milk']],
  [28, 5, ['bread', 'garlicFlatbread', 'onionFlatbread', 'potatoLoaf']],
  [35, 6, ['cheese', 'vegetablePie', 'tomatoTart', 'onionTart', 'fish']],
  [40, 7, ['bacon', 'sausage', 'nuggets', 'wings', 'hamburger', 'fishPie']],
  [45, 8, ['steak', 'roastBoar', 'roastElk', 'quiche', 'stuffedTomatoes']],
  [50, 10, ['parmesanSteak', 'garlicBoar', 'elkStew', 'elkGarlic', 'elkPie', 'onionBaconPie', 'porkStew', 'chickenStew', 'beefStew', 'fishStew', 'hunterPlatter', 'farmersFeast']],
  [50, 10, ['tavernMeal']], [75, 16, ['tavernFeast']],
].flatMap(([satiety, price, ids]) => ids.map(id => [id, { satiety, price, kind: 'consumable_food' }])));
const TAVERN_MEALS = {
  tavernMeal: { name: 'Refeição simples', ingredients: { bread: 1, carrot: 1 } },
  tavernFeast: { name: 'Refeição completa', ingredients: { bread: 1, cheese: 1, sausage: 1 } },
};
const heroFoodName = id => TAVERN_MEALS[id]?.name || commodityName(id);
const heroSatiety = hero => Math.max(0, Math.min(100, hero.satiety ?? 100));
const heroHungerBand = hero => HERO_NEEDS.bands.find(([minimum]) => heroSatiety(hero) >= minimum);
const heroStamina = hero => Math.min(100 * heroHungerBand(hero)[3], hero.stamina ?? 100);
const heroNeedsHTML = hero => `<div><dt>Saciedade</dt><dd>${formatMass(heroSatiety(hero))}/100 · ${heroHungerBand(hero)[1]}</dd></div><div><dt>Stamina</dt><dd>${Math.floor(heroStamina(hero))}/${Math.round(100 * heroHungerBand(hero)[3])}</dd></div>${hero.foodOrder ? `<div><dt>Refeição reservada</dt><dd>${heroFoodName(hero.foodOrder.id)}</dd></div>` : ''}`;

function heroActivity(hero) {
  if (hero.combatTarget) return 'combat';
  if (hero.sleepUntil > state.minutes) return 'sleeping';
  if (hero.restUntil > state.minutes || isDrinking(hero)) return 'resting';
  if (hero.bountyId || (!isSingleMap() && hero.mapId === 'wilds')) return 'exploring';
  return hero.route?.length || hero.finalPoint ? 'walking' : 'idle';
}

function reservedHeroFood(site, key, except = null) {
  return state.heroes.filter(hero => hero !== except && hero.alive && hero.foodOrder?.site === site &&
    hero.foodOrder.key === key && hero.foodOrder.expires > state.minutes).length;
}
const availableBuildingFood = (building, key) => Math.max(0, (building[key] || 0) - reservedHeroFood(building.site, key));
const foodMarketKey = entry => `market:${entry.owner}:${entry.key}`;
const availableMarketFood = (building, entry) => Math.max(0, entry.qty - (entry.instance ? 0 : reservedHeroFood(building.site, foodMarketKey(entry))));

function heroFoodOffers(building) {
  if (!isDone(building) || building.sellsFood === false) return [];
  const offers = [];
  const add = (id, key, qty, price = HERO_FOOD[id]?.price, entry = null) => {
    if (HERO_FOOD[id]?.kind === 'consumable_food' && qty >= 1 && price > 0) offers.push({ id, key, qty, price, entry });
  };
  const produced = building.type === 'farm' ? farmFoodId(building) : building.produce;
  add(building.stockFood || produced, 'stock', building.stock);
  add(building.stockFood2, 'stock2', building.stock2);
  if (building.type === 'farm') add(farmType(building.produce).secondary, 'secondaryStock', building.secondaryStock);
  for (const [id, qty] of Object.entries(building.foodForSale || {})) add(id, `menu:${id}`, qty);
  if (building.type === 'market') for (const entry of marketEntries(building)) {
    if (!entry.instance) add(entry.key, foodMarketKey(entry), entry.qty, MARKET_GOODS.find(good => good.id === entry.key)?.buy, entry);
  }
  return offers;
}

function prepareTavernMeals() {
  for (const tavern of state.buildings.filter(building => building.type === 'tavern' && isDone(building) && building.sellsFood !== false)) {
    const menu = tavern.foodForSale ||= {};
    for (const [id, { ingredients }] of Object.entries(TAVERN_MEALS)) {
      const inputs = Object.entries(ingredients);
      if ((menu[id] || 0) >= 2 || !inputs.every(([food, qty]) => stockOf(food) >= qty)) continue;
      for (const [food, qty] of inputs) changeCommodity(food, -qty);
      menu[id] = (menu[id] || 0) + 1;
    }
  }
}

function eatHeroFood(hero) {
  const inventory = hero.personalFood ||= {};
  const id = Object.keys(inventory).filter(id => inventory[id] >= 1 && HERO_FOOD[id])
    .sort((a, b) => HERO_FOOD[b].satiety - HERO_FOOD[a].satiety)[0];
  if (!id) return false;
  if (--inventory[id] === 0) delete inventory[id];
  hero.satiety = Math.min(100, heroSatiety(hero) + HERO_FOOD[id].satiety);
  hero.lastMeal = id;
  return true;
}

function clearHeroFoodOrder(hero) {
  if (!hero.foodOrder) return;
  hero.foodOrder = null;
  if (!hero.combatTarget) {
    hero.route = []; hero.finalPoint = null; hero.terrainRoute = null; hero.wait = 0;
  }
}

function resumeHeroFoodTrip(hero) {
  const trip = hero.resumeAfterMeal;
  if (!trip) return false;
  if (travelToMap(hero, trip.mapId, trip.mapSet)) return true;
  hero.resumeAfterMeal = null;
  hero.task = trip.task;
  const point = { x: trip.x, y: trip.y - 1.2 };
  if (isAt(hero, point)) return false;
  if (!isSingleMap() && trip.mapId === 'wilds') walkTo(hero, point);
  else routeToPoint(hero, point);
  return true;
}

function heroFoodEmergency(id) {
  return !!state.heroEmergencyRations && stockOf(id) >= 1;
}

function chooseHeroFood(hero) {
  let best = null;
  const need = 100 - heroSatiety(hero);
  for (const building of [...state.buildings, ...Object.values(state.fishVendors || {})]) {
    if (!isSingleMap() && (hero.mapSet || 1) !== (building.mapSet || state.mapSet || 1)) continue;
    const offers = heroFoodOffers(building);
    if (!offers.length) continue;
    const distance = taskDistance(hero, building);
    for (const offer of offers) {
      if (offer.price > purseOf(hero) || offer.qty - reservedHeroFood(building.site, offer.key) < 1) continue;
      const quality = FOOD_TYPES.find(food => food.id === offer.id)?.mood || (offer.id === 'tavernFeast' ? 5 : 2);
      const score = Math.min(need, HERO_FOOD[offer.id].satiety) + 2 * quality - offer.price * 2 - distance * .2;
      if (!best || score > best.score) best = { site: building.site, id: offer.id, key: offer.key, price: offer.price, score };
    }
  }
  if (best || !state.heroEmergencyRations || heroSatiety(hero) > HERO_NEEDS.emergencyAt) return best;
  const food = FOOD_TYPES.filter(food => HERO_FOOD[food.id] && heroFoodEmergency(food.id) &&
    stockOf(food.id) - reservedHeroFood('municipal', food.id) >= 1)
    .sort((a, b) => HERO_FOOD[b.id].satiety - HERO_FOOD[a.id].satiety)[0];
  return food ? { site: 'municipal', key: food.id, id: food.id, price: 0 } : null;
}

function heroFoodStep(hero) {
  const order = hero.foodOrder;
  if (!order) return false;
  const emergency = order.site === 'municipal';
  const building = emergency ? MANOR() : state.buildings.find(site => site.site === order.site) || state.fishVendors?.[order.site];
  const offer = building && !emergency && heroFoodOffers(building).find(item => item.id === order.id && item.key === order.key);
  if (!building || !isDone(building) || order.expires <= state.minutes || (emergency ? !heroFoodEmergency(order.id) :
    !offer || offer.price !== order.price || offer.qty - reservedHeroFood(order.site, order.key, hero) < 1 || purseOf(hero) < order.price)) {
    clearHeroFoodOrder(hero);
    return false;
  }
  hero.task = emergency ? 'Buscando ração no Casarão' : `Indo comprar ${heroFoodName(order.id)}`;
  const mapSet = building.mapSet || hero.mapSet || 1;
  if (travelToMap(hero, buildingMapId(building), mapSet)) return true;
  if (!isAt(hero, building)) {
    if (buildingMapId(building) === 'wilds' && !isSingleMap()) walkTo(hero, building);
    else routeToPoint(hero, building);
    return true;
  }
  if (emergency) changeCommodity(order.id, -1);
  else {
    hero.purse = money(purseOf(hero) - order.price);
    if (offer.entry) {
      removeMarketStock(building, offer.entry, 1);
      recordMarketSale(order.id, 1);
    } else if (order.key.startsWith('menu:')) building.foodForSale[order.id]--;
    else building[order.key]--;
    if (offer.entry?.owner === 'merchant') recordMerchantSale(building, order.price, 'food', heroFoodName(order.id));
    else recordSale(building, order.price, 'food', heroFoodName(order.id));
  }
  const inventory = hero.personalFood ||= {};
  inventory[order.id] = (inventory[order.id] || 0) + 1;
  eatHeroFood(hero);
  clearHeroFoodOrder(hero);
  hero.task = `Comeu ${heroFoodName(order.id)}`;
  return true;
}

function heroIncomeStep(hero) {
  if (heroSatiety(hero) > HERO_NEEDS.seekAt) { hero.hungerHunt = null; return false; }
  const mission = considerBounties(hero);
  if (mission) { bountyStep(hero, mission); return true; }
  const goods = Object.keys(hero.workshopLoot || {}).filter(id => hero.workshopLoot[id] >= 1);
  const sale = MARKET_GOODS.find(good => goods.includes(good.id) && good.sell > 0 && state.merchantGold >= good.sell);
  const market = sale && marketBuildings().filter(building => isDone(building) && marketUsed(building) < marketCapacity(building))
    .sort((a, b) => distanceTo(hero, a) - distanceTo(hero, b))[0];
  if (market) {
    hero.task = 'Indo vender saque no Mercado';
    if (travelToMap(hero, buildingMapId(market), market.mapSet || hero.mapSet || 1)) return true;
    if (!isAt(hero, market)) { routeToPoint(hero, market); return true; }
    const entry = marketEntry(market, sale.id, 'merchant', undefined);
    if (entry) entry.qty++;
    else (market.marketStock ||= []).push({ key: sale.id, owner: 'merchant', qty: 1 });
    if (--hero.workshopLoot[sale.id] <= 0) delete hero.workshopLoot[sale.id];
    if (!Object.keys(hero.workshopLoot).length) hero.workshopLoot = null;
    state.merchantGold = money(state.merchantGold - sale.sell);
    lootHero(hero, sale.sell);
    return true;
  }
  // Só arqueiros caçam, e só quando não há carne esperando no chão.
  if (!heroCanHunt(hero) || pendingGroundMeat() >= 3) { hero.hungerHunt = null; return false; }
  const prey = (state.bandits || []).filter(actor => actor.alive && isWildlife(actor) && (actor.mapSet || 1) === (hero.mapSet || 1))
    .sort((a, b) => distanceTo(hero, a) - distanceTo(hero, b))[0];
  hero.hungerHunt = prey?.id || null;
  if (!prey) return false;
  hero.task = 'Caçando para pagar comida';
  travelToMap(hero, prey.mapId || 'city', prey.mapSet || 1);
  return true;
}

function heroPaidServiceStep(hero) {
  if (hero.sleepUntil > state.minutes) {
    hero.task = 'Dormindo na hospedagem'; hero.wait = 1;
    return true;
  }
  if (heroSatiety(hero) <= HERO_NEEDS.seekAt) return false;
  const heal = hpOf(hero) < maxHpOf(hero) * .55;
  const rest = heroStamina(hero) < 30;
  if (!heal && !rest) return false;
  const reserve = Math.min(...Object.values(HERO_FOOD).map(food => food.price));
  const options = [];
  for (const building of state.buildings) {
    if (!isDone(building) || (!isSingleMap() && (building.mapSet || 1) !== (hero.mapSet || 1))) continue;
    if (heal && building.type === 'healer') options.push({ building, price: HERO_NEEDS.healingPrice, kind: 'heal', category: 'health' });
    if (rest && ['hotel', 'tavern'].includes(building.type)) options.push({ building, price: HERO_NEEDS.lodgingPrice, kind: 'rest', category: 'services' });
    for (const entry of marketEntries(building)) {
      if (!heal || entry.instance || entry.qty < 1 || !HERO_HEALING_POTIONS[entry.key]) continue;
      options.push({ building, entry, price: HERO_HEALING_POTIONS[entry.key][0], kind: 'potion', category: 'health' });
    }
    for (const [id, qty] of Object.entries(building.medicineForSale || {})) {
      if (heal && qty >= 1 && HERO_HEALING_POTIONS[id]) options.push({ building, id, price: HERO_HEALING_POTIONS[id][0], kind: 'potion', category: 'health' });
    }
  }
  const offer = options.filter(item => item.price + reserve <= purseOf(hero))
    .sort((a, b) => distanceTo(hero, a.building) + a.price - distanceTo(hero, b.building) - b.price)[0];
  if (!offer) return false;
  const { building, price, kind, category, entry } = offer;
  const potion = offer.id || entry?.key;
  const label = kind === 'rest' ? 'Hospedagem' : kind === 'heal' ? 'Serviço de cura' : APOTHECARY_RECIPES.find(recipe => recipe.id === potion).name;
  if (travelToMap(hero, buildingMapId(building), building.mapSet || hero.mapSet || 1)) return true;
  if (!isAt(hero, building)) { routeToPoint(hero, building); hero.task = `Indo pagar por ${label.toLowerCase()}`; return true; }
  hero.purse = money(purseOf(hero) - price);
  if (entry) removeMarketStock(building, entry, 1);
  else if (potion) building.medicineForSale[potion]--;
  if (entry?.owner === 'merchant') recordMerchantSale(building, price, category, label);
  else recordSale(building, price, category, label);
  if (kind === 'rest') { hero.sleepUntil = state.minutes + HERO_NEEDS.lodgingMinutes; hero.wait = 1; }
  else hero.hp = Math.min(maxHpOf(hero), hpOf(hero) + maxHpOf(hero) * (potion ? HERO_HEALING_POTIONS[potion][1] : HERO_NEEDS.healingFraction));
  return true;
}

const HERO_HEALING_POTIONS = { minorHealingPotion: [6, .25], greaterHealingPotion: [12, .55], supremeHealingPotion: [20, 1] };

function heroHerbStep(hero) {
  if (!HEALER_CLASSES.includes(classOf(hero)) || heroSatiety(hero) <= HERO_NEEDS.seekAt) return false;
  if (!state.buildings.some(site => isDone(site) && (site.type === 'healer' || HEALTH_BUILDINGS.has(site.type)))) return false;
  if (hero.herbLoad) {
    if (travelToMap(hero, 'city', hero.mapSet || 1)) return true;
    const store = nearestStorage(hero);
    if (!isAt(hero, store)) { walkTo(hero, store); return true; }
    if (storedUnits() + 1 > storageCap()) { hero.wait = 3; return true; }
    changeCommodity(hero.herbLoad, 1);
    hero.herbLoad = null;
    return true;
  }
  if (stockOf('menderleaf') >= 2) return false;
  const node = WILD_HERB_NODES.find(plant => plant.herb === 'menderleaf' &&
    (isSingleMap() || plant.mapSet === (hero.mapSet || 1)) && (state.herbRegrowth?.[plant.id] || 0) <= state.minutes);
  if (!node) return false;
  hero.task = 'Coletando ervas para o curandeiro';
  if (travelToMap(hero, 'wilds', node.mapSet)) return true;
  if (!isAt(hero, node)) { if (isSingleMap()) routeToPoint(hero, node); else walkTo(hero, node); return true; }
  (state.herbRegrowth ||= {})[node.id] = state.minutes + 180;
  hero.herbLoad = node.herb;
  renderLairs();
  return true;
}

function prepareHeroMedicine() {
  if (!state.heroes.some(hero => hero.alive && hpOf(hero) < maxHpOf(hero) * .55)) return;
  for (const building of state.buildings.filter(site => isDone(site) && (site.type === 'healer' || HEALTH_BUILDINGS.has(site.type)))) {
    const stock = building.medicineForSale ||= {};
    for (const recipe of APOTHECARY_RECIPES) {
      if (!HERO_HEALING_POTIONS[recipe.id] || (stock[recipe.id] || 0) >= 1 || recipe.level > (building.level || 0) + 1) continue;
      const inputs = Object.entries(recipe.needs);
      if (!inputs.every(([id, qty]) => stockOf(id) >= qty)) continue;
      for (const [id, qty] of inputs) changeCommodity(id, -qty);
      stock[recipe.id] = 1;
    }
  }
}

function advanceHeroNeeds(minutes) {
  for (const hero of state.heroes) {
    if (!hero.alive) continue;
    const activity = heroActivity(hero);
    const before = heroSatiety(hero);
    const loss = HERO_NEEDS.hungerPerHour * HERO_NEEDS.activity[activity] / 60;
    hero.satiety = Math.max(0, before - loss * minutes);
    const [, , regen, capacity] = heroHungerBand(hero);
    hero.stamina = Math.min(100 * capacity, heroStamina(hero) + HERO_NEEDS.staminaPerMinute * regen * minutes);
    if (hero.satiety === 0) {
      hero.hp = hpOf(hero) - maxHpOf(hero) * HERO_NEEDS.starvationHpPerHour * Math.max(0, minutes - before / loss) / 60;
      if (hero.hp <= 0) { killActor(hero, null); continue; }
    }
    if (hero.foodOrder && (hero.foodOrder.expires <= state.minutes ||
        (hero.foodOrder.site === 'municipal' && !heroFoodEmergency(hero.foodOrder.id)))) clearHeroFoodOrder(hero);
    if (hero.satiety > HERO_NEEDS.seekAt || activity === 'combat' || hero.foodOrder) continue;
    if (eatHeroFood(hero)) continue;
    const order = chooseHeroFood(hero);
    if (!order) continue;
    const destination = hero.finalPoint || PATH_NODES[hero.route?.at(-1)];
    if (destination && !hero.bountyId && !hero.tavernTripSite && !hero.resumeAfterMeal) {
      hero.resumeAfterMeal = { x: destination.x, y: destination.y, mapId: hero.mapId || 'city', mapSet: hero.mapSet || 1, task: hero.task };
    }
    if (hero.drinkUntil > state.minutes || hero.tavernTripSite != null) interruptTavernVisit(hero);
    hero.sleepUntil = 0; hero.hungerHunt = null;
    hero.foodOrder = { ...order, expires: state.minutes + HERO_NEEDS.reservationMinutes };
    hero.route = []; hero.finalPoint = null; hero.terrainRoute = null; hero.wait = 0;
  }
}

function distributeMonsterGold(victim, killer) {
  if (!isHostile(victim) && !isWildlife(victim)) return;
  const participants = state.heroes.filter(hero => hero.alive && (hero === killer || victim.goldParticipants?.includes(hero.id)));
  if (!participants.length) return;
  const rank = victim.boss ? 'boss' : victim.elite ? 'elite' : victim.tier || Math.max(1, Math.min(6, victim.level || 1));
  const [low, high] = HERO_NEEDS.monsterGold[rank] || HERO_NEEDS.monsterGold[1];
  const cents = 100 * (low + Math.floor(Math.random() * (high - low + 1)));
  const share = Math.floor(cents / participants.length);
  participants.forEach((hero, i) => lootHero(hero, (share + (i < cents % participants.length ? 1 : 0)) / 100));
}

function recordHeroCombatContribution(hero, opponent) {
  if (!state.heroes.includes(hero) || !opponent?.alive || (!isHostile(opponent) && !isWildlife(opponent))) return;
  const participants = opponent.goldParticipants ||= [];
  if (!participants.includes(hero.id)) participants.push(hero.id);
}
const recipeStockText = (recipe, stock) => Object.entries(recipeNeeds(recipe)).map(([id, qty]) => `${format(stock[id] || 0)} de ${foodName(id)}${qty > 1 ? ` (precisa ${qty})` : ''}`).join(' · ');
const RATIONS = [
  { label: 'Nenhuma', mult: 0, mood: -20 }, { label: 'Meia', mult: 0.5, mood: -8 }, { label: 'Normal', mult: 1, mood: 0 },
  { label: 'Dobrada', mult: 2, mood: 5 }, { label: 'Tripla', mult: 3, mood: 10 },
];
// Imposto: 0% alegra, 10% é neutro, 20% entristece.
const TAX_MAX = TAX_RATE_MAX;
const taxMood = () => Math.round(10 - (state.taxPercent ?? 5));
// Felicidade muda uma vez por semana, à meia-noite do 7º dia: anda até MOOD_WEEKLY_STEP pontos
// na direção da média da semana (50 + efeitos), no estilo de turno do Lords of the Realm.
const MOOD_WEEKLY_STEP = 10;
const moodWeekAverage = () => (state.moodTime > 0 ? state.moodSum / state.moodTime : state.moodTarget ?? state.happiness);
// Calendário: usa o mesmo relógio (state.minutes) e a mesma semana de 7 dias da felicidade.
// Um mês tem 4 semanas e um ano tem 12 meses. O jogo começa no dia 1 do mês 1 do ano 1.
const DAYS_PER_WEEK = 7;
const WEEKS_PER_MONTH = 4;
const MONTHS_PER_YEAR = 12;
const DAYS_PER_MONTH = DAYS_PER_WEEK * WEEKS_PER_MONTH;
const DAYS_PER_YEAR = DAYS_PER_MONTH * MONTHS_PER_YEAR;
function gameDate(minutes = state.minutes) {
  const days = Math.floor(minutes / 1440);
  return { day: days % DAYS_PER_MONTH + 1, month: Math.floor(days / DAYS_PER_MONTH) % MONTHS_PER_YEAR + 1, year: Math.floor(days / DAYS_PER_YEAR) + 1 };
}
const dateLabel = (minutes = state.minutes) => { const d = gameDate(minutes); return `Dia ${d.day} · Mês ${d.month} · Ano ${d.year}`; };
// Período do dia: madrugada (0h–6h), manhã (6h–12h), tarde (12h–18h), noite (18h–24h).
const DAY_PERIODS = ['Madrugada', 'Manhã', 'Tarde', 'Noite'];
const dayPeriod = (minutes = state.minutes) => DAY_PERIODS[Math.floor((minutes % 1440) / 360)];
// O herdeiro faz aniversário a cada virada de ano: a idade da escolha mais os anos já passados.
const heirAge = (heir, minutes = state.minutes) => heir.age + gameDate(minutes).year - 1;
const BIRTHDAY_MSG = [
  (n, a) => `Ano novo. ${n} fez ${a} anos. A festa foi cancelada por falta de convidados.`,
  (n, a) => `Ano novo. ${n} fez ${a} anos. Os credores mandaram um cartão. Com juros.`,
  (n, a) => `Ano novo. ${n} fez ${a} anos. O espelho foi o primeiro a notar.`,
];
function newYear() {
  const heir = heirById(state.heir);
  if (heir) say(pick(BIRTHDAY_MSG)(heir.name.split(' ')[0], heirAge(heir)), `${heir.name.split(' ')[0]} fez ${heirAge(heir)} anos.`);
}
const nextMoodDay = () => (Math.floor(Math.floor(state.minutes / 1440) / 7) + 1) * 7 + 1;
function applyWeeklyMood() {
  const average = moodWeekAverage();
  const change = Math.round(Math.max(-MOOD_WEEKLY_STEP, Math.min(MOOD_WEEKLY_STEP, average - state.happiness)));
  state.happiness = Math.max(0, Math.min(100, state.happiness + change));
  state.moodSum = 0;
  state.moodTime = 0;
  say(change ? `Fim da semana: felicidade ${change > 0 ? '+' : '−'}${Math.abs(change)}, agora ${Math.round(state.happiness)}. ${change > 0 ? 'Ninguém agradeceu.' : 'Ninguém se surpreendeu.'}` : `Fim da semana: a felicidade ficou em ${Math.round(state.happiness)}.`);
  updateHud();
  if (state.tab === 'food') renderPanel();
}
const emptyFood = () => Object.fromEntries(FOOD_TYPES.map(food => [food.id, 0]));
// O casarão guarda 500 unidades. Cada Depósito de Provisões construído soma 30, e amplia para 45, 70 e 100.
// Guardam comida, armas e itens; madeira e ouro ficam fora.
const MANOR_STORAGE = 500;
const STORAGE_LEVELS = [
  { cap: 30, gold: 0, wood: 0, stone: 0 }, { cap: 45, gold: 40, wood: 36, stone: 27 }, { cap: 70, gold: 70, wood: 60, stone: 45 }, { cap: 100, gold: 110, wood: 96, stone: 72 },
];
const depots = () => state.buildings.filter(building => building.type === 'depot' && isDone(building));
const depotCap = depot => STORAGE_LEVELS[depot.level || 0].cap;
const storageCap = () => MANOR_STORAGE + depots().reduce((sum, depot) => sum + depotCap(depot), 0) + manorFurnitureCapacity();
const reservedWorkshopSpace = () => state.buildings.reduce((sum, building) => sum + militaryReservedSpace(building)
  + Object.entries(building.metalJob?.output || {}).reduce((n, [id, qty]) => n + qty * workshopSpace(id), 0), 0);
const reservedWeaponSpace = () => state.buildings.reduce((sum, building) => {
  const job = building.weaponOrder || building.weaponJob || building.repairJob;
  return job?.output ? sum : sum + Object.entries(job?.reserved || {}).reduce((units, [id, qty]) => units + qty * workshopSpace(id), 0);
}, 0);
const storedUnits = () => reservedWeaponSpace() + Object.values(state.workshopStock).reduce((sum, qty) => sum + qty, 0) + totalFood() + (state.items?.length || 0) + remainsCount() + (state.stone || 0) + (state.marble || 0) + metalStorageUnits() + (state.charcoal || 0) / 100 + reservedWorkshopSpace() + quarryMaterialMass() + (state.buildings || []).reduce((sum, pit) => sum + (pit.type === 'quarry' && pit.sharedCart?.cargo ? pit.sharedCart.cargo.massKg || 0 : 0), 0);
function upgradeDepot(site) {
  const depot = state.buildings.find(building => building.site === site && building.type === 'depot');
  const next = depot && STORAGE_LEVELS[(depot.level || 0) + 1];
  if (!next || depot.underConstruction) return;
  if (state.gold < next.gold || state.timber < next.wood || state.stone < next.stone) { showConstructionWarning('Ampliação do Depósito', constructionCostShortfall(next)); return; }
  state.gold -= next.gold;
  state.timber -= next.wood;
  state.stone -= next.stone;
  startUpgrade(depot, { kind: 'depot' }, `Ampliação do Depósito para ${next.cap} unidades`);
}
function depotBoxHTML(depot) {
  const level = depot.level || 0;
  const next = STORAGE_LEVELS[level + 1];
  return `<section class="inspector-section"><h4>Ampliação</h4>
    ${next ? `<button type="button" class="hut-upgrade" data-depot-upgrade="${depot.site}">${next.cap} unidades · ${costHTML(next.gold, next.wood, next.stone)}</button>` : '<p class="storage-items">Tamanho máximo. Agora só falta ter o que guardar.</p>'}</section>`;
}
const totalFood = () => FOOD_TYPES.reduce((sum, food) => sum + (state.food?.[food.id] || 0), 0);
const eaters = () => state.workers.filter(worker => worker.alive).length;

function foodProduction() {
  const prod = emptyFood();
  state.buildings.filter(isDone).forEach(building => {
    if (building.type === 'farm') {
      prod[farmFoodId(building)] += farmOutput(building);
      const secondary = farmType(building.produce).secondary;
      if (secondary) prod[secondary] += farmSecondaryRate(building);
    } else if (building.type === 'bakery') {
      const recipe = bakeryActiveRecipe(building);
      prod[recipe.id] += bakeRate(building) * (1 + crewWork(building)) * recipeOutput(recipe);
    } else if (building.type === 'butcher') {
      const recipe = butcherActiveRecipe(building);
      prod[recipe.id] += butcherRate(building) * (1 + crewWork(building)) * recipeOutput(recipe);
    }
  });
  return prod;
}
// Moinhos prontos: quanto trigo conseguem moer por segundo, somados.
const millCapacity = () => state.buildings.filter(building => building.type === 'mill' && isDone(building)).reduce((sum, mill) => sum + millRate(mill), 0);
// Cada moinho mói o trigo que os camponeses trouxeram; a farinha espera no moinho até alguém levar ao depósito.
function grindWheat(dt) {
  state.buildings.filter(building => building.type === 'mill' && isDone(building)).forEach(mill => {
    if (productionPaused(mill)) return;
    const qty = Math.min(millRate(mill) * (1 + crewWork(mill)) * dt, mill.input || 0, Math.max(0, industryCap(mill) - (mill.stock || 0)));
    if (qty <= 0) return;
    mill.input -= qty;
    mill.stock = (mill.stock || 0) + qty;
  });
}
// A fornada só sai com todos os ingredientes no forno; a fornada antiga precisa sair antes de começar outra.
function bakeryCanBakeSlot(bakery, slot = 1) {
  if (productionPaused(bakery)) return false;
  const recipe = slot === 2 ? bakerySecondRecipe(bakery) : bakeryActiveRecipe(bakery);
  if (!recipe) return false;
  const stock = slot === 2 ? (bakery.stock2 || 0) : (bakery.stock || 0);
  const stockFood = slot === 2 ? bakery.stockFood2 : bakery.stockFood;
  if (stock > 0 && stockFood && stockFood !== recipe.id) return false;
  return Object.keys(recipeNeeds(recipe)).every(id => (bakery.pantry?.[id] || 0) > 0) && stock < industryCap(bakery);
}
function bakeryCanBake(bakery) {
  return bakeryCanBakeSlot(bakery, 1) || bakeryCanBakeSlot(bakery, 2);
}
function bakeFood(dt) {
  state.buildings.filter(building => building.type === 'bakery' && isDone(building)).forEach(bakery => {
    const slots = [1, ...(bakerySecondRecipe(bakery) ? [2] : [])];
    const perSlot = slots.length > 1 ? 0.5 : 1;
    slots.forEach(slot => {
      if (!bakeryCanBakeSlot(bakery, slot)) return;
      const recipe = slot === 2 ? bakerySecondRecipe(bakery) : bakeryActiveRecipe(bakery);
      const pantry = bakery.pantry;
      const curStock = slot === 2 ? (bakery.stock2 || 0) : (bakery.stock || 0);
      const qty = Math.min(bakeRate(bakery) * (1 + crewWork(bakery)) * perSlot * dt, ...Object.entries(recipeNeeds(recipe)).map(([id, amount]) => pantry[id] / amount), (industryCap(bakery) - curStock) / recipeOutput(recipe));
      if (qty <= 0) return;
      Object.entries(recipeNeeds(recipe)).forEach(([id, amount]) => { pantry[id] -= qty * amount; });
      if (slot === 2) { bakery.stockFood2 = recipe.id; bakery.stock2 = curStock + qty * recipeOutput(recipe); }
      else { bakery.stockFood = recipe.id; bakery.stock = curStock + qty * recipeOutput(recipe); }
    });
  });
}
function butcherCanProcessSlot(butcher, slot = 1) {
  if (productionPaused(butcher)) return false;
  const recipe = slot === 2 ? butcherSecondRecipe(butcher) : butcherActiveRecipe(butcher);
  if (!recipe) return false;
  const stock = slot === 2 ? (butcher.stock2 || 0) : (butcher.stock || 0);
  const stockFood = slot === 2 ? butcher.stockFood2 : butcher.stockFood;
  if (stock > 0 && stockFood && stockFood !== recipe.id) return false;
  return recipeIsUnlocked(butcher, recipe) && Object.keys(recipeNeeds(recipe)).every(id => (butcher.pantry?.[id] || 0) > 0) && stock < industryCap(butcher);
}
function butcherCanProcess(butcher) {
  return butcherCanProcessSlot(butcher, 1) || butcherCanProcessSlot(butcher, 2);
}
function processButcher(dt) {
  state.buildings.filter(building => building.type === 'butcher' && isDone(building)).forEach(butcher => {
    const slots = [1, ...(butcherSecondRecipe(butcher) ? [2] : [])];
    const perSlot = slots.length > 1 ? 0.5 : 1;
    slots.forEach(slot => {
      if (!butcherCanProcessSlot(butcher, slot)) return;
      const recipe = slot === 2 ? butcherSecondRecipe(butcher) : butcherActiveRecipe(butcher);
      const pantry = butcher.pantry || {};
      const curStock = slot === 2 ? (butcher.stock2 || 0) : (butcher.stock || 0);
      const qty = Math.min(butcherRate(butcher) * (1 + crewWork(butcher)) * perSlot * dt, ...Object.entries(recipeNeeds(recipe)).map(([id, amount]) => (pantry[id] || 0) / amount), (industryCap(butcher) - curStock) / recipeOutput(recipe));
      if (qty <= 0) return;
      Object.entries(recipeNeeds(recipe)).forEach(([id, amount]) => { pantry[id] -= qty * amount; });
      if (slot === 2) { butcher.stockFood2 = recipe.id; butcher.stock2 = curStock + qty * recipeOutput(recipe); }
      else { butcher.stockFood = recipe.id; butcher.stock = curStock + qty * recipeOutput(recipe); }
    });
  });
}
const refinementScale = recipe => Math.min(1, ...Object.entries(recipe.needs).map(([id, qty]) => workshopHave(id) / qty));
function processMetalworks(dt) {
  state.buildings.filter(building => building.type === 'blacksmith' && isDone(building)).forEach(building => {
    if (building.weaponJob) {
      const job = building.weaponJob, recipe = WEAPON_CATALOG.get(job.recipeKey);
      job.elapsed = Math.min(job.required, job.elapsed + dt * (1 + crewWork(building)));
      building.weaponStatus = `Forjando ${recipe.name} · ${Math.floor(job.elapsed)}/${job.required} min`;
      if (job.elapsed < job.required) return;
      if (!job.output) {
        job.output = makeWeapon(recipe);
        state.craftedWeapons.push(job.output);
      }
      if (storedUnits() + 1 > storageCap() + 1e-6) {
        building.weaponStatus = `${job.output.id} · entrega pendente: depósito cheio`;
        return;
      }
      const weapon = job.output;
      state.items.push(weapon.id);
      weapon.location = 'inventory';
      building.lastWeaponOutputId = weapon.id;
      building.weaponJob = null;
      building.weaponStatus = `${weapon.name} entregue ao depósito`;
      say(`${weapon.name} saiu da forja e foi para o inventário.`);
      updateHud(); if (state.selectedSite === building.site) renderPanel();
      return;
    }
    if (building.repairJob && !building.metalJob) {
      const job = building.repairJob;
      job.elapsed = Math.min(job.required, job.elapsed + dt * (1 + crewWork(building)));
      building.weaponStatus = `Reparo em produção · ${Math.floor(job.elapsed)}/${job.required} min`;
      if (job.elapsed < job.required) return;
      const weapon = craftedWeapon(job.weaponId);
      if (weapon) {
        if (job.part === 'edge') weapon.edgeCondition = weapon.edgeMax;
        else weapon.structuralCondition = weapon.structuralMax;
        building.lastRepairOutputId = job.id; building.weaponStatus = `${weapon.name}: ${job.part === 'edge' ? 'gume' : 'estrutura'} reparado`;
        say(`${weapon.name}: ${job.part === 'edge' ? 'gume' : 'estrutura'} restaurado no Blacksmith.`);
      }
      building.repairJob = null;
      if (state.selectedSite === building.site) renderPanel();
      return;
    }
    if (building.weaponOrder && !building.metalJob) {
      const order = building.weaponOrder, design = WEAPON_CATALOG.get(order.recipeKey);
      const required = design.work;
      building.weaponJob = { ...order, elapsed: 0, required };
      building.weaponOrder = null;
      building.weaponStatus = `${design.name} entrou na forja`;
      if (state.selectedSite === building.site) renderPanel();
      return;
    }
    let job = building.metalJob || null;
    if (!job && automaticProduction(building) && building.autoIdle) return;
    let recipe = job ? BLACKSMITH_RECIPES.find(item => item.id === job.recipeId) : blacksmithRecipe(building);
    if (!recipe || recipe.minLevel > producerLevel(building) + 1) return;
    if (!job) {
      const amounts = Object.entries(recipe.needs);
      const scale = refinementScale(recipe);
      if (!(scale > 0) || (recipe.component && scale < 1)) { building.metalStatus = 'Aguardando matéria-prima'; return; }
      if ((state.charcoal || 0) + 1e-9 < recipe.fuel * scale) { building.metalStatus = 'Aguardando carvão vegetal'; return; }
      const inputSpace = amounts.reduce((sum, [id, qty]) => sum + qty * scale * workshopSpace(id), 0) + recipe.fuel * scale / 100;
      const outputSpace = Object.entries(recipe.makes).reduce((sum, [id, qty]) => sum + qty * scale * workshopSpace(id), 0);
      if (storedUnits() - inputSpace + outputSpace > storageCap() + 1e-6) { building.metalStatus = 'Depósito cheio'; return; }
      const consumedAssays = {};
      amounts.forEach(([id, qty]) => {
        changeWorkshopStock(id, -qty * scale);
        if (ORE_STOCK.has(id)) consumedAssays[id] = consumeOreLots(id, qty * scale);
      });
      state.charcoal = (state.charcoal || 0) - recipe.fuel * scale;
      const output = Object.fromEntries(Object.entries(recipe.makes).map(([id, qty]) => [id, qty * scale]));
      if (recipe.assay) {
        const oreId = Object.keys(recipe.needs)[0];
        const rawKg = recipe.needs[oreId] * scale;
        const assayPpm = consumedAssays[oreId] || state.oreGrades[oreId] || recipe.assay;
        output[Object.keys(recipe.makes)[0]] = rawKg * assayPpm / 1000000 * recipe.recovery;
      }
      job = building.metalJob = { id: `metal-job-${building.site}-${state.ticks}`, recipeId: recipe.id, elapsed: 0, required: recipe.work * scale, output, scale, residue: recipe.residue ? recipe.needs[Object.keys(recipe.needs)[0]] * scale : 0 };
      building.metalStatus = 'Em produção';
    }
    job.elapsed = Math.min(job.required, job.elapsed + dt * (1 + crewWork(building)));
    building.refineProgress = job.required ? job.elapsed / job.required : 0;
    if (job.elapsed >= job.required) {
      releaseWeaponMaterials(job.output);
      if (recipe.residue) state.residues[recipe.residue] = (state.residues[recipe.residue] || 0) + job.residue;
      building.lastMetalOutputId = job.id;
      building.metalJob = null; building.refineProgress = 0;
      building.metalStatus = 'Ordem concluída';
    }
  });
}
function butcherMissing(butcher) {
  if (productionPaused(butcher)) return null;
  const pantry = { ...(butcher.pantry || {}) };
  state.workers.forEach(worker => {
    const load = worker.alive && worker.carrying?.toButcher === butcher.site ? worker.carrying : null;
    if (load) pantry[load.food] = (pantry[load.food] || 0) + load.qty;
  });
  const needs = { ...recipeNeeds(butcherActiveRecipe(butcher)) };
  const second = butcherSecondRecipe(butcher);
  if (second) Object.entries(recipeNeeds(second)).forEach(([id, qty]) => { needs[id] = (needs[id] || 0) + qty; });
  return Object.entries(needs).filter(([id, qty]) => (pantry[id] || 0) + 1e-6 < qty && (state.food[id] || 0) > 0)
    .sort(([a, qa], [b, qb]) => (pantry[a] || 0) / qa - (pantry[b] || 0) / qb)[0]?.[0] || null;
}
function butcherRoutine(actor, butcher) {
  const store = nearestStorage(butcher), recipe = butcherActiveRecipe(butcher), recipe2 = butcherSecondRecipe(butcher);
  if (isAt(actor, butcher)) {
    if (actor.carrying && actor.carrying.toButcher !== butcher.site) { walkTo(actor, store); return; }
    if (actor.carrying?.toButcher === butcher.site) {
      butcher.pantry = butcher.pantry || {};
      butcher.pantry[actor.carrying.food] = (butcher.pantry[actor.carrying.food] || 0) + actor.carrying.qty;
      actor.carrying = null;
    }
    // Mesma regra da padaria: processa até a carne acabar; sai com a carga cheia, ou com o que tiver quando a carne acabou.
    const fullLoad = foodLoad(actor);
    const canProcess = butcherCanProcess(butcher);
    const carryFrom = (key, foodKey, fallbackId) => {
      const avail = availableBuildingFood(butcher, key);
      if (avail >= fullLoad - 1e-6 || (avail > 0 && !canProcess)) {
        const qty = Math.min(fullLoad, avail);
        butcher[key] -= qty;
        actor.carrying = { food: butcher[foodKey] || fallbackId, qty };
        actor.task = `Levando ${foodName(actor.carrying.food)} ao depósito`;
        walkTo(actor, store); return true;
      }
      return false;
    };
    if (carryFrom('stock', 'stockFood', recipe.id)) return;
    if (recipe2 && carryFrom('stock2', 'stockFood2', recipe2.id)) return;
    const need = !canProcess && butcherMissing(butcher);
    if (need) { actor.task = `Buscando ${foodName(need)} para o açougue`; walkTo(actor, store); return; }
    actor.task = butcherCanProcess(butcher) ? `Processando ${recipe.name} no açougue` : `No açougue, esperando ${recipeInputsText(recipe)}`;
    if (butcherCanProcess(butcher)) gainSkill(actor, 'cooking', 0.3);
    actor.wait = 3; actor.actionTime = 3; actor.actionClock = 0; return;
  }
  if (isAt(actor, store)) {
    if (actor.carrying && !actor.carrying.toButcher) deliverLoad(actor);
    const need = !actor.carrying && butcherMissing(butcher);
    if (need) {
      const target = Math.max(FOOD_LOAD, recipeNeeds(butcherActiveRecipe(butcher))[need]);
      const carried = (butcher.pantry?.[need] || 0) + state.workers.filter(worker => worker.alive && worker.carrying?.toButcher === butcher.site && worker.carrying.food === need).reduce((sum, worker) => sum + worker.carrying.qty, 0);
      const qty = Math.min(foodLoad(actor), state.food[need], Math.max(0, target - carried)); state.food[need] -= qty;
      actor.carrying = { food: need, qty, toButcher: butcher.site };
    }
  }
  if (actor.carrying && !actor.carrying.toButcher) { walkTo(actor, store); return; }
  actor.task = actor.carrying ? `Levando ${foodName(actor.carrying.food)} ao açougue` : 'Indo trabalhar no açougue';
  actor.headingToWork = true; walkTo(actor, butcher);
}
function fishingRoutine(actor, spot) {
  const mapSet = spot.mapSet || 2;
  if (actor.carrying?.food === 'fish' && !actor.carrying.toButcher) {
    if ((actor.mapId || 'city') === 'wilds') {
      actor.task = 'Voltando com peixe do riacho'; travelToMap(actor, 'city', mapSet); return;
    }
    const store = nearestStorage(actor);
    if (isAt(actor, store)) { deliverLoad(actor); actor.task = 'Entregou o peixe'; }
    else { actor.task = 'Levando o peixe ao depósito'; walkTo(actor, store); return; }
  }
  if (fishingStock(spot) < 1) {
    const alternatives = FISHING_SPOTS.filter(other => other.site !== spot.site && other.mapSet === mapSet && fishingStock(other) >= 1);
    const distance = other => (actor.mapId || 'city') === other.mapId ? Math.hypot(actor.x - other.x, (actor.y - other.y) * Y_TO_X_SCALE) : taskDistance(actor, other);
    alternatives.sort((a, b) => distance(a) - distance(b));
    if (!alternatives.length) { actor.task = 'Esperando os pontos de pesca recuperarem peixes'; actor.wait = 3; return; }
    spot = alternatives[0];
    actor.jobSite = spot.site;
    actor.fishingBank = null;
    actor.fishingProgress = 0;
    renderFishingSpots();
  }
  if ((actor.mapId || 'city') !== spot.mapId) { actor.task = `Indo a ${spot.name}`; travelToMap(actor, spot.mapId, mapSet); return; }
  actor.mapSet = mapSet;
  if (!actor.fishingBank || actor.fishingBank.site !== spot.site) actor.fishingBank = { ...fishingBankPoint(actor, spot), site: spot.site };
  const point = actor.fishingBank;
  if (!isAt(actor, point)) {
    actor.task = `Indo à margem de ${spot.name}`;
    if (spot.mapId === 'wilds') { actor.route = []; actor.finalPoint = { x: point.x, y: Math.min(198, point.y + 1.2) }; }
    else walkTo(actor, point);
    return;
  }
  if (fishingAuto(spot)) {
    const needs = industryFoodDemand(state.buildings.filter(isDone));
    const goal = commodityReserve('fish') + Math.min(20, marketDemand('fish')) + (needs.fish || 0);
    if (stockOf('fish') >= goal) { actor.task = 'Reserva de truta atendida'; actor.wait = 3; return; }
  }
  actor.fishingProgress = (actor.fishingProgress || 0) + FISHING_RATE * (1 + skillOf(actor, 'fishing') / 100) * 3;
  if (actor.fishingProgress >= 1) {
    const qty = Math.min(Math.floor(actor.fishingProgress), foodLoad(actor), fishingStock(spot));
    actor.fishingProgress -= qty;
    state.fishingStock[spot.site] -= qty;
    const vendors = state.fishVendors ||= {};
    const hungry = state.heroes.some(hero => hero.alive && (hero.mapSet || 1) === mapSet && heroSatiety(hero) <= HERO_NEEDS.seekAt);
    const vendor = hungry && (vendors[spot.site] ||= { ...spot, x: point.x, y: point.y, produce: 'fish', stock: 0 });
    const offered = vendor ? Math.min(qty, Math.max(0, 3 - vendor.stock)) : 0;
    if (offered) vendor.stock += offered;
    actor.carrying = qty > offered ? { food: 'fish', qty: qty - offered } : null;
    actor.fishingBank = null;
    gainSkill(actor, 'fishing', 0.3); actor.task = `Pescou ${format(qty)} de peixe`;
    if (actor.carrying) travelToMap(actor, 'city', mapSet);
    else actor.wait = 3;
    return;
  }
  gainSkill(actor, 'fishing', 0.2); actor.task = 'Pescando no riacho das Wilds';
  actor.action = 'work'; actor.frame = 0;
  actor.wait = 3; actor.actionTime = 3; actor.actionClock = 0;
}
function releaseForestAssignment(actorId) {
  const assignment = forestAssignments.get(actorId);
  if (assignment) assignment.tree.reservedBy = null;
  forestAssignments.delete(actorId);
}

function dispatchForestLoad(actor) {
  releaseForestAssignment(actor.id);
  if (!(actor.forestWood > 0)) return;
  actor.carrying = { materials: { timber: actor.forestWood }, visualOnly: true };
  actor.forestWood = 0;
  actor.wait = 0;
  actor.actionTime = 0;
  actor.route = [];
  actor.finalPoint = null;
}

function creditForestCut(actor, assignment) {
  const { camp, point, tree } = assignment;
  if (!assignment.swing || actor.action !== 'work' || actor.carrying || actor.drinkUntil > state.minutes || actor.route?.length || actor.finalPoint ||
      forestDistance(actor, point) > 0.9) return;

  const available = Math.max(0, forestYield(tree) - tree.harvested);
  const capacity = Math.max(1, Math.floor(carryLoad(actor)));
  const crew = lumberCrew(camp).filter(worker => worker.buildSite == null);
  const rate = lumberRateOf(camp) / Math.max(1, crew.length);
  const qty = Math.min(available, Math.max(0, capacity - (actor.forestWood || 0)), rate * state.speed);
  actor.forestWood = (actor.forestWood || 0) + qty;
  tree.harvested += qty;
  if (qty > 0) tree.resistance *= Math.max(0, 1 - qty / available);
  else if (available === 0) tree.resistance -= state.speed;

  if (tree.resistance <= 1e-8) {
    playForestImpact(tree, actor);
    const region = forestRegion(buildingMapId(camp), isSingleMap() ? currentMapSet : (camp.mapSet || 1));
    tree.pile = Math.max(0, forestYield(tree) - tree.harvested);
    region.count--;
    if (tree.pile <= 1e-8) removeForestEntry(region, tree);
    NAV_GRIDS.delete(region.mapId + ':' + region.mapSet);
    gainTrade(actor, 'lumber');
    dispatchForestLoad(actor);
    renderScatterTrees();
  } else if (actor.forestWood >= capacity - 1e-8) {
    dispatchForestLoad(actor);
  }
}

function advanceForests() {
  for (const [actorId, assignment] of forestAssignments) {
    const actor = findActor(actorId);
    const camp = assignment.camp;
    if (!actor?.alive) { releaseForestAssignment(actorId); continue; }
    if (actor.buildSite != null || workplaceOf(actor) !== camp || !state.buildings.includes(camp) ||
        camp.grove || productionPaused(camp) || (assignment.tree.pile === null && forestStage(assignment.tree) < forestPolicy(camp).minStage)) {
      dispatchForestLoad(actor);
      continue;
    }
    if (assignment.tree.pile === null) creditForestCut(actor, assignment);
  }
  const day = Math.floor(state.minutes / 1440);
  let changed = false;
  for (const region of forestRegions.values()) {
    if (region.lastRegeneration === day) continue;
    region.lastRegeneration = day;
    for (let i = 0; i < (region.mapId === 'wilds' ? 3 : 2); i++) spawnForestTree(region);
    changed = true;
  }
  if (changed || Math.floor(state.minutes / 60) !== Math.floor((state.minutes - state.speed) / 60)) renderScatterTrees();
}

function forestryRoutine(actor, camp) {
  const mapId = buildingMapId(camp);
  const mapSet = isSingleMap() ? currentMapSet : (camp.mapSet || 1);
  const region = forestRegion(mapId, mapSet);
  const policy = forestPolicy(camp);
  actor.headingToWork = false;
  if (productionPaused(camp) || !region) {
    releaseForestAssignment(actor.id);
    actor.task = 'Silvicultura em pausa';
    actor.wait = 3;
    return;
  }
  if (travelToMap(actor, mapId, mapSet)) return;
  if (!isSingleMap()) actor.mapSet = mapSet;
  if (actor.forestCamp !== camp.site) {
    if (!isAt(actor, camp)) { actor.task = 'Indo à Cabana do Lenhador'; walkTo(actor, camp); return; }
    actor.forestCamp = camp.site;
  }
  if (policy.minStage === Infinity) {
    releaseForestAssignment(actor.id);
    if (!isAt(actor, camp)) { walkTo(actor, camp); return; }
    const day = Math.floor(state.minutes / 1440);
    if (camp.lastForestPlanting !== day && spawnForestTree(region, camp)) {
      camp.lastForestPlanting = day;
      renderScatterTrees();
    }
    actor.task = 'Reflorestando a área da cabana';
    actor.wait = 5;
    return;
  }
  let assignment = forestAssignments.get(actor.id);
  if (assignment?.camp !== camp) {
    releaseForestAssignment(actor.id);
    assignment = null;
  }
  if (assignment?.approaching && forestDistance(actor, assignment.point) > 0.9) {
    actor.forestUnreachable ||= {};
    actor.forestUnreachable[assignment.tree.id] = state.minutes + 30;
    releaseForestAssignment(actor.id);
    assignment = null;
  }
  if (!assignment) {
    const dy = FOREST_RADIUS / Y_TO_X_SCALE;
    const candidates = [...forestInRect(region, camp.x - FOREST_RADIUS, camp.y - dy, camp.x + FOREST_RADIUS, camp.y + dy)]
      .filter(tree => tree.reservedBy == null && forestDistance(camp, tree) <= FOREST_RADIUS &&
        (tree.pile !== null || forestStage(tree) >= policy.minStage) &&
        !(actor.forestUnreachable?.[tree.id] > state.minutes));
    candidates.sort((a, b) => Number(a.pile === null) - Number(b.pile === null) || forestDistance(actor, a) - forestDistance(actor, b));
    for (const tree of candidates) {
      const offsets = [[0, 1.6], [1.6, 0], [-1.6, 0], [0, -1.6]];
      const point = offsets.map(([x, y]) => ({ x: tree.x + x, y: tree.y + y / Y_TO_X_SCALE }))
        .find(spot => !nearWater(spot.x, spot.y, mapId, mapSet, 3.4) && !forestTrunkAt(spot.x, spot.y, mapId, mapSet));
      if (!point) continue;
      tree.reservedBy = actor.id;
      assignment = { camp, tree, point, approaching: false };
      forestAssignments.set(actor.id, assignment);
      break;
    }
  }
  if (!assignment) {
    if (actor.forestWood > 0) { dispatchForestLoad(actor); return; }
    actor.task = 'Procurando árvores disponíveis';
    actor.wait = 3;
    return;
  }
  const { tree, point } = assignment;
  if (forestDistance(actor, point) > 0.9) {
    actor.task = tree.pile === null ? 'Indo ao tronco' : 'Indo recolher madeira';
    assignment.approaching = true;
    actor.route = [];
    actor.finalPoint = point;
    return;
  }
  assignment.approaching = false;
  if (tree.pile !== null) {
    const free = Math.max(0, Math.floor(carryLoad(actor)) - (actor.forestWood || 0));
    const qty = Math.min(tree.pile, free);
    tree.pile -= qty;
    actor.forestWood = (actor.forestWood || 0) + qty;
    if (!tree.pile) removeForestEntry(region, tree);
    dispatchForestLoad(actor);
    renderScatterTrees();
    actor.task = qty ? 'Recolhendo madeira para o depósito' : 'Limpando o terreno';
    actor.pickupAnim = qty > 0;
    actor.wait = 0.65;
  } else {
    assignment.swing = true;
    const sprite = forestSprites.get(tree.id);
    if (sprite && options.trees !== 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const angle = actor.x <= tree.x ? 1 : -1;
      sprite.animate([{ rotate: '0deg' }, { rotate: angle * 0.9 + 'deg' }, { rotate: '0deg' }], { duration: 220, easing: 'ease-out' });
    }
    actor.task = 'Cortando o tronco · ' + format(actor.forestWood || 0) + ' de madeira na carga';
    actor.side = actor.x > tree.x ? 'left' : 'right';
    actor.wait = 2 / taskSpeed(actor, camp);
  }
  actor.actionTime = actor.wait;
  actor.actionClock = 0;
}

function lumberDeliveryRoutine(actor, camp) {
  if (actor.carrying?.materials) {
    if (travelToMap(actor, 'city', actor.mapSet || 1)) return;
    const store = nearestStorage(actor);
    actor.task = actor.carrying.materials.timber > 0
      ? 'Levando ' + format(actor.carrying.materials.timber) + ' de madeira ao depósito'
      : 'Levando a carga ao depósito';
    if (!isAt(actor, store)) { walkTo(actor, store); return; }
    deliverLoad(actor);
    if (actor.carrying) { actor.task = 'Esperando espaço para entregar a carga'; actor.wait = 2; }
    return;
  }
  const grove = state.groves.find(item => item.id === camp.grove);
  if (!grove || grove.logs < 1) { actor.task = 'Bosque sem toras'; actor.wait = 3; return; }
  if (travelToMap(actor, 'wilds', WILDLIFE_MAP_SET)) return;
  actor.task = `Cortando toras em ${grove.name}`;
  if (!isAt(actor, grove)) {
    actor.route = [];
    actor.finalPoint = { x: grove.x, y: grove.y + 1.2 };
    return;
  }
  if (actor.lumberTarget !== grove.id) {
    actor.lumberTarget = grove.id;
    actor.wait = 5 / (1 + gearBonus(actor, 'work') + skillOf(actor, 'woodcutting') / 100);
    actor.actionTime = actor.wait;
    actor.actionClock = 0;
    return;
  }
  const free = Math.floor(storageCap() - storedUnits() + 1e-6);
  if (free < 1) { actor.task = 'Depósito sem espaço para toras'; actor.wait = 3; return; }
  const qty = Math.min(Math.max(1, Math.floor(carryLoad(actor))), grove.logs, free);
  actor.lumberTarget = null;
  grove.logs -= qty;
  renderLairs();
  actor.carrying = { materials: { [grove.id]: qty }, visualOnly: true };
  gainTrade(actor, 'lumber');
  travelToMap(actor, 'city', WILDLIFE_MAP_SET);
}
const groundMeatFor = actor => (state.wildMeatPiles || []).some(pile => pile.qty > 0 && (isSingleMap() || (pile.mapSet || huntMapSet()) === huntMapSet()) && !((actor.pileSkip?.[pile.id] || 0) > (actor.pileClock || 0)))
  || (state.remainsPiles || []).some(pile => pile.materials && (isSingleMap() || (pile.mapSet || 1) === huntMapSet()) && !((actor.pileSkip?.[pile.id] || 0) > (actor.pileClock || 0)));
function hunterRoutine(actor) {
  const currentMapId = actor.mapId || 'city';
  const targetMapSet = huntMapSet();

  // 1. Se estiver carregando caça, restos ou materiais, entrega no depósito da City
  if (actor.carrying) {
    if (currentMapId !== 'city') {
      const desc = actor.carrying.remains ? remainsName(actor.carrying.remains) : actor.carrying.food ? foodName(actor.carrying.food) : 'materiais';
      actor.task = `Voltando com ${desc} para a City`;
      travelToMap(actor, 'city', targetMapSet);
      return;
    }
    const store = nearestStorage({ x: 42, y: 39 });
    if (isAt(actor, store)) {
      deliverLoad(actor);
      actor.task = actor.carrying ? 'Esperando espaço no depósito' : 'Entregou a caça no depósito';
      return;
    }
    const desc = actor.carrying.remains ? remainsName(actor.carrying.remains) : actor.carrying.food ? foodName(actor.carrying.food) : 'materiais';
    actor.task = `Levando ${desc} ao depósito`;
    walkTo(actor, store);
    return;
  }

  // 2. Prioridade máxima da IA: recolher carne, peles e tendões caídos
  actor.pileClock = (actor.pileClock || 0) + 1;
  const meatPiles = (state.wildMeatPiles || []).filter(item => item.qty > 0 && (isSingleMap() || (item.mapSet || targetMapSet) === targetMapSet) && !((actor.pileSkip?.[item.id] || 0) > (actor.pileClock || 0)));
  if (actor.harvestTarget && !meatPiles.some(item => item.id === actor.harvestTarget)) actor.harvestTarget = null;
  const meatHere = meatPiles.filter(item => isSingleMap() || (item.mapId || 'wilds') === currentMapId);
  const meatOther = meatPiles.filter(item => !isSingleMap() && (item.mapId || 'wilds') !== currentMapId);

  // 3. Prioridade seguinte: recolher Dead Remains e materiais no chão (nekomata morto, covil caído, etc.)
  const remainsPiles = (state.remainsPiles || []).filter(item => (isSingleMap() || (item.mapSet || 1) === targetMapSet) && !((actor.pileSkip?.[item.id] || 0) > (actor.pileClock || 0)));
  const remainsHere = remainsPiles.filter(item => isSingleMap() || (item.mapId || 'city') === currentMapId);
  const remainsOther = remainsPiles.filter(item => !isSingleMap() && (item.mapId || 'city') !== currentMapId);

  // Coleta no mapa atual
  const targetPile = meatHere.sort((a, b) => distanceTo(actor, a) - distanceTo(actor, b))[0];
  if (targetPile) {
    if (distanceTo(actor, targetPile) > 2.2) {
      actor.task = `Buscando ${foodName(targetPile.food)}`;
      if (actor.currentPileTarget === targetPile.id) {
        actor.pileStuckTime = (actor.pileStuckTime || 0) + 1;
        if (actor.pileStuckTime > 30) {
          (actor.pileSkip ||= {})[targetPile.id] = (actor.pileClock || 0) + 60;
          actor.currentPileTarget = null;
          actor.pileStuckTime = 0;
        }
      } else {
        actor.currentPileTarget = targetPile.id;
        actor.pileStuckTime = 0;
      }
      walkTo(actor, targetPile);
      return;
    }
    if (actor.harvestTarget !== targetPile.id) {
      actor.harvestTarget = targetPile.id;
      actor.task = `Colhendo carne de ${foodName(targetPile.food)}`;
      actor.pickupAnim = true;
      actor.wait = HUNT_HARVEST_SECONDS;
      actor.actionTime = HUNT_HARVEST_SECONDS;
      actor.actionClock = 0;
      return;
    }
    actor.harvestTarget = null;
    actor.currentPileTarget = null;
    actor.pileStuckTime = 0;
    const qty = Math.min(foodLoad(actor), targetPile.qty);
    targetPile.qty -= qty;
    actor.carrying = { food: targetPile.food, qty, materials: targetPile.materials };
    delete targetPile.materials;
    if (targetPile.qty <= 0) state.wildMeatPiles = state.wildMeatPiles.filter(item => item !== targetPile);
    renderLairs();
    gainSkill(actor, 'hunting', 0.2);
    actor.task = `Recolheu ${format(qty)} de ${foodName(actor.carrying.food)}`;
    travelToMap(actor, 'city', targetMapSet);
    return;
  }

  const targetRemains = remainsHere.sort((a, b) => distanceTo(actor, a) - distanceTo(actor, b))[0];
  if (targetRemains) {
    if (distanceTo(actor, targetRemains) > 2.2) {
      actor.task = `Buscando ${targetRemains.materials ? workshopLootName(targetRemains.materials) : remainsName(targetRemains.grade)}`;
      if (actor.currentPileTarget === targetRemains.id) {
        actor.pileStuckTime = (actor.pileStuckTime || 0) + 1;
        if (actor.pileStuckTime > 30) {
          (actor.pileSkip ||= {})[targetRemains.id] = (actor.pileClock || 0) + 60;
          actor.currentPileTarget = null;
          actor.pileStuckTime = 0;
        }
      } else {
        actor.currentPileTarget = targetRemains.id;
        actor.pileStuckTime = 0;
      }
      walkTo(actor, targetRemains);
      return;
    }
    actor.currentPileTarget = null;
    actor.pileStuckTime = 0;
    if (targetRemains.materials) actor.carrying = { materials: targetRemains.materials };
    else actor.carrying = { remains: targetRemains.grade };
    state.remainsPiles = (state.remainsPiles || []).filter(item => item !== targetRemains);
    renderLairs();
    gainSkill(actor, 'hunting', 0.2);
    actor.task = `Recolheu ${targetRemains.materials ? workshopLootName(targetRemains.materials) : remainsName(targetRemains.grade)}`;
    travelToMap(actor, 'city', targetMapSet);
    return;
  }

  // Se não há coleta no mapa atual mas há no outro mapa, viaja para lá buscar
  if (meatOther.length || remainsOther.length) {
    const destMap = meatOther[0]?.mapId || remainsOther[0]?.mapId || 'city';
    actor.task = 'Indo buscar coletas na mata';
    travelToMap(actor, destMap, targetMapSet);
    return;
  }

  // 4. Sem nada para recolher no chão: vai para o mapa de caça (a cidade) se não estiver nele
  if (!isSingleMap() && (currentMapId !== 'city' || (actor.mapSet || 1) !== targetMapSet)) {
    actor.task = 'Indo caçar no campo';
    travelToMap(actor, 'city', targetMapSet);
    return;
  }
  if (!isSingleMap()) actor.mapSet = targetMapSet;

  // 5. Matar animais exclusivamente (apenas javali ou alce; nekomata é ignorado por camponeses)
  const animal = huntingTarget(actor);
  if (animal) {
    actor.task = `Caçando ${animal.name}`;
    return;
  }
  actor.task = actor.huntMode === 'auto' ? 'Aguardando caça ou demanda' : 'Procurando caça no campo';
  actor.wait = 2 + Math.random() * 2;
}
// O ingrediente que mais falta no forno e que o depósito tem. Conta o que outro padeiro já está trazendo.
function bakeryMissing(bakery) {
  if (productionPaused(bakery)) return null;
  const pantry = { ...(bakery.pantry || {}) };
  state.workers.forEach(worker => {
    const load = worker.alive && worker.carrying?.toBakery === bakery.site ? worker.carrying : null;
    if (load) pantry[load.food] = (pantry[load.food] || 0) + load.qty;
  });
  const needs = { ...recipeNeeds(bakeryActiveRecipe(bakery)) };
  const second = bakerySecondRecipe(bakery);
  if (second) Object.entries(recipeNeeds(second)).forEach(([id, qty]) => { needs[id] = (needs[id] || 0) + qty; });
  return Object.entries(needs).filter(([id, qty]) => (pantry[id] || 0) + 1e-6 < qty && (state.food[id] || 0) > 0)
    .sort(([a, qa], [b, qb]) => (pantry[a] || 0) / qa - (pantry[b] || 0) / qb)[0]?.[0] || null;
}
// Rotina do padeiro: busca um ingrediente por viagem, assa e leva a fornada ao depósito.
function bakeRoutine(actor, bakery) {
  const store = nearestStorage(bakery);
  const recipe = bakeryActiveRecipe(bakery), recipe2 = bakerySecondRecipe(bakery);
  if (isAt(actor, bakery)) {
    if (actor.carrying && actor.carrying.toBakery !== bakery.site) { walkTo(actor, store); return; }
    if (actor.carrying?.toBakery === bakery.site) {
      bakery.pantry = bakery.pantry || {};
      bakery.pantry[actor.carrying.food] = (bakery.pantry[actor.carrying.food] || 0) + actor.carrying.qty;
      actor.carrying = null;
    }
    // Assa até a farinha acabar. Sai com o pão quando junta a carga cheia, ou quando a farinha acabou (e traz mais na volta).
    const fullLoad = foodLoad(actor);
    const canBake = bakeryCanBake(bakery);
    const carryFrom = (key, foodKey, fallbackId) => {
      const avail = availableBuildingFood(bakery, key);
      if (avail >= fullLoad - 1e-6 || (avail > 0 && !canBake)) {
        const qty = Math.min(fullLoad, avail);
        bakery[key] -= qty;
        actor.carrying = { food: bakery[foodKey] || fallbackId, qty };
        actor.task = `Carregando ${format(qty)} de ${foodName(actor.carrying.food)} para o depósito`;
        walkTo(actor, store);
        return true;
      }
      return false;
    };
    if (carryFrom('stock', 'stockFood', recipe.id)) return;
    if (recipe2 && carryFrom('stock2', 'stockFood2', recipe2.id)) return;
    const need = !canBake && bakeryMissing(bakery);
    if (need) {
      actor.task = `Indo buscar ${foodName(need)} no depósito`;
      walkTo(actor, store);
      return;
    }
    const baking = bakeryCanBake(bakery);
    actor.task = baking ? `Assando ${foodName(recipe.id)} na padaria` : `Na padaria, esperando ${recipeInputsText(recipe)}`;
    if (baking) gainTrade(actor, 'bakery');
    actor.wait = 3 / taskSpeed(actor, bakery); actor.actionTime = actor.wait; actor.actionClock = 0;
    return;
  }
  if (isAt(actor, store)) {
    if (actor.carrying && !actor.carrying.toBakery) deliverLoad(actor);
    const need = !actor.carrying && bakeryMissing(bakery);
    if (need) {
      const target = Math.max(FOOD_LOAD, recipeNeeds(bakeryActiveRecipe(bakery))[need]);
      const carried = (bakery.pantry?.[need] || 0) + state.workers.filter(worker => worker.alive && worker.carrying?.toBakery === bakery.site && worker.carrying.food === need).reduce((sum, worker) => sum + worker.carrying.qty, 0);
      const qty = Math.min(foodLoad(actor), state.food[need], Math.max(0, target - carried));
      state.food[need] -= qty;
      actor.carrying = { food: need, qty, toBakery: bakery.site };
    }
  }
  if (actor.carrying && !actor.carrying.toBakery) {
    actor.task = `Carregando ${format(actor.carrying.qty)} de ${foodName(actor.carrying.food)} para o depósito`;
    walkTo(actor, store);
    return;
  }
  actor.task = actor.carrying ? `Levando ${format(actor.carrying.qty)} de ${foodName(actor.carrying.food)} pra padaria` : 'Indo trabalhar na padaria';
  actor.headingToWork = true;
  walkTo(actor, bakery);
}
// ==========================================================================
// Trabalhos do Casarão, nível 1: uma vaga para buscar madeira na beira da mata e uma para buscar pedra nas rochas,
// os dois perto do Casarão. O camponês vai até o ponto, coleta por uma hora de jogo e volta com a carga para o
// estoque do Casarão. Rende menos que a Cabana do Lenhador e a Pedreira, que continuam sendo o caminho maior.
// Os dois mapas da City têm a mata em cima do Casarão e as rochas perto das ruínas, nos mesmos pontos.
// ==========================================================================
const MANOR_BASE_RATE = 0.01;
const MANOR_WORKER_BASE = 0.02;
const MANOR_GATHER = {
  wood: { label: 'Buscar madeira', doing: 'Buscando madeira na mata', resource: 'timber', load: 3, minutes: 60, unit: 'de madeira', spot: { x: 56, y: 12 } },
  stone: { label: 'Buscar pedra', doing: 'Buscando pedra nas rochas', resource: 'stone', load: 6, minutes: 60, unit: 'kg de Pedra de Construção', spot: { x: 73, y: 21 } },
};
const manorJobWorker = kind => {
  const worker = state.workers.find(item => item.alive && String(item.id) === String(state.manorJobs?.[kind]));
  return worker && worker.manorJob === kind && worker.workplace?.type === 'manor' ? worker : null;
};
const manorWorkerBonus = (worker, kind) => {
  if (!worker || worker.buildSite != null) return 0;
  const skill = kind === 'wood' ? 'woodcutting' : 'mining';
  const hook = kind === 'wood' ? 'lumber' : 'quarry';
  return gearBonus(worker, 'work') + skillOf(worker, skill) / 100 + tradeWorkBonus(worker, hook) / 2;
};
const manorGatherRate = kind => {
  const worker = manorJobWorker(kind);
  if (!worker || worker.buildSite != null) return MANOR_BASE_RATE;
  return (MANOR_BASE_RATE + MANOR_WORKER_BASE) * (1 + manorWorkerBonus(worker, kind));
};
function clearManorJob(worker) {
  if (!worker) return;
  if (state.manorJobs?.[worker.manorJob] != null && String(state.manorJobs[worker.manorJob]) === String(worker.id)) state.manorJobs[worker.manorJob] = null;
  worker.manorJob = null;
  worker.gatherLoad = 0; worker.gatherStart = null;
  if (worker.workplace?.type === 'manor') worker.workplace = null;
  worker.route = []; worker.finalPoint = null; worker.wait = 0; worker.workTrip = false;
}
function setManorJob(kind, workerId) {
  const job = MANOR_GATHER[kind];
  if (!job) return;
  state.manorJobs ||= { wood: null, stone: null };
  clearManorJob(manorJobWorker(kind));
  const worker = workerId ? state.workers.find(item => item.alive && String(item.id) === String(workerId) && item.profession !== 'collector') : null;
  // A vaga só muda quando o jogador libera: quem já tem posto (ou a outra vaga do Casarão) não é tirado de lá por esta escolha.
  if (worker && !workerIsAvailable(worker)) {
    say(`${worker.name} já tem trabalho. Tire ele do posto atual antes de escalar aqui.`);
    if (!$('#inventory-layer').hidden) renderManorWindow();
    return;
  }
  if (worker) {
    clearManorJob(worker);
    // Quem estava numa pedreira ou mina devolve a ferramenta.
    const tool = state.extractionTools?.find(item => item.id === worker.extractionToolId);
    if (tool) tool.assignedTo = null;
    worker.extractionToolId = null;
    interruptTavernVisit(worker);
    worker.manorJob = kind;
    worker.workplace = MANOR();
    worker.jobSite = null;
    worker.route = []; worker.finalPoint = null; worker.wait = 0; worker.workTrip = false;
    state.manorJobs[kind] = worker.id;
    say(`${worker.name} vai ${kind === 'wood' ? 'buscar madeira na mata' : 'buscar pedra nas rochas'} para o Casarão.`);
  } else say(`Ninguém mais ${kind === 'wood' ? 'busca madeira' : 'busca pedra'} para o Casarão.`);
  if (!$('#inventory-layer').hidden) renderManorWindow();
  renderPanel(); updateHud();
}
function manorGatherRoutine(actor) {
  const job = MANOR_GATHER[actor.manorJob];
  actor.workTrip = false;
  if ((actor.mapId || 'city') !== 'city') { travelToMap(actor, 'city', state.mapSet || 1); return; }
  if (actor.gatherLoad > 0) {
    if (Math.hypot(actor.x - MANOR_DOOR.x, actor.y - MANOR_DOOR.y) > 1.5) { actor.task = `Levando ${format(actor.gatherLoad)} ${job.unit} ao Casarão`; routeToPoint(actor, MANOR_DOOR); return; }
    actor.task = `Entregou ${job.unit} no Casarão`;
    actor.gatherLoad = 0;
    actor.wait = 1;
    gainSkill(actor, job.resource === 'timber' ? 'woodcutting' : 'mining', 0.3);
    gainTrade(actor, job.resource === 'timber' ? 'lumber' : 'quarry');
    updateHud();
    return;
  }
  const spot = job.spot;
  if (Math.hypot(actor.x - spot.x, actor.y - spot.y) > 1.5) { actor.task = `${job.label} perto do Casarão`; actor.gatherStart = null; routeToPoint(actor, spot); return; }
  if (!Number.isFinite(actor.gatherStart)) actor.gatherStart = state.minutes;
  const progress = Math.min(1, (state.minutes - actor.gatherStart) / job.minutes);
  actor.task = `${job.doing} · ${Math.round(progress * 100)}%`;
  if (progress >= 1) { actor.gatherLoad = job.load; actor.gatherStart = null; return; }
  actor.wait = 3; actor.actionTime = 3; actor.actionClock = 0;
}
// Seção do menu do Casarão: as duas vagas, quem está em cada uma e o que está fazendo agora.
function manorJobsHTML() {
  const rows = Object.entries(MANOR_GATHER).map(([kind, job]) => {
    const current = manorJobWorker(kind);
    // Só quem está sem trabalho aparece para ser escalado; o da própria vaga fica na lista para poder ser liberado ("Ninguém").
    const people = state.workers.filter(worker => worker === current || workerIsAvailable(worker)).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    const rate = manorGatherRate(kind);
    const bonus = current ? rate - MANOR_BASE_RATE : 0;
    const rateNote = current
      ? `${fineRate(rate)}/s (base ${fineRate(MANOR_BASE_RATE)}/s + ${fineRate(bonus)}/s bônus)`
      : `${fineRate(rate)}/s (base ${fineRate(MANOR_BASE_RATE)}/s)`;
    return `<div class="manor-job"><div><b>${job.label}</b><small>1 vaga · nível 1 · ${rateNote}</small><small class="manor-job-now">${current ? `${current.name} · ${current.task || 'a caminho'}` : 'Ninguém nesta vaga'}</small></div>
      <select data-manor-job="${kind}" aria-label="${job.label}"><option value="">Ninguém</option>${people.map(worker => `<option value="${worker.id}"${current === worker ? ' selected' : ''}>${worker.name}${worker.manorJob && worker.manorJob !== kind && manorJobWorker(worker.manorJob) === worker ? ` · ${MANOR_GATHER[worker.manorJob].label.toLowerCase()}` : worker.workplace && worker.workplace.type !== 'manor' ? ` · ${workPlaceName(worker.workplace).replace(/^(na|no|em) /, '')}` : ''}</option>`).join('')}</select></div>`;
  }).join('');
  return `<section class="inventory-section manor-jobs"><h3>Trabalhos do Casarão</h3>${rows}</section>`;
}
// Depósitos onde o camponês descarrega: o casarão e os Depósitos de Provisões prontos.
function nearestStorage(from) {
  const points = [MANOR_DOOR, ...depots()];
  return points.reduce((best, point) => Math.hypot(point.x - from.x, point.y - from.y) < Math.hypot(best.x - from.x, best.y - from.y) ? point : best);
}
function pitRoutine(actor, pit) {
  if (pit.type === 'quarry') {
    const store = nearestStorage({ x: MANOR_DOOR.x, y: MANOR_DOOR.y });
    if (actor.carrying?.stoneQty || actor.carrying?.marbleQty) {
      const isMarble = Number.isFinite(actor.carrying.marbleQty);
      const material = isMarble ? 'mármore' : 'pedra de construção';
      if ((actor.mapId || 'city') !== 'city') { actor.task = `Levando ${material} para a City`; travelToMap(actor, 'city', pit.mapSet || 2); return; }
      if (isAt(actor, store)) { deliverLoad(actor); actor.task = `${material} entregue no depósito`; actor.wait = 1; return; }
      actor.task = `Levando ${material} ao depósito`; walkTo(actor, store); return;
    }
    const quarryMap = pit.mapId || 'wilds';
    if ((actor.mapId || 'city') !== quarryMap || (actor.mapSet || 1) !== (pit.mapSet || 2)) { actor.task = 'Indo para a pedreira'; travelToMap(actor, quarryMap, pit.mapSet || 2); return; }
    if (!isAt(actor, pit)) { actor.task = 'Indo à bancada da pedreira'; walkTo(actor, pit); return; }
    const tool = assignExtractionTool(actor, pit);
    if (!tool) { pit.workStatus = 'Sem ferramenta disponível'; actor.task = 'Falta ferramenta de pedreira'; actor.wait = 3; return; }
    // Só sai com a carga cheia; leva o que sobrou apenas quando a bancada parou de render material.
    const isMarble = (pit.stockMarble || 0) > 0 && ((pit.stockStone || 0) <= 0 || pit.quarryOrder === 'marble');
    const fullLoad = (pit.level ? 40 : 20) * (actor.handcart ? 2 : 1);
    const face = selectedQuarryFace(pit);
    const stalled = isMarble !== (pit.quarryOrder === 'marble') || !['rubble', 'marble'].includes(pit.quarryOrder || 'rubble') || !face || face.looseMassKg <= 0 || (stoneDepositForPit(pit)?.remainingUnits || 0) <= 0;
    const qty = Math.min(fullLoad, isMarble ? (pit.stockMarble || 0) : (pit.stockStone || 0));
    if (qty > 0 && !stalled && qty < fullLoad - 1e-6) { pit.workStatus = 'Juntando carga na bancada'; actor.task = `Juntando ${isMarble ? 'mármore' : 'pedra'}: ${formatMass(qty)} de ${fullLoad} kg`; actor.wait = 2; actor.actionTime = 2; actor.actionClock = 0; return; }
    if (qty > 0) {
      if (isMarble) pit.stockMarble -= qty; else pit.stockStone -= qty;
      actor.carrying = isMarble ? { marbleQty: qty, fromPit: pit.site, visualOnly: true } : { stoneQty: qty, fromPit: pit.site, visualOnly: true };
      actor.task = `Levando ${formatMass(qty)} ${isMarble ? 'mármore' : 'pedra de construção'}`;
      travelToMap(actor, 'city', pit.mapSet || 2); return;
    }
    pit.workStatus = 'Aguardando material no posto'; actor.task = `Aguardando ${isMarble ? 'mármore' : 'pedra de construção'} na pedreira`; actor.wait = 2; return;
  }
  const store = nearestStorage({ x: MANOR_DOOR.x, y: MANOR_DOOR.y });
  if (actor.carrying?.ore) {
    if ((actor.mapId || 'city') !== 'city') { actor.task = 'Levando minério para a City'; travelToMap(actor, 'city', pit.mapSet || 2); return; }
    if (isAt(actor, store)) { deliverLoad(actor); actor.task = 'Minério entregue no depósito'; actor.wait = 1; return; }
    actor.task = 'Levando minério ao depósito'; walkTo(actor, store); return;
  }
  if ((actor.mapId || 'city') !== 'wilds' || (actor.mapSet || 1) !== (pit.mapSet || 2)) {
    actor.task = 'Indo para o posto de mineração'; travelToMap(actor, 'wilds', pit.mapSet || 2); return;
  }
  const seam = selectedSeam(pit);
  if (!seam || (seam.remainingGrams <= 0 && !pit.stockGrams)) { pit.workStatus = 'Veio esgotado'; actor.task = 'Veio esgotado'; actor.wait = 3; return; }
  if (!isAt(actor, pit)) { actor.task = `Indo à frente de ${oreName(seam.mineral)}`; walkTo(actor, pit); return; }
  const tool = assignExtractionTool(actor, pit);
  if (!tool) { pit.workStatus = 'Sem picareta disponível'; actor.task = 'Falta picareta'; actor.wait = 3; return; }
  // Só sai com a carga cheia (20 kg, 40 no nível 2); leva o resto apenas quando o veio acabou ou o depósito só aceita menos.
  const fullGrams = Math.min(workerLoadForPit(pit) * (actor.handcart ? 2 : 1), storageCap() * 100000);
  const loadGrams = Math.min(fullGrams, pit.stockGrams || 0);
  if (loadGrams > 0 && loadGrams < fullGrams - 1e-6 && seam.remainingGrams > 0 && !productionPaused(pit)) { pit.workStatus = 'Juntando carga no posto'; actor.task = `Juntando ${oreName(seam.mineral)}: ${formatMass(loadGrams / 1000)} de ${formatMass(fullGrams / 1000)} kg`; actor.wait = 2; actor.actionTime = 2; actor.actionClock = 0; gainSkill(actor, 'mining', 0.05); return; }
  if (loadGrams > 0) {
    pit.stockGrams -= loadGrams;
    actor.carrying = { ore: MINERAL_SEAMS[seam.mineral]?.id || 'ironOre', mineral: seam.mineral, seamId: seam.id, occurrence: seam.occurrence || 'ore-lot', qtyGrams: loadGrams, assayPpm: seam.gradePpm, fromPit: pit.site, visualOnly: true };
    actor.task = `Levando ${(loadGrams / 1000).toFixed(1)} kg de ${oreName(seam.mineral)}`;
    gainTrade(actor, pit.type); travelToMap(actor, 'city', pit.mapSet || 2); return;
  }
  pit.workStatus = 'Aguardando carga no posto'; actor.task = `Aguardando carga de ${oreName(seam.mineral)}`;
  actor.wait = 2; actor.actionTime = 2; actor.actionClock = 0; gainSkill(actor, 'mining', 0.05);
}
const workshopLootName = materials => Object.entries(materials).map(([id, qty]) => `${qty} ${workshopName(id)}`).join(' · ');
function depositWorkshopLoad(materials) {
  const space = Object.entries(materials).reduce((sum, [id, qty]) => sum + (id === 'timber' ? 0 : qty), 0);
  if (space > 0 && storedUnits() + space > storageCap() + 1e-6) return false;
  releaseWeaponMaterials(materials);
  return true;
}
function deliverLoad(actor) {
  const load = actor.carrying;
  actor.carrying = null;
  if (!load) return;
  if (load.visualOnly) { gainSkill(actor, 'hauling', 0.25); return; }
  if (load.materials && !depositWorkshopLoad(load.materials)) { actor.carrying = load; actor.wait = 2; return; }
  gainSkill(actor, 'hauling', 0.25);
  if (load.materials && !load.food) return;
  if (Number.isFinite(load.stoneQty)) {
    const accepted = Math.min(load.stoneQty, Math.max(0, storageCap() - storedUnits()));
    state.stone = (state.stone || 0) + accepted;
    if (accepted < load.stoneQty - 1e-6) {
      const pit = state.buildings.find(building => building.site === load.fromPit && building.type === 'quarry');
      if (pit) pit.stockStone = (pit.stockStone || 0) + load.stoneQty - accepted;
      if (!state.storageWarned) { state.storageWarned = true; say('O depósito da City está cheio. A pedra voltou ao estoque da pedreira.'); }
    } else state.storageWarned = false;
    return;
  }
  if (Number.isFinite(load.marbleQty)) {
    const accepted = Math.min(load.marbleQty, Math.max(0, storageCap() - storedUnits()));
    state.marble = (state.marble || 0) + accepted;
    if (accepted < load.marbleQty - 1e-6) {
      const pit = state.buildings.find(building => building.site === load.fromPit && building.type === 'quarry');
      if (pit) pit.stockMarble = (pit.stockMarble || 0) + load.marbleQty - accepted;
      if (!state.storageWarned) { state.storageWarned = true; say('O depósito da City está cheio. O mármore voltou ao estoque da pedreira.'); }
    } else state.storageWarned = false;
    return;
  }
  if (load.ore && load.mineral && Number.isFinite(load.qtyGrams)) {
    const amountKg = load.qtyGrams / 1000;
    const freeKg = Math.max(0, (storageCap() - storedUnits()) * 100);
    const acceptedKg = Math.min(amountKg, freeKg);
    const oldKg = state.metals[load.ore] || 0;
    state.oreGrades ||= {};
    if (acceptedKg > 0 && !MINERAL_SEAMS[load.mineral]?.find) state.oreGrades[load.ore] = ((state.oreGrades[load.ore] || load.assayPpm || MINERAL_SEAMS[load.mineral].assayPpm) * oldKg + (load.assayPpm || MINERAL_SEAMS[load.mineral].assayPpm) * acceptedKg) / (oldKg + acceptedKg);
    state.metals[load.ore] = (state.metals[load.ore] || 0) + acceptedKg;
    if (acceptedKg > 0) { state.oreLots ||= []; state.oreLots.push({ id: load.ore, mineral: load.mineral, seamId: load.seamId || null, sourcePit: load.fromPit, occurrence: load.occurrence || 'ore-lot', quantityKg: acceptedKg, gradePpm: load.assayPpm || MINERAL_SEAMS[load.mineral].assayPpm }); }
    if (acceptedKg < amountKg - 1e-6) {
      const pit = state.buildings.find(building => building.site === load.fromPit && building.type === 'mine');
      if (pit) pit.stockGrams = (pit.stockGrams || 0) + Math.round((amountKg - acceptedKg) * 1000);
      if (!state.storageWarned) { state.storageWarned = true; say('O depósito da City está cheio. A rocha restante voltou para o estoque do posto.'); }
    } else state.storageWarned = false;
    return;
  }
  // Dead Remains que ia pro laboratório volta pro depósito.
  if (load.remains) {
    if (storedUnits() > storageCap() - 1) {
      actor.carrying = load;
      actor.task = 'Esperando espaço no depósito para Dead Remains';
      actor.wait = 3;
      return;
    }
    state.remains[load.remains] = (state.remains[load.remains] || 0) + 1;
    say(`${actor.name} entregou ${remainsName(load.remains)} no depósito.`);
    updateHud();
    if (['food', 'heroes'].includes(state.tab)) renderPanel();
    return;
  }
  const put = Math.min(load.qty, Math.max(0, storageCap() - storedUnits()));
  state.food[load.food] = (state.food[load.food] || 0) + put;
  if (put > 0) (state.madeFoods ||= {})[load.food] = true; // peixe é comido na hora; a missão precisa lembrar que chegou
  if (put < load.qty - 1e-6 && !state.storageWarned) { state.storageWarned = true; say('O Depósito de Provisões está cheio. O resto da carga apodreceu do lado de fora.'); }
  if (put >= load.qty - 1e-6) state.storageWarned = false;
}
const foodName = id => (FOOD_TYPES.find(food => food.id === id)?.name || id).toLowerCase();
const workPlaceName = building => building.type === 'manor' ? 'no Casarão' : building.type === 'fishing' ? `em ${building.name}` : building.type === 'hunting' ? 'no campo perto da cidade, caçando e recolhendo carne' : building.type === 'mill' ? 'no moinho' : building.type === 'emberLab' ? 'no Laboratório de Ember' : building.type === 'lumber' ? 'na Cabana do Lenhador' : building.type === 'quarry' ? 'na Pedreira' : building.type === 'mine' ? 'no Campo de Mineração' : `no ${buildingName(building)}`;
function walkTo(actor, point) {
  if (actor.className === 'Peasant' && (actor.mapId || 'city') === 'city') routeToPoint(actor, point);
  else if (!isSingleMap() && (actor.mapId || 'city') === 'wilds') {
    actor.route = [];
    actor.finalPoint = { x: point.x, y: Math.min(198, point.y + 1.2) };
  } else {
    routeActor(actor, nearestNode(point));
    actor.finalPoint = { x: point.x, y: Math.min(198, point.y + 1.2) };
  }
}
const isAt = (actor, point) => Math.hypot(actor.x - point.x, actor.y - Math.min(isSingleMap() ? 335 : 198, point.y + 1.2)) < 1.5;
const actorAtPost = (actor, building) =>
  (actor.mapId || 'city') === (building.mapId || 'city') &&
  (actor.mapSet || 1) === (building.mapSet || 1) && isAt(actor, building);
const workingCrew = building => lumberCrew(building).filter(actor => actor.buildSite == null && actorAtPost(actor, building));
const workingCrewWork = building => workingCrew(building).reduce((sum, worker) => sum + gearBonus(worker, 'work') + tradeWorkBonus(worker, hookOf(building)) / 2, 0);
// Rotina do camponês de fazenda ou moinho: trabalha, carrega a produção ao depósito e volta.
// No moinho ele também busca trigo no depósito e leva a farinha de volta.
function haulRoutine(actor, workplace) {
  const store = nearestStorage(workplace);
  const mill = workplace.type === 'mill';
  if (isAt(actor, workplace)) {
    if (mill && actor.carrying?.food === 'wheat') { workplace.input = (workplace.input || 0) + actor.carrying.qty; actor.carrying = null; }
    const secondaryId = !mill && workplace.type === 'farm' ? farmType(workplace.produce).secondary : null;
    const secondaryStock = availableBuildingFood(workplace, 'secondaryStock');
    if (workplace.hornStock > 0 && storedUnits() + 1 <= storageCap() + 1e-6) {
      const horns = Math.min(workplace.hornStock, Math.max(1, Math.floor(foodLoad(actor))), Math.floor(storageCap() - storedUnits() + 1e-6));
      workplace.hornStock -= horns;
      actor.carrying = { materials: { cattleHorn: horns } };
      walkTo(actor, nearestStorage(workplace));
      return;
    }
    const foodId = mill ? 'flour' : secondaryId && (secondaryStock >= 1 || (productionPaused(workplace) && secondaryStock > 1e-6)) ? secondaryId : farmFoodId(workplace);
    const availableStock = !mill && foodId === secondaryId ? secondaryStock : availableBuildingFood(workplace, 'stock');
    // Moinho: mói até o trigo acabar e sai com a carga cheia de farinha, ou com o que tiver quando o trigo acabou.
    const millDone = mill && (workplace.input || 0) <= 1e-6;
    if (mill ? availableStock >= foodLoad(actor) - 1e-6 || (availableStock >= 0.5 && millDone) : availableStock >= 1 || (productionPaused(workplace) && availableStock > 1e-6)) {
      const qty = Math.min(foodLoad(actor), availableStock);
      if (!mill && foodId === secondaryId) workplace.secondaryStock -= qty; else workplace.stock -= qty;
      actor.carrying = { food: foodId, qty };
      actor.task = `Carregando ${format(qty)} de ${foodName(actor.carrying.food)} para o depósito`;
      actor.pickupAnim = true;
      actor.wait = 0.65;
      actor.actionTime = 0.65;
      actor.actionClock = 0;
      walkTo(actor, store);
      return;
    }
    if (mill && !productionPaused(workplace) && (state.food.wheat || 0) >= 1 && millDone) {
      actor.task = 'Indo buscar trigo no depósito';
      walkTo(actor, store);
      return;
    }
    actor.task = mill ? (workplace.input > 0 ? 'Moendo trigo no moinho' : 'No moinho, esperando trigo') : `Trabalhando ${workPlaceName(workplace)}`;
    if (!mill || workplace.input > 0) gainTrade(actor, hookOf(workplace));
    actor.wait = 3 / taskSpeed(actor, workplace); actor.actionTime = actor.wait; actor.actionClock = 0;
    return;
  }
  if (isAt(actor, store)) {
    if (actor.carrying && (actor.carrying.food !== 'wheat' || !mill)) deliverLoad(actor);
    if (mill && !productionPaused(workplace) && !actor.carrying && (state.food.wheat || 0) >= 0.5) {
      const qty = Math.min(foodLoad(actor), state.food.wheat);
      state.food.wheat -= qty;
      actor.carrying = { food: 'wheat', qty };
    }
  }
  if (actor.carrying && (actor.carrying.food !== 'wheat' || !mill)) {
    actor.task = `Carregando ${format(actor.carrying.qty)} de ${foodName(actor.carrying.food)} para o depósito`;
    walkTo(actor, store);
    return;
  }
  actor.task = actor.carrying ? `Levando ${format(actor.carrying.qty)} de trigo pro moinho` : `Indo trabalhar ${workPlaceName(workplace)}`;
  actor.headingToWork = true;
  walkTo(actor, workplace);
}
// O que o camponês está fazendo agora, para a ficha e o cartão.
function peasantActivity(actor) {
  if (actor.buildSite != null) {
    const site = buildSiteOf(actor);
    if (site) return `${site.underConstruction ? 'Construindo' : 'Consertando'} ${buildingName(site)}`;
  }
  if (actor.drinkUntil > state.minutes && openTavern()) return 'Bebendo na taverna';
  return actor.task || 'À toa, esperando trabalho';
}
// O que o camponês leva nas mãos: alimento, materiais (chifre, couro, toras), restos, pedra, mármore ou minério.
function carryingText(load) {
  if (!load) return '';
  const parts = [];
  if (load.food) parts.push(`${format(load.qty)} de ${foodName(load.food)}`);
  if (load.materials) parts.push(workshopLootName(load.materials));
  if (load.remains) parts.push(remainsName(load.remains));
  if (load.stoneQty) parts.push(`${formatMass(load.stoneQty)} kg de pedra de construção`);
  if (load.marbleQty) parts.push(`${formatMass(load.marbleQty)} kg de mármore`);
  if (load.ore) parts.push(`${formatMass((load.qtyGrams || 0) / 1000)} kg de ${oreName(load.mineral)}`);
  return parts.join(' · ');
}
function producerBoxHTML(building) {
  const level = producerLevel(building);
  const maxLevel = building.type === 'butcher' ? BUTCHER_MAX_LEVEL : building.type === 'blacksmith' ? BLACKSMITH_RATE.length : PRODUCER_LEVELS.length;
  const next = level + 1 < maxLevel ? PRODUCER_LEVELS[level + 1] : null;
  const mill = building.type === 'mill';
  const bakery = building.type === 'bakery';
  const rateAt = lv => mill ? MILL_RATE[lv] : bakery ? BAKE_RATE[lv] * recipeOutput(bakeryActiveRecipe(building)) : building.type === 'emberLab' ? LAB_RATE[lv] : building.type === 'butcher' ? BUTCHER_RATE[lv] * recipeOutput(butcherActiveRecipe(building)) : building.type === 'blacksmith' ? BLACKSMITH_RATE[lv] : farmType(building.produce).grain[lv];
  return `<section class="inspector-section"><h4>Melhoria</h4>
    ${next ? `<button type="button" class="hut-upgrade" data-producer-upgrade="${building.site}">Nível ${level + 2} · ${building.type === 'market' ? `${MARKET_CAPACITY[level + 1]} vagas · ` : `${rateNumber(rateAt(level + 1))}/s · `}${costHTML(next.gold, next.wood, building.type === 'market' ? MARKET_STONE[level + 1] : next.stone)}</button>` : '<p class="storage-items">Nível máximo. Mais que isso, só com milagre.</p>'}</section>`;
}
function bakeryRecipeBoxHTML(bakery) {
  const current = bakeryActiveRecipe(bakery).id;
  const twoWorkers = lumberCrew(bakery).length >= 2;
  const current2 = twoWorkers ? bakerySecondRecipe(bakery)?.id || '' : '';
  const recipes = BAKERY_RECIPES.filter(recipe => chapterAllows('bakery', recipe.id));
  const btn = (recipe, selected, attr) => {
    const locked = !recipeIsUnlocked(bakery, recipe);
    const detail = recipeDetails(recipe);
    return `<button class="farm-type${selected ? ' selected' : ''}${locked ? ' locked' : ''}" ${attr}="${recipe.id}" aria-pressed="${selected}"${locked ? ' disabled aria-disabled="true"' : ''} title="${detail}"><img src="public/art/${foodIcon(FOOD_TYPES.find(food => food.id === recipe.id))}" alt=""><b>${recipe.name}</b><small>${detail}</small></button>`;
  };
  return `<section class="inspector-section" aria-label="Fornada da padaria"><h4>${twoWorkers ? 'Produção · 1º trabalhador' : 'Produção'}</h4>
    <div class="farm-type-grid compact">${recipes.map(recipe => btn(recipe, current === recipe.id, 'data-bakery-recipe')).join('')}</div>
    ${twoWorkers ? `<h4>2ª Produção · 2º trabalhador</h4><div class="farm-type-grid compact">${recipes.map(recipe => btn(recipe, current2 === recipe.id, 'data-bakery-recipe2')).join('')}</div>` : '<p class="pit-hint">Coloque 2 trabalhadores para escolher uma 2ª produção simultânea.</p>'}</section>`;
}
// Armas que o capítulo libera (todas, fora dos capítulos com limite). A receita escolhida no Blacksmith
// só vale se estiver liberada; senão, a primeira liberada.
function allowedWeaponRecipes() { return WEAPON_RECIPES.filter(recipe => !WOODWORKING_WEAPONS.has(recipe.key) && chapterAllows('weapons', recipe.key)); }
function smithWeaponRecipe(building) {
  const chosen = WEAPON_CATALOG.get(building?.weaponRecipe || 'rustySword');
  return allowedWeaponRecipes().includes(chosen) ? chosen : allowedWeaponRecipes()[0];
}
function weaponOrderBoxHTML(building) {
  const design = smithWeaponRecipe(building);
  if (!design) return '';
  const missing = Object.entries(design.needs).some(([id, qty]) => workshopHave(id) + 1e-9 < qty);
  const locked = producerLevel(building) + 1 < design.minLevel;
  const occupied = building.weaponOrder || building.weaponJob || building.repairJob;
  const work = building.weaponJob?.output ? building.weaponStatus : building.weaponJob ? `${Math.floor(building.weaponJob.elapsed)}/${building.weaponJob.required} min · forjando` : building.repairJob ? `${Math.floor(building.repairJob.elapsed)}/${building.repairJob.required} min · reparando` : building.weaponOrder ? 'Aguardando a fila de produção' : building.weaponStatus || 'Forja livre';
  const weaponRows = (state.craftedWeapons || []).filter(weapon => weapon.crafted && !['workshop', 'market', 'stolen'].includes(weapon.location)).map(weapon => {
    const parts = [['body', 'estrutura', weapon.bodyMaterial, weapon.structuralCondition, weapon.structuralMax]];
    if (weapon.sharp) parts.push(['edge', 'gume', weapon.edgeMaterial, weapon.edgeCondition, weapon.edgeMax]);
    return `<div class="pit-hint"><b>${weapon.name}</b> · ${weapon.id} · ${weapon.location === 'inventory' ? 'no depósito' : 'equipada'} · ${parts.map(([part, label, metal, value, max]) => `<button type="button" class="hut-upgrade" data-weapon-repair="${weapon.id}" data-part="${part}" data-smith="${building.site}" ${occupied || weaponUnderRepair(weapon.id) || value >= max - 1e-6 || (state.metals[metal] || 0) < .25 ? 'disabled' : ''}>Reparar ${label} · 0,25 kg ${METAL_NAMES[metal]} (${formatMass(value)}/${formatMass(max)})</button>`).join(' ')}</div>`;
  }).join('') || '<p class="storage-items">Nenhuma arma forjada para reparar.</p>';
  return `<section class="inspector-section" aria-label="Ordens de armas"><h4>Forjar arma</h4>
    <label class="pit-hint">Receita <select data-weapon-recipe="${building.site}">${allowedWeaponRecipes().map(item => `<option value="${item.key}"${item === design ? ' selected' : ''}>${item.name}</option>`).join('')}</select></label>
    <p class="pit-hint">Saída: 1 ${design.name} · Nível ${design.minLevel} · ${design.work} min${locked ? ' · bloqueado' : ''}</p>
    <table><thead><tr><th>Insumo</th><th>Necessário</th><th>Disponível</th><th>Falta</th></tr></thead><tbody>${Object.entries(design.needs).map(([id, qty]) => `<tr><td>${workshopName(id)}</td><td>${formatMass(qty)}</td><td>${formatMass(workshopHave(id))}</td><td>${formatMass(Math.max(0, qty - workshopHave(id)))}</td></tr>`).join('')}</tbody></table>
    ${design.pattern ? `<p class="pit-hint">Corpo: ${workshopName(design.body)}${design.edge ? ` · Gume/ponta: ${workshopName(design.edge)}` : ''} · Estrutura ${formatMass(METAL_WEAPON_PROFILE[design.body].structural * 100)} · ${bonusText(design.definition.bonus)}</p>` : ''}
    <p class="pit-hint">Fila: ${work}</p>
    ${occupied ? building.weaponJob?.output ? '' : `<button type="button" class="hut-upgrade" data-cancel-weapon-order="${building.site}">Cancelar ordem · devolver insumos</button>` : `<button type="button" class="hut-upgrade" data-place-weapon-order="${building.site}" ${missing || locked ? 'disabled' : ''}>Encomendar ${design.name}</button>`}
    <h4>Reparos do arsenal</h4>${weaponRows}</section>`;
}
function blacksmithRecipeBoxHTML(building) {
  const current = blacksmithRecipe(building).id;
  return `<section class="inspector-section" aria-label="Metais produzidos no Blacksmith"><h4>Metalurgia e insumos de oficina</h4>
    <div class="farm-type-grid compact">${BLACKSMITH_RECIPES.map(recipe => {
      const locked = recipe.minLevel > producerLevel(building) + 1;
      const inputs = Object.entries(recipe.needs).map(([id, qty]) => `${qty} ${workshopName(id)}`).join(' + ');
      const outputs = Object.entries(recipe.makes).map(([id, qty]) => `${qty} ${workshopName(id)}`).join(' + ');
      return `<button class="farm-type${current === recipe.id ? ' selected' : ''}${locked ? ' locked' : ''}" data-blacksmith-recipe="${recipe.id}" aria-pressed="${current === recipe.id}"${locked ? ' disabled aria-disabled="true"' : ''} title="${inputs} → ${outputs}"><b>${recipe.name}</b><small>${locked ? 'Nível 2' : `${inputs} → ${outputs} · ${recipe.work} min`}</small></button>`;
    }).join('')}</div>${weaponOrderBoxHTML(building)}</section>`;
}
function butcherRecipeBoxHTML(butcher) {
  const current = butcherActiveRecipe(butcher).id;
  const twoWorkers = lumberCrew(butcher).length >= 2;
  const current2 = twoWorkers ? butcherSecondRecipe(butcher)?.id || '' : '';
  const recipes = BUTCHER_RECIPES.filter(recipe => chapterAllows('butcher', recipe.id));
  const btn = (recipe, selected, attr) => {
    const locked = !recipeIsUnlocked(butcher, recipe);
    return `<button class="farm-type${selected ? ' selected' : ''}${locked ? ' locked' : ''}" ${attr}="${recipe.id}" aria-pressed="${selected}"${locked ? ' disabled aria-disabled="true"' : ''} title="${recipeDetails(recipe)}"><img src="public/art/${foodIcon(FOOD_TYPES.find(food => food.id === recipe.id))}" alt=""><b>${recipe.name}</b><small>${recipeDetails(recipe)}</small></button>`;
  };
  return `<section class="inspector-section" aria-label="Receita do açougue"><h4>${twoWorkers ? 'Produção · 1º trabalhador' : 'Produção'}</h4>
    <div class="farm-type-grid compact">${recipes.map(recipe => btn(recipe, current === recipe.id, 'data-butcher-recipe')).join('')}</div>
    ${twoWorkers ? `<h4>2ª Produção · 2º trabalhador</h4><div class="farm-type-grid compact">${recipes.map(recipe => btn(recipe, current2 === recipe.id, 'data-butcher-recipe2')).join('')}</div>` : '<p class="pit-hint">Coloque 2 trabalhadores para escolher uma 2ª produção simultânea.</p>'}</section>`;
}
function taxOfficeHTML(building) {
  const level = producerLevel(building);
  const next = PRODUCER_LEVELS[level + 1];
  return `<section class="inspector-section"><h4>Centro de Cobrança · nível ${level + 1}</h4><p>${officeCollectors(building.site).length} de ${level + 1} cobradores locais · as cargas seguem ao Casarão.</p>${next ? `<button type="button" class="hut-upgrade" data-tax-office-upgrade="${building.site}">Ampliar para nível ${level + 2} · ${costHTML(next.gold, next.wood, next.stone)}</button>` : '<p>Nível máximo · três cobradores locais</p>'}</section>`;
}
function upgradeTaxOffice(site) {
  const building = state.buildings.find(item => item.site === site && item.type === 'taxOffice' && isDone(item));
  const next = building && PRODUCER_LEVELS[producerLevel(building) + 1];
  if (!next) return;
  if (state.gold < next.gold || state.timber < next.wood || state.stone < next.stone) { showConstructionWarning('Ampliação do Centro de Cobrança', constructionCostShortfall(next)); return; }
  state.gold -= next.gold; state.timber -= next.wood;
  state.stone -= next.stone;
  startUpgrade(building, { kind: 'taxOffice' }, `Centro de Cobrança para o nível ${producerLevel(building) + 2}`);
}
function upgradeProducer(site) {
  const building = state.buildings.find(item => item.site === site && (PRODUCER_TYPES.includes(item.type) || item.type === 'market' || militaryLevel(item)) && isDone(item));
  const maxLevel = building?.type === 'butcher' ? BUTCHER_MAX_LEVEL : building?.type === 'blacksmith' ? BLACKSMITH_RATE.length : PRODUCER_LEVELS.length;
  const military = building && militaryLevel(building);
  const next = military ? MILITARY_INDUSTRIES[building.type].levels[producerLevel(building) + 1] : building && producerLevel(building) + 1 < maxLevel ? PRODUCER_LEVELS[producerLevel(building) + 1] : null;
  if (!next) return;
  const stone = military || building.type === 'market' ? (military ? next.stone : MARKET_STONE[producerLevel(building) + 1]) : next.stone;
  if (state.gold < next.gold || state.timber < next.wood || state.stone < stone) { showConstructionWarning(`Ampliação de ${buildingName(building)}`, constructionCostShortfall({ ...next, stone })); return; }
  state.stone -= stone;
  state.gold -= next.gold;
  state.timber -= next.wood;
  startUpgrade(building, { kind: military ? 'military' : 'producer' }, `${buildingName(building)} para o nível ${producerLevel(building) + 2}`);
}
const farmHornLabel = farm => `${farm.hornStock || 0} · ${formatMass(farm.hornProgress || 0)} de 1 para o próximo`;
const foodDemand = () => eaters() * WORKER_UPKEEP * RATIONS[state.ration].mult;

function happinessLabel(value) {
  return value < 20 ? 'Revoltados' : value < 40 ? 'Infelizes' : value < 60 ? 'Conformados' : value < 80 ? 'Contentes' : 'Felizes';
}

// Uma vez por segundo de jogo: produz, serve a mesa e anota o alvo de felicidade da semana.
function feedWorkers(dt, productionTime = dt) {
  state.buildings.filter(building => building.type === 'farm' && isDone(building)).forEach(farm => {
    if (productionPaused(farm)) return;
    farm.stock = Math.min(FARM_STOCK_CAP, (farm.stock || 0) + farmOutput(farm) * (1 + crewWork(farm)) * productionTime);
    const secondary = farmType(farm.produce).secondary;
    if (secondary) {
      const before = farm.secondaryStock || 0;
      farm.secondaryStock = Math.min(FARM_STOCK_CAP, before + farmSecondaryRate(farm) * (1 + crewWork(farm)) * productionTime);
      if (secondary !== 'beef') return;
      farm.hornProgress = (farm.hornProgress || 0) + (farm.secondaryStock - before);
      const horns = Math.floor(farm.hornProgress + 1e-9);
      farm.hornProgress = Math.max(0, farm.hornProgress - horns);
      farm.hornStock = (farm.hornStock || 0) + horns;
    }
  });
  grindWheat(productionTime);
  bakeFood(productionTime);
  processButcher(productionTime);
  refineRemains(dt);
  const ration = RATIONS[state.ration];
  const demand = foodDemand() * dt;
  let remaining = demand;
  const eaten = new Set();
  let pool = FOOD_TYPES.filter(food => !food.raw && state.diet[food.id] && state.food[food.id] > 0);
  for (let pass = 0; pass < 6 && remaining > 1e-9 && pool.length; pass++) {
    const share = remaining / pool.length;
    // A fome se mede em pão: 1 de quiche mata 4 de fome, então sai 1/4 do estoque para a mesma parte.
    pool.forEach(food => {
      const take = Math.min(share, state.food[food.id] * food.feeds);
      state.food[food.id] -= take / food.feeds;
      remaining -= take;
      if (take > 0) eaten.add(food.id);
    });
    pool = pool.filter(food => state.food[food.id] > 1e-9);
  }
  const fulfilled = demand > 0 ? (demand - remaining) / demand : 1;
  state.fedMinutes = ration.mult === 1 && fulfilled >= 0.999 && eaters() ? (state.fedMinutes || 0) + dt : 0;
  const parts = eaters() ? {
    ration: ration.mood,
    food: ration.mult > 0 ? [...eaten].reduce((sum, id) => sum + (FOOD_TYPES.find(food => food.id === id)?.mood || 0), 0) : 0,
    tax: taxMood(),
    hunger: demand > 0 ? -Math.round(20 * (1 - fulfilled)) : 0,
    empathy: Math.round(state.workers.filter(worker => worker.alive).reduce((sum, worker) => sum + tradeAttribute(worker, 'emp'), 0) * 0.5),
  } : { ration: 0, food: 0, tax: 0, hunger: 0, empathy: 0 };
  const target = Math.max(0, Math.min(100, 50 + parts.ration + parts.food + parts.tax + parts.hunger + parts.empathy));
  // Não muda agora: acumula o alvo para a média da semana (ver applyWeeklyMood).
  state.moodSum = (state.moodSum || 0) + target * dt;
  state.moodTime = (state.moodTime || 0) + dt;
  state.moodParts = parts;
  state.moodTarget = target;
  if (fulfilled < 0.999 && eaters() && !state.hungerWarned) { state.hungerWarned = true; say('A comida não deu pra todo mundo. Os camponeses estão passando fome. Por enquanto, reclamam baixinho.'); }
  if (fulfilled >= 0.999) state.hungerWarned = false;
}

// ==========================================================================
// Tributos e Favor dos nobres. De tempos em tempos um nobre de Mordavia (às vezes o próprio
// Barão das Cinzas) exige um tanto de algum recurso, com prazo. Entregar no prazo dá Favor;
// atrasar tira Favor a cada hora; passado o fim da tolerância, os homens dele vêm buscar
// à força. Com Favor muito baixo, os nobres atacam o domínio.
// ==========================================================================
const FAVOR_ATTACK = 20;
const DEMAND_GRACE = 720; // minutos de atraso tolerados antes de virem buscar
const NOBLES = [
  { id: 'grenholt', name: 'Lorde Anselm Grenholt', house: 'grenholt', title: 'Caçador-Mor das Montanhas', wants: ['bacon', 'timber', 'garlic'],
    lines: ['Diz que é pros cães. Os cães dele comem melhor que seus camponeses.', 'A lua cheia vem aí e a despensa dele esvaziou de um jeito que ninguém comenta.', 'Mandou junto um dente de lobo embrulhado num bilhete. O bilhete diz "lembrança".'],
    paid: 'Lorde Anselm mandou agradecer com um uivo. Pelo menos foi o que o mensageiro disse.', late: 'Lorde Anselm não gosta de esperar. Os cães dele, menos ainda.' },
  { id: 'montalvo', name: 'Dama Severina Montalvo', house: 'montalvo', title: 'Credora de Meio Reino', wants: ['gold', 'flour', 'eggs'],
    lines: ['Ela chama de "juros de cortesia". Você chama de assalto com sotaque.', 'Ela anotou a dívida num livro. Seu nome está em vermelho, sublinhado duas vezes.', 'O tio de vocês devia a ela. Ela fez questão de lembrar que dívida é herança.'],
    paid: 'Dama Severina riscou uma linha do livro. Sobraram só umas quarenta.', late: 'Dama Severina cobra juros sobre o atraso. E juros sobre os juros.' },
  { id: 'lucerna', name: 'Padre-Conde Ottokar Lucerna', house: 'lucerna', title: 'Coveiro da Coroa', wants: ['milk', 'flour', 'timber'],
    lines: ['É pra um velório. Ele não disse de quem. Ainda.', 'Segundo ele, os mortos de Mordavia também precisam comer.', 'É pros caixões, explicou. Perguntou o seu tamanho, por curiosidade.'],
    paid: 'O Padre-Conde rezou pela sua alma. Disse que ela vai precisar.', late: 'O Padre-Conde mandou medir a sua porta. Pra ver se o caixão passa.' },
  { id: 'kastrell', name: 'Baronesa Ilka Kastrell', house: 'kastrell', title: 'Marechal de uma guerra que não veio', wants: ['timber', 'bacon', 'gold'],
    lines: ['Ela abastece um exército pra uma guerra que nunca chega. Os soldados comem do mesmo jeito.', 'Diz que é pras paliçadas. Contra quem, ninguém sabe. Ela sabe.', 'A guerra vai começar a qualquer momento, garante ela. Faz vinte anos.'],
    paid: 'A Baronesa anotou seu nome na lista de aliados. A lista é curta e nervosa.', late: 'A Baronesa considera atraso um ato de guerra. Finalmente, uma guerra.' },
  { id: 'vaelmont', name: 'Tia-Avó Brunhilde Vaelmont', house: 'vaelmont', title: 'Matriarca de uma casa hipotecada', wants: ['eggs', 'milk', 'garlic', 'gold'],
    lines: ['Ela é da família. Isso não é bom sinal.', 'Diz que é pra um chá. Ninguém sobrevive ao chá dela por muito tempo.', 'Exige respeito aos mais velhos. E pontualidade. Principalmente a pontualidade.'],
    paid: 'A Tia-Avó Brunhilde resmungou. Na língua dela, isso é amor.', late: 'A Tia-Avó Brunhilde mencionou o testamento. O seu nome saiu dele.' },
];
const BARON = { id: 'baron', name: 'O Barão das Cinzas', house: null, title: 'Senhor de tudo o que já queimou', baron: true, wants: ['gold', 'flour', 'bacon', 'timber'],
  lines: ['Ninguém viu o rosto dele. Quem viu não comenta. Quem comenta não é mais visto.', 'O mensageiro chegou com o cabelo chamuscado e pediu pra não ser o próximo.', 'A carta veio selada com cera preta. Ainda estava quente.'],
  paid: 'O Barão das Cinzas aceitou o tributo. Ninguém se queimou hoje. Ainda.', late: 'Cheiro de fumaça no vento. O Barão das Cinzas não manda segundo aviso.' };
const DEMAND_BASE = { gold: 30, timber: 15, flour: 15, garlic: 10, bacon: 6, eggs: 8, milk: 8, wheat: 15 };
// Para a cronologia dos herdeiros, um ano ficcional equivale a 360 dias de jogo.
const GAME_YEAR_MINUTES = DAYS_PER_YEAR * 1440; // o mesmo ano do calendário do relógio
const HEIR_PHASE_YEARS = 25;
const heirYearsElapsed = (minutes = state.minutes) => Math.min(75, Math.floor(Math.max(0, minutes) / (GAME_YEAR_MINUTES * HEIR_PHASE_YEARS)) * HEIR_PHASE_YEARS);
const heirPhase = (minutes = state.minutes) => Math.min(4, 1 + Math.floor(heirYearsElapsed(minutes) / HEIR_PHASE_YEARS));
const heirPortraitSrc = (id, phase = 1) => `public/art/${heirById(id)?.portrait || `heir-portraits-v01/${id}`}-phase-${phase}.webp`;
const noblePortraitSrc = (house, phase = heirPhase()) => `public/art/noble-portraits-v01/${house}-phase-${phase}.webp`;
const resourceName = id => id === 'gold' ? 'ouro' : id === 'timber' ? 'madeira' : foodName(id);
const resourceStock = id => id === 'gold' ? state.gold : id === 'timber' ? state.timber : (state.food[id] || 0);
const nobleOf = demand => demand.noble === 'baron' ? BARON : NOBLES.find(noble => noble.id === demand.noble) || BARON;
function favorLabel(value) {
  return value < FAVOR_ATTACK ? 'Inimigo' : value < 40 ? 'Mal-visto' : value < 60 ? 'Tolerado' : value < 80 ? 'Bem-visto' : 'Favorito';
}
function changeFavor(amount) { state.favor = Math.max(0, Math.min(100, (state.favor ?? 50) + amount)); }
// Os nobres só pedem o que o domínio consegue produzir agora: o pedido cresce junto com as
// construções que o jogador libera (madeira → serraria/campo, trigo → moinho, bacon → açougue...).
function demandResourceAvailable(res) {
  const farmOf = id => state.buildings.some(building => building.type === 'farm' && isDone(building) && building.produce === id);
  if (res === 'gold') return true;
  if (res === 'timber') return completedBuilding('lumber');
  if (res === 'flour') return completedBuilding('mill');
  if (res === 'bacon') return completedBuilding('butcher');
  return farmOf(res);
}
function newDemand() {
  const baron = Math.random() < 0.15;
  const noble = baron ? BARON : pick(NOBLES.filter(item => item.wants.some(demandResourceAvailable)));
  const res = pick(noble.wants.filter(demandResourceAvailable));
  const day = Math.floor(state.minutes / 1440);
  const qty = Math.round(DEMAND_BASE[res] * (1 + day * 0.15) * (baron ? 2 : 1));
  const demand = { id: `demand-${Date.now()}-${Math.floor(Math.random() * 1000)}`, noble: noble.id, res, qty, line: pick(noble.lines),
    created: state.minutes, due: state.minutes + (baron ? 3240 : 4320), late: false };
  state.demands.push(demand);
  say(`${noble.name} exige ${qty} de ${resourceName(res)} em ${baron ? 54 : 72} horas. ${demand.line}`, `${noble.name} mandou um mensageiro. Veja na aba Economia.`);
  if (state.tab === 'economy') renderPanel();
}
function deliverDemand(id) {
  const demand = state.demands.find(item => item.id === id);
  if (!demand) return;
  const noble = nobleOf(demand);
  if (resourceStock(demand.res) < demand.qty) { say(`Falta ${resourceName(demand.res)}. ${noble.name} não aceita metade. Nem fiado.`); return; }
  if (demand.res === 'gold') state.gold -= demand.qty;
  else if (demand.res === 'timber') state.timber -= demand.qty;
  else state.food[demand.res] -= demand.qty;
  const gain = demand.late ? 2 : noble.baron ? 15 : 8;
  changeFavor(gain);
  state.demands = state.demands.filter(item => item !== demand);
  say(`${noble.paid} Favor +${gain}.`);
  updateHud(); renderPanel();
}
// Os homens do nobre vêm buscar o que der e ainda quebram alguma coisa no caminho.
function seizeDemand(demand) {
  const noble = nobleOf(demand);
  const taken = Math.min(demand.qty, Math.max(0, resourceStock(demand.res)));
  if (demand.res === 'gold') state.gold -= taken;
  else if (demand.res === 'timber') state.timber -= taken;
  else state.food[demand.res] -= taken;
  changeFavor(noble.baron ? -20 : -10);
  const targets = state.buildings.filter(building => !building.underConstruction && !building.ruined);
  const hits = noble.baron ? 2 : 1;
  for (let i = 0; i < hits && targets.length; i++) {
    const target = targets.splice(Math.floor(Math.random() * targets.length), 1)[0];
    damageBuilding(target, Math.round(buildingMaxHp(target) * (noble.baron ? 0.6 : 0.3)));
  }
  state.demands = state.demands.filter(item => item !== demand);
  say(noble.baron ? `O Barão das Cinzas mandou buscar o tributo. Levaram ${format(taken)} de ${resourceName(demand.res)} e deixaram fogo. Favor −20.`
    : `Os homens de ${noble.name} vieram buscar à força: levaram ${format(taken)} de ${resourceName(demand.res)} e quebraram o que acharam. Favor −10.`);
}
// Com Favor abaixo de FAVOR_ATTACK, uma vez por dia algum nobre manda atacar o domínio.
function nobleRaid() {
  const day = Math.floor(state.minutes / 1440);
  if ((state.favor ?? 50) >= FAVOR_ATTACK || state.lastRaidDay === day) return;
  const targets = state.buildings.filter(building => !building.underConstruction && !building.ruined);
  if (!targets.length) return;
  state.lastRaidDay = day;
  const noble = pick(NOBLES);
  const hits = 1 + Math.floor(Math.random() * 2);
  for (let i = 0; i < hits && targets.length; i++) {
    const target = targets.splice(Math.floor(Math.random() * targets.length), 1)[0];
    damageBuilding(target, Math.round(buildingMaxHp(target) * (0.25 + Math.random() * 0.25)));
  }
  say(`Os homens de ${noble.name} atacaram o domínio à noite. Com Favor assim, ninguém em Mordavia vai te defender.`);
}
// Uma vez por hora de jogo.
function processDemands() {
  if (!state.demands) state.demands = [];
  if (state.demands.length < 2 && state.minutes >= (state.nextDemandAt ?? 600)) {
    newDemand();
    state.nextDemandAt = state.minutes + 1440 + Math.floor(Math.random() * 1440);
  }
  [...state.demands].forEach(demand => {
    const noble = nobleOf(demand);
    if (!demand.late && state.minutes > demand.due) {
      demand.late = true;
      changeFavor(-5);
      say(`Tributo de ${noble.name} atrasado. ${noble.late} Favor −5, e cai mais a cada hora.`);
    } else if (demand.late) changeFavor(-1);
    if (state.minutes > demand.due + DEMAND_GRACE) seizeDemand(demand);
  });
  nobleRaid();
  updateHud();
}
// Aviso fixo no canto do mapa: cada tributo pendente, com o prazo. Clicar abre a aba Economia.
function renderDemandAlerts() {
  const host = $('#demand-alerts');
  if (!host) return;
  const html = (state.demands || []).map(demand => {
    const noble = nobleOf(demand);
    const hours = Math.max(0, Math.ceil(((demand.late ? demand.due + DEMAND_GRACE : demand.due) - state.minutes) / 60));
    return `<button type="button" class="demand-alert${demand.late ? ' late' : ''}" data-demand-open title="Ver na aba Economia"><b>${noble.name}</b> quer ${demand.qty} de ${resourceName(demand.res)}<small>${demand.late ? `ATRASADO · vêm buscar em ${hours}h` : `${hours}h de prazo`}</small></button>`;
  }).join('');
  if (host.dataset.html !== html) { host.dataset.html = html; host.innerHTML = html; }
}
function demandsHTML() {
  const favor = Math.round(state.favor ?? 50);
  const rows = (state.demands || []).map(demand => {
    const noble = nobleOf(demand);
    const left = demand.due - state.minutes;
    const when = demand.late ? `ATRASADO · vêm buscar em ${Math.max(0, Math.ceil((demand.due + DEMAND_GRACE - state.minutes) / 60))}h` : `${Math.ceil(left / 60)}h de prazo`;
    const enough = resourceStock(demand.res) >= demand.qty;
    return `<div class="demand${demand.late ? ' late' : ''}${noble.baron ? ' baron' : ''}">
      <div class="demand-head">${noble.house ? `<img class="noble-portrait" src="${noblePortraitSrc(noble.house)}" alt="Retrato de ${noble.name}, fase ${heirPhase()} de 4" decoding="async">` : '<span class="baron-seal" aria-hidden="true">B</span>'}<span><b>${noble.name}</b><small>${noble.title}</small></span></div>
      <p>${demand.line}</p>
      <div class="demand-foot"><span><b>${demand.qty} de ${resourceName(demand.res)}</b><small>${when} · você tem ${format(resourceStock(demand.res))}</small></span>
        <button type="button" class="hut-upgrade" data-deliver="${demand.id}" ${enough ? '' : 'disabled'}>Entregar</button></div></div>`;
  }).join('');
  return `<div class="econ-block favor-block"><div class="mood-head"><span>FAVOR DOS NOBRES</span><b>${favor}</b><em>${favorLabel(favor)}</em></div>
    <div class="mood-bar favor-bar"><i style="width:${favor}%"></i></div>
    <p class="storage-items">Entregar no prazo: +8 (Barão +15). Atrasar: −5 e −1 por hora. Se não entregar, vêm buscar à força. Abaixo de ${FAVOR_ATTACK}, os nobres atacam o domínio.</p>
    <div class="food-label">TRIBUTOS</div>${rows || '<p class="storage-items">Nenhum nobre lembrou de você hoje. Aproveite.</p>'}</div>`;
}
// ==========================================================================
// Recompensas: você escolhe quanto paga e onde (um ponto do mapa, a patrulha do segundo mapa
// ou as ruínas do covil). O ouro sai do cofre na hora e fica guardado. Ninguém recebe ordem:
// cada herói decide se vale a pena pelo valor, pela distância e pela própria mania.
// Quem cumpre (vigiar o ponto por uma hora de jogo, ou fazer a patrulha inteira) embolsa tudo.
// ==========================================================================
const BOUNTY_GUARD = 60; // minutos de vigia no ponto
const BOUNTY_DAYS = 2; // prazo; vencida, o ouro volta pro cofre
const SOUTH_PATROL = [12, 13, 14, 15, 16, 17, 18, 17, 16, 15, 14, 13, 12];
const BOUNTY_PRESETS = {
  south: { label: 'Patrulha do segundo mapa', route: SOUTH_PATROL, node: 15 },
  lair: { label: 'Vigiar as ruínas do covil', node: 9 },
};
const bountyTaker = bounty => bounty.takenBy != null ? state.heroes.find(hero => String(hero.id) === String(bounty.takenBy) && hero.alive) || null : null;
function bountyLabelAt(x, y) {
  return y > 100 ? 'Vigiar a estrada velha' : x > 75 ? 'Vigiar a borda da floresta' : 'Vigiar este ponto';
}
function createBounty(spec) {
  const reward = Math.max(5, Math.round(state.bountyAmount || 25));
  if (state.gold < reward) { say(`Falta ouro. Ninguém arrisca o pescoço por promessa.`); return null; }
  state.gold -= reward;
  const node = spec.node ?? nearestNode(spec);
  const point = spec.x != null ? { x: spec.x, y: spec.y } : { x: PATH_NODES[node].x, y: PATH_NODES[node].y };
  const bounty = { id: `bounty-${Date.now()}-${Math.floor(Math.random() * 1000)}`, label: spec.label || bountyLabelAt(point.x, point.y), reward, x: point.x, y: point.y, node,
    route: spec.route || null, target: spec.target || null, lairId: spec.lairId || null, pileId: spec.pileId || null, itemPileId: spec.itemPileId || null, takenBy: null, until: state.minutes + BOUNTY_DAYS * 1440 };
  state.bounties.push(bounty);
  renderSites(); renderPanel(); updateHud();
  say(`Recompensa de ${reward} de ouro: ${bounty.label.toLowerCase()}. Agora é ver quem tem coragem. Ou dívida.`);
  return bounty;
}
// Caça: a recompensa fica presa à caveira e vale enquanto ela andar.
function huntBounty(monsterId) {
  const monster = (state.bandits || []).find(actor => actor.id === monsterId && actor.alive);
  if (!monster || state.bounties.some(bounty => bounty.target === monsterId)) return;
  createBounty({ x: monster.x, y: monster.y, target: monster.id, label: `Caçar: ${monster.name}` });
}
const bountyPos = bounty => {
  if (!bounty.target) return bounty;
  const monster = (state.bandits || []).find(actor => actor.id === bounty.target);
  return monster ? { x: monster.x, y: monster.y } : bounty;
};
// Caveira derrubada: quem derrubou embolsa; se não foi herói, quem aceitou; senão o ouro volta.
function payHuntBounty(monster, killer) {
  const bounty = (state.bounties || []).find(item => item.target === monster.id);
  if (!bounty) return '';
  const taker = bountyTaker(bounty);
  const winner = killer && state.heroes.includes(killer) ? killer : taker;
  if (taker) taker.bountyId = null;
  state.bounties = state.bounties.filter(item => item !== bounty);
  if (winner) { lootHero(winner, bounty.reward); return ` ${winner.name} embolsou a recompensa de ${bounty.reward} de ouro.`; }
  state.gold += bounty.reward;
  return ` A recompensa de ${bounty.reward} de ouro voltou pro cofre.`;
}
function cancelBounty(id) {
  const bounty = state.bounties.find(item => item.id === id);
  if (!bounty) return;
  const taker = bountyTaker(bounty);
  if (taker) { taker.bountyId = null; taker.route = []; taker.finalPoint = null; }
  // Cancelada no meio do caminho de volta: o herói larga o ouro onde está.
  if (taker?.carryGold > 0) { const gold = taker.carryGold; taker.carryGold = 0; dropGold(taker, gold, `que ${taker.name} trazia`); }
  if (taker?.carryItem) dropCarriedItem(taker);
  state.gold += bounty.reward;
  state.bounties = state.bounties.filter(item => item !== bounty);
  renderSites(); renderPanel(); updateHud();
  say(`Recompensa cancelada. ${bounty.reward} de ouro voltou pro cofre${taker ? `, e ${taker.name} reclamou do caminho à toa` : ''}.`);
}
function startBountyPlacement() {
  state.selectedBuild = null;
  state.movingSite = null;
  state.placingBounty = true;
  renderSites();
  say(`Toque no mapa onde os heróis devem vigiar. Recompensa: ${state.bountyAmount} de ouro. Esc cancela.`);
}
function cancelBountyPlacement() {
  if (!state.placingBounty) return;
  state.placingBounty = false;
  renderSites();
  say('Nenhuma recompensa marcada. Os heróis nem souberam.');
}
function placeBountyAt(x, y) {
  if (x < 3 || x > 97 || y < 3 || y > 197) { say('Fora do mapa. Nem os heróis vão tão longe.'); return; }
  state.placingBounty = false;
  createBounty({ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 });
}
// O herói pesa o valor contra a distância e o perigo; a mania muda a conta.
function bountyScore(hero, bounty) {
  const pos = bountyPos(bounty);
  const dist = Math.hypot(hero.x - pos.x, hero.y - pos.y);
  const far = bounty.route || pos.y > 100;
  let score = bounty.reward / (10 + dist * 0.3);
  switch (hero.trait) {
    case 'Ganancioso': if (bounty.reward < 40) return 0; score *= 1.5; break;
    case 'Covarde': if (bounty.reward < 20 || (far && bounty.reward < 60)) return 0; score *= 0.6; break;
    case 'Bêbado': score *= 0.7; break;
    case 'Valente': score *= 1.25; break;
    case 'Teimoso': if (Math.random() < 0.5) return 0; score *= 1.2; break;
    default: break;
  }
  if (far) score *= 0.85;
  return score;
}
function considerBounties(hero) {
  if (hpOf(hero) < maxHpOf(hero) * 0.5) return null;
  const open = (state.bounties || []).filter(bounty => !bountyTaker(bounty));
  if (!open.length) return null;
  const best = open.map(bounty => ({ bounty, score: bountyScore(hero, bounty) })).sort((a, b) => b.score - a.score)[0];
  if (!best || best.score < 1) return null;
  best.bounty.takenBy = hero.id;
  best.bounty.leg = 0;
  best.bounty.arrivedAt = null;
  hero.bountyId = best.bounty.id;
  say(`${hero.name} aceitou a recompensa de ${best.bounty.reward} de ouro: ${best.bounty.label.toLowerCase()}.`, `${hero.name} foi atrás do ouro. Do ouro, não de você.`);
  if (state.tab === 'heroes') renderPanel();
  return best.bounty;
}
function completeBounty(hero, bounty) {
  lootHero(hero, bounty.reward);
  hero.bountyId = null;
  state.bounties = state.bounties.filter(item => item !== bounty);
  renderSites();
  if (state.tab === 'heroes') renderPanel();
  say(`${hero.name} cumpriu a recompensa (${bounty.label.toLowerCase()}) e embolsou ${bounty.reward} de ouro.`);
}
// Um passo da recompensa: anda até o ponto (ou pelo roteiro da patrulha) e vigia.
// Buscar ouro caído: vai até o ouro (mesmo nas Wilds), recolhe, leva ao Casarão, deposita no tesouro e embolsa.
function goldBounty(pileId) {
  const pile = (state.goldPiles || []).find(item => item.id === pileId);
  if (!pile || state.bounties.some(bounty => bounty.pileId === pileId)) return;
  createBounty({ x: pile.x, y: pile.y, node: 0, pileId, label: `Buscar ${format(pile.gold)} de ouro caído` });
}
function pileBountyStep(hero, bounty) {
  if (hero.carryGold > 0) {
    hero.task = `Levando ${format(hero.carryGold)} de ouro ao tesouro`;
    if (travelToMap(hero, 'city', hero.mapSet || state.mapSet || 1)) return;
    if (Math.hypot(hero.x - MANOR_DOOR.x, hero.y - MANOR_DOOR.y) > 1.5) { routeToPoint(hero, MANOR_DOOR); return; }
    const gold = money(hero.carryGold);
    hero.carryGold = 0;
    state.gold = money(state.gold + gold);
    taxState().recovered = money(state.tax.recovered + gold);
    taxLog({ kind: 'ouro caído devolvido ao tesouro', amount: gold, hero: hero.name });
    say(`${hero.name} trouxe ${format(gold)} de ouro caído de volta ao tesouro.`);
    completeBounty(hero, bounty);
    updateHud();
    return;
  }
  const pile = (state.goldPiles || []).find(item => item.id === bounty.pileId);
  if (!pile) return;
  hero.task = bounty.label;
  if (travelToMap(hero, pile.mapId, pile.mapSet)) return;
  if (distanceTo(hero, pile) > 1.2) {
    if (pile.mapId === 'wilds') { hero.route = []; hero.finalPoint = { x: pile.x, y: pile.y }; } else routeToPoint(hero, pile);
    return;
  }
  hero.carryGold = pile.gold;
  state.goldPiles = state.goldPiles.filter(item => item !== pile);
  taxLog({ kind: 'ouro caído recolhido', amount: pile.gold, hero: hero.name });
  say(`${hero.name} achou ${format(pile.gold)} de ouro caído e está levando ao tesouro.`);
  renderLairs();
}
// Buscar itens no chão (restos, materiais como o chifre, carne de caça): o herói vai até o monte, recolhe,
// leva ao depósito e embolsa a recompensa. Usa a mesma entrega (deliverLoad) dos camponeses.
const groundItemPile = id => (state.remainsPiles || []).find(pile => pile.id === id) || (state.wildMeatPiles || []).find(pile => pile.id === id) || null;
const groundItemName = pile => pile.food ? `${format(pile.qty)} de ${foodName(pile.food)}` : pile.materials ? workshopLootName(pile.materials) : remainsName(pile.grade);
function itemBounty(pileId) {
  const pile = groundItemPile(pileId);
  if (!pile || (state.bounties || []).some(bounty => bounty.itemPileId === pileId)) return;
  createBounty({ x: pile.x, y: pile.y, node: 0, itemPileId: pileId, label: `Buscar ${groundItemName(pile)}` });
}
// Larga no chão o que o herói trazia (recompensa cancelada ou herói caído).
function dropCarriedItem(hero) {
  const load = hero.carryItem;
  hero.carryItem = null;
  if (!load) return;
  const spot = { mapId: hero.mapId || 'city', mapSet: hero.mapSet || 1, x: hero.x, y: hero.y };
  const id = `item-back-${state.minutes}-${Math.floor(Math.random() * 99999)}`;
  if (load.food) (state.wildMeatPiles ||= []).push({ id, food: load.food, qty: load.qty, materials: load.materials, ...spot });
  else (state.remainsPiles ||= []).push(load.materials ? { id, materials: load.materials, ...spot } : { id, grade: load.remains, ...spot });
  renderLairs();
}
function itemBountyStep(hero, bounty) {
  if (hero.carryItem) {
    hero.task = `Levando ${carryingText(hero.carryItem)} ao depósito`;
    if (travelToMap(hero, 'city', hero.mapSet || state.mapSet || 1)) return;
    if (Math.hypot(hero.x - MANOR_DOOR.x, hero.y - MANOR_DOOR.y) > 1.5) { routeToPoint(hero, MANOR_DOOR); return; }
    const load = hero.carryItem;
    hero.carryItem = null;
    hero.carrying = load;
    deliverLoad(hero);
    if (hero.carrying) { hero.carryItem = hero.carrying; hero.carrying = null; hero.task = 'Esperando espaço no depósito'; hero.wait = 2; return; }
    say(`${hero.name} trouxe ${carryingText(load)} ao depósito.`);
    completeBounty(hero, bounty);
    updateHud();
    return;
  }
  const pile = groundItemPile(bounty.itemPileId);
  if (!pile) return;
  hero.task = bounty.label;
  if (travelToMap(hero, pile.mapId || 'wilds', pile.mapSet || 1)) return;
  if (distanceTo(hero, pile) > 2.2) {
    if ((pile.mapId || 'wilds') === 'wilds' && !isSingleMap()) { hero.route = []; hero.finalPoint = { x: pile.x, y: pile.y }; } else routeToPoint(hero, pile);
    return;
  }
  if (pile.food) { hero.carryItem = { food: pile.food, qty: pile.qty, materials: pile.materials }; state.wildMeatPiles = state.wildMeatPiles.filter(item => item !== pile); }
  else { hero.carryItem = pile.materials ? { materials: pile.materials } : { remains: pile.grade }; state.remainsPiles = state.remainsPiles.filter(item => item !== pile); }
  renderLairs();
  say(`${hero.name} recolheu ${carryingText(hero.carryItem)} e está levando ao depósito.`);
}
function bountyStep(hero, bounty) {
  if (bounty.itemPileId) { itemBountyStep(hero, bounty); return; }
  if (bounty.pileId) { pileBountyStep(hero, bounty); return; }
  if (bounty.lairId) { lairBountyStep(hero, bounty); return; }
  if (bounty.target) {
    const monster = (state.bandits || []).find(actor => actor.id === bounty.target && actor.alive);
    if (!monster) return;
    hero.task = bounty.label;
    if (travelToMap(hero, monster.mapId || 'wilds', monster.mapSet || 1)) return;
    if (!isSingleMap() && (monster.mapId || 'wilds') === 'wilds') {
      hero.route = [];
      hero.finalPoint = { x: monster.x, y: monster.y };
    } else {
      routeActor(hero, nearestNode(monster));
      hero.finalPoint = { x: monster.x, y: monster.y };
    }
    return;
  }
  if (bounty.route) {
    const node = PATH_NODES[bounty.route[bounty.leg || 0]];
    if (Math.hypot(hero.x - node.x, hero.y - node.y) < 1) {
      bounty.leg = (bounty.leg || 0) + 1;
      if (bounty.leg >= bounty.route.length) { completeBounty(hero, bounty); return; }
    }
    hero.task = `Patrulhando: ${bounty.label}`;
    routeActor(hero, bounty.route[bounty.leg]);
    return;
  }
  if (Math.hypot(hero.x - bounty.x, hero.y - bounty.y) < 1.5) {
    if (bounty.arrivedAt == null) bounty.arrivedAt = state.minutes;
    if (state.minutes - bounty.arrivedAt >= BOUNTY_GUARD) { completeBounty(hero, bounty); return; }
    hero.wait = 2;
    return;
  }
  routeActor(hero, bounty.node);
  hero.finalPoint = { x: bounty.x, y: bounty.y };
}
// Uma vez por hora: recompensa vencida devolve o ouro; herói morto larga a dele.
function processBounties() {
  (state.bounties || []).forEach(bounty => {
    if (bounty.takenBy != null && !bountyTaker(bounty)) { bounty.takenBy = null; bounty.leg = 0; bounty.arrivedAt = null; }
  });
  // Covil que já caiu ou sumiu: o ouro volta.
  (state.bounties || []).filter(bounty => bounty.lairId && !(state.lairs || []).some(lair => lair.id === bounty.lairId && lair.active)).forEach(bounty => {
    const taker = bountyTaker(bounty);
    if (taker) taker.bountyId = null;
    state.gold += bounty.reward;
    state.bounties = state.bounties.filter(item => item !== bounty);
  });
  // Ouro caído que alguém levou antes (ladrão, cobrador): a recompensa volta, a não ser que o herói já esteja trazendo.
  (state.bounties || []).filter(bounty => bounty.pileId && !(state.goldPiles || []).some(pile => pile.id === bounty.pileId) && !(bountyTaker(bounty)?.carryGold > 0)).forEach(bounty => {
    const taker = bountyTaker(bounty);
    if (taker) taker.bountyId = null;
    state.gold += bounty.reward;
    state.bounties = state.bounties.filter(item => item !== bounty);
    say(`Alguém chegou antes no ouro caído. A recompensa de ${bounty.reward} voltou pro cofre.`);
  });
  // Item no chão que alguém recolheu antes (camponês, outro herói): a recompensa volta, a não ser que o herói já esteja trazendo.
  (state.bounties || []).filter(bounty => bounty.itemPileId && !groundItemPile(bounty.itemPileId) && !bountyTaker(bounty)?.carryItem).forEach(bounty => {
    const taker = bountyTaker(bounty);
    if (taker) taker.bountyId = null;
    state.gold += bounty.reward;
    state.bounties = state.bounties.filter(item => item !== bounty);
    say(`Alguém chegou antes no item. A recompensa de ${bounty.reward} voltou pro cofre.`);
  });
  // Caça cuja caveira sumiu sem ninguém derrubar: o ouro volta.
  (state.bounties || []).filter(bounty => bounty.target && !(state.bandits || []).some(actor => actor.id === bounty.target && actor.alive)).forEach(bounty => {
    state.gold += bounty.reward;
    state.bounties = state.bounties.filter(item => item !== bounty);
  });
  const expired = (state.bounties || []).filter(bounty => !bounty.target && state.minutes > bounty.until && !bountyTaker(bounty));
  expired.forEach(bounty => {
    state.gold += bounty.reward;
    say(`Ninguém quis a recompensa (${bounty.label.toLowerCase()}). ${bounty.reward} de ouro voltou pro cofre, envergonhado.`);
  });
  if (expired.length) { state.bounties = state.bounties.filter(bounty => !expired.includes(bounty)); renderSites(); }
}
function bountyPanelHTML() {
  const amounts = [10, 25, 50, 100];
  const monsters = (state.bandits || []).filter(actor => actor.alive && actor.className === 'Monster');
  const hunts = monsters.filter(monster => !(state.bounties || []).some(bounty => bounty.target === monster.id)).map(monster => {
    const eta = skeletonEta(monster);
    return `<div class="bounty-row monster-row"><span><b>${monster.name}</b><small>nível ${monster.level} · ${eta > 0 ? `chega à cidade em ~${Math.max(1, Math.round(eta / 60))}h` : 'atacando a cidade agora'}</small></span><button type="button" class="hut-upgrade hunt-btn" data-bounty-hunt="${monster.id}">Recompensa · ${state.bountyAmount}</button></div>`;
  }).join('');
  const dens = (state.lairs || []).filter(lair => lair.active && CREATURE_DENS.includes(lair.kind) && !(state.bounties || []).some(bounty => bounty.lairId === lair.id)).map(lair =>
    `<div class="bounty-row monster-row"><span><b>${lair.name}</b><small>nível ${lair.level || 1} · vida ${lairHp(lair)}/${lairMaxHp(lair)} · deixa um Dead Remains</small></span><button type="button" class="hut-upgrade hunt-btn" data-bounty-lair="${lair.id}">Destruir · ${state.bountyAmount}</button></div>`).join('');
  const rows = (state.bounties || []).map(bounty => {
    const taker = bountyTaker(bounty);
    const lair = bounty.lairId ? (state.lairs || []).find(item => item.id === bounty.lairId) : null;
    const status = lair ? `${taker ? `${taker.name} ${(taker.mapId || 'city') === (lair.mapId || 'wilds') ? 'atacando' : 'a caminho'}` : 'Ninguém aceitou ainda'} · vida ${lairHp(lair)}/${lairMaxHp(lair)}`
      : bounty.target ? (taker ? `${taker.name} foi caçar` : 'Ninguém aceitou ainda') : taker ? (bounty.route ? `${taker.name} · trecho ${Math.min(bounty.leg || 0, bounty.route.length)} de ${bounty.route.length}` : bounty.arrivedAt != null ? `${taker.name} vigiando · ${Math.max(0, BOUNTY_GUARD - (state.minutes - bounty.arrivedAt))} min` : `${taker.name} a caminho`) : 'Ninguém aceitou ainda';
    return `<div class="bounty-row"><span><b>${bounty.label}</b><small>${status}${bounty.target ? '' : ` · vence em ${Math.max(0, Math.ceil((bounty.until - state.minutes) / 60))}h`}</small></span><em>${bounty.reward}</em><button type="button" class="bounty-cancel" data-bounty-cancel="${bounty.id}" title="Cancelar e devolver o ouro">×</button></div>`;
  }).join('');
  return `<section class="farm-selector hut-box bounty-box"><div class="farm-selector-heading"><b>Recompensas</b><small>você paga, eles decidem</small></div>
    <div class="bounty-amount"><span>Valor</span>${amounts.map(value => `<button type="button" class="bounty-chip${state.bountyAmount === value ? ' active' : ''}" data-bounty-amount="${value}">${value}</button>`).join('')}<input type="number" min="5" step="5" value="${state.bountyAmount}" data-bounty-input aria-label="Valor da recompensa"></div>
    <div class="guild-branches"><button type="button" class="hut-upgrade" data-bounty-place>${state.placingBounty ? 'Toque no mapa…' : 'Marcar no mapa'}</button><button type="button" class="hut-upgrade" data-bounty-preset="south">Patrulhar o segundo mapa</button></div>
    <button type="button" class="hut-upgrade bounty-lair" data-bounty-preset="lair">Vigiar as ruínas do covil</button>
    <p class="storage-items">O ouro sai do cofre agora. Ganancioso só vai por 40 ou mais; Covarde não vai longe por pouco; Teimoso às vezes nem escuta.</p>
    ${hunts ? `<div class="food-label">CAVEIRAS NA ESTRADA</div><div class="bounty-list">${hunts}</div>` : ''}
    ${dens ? `<div class="food-label">COVIS NOS WILDS</div><div class="bounty-list">${dens}</div>` : ''}
    ${(() => {
      const piles = (state.goldPiles || []).filter(pile => !(state.bounties || []).some(bounty => bounty.pileId === pile.id));
      return piles.length ? `<div class="food-label">OURO NO CHÃO</div><div class="bounty-list">${piles.map(pile => `<div class="bounty-row monster-row"><span><b>${format(pile.gold)} de ouro caído</b><small>${pile.mapId === 'wilds' ? 'nas Wilds' : 'na City'} · ${pile.source || ''} · ladrões levam se passarem antes</small></span><button type="button" class="hut-upgrade hunt-btn" data-bounty-gold="${pile.id}">Buscar · ${state.bountyAmount}</button></div>`).join('')}</div>` : '';
    })()}
    ${rows ? `<div class="bounty-list">${rows}</div>` : ''}</section>`;
}
function renderBountyFlags() {
  // Camada própria, por cima de tudo no mapa: construções, árvores, covis e personagens.
  const layer = $('#flag-layer');
  const ids = new Set((state.bounties || []).filter(bounty => !bounty.target && !bounty.lairId && !bounty.pileId && !bounty.itemPileId).map(bounty => bounty.id));
  $$('.bounty-flag', layer).filter(flag => !ids.has(flag.dataset.bounty)).forEach(flag => flag.remove());
  (state.bounties || []).filter(bounty => !bounty.target && !bounty.lairId && !bounty.pileId && !bounty.itemPileId).forEach(bounty => {
    let flag = $(`.bounty-flag[data-bounty="${bounty.id}"]`, layer);
    if (!flag) {
      flag = document.createElement('div');
      flag.className = 'bounty-flag';
      flag.dataset.bounty = bounty.id;
      layer.append(flag);
    }
    flag.style.setProperty('--x', `${bounty.x}%`);
    flag.style.setProperty('--y', `${bounty.y / WORLD_Y_UNITS * 100}%`);
    flag.style.zIndex = String(Math.round(bounty.y * 10) + 2);
    flag.classList.toggle('taken', !!bountyTaker(bounty));
    flag.innerHTML = `<i aria-hidden="true"></i><span>${bounty.reward}</span>`;
    flag.title = `${bounty.label}: ${bounty.reward} de ouro`;
  });
}
// Pop-up de recompensa: o clique esquerdo num inimigo, covil ou ouro caído abre as opções daquele alvo.
// Usa as mesmas funções da aba Heróis (huntBounty, lairBounty, goldBounty, cancelBounty) e o mesmo valor escolhido.
let bountyPopup = null;
let bountyPopupTarget = null;
function bountyPopupInfo(target) {
  const bounties = state.bounties || [];
  if (target.kind === 'monster') {
    const actor = (state.bandits || []).find(item => item.id === target.id && item.alive);
    if (!actor) return null;
    return { title: actor.name, sub: `${actor.className === 'Monster' ? 'Monstro' : actorLabel(actor)} · nível ${actor.level || 1}`, verb: 'Caçar',
      bounty: bounties.find(item => item.target === actor.id), act: () => huntBounty(actor.id) };
  }
  if (target.kind === 'den') {
    const lair = (state.lairs || []).find(item => item.id === target.id && item.active && CREATURE_DENS.includes(item.kind));
    if (!lair) return null;
    return { title: lair.name, sub: `Covil · nível ${lair.level || 1} · vida ${lairHp(lair)}/${lairMaxHp(lair)}`, verb: 'Destruir',
      bounty: bounties.find(item => item.lairId === lair.id), act: () => lairBounty(lair.id) };
  }
  if (target.kind === 'item') {
    const pile = groundItemPile(target.id);
    if (!pile) return null;
    return { title: groundItemName(pile), sub: `${pile.food ? 'Carne no chão' : pile.materials ? 'Material no chão' : 'Restos no chão'} · ${(pile.mapId || 'wilds') === 'wilds' ? 'Nas Wilds' : 'Na City'}`, verb: 'Buscar',
      bounty: bounties.find(item => item.itemPileId === pile.id), act: () => itemBounty(pile.id) };
  }
  if (target.kind === 'gold') {
    const pile = (state.goldPiles || []).find(item => item.id === target.id);
    if (!pile) return null;
    return { title: `${format(pile.gold)} de ouro caído`, sub: `${pile.mapId === 'wilds' ? 'Nas Wilds' : 'Na City'}${pile.source ? ` · ${pile.source}` : ''}`, verb: 'Buscar',
      bounty: bounties.find(item => item.pileId === pile.id), act: () => goldBounty(pile.id) };
  }
  return null;
}
function closeBountyPopup() {
  bountyPopupTarget = null;
  if (bountyPopup) bountyPopup.hidden = true;
}
function renderBountyPopup() {
  if (!bountyPopup || !bountyPopupTarget) return;
  const info = bountyPopupInfo(bountyPopupTarget);
  if (!info) { closeBountyPopup(); return; }
  const taker = info.bounty ? bountyTaker(info.bounty) : null;
  bountyPopup.innerHTML = `<header><b>RECOMPENSA</b><button type="button" class="bounty-popup-close" data-bp="close" aria-label="Fechar" title="Fechar">×</button></header>
    <p class="bp-title"><b>${info.title}</b><small>${info.sub}</small></p>
    ${info.bounty
      ? `<p class="bp-status">Recompensa ativa: ${format(info.bounty.reward)} de ouro · ${taker ? `${taker.name} aceitou` : 'ninguém aceitou ainda'}</p><button type="button" class="hut-upgrade hunt-btn" data-bp="cancel">Cancelar e devolver o ouro</button>`
      : `<div class="bounty-amount"><span>Valor</span>${[10, 25, 50, 100].map(value => `<button type="button" class="bounty-chip${state.bountyAmount === value ? ' active' : ''}" data-bp-amount="${value}">${value}</button>`).join('')}<input type="number" min="5" step="5" value="${state.bountyAmount}" data-bp-input aria-label="Valor da recompensa"></div>
         <button type="button" class="hut-upgrade hunt-btn" data-bp="go">${info.verb} · ${format(state.bountyAmount)} ouro</button>`}`;
}
function openBountyPopup(target, event) {
  if (!target || !bountyPopupInfo(target)) return;
  const scene = $('#map-scene');
  if (!bountyPopup) {
    bountyPopup = document.createElement('div');
    bountyPopup.className = 'bounty-popup';
    bountyPopup.hidden = true;
    ['pointerdown', 'click', 'wheel', 'contextmenu', 'dblclick'].forEach(type => bountyPopup.addEventListener(type, event => event.stopPropagation()));
    bountyPopup.addEventListener('click', event => {
      const chip = event.target.closest('[data-bp-amount]');
      if (chip) { state.bountyAmount = Number(chip.dataset.bpAmount); renderBountyPopup(); renderPanel(); return; }
      const action = event.target.closest('[data-bp]')?.dataset.bp;
      if (action === 'close') { closeBountyPopup(); return; }
      const info = bountyPopupTarget ? bountyPopupInfo(bountyPopupTarget) : null;
      if (!info) { closeBountyPopup(); return; }
      if (action === 'go') { info.act(); closeBountyPopup(); }
      else if (action === 'cancel' && info.bounty) { cancelBounty(info.bounty.id); closeBountyPopup(); }
    });
    bountyPopup.addEventListener('change', event => {
      const input = event.target.closest('[data-bp-input]');
      if (input) { state.bountyAmount = Math.max(5, Math.round(Number(input.value) || 25)); renderBountyPopup(); renderPanel(); }
    });
    scene.append(bountyPopup);
    // Clicar fora fecha; Esc também.
    document.addEventListener('pointerdown', event => { if (bountyPopup && !bountyPopup.hidden && !bountyPopup.contains(event.target)) closeBountyPopup(); }, true);
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && bountyPopup && !bountyPopup.hidden) closeBountyPopup(); });
  }
  bountyPopupTarget = target;
  renderBountyPopup();
  if (!bountyPopupTarget) return;
  bountyPopup.hidden = false;
  const rect = scene.getBoundingClientRect();
  const width = bountyPopup.offsetWidth, height = bountyPopup.offsetHeight;
  const left = Math.max(8, Math.min(rect.width - width - 8, (event?.clientX ?? rect.left + rect.width / 2) - rect.left + 14));
  const top = Math.max(8, Math.min(rect.height - height - 8, (event?.clientY ?? rect.top + rect.height / 2) - rect.top - 10));
  bountyPopup.style.left = `${left}px`;
  bountyPopup.style.top = `${top}px`;
}
// Informações do botão direito no mapa: ficha do covil e balão pequeno com o conteúdo de pilhas e ouro.
function openLairInfo(lair) {
  state.selectedBuild = null;
  state.selectedSite = null;
  state.demolishArmed = null;
  selectedLairId = lair.id;
  renderSites();
  renderPanel();
  $('#site-inspector').scrollTop = 0;
}
let mapInfoPop = null;
function closeMapInfo() { if (mapInfoPop) mapInfoPop.hidden = true; }
function showMapInfo(title, rows, event) {
  if (!mapInfoPop) {
    mapInfoPop = document.createElement('div');
    mapInfoPop.className = 'rate-pop map-info-pop';
    mapInfoPop.hidden = true;
    mapInfoPop.setAttribute('role', 'tooltip');
    document.body.append(mapInfoPop);
    document.addEventListener('pointerdown', closeMapInfo, true);
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMapInfo(); });
    document.addEventListener('wheel', closeMapInfo, { passive: true });
  }
  mapInfoPop.innerHTML = `<b>${title}</b>${rows.map(([label, value]) => `<div class="rate-pop-row"><span>${label}</span><em>${value}</em></div>`).join('')}`;
  mapInfoPop.hidden = false;
  const left = Math.max(6, Math.min(window.innerWidth - mapInfoPop.offsetWidth - 6, event.clientX + 14));
  const top = Math.max(6, Math.min(window.innerHeight - mapInfoPop.offsetHeight - 6, event.clientY + 10));
  mapInfoPop.style.left = `${left}px`;
  mapInfoPop.style.top = `${top}px`;
}
// Economia: tudo o que entra e sai, por segundo (comida e madeira) e por dia (ouro).
function economyPanelHTML() {
  const per = value => `${rateNumber(value)}/s`;
  const row = (label, value, note = '') => `<div><dt>${label}${note ? `<small>${note}</small>` : ''}</dt><dd>${value}</dd></div>`;
  const farms = state.buildings.filter(building => building.type === 'farm' && isDone(building));
  const mills = state.buildings.filter(building => building.type === 'mill' && isDone(building));
  const bakeries = state.buildings.filter(building => building.type === 'bakery' && isDone(building));
  const butchers = state.buildings.filter(building => building.type === 'butcher' && isDone(building));
  const fishers = state.workers.filter(worker => worker.alive && worker.profession === 'fisher');
  const camps = state.buildings.filter(building => building.type === 'lumber' && isDone(building));
  const pits = state.buildings.filter(building => isPit(building) && isDone(building));
  const crewOf = building => state.workers.filter(worker => worker.alive && worker.buildSite == null && (worker.workplace ? worker.workplace.site : worker.jobSite) === building.site).length;
  const produced = emptyFood();
  farms.forEach(farm => { produced[farmFoodId(farm)] += farmOutput(farm) * (1 + crewWork(farm)); const secondary = farmType(farm.produce).secondary; if (secondary) produced[secondary] += farmSecondaryRate(farm) * (1 + crewWork(farm)); });
  bakeries.forEach(bakery => { const recipe = bakeryActiveRecipe(bakery); produced[recipe.id] += bakeRate(bakery) * (1 + crewWork(bakery)) * recipeOutput(recipe); });
  butchers.forEach(building => { const recipe = butcherActiveRecipe(building); produced[recipe.id] += butcherRate(building) * (1 + crewWork(building)) * recipeOutput(recipe); });
  produced.fish += fishers.reduce((sum, worker) => sum + FISHING_RATE * (1 + skillOf(worker, 'fishing') / 100), 0);
  const milling = mills.reduce((sum, mill) => sum + millRate(mill) * (1 + crewWork(mill)), 0);
  const woodRates = camps.map(camp => lumberRateOf(camp) * manorBonusMultiplier('administration'));

  const taxes = dailyTaxEstimate();
  const wages = dailyWages();
  const waiting = [...farms, ...mills, ...bakeries, ...butchers].reduce((sum, building) => sum + (building.stock || 0) + (building.secondaryStock || 0), 0);
  const buildingRateText = building => {
    if (building.type === 'mill') return `${per(millRate(building) * (1 + crewWork(building)))} de trigo`;
    if (building.type === 'bakery') { const recipe = bakeryActiveRecipe(building); return `${per(bakeRate(building) * (1 + crewWork(building)) * recipeOutput(recipe))} de ${foodName(recipe.id)}`; }
    if (building.type === 'butcher') { const recipe = butcherActiveRecipe(building); return `${per(butcherRate(building) * (1 + crewWork(building)) * recipeOutput(recipe))} de ${foodName(recipe.id)}`; }
    const type = farmType(building.produce);
    const secondary = type.secondary ? ` + ${per(farmSecondaryRate(building) * (1 + crewWork(building)))} de ${foodName(type.secondary)}` : '';
    return `${per(farmOutput(building) * (1 + crewWork(building)))} de ${foodName(farmFoodId(building))}${secondary}`;
  };
  return `<div class="panel-title"><h3>Economia</h3><span>${format(state.gold)} de ouro no cofre</span></div>
    ${demandsHTML()}
    <div class="econ-block"><div class="food-label">OURO POR DIA</div><dl class="econ-lines">
      ${row('Imposto sobre salários', `+${format(taxes)}`, `${state.taxPercent}% retido no pagamento · fica no cofre fiscal do empregador`)}
      ${row('Vendas do Arsenal', `${format(state.armorySales || 0)}`, 'hoje · no caixa do Arsenal, o imposto no cofre fiscal')}
      ${row('Salários', `−${format(wages)}`, `${WORKER_WAGE} por trabalhador · do caixa de quem emprega, o resto do tesouro`)}
      ${row('<b>Salários líquidos estimados</b>', `<b>${taxes - wages < 0 ? '−' : '+'}${format(Math.abs(taxes - wages))}</b>`)}
    </dl></div>
    ${kingdomTaxHTML()}
    <div class="econ-block"><div class="food-label">MADEIRA POR SEGUNDO</div><dl class="econ-lines">
      ${camps.map((camp, i) => row(`Cabana do Lenhador ${camps.length > 1 ? i + 1 : ''}`, per(woodRates[i]), `${lumberCrew(camp).length} de 3 lenhadores · crédito contínuo no estoque`)).join('')}
      ${row('Casarão · madeira', per(manorGatherRate('wood')), manorJobWorker('wood') ? `${manorJobWorker('wood').name} · base ${fineRate(MANOR_BASE_RATE)}/s + bônus` : `base ${fineRate(MANOR_BASE_RATE)}/s · ninguém escalado`)}
      ${row('<b>Crédito contínuo do Casarão</b>', `<b>${per(manorGatherRate('wood'))}</b>`, `${format(state.timber)} no estoque`)}
    </dl></div>
    <div class="econ-block"><div class="food-label">PEDRA E EXTRAÇÃO POR SEGUNDO</div><dl class="econ-lines">
      ${pits.map(pit => row(buildingName(pit), `${fineRate(pitRate(pit, assignedCrew(pit)))}/s ${pit.type === 'mine' ? 'kg de rocha' : `kg de ${pit.quarryOrder === 'marble' ? 'Mármore' : 'Pedra de Construção'}`}`, `${pit.type === 'mine' ? `${selectedSeam(pit) ? oreName(selectedSeam(pit).mineral) : 'sem veio'} · ` : ''}${lumberCrew(pit).length} de ${workerLimitForPit(pit)} camponeses`)).join('')}
      ${row('Casarão · pedra', `${fineRate(manorGatherRate('stone'))}/s`, manorJobWorker('stone') ? `${manorJobWorker('stone').name} · base ${fineRate(MANOR_BASE_RATE)}/s + bônus` : `base ${fineRate(MANOR_BASE_RATE)}/s · ninguém escalado`)}
      ${row('<b>Pedra de Construção</b>', `<b>${fineRate(hudRates().stone)}/s</b>`, `${formatMass(state.stone || 0)} kg no estoque`)}
      ${row('<b>Mármore</b>', `<b>${fineRate(rates().marble)}/s</b>`, `${formatMass(state.marble || 0)} kg no estoque · usado na mansão`)}
      ${METAL_STOCK.map(id => row(`<b>${METAL_NAMES[id]}</b>`, id.endsWith('Ore') ? 'rocha bruta entregue pelo posto' : id === 'steel' ? 'estoque de corte cementado' : 'produção do Blacksmith', `${formatMetalAmount(id, state.metals[id] || 0)} no estoque`)).join('')}
    </dl></div>
    ${state.buildings.some(building => building.type === 'blacksmith' && isDone(building)) ? `<div class="econ-block"><div class="food-label">BLACKSMITH</div><dl class="econ-lines">${state.buildings.filter(building => building.type === 'blacksmith' && isDone(building)).map(building => row(siteLabel(building), `${blacksmithRecipe(building).name} · ${rateNumber(blacksmithRate(building) * (1 + crewWork(building)))}/s`, `nível ${producerLevel(building) + 1} de 2 · receita selecionada`)).join('')}</dl></div>` : ''}
    <div class="econ-block"><div class="food-label">COMIDA POR SEGUNDO</div><dl class="econ-lines">
      ${FOOD_TYPES.filter(food => food.id !== 'flour').map(food => row(food.name, produced[food.id] ? `${food.baked ? 'até ' : ''}+${per(produced[food.id])}` : '—', `${format(state.food[food.id] || 0)} no depósito${food.raw ? ' · vai pro moinho' : food.baked ? ' · da padaria' : ''} · alimenta ${food.feeds}×`)).join('')}
      ${row('Farinha', milling ? `até +${per(milling)}` : '—', `${format(state.food.flour || 0)} no depósito · ${mills.length ? `${mills.length} ${mills.length === 1 ? 'moinho' : 'moinhos'}` : 'sem moinho'}`)}
      ${row('Pesca nas Wilds', fishers.length ? `+${per(produced.fish)}` : '—', `${fishers.length} pescador${fishers.length === 1 ? '' : 'es'} · pontos fixos no riacho das Wilds`)}
      ${row('Consumo dos camponeses', `−${per(foodDemand())}`, `${eaters()} bocas · ração ${RATIONS[state.ration].label.toLowerCase()}`)}
      ${row('Esperando carregador', format(waiting), 'nas fazendas, moinhos, padarias e açougues')}
      ${row('Depósito', `${Math.floor(storedUnits())} / ${storageCap()}`)}
    </dl></div>
    <div class="econ-block"><div class="food-label">POR CONSTRUÇÃO</div><dl class="econ-lines">
      ${[...farms, ...mills, ...bakeries, ...butchers].map(building => row(siteLabel(building), buildingRateText(building),
        `nível ${producerLevel(building) + 1} · ${crewOf(building)} ${crewOf(building) === 1 ? 'trabalhador' : 'trabalhadores'}${crewWork(building) ? ` · +${Math.round(crewWork(building) * 100)}%` : ''} · ${format(building.stock || 0)} esperando`)).join('') || '<p class="storage-items">Nenhuma fazenda, moinho ou padaria ainda.</p>'}
    </dl></div>
    <details class="econ-block"><summary class="food-label">CUSTOS PARA CONSTRUIR</summary><dl class="econ-lines">
      ${BUILDINGS.map(building => row(building.name, `${building.cost} ouro · ${building.wood} madeira · ${buildingStoneCost(building)} pedra`)).join('')}
    </dl><p class="storage-items">Custos únicos; melhorias têm seus próprios valores.</p></details>`;
}

function foodPanelHTML() {
  const prod = foodProduction();
  const milling = millCapacity();
  const parts = { ration: 0, food: 0, tax: 0, hunger: 0, empathy: 0, ...(state.moodParts || {}) };
  const signed = n => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n)}`;
  const n = eaters();
  return `<div class="panel-title"><h3>Alimentos e consumo</h3><span>${n} ${n === 1 ? 'boca' : 'bocas'} · ${foodDemand().toFixed(1).replace('.', ',')} por segundo</span></div>
    <div class="food-block"><div class="food-label">RAÇÃO</div>
      <div class="segmented ration">${RATIONS.map((ration, i) => `<button type="button" data-ration="${i}" class="${state.ration === i ? 'active' : ''}"><b>${ration.label}</b><small>${hn(eaters() * WORKER_UPKEEP * ration.mult)}/s</small><em class="${ration.mood > 0 ? 'mood-up' : ration.mood < 0 ? 'mood-down' : ''}">${ration.mood > 0 ? '+' : ration.mood < 0 ? '−' : ''}${Math.abs(ration.mood)} felicidade</em></button>`).join('')}</div>
      <p class="storage-items">Cada camponês come ${hn(WORKER_UPKEEP)} de provisão por segundo na ração normal. Meia come metade; dobrada, o dobro; tripla, o triplo.</p>
      <p class="storage-items">A provisão se mede em pão. ${[1, 2, 3, 4, 5].map(n => `${FOOD_TYPES.filter(food => !food.raw && food.feeds === n).map(food => food.name.toLowerCase()).join(', ')} alimentam ${n}×`).join('; ')}: quanto mais alimenta, menos sai do estoque.</p>
      <p class="ration-effect">Efeito na felicidade do povo: a ração <b>${RATIONS[state.ration].label.toLowerCase()}</b> ${RATIONS[state.ration].mood > 0 ? 'deixa o povo mais feliz' : RATIONS[state.ration].mood < 0 ? 'deixa o povo mais triste' : 'não muda a felicidade'} (${RATIONS[state.ration].mood > 0 ? '+' : RATIONS[state.ration].mood < 0 ? '−' : ''}${Math.abs(RATIONS[state.ration].mood)}). Quanto mais comida, mais feliz o povo, e mais rápido o estoque acaba. Se a comida servida não der para todos, a fome tira até 40.</p></div>
    <div class="food-block"><button type="button" class="hut-upgrade" data-hero-rations aria-pressed="${!!state.heroEmergencyRations}">Rações emergenciais para heróis · ${state.heroEmergencyRations ? 'Autorizadas' : 'Desativadas'}</button><p class="storage-items">São retiradas do estoque municipal e recolhidas no Casarão por heróis sem acesso a uma refeição comprada.</p></div>
    <div class="food-label">CARDÁPIO</div>
    <div class="food-list">${[...FOOD_TYPES].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')).map(food => { const on = !!state.diet[food.id]; const stock = state.food[food.id] || 0; return `<div class="food-row${on ? ' on' : ''}${stock <= 0 ? ' empty' : ''}">
        <img src="public/art/${foodIcon(food)}" alt=""><span class="food-name"><b>${food.name}</b><small>${food.raw ? '' : `Alimenta ${food.feeds}×. `}${food.note}</small></span>
        <span class="food-stock"><b>${format(stock)}</b><small>${food.id === 'flour' ? (milling ? `até +${rateNumber(milling)}/s` : 'sem moinho') : prod[food.id] ? `+${rateNumber(prod[food.id])}/s${food.raw && milling ? ` · moinho −${rateNumber(milling)}/s` : ''}` : 'sem produção'}</small></span>
        ${food.raw ? '<button type="button" disabled>PRO MOINHO</button>' : `<button type="button" data-diet="${food.id}" class="${on ? 'on' : ''}">${on ? 'SERVINDO' : 'GUARDADO'}</button>`}</div>`; }).join('')}</div>
    <div class="mood-box"><div class="mood-head"><span>FELICIDADE</span><b>${Math.round(state.happiness)}</b><em>${happinessLabel(state.happiness)}</em><small>média da semana ${Math.round(moodWeekAverage())} · muda no dia ${nextMoodDay()}</small></div>
      <div class="mood-bar"><i style="width:${Math.round(state.happiness)}%"></i></div>
      <dl class="mood-parts"><div><dt>Ração</dt><dd>${signed(parts.ration)}</dd></div><div><dt>Comida</dt><dd>${signed(parts.food)}</dd></div><div><dt>Imposto</dt><dd>${signed(parts.tax)}</dd></div><div><dt>Fome</dt><dd>${signed(parts.hunger)}</dd></div><div><dt>Empatia</dt><dd>${signed(parts.empathy || 0)}</dd></div></dl></div>
    <div class="mood-rules"><div class="food-label">O QUE MUDA A FELICIDADE</div>
      <p>A felicidade muda uma vez por semana, à meia-noite do 7º dia: anda até ${MOOD_WEEKLY_STEP} pontos na direção da média da semana, que é 50 somado a estes efeitos:</p>
      <dl>
        <div><dt>Ração</dt><dd>Nenhuma −20 · Meia −8 · Normal 0 · Dobrada +5 · Tripla +10</dd></div>
        <div><dt>Comida</dt><dd>Cada alimento servido soma: ${FOOD_TYPES.filter(food => !food.raw).map(food => `${food.name.toLowerCase()} +${food.mood}`).join(' · ')}</dd></div>
        <div><dt>Imposto</dt><dd>0% +10 · 5% +5 · 10% 0 · 15% −5 · 20% −10</dd></div>
        <div><dt>Fome</dt><dd>Quando a comida servida não dá pra todos: até −20</dd></div>
        <div><dt>Empatia</dt><dd>Cada ponto de Empatia dos camponeses (passivos de Criador) soma +0,5</dd></div>
      </dl>
      <p>Só conta o que está marcado como SERVINDO e tem estoque. Trigo cru não vai pra mesa: o moinho transforma em farinha.</p></div>`;
}



// ==========================================================================
// Ladrões e combate automático. Ladrões chegam pela estrada velha a cada 6 horas de jogo,
// vão roubar uma construção e fogem. Heróis que os veem lutam sozinhos (idle combat).
// Dano proporcional (ver strike); experiência segue o Ember: 13 + 3 × (nível do alvo − nível de quem bate).
// ==========================================================================
// Caveiras: toda noite, às 22h, o cemitério dos Wilds (ponta sul da estrada velha) solta uma.
// Ela sobe a estrada devagar até a cidade; chegando, ataca as construções até alguém derrubar.
// Mais dura que um Salteador: um herói sozinho do mesmo nível luta parelho; dois resolvem.
const SKELETON_TABLE = statTable(3, [44, 12, 0, 6, 2]);
// Onde a estrada dos Wilds encosta na borda de cima do mapa (um ponto por conjunto de mapas).
const WILDS_ROAD_EXIT = { 1: { x: 57.5, y: 2 }, 2: { x: 64, y: 2 } };
const SKELETON_PATH = [18, 17, 16, 15, 14, 13, 12, 5, 4, 2, 1];
const SKELETON_SPEED = 3.6; // monstros andam no passo dos outros personagens (ladrões: 3,6)
const MONSTER_ROUTE_LANES = [0, -1, 1, -2, 2, -3, 3];
function assignMonsterRouteLane(monster) {
  const nearby = (state.bandits || []).filter(other => other !== monster && other.alive && other.className === 'Monster'
    && (other.mapId || 'city') === (monster.mapId || 'city') && (other.mapSet || 1) === (monster.mapSet || 1));
  const counts = new Map(MONSTER_ROUTE_LANES.map(lane => [lane, 0]));
  nearby.forEach(other => { if (counts.has(other.routeLane)) counts.set(other.routeLane, counts.get(other.routeLane) + 1); });
  monster.routeLane = MONSTER_ROUTE_LANES.find(lane => counts.get(lane) === 0)
    ?? MONSTER_ROUTE_LANES.reduce((best, lane) => counts.get(lane) < counts.get(best) ? lane : best, MONSTER_ROUTE_LANES[0]);
  monster.routeMap = `${monster.mapId || 'city'}:${monster.mapSet || 1}`;
  return monster.routeLane;
}
function ensureMonsterRouteLane(monster) {
  const mapKey = `${monster.mapId || 'city'}:${monster.mapSet || 1}`;
  if (!Number.isFinite(monster.routeLane) || monster.routeMap !== mapKey) assignMonsterRouteLane(monster);
  return monster.routeLane;
}
function monsterRoutePoint(path, index, lane) {
  const node = PATH_NODES[path[index]];
  const previous = PATH_NODES[path[Math.max(0, index - 1)]];
  const next = PATH_NODES[path[Math.min(path.length - 1, index + 1)]];
  let dx = next.x - previous.x, dy = next.y - previous.y;
  const length = Math.hypot(dx, dy) || 1;
  dx /= length; dy /= length;
  const offset = lane * 1.15;
  return { x: node.x - dy * offset, y: node.y + dx * offset };
}
function monsterWildsExit(monster) {
  if (!monster.routeExit) {
    const exit = WILDS_ROAD_EXIT[monster.mapSet === 2 ? 2 : 1];
    const dx = exit.x - monster.x, dy = exit.y - monster.y, length = Math.hypot(dx, dy) || 1;
    const offset = ensureMonsterRouteLane(monster) * 0.8;
    // moveToward trava y em [2, 198] e x em [2, 98]; a saída precisa estar nessa faixa ou o monstro nunca "chega".
    monster.routeExit = { x: Math.max(2, Math.min(98, exit.x - dy / length * offset)), y: Math.max(2, Math.min(198, exit.y + dx / length * offset)) };
  }
  return monster.routeExit;
}
const SKELETON_NAMES = ['do Coveiro Esquecido', 'Sem Lápide', 'da Cova Rasa', 'do Velório Barato', 'Que Ninguém Chorou', 'do Jazigo Vendido', 'da Vala Comum'];
const isHostile = actor => actor.className === 'Bandit' || actor.className === 'Monster';
function spawnSkeleton(lair) {
  if (!lair?.active || lair.kind !== 'cemetery' || lair.level !== 1) return;
  const day = Math.floor(state.minutes / 1440) + 1;
  const start = PATH_NODES[SKELETON_PATH[0]];
  const monster = {
    id: `skeleton-${Date.now()}`, className: 'Monster', kind: 'skeleton', spriteId: 'skeleton-v02', mapId: lair.mapId || 'city', mapSet: lair.mapSet || 1, lairId: lair.id, name: `Caveira ${pick(SKELETON_NAMES)}`,
    level: Math.min(HEIR_MAX_LEVEL, day), alive: true, x: start.x, y: Math.min(198, start.y + 2), leg: 0, mode: 'walk', bornAt: state.minutes,
  };
  assignMonsterRouteLane(monster);
  const laneStart = monsterRoutePoint(SKELETON_PATH, 0, monster.routeLane);
  monster.x = laneStart.x; monster.y = Math.min(198, laneStart.y + 2);
  state.bandits.push(monster);
  say(`${lair.name} soltou uma caveira. Ela vem subindo a estrada velha, devagar. Dá tempo de pagar alguém pra ir atrás.`, 'Uma caveira vem pela estrada velha.');
  if (state.tab === 'heroes') renderPanel();
}
// Quanto falta (em minutos de jogo, na velocidade 1) para a caveira chegar à cidade.

function spawnWolf(lair) {
  if (!lair?.active || lair.kind !== 'wolf-den') return;
  const n = (state.bandits || []).filter(actor => actor.kind === 'wolf' && actor.lairId === lair.id).length + 1;
  const monster = { id: `wolf-${lair.id}-${state.minutes}`, className: 'Monster', kind: 'wolf', spriteId: 'mordavian-wolf-v01', mapId: lair.mapId || 'wilds', mapSet: lair.mapSet || 1, lairId: lair.id, name: `Lobo mordaviano ${n}`, level: lair.level || 1, alive: true, x: lair.x, y: lair.y, mode: 'approach-road', bornAt: state.minutes };
  assignMonsterRouteLane(monster); monsterWildsExit(monster);
  state.bandits.push(monster);
  say(`Um novo lobo mordaviano saiu de ${lair.name} e desce em direcao a Estrada Velha.`);
}
const NEKOMATA_WILDS_POINTS = [{ x: 16, y: 31 }, { x: 31, y: 55 }, { x: 48, y: 83 }, { x: 72, y: 42 }, { x: 79, y: 116 }, { x: 23, y: 143 }, { x: 54, y: 158 }, { x: 91, y: 88 }];

function spawnRandomNekomata() {
  const spot = pick(NEKOMATA_WILDS_POINTS);
  const monster = { id: `nekomata-wild-${state.playSeconds}`, className: 'Monster', kind: 'nekomata', spriteId: 'nekomata', name: 'Nekomata errante', level: 1, alive: true, mapId: 'wilds', mapSet: state.mapSet || 1, x: spot.x, y: spot.y, mode: 'approach-road', bornAt: state.minutes, wildNekomata: true };
  assignMonsterRouteLane(monster); monsterWildsExit(monster);
  state.bandits.push(monster);
  say('Uma Nekomata errante apareceu nos Wilds.');
}
// Ninho goblin (covil goblin de nível 2): solta goblins 2× mais fortes (vida, ataque, magia e defesa),
// com o mesmo boneco dos outros. Quando é o último covil de criaturas ativo no mapa, solta no dobro da frequência.
const isGoblinNest = lair => lair?.kind === 'goblin-den' && (lair.level || 1) >= 2;
const GOBLIN_NEST_ART = 'mordavia-goblin-den-l2-v01.png';
function lastDenOnMap(lair) {
  return !(state.lairs || []).some(other => other !== lair && other.active && !other.destroyed && CREATURE_DENS.includes(other.kind)
    && (other.mapId || 'wilds') === (lair.mapId || 'wilds') && (other.mapSet || 1) === (lair.mapSet || 1));
}
const lairSpawnInterval = lair => (isGoblinNest(lair) && lastDenOnMap(lair) ? LAIR_SPAWN_EVERY / 2 : LAIR_SPAWN_EVERY);

function spawnLairCreature(lair) {
  if (!lair?.active) return;
  const creatureByDen = {
    'nekomata-den': { kind: 'nekomata', spriteId: 'nekomata', name: 'Nekomata' },
    'goblin-den': { kind: 'goblin', spriteId: 'mordavian-goblin-v01', name: 'Goblin' },
    'troll-den': { kind: 'troll', spriteId: 'mordavian-troll-v01', name: 'Troll' },
    'corrosive-slime-den': { kind: 'corrosive-slime', spriteId: 'mordavian-corrosive-slime-v01', name: 'Slime corrosivo' },
    'giant-spider-den': { kind: 'giant-spider', spriteId: 'mordavian-giant-spider-v01', name: 'Aranha gigante' },
  };
  const creature = creatureByDen[lair.kind];
  if (!creature) return;
  const { kind, spriteId, name } = creature;
  const n = (state.bandits || []).filter(actor => actor.kind === kind && actor.lairId === lair.id).length + 1;
  if (kind === 'corrosive-slime' && (state.bandits || []).filter(actor => actor.alive && actor.lairId === lair.id).length >= CORROSIVE_SLIME.spawnCap) return;
  if (kind === 'giant-spider' && (state.bandits || []).some(actor => actor.alive && actor.lairId === lair.id)) return;
  const monster = { id: `${kind}-${lair.id}-${state.minutes}`, className: 'Monster', kind, spriteId, mapId: lair.mapId || 'wilds', mapSet: lair.mapSet || 1, lairId: lair.id, name: `${name} ${n}`, level: lair.level || 1, alive: true, x: lair.x, y: lair.y, mode: 'approach-road', bornAt: state.minutes };
  if (isGoblinNest(lair)) {
    const base = attributesAt(tableFor(monster), monster.level);
    monster.fixedStats = { ...base, hp: base.hp * 2, atk: base.atk * 2, mag: base.mag * 2, def: base.def * 2 };
    monster.name = `Goblin do Ninho ${n}`;
  } else if (kind === 'troll') {
    const base = attributesAt(tableFor(monster), monster.level);
    monster.fixedStats = {
      hp: Math.round(base.hp * 1.25),
      atk: Math.round(base.atk * 1.25),
      mag: Math.round(base.mag * 1.25),
      def: Math.round(base.def * 1.25),
      dex: Math.round(base.dex * 1.25),
      mov: Math.round(base.mov * 1.25),
    };
  }
  assignMonsterRouteLane(monster); monsterWildsExit(monster);
  state.bandits.push(monster);
  say(`${name} saiu de ${lair.name} e avança pela Estrada Velha.`);
}

function spawnZombie() {
  const lair = (state.lairs || []).find(item => item.active && item.kind === 'cemetery' && item.level === 2);
  if (!lair?.active || lair.kind !== 'cemetery' || lair.level !== 2) return;
  const monster = { id: `zombie-${Date.now()}`, className: 'Monster', kind: 'zombie', spriteId: 'zombie-v01', mapId: lair.mapId || 'wilds', mapSet: lair.mapSet || 1, lairId: lair.id, name: 'Zumbi da cova funda', level: Math.min(HEIR_MAX_LEVEL, Math.floor(state.minutes / 1440) + 1), alive: true, x: lair.x, y: lair.y, mode: 'approach-road', leg: 0, bornAt: state.minutes };
  assignMonsterRouteLane(monster); monsterWildsExit(monster);
  state.bandits.push(monster);
  say('Uma cova funda se abriu. Um zumbi saiu do cemiterio level 2.');
}
function skeletonEta(monster) {
  if (monster.mode !== 'walk') return 0;
  let dist = 0, from = monster;
  for (let i = monster.leg || 0; i < SKELETON_PATH.length; i++) { const node = PATH_NODES[SKELETON_PATH[i]]; dist += Math.hypot(node.x - from.x, node.y - from.y); from = node; }
  return dist / SKELETON_SPEED;
}
const isSpiderWebbed = actor => actor.spiderWebUntil > state.minutes;

function spiderWebStep(spider, foe, delta, reducedMotion) {
  if (!spider.webCast) {
    if (spider.webUsed || !state.heroes.includes(foe) || spider.cooldown > 0 || (foe.mapSet || 1) !== (spider.mapSet || 1) ||
        distanceTo(spider, foe) > GIANT_SPIDER.webRange || siegeBarrierBetween(spider, foe)) return false;
    faceToward(spider, foe);
    spider.webUsed = true;
    spider.webCast = { targetId: foe.id, elapsed: 0 };
  }
  const cast = spider.webCast;
  cast.elapsed += delta;
  spider.action = 'web';
  spider.frame = reducedMotion ? 0 : Math.min(3, Math.floor(cast.elapsed / GIANT_SPIDER.webWindup * 4));
  if (cast.elapsed < GIANT_SPIDER.webWindup) return true;
  const target = findActor(cast.targetId);
  spider.webCast = null;
  if (target?.alive && (target.mapId || 'city') === (spider.mapId || 'city') &&
      (target.mapSet || 1) === (spider.mapSet || 1) && distanceTo(spider, target) <= GIANT_SPIDER.webRange && !siegeBarrierBetween(spider, target)) {
    target.spiderWebUntil = Math.max(target.spiderWebUntil || 0, state.minutes + GIANT_SPIDER.webDuration);
    say(`${spider.name} prendeu ${target.name} numa teia.`);
  }
  return true;
}

function monsterStep(monster, delta, reducedMotion) {
  ensureMonsterRouteLane(monster);
  monster.cooldown = (monster.cooldown || 0) - delta;
  monster.calm = Math.max(0, (monster.calm || 0) - delta);
  const heroes = [...state.heroes, ...(window.Monarch?.allyTargets() || [])].filter(hero => hero.alive && sameMapInstance(monster, hero) && distanceTo(monster, hero) < 6);
  const taunted = window.Monarch?.tauntTarget(monster);
  const foe = (taunted && sameMapInstance(monster, taunted) ? taunted : null) || heroes.sort((x, y) => distanceTo(monster, x) - distanceTo(monster, y))[0]
    || state.workers.find(worker => worker.alive && sameMapInstance(monster, worker) && !workerIsWorkingIndoors(worker) && distanceTo(monster, worker) < 2.5) || null;
  if (monster.kind === 'giant-spider' && spiderWebStep(monster, foe, delta, reducedMotion)) return;
  if (monster.kind === 'nekomata' && monster.attackAnim > 0) { animateAttack(monster, delta, reducedMotion); return; }
  if (foe) {
    if (distanceTo(monster, foe) > MELEE_RANGE) { animateWalk(monster, moveToward(monster, foe, SKELETON_SPEED * delta) > 0, delta, reducedMotion); return; }
    faceToward(monster, foe);
    if (monster.cooldown <= 0) {
      if (monster.kind === 'nekomata') {
        const clips = ['atk', 'cast', 'special'];
        monster.nekoAttackClip = clips[(monster.nekoAttackIndex || 0) % clips.length];
        monster.nekoAttackIndex = (monster.nekoAttackIndex || 0) + 1;
        monster.attackAnim = NEKOMATA_FRAME_MS[monster.nekoAttackClip] * 36 / 1000;
        monster.cooldown = monster.attackAnim;
      } else { monster.cooldown = ATTACK_COOLDOWN; monster.attackAnim = 0.5; }
      monster.actionClock = 0; strike(monster, foe);
    }
    animateAttack(monster, delta, reducedMotion);
    return;
  }
  if (monster.mode === 'approach-road') {
    // Nos Wilds a estrada sobe para a cidade: a saída é a ponta de cima, não a de baixo.
    const entry = { x: PATH_NODES[18].x, y: PATH_NODES[18].y };
    const inWilds = (monster.mapId || 'city') === 'wilds';
    const exit = inWilds ? monsterWildsExit(monster) : entry;
    animateWalk(monster, moveToward(monster, exit, SKELETON_SPEED * delta) > 0, delta, reducedMotion);
    if (distanceTo(monster, exit) < 2.5 || (inWilds && monster.y <= 2.8)) {
      monster.mapId = 'city'; monster.mode = 'walk'; monster.leg = 0; monster.routeExit = null;
      assignMonsterRouteLane(monster);
      const start = monsterRoutePoint(SKELETON_PATH, 0, monster.routeLane);
      monster.x = start.x; monster.y = start.y;
    }
    return;
  }
  if (monster.mode === 'walk') {
    const node = monsterRoutePoint(SKELETON_PATH, monster.leg || 0, monster.routeLane);
    animateWalk(monster, moveToward(monster, node, SKELETON_SPEED * delta) > 0, delta, reducedMotion);
    if (distanceTo(monster, node) < 1.5) {
      monster.leg = (monster.leg || 0) + 1;
      if (monster.leg >= SKELETON_PATH.length) {
        if (monster.wildNekomata) {
          monster.mode = 'return-to-wilds';
          monster.leg = SKELETON_PATH.length - 2;
          return;
        }
        monster.mode = 'siege';
        say(`${monster.name} chegou à cidade e começou a bater nas paredes. Com os ossos.`);
      }
    }
    return;
  }
  if (monster.wildNekomata) {
    if (monster.mode === 'explore-wilds') {
      const target = monster.roamTarget ||= pick(NEKOMATA_WILDS_POINTS);
      animateWalk(monster, moveToward(monster, target, SKELETON_SPEED * delta) > 0, delta, reducedMotion);
      if (distanceTo(monster, target) < 0.5) {
        monster.roamTarget = null;
        monster.mode = 'approach-road';
      }
      return;
    }
    const node = monsterRoutePoint(SKELETON_PATH, monster.leg = Math.max(0, Math.min(monster.leg || 0, SKELETON_PATH.length - 1)), monster.routeLane);
    animateWalk(monster, moveToward(monster, node, SKELETON_SPEED * delta) > 0, delta, reducedMotion);
    if ((distanceTo(monster, node) < 2.5 || monster.y >= PATH_NODES[18].y - 1) && --monster.leg < 0) {
      const exit = WILDS_ROAD_EXIT[monster.mapSet === 2 ? 2 : 1];
      Object.assign(monster, { mapId: 'wilds', x: exit.x, y: exit.y + 1, mode: 'explore-wilds', routeExit: null, targetSite: null });
    }
    return;
  }
  // Na cidade: escolhe a construção mais perto e bate até virar ruína.
  let target = monster.targetSite != null ? repairSites().find(building => building.site === monster.targetSite && !building.ruined && !building.underConstruction) : null;
  if (!target) {
    const options = repairSites().filter(building => !building.ruined && !building.underConstruction && workerOnBuildingMap(monster, building));
    target = options.sort((a, b) => distanceTo(monster, a) - distanceTo(monster, b))[0] || null;
    monster.targetSite = target ? target.site : null;
  }
  const spot = target ? { x: target.x, y: Math.min(198, target.y + 1.2) } : { x: 42, y: 40 };
  if (distanceTo(monster, spot) > 1.5) { animateWalk(monster, moveToward(monster, spot, SKELETON_SPEED * delta) > 0, delta, reducedMotion); return; }
  if (!target) { animateWalk(monster, false, delta, reducedMotion); return; }
  faceToward(monster, target);
  if (monster.cooldown <= 0) {
    if (monster.kind === 'nekomata') {
      const clips = ['atk', 'cast', 'special'];
      monster.nekoAttackClip = clips[(monster.nekoAttackIndex || 0) % clips.length];
      monster.nekoAttackIndex = (monster.nekoAttackIndex || 0) + 1;
      monster.attackAnim = NEKOMATA_FRAME_MS[monster.nekoAttackClip] * 36 / 1000;
      monster.cooldown = monster.attackAnim;
    } else { monster.cooldown = ATTACK_COOLDOWN * 1.5; monster.attackAnim = 0.5; }
    monster.actionClock = 0;
    damageBuilding(target, Math.round(statsOf(monster).atk * 1.5));
    if (target.ruined) monster.targetSite = null;
  }
  animateAttack(monster, delta, reducedMotion);
}

const RAID_EVERY = 360;                 // minutos de jogo entre bandos
const AGGRO_RANGE = 22;                 // heróis enxergam ladrões até esta distância
const MELEE_RANGE = 2.5;
const SHOT_RANGE = 10;
const ATTACK_COOLDOWN = 1.2;            // segundos de jogo entre golpes
const RANGED_CLASSES = ['Archer', 'Ranger', 'Assassin', 'Black Mage', 'Elementalist', 'Warlock', 'Conjurer', 'Sorcerer', 'Necromancer'];
const MAGIC_CLASSES = ['Black Mage', 'Elementalist', 'Warlock', 'Conjurer', 'Sorcerer', 'Necromancer'];
const HEALER_CLASSES = ['Healer', 'Bishop', 'Cleric'];
const DEATH_MSG = [
  n => `${n} morreu. Deixou dívidas na taverna.`, n => `${n} morreu fazendo o que amava: fugindo devagar demais.`,
  n => `${n} morreu. A família vai receber uma carta. Ou não.`, n => `${n} virou adubo. Os campos agradecem.`, n => `${n} morreu. Era o favorito de ninguém.`,
];
const isBandit = actor => actor.className === 'Bandit';
const isWildlife = actor => actor.className === 'Wildlife';
const classOf = actor => actor.guildForm || actor.prestige || actor.className;
// Só Archer e Ranger caçam (Assassin não): nenhum outro herói abate javali ou alce.
const heroCanHunt = hero => ['Archer', 'Ranger'].includes(classOf(hero));
// Carne de caça esperando no chão: enquanto houver pilhas sem ninguém recolher, ninguém procura mais bicho para abater.
const pendingGroundMeat = () => (state.wildMeatPiles || []).filter(pile => pile.qty > 0).length;
// Atributos de luta: os da classe no nível, mais o equipamento.
// Invocações do Monarca trazem os próprios atributos (fixedStats); auras e debuffs dele entram por último.
// No camponês, os atributos das profissões também entram.
const statBonus = (actor, key) => (actor.gear ? gearBonus(actor, key) : 0) + (tradeCombat(actor)[key] || 0);
const statsOf = actor => {
  const raw = actor.fixedStats ? { ...actor.fixedStats } : attributesAt(tableFor(actor), actor.level || 1);
  const base = !actor.gear && !actor.trades ? raw
    : { ...raw, hp: raw.hp + statBonus(actor, 'hp'), atk: raw.atk + statBonus(actor, 'atk'), mag: raw.mag + statBonus(actor, 'mag'), def: raw.def + statBonus(actor, 'def'), dex: raw.dex + statBonus(actor, 'dex') };
  return window.Monarch ? Monarch.statMods(actor, base) : base;
};
const maxHpOf = actor => statsOf(actor).hp;
const hpOf = actor => (actor.hp == null ? maxHpOf(actor) : actor.hp);
const distanceTo = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const raidEntry = () => PATH_NODES[18] || PATH_NODES[9];

function moveToward(actor, target, step) {
  if (isSpiderWebbed(actor)) return 0;
  target = siegePassage(actor, target, step);
  target = { x: Math.max(2, Math.min(98, target.x)), y: Math.max(2, Math.min(198, target.y)) };
  let dx = target.x - actor.x, dy = target.y - actor.y;
  let distance = Math.hypot(dx, dy);
  if (distance < 0.001) return 0;
  if (actor.kind === 'troll') actor.walkDirection = Math.abs(dy) > Math.abs(dx) ? (dy < 0 ? 'up' : 'down') : 'side';
  // Lentidão, raízes, atordoamento e pressa vêm das magias do Monarca.
  const move = Math.min(distance, step * (window.Monarch?.moveMul(actor) ?? 1));
  if (move <= 0) return 0;
  let waypoint = target;
  let nextX = actor.x + dx / distance * move, nextY = actor.y + dy / distance * move;
  // Contorno da água em andamento: segue o caminho até o fim. Sem isso, o primeiro passo reto que sai livre
  // apagava o contorno, o passo seguinte batia na água de novo e a unidade ficava indo e voltando na margem.
  const detourKey = `${actor.mapId || 'city'}:${actor.mapSet || 1}:${Math.round(target.x / NAV_CELL_SIZE)}:${Math.round(target.y / NAV_CELL_SIZE)}`;
  if (actor.navMoveKey === detourKey) while (actor.navMoveRoute?.length && Math.hypot(actor.navMoveRoute[0].x - actor.x, actor.navMoveRoute[0].y - actor.y) < 0.45) actor.navMoveRoute.shift();
  const followingDetour = actor.navMoveKey === detourKey && actor.navMoveRoute?.length > 0;
  if (followingDetour || movementBlockedByTerrain(actor, actor.x, actor.y, nextX, nextY)) {
    const key = detourKey;
    if (actor.navMoveKey !== key) {
      actor.navMoveKey = key;
      actor.navMoveRoute = terrainPath(actor, target);
    }
    while (actor.navMoveRoute?.length && Math.hypot(actor.navMoveRoute[0].x - actor.x, actor.navMoveRoute[0].y - actor.y) < 0.45) actor.navMoveRoute.shift();
    waypoint = actor.navMoveRoute?.[0];
    if (!waypoint) return 0;
    dx = waypoint.x - actor.x; dy = waypoint.y - actor.y;
    distance = Math.hypot(dx, dy);
    const detourStep = Math.min(distance, move);
    nextX = actor.x + dx / distance * detourStep;
    nextY = actor.y + dy / distance * detourStep;
    if (movementBlockedByTerrain(actor, actor.x, actor.y, nextX, nextY)) return 0;
  } else {
    actor.navMoveKey = null;
    actor.navMoveRoute = null;
  }
  const moved = Math.hypot(nextX - actor.x, nextY - actor.y);
  actor.x = nextX;
  actor.y = nextY;
  actor.facing = actor.kind === 'elk'
    ? (dy < -0.01 && Math.abs(dy) > Math.abs(dx) ? 'back' : 'side')
    : dy < -0.5 ? 'back' : dy > 0.5 ? 'front' : (actor.facing || 'front');
  if (Math.abs(dx) > 0.2) actor.side = dx < 0 ? 'left' : 'right';
  if (waypoint !== target && distance <= move + 0.001) actor.navMoveRoute.shift();
  return moved;
}

function faceToward(actor, target) {
  const dx = target.x - actor.x, dy = target.y - actor.y;
  actor.facing = dy < -0.5 ? 'back' : 'front';
  if (Math.abs(dx) > 0.2) actor.side = dx < 0 ? 'left' : 'right';
}

function animateWalk(actor, moved, delta, reducedMotion) {
  if (actor.kind === 'nekomata') actor.nekoMoving = moved;
  actor.action = 'walk';
  actor.walkClock = (actor.walkClock || 0) + (moved ? delta : 0);
  actor.frame = moved && !reducedMotion ? Math.floor(actor.walkClock * (actor.className === 'Peasant' ? 4.5 : 7)) % 4 : 0;
}

// A espera dos animais usa a folha idle própria (quatro poses), nunca um efeito visual sintético.
function animateIdle(actor, delta, reducedMotion) {
  if (guildHeroArt(actor) && actor.action !== 'idle') actor.idleClock = 0;
  actor.action = 'idle';
  actor.idleClock = (actor.idleClock || 0) + delta;
  const idleRate = guildHeroArt(actor) ? 3.2 : 2.4;
  // As três formas do MoonWarden mantêm a pose de guarda em repouso.
  actor.frame = reducedMotion || actor.className === 'MoonWarden' || actor.kind === 'elk' ? 0 : Math.floor(actor.idleClock * idleRate) % 4;
}

function animateAttack(actor, delta, reducedMotion) {
  if (actor.kind === 'nekomata') actor.nekoMoving = false;
  // O ataque do troll só existe de lado: em combate ele fica de lado entre um golpe e outro,
  // senão alterna com a folha de frente/costas a cada golpe.
  if (actor.kind === 'troll') actor.walkDirection = 'side';
  if ((actor.attackAnim || 0) > 0) {
    actor.attackAnim -= delta;
    actor.action = actor.className === 'Peasant' ? 'fight' : 'action';
    actor.actionClock = (actor.actionClock || 0) + delta;
    actor.frame = reducedMotion && actor.className !== 'Peasant' ? 0 : Math.floor(actor.actionClock * 8) % 4;
  } else {
    if (guildHeroArt(actor)) animateIdle(actor, delta, reducedMotion);
    else { actor.action = 'walk'; actor.frame = 0; }
  }
}

function checkPrestige(hero, before) {
  if (!guildHeroArt(hero) && before < 15 && hero.level >= 15) {
    say(`${hero.name} chegou ao nível 15 e acha que merece mais.`, `${hero.name} procura uma guilda de prestígio. As guildas fingem que não estão.`);
    assignPrestige(hero);
    if (state.tab === 'heroes') renderPanel();
  }
}

function lootText(loot) {
  if (!loot) return 'nada';
  if (loot.gold) return `${format(loot.gold)} de ouro`;
  if (loot.food) return `${loot.food.qty} de ${commodityName(loot.food.id)}`;
  return 'nada';
}

function dropWorkshopLoot(actor, materials) {
  state.remainsPiles.push({ id: `materials-${actor.id}`, materials, mapId: actor.mapId || 'city', mapSet: actor.mapSet || 1, x: actor.x, y: actor.y });
  renderLairs();
}
function killActor(victim, killer) {
  if (!victim.alive) return;
  if (victim.summon) { window.Monarch?.summonDied(victim); return; }
  victim.alive = false;
  victim.hp = 0;
  distributeMonsterGold(victim, killer);
  awardManorTrophy(victim, killer);
  if (victim.className === 'Peasant' && victim.handcart) {
    changeWorkshopStock('handcart', 1);
    victim.handcart = false;
  }
  if (victim.kind === 'nekomata') {
    nekomataDeaths.push({ ...victim, id: `${victim.id}-death`, nekoDeathClock: 0 });
    if (victim.wildNekomata) {
      state.remainsPiles = state.remainsPiles || [];
      state.remainsPiles.push({ id: `remains-${victim.id}`, grade: 'nekomataWild', mapId: victim.mapId || 'city', mapSet: victim.mapSet || 1, x: victim.x, y: victim.y });
      renderLairs();
    }
  }
  if (isWildlife(victim)) {
    const range = HUNT_MEAT_DROP[victim.kind] || [1, 2];
    const baseQty = range[0] + Math.floor(Math.random() * (range[1] - range[0] + 1));
    const huntingSkill = Math.max(0, Math.min(100, Number(killer?.skills?.hunting) || 0));
    const qty = Math.max(1, Math.floor(baseQty * (1 + HUNT_MEAT_SKILL_BONUS * huntingSkill / 100)));
    state.wildMeatPiles = state.wildMeatPiles || [];
    const pile = { id: `wild-meat-${victim.kind}-${state.minutes}-${Math.floor(Math.random() * 9999)}`, food: WILDLIFE_MEAT[victim.kind], qty, materials: victim.kind === 'elk' ? { rawHide: 1, sinew: 2 } : { rawHide: 1 }, mapId: isSingleMap() ? 'city' : (victim.mapId || 'wilds'), mapSet: victim.mapSet || huntMapSet(), x: victim.x, y: victim.y };
    state.wildMeatPiles.push(pile);
    if (killer?.className === 'Peasant') gainSkill(killer, 'hunting', 1.2);
    say(`${killer?.name || 'Um caçador'} abateu ${victim.name}. ${format(qty)} de ${foodName(WILDLIFE_MEAT[victim.kind])} ficou no chão; o caçador vai colher antes de levar ao depósito.`);
    renderLairs();
  }
  // O cemitério do topo lembra onde, quando e por quem cada herói e camponês caiu.
  if (!isBandit(victim) && victim.className !== 'Monster' && !isWildlife(victim)) {
    victim.deathAt = state.minutes;
    victim.deathMap = victim.mapId || 'city';
    victim.deathMapSet = victim.mapSet || 1;
    victim.deathBy = killer ? killer.name : null;
    // Quem morre carregando ouro (cobrador, herói buscando ouro caído): ladrão leva e foge; monstro deixa no chão.
    const carried = money((victim.taxBag || 0) + (victim.carryGold || 0));
    if (carried > 0) {
      victim.taxBag = 0; victim.carryGold = 0;
      if (killer && isBandit(killer)) {
        killer.loot = { ...(killer.loot || {}), gold: money((killer.loot?.gold || 0) + carried), tax: money((killer.loot?.tax || 0) + carried) };
        killer.mode = 'flee';
        taxLog({ kind: 'ouro levado do morto', amount: carried, victim: victim.name, bandit: killer.name });
      } else dropGold(victim, carried, `que ${victim.name} levava`);
    }
    if (victim.profession === 'collector' && (state.nextCollectorAt == null || state.nextCollectorAt <= state.minutes)) {
      state.nextCollectorAt = state.minutes + COLLECTOR_RESPAWN_MINUTES;
    }
  }
  if (isWildlife(victim)) {
    // Wildlife creates a meat pile above; skip hostile loot handling.
  } else if (isBandit(victim)) {
    let back = '';
    if (victim.loot?.gold) back = ` Recuperou ${format(returnBanditGold(victim))} de ouro.`;
    if (victim.loot?.food) {
      const qty = Math.min(victim.loot.food.qty, Math.max(0, Math.floor(storageCap() - storedUnits())));
      const { id, instance } = victim.loot.food;
      if (qty) {
        if (instance) {
          const weapon = craftedWeapon(instance);
          if (weapon?.location === 'stolen') {
            weapon.location = 'inventory';
            state.items.push(instance);
          }
        } else changeCommodity(id, qty);
        taxLog({ kind: 'bens recuperados', item: id, qty, instance, bandit: victim.id });
        back = ` Recuperou ${qty} de ${commodityName(id)}.`;
      }
      if (qty < victim.loot.food.qty) taxLog({ kind: 'bens perdidos na recuperação', item: id, qty: victim.loot.food.qty - qty, instance });
    }
    say(`${killer ? killer.name : 'Alguém'} derrubou ${victim.name}.${back}`, `${victim.name} não volta mais pela estrada velha.`);
  } else if (victim.className === 'Monster') {
    if (victim.kind === 'skeleton') dropWorkshopLoot(victim, { recoveredSkull: 1, recoveredBone: 1 });
    say(`${killer ? killer.name : 'Alguém'} desmontou ${victim.name}. Os ossos voltaram a ser só ossos.${payHuntBounty(victim, killer)}`, `${victim.name} não sobe mais a estrada.`);
  } else if (victim.className === 'Peasant') {
    if (victim.forestWood > 0) {
      dropWorkshopLoot(victim, { timber: victim.forestWood });
      victim.forestWood = 0;
    }
    releaseForestAssignment(victim.id);
    if (victim.carrying?.materials && !victim.carrying.food) {
      dropWorkshopLoot(victim, victim.carrying.materials);
      victim.carrying = null;
    }
    if (victim.carrying && ['boarMeat', 'elkMeat'].includes(victim.carrying.food)) {
      state.wildMeatPiles = state.wildMeatPiles || [];
      state.wildMeatPiles.push({ id: `wild-meat-dropped-${state.minutes}-${Math.floor(Math.random() * 9999)}`, food: victim.carrying.food, qty: victim.carrying.qty, materials: victim.carrying.materials, mapId: victim.mapId || 'city', mapSet: victim.mapSet || 1, x: victim.x, y: victim.y });
      victim.carrying = null; renderLairs();
    }
    const killerName = killer?.name || 'uma causa desconhecida';
    say(`${victim.name} foi ${isFemalePeasant(victim) ? 'morta' : 'morto'} por ${killerName}. ${pick(['Os outros pediram aumento.', 'A colheita atrasou.', 'Ele tinha nome. Ninguém lembra qual.'])}`);
  } else {
    if (victim.carryItem) dropCarriedItem(victim);
    if (victim.workshopLoot) {
      dropWorkshopLoot(victim, victim.workshopLoot);
      victim.workshopLoot = null;
    }
    // Herói que morre carregando restos larga tudo no chão; outro herói vai buscar.
    if (victim.remains) {
      state.remainsPiles.push({ id: `remains-${Date.now()}-${Math.floor(Math.random() * 1000)}`, grade: victim.remains, mapId: victim.mapId || 'city', mapSet: victim.mapSet || 1, x: victim.x, y: victim.y });
      victim.remains = null;
      renderLairs();
    }
    (victim.inventory || []).forEach((grade, index) => {
      state.remainsPiles.push({ id: `remains-inventory-${victim.id}-${index}`, grade, mapId: victim.mapId || 'city', mapSet: victim.mapSet || 1, x: victim.x, y: victim.y });
    });
    if (victim.inventory?.length) { victim.inventory = []; renderLairs(); }
    const killerName = killer?.name || 'uma causa desconhecida';
    say(`${pick(DEATH_MSG)(victim.name)} Atacante: ${killerName}.`, `${victim.name} morreu pelas mãos de ${killerName}.`);
  }
  updateHud();
  if (state.tab === 'heroes') renderPanel();
}

// Destreza: quem é mais ágil que o outro desvia mais e acha mais pontos fracos. Iguais: 5%; teto de 30%.
const dexChance = (mine, theirs) => Math.max(0, Math.min(0.3, (40 * mine / Math.max(1, mine + theirs) - 15) / 100));

// Um golpe: dano proporcional (ataque² / (ataque + defesa)), então defesa alta reduz o dano mas nunca zera;
// magia ignora metade da defesa. Destreza dá crítico (×1,5) e esquiva. Heróis ganham experiência a cada golpe, mais 25% quando matam.
function wearCraftedWeapon(actor) {
  const item = actor.guildForm === 'Grande Lobo' ? null : craftedWeapon(gearOf(actor).weapon);
  if (!item || item.structuralCondition <= 0) return;
  item.structuralCondition = Math.max(0, item.structuralCondition - 0.5);
  if (item.sharp && item.edgeCondition > 0) item.edgeCondition = Math.max(0, item.edgeCondition - item.wearMultiplier);
}
function rollSlimeEquipmentLoss(slime, hero) {
  if (slime.kind !== 'corrosive-slime' || !state.heroes.includes(hero) || !hero.alive) return;
  const checked = slime.corrosionCheckedHeroes ||= [];
  if (checked.includes(hero.id)) return;
  checked.push(hero.id);
  const gear = gearOf(hero);
  const equipped = slotsFor(hero).filter(({ slot }) => gearItem(gear[slot]));
  if (!equipped.length || Math.random() >= CORROSIVE_SLIME.equipmentLossChance) return;
  const { slot } = pick(equipped);
  const id = gear[slot];
  const name = gearItem(id).name;
  delete gear[slot];
  if (craftedWeapon(id)) {
    const smith = state.buildings.find(building => building.repairJob?.weaponId === id);
    if (smith) {
      releaseWeaponMaterials(smith.repairJob.reserved || {});
      smith.repairJob = null;
      smith.weaponStatus = 'Reparo cancelado · arma corroída';
    }
    state.craftedWeapons = state.craftedWeapons.filter(weapon => weapon.id !== id);
    state.items = state.items.filter(item => item !== id);
  }
  if (hero.hp != null) hero.hp = Math.min(hero.hp, maxHpOf(hero));
  say(`O slime corroeu ${name}, de ${hero.name}. O equipamento foi perdido.`);
  if (state.tab === 'heroes') renderPanel();
}
function strike(attacker, defender, powerOverride = null) {
  if (window.Monarch?.blocksAttack(attacker)) return;
  const hit = isHostile(attacker) ? siegeBarrierBetween(attacker, defender) : null;
  if (hit) {
    damageBuilding(hit.wall, Math.max(1, Math.round(statsOf(attacker).atk)));
    return;
  }
  const a = statsOf(attacker), d = statsOf(defender);
  const magic = powerOverride != null || MAGIC_CLASSES.includes(classOf(attacker));
  const power = powerOverride ?? (magic ? a.mag : a.atk);
  const guard = magic ? d.def / 2 : d.def;
  const raw = power * power / Math.max(1, power + guard);
  // Ordem de Aniquilação: crítico garantido, que também não pode ser esquivado.
  const boost = window.Monarch?.strikeBoost(attacker, defender) || null;
  const crit = boost?.crit || Math.random() < dexChance(a.dex, d.dex);
  const dodged = !boost?.crit && Math.random() < dexChance(d.dex, a.dex);
  let damage = dodged ? 0 : Math.max(1, Math.round(raw * (crit ? 1.5 + (boost?.critBonus || 0) : 1) * (0.8 + Math.random() * 0.4)));
  if (damage > 0 && state.heroes.includes(attacker)) damage = Math.max(1, Math.round(damage * heroHungerBand(attacker)[4]));
  if (window.Monarch) damage = Monarch.adjustDamage(attacker, defender, damage, magic);
  if (!attacker.alive) return; // refletido pelo Santuário do Trono
  if (damage > 0) recordHeroCombatContribution(attacker, defender);
  if (damage > 0 && !magic) wearCraftedWeapon(attacker);
  defender.hp = hpOf(defender) - damage;
  if (attacker.kind === 'corrosive-slime') rollSlimeEquipmentLoss(attacker, defender);
  else if (defender.kind === 'corrosive-slime') rollSlimeEquipmentLoss(defender, attacker);
  if (damage > 0 && defender.kind === 'nekomata' && defender.hp > 0) defender.nekoHitClock = 0;
  defender.calm = 5;
  attacker.calm = 5;
  const killed = defender.hp <= 0;
  if (!isHostile(attacker) && !isWildlife(attacker) && attacker.className !== 'Peasant' && !attacker.summon) {
    let xp = Math.max(1, 13 + 3 * ((defender.level || 1) - (attacker.level || 1)));
    if (killed) xp = Math.floor(xp * 1.25);
    const before = attacker.level || 1;
    gainActorXp(attacker, xp);
    checkPrestige(attacker, before);
  }
  window.Monarch?.afterStrike(attacker, defender, damage, killed);
  if (killed && defender.alive) killActor(defender, attacker);
}

const HEALER_SPELLS = {
  basicHeal: { name: 'Cura Básica', unlockLevel: 1, cost: 6 },
  burningHands: { name: 'Burning Hands', unlockLevel: 5, cost: 10, cooldown: 4.5, range: 4.5 },
  mediumHeal: { name: 'Cura Média', unlockLevel: 10, cost: 12 },
};
const MAGE_CLASSES = ['Black Mage', 'Elementalist', 'Warlock'];
const MAGE_IGNITE = { name: 'Ignite', unlockLevel: 1, cost: 6, cooldown: 4.5 };
const HEALER_MP_ATTRIBUTES = { CHA: 8, INT: 9, WIS: 7 };
const healerMpMax = healer => 30 + 6 * (Math.max(1, healer.level || 1) - 1)
  + Object.entries(HEALER_MP_ATTRIBUTES).reduce((sum, [key, base]) => sum + base + statBonus(healer, key), 0) / 2
  + Math.max(0, statBonus(healer, 'MP'));
function healerMpOf(healer) {
  const cap = healerMpMax(healer);
  healer.mp = healer.mp == null ? cap : Math.max(0, Math.min(cap, Number(healer.mp) || 0));
  return healer.mp;
}
function healerMpRegen(healer, inCombat = false) {
  const wis = HEALER_MP_ATTRIBUTES.WIS + statBonus(healer, 'WIS');
  const int = HEALER_MP_ATTRIBUTES.INT + statBonus(healer, 'INT');
  return (wis * 0.10 + int * 0.04) * 0.5 * (inCombat ? 0.5 : 1);
}
function healerManaStep(healer, delta, inCombat) {
  healer.mp = Math.min(healerMpMax(healer), healerMpOf(healer) + healerMpRegen(healer, inCombat) * delta);
  healer.burningHandsCooldown = Math.max(0, (healer.burningHandsCooldown || 0) - delta);
}
function igniteEffect(target) {
  if (typeof SpellFX === 'undefined' || (target.mapId || 'city') !== currentMap || (target.mapSet || 1) !== currentMapSet) return;
  const { fx, draw, emit, COLORS, SHAPE } = SpellFX;
  const x = target.x, y = target.y;
  fx.shockwave(x, y, 1.15, COLORS.ember, 0.45, 'ground', 0.6);
  fx.custom(0.9, (k, t) => {
    const alpha = Math.min(1, k * 8) * (1 - k);
    draw.glow('sky', x, y - 1.2, 1.4, COLORS.fire, alpha * 0.65);
    for (let i = -1; i <= 1; i++) draw.wisp('sky', x + i * 0.45, y - 1.2, 0.55, 1.35, i ? COLORS.ember : COLORS.flame, alpha, t + i);
  });
  emit(x, y - 1, { color: COLORS.ember, count: 18, speed: 2, size: 0.35, up: 3, life: 0.7, shape: SHAPE.wisp });
}
function castIgnite(mage, target) {
  if (!target.alive || healerMpOf(mage) < MAGE_IGNITE.cost || (mage.igniteCooldown || 0) > 0) return false;
  mage.mp -= MAGE_IGNITE.cost;
  mage.igniteCooldown = MAGE_IGNITE.cooldown;
  igniteEffect(target);
  strike(mage, target);
  return true;
}
function mageAbilitiesHTML(mage) {
  return `<div class="sheet-section-label">MAGIAS DE COMBATE</div><dl class="info-lines sheet-work"><div><dt>MP</dt><dd>${Math.floor(healerMpOf(mage))} / ${Math.floor(healerMpMax(mage))}</dd></div><div><dt>Ignite · nível ${MAGE_IGNITE.unlockLevel}</dt><dd>Ataque mágico de fogo · ${MAGE_IGNITE.cost} MP · recarga ${MAGE_IGNITE.cooldown} s</dd></div></dl>`;
}
const healerLevel = healer => Math.max(1, healer.level || 1);
const healerHealSpell = healer => healerLevel(healer) >= HEALER_SPELLS.mediumHeal.unlockLevel
  && healerMpOf(healer) >= HEALER_SPELLS.mediumHeal.cost ? HEALER_SPELLS.mediumHeal : HEALER_SPELLS.basicHeal;
const healerHealAmount = (healer, spell = healerHealSpell(healer)) => spell === HEALER_SPELLS.mediumHeal
  ? 24 + (healerLevel(healer) - HEALER_SPELLS.mediumHeal.unlockLevel) * 2
  : 8 + (healerLevel(healer) - HEALER_SPELLS.basicHeal.unlockLevel) * 1.5;
const burningHandsPower = healer => 7 + (healerLevel(healer) - HEALER_SPELLS.burningHands.unlockLevel) * 1.2;
function healerHealEffect(patient, medium) {
  if (typeof SpellFX === 'undefined') return;
  const { fx, emit, COLORS } = SpellFX;
  const size = medium ? 1.5 : 1.05;
  fx.beam(patient.x, patient.y, 0.42 * size, 5.2 * size, COLORS.heal, 0.68);
  fx.sigil(patient.x, patient.y, 1.35 * size, COLORS.heal, 0.9, medium ? 7 : 5, 'ground', medium ? 1.1 : 0.7);
  fx.shockwave(patient.x, patient.y, 1.2 * size, COLORS.heal, 0.48, 'ground', 0.65);
  emit(patient.x, patient.y - 1, { color: COLORS.heal, count: medium ? 20 : 12, speed: medium ? 1.5 : 1, size: 0.38, up: 3.5, ring: 0.8, life: 0.95 });
}
function healHit(healer, patient) {
  const spell = healerHealSpell(healer);
  if (healerMpOf(healer) < spell.cost || !patient.alive || hpOf(patient) >= maxHpOf(patient)) return false;
  healer.mp -= spell.cost;
  const amount = healerHealAmount(healer, spell);
  patient.hp = Math.min(maxHpOf(patient), hpOf(patient) + amount);
  if (patient.combatTarget) recordHeroCombatContribution(healer, findActor(patient.combatTarget));
  healerHealEffect(patient, spell === HEALER_SPELLS.mediumHeal);
  healer.calm = 5;
  const before = healer.level || 1;
  gainActorXp(healer, 13);
  checkPrestige(healer, before);
  return true;
}
function burningHandsEffect(healer, target) {
  if (typeof SpellFX === 'undefined') return;
  const dx = target.x - healer.x, dy = target.y - healer.y;
  const angle = Math.atan2(dy, dx), startX = healer.x, startY = healer.y - 1.8;
  const reach = HEALER_SPELLS.burningHands.range;
  const { fx, draw, emit, COLORS } = SpellFX;
  fx.custom(0.62, (k, t) => {
    const alpha = Math.min(1, k * 7) * Math.min(1, (1 - k) * 2.2);
    for (let ray = -2; ray <= 2; ray++) {
      const a = angle + ray * 0.19;
      const endX = startX + Math.cos(a) * reach * (0.72 + k * 0.28);
      const endY = startY + Math.sin(a) * reach * (0.72 + k * 0.28);
      draw.segment('sky', startX, startY, endX, endY, ray % 2 ? COLORS.ember : COLORS.flame, alpha * 0.9, 0, ray === 0 ? 0.55 : 0.34, t * 3 + ray);
      draw.wisp('sky', endX, endY, 0.34, 0.75, COLORS.flame, alpha * 0.8, t + ray);
    }
    draw.glow('sky', startX + Math.cos(angle) * reach * 0.55, startY + Math.sin(angle) * reach * 0.55, 1.1 * (1 - k * 0.35), COLORS.fire, alpha * 0.48);
  });
  fx.shockwave(target.x, target.y, 1.35, COLORS.ember, 0.42, 'ground', 0.6);
  emit(startX, startY, { color: COLORS.ember, count: 16, speed: 3, size: 0.38, up: -0.4, angle, spread: 0.52, life: 0.7, drag: 1.4 });
}
function castBurningHands(healer, primary, enemies) {
  const spell = HEALER_SPELLS.burningHands;
  const dx = primary.x - healer.x, dy = primary.y - healer.y, length = Math.hypot(dx, dy) || 1;
  const ux = dx / length, uy = dy / length;
  const targets = enemies.filter(enemy => {
    if (!enemy.alive || (enemy.mapId || 'city') !== (healer.mapId || 'city') || (enemy.mapSet || 1) !== (healer.mapSet || 1)) return false;
    const ex = enemy.x - healer.x, ey = enemy.y - healer.y, d = Math.hypot(ex, ey);
    return d <= spell.range && d > 0 && (ex * ux + ey * uy) / d >= Math.cos(0.58);
  });
  if (!targets.length || healerMpOf(healer) < spell.cost) return false;
  healer.mp -= spell.cost;
  healer.burningHandsCooldown = spell.cooldown;
  burningHandsEffect(healer, primary);
  const power = burningHandsPower(healer);
  targets.forEach(enemy => strike(healer, enemy, power));
  return true;
}
function healerAbilitiesHTML(healer) {
  const level = healerLevel(healer), cap = healerMpMax(healer), mp = healerMpOf(healer);
  const basic = HEALER_SPELLS.basicHeal, hands = HEALER_SPELLS.burningHands, medium = HEALER_SPELLS.mediumHeal;
  const spellRow = (spell, detail) => `<div><dt>${spell.name} · nível ${spell.unlockLevel}</dt><dd>${level >= spell.unlockLevel ? detail : `Desbloqueia no nível ${spell.unlockLevel}`}</dd></div>`;
  return `<div class="sheet-section-label">MAGIAS DE COMBATE</div><dl class="info-lines sheet-work">
    <div><dt>MP</dt><dd>${Math.floor(mp)} / ${Math.floor(cap)} · regenera ${healerMpRegen(healer).toFixed(2).replace('.', ',')} MP/s fora de combate</dd></div>
    ${spellRow(basic, `cura ${Math.round(healerHealAmount(healer, basic))} de vida · ${basic.cost} MP`)}
    ${spellRow(hands, `${Math.round(burningHandsPower(healer))} de poder mágico em cone · ${hands.cost} MP · recarga ${hands.cooldown} s`)}
    ${spellRow(medium, `cura ${Math.round(healerHealAmount(healer, medium))} de vida · ${medium.cost} MP`)}
  </dl>`;
}

// Herói: procura ladrão (ou ferido, se for curandeiro) por perto; se achar, larga o resto e luta.
function heroCombatStep(hero, delta, reducedMotion) {
  hero.calm = Math.max(0, (hero.calm || 0) - delta);
  const healer = HEALER_CLASSES.includes(classOf(hero));
  const mage = MAGE_CLASSES.includes(classOf(hero));
  const hunterArcher = heroCanHunt(hero);
  const bandits = (state.bandits || []).filter(bandit => bandit.alive && !bandit.mfx?.convert && (bandit.className !== 'Wildlife' || hunterArcher));
  const mapId = hero.mapId || 'city', mapSet = hero.mapSet || 1;
  const enemiesHere = bandits.filter(enemy => (enemy.mapId || 'city') === mapId && (enemy.mapSet || 1) === mapSet);
  const enemyNearby = enemiesHere.some(enemy => distanceTo(hero, enemy) < AGGRO_RANGE);
  if (healer) healerManaStep(hero, delta, enemyNearby);
  if (mage) {
    healerManaStep(hero, delta, enemyNearby);
    hero.igniteCooldown = Math.max(0, (hero.igniteCooldown || 0) - delta);
  }
  let target = null, heal = false;
  if (healer) {
    const allies = [...state.heroes, ...state.workers];
    const wounded = allies.filter(other => other.alive && (other.mapId || 'city') === mapId && (other.mapSet || 1) === mapSet
      && hpOf(other) < maxHpOf(other) && distanceTo(hero, other) < AGGRO_RANGE);
    wounded.sort((x, y) => hpOf(x) / maxHpOf(x) - hpOf(y) / maxHpOf(y)
      || (maxHpOf(y) - hpOf(y)) - (maxHpOf(x) - hpOf(x))
      || distanceTo(hero, x) - distanceTo(hero, y));
    if (wounded.length) { target = wounded[0]; heal = true; }
  }
  if (!target && enemiesHere.length) {
    const near = enemiesHere.filter(enemy => distanceTo(hero, enemy) < AGGRO_RANGE).sort((x, y) => distanceTo(hero, x) - distanceTo(hero, y));
    target = near[0] || enemiesHere.find(enemy => enemy.id === hero.respondTo || enemy.id === hero.hungerHunt) || null;
    if (!target) hero.respondTo = null;
  }
  if (!target) { if (hero.combatTarget) { hero.combatTarget = null; hero.route = []; hero.finalPoint = null; } return false; }
  if (!hero.combatTarget) { hero.route = []; hero.finalPoint = null; hero.wait = 0; }
  hero.combatTarget = target.id;
  hero.cooldown = (hero.cooldown || 0) - delta * (window.Monarch?.attackRate(hero) ?? 1);
  const burningUnlocked = healer && healerLevel(hero) >= HEALER_SPELLS.burningHands.unlockLevel;
  const burningAffordable = burningUnlocked && healerMpOf(hero) >= HEALER_SPELLS.burningHands.cost;
  const burningInRange = burningAffordable && distanceTo(hero, target) <= HEALER_SPELLS.burningHands.range && !siegeBarrierBetween(hero, target);
  const range = heal ? SHOT_RANGE : burningAffordable ? HEALER_SPELLS.burningHands.range : RANGED_CLASSES.includes(classOf(hero)) ? SHOT_RANGE : MELEE_RANGE;
  if (distanceTo(hero, target) > range || (!heal && siegeBarrierBetween(hero, target) && (range === MELEE_RANGE || burningAffordable))) {
    const moved = moveToward(hero, target, 4.2 * delta);
    animateWalk(hero, moved > 0, delta, reducedMotion);
    return true;
  }
  faceToward(hero, target);
  if (hero.cooldown <= 0 && heroStamina(hero) >= HERO_NEEDS.attackStamina) {
    let attacked = true;
    if (heal) {
      attacked = healHit(hero, target);
    } else if (mage && !siegeBarrierBetween(hero, target) && castIgnite(hero, target)) {
      // Ignite usa o mesmo combate e a mesma camada de efeitos das magias do Healer.
    } else if (burningInRange && (hero.burningHandsCooldown || 0) <= 0) {
      attacked = castBurningHands(hero, target, enemiesHere);
    } else if (distanceTo(hero, target) <= (hero.hungerHunt === target.id && RANGED_CLASSES.includes(classOf(hero)) ? SHOT_RANGE : MELEE_RANGE) && !siegeBarrierBetween(hero, target)) {
      strike(hero, target);
    } else attacked = false;
    if (attacked) {
      hero.stamina = heroStamina(hero) - HERO_NEEDS.attackStamina;
      hero.cooldown = ATTACK_COOLDOWN;
      hero.attackAnim = 0.5;
      hero.actionClock = 0;
    }
  }
  animateAttack(hero, delta, reducedMotion);
  return true;
}

// Camponês: não caça ladrão ou nekomata (muito forte, apenas heróis lutam com nekomatas).
// Persegue exclusivamente javalis e alces.
function huntingTarget(hunter) {
  const animals = state.bandits.filter(animal => animal.alive && isWildlife(animal) && ['boar', 'elk'].includes(animal.kind) && (animal.mapId || 'city') === 'city' && (animal.mapSet || 1) === huntMapSet());
  const score = animal => {
    const food = WILDLIFE_MEAT[animal.kind];
    const sinew = animal.kind === 'elk' ? (state.huntingDemand?.elk || 0) * 12 : 0;
    return commodityReserve(food) + marketDemand(food) - stockOf(food) + sinew + (state.huntingDemand?.hide || 0) * 8;
  };
  return animals.filter(animal => (hunter.huntMode === 'auto' || !hunter.huntPrey || animal.kind === hunter.huntPrey) && !((hunter.huntSkip?.[animal.id] || 0) > (hunter.huntClock || 0)))
    .sort((a, b) => (hunter.huntMode === 'auto' ? score(b) - score(a) : 0) || distanceTo(hunter, a) - distanceTo(hunter, b))[0];
}
function peasantHuntStep(worker, delta, reducedMotion) {
  if (worker.profession !== 'hunter' || (!isSingleMap() && ((worker.mapId || 'city') !== 'city' || (worker.mapSet || 1) !== huntMapSet()))) return false;
  if (worker.carrying) return false;

  // Prioridade absoluta para coleta no chão: se houver carne, materiais ou Dead Remains, não ataca presas vivas.
  const hasMeat = (state.wildMeatPiles || []).some(pile => pile.qty > 0 && (isSingleMap() || (pile.mapSet || huntMapSet()) === huntMapSet()));
  const hasRemains = (state.remainsPiles || []).some(pile => isSingleMap() || (pile.mapSet || 1) === huntMapSet());
  if (hasMeat || hasRemains) return false;

  worker.huntClock = (worker.huntClock || 0) + delta;
  const animal = huntingTarget(worker);
  if (!animal) return false;
  if (distanceTo(worker, animal) > MELEE_RANGE) {
    const moved = moveToward(worker, animal, 3.5 * delta);
    animateWalk(worker, moved > 0, delta, reducedMotion);
    // Presa que o caçador não consegue alcançar (água, penhasco): ignora por um tempo em vez de ficar parado para sempre.
    if (moved > 0) worker.huntStuck = 0;
    else if ((worker.huntStuck = (worker.huntStuck || 0) + delta) > 1.5) {
      (worker.huntSkip ||= {})[animal.id] = worker.huntClock + 40;
      worker.huntStuck = 0;
      return false;
    }
    return true;
  }
  faceToward(worker, animal);
  worker.cooldown = (worker.cooldown || 0) - delta;
  if (worker.cooldown <= 0) { worker.cooldown = ATTACK_COOLDOWN; worker.attackAnim = 0.5; worker.actionClock = 0; gainSkill(worker, 'hunting', 0.3); strike(worker, animal); }
  animateAttack(worker, delta, reducedMotion);
  return true;
}

function peasantDefenseStep(worker, delta, reducedMotion) {
  if (worker.profession === 'hunter') return false;
  worker.calm = Math.max(0, (worker.calm || 0) - delta);
  worker.cooldown = (worker.cooldown || 0) - delta;
  if (!worker.calm) return false;
  // Camponeses não revidam nekomata: nekomata é forte demais e cabe apenas aos heróis derrotá-la.
  const foe = (state.bandits || []).filter(bandit => bandit.alive && sameMapInstance(worker, bandit) && !bandit.mfx?.convert && bandit.kind !== 'nekomata' && distanceTo(worker, bandit) < MELEE_RANGE + 0.5)
    .sort((x, y) => distanceTo(worker, x) - distanceTo(worker, y))[0];
  if (!foe) return false;
  faceToward(worker, foe);
  if (worker.cooldown <= 0) { worker.cooldown = ATTACK_COOLDOWN; worker.attackAnim = 0.5; worker.actionClock = 0; strike(worker, foe); }
  animateAttack(worker, delta, reducedMotion);
  return true;
}

// Ladrão: revida heróis por perto, ataca camponês colado (espada), senão rouba e foge.
function wildlifeStep(animal, delta, reducedMotion) {
  animal.cooldown = (animal.cooldown || 0) - delta;
  const nearby = [...state.heroes, ...state.workers].filter(actor => actor.alive && sameMapInstance(animal, actor)
    && !workerIsWorkingIndoors(actor) && distanceTo(animal, actor) < (actor.className === 'Peasant' && actor.profession !== 'hunter' ? 2.5 : 6));
  const foe = nearby.sort((a, b) => distanceTo(animal, a) - distanceTo(animal, b))[0];
  if (foe) {
    if (distanceTo(animal, foe) > MELEE_RANGE) { animateWalk(animal, moveToward(animal, foe, 3.2 * delta) > 0, delta, reducedMotion); return; }
    faceToward(animal, foe);
    if (animal.cooldown <= 0) { animal.cooldown = ATTACK_COOLDOWN * 1.5; animal.attackAnim = 0.55; animal.actionClock = 0; strike(animal, foe); }
    animateAttack(animal, delta, reducedMotion); return;
  }
  animal.roamClock = (animal.roamClock || 0) + delta;
  if (animal.wait > 0) {
    animal.wait = Math.max(0, animal.wait - delta);
    animateIdle(animal, delta, reducedMotion); return;
  }
  if (!animal.roamTarget && animal.mapId === 'wilds' && animal.roamClock >= WILDLIFE_NORTH_MIGRATION_EVERY) {
    animal.roamTarget = { x: 18 + Math.random() * 64, y: 22 + Math.random() * 32 };
    animal.roamClock = 0;
    animal.northMigration = true;
  }
  // Na cidade, o bicho pasta perto do ponto onde nasceu e não passeia pelo meio da vila.
  const home = animal.home ||= { x: animal.x, y: animal.y };
  if (!animal.roamTarget) {
    const zone = isSingleMap() ? null : WILDLIFE_ZONE;
    animal.roamTarget = { x: Math.max(zone ? zone.x[0] : 8, Math.min(zone ? zone.x[1] : 92, home.x + (Math.random() - 0.5) * 24)), y: Math.max(zone ? zone.y[0] : 8, Math.min(zone ? zone.y[1] : 190, home.y + (Math.random() - 0.5) * 28)) };
  }
  if (distanceTo(animal, animal.roamTarget) < 0.65) {
    animal.roamTarget = null; animal.northMigration = false; animal.wait = 1.8 + Math.random() * 3.6;
    animateIdle(animal, delta, reducedMotion); return;
  }
  const roamMoved = moveToward(animal, animal.roamTarget, 1.25 * delta) > 0;
  // Alvo do outro lado da água sem travessia: depois de um segundo parado, o bicho escolhe outro destino.
  animal.roamStuck = roamMoved ? 0 : (animal.roamStuck || 0) + delta;
  if (animal.roamStuck > 1) { animal.roamTarget = null; animal.northMigration = false; animal.roamStuck = 0; animal.wait = 0.5 + Math.random() * 1.5; }
  animateWalk(animal, roamMoved, delta, reducedMotion);
}

function banditStep(bandit, delta, reducedMotion) {
  bandit.cooldown = (bandit.cooldown || 0) - delta;
  bandit.calm = Math.max(0, (bandit.calm || 0) - delta);
  const range = bandit.kind === 'crossbow' ? SHOT_RANGE : MELEE_RANGE;
  const heroes = [...state.heroes, ...(window.Monarch?.allyTargets() || [])].filter(hero => hero.alive && sameMapInstance(bandit, hero)
    && distanceTo(bandit, hero) < (bandit.kind === 'crossbow' ? SHOT_RANGE + 2 : 7));
  // Provocação da Guarda Real: o ladrão só enxerga o guarda.
  const taunted = window.Monarch?.tauntTarget(bandit);
  let foe = (taunted && sameMapInstance(bandit, taunted) ? taunted : null) || heroes.sort((x, y) => distanceTo(bandit, x) - distanceTo(bandit, y))[0] || null;
  if (!foe && bandit.kind === 'sword') foe = state.workers.find(worker => worker.alive && sameMapInstance(bandit, worker)
    && !workerIsWorkingIndoors(worker) && distanceTo(bandit, worker) < 3) || null;
  if (foe) {
    if (distanceTo(bandit, foe) > range) {
      const moved = moveToward(bandit, foe, (bandit.kind === 'crossbow' ? 3.2 : 3.6) * delta);
      animateWalk(bandit, moved > 0, delta, reducedMotion);
      return;
    }
    faceToward(bandit, foe);
    if (bandit.cooldown <= 0) { bandit.cooldown = ATTACK_COOLDOWN; bandit.attackAnim = 0.5; bandit.actionClock = 0; strike(bandit, foe); }
    animateAttack(bandit, delta, reducedMotion);
    return;
  }
  const speed = (bandit.kind === 'crossbow' ? 3.2 : 3.6) * delta;
  // Cobrador com a bolsa cheia por perto: o ladrão larga o alvo e vai atrás dele.
  const mark = bandit.mode === 'raid' ? aliveCollectors().find(collector => collector.taxBag > 0 && sameMapInstance(bandit, collector) && distanceTo(bandit, collector) < 9) : null;
  if (mark) {
    if (distanceTo(bandit, mark) > 0.8) { animateWalk(bandit, moveToward(bandit, mark, speed) > 0, delta, reducedMotion); return; }
    robCollector(bandit, mark);
    return;
  }
  if (bandit.mode === 'raid') {
    const goal = bandit.goalSpot;
    const moved = moveToward(bandit, goal, speed);
    animateWalk(bandit, moved > 0, delta, reducedMotion);
    if (distanceTo(bandit, goal) < 0.6) stealFrom(bandit);
  } else {
    const exit = raidEntry();
    const moved = moveToward(bandit, exit, speed);
    animateWalk(bandit, moved > 0, delta, reducedMotion);
    if (distanceTo(bandit, exit) < 0.6) {
      bandit.alive = false;
      bandit.escaped = true;
      lootEscaped(bandit);
      say(`${bandit.name} escapou pela estrada velha com ${lootText(bandit.loot)}. Ninguém viu nada. Ninguém nunca vê.`);
    }
  }
}

// "do casarão", "da Taverna", "do Mercado": artigo pelo gênero da construção.
function fromPlace(name) {
  if (name.startsWith('o ')) return `do ${name.slice(2)}`;
  const feminine = ['Fazenda', 'Taverna', 'Guilda', 'Torre', 'Casa', 'Cabana'].includes(name.split(' ')[0]);
  return `${feminine ? 'da' : 'do'} ${name}`;
}

function stealFrom(bandit) {
  const where = bandit.goalName || 'o domínio';
  // Construção atacada: o ladrão leva o ouro que está nela (caixa e cofre fiscal); sem ouro, os bens que existem lá.
  const building = bandit.goalSite != null ? state.buildings.find(item => item.site === bandit.goalSite && isDone(item)) : null;
  if (building) {
    const taken = takeBuildingGold(building, 10 + 5 * (bandit.level || 1));
    if (taken.gold > 0) {
      bandit.loot = { gold: taken.gold, site: building.site, vault: taken.tax, cash: taken.cash };
      taxLog({ kind: 'roubo na invasão', site: building.site, amount: taken.gold, tax: taken.tax, cash: taken.cash, bandit: bandit.name });
    } else {
      const goods = takeBuildingGoods(building);
      if (goods) { bandit.loot = goods; taxLog({ kind: 'roubo de bens na invasão', site: building.site, item: goods.food.id, qty: goods.food.qty, instance: goods.food.instance, bandit: bandit.name }); }
    }
    bandit.mode = 'flee';
    updateHud();
    say(bandit.loot ? `${bandit.name} roubou ${lootText(bandit.loot)} ${fromPlace(where)} e está fugindo pela estrada velha.` : `${bandit.name} revirou ${where} e não achou nada para levar. Foi embora irritado.`);
    return;
  }
  if (state.gold >= 1) {
    const amount = Math.min(Math.floor(state.gold), 10 + 5 * (bandit.level || 1));
    state.gold -= amount;
    bandit.loot = { gold: amount };
  } else {
    const richest = FOOD_TYPES.map(food => ({ id: food.id, qty: state.food[food.id] || 0 })).sort((a, b) => b.qty - a.qty)[0];
    const qty = Math.min(10, Math.floor(richest?.qty || 0));
    if (qty > 0) { state.food[richest.id] -= qty; bandit.loot = { food: { id: richest.id, qty } }; }
  }
  bandit.mode = 'flee';
  updateHud();
  say(`${bandit.name} roubou ${lootText(bandit.loot)} ${fromPlace(where)} e está fugindo pela estrada velha.`);
}

// Bando novo: cresce com os dias.
function spawnBandits() {
  const day = Math.floor(state.minutes / 1440) + 1;
  const count = Math.min(4, 1 + Math.floor((day - 1) / 2));
  const level = Math.min(HEIR_MAX_LEVEL, 1 + Math.floor((day - 1) / 2));
  const entry = raidEntry();
  const targets = [{ x: 42, y: 40, name: 'o casarão' }, ...state.buildings.filter(building => isDone(building) && buildingMapId(building) === 'city' && (building.mapSet || 1) === (state.mapSet || 1))
    .map(building => ({ x: building.x, y: Math.min(198, building.y + 1.2), name: buildingName(building), site: building.site }))];
  for (let i = 0; i < count; i++) {
    const kind = Math.random() < 0.4 ? 'crossbow' : 'sword';
    const goal = pick(targets);
    state.bandits.push({
      id: `bandit-${Date.now()}-${i}`, className: 'Bandit', kind, spriteId: kind === 'crossbow' ? 'bandit-crossbow' : 'bandit-sword',
      name: `${kind === 'crossbow' ? 'Besteiro' : 'Salteador'} ${pick(EPITHETS)}`, level, alive: true,
      x: entry.x + (Math.random() * 4 - 2), y: entry.y - i * 1.5, mode: 'raid', goalSpot: { x: goal.x, y: goal.y }, goalName: goal.name, goalSite: goal.site ?? null,
    });
  }
  say(count === 1 ? 'Um ladrão apareceu na estrada velha. Ele não veio pedir informação.' : `${count} ladrões apareceram na estrada velha. Eles não vieram pedir informação.`);
}

// A caça vive no mapa da CIDADE, em campo aberto: longe das construções, da estrada, da água, dos troncos e do Casarão.
// Assim os caçadores, os camponeses e os heróis alcançam a carne sem sair do mapa.
// A caça fica só perto da PONTE, na parte de baixo do mapa da cidade, longe do meio da vila e da área onde se constrói
// e onde os camponeses andam. Os pontos de nascimento ainda evitam água, troncos, construções e a estrada.
const WILDLIFE_ZONE = { x: [14, 72], y: [114, 160] };
const inWildlifeZone = point => isSingleMap() || (point.x >= WILDLIFE_ZONE.x[0] - 2 && point.x <= WILDLIFE_ZONE.x[1] + 2 && point.y >= WILDLIFE_ZONE.y[0] - 2 && point.y <= WILDLIFE_ZONE.y[1] + 6);
function wildlifeSpawnPoint(mapSet) {
  const zone = isSingleMap() ? null : WILDLIFE_ZONE;
  const minX = zone ? zone.x[0] : 10, maxX = zone ? zone.x[1] : 90;
  const minY = zone ? zone.y[0] : 70, maxY = zone ? zone.y[1] : 230;
  const here = building => isSingleMap() || ((building.mapId || 'city') === 'city' && (building.mapSet || 1) === mapSet);
  for (let tries = 0; tries < 120; tries++) {
    const x = minX + Math.random() * (maxX - minX), y = minY + Math.random() * (maxY - minY);
    if (Math.hypot(x - MANOR_DOOR.x, (y - MANOR_DOOR.y) * Y_TO_X_SCALE) < (zone ? 14 : 26)) continue;
    if (state.buildings.some(building => here(building) && Math.hypot(building.x - x, (building.y - y) * Y_TO_X_SCALE) < 12)) continue;
    if (!isSingleMap() && nearWater(x, y, 'city', mapSet, 8)) continue;
    if (PATH_NODES.some(node => Math.hypot(node.x - x, (node.y - y) * Y_TO_X_SCALE) < 7)) continue;
    if (forestTrunkAt(x, y, 'city', mapSet, 4)) continue;
    return { x, y };
  }
  return zone ? { x: 78, y: 30 } : { x: pick([14, 86]), y: minY + 20 + Math.random() * 60 };
}
// Rebanho mínimo no campo da cidade. Bichos e carne que estavam nas Wilds (jogo em andamento antes dessa regra)
// vêm para o campo da cidade, e se faltar bicho o campo é reposto na hora.
const WILDLIFE_MIN_HERD = 4;
let wildlifeHerdChecked = false;
function ensureCityWildlife() {
  wildlifeHerdChecked = true;
  const mapSet = huntMapSet();
  let moved = false;
  for (const animal of state.bandits || []) {
    if (!isWildlife(animal) || !animal.alive || ((animal.mapId || 'city') === 'city' && inWildlifeZone(animal))) continue;
    const point = wildlifeSpawnPoint(mapSet);
    Object.assign(animal, { mapId: 'city', mapSet, x: point.x, y: point.y, home: { x: point.x, y: point.y }, roamTarget: null, route: [], finalPoint: null });
    moved = true;
  }
  for (const pile of state.wildMeatPiles || []) {
    if ((pile.mapId || 'city') === 'city') continue;
    const point = wildlifeSpawnPoint(mapSet);
    Object.assign(pile, { mapId: 'city', mapSet, x: point.x, y: point.y });
    moved = true;
  }
  const live = (state.bandits || []).filter(actor => isWildlife(actor) && actor.alive && (actor.mapId || 'city') === 'city' && (actor.mapSet || 1) === mapSet).length;
  if (live < WILDLIFE_MIN_HERD) spawnWildlife(false, WILDLIFE_MIN_HERD - live);
  if (moved) { renderLairs(); renderHeroes(); }
}
function spawnWildlife(initialHerd = false, exact = null) {
  const mapSet = huntMapSet();
  const live = (state.bandits || []).filter(actor => isWildlife(actor) && actor.alive && (actor.mapId || 'city') === 'city' && (actor.mapSet || 1) === mapSet).length;
  const randomCount = Math.floor(Math.random() * (WILDLIFE_SPAWN_MAX + 1));
  const count = exact != null ? Math.max(0, Math.min(WILDLIFE_STAY_CAP - live, exact)) : Math.min(WILDLIFE_STAY_CAP - live, initialHerd && live === 0 ? Math.max(2, randomCount) : randomCount);
  for (let i = 0; i < count; i++) {
    const kind = initialHerd && live === 0 && i < 2 ? (i === 0 ? 'boar' : 'elk') : Math.random() < 0.58 ? 'boar' : 'elk';
    const base = wildlifeSpawnPoint(mapSet);
    const stats = WILDLIFE_STATS[kind];
    state.bandits.push({ id: `wildlife-${kind}-${state.minutes}-${Math.floor(Math.random() * 99999)}`, className: 'Wildlife', kind, spriteId: WILDLIFE_ART[kind], mapId: 'city', mapSet, name: `${WILDLIFE_NAMES[kind]} ${i + 1}`, level: 1, fixedStats: stats, hp: stats.hp, alive: true, x: base.x, y: base.y, home: { x: base.x, y: base.y }, action: 'idle', frame: Math.floor(Math.random() * 4), idleClock: Math.random() * 2, wait: 1 + Math.random() * 4, roamClock: Math.random() * WILDLIFE_NORTH_MIGRATION_EVERY, facing: 'front', side: 'right' });
  }
  if (count > 0) say(`${count} ${count === 1 ? 'animal apareceu' : 'animais apareceram'} no campo perto da cidade: javalis e alces podem ser caçados.`);
}

// ==========================================================================
// Covis de criaturas têm vida. Heróis derrubam por recompensa ("Destruir o covil") e o covil
// deixa um Dead Remains, de grade D a A. Só herói recolhe. Ao deixar no depósito, o herói cobra
// do cofre 1 de ouro pelas grades D e C e 2 pelas grades B e A. O Laboratório de Ember refina em Ember.
// ==========================================================================
const CORROSIVE_SLIME_TABLE = statTable(3, [29, 8, 0, 6, 2]);
const GIANT_SPIDER_TABLE = statTable(4, [42, 11, 0, 7, 5]);
const CREATURE_DENS = ['wolf-den', 'goblin-den', 'troll-den', 'nekomata-den', 'corrosive-slime-den', 'giant-spider-den'];

function corrosiveSlimeDen(mapSet, minutes) {
  const [x, y] = mapSet === 'tropicalone' ? [78, 115] : mapSet === 2 ? [16, 78] : [20, 103];
  return { id: 'corrosive-slime-den', kind: 'corrosive-slime-den', name: 'Covil de Slimes Corrosivos',
    level: 1, art: 'mordavia-corrosive-slime-den-v01.png', mapId: mapSet === 'tropicalone' ? 'city' : 'wilds',
    mapSet, x, y, active: true, nextSpawnAt: minutes + CORROSIVE_SLIME.firstSpawnDelay };
}

function giantSpiderDen(mapSet, minutes) {
  const [x, y] = mapSet === 'tropicalone' ? [82, 180] : mapSet === 2 ? [76, 62] : [77, 83];
  return { id: 'giant-spider-den', kind: 'giant-spider-den', name: 'Covil da Aranha Gigante', level: 1,
    art: 'mordavia-giant-spider-den-v02.png', mapId: mapSet === 'tropicalone' ? 'city' : 'wilds',
    mapSet, x, y, active: true, nextSpawnAt: minutes + GIANT_SPIDER.firstSpawnDelay };
}
const LAIR_HP = { 1: 300, 2: 700 }; // por nível do covil
const lairMaxHp = lair => LAIR_HP[lair.level || 1] || LAIR_HP[1];
const lairHp = lair => Math.max(0, lairMaxHp(lair) - (lair.damage || 0));
const REMAINS_GRADES = [
  { id: 'D', gold: 1, ember: 1 }, { id: 'C', gold: 1, ember: 2 }, { id: 'B', gold: 2, ember: 4 }, { id: 'A', gold: 2, ember: 7 },
];
// Chance de cada grade (D, C, B, A) pelo nível do covil.
const REMAINS_ODDS = { 1: [0.6, 0.3, 0.1, 0], 2: [0.1, 0.3, 0.4, 0.2] };
const SPECIAL_REMAINS = { nekomata: { id: 'nekomata', gold: 2 }, nekomataWild: { id: 'nekomataWild', gold: 2 } };
const REMAINS_ART = { nekomata: 'nekomata-remains-photo-candidate-v01.png', nekomataWild: 'nekomata-remains-photo-v04.png', D: 'icon-dead-remains-d-photo-v01.png', C: 'icon-dead-remains-c-photo-v01.png', B: 'icon-dead-remains-b-photo-v01.png', A: 'icon-dead-remains-a-photo-v01.png' };
const remainsImage = grade => `public/art/${REMAINS_ART[grade]}`;
const remainsGrade = id => SPECIAL_REMAINS[id] || REMAINS_GRADES.find(grade => grade.id === id) || REMAINS_GRADES[0];
const remainsName = id => id === 'nekomata' ? 'Nekomata Remains · covil' : id === 'nekomataWild' ? 'Nekomata Remains · individual' : `Dead Remains grade ${id}`;
const emptyRemains = () => ({ D: 0, C: 0, B: 0, A: 0 });
const remainsCount = () => REMAINS_GRADES.reduce((sum, grade) => sum + (state.remains?.[grade.id] || 0), 0) + (state.remains?.nekomata || 0) + (state.remains?.nekomataWild || 0);
function rollRemains(level) {
  const odds = REMAINS_ODDS[level] || REMAINS_ODDS[1];
  let roll = Math.random();
  for (let i = 0; i < odds.length; i++) { roll -= odds[i]; if (roll < 0) return REMAINS_GRADES[i].id; }
  return REMAINS_GRADES[0].id;
}
// A ponta de baixo da estrada velha na cidade (nó 18) encosta na ponta de cima da estrada dos Wilds.
// Devolve true enquanto o herói ainda está a caminho do outro mapa.
function travelToMap(hero, mapId, mapSet = 1) {
  if (isSingleMap()) return false;
  const here = hero.mapId || 'city';
  if (here === mapId) return false;
  const gate = PATH_NODES[18];
  if (here === 'city') {
    if (Math.hypot(hero.x - gate.x, hero.y - gate.y) < 2.5 || hero.y >= gate.y - 1) {
      const exit = WILDS_ROAD_EXIT[mapSet === 2 ? 2 : 1];
      hero.mapId = 'wilds'; hero.mapSet = mapSet; hero.x = exit.x; hero.y = exit.y + 1; hero.route = []; hero.finalPoint = null;
      return false;
    }
    routeActor(hero, 18);
    hero.finalPoint = { x: gate.x, y: gate.y };
    return true;
  }
  const exit = WILDS_ROAD_EXIT[mapSet === 2 ? 2 : 1];
  if (distanceTo(hero, exit) < 2.5 || hero.y <= exit.y + 1) {
    hero.mapId = 'city'; hero.mapSet = mapSet; hero.x = gate.x; hero.y = gate.y; hero.route = []; hero.finalPoint = null;
    return false;
  }
  hero.route = [];
  hero.finalPoint = { x: exit.x, y: exit.y };
  return true;
}
function lairBounty(lairId) {
  const lair = (state.lairs || []).find(item => item.id === lairId && item.active && CREATURE_DENS.includes(item.kind));
  if (!lair || (state.bounties || []).some(bounty => bounty.lairId === lairId)) return;
  const targetPoint = isSingleMap() ? { x: lair.x, y: lair.y } : PATH_NODES[18];
  const targetNode = isSingleMap() ? nearestNode(lair) : 18;
  createBounty({ x: targetPoint.x, y: targetPoint.y, node: targetNode, lairId, label: `Destruir: ${lair.name}` });
}
// O herói desce a estrada, chega ao covil e bate até ele cair. As criaturas por perto defendem.
function lairBountyStep(hero, bounty) {
  const lair = (state.lairs || []).find(item => item.id === bounty.lairId && item.active);
  if (!lair) return;
  hero.task = bounty.label;
  if (travelToMap(hero, lair.mapId || 'wilds', lair.mapSet || 1)) return;
  const maxY = isSingleMap() ? 335 : 198;
  const spot = { x: lair.x, y: Math.min(maxY, lair.y + 3) };
  if (distanceTo(hero, spot) > 1.5) { hero.route = []; hero.finalPoint = spot; return; }
  faceToward(hero, lair);
  const stats = statsOf(hero);
  const power = MAGIC_CLASSES.includes(classOf(hero)) ? stats.mag : stats.atk;
  lair.damage = (lair.damage || 0) + Math.max(1, Math.round(power * (0.8 + Math.random() * 0.4)));
  const before = hero.level || 1;
  gainActorXp(hero, 5);
  checkPrestige(hero, before);
  hero.wait = ATTACK_COOLDOWN; hero.actionTime = 0.5; hero.actionClock = 0;
  if (lairHp(lair) <= 0) destroyLair(lair, hero, bounty);
  renderLairs();
  if ((state.tab === 'heroes' || state.tab === 'workers') && state.ticks % 3 === 0) renderPanel();
}
function destroyLair(lair, hero, bounty) {
  lair.active = false;
  lair.destroyed = true;
  lair.damage = 0;
  const grade = lair.kind === 'nekomata-den' ? 'nekomata' : rollRemains(lair.level || 1);
  state.bounties = state.bounties.filter(item => item !== bounty);
  gainHeirXp(25);
  if (!hero) {
    state.remainsPiles.push({ id: `siege-remains-${lair.id}`, grade, mapId: lair.mapId || 'wilds', mapSet: lair.mapSet || 1, x: lair.x, y: lair.y });
    say(`${lair.name} foi destruído. Restos ficaram no local.`);
    renderLairs(); renderSites();
    return;
  }
  hero.bountyId = null;
  lootHero(hero, bounty.reward);
  hero.remains = grade;
  say(`${hero.name} derrubou ${lair.name} e embolsou ${bounty.reward} de ouro. Sobrou ${remainsName(grade)}; ele vai levar pro depósito.`, `${lair.name} caiu. Os bichos vão ter que morar em outro lugar.`);
  renderLairs(); renderSites();
  if (state.tab === 'heroes') renderPanel();
}
// Herói com restos na mão: volta pra cidade, deixa no depósito mais perto e cobra do cofre.
function carryRemainsStep(hero) {
  const grade = remainsGrade(hero.remains);
  hero.task = `Levando ${remainsName(grade.id)} pro depósito`;
  if (travelToMap(hero, 'city', hero.mapSet || 1)) return;
  const store = nearestStorage(hero);
  if (!isAt(hero, store)) { walkTo(hero, store); return; }
  if (storedUnits() > storageCap() - 1) {
    if (!state.remainsFullWarned) { state.remainsFullWarned = true; say(`O depósito está cheio. ${hero.name} está esperando na porta com o Dead Remains na mão.`); }
    hero.task = 'Esperando espaço no depósito com um Dead Remains';
    hero.wait = 5;
    return;
  }
  state.remainsFullWarned = false;
  state.remains[grade.id] = (state.remains[grade.id] || 0) + 1;
  const pay = Math.min(grade.gold, Math.max(0, Math.floor(state.gold)));
  state.gold -= pay;
  lootHero(hero, pay);
  hero.remains = null;
  say(`${hero.name} deixou ${remainsName(grade.id)} no depósito e cobrou ${pay} de ouro do cofre${pay < grade.gold ? ', o que tinha' : ''}.`);
  updateHud();
  if (['food', 'heroes'].includes(state.tab)) renderPanel();
}
// Restos no chão (de herói que morreu no caminho): um herói livre e inteiro vai buscar.
function remainsPileStep(hero) {
  const piles = state.remainsPiles || [];
  let pile = piles.find(item => String(item.claimedBy) === String(hero.id));
  if (!pile) {
    if (hpOf(hero) < maxHpOf(hero) * 0.5) return false;
    pile = piles.find(item => item.claimedBy == null || !state.heroes.some(other => other.alive && String(other.id) === String(item.claimedBy)));
    if (!pile) return false;
    pile.claimedBy = hero.id;
  }
  hero.task = `Indo buscar ${pile.materials ? workshopLootName(pile.materials) : remainsName(pile.grade)}`;
  if (travelToMap(hero, pile.mapId || 'city', pile.mapSet || 1)) return true;
  if (distanceTo(hero, pile) < 1.5) {
    if (pile.materials) hero.workshopLoot = pile.materials;
    else if (pile.grade === 'nekomataWild') (hero.inventory ||= []).push(pile.grade);
    else hero.remains = pile.grade;
    state.remainsPiles = piles.filter(item => item !== pile);
    renderLairs();
    return true;
  }
  hero.route = [];
  if ((pile.mapId || 'city') === 'city') routeActor(hero, nearestNode(pile));
  hero.finalPoint = { x: pile.x, y: pile.y };
  return true;
}
// Laboratório: o camponês busca um Dead Remains por viagem (o de grade mais alta) e o laboratório refina.
// O Ember vai direto pro estoque, como pedra e metal.
function refineRemains(dt) {
  state.buildings.filter(building => building.type === 'emberLab' && isDone(building)).forEach(lab => {
    if (!lab.input?.length) { lab.progress = 0; return; }
    if (automaticProduction(lab) && lab.autoIdle && !lab.progress) return;
    lab.progress = (lab.progress || 0) + labRate(lab) * (1 + crewWork(lab)) * dt;
    while (lab.progress >= 1 && lab.input.length) {
      lab.progress -= 1;
      const grade = remainsGrade(lab.input.shift());
      state.ember = (state.ember || 0) + (grade.ember || 0);
      if (productionPaused(lab)) { lab.progress = 0; break; }
    }
  });
}
const bestRemains = () => [...REMAINS_GRADES].reverse().find(grade => (state.remains?.[grade.id] || 0) > 0)?.id || null;
function labRoutine(actor, lab) {
  const store = nearestStorage(lab);
  const queued = () => (lab.input?.length || 0) + state.workers.filter(worker => worker.alive && worker.carrying?.toLab === lab.site).length;
  if (isAt(actor, lab)) {
    if (actor.carrying?.toLab) { lab.input = [...(lab.input || []), actor.carrying.remains]; actor.carrying = null; }
    if (!productionPaused(lab) && queued() < 2 && bestRemains()) { actor.task = 'Indo buscar Dead Remains no depósito'; walkTo(actor, store); return; }
    actor.task = lab.input?.length ? `Refinando um Dead Remains grade ${lab.input[0]} em Ember` : 'No laboratório, esperando Dead Remains';
    actor.wait = 3; actor.actionTime = lab.input?.length ? 3 : 0; actor.actionClock = 0;
    return;
  }
  if (isAt(actor, store)) {
    if (actor.carrying && !actor.carrying.toLab) deliverLoad(actor);
    const grade = !productionPaused(lab) && !actor.carrying && queued() < 2 && bestRemains();
    if (grade) { state.remains[grade] -= 1; actor.carrying = { remains: grade, qty: 1, toLab: lab.site }; }
  }
  if (actor.carrying && !actor.carrying.toLab) {
    actor.task = `Carregando ${format(actor.carrying.qty)} de ${foodName(actor.carrying.food)} para o depósito`;
    walkTo(actor, store);
    return;
  }
  actor.task = actor.carrying ? `Levando um Dead Remains grade ${actor.carrying.remains} pro laboratório` : 'Indo trabalhar no Laboratório de Ember';
  actor.headingToWork = true;
  walkTo(actor, lab);
}
// Chamado às armas: cada inimigo na cidade tem pelo menos um herói indo atrás dele.
// Quem estava bebendo larga o copo; o herói mais perto e livre é o escolhido.
function assignResponders() {
  const heroes = state.heroes.filter(hero => hero.alive && (hero.mapId || 'city') === 'city');
  const enemies = (state.bandits || []).filter(enemy => enemy.alive && enemy.className !== 'Wildlife' && (enemy.mapId || 'city') === 'city');
  heroes.forEach(hero => { if (hero.respondTo && !enemies.some(enemy => enemy.id === hero.respondTo)) hero.respondTo = null; });
  enemies.forEach(enemy => {
    const localHeroes = heroes.filter(hero => sameMapInstance(enemy, hero));
    if (localHeroes.some(hero => hero.respondTo === enemy.id || hero.combatTarget === enemy.id)) return;
    const free = localHeroes.filter(hero => !hero.respondTo && !hero.combatTarget);
    const pick = (free.filter(hero => !hero.bountyId).length ? free.filter(hero => !hero.bountyId) : free)
      .sort((a, b) => distanceTo(a, enemy) - distanceTo(b, enemy))[0];
    if (!pick) return;
    const wasDrinking = pick.drinkUntil > state.minutes || pick.tavernTripSite != null;
    pick.respondTo = enemy.id;
    interruptTavernVisit(pick);
    if (wasDrinking) say(`${pick.name} largou o copo na taverna e saiu atrás de ${enemy.name}.`);
  });
}
// Uma vez por segundo de jogo: bandos novos, limpeza e recuperação fora de combate.
function combatTick(minutesPassed) {
  assignResponders();
  if (state.nextRaidAt == null) state.nextRaidAt = 720;
  if (state.minutes >= state.nextRaidAt) { spawnBandits(); state.nextRaidAt += RAID_EVERY; }
  const night = Math.floor(state.minutes / 1440);
  if (state.wildlifeSpawnDay == null) state.wildlifeSpawnDay = night;
  if (night > state.wildlifeSpawnDay) { const initialHerd = state.wildlifeSpawnDay < 0; state.wildlifeSpawnDay = night; spawnWildlife(initialHerd); }
  if (!wildlifeHerdChecked || state.minutes % 60 < minutesPassed) ensureCityWildlife();
  const firstLevelCemetery = (state.lairs || []).find(lair => lair.active && lair.kind === 'cemetery' && lair.level === 1);
  if (state.minutes % 1440 >= 1320 && state.lastSkeletonDay !== night && firstLevelCemetery) { state.lastSkeletonDay = night; spawnSkeleton(firstLevelCemetery); }
  // Covis ativos soltam um bicho a cada 12 horas de jogo (12 minutos reais na velocidade 1).
  // Saves antigos tinham o próximo marcado para dias depois: puxa para no máximo 12 horas.
  (state.lairs || []).filter(lair => lair.active && CREATURE_DENS.includes(lair.kind)).forEach(lair => {
    if (lair.nextSpawnAt == null || lair.nextSpawnAt > state.minutes + lairSpawnInterval(lair)) lair.nextSpawnAt = state.minutes + lairSpawnInterval(lair);
    if (state.minutes < lair.nextSpawnAt) return;
    if (lair.kind === 'wolf-den') spawnWolf(lair); else spawnLairCreature(lair);
    lair.nextSpawnAt = state.minutes + lairSpawnInterval(lair);
  });
  if (state.minutes % 1440 >= 1320 && state.lastZombieDay !== night && (state.lairs || []).some(lair => lair.active && lair.kind === 'cemetery' && lair.level === 2)) { state.lastZombieDay = night; spawnZombie(); }
  state.bandits = (state.bandits || []).filter(bandit => bandit.alive);
  [...state.heroes, ...state.workers].filter(actor => actor.alive && actor.hp != null && (actor.calm || 0) <= 0 &&
    (actor.className === 'Peasant' || heroSatiety(actor) > 0)).forEach(actor => {
    actor.hp = Math.min(maxHpOf(actor), actor.hp + maxHpOf(actor) * 0.03 * minutesPassed);
  });
}

// ==========================================================================
// Saves, menus e telas: entrada, continuar, escolher save, opções, debug e pausa.
// ==========================================================================
function readSave(slot) {
  try { const raw = localStorage.getItem(SAVE_KEY(slot)); return raw ? JSON.parse(raw) : null; } catch { return null; }
}

function allSaves() {
  return Array.from({ length: SAVE_SLOTS }, (_, i) => ({ slot: i + 1, record: readSave(i + 1) }));
}

function latestSave() {
  return allSaves().filter(entry => entry.record).sort((a, b) => b.record.savedAt - a.record.savedAt)[0] || null;
}

function serializeState() {
  const copy = { ...state, workers: state.workers.map(worker => ({ ...worker, workplace: worker.workplace ? worker.workplace.site : null })) };
  const data = JSON.parse(JSON.stringify(copy));
  data.selectedBuild = null;
  data.movingSite = null;
  data.placingBounty = false;
  delete data.testMode;
  delete data.stash;
  return data;
}

function hydrateState(data) {
  const defaults = newGameState();
  const loaded = Object.assign(defaults, data);
  const savedAttributes = data.heirAttributes && typeof data.heirAttributes === 'object' ? data.heirAttributes : {};
  const returnedMpPoints = Math.max(0, Math.floor(Number(savedAttributes.MP) || 0));
  loaded.heirAttributes = Object.fromEntries(HEIR_STATS.map(stat => [stat.key, Math.max(0, Math.floor(Number(savedAttributes[stat.key]) || 0))]));
  const spentAttributes = Object.values(loaded.heirAttributes).reduce((sum, value) => sum + value, 0);
  const earnedAttributes = Math.max(0, (Math.max(1, Number(data.heirLevel) || 1) - 1) * 6);
  loaded.heirAttributePoints = Number.isFinite(data.heirAttributePoints)
    ? Math.max(0, Math.floor(data.heirAttributePoints)) + returnedMpPoints
    : Math.max(0, earnedAttributes - spentAttributes);
  loaded.metals = { ...defaults.metals, ...(data.metals || {}) };
  loaded.metals.steel = (loaded.metals.steel || 0) + (loaded.metals.steelScrap || 0);
  delete loaded.metals.steelScrap;
  if (!data.metals && Number(data.metal) > 0) loaded.metals.ironOre = Number(data.metal);
  loaded.fishingStock = { ...Object.fromEntries(FISHING_SPOTS.map(spot => [spot.site, 0])), ...(data.fishingStock || {}) };
  loaded.oreGrades = data.oreGrades && typeof data.oreGrades === 'object' ? data.oreGrades : {};
  loaded.residues = data.residues && typeof data.residues === 'object' ? data.residues : {};
  loaded.extractionTools = Array.isArray(data.extractionTools) ? data.extractionTools : defaults.extractionTools;
  loaded.mineralDeposits = data.mineralDeposits && typeof data.mineralDeposits === 'object' ? data.mineralDeposits : {};
  loaded.stoneDeposits = data.stoneDeposits && typeof data.stoneDeposits === 'object' ? data.stoneDeposits : {};
  loaded.quarryMaterials = { ...defaults.quarryMaterials, ...(data.quarryMaterials || {}) };
  loaded.campaignMap = isTropicalOneMap(data.campaignMap) ? data.campaignMap : (data.mapSet === 'tropicalone' ? 'tropicalone' : 'gptropic');
  loaded.mapSet = isTropicalOneMap(loaded.campaignMap) ? 'tropicalone' : (data.mapSet === 2 ? 2 : 1);
  const defaultLairs = defaults.lairs;
  loaded.lairs = defaultLairs.map(base => ({
    ...base, mapSet: base.mapSet || loaded.mapSet, ...(Array.isArray(data.lairs) ? data.lairs.find(lair => lair.id === base.id) : null),
    id: base.id, name: base.name, kind: base.kind, level: base.level, art: base.art, mapId: base.mapId, x: base.x, y: base.y,
  }));
  ['goblin-den-l1', 'troll-den-l1'].forEach(id => { const lair = loaded.lairs.find(item => item.id === id); if (lair && !lair.destroyed) lair.active = true; });
  loaded.remains = { ...emptyRemains(), ...(data.remains || {}) };
  if (!Array.isArray(loaded.remainsPiles)) loaded.remainsPiles = [];
  if (!Array.isArray(loaded.remainsPiles)) loaded.remainsPiles = [];
  if (!Array.isArray(loaded.wildMeatPiles)) loaded.wildMeatPiles = [];
  if (!Number.isFinite(loaded.wildlifeSpawnDay)) loaded.wildlifeSpawnDay = Math.floor((loaded.minutes || 0) / 1440);
  loaded.buildings.forEach(building => { building.builtAt = 0; building.upgradedAt = 0; });
  loaded.buildings.forEach(building => { if (!building.mapId) building.mapId = 'city'; });
  loaded.buildings.filter(building => building.type === 'mine').forEach(building => {
    if (!METAL_DEPOSIT_RANKS.some(rank => rank.id === building.depositRank)) building.depositRank = (building.mapSet || loaded.mapSet) === 2 ? 'IV' : 'II';
  });
  loaded.buildings.filter(building => building.type === 'blacksmith').forEach(building => {
    if (!BLACKSMITH_RECIPES.some(recipe => recipe.id === building.produce && recipe.minLevel <= (building.level || 0) + 1)) building.produce = 'iron';
  });
  if (!data.food) loaded.food = { ...emptyFood(), wheat: data.grain || 0 };
  loaded.food = { ...emptyFood(), ...(loaded.food || {}) };
  loaded.diet = { ...defaults.diet, ...(loaded.diet || {}) };
  delete loaded.testMode;
  delete loaded.stash;
  if (loaded.food.flour == null) loaded.food.flour = 0;
  if (loaded.diet && loaded.diet.flour == null) loaded.diet.flour = true;
  ['bread', 'cheese', 'quiche'].forEach(id => {
    if (loaded.food[id] == null) loaded.food[id] = 0;
    if (loaded.diet && loaded.diet[id] == null) loaded.diet[id] = true;
  });
  if (!Array.isArray(loaded.items)) loaded.items = [];
  if (!Array.isArray(loaded.bandits)) loaded.bandits = [];
  // Saves do Capítulo 1 feitos antes da história dos goblins: recebem os covis novos (fora da estrada).
  // O Covil de lobos e o primeiro acampamento mantêm o estado se já tinham caído; o Ninho aparece se a
  // história já passou dos acampamentos.
  const chapterOne = loaded.campaignChapter === 1 ? CAMPAIGN_CHAPTERS[0] : null;
  if (chapterOne?.lairs && !(loaded.lairs || []).some(lair => lair.id === 'goblin-den-l1b')) {
    const old = new Map((loaded.lairs || []).map(lair => [lair.id, lair]));
    loaded.lairs = chapterLairs(chapterOne, loaded.minutes).map(lair => {
      const before = old.get(lair.id);
      return before?.destroyed ? { ...lair, active: false, destroyed: true } : lair;
    });
    const nest = loaded.lairs.find(lair => lair.id === 'goblin-den-l2');
    if ((loaded.goalStep || 0) >= 5 && nest && !nest.destroyed) { nest.active = true; nest.nextSpawnAt = loaded.minutes + 120; }
  }
  (loaded.lairs || []).filter(isGoblinNest).forEach(lair => { lair.art = GOBLIN_NEST_ART; });
  // Capítulo 1 ganhou missões de três etapas: saves antigos recomeçam a lista, e o que já foi feito
  // (construções, covis caídos) é marcado de novo sozinho logo no primeiro segundo.
  if (loaded.campaignChapter === 1 && loaded.missionsVersion !== 2) { loaded.goalStep = 0; loaded.goalSubStep = 0; loaded.missionsVersion = 2; loaded.won = false; }
  (loaded.lairs || []).filter(lair => lair.active && ['wolf-den', 'goblin-den', 'troll-den'].includes(lair.kind)).forEach(lair => {
    if (!Number.isFinite(lair.nextSpawnAt)) lair.nextSpawnAt = loaded.minutes + 2880;
  });
  if (data.nextRaidAt == null) loaded.nextRaidAt = loaded.minutes + RAID_EVERY;
  loaded.bandits.forEach(bandit => {
    bandit.route = []; bandit.finalPoint = null;
    if (isWildlife(bandit)) { bandit.mapId = 'city'; bandit.mapSet = loaded.mapSet || 1; }
  });
  loaded.wildMeatPiles.forEach(pile => {
    if ((pile.mapId || 'wilds') === 'wilds') pile.mapSet = loaded.mapSet || 1;
  });
  if (!Number.isFinite(loaded.taxPercent)) loaded.taxPercent = 5;
  if (loaded.stone == null) loaded.stone = 0;
  if (!Number.isFinite(loaded.marble)) loaded.marble = 0;
  if (loaded.metal == null) loaded.metal = 0;
  if (loaded.favor == null) loaded.favor = 50;
  if (!Array.isArray(loaded.demands)) loaded.demands = [];
  if (!Array.isArray(loaded.bounties)) loaded.bounties = [];
  if (loaded.bountyAmount == null) loaded.bountyAmount = 25;
  loaded.placingBounty = false;
  if (loaded.nextDemandAt == null) loaded.nextDemandAt = loaded.minutes + 600;
  loaded.taxPercent = Math.max(0, Math.min(TAX_MAX, loaded.taxPercent));
  if (loaded.tavernTab == null) loaded.tavernTab = 0;
  // Saves de antes dos objetivos em sequência: quem já tinha vencido fica com todos cumpridos.
  if (data.goalStep == null) loaded.goalStep = loaded.won ? SCENARIO_GOALS.length : 0;
  loaded.nextBuildingId = Math.max(loaded.nextBuildingId || 1, ...loaded.buildings.map(building => building.site + 1));
  if (loaded.tab === 'contracts') loaded.tab = 'build';
  loaded.workers.forEach(worker => {
    worker.workplace = worker.workplace == null ? null : loaded.buildings.find(building => building.site === worker.workplace) || null;
  });
  // Saves antigos marcavam todos os heróis recrutados por uma guilda como moradores dela.
  // Mantém um por guilda e transfere os demais para camas disponíveis, sem apagar personagens.
  loaded.buildings.filter(building => isDone(building) && BUILDINGS.some(item => item.id === building.type && item.heroClass)).forEach(guild => {
    const residents = loaded.heroes.filter(hero => hero.alive && hero.guildSite === guild.site);
    residents.slice(1).forEach(hero => {
      hero.recruitedFromSite = guild.site;
      hero.guildSite = null;
      const lodging = loaded.buildings.find(building => isDone(building) && (
        (building.type === 'hotel' && loaded.heroes.filter(other => other.alive && other.homeSite === building.site).length < 4)
        || (building.type === 'tavern' && !loaded.heroes.some(other => other.alive && other.homeSite === building.site))));
      hero.homeSite = lodging?.site ?? null;
    });
  });
  loaded.heroes.filter(hero => hero.alive && hero.guildSite != null
    && !loaded.buildings.some(building => building.site === hero.guildSite && BUILDINGS.some(item => item.id === building.type && item.heroClass)))
    .forEach(hero => {
      hero.recruitedFromSite = hero.recruitedFromSite ?? hero.guildSite;
      hero.guildSite = null;
      if (hero.homeSite == null) {
        const lodging = loaded.buildings.find(building => isDone(building) && (
          (building.type === 'hotel' && loaded.heroes.filter(other => other.alive && other.homeSite === building.site).length < 4)
          || (building.type === 'tavern' && !loaded.heroes.some(other => other.alive && other.homeSite === building.site))));
        hero.homeSite = lodging?.site ?? null;
      }
    });
  [...loaded.heroes, ...loaded.workers].forEach(actor => { actor.route = []; actor.goal = null; actor.wait = 0; actor.finalPoint = null; });
  loaded.selectedBuild = null;
  loaded.movingSite = null;
  loaded.selectedSite = null;
  loaded.selectedActor = null;
  return loaded;
}

function writeSave(slot) {
  if (!slot || state.gameOver) return false;
  const ok = writeStore(SAVE_KEY(slot), { version: 1, savedAt: Date.now(), state: serializeState() });
  if (ok) game.lastSaved = Date.now();
  return ok;
}

function deleteSave(slot) {
  try { localStorage.removeItem(SAVE_KEY(slot)); } catch {}
}

const pad2 = n => String(n).padStart(2, '0');
function formatPlayTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return h ? `${h} h ${pad2(m)} min` : `${m} min`;
}

function describeSave(record) {
  const s = record.state;
  return {
    day: Math.floor(s.minutes / 1440) + 1,
    clock: `${pad2(Math.floor(s.minutes / 60) % 24)}:${pad2(s.minutes % 60)}`,
    gold: format(s.gold),
    buildings: s.buildings.length,
    heroes: s.heroes.filter(hero => hero.alive).length,
    played: formatPlayTime(s.playSeconds || 0),
    savedAt: new Date(record.savedAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }),
  };
}

function saveCard(slot, record, latest = false) {
  if (!record) return `<div class="save-head"><b>Slot ${slot}</b><span>Vazio</span></div><p class="save-empty">Nenhuma herança registrada. Ainda.</p>`;
  const d = describeSave(record);
  return `<div class="save-head"><b>Slot ${slot}</b>${latest ? '<span class="save-latest">ÚLTIMO SAVE</span>' : ''}<span>${d.savedAt}</span></div>
    <div class="save-title">${heirById(record.state.heir) ? `${heirById(record.state.heir).name} · ` : ''}Vale do Luto · Cenário 01</div>
    <dl class="save-stats"><div><dt>Dia</dt><dd>${d.day} · ${d.clock}</dd></div><div><dt>Ouro</dt><dd>${d.gold}</dd></div><div><dt>Construções</dt><dd>${d.buildings}</dd></div><div><dt>Heróis</dt><dd>${d.heroes}</dd></div><div><dt>Tempo de jogo</dt><dd>${d.played}</dd></div></dl>`;
}

// Aplica o jogo escolhido na tela e começa a rodar.
function startGame(newState, slot) {
  wildlifeHerdChecked = false;
  selectedLairId = null;
  state = newState;
  manorPlacement = null;
  manorRoomSelected = 'hall';
  state.speed = [1, 2, 3].includes(Number(state.speed)) ? Number(state.speed) : 1;
  currentMapSet = isTropicalOneMap(state.campaignMap) || state.mapSet === 'tropicalone' ? 'tropicalone' : (state.mapSet === 2 ? 2 : 1);
  ensureFarmWorkers();
  game.slot = slot;
  mapArt = isSingleMap() ? (state.campaignMap === 'tropicalone-happy' ? 9 : 8) : (state.campaignChapter ? (currentMapSet === 2 ? 2 : 1) : ({ 2: 3, 3: 4, 4: 5, 5: 6, 6: 7 }[state.freeMap] || 1));
  applyMapDimensions();
  worldScenario = loadScenario(state.scenario || 1);
  migrateLegacyExtractionSites();
  initializeForest();
  state.buildings.filter(building => building.type === 'mine' && building.resourcePlaceId).forEach(building => {
    const deposit = depositForPit(building);
    if (!building.selectedSeamId) building.selectedSeamId = deposit?.seams.find(seam => seam.mineral === 'iron' && seam.access === 'shallow')?.id || deposit?.seams[0]?.id || null;
    if (!Number.isFinite(building.stockGrams)) building.stockGrams = 0;
    if (!Number.isFinite(building.level)) building.level = 0;
  });
  state.buildings.filter(building => building.type === 'quarry' && building.resourcePlaceId).forEach(building => {
    const deposit = stoneDepositForPit(building);
    if (!building.quarryFaceId) building.quarryFaceId = deposit?.faces[0]?.id || null;
    if (!QUARRY_ORDERS.some(order => order.id === building.quarryOrder)) building.quarryOrder = 'rubble';
    quarryInventory(building);
    if (!Number.isFinite(building.stockStone)) building.stockStone = 0;
    if (!Number.isFinite(building.stockMarble)) building.stockMarble = 0;
    if (!Number.isFinite(building.level)) building.level = 0;
    if (building.loadingPad && !building.loadingPad.pieceId && building.loadingPad.id) {
      building.loadingPad = { pieceId: building.loadingPad.id, cargoId: building.loadingPad.cargoId || building.loadingPad.id, state: 'separated-on-pad', location: 'quarry-loading-pad' };
    }
    if (building.level >= 1) {
      building.derrick ||= { capacityKg: 160, shared: true };
      building.sharedCart ||= { capacityKg: 160, route: 'quarry-city', cargoId: null, cargo: null, tripRemaining: 0 };
      building.sharedCart.capacityKg ||= 160;
      building.sharedCart.cargoId ||= building.sharedCart.cargo?.id || null;
    }
  });
  $('#hero-layer').replaceChildren();
  $('#hero-layer-behind')?.replaceChildren();
  switchMap('city');
  $('#map-scene').style.setProperty('--mill-spin-duration', `${8 / state.speed}s`);
  updateClockSpeedUI();
  $$('.tab').forEach(tab => { const active = tab.dataset.tab === state.tab; tab.classList.toggle('active', active); tab.setAttribute('aria-selected', String(active)); });
  camera.zoom = Math.min(ZOOM_LEVELS.length - 1, Math.max(0, options.startZoom));
  $$('.zoom-btn').forEach(button => { const active = Number(button.dataset.zoom) === camera.zoom; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
  closeMenu();
  sizeWorld();
  homeCamera();
  if (mapArt === 5 && currentMap === 'city') { camera.y = 1; renderCamera(); }
  window.Monarch?.reset();
  renderSites(); renderHeroes(); renderPanel(); updateHud();
  renderPlaces();
  writeSave(slot);
  game.running = true;
  setMusic('game');
}

// Covis próprios do capítulo, com o primeiro bicho de cada um contado a partir de agora.
const chapterLairs = (definition, minutes) => definition.lairs.map(lair => ({ ...lair, ...(lair.nextSpawnAt != null ? { nextSpawnAt: minutes + lair.nextSpawnAt } : {}) }));

function campaignState(chapter, heir, previous, campaignMap = 'gptropic') {
  const definition = CAMPAIGN_CHAPTERS[chapter - 1];
  const fresh = newGameState(heir);
  fresh.campaignChapter = chapter;
  fresh.campaignMap = isTropicalOneMap(campaignMap) ? campaignMap : 'gptropic';
  fresh.mapSet = isTropicalOneMap(fresh.campaignMap) ? 'tropicalone' : definition.mapSet;
  fresh.gold = definition.gold;
  if (isTropicalOneMap(fresh.campaignMap)) {
    fresh.lairs = chapterLairs({ lairs: TROPICALONE_LAIRS }, fresh.minutes);
  } else if (definition.lairs) {
    fresh.lairs = chapterLairs(definition, fresh.minutes);
  }
  fresh.lairs = fresh.lairs.filter(lair => !['corrosive-slime-den', 'giant-spider-den'].includes(lair.kind));
  fresh.lairs.push(corrosiveSlimeDen(fresh.mapSet, fresh.minutes), giantSpiderDen(fresh.mapSet, fresh.minutes));
  fresh.missionsVersion = 2;
  fresh.goalSubStep = 0;
  if (previous) {
    const offset = previous.minutes + definition.gap() - fresh.minutes;
    fresh.minutes += offset;
    fresh.nextRaidAt += offset;
    fresh.nextDemandAt += offset;
    fresh.wildlifeSpawnDay = Math.floor(fresh.minutes / 1440) - 1;
    for (const lair of fresh.lairs) if (lair.nextSpawnAt != null) lair.nextSpawnAt += offset;
    for (const key of ['heirLevel', 'heirXp', 'heirAttributePoints', 'heirAttributes', 'speed', 'playSeconds']) fresh[key] = previous[key];
    fresh.equipment.monarch = previous.equipment.monarch;
    const carriedGear = new Set([...previous.retinue.servants, ...previous.retinue.protectors].flatMap(actor => Object.values(actor.gear || {})));
    fresh.craftedWeapons = (previous.craftedWeapons || []).filter(weapon => carriedGear.has(weapon.id));
    fresh.nextWeaponId = previous.nextWeaponId;
    const relocate = actor => {
      const { homeSite, guildSite, recruitedFromSite, buildSite, jobSite, route, finalPoint, bountyId, target, ...profile } = actor;
      return { ...profile,
        x: MANOR_DOOR.x, y: MANOR_DOOR.y, home: 'manor', mapId: 'city', workTrip: false };
    };
    fresh.workers = previous.retinue.servants.map(relocate);
    fresh.heroes = previous.retinue.protectors.map(relocate);
    if (fresh.heroes.length > MANOR_HERO_SLOTS) {
      const site = fresh.nextBuildingId++;
      fresh.buildings.push({ site, type: 'tavern', x: MANOR_DOOR.x + 8, y: MANOR_DOOR.y, mapSet: fresh.mapSet });
      fresh.heroes[MANOR_HERO_SLOTS].home = null;
      fresh.heroes[MANOR_HERO_SLOTS].homeSite = site;
    }
  }
  for (const actor of [...fresh.workers, ...fresh.heroes]) {
    actor.mapSet = fresh.mapSet;
    if (isTropicalOneMap(fresh.campaignMap)) {
      actor.x = MANOR_DOOR.x;
      actor.y = MANOR_DOOR.y;
      actor.mapId = 'city';
    }
  }
  for (const lair of fresh.lairs) lair.mapSet ||= fresh.mapSet;
  return fresh;
}

function openCampaignResult() {
  menu.stack = [];
  showScreen(state.retinue || !CAMPAIGN_CHAPTERS[state.campaignChapter] ? 'retinueDone' : 'scenarioEnd', { servants: [], protectors: [] });
}

function newGame(slot, heir, campaign = false, freeMap = 1, campaignMap = 'gptropic') {
  const fresh = campaign ? campaignState(1, heir, null, campaignMap) : newGameState(heir);
  if (!campaign) fresh.freeMap = [2, 3, 4, 5, 6].includes(freeMap) ? freeMap : 1;
  else fresh.campaignMap = isTropicalOneMap(campaignMap) ? campaignMap : 'gptropic';
  grantStartingStock(fresh);
  startGame(fresh, slot);
  say('A herança é sua. Os credores já foram avisados.');
}

function loadGame(slot) {
  const record = readSave(slot);
  if (!record) return;
  startGame(hydrateState(record.state), slot);
  if (state.campaignChapter && state.won) openCampaignResult();
  say(`Bem-vindo de volta. Dia ${Math.floor(state.minutes / 1440) + 1}. A fazenda continua horrível.`);
}

function setStartingStock(on) {
  debug.startingStock = on ? 'full' : 'standard';
  writeStore(DEBUG_KEY, debug);
  if (game.slot) { grantStartingStock(state); updateHud(); }
}

function applyOptions() {
  document.body.classList.toggle('names-always', options.names === 'always');
  // Árvores na frente do mapa: o botão ÁRVORES liga e desliga; a escolha fica salva neste navegador.
  document.body.classList.toggle('hide-trees', options.trees === 0);
  const treesButton = $('#trees-toggle');
  if (treesButton) { treesButton.setAttribute('aria-pressed', String(options.trees !== 0)); treesButton.title = options.trees === 0 ? 'Mostrar as árvores' : 'Esconder as árvores'; }
  document.documentElement.style.setProperty('--mill-sails-image', `url('${buildingImage('mill-sails')}')`);
  syncMusic();
}

// Música: tema principal nas telas de entrada; durante o jogo, as faixas do Ciclo 01 tocam uma depois da outra.
// O navegador só deixa tocar depois do primeiro clique ou tecla; até lá a música espera.
const MUSIC = {
  title: ['Music/MainTheme/LANDR-Dragonomicon i - usesuno.com-Balanced-Medium.mp3'],
  game: [
    'Music/Cycle01/LANDR-Connard The Barbarian 18 - usesuno.com-Balanced-Medium.mp3',
    'Music/Cycle01/LANDR-Connard The Barbarian 18 - usesuno.com (1)-Balanced-Medium.mp3',
  ],
};
const MUSIC_VOLUME = 0.45;
const MUSIC_FADE_MS = 900;
const music = { audio: new Audio(), mode: null, index: 0, fade: 0 };
music.audio.preload = 'auto';
music.audio.addEventListener('ended', () => {
  const list = MUSIC[music.mode];
  if (!list) return;
  music.index = (music.index + 1) % list.length;
  music.audio.src = encodeURI(list[music.index]);
  syncMusic();
});

function fadeMusic(target, done) {
  cancelAnimationFrame(music.fade);
  const audio = music.audio;
  const from = audio.volume;
  const start = performance.now();
  const step = now => {
    const t = Math.min(1, (now - start) / MUSIC_FADE_MS);
    audio.volume = Math.min(1, Math.max(0, from + (target - from) * t));
    if (t < 1) music.fade = requestAnimationFrame(step); else done?.();
  };
  music.fade = requestAnimationFrame(step);
}

// Troca a trilha: 'title' nas telas de entrada, 'game' com uma partida aberta.
function setMusic(mode) {
  if (music.mode === mode) return;
  music.mode = mode;
  music.index = 0;
  cancelAnimationFrame(music.fade);
  music.audio.src = encodeURI(MUSIC[mode][0]);
  music.audio.volume = 0;
  syncMusic();
}

// Toca ou para conforme a opção de som e atualiza o botão de música.
function syncMusic() {
  const on = options.sound === 1;
  $$('[data-music-toggle]').forEach(button => {
    button.classList.toggle('off', !on);
    button.setAttribute('aria-pressed', String(on));
    button.title = on ? 'Música: ligada' : 'Música: desligada';
    button.setAttribute('aria-label', on ? 'Desligar música' : 'Ligar música');
  });
  if (!music.mode || !music.audio.src) return;
  if (!on) { fadeMusic(0, () => music.audio.pause()); return; }
  const playing = music.audio.play();
  playing?.then(() => fadeMusic(MUSIC_VOLUME)).catch(() => {});
}

function toggleMusic() {
  options.sound = options.sound === 1 ? 0 : 1;
  writeStore(OPTIONS_KEY, options);
  syncMusic();
  if (menu.stack[menu.stack.length - 1]?.name === 'options') renderMenu();
}

function initMusic() {
  $$('[data-music-toggle]').forEach(button => button.addEventListener('click', event => { event.stopPropagation(); toggleMusic(); }));
  // Primeiro clique ou tecla da página libera o áudio no navegador.
  const unlock = () => { if (options.sound === 1 && music.audio.paused) syncMusic(); };
  ['pointerdown', 'keydown'].forEach(type => document.addEventListener(type, unlock, true));
}

const menu = { stack: [], pending: null };


function segmented(name, value, choices) {
  return `<div class="segmented" role="group">${choices.map(([v, label]) => `<button type="button" data-set="${name}" data-value="${v}" class="${String(v) === String(value) ? 'active' : ''}" aria-pressed="${String(v) === String(value)}">${label}</button>`).join('')}</div>`;
}

const menuMode = () => (game.slot ? 'is-pause' : 'is-title');

const titleLine = 'Dizem que a primeira noite é mais difícil. Dizem muitas coisas.';

function ago(ts) {
  const m = Math.round((Date.now() - ts) / 60000);
  if (m < 1) return 'agora há pouco';
  if (m < 60) return `há ${m} min`;
  const h = Math.round(m / 60);
  return h < 24 ? `há ${h} h` : `há ${Math.round(h / 24)} dias`;
}

function slotSummary(record) {
  const d = describeSave(record);
  return `Dia ${d.day}, ${d.clock} · ${d.gold} de ouro · ${d.heroes} ${d.heroes === 1 ? 'herói' : 'heróis'} · salvo ${ago(record.savedAt)}`;
}

function economySnapshot(source) {
  const workers = (source.workers || []).filter(worker => worker.alive);
  const buildings = (source.buildings || []).filter(isDone);
  const produced = Object.fromEntries(FOOD_TYPES.map(food => [food.id, 0]));
  buildings.forEach(building => {
    if (building.type === 'farm') { produced[farmFoodId(building)] += farmOutput(building); const secondary = farmType(building.produce).secondary; if (secondary) produced[secondary] += farmSecondaryRate(building); }
    if (building.type === 'mill') produced.flour += millRate(building);
    if (building.type === 'bakery') produced[bakeryActiveRecipe(building).id] += bakeRate(building);
    if (building.type === 'butcher') produced[butcherActiveRecipe(building).id] += butcherRate(building);
  });
  const ration = RATIONS[source.ration ?? 2] || RATIONS[2];
  const consumption = workers.length * WORKER_UPKEEP * ration.mult;
  const woodRate = buildings.filter(building => building.type === 'lumber').reduce((sum, camp) => {
    const crew = workers.filter(worker => worker.buildSite == null && (worker.workplace?.site ?? worker.workplace) === camp.site).length;
    return sum + LUMBER_RATE[Math.min(3, crew)];
  }, 0);
  const workerTax = workers.length * wageTax(source.taxPercent ?? 5);
  const wages = workers.length * WORKER_WAGE;
  const food = source.food || {};
  const stock = FOOD_TYPES.reduce((sum, item) => sum + (food[item.id] || 0), 0);
  const capacity = MANOR_STORAGE + buildings.filter(building => building.type === 'depot').reduce((sum, depot) => sum + STORAGE_LEVELS[depot.level || 0].cap, 0);
  // Em provisões (pão). A padaria não soma: o que ela assa alimenta o mesmo que os ingredientes que gasta.
  const edible = FOOD_TYPES.filter(item => !item.raw && !item.baked).reduce((sum, item) => sum + produced[item.id] * item.feeds, 0);
  return { source, workers: workers.length, buildings: buildings.length, produced, edible, consumption, woodRate, workerTax, wages, stock, capacity };
}

const economyRate = value => `${value.toFixed(2).replace('.', ',')}`;

// ==========================================================================
// Como jogar: manual com as regras e as fórmulas do jogo. Os números saem das mesmas
// constantes que o jogo usa, então o manual acompanha qualquer ajuste de balanço.
// ==========================================================================
const hn = value => Number(value).toLocaleString('pt-BR', { maximumFractionDigits: 3 });
const howTable = (head, rows) => `<div class="howto-table-wrap"><table class="howto-table"><thead><tr>${head.map(cell => `<th>${cell}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map((cell, i) => i ? `<td>${cell}</td>` : `<th>${cell}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const howFormula = text => `<p class="howto-formula">${text}</p>`;
const HOWTO = [
  { title: 'Começo', html: () => `
    <h3>O objetivo</h3>
    <p>O painel de objetivo mostra o que fazer agora e o progresso atual.</p>
    <h3>O que você recebe</h3>
    <p>240 de ouro, 200 de madeira, 200 de pedra, 40 de farinha e 18 de alho. O casarão vem com um casal de camponeses e um Warrior Valente. O casarão guarda ${MANOR_STORAGE} unidades de comida e itens.</p>
    <h3>Você não manda em ninguém</h3>
    <p>Camponeses trabalham sozinhos onde houver trabalho. Heróis decidem tudo: quando lutar, beber, comprar e aceitar recompensas. Você só constrói, ajusta imposto e ração, oferece recompensas e lança magias.</p>
    <h3>Construir</h3>
    <ul>
      <li>Escolha a carta na aba <b>Construir</b>: a prévia fica dourada onde dá e vermelha onde não dá. Toque no mapa para erguer. <b>Esc</b>, botão direito ou tocar de novo na carta cancela.</li>
      <li>Não dá para construir na borda do mapa nem encostado em outra construção (distância mínima de ${hn(BUILD_SPACING)}).</li>
      <li>Ouro, madeira e pedra saem na hora. Depois a construção vira <b>obra</b>: um camponês livre vai até lá e trabalha. Sem camponês livre, a obra espera.</li>
      <li>Toque numa construção pronta para ver o que ela faz, melhorar, <b>mudar de lugar</b> (de graça) ou <b>demolir</b> (sem reembolso).</li>
    </ul>` },
  { title: 'Metais', html: () => `
    <h3>Veios e postos</h3>
    <p>Cada marcador de metal mantém seus próprios veios e reservas. Selecione um veio no posto; no nível 1, trabalhe veios rasos. O nível 2 libera quatro trabalhadores, cargas de 40 kg e veios profundos. Mais de um posto pode retirar rocha do mesmo depósito compartilhado.</p>
    ${howTable(['Perfil', 'Hematita', 'Malaquita', 'Galena argentífera', 'Quartzo aurífero'], ['II', 'III', 'IV', 'V'].map((id, i) => { const rank = SEAM_PROFILE[id]; return [`${['Comum', 'Bom', 'Rico', 'Excepcional'][i]}`, `${rank.iron[1]} kg`, `${rank.copper[1]} kg · ${rank.copper[0] * 100}%`, `${rank.silver[1]} kg · ${rank.silver[0] * 100}%`, `${rank.gold[1]} kg · ${rank.gold[0] * 100}%`]; }))}
    <p>O minério chega à City como rocha bruta. Carvão vegetal: 10 kg de madeira → 2 kg de carvão em 60 minutos de trabalho.</p>
    <h3>Blacksmith · receitas de referência</h3>
    ${howTable(['Operação', 'Entrada', 'Saída', 'Carvão', 'Trabalho', 'Nível'], BLACKSMITH_RECIPES.map(recipe => [recipe.name, `${Object.entries(recipe.needs).map(([id, qty]) => `${formatMass(qty)} ${workshopName(id)}`).join(' + ')}`, `${Object.entries(recipe.makes).map(([id, qty]) => `${WORKSHOP_NAMES[id] ? `${formatMass(qty)} ${workshopName(id)}` : formatMetalAmount(id, qty)}`).join(' + ')}`, `${formatMass(recipe.fuel)} kg`, `${recipe.work} min`, recipe.minLevel]))}
    <p>Cassiterita já tem um veio garantido no primeiro posto das Wilds. O cobre nativo e os fragmentos de meteorito passam por preparação; o cobre arsenical vem de um veio regional próprio. Cada carga mantém a origem e o teor, e ferramentas só alteram ritmo e desgaste.</p>
    <h3>Armas e manutenção</h3>
    <p>No inspetor do Blacksmith na City, escolha o padrão e depois o metal ou construção. A prévia mostra custo, estoque que falta, bônus do padrão, durabilidade estrutural e desgaste do gume. A ordem reserva metal e madeira, entra na fila após a receita em andamento e entrega a peça ao inventário do casarão. Abra a ficha de um herói para equipar uma arma forjada compatível. O Blacksmith repara separadamente estrutura e gume: cada reparo usa 0,25 kg do material daquela parte; cancelar devolve os insumos reservados.</p>
    <p>Bronze: 4 kg de cobre + 1 kg de estanho → 5 kg. Aço de cadinho: 4 kg de ferro trabalhado + 1 kg de carvão → 3 kg. Machados de corpo de ferro com gume de aço guardam os dois materiais e permitem reparar cada parte com o estoque correspondente.</p>` },
  { title: 'Tempo', html: () => `
    <h3>Relógio</h3>
    <p>Na velocidade <b>1×</b>, cada segundo real é um minuto de jogo. Em <b>2×</b> e <b>3×</b> tudo anda duas ou três vezes mais rápido: produção, obras, fome, viagens. Todo valor "por segundo" deste manual é na velocidade 1×.</p>
    ${howTable(['Unidade', 'Duração'], [['1 hora de jogo', '1 minuto real (a 1×)'], ['1 dia', '24 minutos reais (a 1×)'], ['1 semana', `${DAYS_PER_WEEK} dias`], ['1 mês', `${WEEKS_PER_MONTH} semanas (${DAYS_PER_MONTH} dias)`], ['1 ano', `${MONTHS_PER_YEAR} meses (${DAYS_PER_YEAR} dias)`]])}
    <p>Períodos: madrugada (0h–6h), manhã (6h–12h), tarde (12h–18h) e noite (18h–24h). O jogo começa às 6h20 do dia 1.</p>
    <h3>O que acontece em cada hora certa</h3>
    <ul>
      <li><b>Toda hora:</b> heróis e camponeses livres podem passar no Arsenal; tributos e recompensas são conferidos.</li>
      <li><b>Meia-noite:</b> impostos, depois salários. O herdeiro ganha 40 de experiência.</li>
      <li><b>Meia-noite do 7º dia:</b> a felicidade muda.</li>
      <li><b>Virada do ano:</b> o herdeiro faz aniversário. A cada 25 anos ele muda de fase e o retrato mostra a corrupção de Ember.</li>
    </ul>
    <h3>Controles</h3>
    <ul>
      <li>Arraste o mapa com mouse ou toque; a roda do mouse e as setas do teclado também movem a câmera.</li>
      <li>Zoom 1, 2, 3 e 4: ampla (100%), normal (130%), próxima (160%) e muito próxima (200%). O botão <b>WILDS</b> alterna entre City e Wilds.</li>
      <li><b>Esc</b> ou <b>MENU</b> pausa. <b>FICHA</b> abre a ficha do herdeiro. Mensagens ficam na tela até você clicar.</li>
      <li>Salvar sozinho (Opções) grava a cada 1, 3 ou 5 minutos e quando a página fecha.</li>
    </ul>` },
  { title: 'Construções', html: () => `
    <h3>Custo e vida</h3>
    ${howTable(['Construção', 'Ouro', 'Madeira', 'Pedra', 'Vida'], BUILDINGS.map(building => [building.name, building.cost, building.wood, buildingStoneCost(building), BASE_HP[building.id] ?? GUILD_HP]))}
    ${howFormula(`Vida máxima = vida base × (1 + 0,5 × nível da melhoria)`)}
    <h3>Obra</h3>
    <p>Toda construção e toda melhoria precisa de ${BUILD_TIME} de trabalho de um camponês no local (2 minutos reais a 1×, sem bônus). Pedreiros são chamados primeiro, depois quem não tem profissão.</p>
    ${howFormula(`Avanço por segundo = 1 + Construção/100 + bônus de obra do equipamento`)}
    <h3>Melhorias</h3>
    ${howTable(['Melhoria', 'Ouro', 'Madeira', 'Pedra', 'Efeito'], [
      ['Fazenda, moinho, padaria, açougue ou laboratório, nível 2', PRODUCER_LEVELS[1].gold, PRODUCER_LEVELS[1].wood, PRODUCER_LEVELS[1].stone, 'produz mais'],
      ['Fazenda, moinho, padaria, açougue ou laboratório, nível 3', PRODUCER_LEVELS[2].gold, PRODUCER_LEVELS[2].wood, PRODUCER_LEVELS[2].stone, 'produz mais'],
      ['Centro de Cobrança, nível 2', PRODUCER_LEVELS[1].gold, PRODUCER_LEVELS[1].wood, PRODUCER_LEVELS[1].stone, 'mais cobradores'],
      ['Centro de Cobrança, nível 3', PRODUCER_LEVELS[2].gold, PRODUCER_LEVELS[2].wood, PRODUCER_LEVELS[2].stone, 'mais cobradores'],
      ['Mercado, nível 2', PRODUCER_LEVELS[1].gold, PRODUCER_LEVELS[1].wood, MARKET_STONE[1], '150 vagas'],
      ['Mercado, nível 3', PRODUCER_LEVELS[2].gold, PRODUCER_LEVELS[2].wood, MARKET_STONE[2], '200 vagas'],
      ...['Marcenaria de armas', 'Oficina de cerco'].flatMap((name, i) => {
        const type = i === 0 ? 'woodworking' : 'siegeWorks';
        return MILITARY_INDUSTRIES[type].levels.slice(1).map((level, j) => [`${name}, nível ${j + 2}`, level.gold, level.wood, level.stone, 'amplia equipe e capacidade']);
      }),
      ['Casebre Grande', HUT_UPGRADE.gold, HUT_UPGRADE.wood, HUT_UPGRADE.stone, '+3 vagas (5 no total)'],
      ...STORAGE_LEVELS.slice(1).map(level => [`Depósito para ${level.cap}`, level.gold, level.wood, level.stone, `guarda ${level.cap}`]),
      ['Guilda, nível 2', GUILD_UPGRADES[0].gold, GUILD_UPGRADES[0].wood, GUILD_UPGRADES[0].stone, 'melhora a guilda'],
      ['Guilda, nível 3', GUILD_UPGRADES[1].gold, GUILD_UPGRADES[1].wood, GUILD_UPGRADES[1].stone, 'especialização'],
      ['MoonWarden, nível 2', GUILD_UPGRADES[0].gold, GUILD_UPGRADES[0].wood, GUILD_UPGRADES[0].stone, 'morador vira lobisomem de machado e escudo'],
      ['MoonWarden, nível 3', GUILD_UPGRADES[1].gold, GUILD_UPGRADES[1].wood, GUILD_UPGRADES[1].stone, 'morador vira Grande Lobo'],
      ['Vanguards, nível 2', GUILD_UPGRADES[0].gold, GUILD_UPGRADES[0].wood, GUILD_UPGRADES[0].stone, 'escolha Swordsmaster ou WarBringer para o morador'],
      ...ARMORY_LEVELS.slice(1).map((level, i) => [`Arsenal, nível ${i + 2}`, level.gold, level.wood, level.stone, `vende até tier ${level.tierCap}`]),
    ])}
    <h3>Dano e conserto</h3>
    <p>Construção com a vida zerada vira <b>ruína</b> e para de funcionar. Os camponeses consertam sozinhos, pedreiros primeiro.</p>
    ${howFormula(`Conserto por segundo = ${REPAIR_RATE} × (1 + Construção/100 + bônus de obra)`)}` },
  { title: 'Comida', html: () => `
    <h3>Fazendas</h3>
    <p>Cada fazenda produz um alimento. Dá para trocar a produção a qualquer hora. A colheita fica na fazenda (até ${FARM_STOCK_CAP}) até um camponês levar ao casarão ou ao Depósito mais perto.</p>
    ${howTable(['Fazenda', 'Nível 1', 'Nível 2', 'Nível 3'], FARM_TYPES.map(type => [type.name, ...type.grain.map(value => `${hn(value * FARM_OUTPUT_MULTIPLIER)}/s`)]))}
    ${howFormula(`Produção = valor da tabela × (1 + bônus da equipe)<br>Bônus da equipe = soma, de quem trabalha ali, de (bônus de trabalho do equipamento + habilidade do ofício/200)`)}
    <h3>Moinho</h3>
    <p>Trigo cru não alimenta ninguém. O moinho mói trigo em farinha, 1 para 1: o camponês busca trigo no depósito e leva a farinha de volta. Moagem por nível: ${MILL_RATE.map(value => `${hn(value)}/s`).join(', ')}, com o mesmo bônus da equipe.</p>
    <h3>Padaria</h3>
    <p>Você escolhe uma receita no painel da padaria. O padeiro busca cada ingrediente no depósito, respeitando as quantidades da receita, e transporta o produto pronto de volta. As receitas mostram os ingredientes por lote, o rendimento e o nível de desbloqueio. Lotes por segundo: ${BAKE_RATE.map(value => `${hn(value)}/s`).join(', ')}. A habilidade <b>Culinária</b> melhora a produção.</p>
    <p>Consulte <b>Receitas: padaria</b> para os lotes e desbloqueios.</p>
    <h3>Açougue</h3>
    <p>O Galinheiro produz ovos e frango; a fazenda de leite produz leite e carne de vaca. Cada carne animal sai a ${hn(FARM_ANIMAL_RATE)}× a taxa normal da fazenda. A fazenda de Suínos entrega matéria-prima ao açougue. O açougue combina carnes, pesca e hortaliças em receitas por lote, busca insumos e entrega a produção no depósito. Lotes por segundo por nível: ${BUTCHER_RATE.map(value => `${hn(value)}/s`).join(', ')}.</p>
    <p>Consulte <b>Receitas: açougue</b> para os lotes e desbloqueios.</p>
    <h3>Pesca</h3>
    <p>Cada ponto de pesca começa com ${FISHING_START} peixes, recupera ${FISHING_RECOVERY} por hora e acumula até ${FISHING_CAP}. O pescador procura outro ponto da mesma região quando o seu acaba, leva as trutas ao depósito e melhora com a habilidade Pesca. Taxa base: ${hn(FISHING_RATE)} por segundo.</p>
    <h3>Caça nas Wilds</h3>
    <p>Javalis e alces aparecem em quantidade variável a cada dia (às vezes nenhum). Camponeses com a profissão Caçador e arqueiros podem abatê-los; a carne crua cai no local e os camponeses recolhem e levam ao depósito. Os animais alternam caminhada e um ciclo próprio de espera quando param entre destinos.</p>
    <h3>Ração e consumo</h3>
    ${howFormula(`Consumo por segundo = camponeses × ${hn(WORKER_UPKEEP)} × multiplicador da ração<br>Estoque gasto de um alimento = parte dele no consumo ÷ quanto ele alimenta`)}
    ${howTable(['Ração', 'Multiplicador', 'Felicidade'], RATIONS.map(ration => [ration.label, `${hn(ration.mult)}×`, ration.mood > 0 ? `+${ration.mood}` : ration.mood]))}
    <p>A mesa divide a ração em partes iguais entre os alimentos marcados na aba <b>Provisões</b>. Cada alimento servido soma felicidade:</p>
    ${howTable(['Alimento', 'Alimenta', 'Felicidade'], FOOD_TYPES.filter(food => !food.raw).map(food => [food.name, `${food.feeds}×`, `+${food.mood}`]))}
    <h3>Depósito</h3>
    <p>O casarão guarda ${MANOR_STORAGE}. Cada Depósito de Provisões soma ${STORAGE_LEVELS.map(level => level.cap).join(', ')} conforme o nível. Comida e itens contam; ouro e madeira não. Com tudo cheio, o excesso se perde.</p>` },
  { title: 'Receitas: padaria', html: () => `
    <h3>Fornadas da padaria</h3>
    <p>Escolha a receita no painel da padaria. Ingredientes e rendimento são por lote; ingredientes intermediários, como queijo, também precisam estar no depósito.</p>
    ${howTable(['Produto', 'Ingredientes por lote', 'Rendimento', 'Alimenta', 'Nível'], BAKERY_RECIPES.map(recipe => [recipe.name, recipeInputsText(recipe), recipeOutput(recipe), `${foodFeeds(recipe.id)}×`, recipe.level || 1]))}` },
  { title: 'Receitas: açougue', html: () => `
    <h3>Produtos do açougue</h3>
    <p>Escolha a receita no painel do açougue. Cada lote consome os ingredientes indicados, trazidos do depósito.</p>
    ${howTable(['Produto', 'Ingredientes por lote', 'Rendimento', 'Alimenta', 'Nível'], BUTCHER_RECIPES.map(recipe => [recipe.name, recipeInputsText(recipe), recipeOutput(recipe), `${foodFeeds(recipe.id)}×`, recipe.level || 1]))}` },
  { title: 'Receitas: armas', html: () => `
    <h3>Forja de armas</h3>
    <p>Encomende armas de metal no Blacksmith. Para arcos, bestas, cajados e clavas, atribua um camponês à Marcenaria de armas e encomende uma receita. As oficinas reservam ingredientes do depósito e entregam armas prontas ao inventário do casarão. Heróis compatíveis podem equipá-las.</p>
    ${howTable(['Arma', 'Ingredientes', 'Nível', 'Trabalho'], WEAPON_RECIPES.map(recipe => [recipe.name, Object.entries(recipe.needs).map(([id, qty]) => `${hn(qty)} ${workshopName(id)}`).join(' + '), recipe.minLevel, `${recipe.work} min`]))}
    <p>O Blacksmith produz ferragens, cordas e tiras de couro. A Marcenaria fornece braços de arco e estruturas para a Oficina de cerco. As duas oficinas têm três níveis e mantêm as receitas dos níveis anteriores.</p>
    <p>Depois de fabricar um equipamento de cerco, abra <b>Construir → Equipamento de cerco</b> e instale a peça. Cada instalação consome uma unidade do depósito. Escadas e torres de cerco dão passagem a aliados junto às muralhas. Balistas usam virotes de cerco e trabucos usam projéteis de pedra do depósito.</p>` },
  { title: 'Felicidade', html: () => `
    <p>A felicidade dos camponeses vai de 0 a 100 e começa em 50. A cada segundo o jogo calcula um <b>alvo</b>:</p>
    ${howFormula(`Alvo = 50 + ração + alimentos servidos + imposto + fome<br>Imposto = 10 − porcentagem do imposto<br>Fome = −20 × (parte da ração que faltou)`)}
    ${howTable(['Imposto', '0%', '5%', '10%', '15%', '20%'], [['Felicidade', '+10', '+5', '0', '−5', '−10']])}
    <p>A felicidade não muda na hora. Na meia-noite do 7º dia ela anda até <b>${MOOD_WEEKLY_STEP} pontos</b> na direção da média dos alvos da semana.</p>
    ${howTable(['Faixa', 'Humor'], [['0 a 19', 'Revoltados'], ['20 a 39', 'Infelizes'], ['40 a 59', 'Conformados'], ['60 a 79', 'Contentes'], ['80 a 100', 'Felizes']])}` },
  { title: 'Ouro', html: () => `
    <p>Vendas pagas alimentam o caixa comercial e o cofre fiscal. Cobradores transportam o imposto até o Casarão e só então o valor entra no tesouro.</p>
    <h3>Impostos e salários (salário ao meio-dia)</h3>
    ${howFormula(`Imposto salarial = salário pago × taxa de salários<br>Imposto comercial = valor pago × taxa da categoria`)}
    <p>Na aba Economia, ajuste cada taxa de 0% a ${TAX_MAX}% e contrate e dispense cobradores no Casarão. Cada trabalhador recebe <b>${WORKER_WAGE} de ouro</b> brutos. O pagamento sai do caixa comercial de quem emprega, com o tesouro cobrindo o restante quando tiver saldo.</p>
    <h3>Taverna</h3>
    <p>Camponeses e heróis fazem pausas curtas e espaçadas para beber e pagam da própria bolsa: <b>1</b> por hora de camponês, <b>2</b> por herói e <b>3</b> por herói de prestígio. Beber aumenta <b>Alcoolismo</b>, uma habilidade penalidade que alonga e aproxima as pausas. Trabalhar sem beber reduz essa habilidade. A pausa pode ser interrompida ao atribuir a pessoa a uma obra ou posto.</p>
    <h3>Bolsas</h3>
    <p>Cada personagem tem a própria bolsa. Camponeses chegam com ${WORKER_START_PURSE} e heróis com ${HERO_START_PURSE}. Heróis enchem a bolsa com loot e recompensas.</p>
    <h3>Mercado</h3>
    ${howTable(['Produto', 'Vender', 'Comprar'], [...MARKET_GOODS.map(good => [good.name, hn(good.sell), hn(good.buy)]), ...WEAPON_RECIPES.map(recipe => [recipe.name, hn(Math.floor(recipe.price / 2)), hn(recipe.price)])])}
    ${howTable(['Nível', 'Vagas', 'Ouro', 'Madeira', 'Pedra de Construção'], [[1, MARKET_CAPACITY[0], BUILDINGS.find(item => item.id === 'market').cost, BUILDINGS.find(item => item.id === 'market').wood, buildingStoneCost(BUILDINGS.find(item => item.id === 'market'))], [2, MARKET_CAPACITY[1], PRODUCER_LEVELS[1].gold, PRODUCER_LEVELS[1].wood, MARKET_STONE[1]], [3, MARKET_CAPACITY[2], PRODUCER_LEVELS[2].gold, PRODUCER_LEVELS[2].wood, MARKET_STONE[2]]])}
    <p>Cada Mercado começa vazio. As mercadorias ocupam 1 vaga por unidade inteira. O mercador divide uma bolsa de 200 de ouro entre os Mercados da campanha.</p>
    <p>Use Auto para abastecer com excedentes conforme as vendas e as classes dos heróis. Em Manual, escolha cada transferência. Os prédios de produção têm seu próprio controle Auto e Manual.</p>` },
  { title: 'Madeira', html: () => `
    <p>A Cabana do Lenhador aceita de 1 a 3 camponeses escalados no painel. A madeira é creditada continuamente ao estoque pela equipe, sem depender da distância até as árvores ou da entrega da carga.</p>
    ${howTable(['Lenhadores', '1', '2', '3'], [['Produção contínua de madeira por segundo', ...LUMBER_RATE.slice(1).map(hn)]])}
    <p>Pedreira e Campo de Mineração aceitam dois camponeses no nível 1 e quatro no nível 2. A extração credita pedra, mármore e minério continuamente enquanto houver equipe, ferramenta e reserva. As cargas que os trabalhadores levam à City são apenas visuais.</p>
    ${howFormula(`Produção = valor base × (1 + bônus da equipe)`)}
    <p>Quem está escalado numa cabana, pedreira ou mina trabalha lá em vez da fazenda.</p>` },
  { title: 'Camponeses', html: () => `
    <h3>De onde vêm</h3>
    <p>O casarão tem três vagas. Cada Casebre Pequeno acrescenta duas, ou cinco depois da ampliação. Chega até um camponês por hora de partida e até um herói a cada duas horas, cada um se houver vaga adequada.</p>
    <h3>Profissões</h3>
    ${howTable(['Profissão', 'Trabalha em', 'Habilidade'], Object.values(PROFESSIONS).map(prof => [prof.name, prof.types.length ? prof.types.map(type => BUILDINGS.find(item => item.id === type)?.name).join(', ') : prof.skill === 'fishing' ? 'Pontos de pesca no riacho das Wilds' : prof.skill === 'hunting' ? 'Caça e coleta de carne nas Wilds' : 'Obras e consertos', SKILLS.find(skill => skill.id === prof.skill).name]))}
    <p>Sem profissão, o camponês faz o que houver e só compra equipamento básico.</p>
    <h3>Habilidades</h3>
    <p>Lavoura, Moagem, Lenha, Mineração, Construção, Culinária, Pesca, Caça e Carga vão de 0 a 100 e sobem com o uso, mais devagar quanto mais altas.</p>
    ${howFormula(`Ganho = quantidade × (1 − habilidade atual/110)<br>Trabalho na fazenda ou moinho: 0,3 por ciclo · Obra: 0,02 por segundo`)}
    <h3>Progressão profissional</h3>
    <p>Todo camponês também tem as sete profissões de ofício no nível 1: ${TRADES.map(trade => trade.name).join(', ')}. Cada trabalho rende XP para a profissão ligada a ele, até o nível ${TRADE_MAX}. A cada 10 níveis vem um passivo; no ${TRADE_MAX}, a especialização, escolhida uma vez na ficha.</p>
    ${howFormula(`XP da ação = XP base × max(0,25; 1 − 0,03 × (nível − nível da ação)) × (1 + bônus de XP)<br>Bônus no trabalho: metade na produção do lugar, metade no ritmo de cada tarefa`)}
    <p>Carga vai de 0 a 100 e sobe a cada entrega, mais devagar quanto mais alta.</p>
    <h3>Carga</h3>
    ${howFormula(`Carga por viagem = ${CARRY_LOAD} + bônus de carga do equipamento + (Carga/25, arredondado para baixo)<br>Comida (trigo, farinha, pão, carne, peixe) = ${FOOD_LOAD} + (Carga/5, arredondado para baixo) + bônus de carga, até ${FOOD_LOAD_MAX}`)}` },
  { title: 'Heróis', html: () => `
    <h3>Alojamento</h3>
    ${howFormula(`Vagas = 2 (casarão) + 1 por guilda + 4 por hotel + 1 por taverna`)}
    <p>Cada guilda abriga um herói da sua classe. As demais vagas ficam no casarão, na taverna ou no hotel.</p>
    <p>MoonWarden e Vanguards melhoram o próprio morador e usam a mesma vaga da guilda.</p>
    <h3>Quem chega</h3>
    <ul>
      <li>Chegadas a cada hora de jogo, compartilhadas com os camponeses.</li>
      <li>Heróis ocupam primeiro o casarão, depois guildas e alojamentos.</li>
      <li>Com hotel e guildas, os visitantes são das classes das guildas; sem isso, de qualquer classe.</li>
    </ul>
    <h3>Prestígio</h3>
    <p>No nível 15 o herói procura a guilda especializada da classe mais perto e vira a especialização dela. Especialize as guildas no nível 3.</p>
    ${howTable(['Classe', 'Especializações'], Object.entries(PRESTIGE).map(([cls, paths]) => [cls, paths.join(' / ')]))}
    <h3>Manias</h3>
    ${howTable(['Mania', 'O que faz'], Object.entries(TRAITS).map(([trait, about]) => [trait, about]))}
    <h3>Experiência</h3>
    <p>Heróis só ganham experiência lutando ou curando. O nível vai até ${HEIR_MAX_LEVEL}.</p>
    ${howFormula(`Por golpe = 13 + 3 × (nível do alvo − nível do herói), no mínimo 1<br>Golpe que mata: × 1,25 · Cura: 13`)}
    ${howTable(['Do nível', 'Experiência para subir'], [['1 e 2', 100], ['3 a 7', 150], ['8 a 12', 225], ['13 a 17', 300], ['18 a 22', 400], ['23 a 27', 500], ['28 e 29', 600]])}` },
  { title: 'Atributos', html: () => {
    const table = (name, key) => { const [hp, atk, mag, def, dex] = EMBER_CLASSES[key].stats[0]; return [name, hp, atk, mag, def, dex, EMBER_CLASSES[key].mov]; };
    const rows = Object.entries(CLASS_TABLE).map(([cls, key]) => table(cls, key));
    rows.push(table('Camponês', 'peasant1'), table('Camponesa', 'villagerF1'), table('Salteador', 'rogue'), table('Besteiro', 'brigandCrossbowman'));
    rows.push(['Caveira', ...SKELETON_TABLE.stats[0], SKELETON_TABLE.mov]);
    return `<p>Valores no nível 1. Todas as classes crescem no mesmo ritmo, então só a diferença de nível muda quem leva vantagem.</p>
    ${howFormula(`Atributo no nível N = valor do nível 1 × (1 + ${hn(STAT_GROWTH)} × (N − 1)), arredondado<br>Atributo final = atributo do nível + bônus do equipamento`)}
    ${howTable(['Classe', 'Vida', 'Ataque', 'Magia', 'Defesa', 'Destreza', 'Mov.'], rows)}`;
  } },
  { title: 'Combate', html: () => `
    <p>Heróis enxergam inimigos até ${AGGRO_RANGE} de distância e largam o que estavam fazendo para lutar, com ou sem recompensa. Cada inimigo na cidade atrai pelo menos o herói livre mais perto, até quem estava bebendo.</p>
    <h3>Dano</h3>
    ${howFormula(`Poder = Ataque (magos usam Magia) · Guarda = Defesa do alvo (contra magia, metade)<br>Dano = Poder² / (Poder + Guarda) × variação de 0,8 a 1,2 × 1,5 se crítico, no mínimo 1`)}
    <p>Defesa alta reduz o dano, mas nunca zera.</p>
    <h3>Crítico e esquiva</h3>
    ${howFormula(`Chance = (40 × minha Destreza / (minha Destreza + Destreza dele) − 15)%, entre 0% e 30%`)}
    <p>Com Destreza igual, 5%. A mesma conta vale para acertar crítico e para desviar.</p>
    <h3>Ritmo e alcance</h3>
    <ul>
      <li>Um golpe a cada ${hn(ATTACK_COOLDOWN)} s. Corpo a corpo alcança ${hn(MELEE_RANGE)}; arqueiros e magos, ${SHOT_RANGE}.</li>
      <li>Curandeiros (Healer, Bishop, Cleric) curam aliados abaixo de 70% da vida: cura = Magia do curandeiro.</li>
      <li>Fora de combate, todos recuperam 3% da vida máxima por minuto de jogo.</li>
      <li>Camponeses caçadores perseguem javalis e alces nas Wilds; os demais só revidam se forem atacados.</li>
    </ul>` },
  { title: 'Inimigos', html: () => `
    <h3>Ladrões</h3>
    <p>O primeiro bando chega ao meio-dia do dia 1 pela estrada velha; depois, um bando a cada ${RAID_EVERY / 60} horas.</p>
    ${howFormula(`Ladrões no bando = 1 + (dia − 1)/2, arredondado para baixo, no máximo 4<br>Nível = 1 + (dia − 1)/2, arredondado para baixo`)}
    <p>40% são besteiros, o resto salteadores. Cada um escolhe um alvo (o casarão ou uma construção), rouba e foge.</p>
    ${howFormula(`Roubo = menor valor entre o ouro do cofre e 10 + 5 × nível<br>Sem ouro: até 10 do alimento mais estocado`)}
    <p>Quem derruba o ladrão devolve o roubo ao cofre e, se for herói, fica com o bolso dele: 2 a 5 + 2 × nível de ouro.</p>
    <h3>Caveiras</h3>
    <p>Toda noite, às 22h, o cemitério solta uma caveira com nível igual ao dia. Ela sobe a estrada devagar (velocidade ${hn(SKELETON_SPEED)}) e aparece na aba Heróis com o tempo que falta. Na cidade, bate na construção mais perto até virar ruína, depois na próxima.</p>
    ${howFormula(`Dano da caveira na construção = 1,5 × Ataque, a cada ${hn(ATTACK_COOLDOWN * 1.5)} s`)}
    <h3>Covis dos Wilds</h3>
    <p>Covis ativos de lobos, goblins e trolls soltam uma criatura a cada ${LAIR_SPAWN_EVERY / 60} horas de jogo. Elas descem pela estrada velha.</p>
    <h3>Destruir covis</h3>
    <p>Na aba <b>Heróis</b>, cada covil tem um botão <b>Destruir</b>: é uma recompensa como as outras. O herói que aceita desce a estrada velha até os Wilds e bate no covil até ele cair. As criaturas por perto defendem.</p>
    ${howTable(['Covil', 'Vida'], Object.entries(LAIR_HP).map(([level, hp]) => [`Nível ${level}`, hp]))}
    ${howFormula(`Dano no covil por golpe = Ataque (Magia, para magos) × 0,8 a 1,2, a cada ${hn(ATTACK_COOLDOWN)} s`)}
    <h3>Dead Remains</h3>
    <p>O covil derrubado deixa um Dead Remains. Só heróis recolhem. O herói leva ao depósito (conta como 1 unidade) e cobra do cofre. Se ele morrer no caminho, os restos ficam no chão até outro herói buscar.</p>
    ${howTable(['Grade', 'Ouro ao herói', 'Ember', 'Covil nível 1', 'Covil nível 2'], REMAINS_GRADES.map((grade, i) => [grade.id, grade.gold, grade.ember, `${Math.round(REMAINS_ODDS[1][i] * 100)}%`, `${Math.round(REMAINS_ODDS[2][i] * 100)}%`]))}
    <h3>Laboratório de Ember</h3>
    <p>Um camponês leva os Dead Remains do depósito ao laboratório, o de grade mais alta primeiro, e o laboratório refina em Ember. Refino por nível: ${LAB_RATE.map(value => `${hn(value)}/s`).join(', ')}, com o mesmo bônus da equipe.</p>` },
  { title: 'Recompensas', html: () => `
    <p>Na aba <b>Heróis</b> você escolhe o valor (mínimo 5) e onde: um ponto do mapa (vigiar ${BOUNTY_GUARD / 60} hora), a patrulha do segundo mapa (ida e volta), as ruínas do covil ou caçar uma caveira na estrada. O ouro sai do cofre na hora.</p>
    <h3>Quem aceita</h3>
    ${howFormula(`Interesse = valor / (10 + 0,3 × distância) × mania × 0,85 se for longe<br>O herói aceita a de maior interesse, se for 1 ou mais e ele tiver pelo menos metade da vida`)}
    ${howTable(['Mania', 'Efeito'], [['Ganancioso', 'recusa abaixo de 40; × 1,5'], ['Covarde', 'recusa abaixo de 20, e abaixo de 60 se for longe; × 0,6'], ['Bêbado', '× 0,7'], ['Valente', '× 1,25'], ['Teimoso', 'metade das vezes nem escuta; × 1,2'], ['Honesto, Amaldiçoado', 'sem mudança']])}
    <p>Quem cumpre embolsa o valor inteiro. Na caça, quem derruba a caveira embolsa. Cancelar, deixar vencer (${BOUNTY_DAYS} dias sem ninguém) ou a caveira sumir devolve o ouro ao cofre.</p>` },
  { title: 'Nobres', html: () => `
    <h3>Tributos</h3>
    <p>O primeiro tributo chega às 10h do dia 1; depois, um a cada 1 ou 2 dias, com no máximo 2 abertos. Em 15% das vezes quem pede é o Barão das Cinzas.</p>
    ${howFormula(`Quantidade = base × (1 + 0,15 × dia) × 2 se for o Barão, arredondado`)}
    ${howTable(['Recurso', 'Base'], Object.entries(DEMAND_BASE).map(([res, base]) => [resourceName(res).replace(/^./, c => c.toUpperCase()), base]))}
    <p>Prazo: 72 horas (Barão, 54). Entregue na aba <b>Economia</b>.</p>
    <h3>Favor</h3>
    ${howTable(['Situação', 'Nobre', 'Barão'], [['Entregar no prazo', '+8', '+15'], ['Entregar atrasado', '+2', '+2'], ['Atrasar', '−5 na hora e −1 por hora', '−5 na hora e −1 por hora'], [`${DEMAND_GRACE / 60} horas depois do prazo`, '−10, leva o recurso e tira 30% da vida de 1 construção', '−20, leva o recurso e tira 60% da vida de 2 construções']])}
    <p>Com Favor abaixo de ${FAVOR_ATTACK}, uma vez por dia algum nobre ataca e tira de 25% a 50% da vida de 1 ou 2 construções.</p>
    ${howTable(['Favor', 'Fama'], [['0 a 19', 'Inimigo'], ['20 a 39', 'Mal-visto'], ['40 a 59', 'Tolerado'], ['60 a 79', 'Bem-visto'], ['80 a 100', 'Favorito']])}` },
  { title: 'Equipamento', html: () => `
    <p>Heróis têm 10 espaços e chegam com a arma básica da classe. Camponeses têm 5 (ferramenta, roupa, mãos, pés e cabeça). Ninguém recebe ordem de compra.</p>
    <h3>Arsenal</h3>
    ${howTable(['Nível', 'Ouro', 'Madeira', 'Pedra', 'Vende até'], ARMORY_LEVELS.map((level, i) => { const base = BUILDINGS.find(item => item.id === 'armory'); return [i + 1, i ? level.gold : base.cost, i ? level.wood : base.wood, i ? level.stone : buildingStoneCost(base), `tier ${level.tierCap}`]; }))}
    <p>Toda hora, cada herói ou camponês livre tem 30% de chance de passar no Arsenal, no máximo uma compra por dia. Compra com a própria bolsa a melhor peça que puder pagar, no primeiro espaço da sua lista de prioridade que tiver melhora. O ouro da venda vai para o cofre.</p>
    ${howTable(['Mania', 'Compra primeiro'], [['Covarde', 'armadura, cabeça'], ['Ganancioso', 'anéis, amuleto'], ['Valente', 'arma, mãos'], ['Teimoso', 'arma, anéis'], ['Amaldiçoado', 'amuleto, armadura'], ['Bêbado', 'capa, pés'], ['Outros', 'arma, armadura']])}
    <p>Camponeses compram na ordem ferramenta, roupa, pés, mãos e cabeça; sem profissão, pulam a ferramenta. O equipamento deles dá trabalho, carga, passo ou obra.</p>
    <h3>Loja do monarca</h3>
    <p>No Arsenal, o herdeiro compra com o cofre peças para Cetro, Globo, Manto, Coroa, Medalhão e dois anéis. Preço por tier: ${MONARCH_TIER_PRICE.slice(1).map((price, i) => `T${i + 2} ${price}`).join(', ')}.</p>` },
  { title: 'Herdeiro', html: () => {
    const spells = typeof MONARCH_SPELLS !== 'undefined' ? MONARCH_SPELLS : null;
    const field = spells?.fieldSpells || [];
    return `<h3>Nível e atributos</h3>
    <p>O herdeiro vai até o nível ${HEIR_MAX_LEVEL}, com a mesma tabela de experiência dos heróis. Ganha 10 por herói recrutado, 25 por obra ou melhoria pronta, 40 por dia e 4 por inimigo morto com magia. A cada nível ganho, recebe 6 pontos para distribuir na ficha; os atributos não aumentam automaticamente.</p>
    ${howTable(['Atributo', 'Base no nível 1', 'Efeito por ponto distribuído'], HEIR_STATS.map(stat => [`${stat.name} (${stat.key})`, stat.base, stat.effect]))}
    <h3>Magia</h3>
    <p>O herdeiro não aparece no mapa. Abra o botão <b>✦ MAGIAS</b> no canto do mapa, escolha a magia e clique no alvo. Esc ou botão direito cancela.</p>
    ${howFormula(`MP máximo = 30 + 6 × (nível − 1) + (CHA + INT + WIS) ÷ 2 − reserva das auras ligadas (inclui bônus de equipamento)<br>Recuperação = (WIS × 0,10 + INT × 0,04) × 0,5 por segundo (metade em combate)<br>Potência das auras = efeito-base × (1 + CHA × 0,005)<br>Dano das magias = base + crescimento por nível + (% de MAG da magia × MAG)`)}
    <p>Auras ao mesmo tempo: 1 no nível 2, 2 no nível 12 e 3 no nível 20. São 30 magias do Monarca (ordens, auras, editos, decretos e invocações) e 30 magias de campo, uma nova por nível.</p>
    ${howFormula(`Duração de uma magia do Monarca com base de 60 s = 60 s + 1 s por nível acima do desbloqueio.<br>Vale para efeitos com tempo: auras, ordens, escudos, zonas, lentidão, silêncio, enraizar, atordoar, provocar e invocações. As auras desligam automaticamente ao fim da duração. Recargas não mudam.`)}
    ${howFormula(`Valor de dano de uma magia de campo = base + por nível × (nível do herdeiro − nível da magia) + % de MAG do herdeiro<br>Dano causado = valor² / (valor + metade da Defesa do alvo)`)}
    ${field.length ? howTable(['Nível', 'Magia de campo', 'MP', 'Recarga'], field.map(spell => [spell.unlockLevel, spell.name, spell.manaCost, `${spell.cooldownSeconds} s`])) : ''}`;
  } },
];

const SCREENS = {
  title() {
    const latest = latestSave();
    const leaf = '<svg class="wf-leaf" viewBox="0 0 40 28" aria-hidden="true"><path d="M20 27V14"/><path d="M20 15C20 7 14 2 5 2c0 8 6 13 15 13z"/><path d="M20 15c0-8 6-13 15-13 0 8-6 13-15 13z"/></svg>';
    return { cls: 'is-title', html: `<div class="title-screen wf-title">
      <div class="title-logo wf-logo">
        <h1 class="wf-logo-img"><img src="public/art/wasteland-farming-logo.png?v=1" alt="Wasteland Farming · Heritage of Ashes" draggable="false"></h1>
      </div>
      <div class="wf-bottom">
        <nav class="wf-menu" aria-label="Menu principal">
          <button type="button" data-action="new"><span>New Game</span></button>
          <button type="button" data-action="load"${latest ? ` title="Slot ${latest.slot} · ${slotSummary(latest.record)}"` : ' disabled title="Nenhum jogo salvo ainda."'}><span>Continue</span></button>
          <button type="button" data-action="options"><span>Settings</span></button>
          <button type="button" data-action="exit-game"><span>Exit</span></button>
        </nav>
        <nav class="wf-extra" aria-label="Mais opções">
          <button type="button" data-action="howto">Como jogar</button>
          <button type="button" data-action="nobles">Nobres</button>
          <button type="button" data-action="debug">Debug</button>
        </nav>
      </div>
      <p class="title-version wf-version">${GAME_VERSION}</p>
    </div>` };
  },
  economy() {
    const latest = latestSave();
    const source = game.slot ? state : latest?.record?.state || newGameState();
    const e = economySnapshot(source);
    const foodRows = FOOD_TYPES.map(food => `<div><dt>${food.name}${food.raw ? ' · vai pro moinho' : food.id === 'flour' ? ' · do moinho' : food.baked ? ' · da padaria' : ''}</dt><dd>+${economyRate(e.produced[food.id])} /s</dd></div>`).join('');
    const demandRow = `<div><dt>Consumo dos camponeses · ${RATIONS[source.ration ?? 2]?.label || 'Normal'}</dt><dd>−${economyRate(e.consumption)} /s</dd></div>`;
    const costs = BUILDINGS.map(building => `<tr><th>${building.name}</th><td>${building.cost} ouro</td><td>${building.wood} madeira</td></tr>`).join('');
    return { cls: menuMode(), html: `<section class="menu-card economy-card wide">
      <header class="menu-card-head"><span class="eyebrow">${game.slot ? `DIA ${Math.floor(source.minutes / 1440) + 1}` : latest ? 'ÚLTIMO SAVE' : 'REGRAS DO INÍCIO'}</span><h2>Economia do domínio</h2><p>${game.slot ? 'Valores atuais do jogo pausado.' : latest ? 'Valores gravados no save mais recente.' : 'Sem save: mostrando o início da partida. Produção e taxas mudam com as construções e moradores.'}</p></header>
      <div class="economy-metrics"><div><small>OURO DISPONÍVEL</small><b>${format(source.gold || 0)}</b></div><div><small>MADEIRA</small><b>${format(source.timber || 0)}</b><em>${economyRate(e.woodRate)}/s contínuos</em></div><div><small>PROVISÕES EM ESTOQUE</small><b>${format(e.stock)} / ${e.capacity}</b></div><div><small>IMPOSTO CONFIGURADO</small><b>${source.taxPercent ?? 5}%</b></div></div>
      <div class="economy-columns"><section><h3>Provisões por segundo</h3><dl class="economy-list">${foodRows}${demandRow}<div class="economy-net"><dt>Saldo líquido atual</dt><dd>${e.edible - e.consumption >= 0 ? '+' : '−'}${economyRate(Math.abs(e.edible - e.consumption))} /s</dd></div></dl></section>
        <section><h3>Próxima folha de pagamento</h3><dl class="economy-list"><div><dt>Camponeses · ${e.workers} × ${economyRate(wageTax(source.taxPercent ?? 5))} por dia</dt><dd>+${economyRate(e.workerTax)}</dd></div><div><dt>Salários · ${e.workers} × ${WORKER_WAGE}</dt><dd>−${economyRate(e.wages)}</dd></div><div class="economy-net"><dt>Salários líquidos estimados</dt><dd>${economyRate(e.wages - e.workerTax)} ouro</dd></div></dl><p class="economy-note">O imposto salarial fica reservado no cofre fiscal do empregador à meia-noite. A arrecadação chega ao tesouro quando o cobrador entrega a carga.</p></section></div>
      <section class="economy-costs"><h3>Gasto para construir</h3><div class="economy-table-wrap"><table><thead><tr><th>Construção</th><th>Ouro</th><th>Madeira</th></tr></thead><tbody>${costs}</tbody></table></div><p class="economy-note">Esses são custos únicos de construção. Melhorias têm custo próprio; comida é o consumo contínuo. Construções não geram ouro.</p></section>
      <div class="menu-actions"><button type="button" class="primary" data-action="back">Voltar</button></div>
    </section>` };
  },
  continue() {
    const latest = latestSave();
    if (!latest) return SCREENS.title();
    return { cls: 'is-title', html: `<section class="menu-card">
      <header class="menu-card-head"><span class="eyebrow">CONTINUAR</span><h2>A fazenda continua horrível</h2><p>Mas continua sua.</p></header>
      <div class="save-slot static"><div class="slot-main">${saveCard(latest.slot, latest.record)}</div></div>
      <div class="menu-actions"><button type="button" class="primary" data-action="load-slot" data-slot="${latest.slot}">Continuar</button><button type="button" data-action="load">Outros saves</button><button type="button" data-action="back">Voltar</button></div>
    </section>` };
  },
  // Um menu de saves só, com a mesma cara de onde for aberto. Vindo de Novo jogo, qualquer slot começa um jogo novo;
  // vindo de Continuar ou Carregar, jogo salvo continua e espaço vazio começa um novo.
  saves({ mode }) {
    const fresh = mode === 'new';
    const latestSlot = latestSave()?.slot;
    const slots = allSaves().map(({ slot, record }) => {
      const side = record ? `<span class="slot-actions"><button type="button" class="slot-delete" data-action="new-slot" data-slot="${slot}">Novo jogo</button><button type="button" class="slot-delete" data-action="delete-slot" data-slot="${slot}">Apagar</button></span>` : '';
      const latest = slot === latestSlot;
      return `<div class="save-slot${record ? '' : ' empty'}${game.slot === slot ? ' current' : ''}${latest ? ' latest' : ''}"><button type="button" class="slot-main" data-action="${record && !fresh ? 'load-slot' : 'new-slot'}" data-slot="${slot}"${latest ? ' data-latest' : ''}>${saveCard(slot, record, latest)}</button>${side}</div>`;
    }).join('');
    return { cls: menuMode(), html: `<section class="menu-card wide">
      <header class="menu-card-head"><span class="eyebrow">SAVES</span><h2>Jogos salvos</h2><p>${fresh ? 'Clique num espaço para começar um jogo novo nele.' : 'Clique num jogo para continuar. Clique num espaço vazio para começar um novo.'}</p></header>
      <div class="save-list">${slots}</div>
      <div class="menu-actions"><button type="button" data-action="back">Voltar</button></div>
    </section>` };
  },
  gameMode() {
    return { cls: 'is-title', html: `<section class="menu-card narrow"><header class="menu-card-head"><h2>Novo jogo</h2></header><nav class="menu-list" aria-label="Modo de jogo"><button type="button" class="primary" data-action="game-mode" data-mode="free">Construção livre</button><button type="button" data-action="game-mode" data-mode="campaign">Campanha</button><button type="button" data-action="back">Voltar</button></nav></section>` };
  },
  freeMap() {
    return { cls: 'is-title', html: `<section class="menu-card narrow"><header class="menu-card-head"><span class="eyebrow">CONSTRUÇÃO LIVRE</span><h2>Escolha o mapa</h2></header><nav class="menu-list" aria-label="Mapa da construção livre"><button type="button" class="primary" data-action="free-map" data-map="1">Mapa 1</button><button type="button" data-action="free-map" data-map="2">Mapa 2</button><button type="button" data-action="free-map" data-map="3">Mapa 3</button><button type="button" data-action="free-map" data-map="4">Mapa 4</button><button type="button" data-action="free-map" data-map="5">Mapa 5</button><button type="button" data-action="free-map" data-map="6">Mapa 6</button><button type="button" data-action="back">Voltar</button></nav></section>` };
  },
  campaignMap() {
    return { cls: 'is-title', html: `<section class="menu-card narrow"><header class="menu-card-head"><span class="eyebrow">CAMPANHA</span><h2>Escolha o mapa</h2></header><nav class="menu-list" aria-label="Mapa da campanha"><button type="button" class="primary" data-action="campaign-map" data-map="gptropic">GPTropic</button><button type="button" data-action="campaign-map" data-map="tropicalone">TropicalOne (Sad)</button><button type="button" data-action="campaign-map" data-map="tropicalone-happy">TropicalOne (Happy)</button><button type="button" data-action="back">Voltar</button></nav></section>` };
  },
  campaignBriefing({ chapter, slot }) {
    const definition = CAMPAIGN_CHAPTERS[chapter - 1];
    const transition = chapter > 1;
    return { cls: transition ? 'is-pause' : 'is-title', html: `<section class="menu-card wide intro campaign-briefing" style="--briefing-art: url('public/art/${definition.art}')">
      <header class="menu-card-head"><span class="eyebrow">CAPÍTULO ${chapter} · ${definition.setting}</span><h2>${definition.title}</h2><p class="lead">${definition.lead}</p></header>
      ${transition ? `<p>Passaram ${definition.gap() / 1440} dias. A partida recomeça no dia ${Math.floor((state.minutes + definition.gap()) / 1440) + 1} da campanha.</p>` : ''}
      <ol>${definition.goals.map(goal => `<li>${goal.title}</li>`).join('')}</ol>
      <div class="menu-actions"><button type="button" class="primary" data-action="${transition ? 'start-next-chapter' : 'accept'}" data-slot="${slot}">Iniciar capítulo</button><button type="button" data-action="back">Voltar</button></div>
    </section>` };
  },
  intro({ slot, campaign }) {
    if (campaign) return SCREENS.campaignBriefing({ chapter: 1, slot });
    return { cls: 'is-title', html: `<section class="menu-card wide intro">
      <header class="menu-card-head"><span class="eyebrow">CONSTRUÇÃO LIVRE</span><h2>Wasteland Farming</h2>
        <p class="lead">Seu tio morreu e deixou a fazenda pra você. Ninguém da família quis. Agora você vai descobrir por quê.</p></header>
      <p class="goal"><b>Objetivo:</b> juntar 360 moedas. O antigo dono deixou dívidas, e elas cobram juros.</p>
      <ul class="how">
        <li><b>Casebres</b> abrem vagas para camponeses. Eles trabalham nas fazendas e moinhos e comem. Na aba <b>Provisões</b> você escolhe a ração e o que servir. Carne deixa todo mundo mais feliz.</li>
        <li><b>Guildas, taverna e hotel</b> oferecem vagas para heróis. Você não manda neles. Eles fazem o que querem.</li>
        <li>Escolha a construção e <b>toque onde quiser</b> no mapa. Onde não dá, ela fica vermelha. <b>Esc</b> cancela.</li>
        <li>Toda construção é uma <b>obra</b>: um camponês precisa trabalhar dois minutos no local.</li>
        <li><b>Ladrões</b> chegam pela estrada velha a cada 6 horas. Heróis que os veem lutam sozinhos e ganham experiência com isso.</li>
        <li>O <b>ouro</b> vem dos impostos: o cobrador recolhe nas construções e leva ao Casarão. Os salários saem ao meio-dia.</li>
        <li><b>Esc</b> ou <b>MENU</b> pausa e salva.</li>
      </ul>
      <div class="menu-actions"><button type="button" class="primary" data-action="accept" data-slot="${slot}">Aceitar a herança</button><button type="button" data-action="back">Voltar</button></div>
    </section>` };
  },
  heir({ slot, selected }) {
    const card = (heir, i) => `<button type="button" class="heir-card${i === selected ? ' selected' : ''}" data-action="pick-heir" data-index="${i}" aria-pressed="${i === selected}">
        <img class="heir-card-portrait" src="${heirPortraitSrc(heir.id)}" alt="Retrato jovem de ${heir.name}"><b>${heir.name.split(' ')[0]}</b><small>${HOUSES[heir.house].name.replace(/^Casa /, '')} · ${heir.age}</small></button>`;
    const men = HEIRS.map((heir, i) => ({ heir, i })).filter(entry => entry.heir.gender === 'm');
    const women = HEIRS.map((heir, i) => ({ heir, i })).filter(entry => entry.heir.gender === 'f');
    const chosen = HEIRS[selected];
    const house = HOUSES[chosen.house];
    return { cls: 'is-title', html: `<section class="menu-card heir-screen">
      <header class="menu-card-head"><span class="eyebrow">NOVO JOGO</span><h2>Quem herda o Vale do Luto?</h2><p>Ninguém da família quis. Escolha quem vai ser obrigado.</p></header>
      <div class="heir-layout">
        <div class="heir-pick">
          <div class="heir-row-label">HERDEIROS</div>
          <div class="heir-grid">${men.map(entry => card(entry.heir, entry.i)).join('')}</div>
          <div class="heir-row-label">HERDEIRAS</div>
          <div class="heir-grid">${women.map(entry => card(entry.heir, entry.i)).join('')}</div>
        </div>
        <div class="heir-detail">
          <img class="heir-detail-portrait" src="${heirPortraitSrc(chosen.id)}" alt="${chosen.name}, fase jovem">
          <span class="eyebrow">${house.name.toUpperCase()}</span><h3>${chosen.name}</h3><p class="heir-motto">“${house.motto}”</p>
          <p>${chosen.about}</p><p class="heir-tie">${chosen.age} anos · ${chosen.tie}</p>
        </div>
      </div>
      <div class="menu-actions"><button type="button" class="primary" data-action="choose-heir" data-slot="${slot}">Escolher ${chosen.name.split(' ')[0]}</button><button type="button" data-action="back">Voltar</button></div>
    </section>` };
  },
  // Nobres e linhagens: a mesma lista que ficava na aba NOBRES do jogo, agora na entrada, com a casa de cada um.
  nobles() {
    const houseNobles = NOBLES.map(noble => ({ name: noble.name, title: noble.title, house: noble.house, src: noblePortraitSrc(noble.house, 1), gender: ['grenholt', 'lucerna'].includes(noble.house) ? 'm' : 'f' }));
    const heirs = HEIRS.filter(heir => !heir.portrait).map(heir => ({ name: heir.name, title: heir.tie, house: heir.house, src: heirPortraitSrc(heir.id, 1), gender: heir.gender }));
    const all = [...houseNobles, ...heirs];
    const men = all.filter(entry => entry.gender === 'm').length;
    const card = entry => `<article class="noble-roster-card"><img src="${entry.src}" alt="${entry.name}"><div class="noble-roster-copy"><b>${entry.name}</b><small>${entry.title}</small><small class="noble-house">${HOUSES[entry.house].name} · “${HOUSES[entry.house].motto}”</small></div></article>`;
    return { cls: 'is-title', html: `<section class="menu-card nobles-screen">
      <header class="menu-card-head"><span class="eyebrow">NOBRES</span><h2>Nobres e linhagens</h2><p>${all.length} personagens · ${men} homens · ${all.length - men} mulheres.</p></header>
      <div class="noble-roster">${all.map(card).join('')}</div>
      <div class="menu-actions"><button type="button" class="primary" data-action="back">Voltar</button></div>
    </section>` };
  },
  howto({ section = 0 }) {
    const current = HOWTO[section] || HOWTO[0];
    return { cls: menuMode(), html: `<section class="menu-card wide howto-screen">
      <header class="menu-card-head"><span class="eyebrow">COMO JOGAR</span><h2>Manual do herdeiro</h2><p>Tudo o que o tio não explicou antes de morrer. Regras e fórmulas do jogo.</p></header>
      <nav class="howto-nav" aria-label="Seções do manual">${HOWTO.map((item, i) => `<button type="button" data-action="howto-section" data-index="${i}" class="${item === current ? 'active' : ''}" aria-pressed="${item === current}">${item.title}</button>`).join('')}</nav>
      <article class="howto-body">${current.html()}</article>
      <div class="menu-actions"><button type="button" class="primary" data-action="back">Voltar</button></div>
    </section>` };
  },
  sheet() {
    const heir = heirById(state.heir);
    if (!heir) return { cls: 'is-pause', html: `<section class="menu-card"><header class="menu-card-head"><span class="eyebrow">FICHA DO HERDEIRO</span><h2>Herdeiro desconhecido</h2><p>Este save é de antes da escolha de herdeiros. Ninguém lembra quem assinou a herança.</p></header><div class="menu-actions"><button type="button" class="primary" data-action="back">Voltar ao jogo</button></div></section>` };
    const house = HOUSES[heir.house];
    const phase = heirPhase();
    const elapsed = heirYearsElapsed();
    return { cls: 'is-pause', html: `<section class="menu-card sheet">
      <div class="sheet-close-row"><button type="button" class="sheet-close" data-action="resume" aria-label="Fechar ficha" title="Fechar ficha">×</button></div>
      <div class="sheet-top"><img class="sheet-portrait" src="${heirPortraitSrc(heir.id, phase)}" alt="${heir.name}, fase ${phase}">
        <div><span class="eyebrow">FICHA DO HERDEIRO · FASE ${phase} DE 4</span><h2>${heir.name}</h2><p class="heir-motto">${house.name} · “${house.motto}”</p><p class="heir-age">${heirAge(heir)} anos · ${elapsed ? `${elapsed} anos de Ember` : 'sem corrupção de Ember'}</p></div></div>
      <div class="sheet-level">
        <div class="sheet-level-head"><b>Nível ${state.heirLevel}</b><span>de ${HEIR_MAX_LEVEL}</span><small>${state.heirLevel >= HEIR_MAX_LEVEL ? 'Nível máximo. O tédio também.' : `${Math.floor(state.heirXp)} / ${xpToNext(state.heirLevel)} XP`}</small></div>
        <div class="xp-bar"><i style="width:${state.heirLevel >= HEIR_MAX_LEVEL ? 100 : Math.round(state.heirXp / xpToNext(state.heirLevel) * 100)}%"></i></div>
      </div>
      ${heirAttributesHTML()}
      ${window.Monarch ? Monarch.sheetHTML() : ''}
      <dl class="sheet-facts">
        <div><dt>Idade</dt><dd>${heirAge(heir)} anos</dd></div>
        <div><dt>Parentesco</dt><dd>${heir.tie}</dd></div>
      </dl>
      <p class="sheet-about">${heir.about}</p>
      <div class="sheet-section-label">EQUIPAMENTO</div>
      <div class="equip-grid">${EQUIP_SLOTS.map(({ slot, label }) => { const item = ITEMS[(state.equipment || BASIC_EQUIPMENT())[slot]]; return `<div class="equip-slot" title="${item ? `${item.about}${Object.keys(item.bonus || {}).length ? ` (${monarchBonusText(item.bonus)})` : ''}` : 'Vazio'}">${item ? pixelIcon(item.icon, 28) : ''}<span><small>${label}${item?.tier ? ` · T${item.tier}` : ''}</small><b>${item ? item.name : 'Vazio'}</b></span></div>`; }).join('')}</div>
    </section>` };
  },
  graveyard() {
    const region = currentMap === 'wilds' ? 'Wilds' : 'City';
    const here = actor => (actor.deathMap || actor.mapId || 'city') === currentMap && (actor.deathMapSet || actor.mapSet || 1) === currentMapSet;
    const dead = [...state.heroes, ...state.workers].filter(actor => !actor.alive && !actor.summon && here(actor)).sort((a, b) => (b.deathAt ?? -1) - (a.deathAt ?? -1));
    const heroes = dead.filter(actor => actor.className !== 'Peasant'), peasants = dead.filter(actor => actor.className === 'Peasant');
    const row = actor => `<li class="grave-row">${actorPortraitHTML(actor, 'grave-portrait')}
        <span><b>${actor.name}</b><small>${actorLabel(actor)} · Nível ${actor.level || 1}</small></span>
        <em>${actor.deathAt != null ? dateLabel(actor.deathAt) : 'Data esquecida'}${actor.deathBy ? `<br>por ${actor.deathBy}` : ''}</em></li>`;
    const group = (label, list, empty) => `<div class="sheet-section-label">${label} · ${list.length}</div>${list.length ? `<ul class="grave-list">${list.map(row).join('')}</ul>` : `<p class="sheet-house grave-empty">${empty}</p>`}`;
    return { cls: 'is-pause', html: `<section class="menu-card sheet graveyard">
      <div class="sheet-close-row"><button type="button" class="sheet-close" data-action="resume" aria-label="Fechar cemitério" title="Fechar cemitério">×</button></div>
      <div class="sheet-top"><img class="grave-crest" src="public/art/icon-heroes-cemetery-photo-v01.png" alt="Lápide memorial com espadas cruzadas">
        <div><span class="eyebrow">CEMITÉRIO · ${region.toUpperCase()}</span><h2>Os que ficaram em ${region}</h2><p class="heir-motto">${dead.length ? `${dead.length} ${dead.length === 1 ? 'nome' : 'nomes'}. Mais do que o padre consegue rezar de uma vez.` : 'Ninguém ainda. A terra está esperando com paciência.'}</p></div></div>
      ${group('HERÓIS', heroes, 'Nenhum herói caiu aqui. Por enquanto.')}
      ${group('CAMPONESES', peasants, 'Nenhum camponês enterrado aqui. Os outros acham suspeito.')}
    </section>` };
  },
  actor({ id }) {
    const actor = findActor(id);
    if (!actor) return { cls: 'is-pause', html: `<section class="menu-card"><header class="menu-card-head"><span class="eyebrow">FICHA</span><h2>Não está mais aqui</h2><p>Foi embora, morreu ou as duas coisas.</p></header><div class="menu-actions"><button type="button" class="primary" data-action="back">Voltar ao jogo</button></div></section>` };
    const level = actor.level || 1;
    return { cls: 'is-pause', html: `<section class="menu-card sheet">
      <div class="sheet-close-row"><button type="button" class="sheet-close" data-action="resume" aria-label="Fechar ficha" title="Fechar ficha">×</button></div>
      <div class="sheet-top">${actorPortraitHTML(actor, 'sheet-portrait')}
        <div><span class="eyebrow">FICHA · ${actor.className === 'Monster' ? 'MONSTRO' : actor.className === 'Bandit' ? 'LADRÃO' : actor.className === 'Wildlife' ? 'ANIMAL' : actor.className === 'Peasant' ? actorLabel(actor).toUpperCase() : 'PROTETOR'}</span><h2>${actor.name}</h2><p class="heir-motto">${actorLabel(actor)}</p></div></div>
      ${levelHTML(level, actor.xp || 0)}
      <p class="sheet-house">Vida agora: ${Math.ceil(hpOf(actor))} de ${maxHpOf(actor)}</p>
      ${attributesHTML(attributesAt(tableFor(actor), level), actor)}
      ${HEALER_CLASSES.includes(classOf(actor)) ? healerAbilitiesHTML(actor) : ''}
      ${MAGE_CLASSES.includes(classOf(actor)) ? mageAbilitiesHTML(actor) : ''}
      ${actor.trait ? `<p class="sheet-about"><b>${actor.trait}.</b> ${TRAITS[actor.trait] || ''}</p>` : ''}
      ${actor.profession === 'collector' ? collectorSheetHTML(actor) : actor.className === 'Peasant' ? `<dl class="info-lines sheet-work"><div><dt>Ofício</dt><dd>${actor.alive ? `<select class="sheet-prof-select" data-profession="${actor.id}" aria-label="Ofício de ${actor.name}"${actor.profession === 'collector' ? ' disabled' : ''}><option value="">Nenhum, faz o que aparece</option>${actor.profession === 'collector' ? '<option value="collector" selected>Cobrador · ofício da mansão</option>' : ''}${actor.profession === 'fisher' ? '<option value="fisher" selected disabled>Pescador · atribuído no mapa</option>' : ''}${Object.entries(PROFESSIONS).filter(([id]) => id !== 'fisher' && id !== 'collector').map(([id, prof]) => `<option value="${id}"${actor.profession === id ? ' selected' : ''}>${isFemalePeasant(actor) ? prof.fem : prof.name}</option>`).join('')}</select>` : professionName(actor)}</dd></div><div><dt>Trabalha</dt><dd>${workplaceOf(actor) ? siteLabel(workplaceOf(actor)) : 'Em lugar nenhum'}</dd></div><div><dt>Mora</dt><dd>${homeOf(actor) ? siteLabel(homeOf(actor)) : 'Casarão'}</dd></div><div><dt>Agora</dt><dd>${peasantActivity(actor)}</dd></div><div><dt>Carregando</dt><dd>${carryingText(actor.carrying) || (actor.carrying ? 'Uma carga' : 'Nada nas mãos')}</dd></div><div><dt>Alcoolismo · penalidade</dt><dd>${Math.floor(alcoholismOf(actor))}/100</dd></div><div><dt>Bolsa</dt><dd>${format(purseOf(actor))} de ouro · salário ${WORKER_WAGE} por dia</dd></div></dl>` : `<dl class="info-lines sheet-work"><div><dt>Alcoolismo · penalidade</dt><dd>${Math.floor(alcoholismOf(actor))}/100</dd></div><div><dt>Bolsa</dt><dd>${format(purseOf(actor))} de ouro</dd></div>${heroNeedsHTML(actor)}</dl>`}
      ${actor.className === 'Peasant' && actor.profession !== 'collector' ? `${tradesHTML(actor)}<div class="sheet-section-label">HABILIDADES</div><dl class="skill-grid">${SKILLS.map(skill => { const value = skillOf(actor, skill.id); return `<div><dt>${skill.name}</dt><dd><i style="width:${value}%"></i></dd><small>${Math.floor(value)}</small></div>`; }).join('')}</dl>` : ''}
      ${state.heroes.includes(actor) ? `<div class="sheet-section-label">INVENTÁRIO</div><dl class="info-lines sheet-work">${actor.inventory?.length ? Object.entries(actor.inventory.reduce((counts, grade) => { counts[grade] = (counts[grade] || 0) + 1; return counts; }, {})).map(([grade, count]) => `<div><dt>${remainsName(grade)}</dt><dd>${count}</dd></div>`).join('') : '<div><dt>Itens</dt><dd>Vazio</dd></div>'}</dl>` : ''}
      ${gearHTML(actor)}
      <p class="sheet-house">${actorOrigin(actor)}</p>
    </section>` };
  },
  gameOver() {
    const heir = heirById(state.heir);
    const first = heir ? heir.name.split(' ')[0] : 'O herdeiro';
    return { cls: 'is-pause', html: `<section class="menu-card">
      <header class="menu-card-head"><span class="eyebrow">FIM DE JOGO</span><h2>O Casarão caiu</h2>
        <p>${first} estava lá dentro. Os monstros não pediram licença, e as paredes não aguentaram. A herança volta para os credores, que ficaram com os escombros.</p></header>
      <div class="menu-actions">${game.slot && readSave(game.slot) ? `<button type="button" class="primary" data-action="load-slot" data-slot="${game.slot}">Carregar o último save</button>` : ''}<button type="button" data-action="dead-quit">Voltar ao menu principal</button></div>
    </section>` };
  },
  scenarioEnd({ servants, protectors }) {
    const heir = heirById(state.heir);
    const workers = state.workers.filter(worker => worker.alive);
    const heroes = state.heroes.filter(hero => hero.alive);
    const needS = Math.min(2, workers.length), needP = Math.min(3, heroes.length);
    const pickCard = (actor, kind, chosen) => `<button type="button" class="retinue-card${chosen.includes(String(actor.id)) ? ' selected' : ''}" data-action="toggle-retinue" data-kind="${kind}" data-id="${actor.id}">
        ${actorPortraitHTML(actor, 'retinue-portrait')}<span><b>${actor.name}</b><small>${actorLabel(actor)} · Nível ${actor.level || 1}</small></span></button>`;
    const ready = servants.length === needS && protectors.length === needP;
    return { cls: 'is-pause', html: `<section class="menu-card wide retinue">
      <header class="menu-card-head"><span class="eyebrow">FIM DO CAPÍTULO ${state.campaignChapter}</span><h2>${CAMPAIGN_CHAPTERS[state.campaignChapter - 1].title}</h2>
        <p>Por enquanto. Escolha quem segue com ${heir ? heir.name.split(' ')[0] : 'você'} para o castelo. O resto fica. Ninguém vai chorar.</p></header>
      <div class="heir-row-label">SERVOS · ${servants.length} DE ${needS}</div>
      <div class="retinue-grid">${workers.map(worker => pickCard(worker, 's', servants)).join('') || '<p class="save-empty">Nenhum servo sobrou.</p>'}</div>
      <div class="heir-row-label">PROTETORES · ${protectors.length} DE ${needP}</div>
      <div class="retinue-grid">${heroes.map(hero => pickCard(hero, 'p', protectors)).join('') || '<p class="save-empty">Nenhum protetor sobrou.</p>'}</div>
      <div class="menu-actions"><button type="button" class="primary" data-action="confirm-retinue" ${ready ? '' : 'disabled'}>Seguir para o castelo</button></div>
    </section>` };
  },
  retinueDone() {
    const r = state.retinue || { servants: [], protectors: [] };
    const names = list => list.map(actor => `<li><b>${actor.name}</b> · ${actorLabel(actor)} · Nível ${actor.level || 1}</li>`).join('');
    return { cls: 'is-pause', html: `<section class="menu-card">
      <header class="menu-card-head"><span class="eyebrow">COMITIVA FORMADA</span><h2>Quem segue com você</h2><p>${CAMPAIGN_CHAPTERS[state.campaignChapter] ? 'A comitiva está pronta para partir.' : 'Campanha concluída.'}</p></header>
      <div class="heir-row-label">SERVOS</div><ul class="retinue-list">${names(r.servants) || '<li>Ninguém.</li>'}</ul>
      <div class="heir-row-label">PROTETORES</div><ul class="retinue-list">${names(r.protectors) || '<li>Ninguém.</li>'}</ul>
      <div class="menu-actions">${state.retinue && CAMPAIGN_CHAPTERS[state.campaignChapter] ? '<button type="button" class="primary" data-action="next-chapter">Próximo capítulo</button>' : ''}<button type="button" data-action="resume">Continuar neste mapa</button><button type="button" data-action="save-quit">Voltar ao menu principal</button></div>
    </section>` };
  },
  confirm({ title, text, confirmLabel, danger }) {
    return { cls: menuMode(), html: `<section class="menu-card">
      <header class="menu-card-head"><span class="eyebrow">CONFIRMAR</span><h2>${title}</h2><p>${text}</p></header>
      <div class="menu-actions"><button type="button" class="${danger ? 'danger' : 'primary'}" data-action="confirm-yes">${confirmLabel}</button><button type="button" data-action="back">Cancelar</button></div>
    </section>` };
  },
  options() {
    return { cls: menuMode(), html: `<section class="menu-card">
      <header class="menu-card-head"><span class="eyebrow">OPÇÕES</span><h2>Opções</h2></header>
      <div class="option-list">
        <div class="option-row"><div><b>Som</b><small>Música e efeitos do jogo.</small></div>${segmented('sound', options.sound, [[1, 'Ligado'], [0, 'Desligado']])}</div>
        <div class="option-row"><div><b>Velocidade do jogo</b><small>Controla a passagem do tempo nesta partida.</small></div>${segmented('gameSpeed', state.speed, [[1, '1×'], [2, '2×'], [3, '3×']])}</div>
        <div class="option-row"><div><b>Salvar sozinho</b><small>Salva o jogo de tempos em tempos e quando você fecha a página.</small></div>${segmented('autosave', options.autosave, [[0, 'Desligado'], [1, '1 min'], [3, '3 min'], [5, '5 min']])}</div>
        <div class="option-row"><div><b>Zoom ao começar</b><small>Ampla, normal, próxima ou muito próxima. Dá pra trocar no mapa a qualquer hora.</small></div>${segmented('startZoom', options.startZoom, [[0, 'Ampla'], [1, 'Normal'], [2, 'Próxima'], [3, 'Muito próxima']])}</div>
        <div class="option-row"><div><b>Nomes dos personagens</b><small>Eles têm nome. Ninguém lembra qual.</small></div>${segmented('names', options.names, [['selected', 'Ao tocar'], ['always', 'Sempre']])}</div>
        <div class="option-row"><div><b>Aparência das construções</b><small>Só troca a arte. Não altera produção, custos, regras nem saves.</small></div>${segmented('buildingArtStyle', options.buildingArtStyle, [['dark', 'Escura'], ['color', 'Colorida']])}</div>
      </div>
      <div class="menu-actions"><button type="button" class="primary" data-action="back">Voltar</button></div>
    </section>` };
  },
  debug() {
    const used = allSaves().filter(entry => entry.record).length;
    return { cls: menuMode(), html: `<section class="menu-card">
      <header class="menu-card-head"><span class="eyebrow">AJUSTES DE INÍCIO</span><h2>Estoque e saves</h2><p>A quantidade inicial não altera as regras da partida.</p></header>
      <div class="option-list">
        <div class="option-row"><div><b>Estoque inicial</b><small>Alto mantém ouro e madeira em 1 bilhão e a pedra em 40 kg, repostos a cada segundo, em qualquer partida. Custos, consumo e todas as regras continuam iguais; o saldo só não acaba.</small></div>${segmented('startingStock', debug.startingStock === 'full' ? 1 : 0, [[0, 'Padrão'], [1, 'Alto']])}</div>
        <div class="option-row"><div><b>Editor de mapas</b><small>Covis e locais do cenário.</small></div><button type="button" class="small" data-action="editor">Abrir</button></div>
        <div class="option-row"><div><b>Apagar todos os saves</b><small>Remove os ${SAVE_SLOTS} slots deste navegador.</small></div><button type="button" class="danger small" data-action="wipe" ${used ? '' : 'disabled'}>Apagar</button></div>
      </div>
      <dl class="debug-info"><div><dt>Versão</dt><dd>${GAME_VERSION}</dd></div><div><dt>Slots usados</dt><dd>${used} / ${SAVE_SLOTS}</dd></div><div><dt>Jogo aberto</dt><dd>${game.slot ? `Slot ${game.slot}` : 'Nenhum'}</dd></div></dl>
      <div class="menu-actions"><button type="button" class="primary" data-action="back">Voltar</button></div>
    </section>` };
  },
  log() {
    const entries = (state.messageLog || []).slice().reverse();
    const safe = text => String(text).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
    const when = raw => { const minutes = Math.floor(raw); return `Dia ${Math.floor(minutes / 1440) + 1} · ${pad2(Math.floor(minutes / 60) % 24)}:${pad2(minutes % 60)}`; };
    return { cls: menuMode(), html: `<section class="menu-card wide">
      <header class="menu-card-head"><span class="eyebrow">LOG</span><h2>Mensagens do domínio</h2><p>${entries.length ? 'Da mais nova para a mais antiga. Ninguém leu as outras também.' : 'Nada aconteceu ainda. Aproveite enquanto dura.'}</p></header>
      ${entries.length ? `<ol class="message-log">${entries.map(entry => `<li><small>${when(entry.t)}</small><span>${safe(entry.text)}${entry.n > 1 ? ` <em>×${entry.n}</em>` : ''}</span></li>`).join('')}</ol>` : ''}
      <div class="menu-actions"><button type="button" class="primary" data-action="back">Voltar</button></div>
    </section>` };
  },
  // Continuação do primeiro objetivo: os credores levam o ouro e os nobres mandam cuidar dos mortos.
  debtPaid() {
    const heir = heirById(state.heir);
    const first = heir ? heir.name.split(' ')[0] : 'o herdeiro';
    return { cls: 'is-pause', html: `<section class="menu-card wide mission-story">
      <header class="menu-card-head"><span class="eyebrow">OBJETIVO 1 CUMPRIDO · A DÍVIDA</span><h2>Os credores levaram tudo. Os nobres gostaram.</h2>
        <p>À meia-noite, três homens de luto bateram no casarão e contaram as ${DEBT_GOLD} moedas duas vezes. Levaram todas. Deixaram um recibo e um cheiro de vela.</p>
        <p>De manhã chegou uma carta com o selo do Conselho dos Nobres. Eles ficaram impressionados: ninguém nunca tinha pago aquela dívida. Nem o falecido, que morreu justamente pra não pagar.</p>
        <p>O favor tem preço. Os mortos do Vale do Luto pararam de ficar deitados, e os ladrões da estrada acham que o vale agora tem dinheiro. Os nobres querem os dois problemas resolvidos antes do próximo enterro. Mandam ${first} cuidar disso. Pessoalmente, não: mandar heróis serve.</p></header>
      <div class="mission-rewards"><span class="reward-chip loss">−${DEBT_GOLD} ouro</span><span class="reward-chip gain">+${DEBT_FAVOR} Favor dos nobres</span></div>
      <p class="mission-goal"><b>Objetivo atual:</b> destrua um covil. Na aba Heróis, ofereça uma recompensa para destruí-lo.</p>
      <div class="menu-actions"><button type="button" class="primary" data-action="resume">Voltar ao jogo</button></div>
    </section>` };
  },
  pause() {
    const day = Math.floor(state.minutes / 1440) + 1;
    const clock = `${pad2(Math.floor(state.minutes / 60) % 24)}:${pad2(state.minutes % 60)}`;
    return { cls: 'is-pause', html: `<section class="menu-card narrow">
      <header class="menu-card-head"><span class="eyebrow">DIA ${day} · ${clock}</span><h2>Pausado</h2></header>
      ${menu.saveNotice ? `<p class="save-confirmation" role="status">${menu.saveNotice}</p>` : ''}
      <nav class="menu-list compact" aria-label="Menu de pausa">
        <button type="button" class="primary" data-action="resume">Voltar ao jogo</button>
        <button type="button" data-action="save">Salvar jogo</button>
        <button type="button" data-action="load">Carregar jogo</button>
        <button type="button" data-action="log">Log de mensagens</button>
        <button type="button" data-action="options">Opções</button>
        <button type="button" data-action="save-quit">Voltar ao menu principal</button>
      </nav>
    </section>` };
  },
};

function renderMenu() {
  const current = menu.stack[menu.stack.length - 1];
  if (!current) return;
  let screen;
  try {
    screen = SCREENS[current.name](current.params || {});
  } catch (error) {
    console.error(`Falha ao montar a tela ${current.name}`, error);
    if (current.name !== 'actor') throw error;
    const actor = findActor(current.params?.id);
    screen = {
      cls: 'is-pause',
      html: `<section class="menu-card sheet"><div class="sheet-close-row"><button type="button" class="sheet-close" data-action="resume" aria-label="Fechar ficha">×</button></div><header class="menu-card-head"><span class="eyebrow">FICHA</span><h2>${actor?.name || 'Unidade'}</h2><p>Não foi possível carregar todos os detalhes desta ficha.</p></header><p class="sheet-house">${actor?.className || 'Unidade'} · Nível ${actor?.level || 1}</p></section>`,
    };
  }
  const { cls, html } = screen;
  const layer = $('#menu-layer');
  layer.className = `menu-layer ${cls}${['sheet', 'actor', 'graveyard'].includes(current.name) ? ' sheet-open' : ''}`;
  layer.hidden = false;
  $('#menu-panel').innerHTML = html;
  addMenuBack(current.name);
  fitMenu();
  const panel = $('#menu-panel');
  // Tela inicial: nenhum botão começa selecionado; o destaque aparece só no hover/teclado.
  if (current.name !== 'title') (panel.querySelector('button.primary:not([disabled])') || panel.querySelector('button:not([disabled]):not(.menu-back)'))?.focus({ preventScroll: true });
}

// Todo menu tem Voltar no canto superior esquerdo. Os botões "Voltar" que ficavam embaixo saem,
// para não ter dois. A entrada e as telas que exigem uma escolha (fim de jogo, comitiva) não têm Voltar.
function addMenuBack(name) {
  if (['title', 'gameOver', 'scenarioEnd'].includes(name)) return;
  const card = $('#menu-panel').firstElementChild;
  if (!card) return;
  $$('#menu-panel .menu-actions button[data-action="back"], #menu-panel .menu-list button[data-action="back"]')
    .filter(button => button.textContent.trim() === 'Voltar')
    .forEach(button => button.remove());
  $$('#menu-panel .menu-actions').forEach(row => { if (!row.children.length) row.remove(); });
  const back = '<button type="button" class="menu-back" data-action="back" title="Voltar (Esc)">Voltar</button>';
  const closeRow = card.querySelector('.sheet-close-row');
  if (closeRow) closeRow.insertAdjacentHTML('afterbegin', back);
  else card.insertAdjacentHTML('afterbegin', `<div class="menu-back-row">${back}</div>`);
}

// A tela de menu encolhe o mínimo necessário para caber na altura da janela, sem rolagem.
// Escolha de herdeiro e Nobres não encolhem (as fotos ficariam minúsculas): essas rolam.
function fitMenu() {
  $('#menu-layer').scrollTop = 0;
  const card = $('#menu-panel').firstElementChild;
  if (!card || card.classList.contains('sheet') || card.classList.contains('heir-screen') || card.classList.contains('nobles-screen') || card.classList.contains('howto-screen')) return;
  card.style.zoom = '';
  const layer = $('#menu-layer');
  const pad = parseFloat(getComputedStyle(layer).paddingTop) + parseFloat(getComputedStyle(layer).paddingBottom);
  const available = window.innerHeight - pad - 6;
  let zoom = 1;
  for (let i = 0; i < 4; i++) {
    const height = card.getBoundingClientRect().height;
    if (height <= available || zoom <= 0.5) break;
    zoom = Math.max(0.5, zoom * available / height - 0.005);
    card.style.zoom = zoom.toFixed(3);
  }
}

function showScreen(name, params = {}) {
  menu.stack.push({ name, params });
  try {
    renderMenu();
  } catch (error) {
    menu.stack.pop();
    $('#menu-layer').hidden = true;
    game.running = !!game.slot;
    console.error(`Falha ao abrir a tela ${name}`, error);
    say('A tela não pôde ser aberta. A partida continuou normalmente.');
    return false;
  }
  game.running = false;
  if (name === 'gameMode' || name === 'saves' || name === 'campaignMap') queueScreenImages(HEIRS.map(heir => heirPortraitSrc(heir.id, 1)));
  if (name === 'heir' || name === 'intro') queueScreenImages([
    'public/art/mordavia-map.webp', 'public/art/mordavia-forest-layer.png',
    'public/art/mordavia-map02-city-v01.png', 'public/art/mordavia-map02-city-trees-v01.png',
    'public/art/mordavia-map02-tropical-city-ground-v05.png', 'public/art/mordavia-map02-tropical-city-trees-v05.png',
    'public/art/mordavia-map02-tropical-wilds-ground-v06.png', 'public/art/mordavia-map02-tropical-wilds-trees-v07.png',
    'public/art/mordavia-map-tropicalone.webp',
    'public/art/mordavia-map-tropicalone-happy.webp',
  ]);
  return true;
}

function closeMenu() {
  menu.stack = [];
  $('#menu-layer').hidden = true;
  if (game.slot) game.running = true;
}

function goBack() {
  if (menu.stack.length > 1) { menu.stack.pop(); renderMenu(); return; }
  if (game.slot) closeMenu();
}

function openPause() {
  if (!game.slot) return;
  menu.stack = [];
  showScreen('pause');
}

function confirmThen(params, onConfirm) {
  menu.pending = onConfirm;
  showScreen('confirm', params);
}

function toTitle() {
  game.slot = null;
  game.running = false;
  menu.stack = [];
  showScreen('title');
  setMusic('title');
}

function initMenus() {
  initMusic();
  applyOptions();
  $('#menu-panel').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const slot = Number(button.dataset.slot);
    if (button.dataset.set) {
      const name = button.dataset.set;
      const raw = button.dataset.value;
      const value = Number.isNaN(Number(raw)) ? raw : Number(raw);
      if (name === 'startingStock') setStartingStock(value === 1);
      else if (name === 'gameSpeed') {
        setGameSpeed(value);
      }
      else {
        options[name] = value;
        writeStore(OPTIONS_KEY, options);
        applyOptions();
        if (name === 'buildingArtStyle') { renderSites(); renderPanel(); }
      }
      renderMenu();
      return;
    }
    switch (button.dataset.action) {
      case 'heir-stat-up': adjustHeirAttribute(button.dataset.stat, 1); break;
      case 'heir-stat-down': adjustHeirAttribute(button.dataset.stat, -1); break;
      case 'continue': showScreen('continue'); break;
      case 'new': showScreen('gameMode'); break;
      case 'game-mode':
        if (button.dataset.mode === 'campaign') showScreen('campaignMap');
        else showScreen('freeMap');
        break;
      case 'campaign-map': {
        const picked = button.dataset.map;
        showScreen('saves', { mode: 'new', campaign: true, campaignMap: isTropicalOneMap(picked) ? picked : 'gptropic' });
        break;
      }
      case 'free-map': {
        const picked = Number(button.dataset.map);
        showScreen('saves', { mode: 'new', campaign: false, freeMap: [2, 3, 4, 5, 6].includes(picked) ? picked : 1 });
        break;
      }
      case 'load': showScreen('saves', { mode: 'load' }); break;
      case 'exit-game': {
        window.close();
        setTimeout(() => { if (!window.closed) button.innerHTML = '<span>Feche a janela</span>'; }, 250);
        break;
      }
      case 'nobles': showScreen('nobles'); break;
      case 'howto': showScreen('howto', { section: 0 }); break;
      case 'howto-section':
        menu.stack[menu.stack.length - 1].params.section = Number(button.dataset.index);
        renderMenu();
        $('.howto-body')?.scrollTo(0, 0);
        break;
      case 'economy': showScreen('economy'); break;
      case 'log': showScreen('log'); break;
      case 'equip-crafted-weapon': equipCraftedWeapon(button.dataset.actor, button.dataset.item); break;
      case 'options': showScreen('options'); break;
      case 'debug': showScreen('debug'); break;
      case 'editor': openEditor(); break;
      case 'back': goBack(); break;
      case 'resume': closeMenu(); break;
      case 'load-slot':
        if (game.slot && game.slot !== slot) confirmThen({ title: `Carregar o slot ${slot}?`, text: `O jogo aberto vai ser salvo no slot ${game.slot} antes. Por precaução, não por otimismo.`, confirmLabel: 'Carregar' }, () => { writeSave(game.slot); loadGame(slot); });
        else loadGame(slot);
        break;
      case 'new-slot': {
        const params = menu.stack.at(-1).params;
        const campaign = params.campaign;
        const freeMap = params.freeMap;
        const campaignMap = params.campaignMap;
        if (readSave(slot)) confirmThen({ title: `Novo jogo no slot ${slot}?`, text: 'O jogo que está lá some pra sempre.', confirmLabel: 'Começar novo', danger: true }, () => { menu.stack.pop(); showScreen('heir', { slot, selected: 0, campaign, freeMap, campaignMap }); });
        else showScreen('heir', { slot, selected: 0, campaign, freeMap, campaignMap });
        break;
      }
      case 'pick-heir': case 'pick-noble': {
        // Trocar de retrato redesenha a tela; a rolagem fica onde o jogador estava.
        const keepScroll = $('#menu-layer').scrollTop;
        menu.stack[menu.stack.length - 1].params.selected = Number(button.dataset.index);
        renderMenu();
        $('#menu-layer').scrollTop = keepScroll;
        break;
      }
      case 'choose-heir': {
        const picked = menu.stack[menu.stack.length - 1].params;
        showScreen('intro', { slot, heir: HEIRS[picked.selected].id, campaign: picked.campaign, freeMap: picked.freeMap, campaignMap: picked.campaignMap });
        break;
      }
      case 'accept': {
        const picked = menu.stack[menu.stack.length - 1].params;
        newGame(slot, picked.heir, picked.campaign, picked.freeMap, picked.campaignMap);
        break;
      }
      case 'delete-slot':
        confirmThen({ title: `Apagar o slot ${slot}?`, text: 'Esse jogo some pra sempre. Como a família anterior.', confirmLabel: 'Apagar', danger: true }, () => {
          deleteSave(slot);
          if (game.slot === slot) { toTitle(); return; }
          menu.stack.pop();
          renderMenu();
        });
        break;
      case 'wipe':
        confirmThen({ title: 'Apagar todos os saves?', text: 'Todos os jogos salvos deste navegador serão apagados. Um recomeço limpo, coisa rara em Mordavia.', confirmLabel: 'Apagar tudo', danger: true }, () => {
          for (let i = 1; i <= SAVE_SLOTS; i++) deleteSave(i);
          toTitle();
        });
        break;
      case 'toggle-retinue': {
        const params = menu.stack[menu.stack.length - 1].params;
        const list = button.dataset.kind === 's' ? params.servants : params.protectors;
        const cap = button.dataset.kind === 's' ? 2 : 3;
        const id = button.dataset.id;
        if (list.includes(id)) list.splice(list.indexOf(id), 1); else if (list.length < cap) list.push(id);
        renderMenu();
        break;
      }
      case 'next-chapter':
        showScreen('campaignBriefing', { chapter: state.campaignChapter + 1, slot: game.slot });
        break;
      case 'start-next-chapter': {
        if (!state.retinue || !CAMPAIGN_CHAPTERS[state.campaignChapter]) break;
        startGame(campaignState(state.campaignChapter + 1, state.heir, state), game.slot);
        break;
      }
      case 'confirm-retinue': {
        const params = menu.stack[menu.stack.length - 1].params;
        const copy = actor => { const { workplace, route, finalPoint, ...rest } = actor; return JSON.parse(JSON.stringify(rest)); };
        const selected = [...params.servants, ...params.protectors].map(findActor).filter(Boolean);
        if (!state.campaignChapter) {
          selected.forEach(actor => { actor.mapSet = 2; });
          state.mapSet = 2;
          currentMapSet = 2;
          switchMap(currentMap);
        }
        state.retinue = { scenario: state.campaignChapter, servants: params.servants.map(findActor).filter(Boolean).map(copy), protectors: params.protectors.map(findActor).filter(Boolean).map(copy) };
        renderSites(); renderHeroes();
        writeSave(game.slot);
        menu.stack = [];
        showScreen('retinueDone');
        break;
      }
      case 'confirm-yes': { const run = menu.pending; menu.pending = null; run?.(); break; }
      case 'pick-spec': {
        const actor = findActor(button.dataset.id);
        const spec = TRADE_BY_KEY[button.dataset.trade]?.specializations.find(item => item.key === button.dataset.spec);
        if (!actor || !spec) break;
        const { id, trade, spec: specKey } = button.dataset;
        confirmThen({ title: `${actor.name} vira ${spec.name}?`, text: 'A especialização é definitiva. A outra opção some pra sempre, como o resto da família.', confirmLabel: 'Escolher' }, () => { chooseSpecialization(id, trade, specKey); goBack(); });
        break;
      }
      case 'save': {
        const saved = writeSave(game.slot);
        menu.saveNotice = saved ? `Jogo salvo com sucesso · ${new Date(game.lastSaved).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}.` : 'Não foi possível salvar o jogo. O navegador recusou o armazenamento.';
        if (saved) say('Jogo salvo com sucesso.');
        renderMenu();
        break;
      }
      case 'save-quit': {
        if (writeSave(game.slot)) { say('Jogo salvo com sucesso.'); toTitle(); }
        else { menu.saveNotice = 'Não foi possível salvar o jogo. Você continua nesta partida.'; renderMenu(); }
        break;
      }
      case 'dead-quit': toTitle(); break;
    }
  });
  $('#menu-btn').addEventListener('click', openPause);
  $('#world-clock')?.addEventListener('click', event => {
    if (event.target.closest('#clock-speed-menu')) return;
    toggleClockSpeedMenu();
  });
  $('#world-clock')?.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleClockSpeedMenu();
    }
  });
  $('#clock-speed-menu')?.addEventListener('click', event => {
    const btn = event.target.closest('.speed-opt');
    if (!btn) return;
    event.stopPropagation();
    setGameSpeed(Number(btn.dataset.speed));
    toggleClockSpeedMenu(false);
  });
  $('#trees-toggle')?.addEventListener('click', () => { options.trees = options.trees === 0 ? 1 : 0; writeStore(OPTIONS_KEY, options); applyOptions(); });
  // Ofício escolhido na ficha do camponês: o mesmo setProfession da aba Ofícios. A ficha redesenha no mesmo ponto da rolagem.
  $('#menu-panel').addEventListener('change', event => {
    const select = event.target.closest('select[data-profession]');
    if (!select) return;
    setProfession(select.dataset.profession, select.value);
    const card = $('#menu-panel').firstElementChild;
    const keep = card?.scrollTop || 0;
    renderMenu();
    const fresh = $('#menu-panel').firstElementChild;
    if (fresh) fresh.scrollTop = keep;
  });
  const positionObjectiveMenu = () => {
    const map = $('#map-scene').getBoundingClientRect();
    const list = $('#objective-list');
    const top = Math.max(0, map.top), bottom = Math.min(window.innerHeight, map.bottom);
    list.style.setProperty('--objective-left', `${map.left + map.width / 2}px`);
    list.style.setProperty('--objective-top', `${(top + bottom) / 2}px`);
    list.style.setProperty('--objective-width', `${Math.max(0, map.width - 24)}px`);
  };
  $('#objective-journal').addEventListener('toggle', positionObjectiveMenu);
  window.addEventListener('resize', positionObjectiveMenu);
  // "Ver economia" saiu do quadro do objetivo: era o mesmo que a aba Economia.
  ['#grain', '#happiness'].forEach(sel => $(sel).closest('.stat').addEventListener('click', () => {
    if (!game.slot) return;
    state.tab = 'food';
    $$('.tab').forEach(tab => { const active = tab.dataset.tab === state.tab; tab.classList.toggle('active', active); tab.setAttribute('aria-selected', String(active)); });
    renderPanel();
  }));
  $('#favor').closest('.stat').addEventListener('click', () => {
    if (!game.slot) return;
    state.tab = 'economy';
    $$('.tab').forEach(tab => { const active = tab.dataset.tab === state.tab; tab.classList.toggle('active', active); tab.setAttribute('aria-selected', String(active)); });
    renderPanel();
  });
  $('#demand-alerts').addEventListener('click', event => {
    if (!event.target.closest('[data-demand-open]') || !game.slot) return;
    state.tab = 'economy';
    $$('.tab').forEach(tab => { const active = tab.dataset.tab === state.tab; tab.classList.toggle('active', active); tab.setAttribute('aria-selected', String(active)); });
    renderPanel();
  });
  $('#sheet-btn').addEventListener('click', () => { if (!game.slot) return; menu.stack = []; showScreen('sheet'); });
  $('#graveyard-btn').addEventListener('click', () => { if (!game.slot) return; menu.stack = []; showScreen('graveyard'); });
  $('#log-btn').addEventListener('click', () => { if (!game.slot) return; menu.stack = []; showScreen('log'); });
  // Clique fora de qualquer menu fecha o menu. No jogo, volta pro jogo; sem jogo aberto, volta pra tela de entrada.
  // A tela de entrada e o fim de cenário (que pede uma escolha) não fecham.
  $('#menu-layer').addEventListener('click', event => {
    // Só conta clique no fundo: um botão que acabou de trocar a tela já saiu da página e não é clique fora.
    if (!event.target.isConnected || event.target.closest('#menu-panel > *')) return;
    const top = menu.stack[menu.stack.length - 1]?.name;
    if (!top || top === 'title' || top === 'scenarioEnd' || top === 'gameOver') return;
    menu.pending = null;
    if (game.slot) closeMenu();
    else { menu.stack = []; showScreen('title'); }
  });
  // Inspetores sobre o mapa fecham ao clicar em qualquer área externa, inclusive outras interfaces.
  document.addEventListener('click', event => {
    const clockSpeedMenu = $('#clock-speed-menu');
    if (clockSpeedMenu && !clockSpeedMenu.hidden && !event.target.closest('#world-clock')) {
      toggleClockSpeedMenu(false);
    }
    const inspector = $('#site-inspector');
    if (!inspector || inspector.hidden || inspector.contains(event.target)) return;
    if (state.movingSite != null) cancelMove();
    state.selectedSite = null;
    selectedLairId = null;
    selectedFishingSpotId = null;
    state.demolishArmed = null;
    renderLairs(); renderSites(); renderFishingSpots(); renderPanel();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !$('#clock-speed-menu')?.hidden) {
      event.preventDefault();
      toggleClockSpeedMenu(false);
      return;
    }
    if (event.key === 'Escape' && !$('#inventory-layer').hidden) { event.preventDefault(); closeManorInventory(); return; }
    if (event.key !== 'Escape' || editor.active) return;
    if (!$('#menu-layer').hidden) {
      const top = menu.stack[menu.stack.length - 1]?.name;
      if (top === 'title') return;
      event.preventDefault();
      if (top === 'scenarioEnd' || top === 'gameOver') return;
      if (['pause', 'sheet', 'actor', 'graveyard', 'retinueDone'].includes(top)) closeMenu(); else goBack();
    } else if (state.selectedBuild) {
      cancelPlacement();
    } else if (state.movingSite != null) {
      cancelMove();
    } else if (state.placingBounty) {
      cancelBountyPlacement();
    } else if (selectedLairId != null) {
      selectedLairId = null;
      renderLairs(); renderPanel();
    } else if (state.selectedSite != null) {
      state.selectedSite = null; state.demolishArmed = null;
      renderSites(); renderPanel();
    } else {
      event.preventDefault();
      openPause();
    }
  });
  window.addEventListener('resize', () => { if (!$('#menu-layer').hidden) fitMenu(); });
  window.addEventListener('pagehide', () => { if (game.slot && options.autosave) writeSave(game.slot); });
  showScreen('title');
  setMusic('title');
}

// ==========================================================================
// Cenários e editor de mapas. Cada cenário guarda covis e locais de interesse no mesmo sistema
// de coordenadas do jogo: x em % da largura do mapa, y de 0 a 200 (como PATH_NODES).
// Save no modelo do editor do Ember Ashes: cada Salvar grava uma versão nova com número (v001, v002...),
// que vira a ativa no jogo; as versões ficam listadas para Carregar, Ativar ou Apagar (dois cliques).
// Tudo vai para este navegador e, com a pasta do jogo ligada, para data/scenarios/<arquivo>.js, que o
// index.html carrega. Vale o registro mais recente dos dois. O rascunho (o que ainda não foi salvo)
// fica guardado no navegador, como o rascunho aberto do editor do Ember.
// ==========================================================================
const SCENARIOS = [{ id: 1, name: 'Floresta', file: '01-floresta' }];
const PLACE_GROUPS = [{ id: 'lair', name: 'Covis' }, { id: 'poi', name: 'Locais' }];
const PLACE_TYPES = [
  { id: 'wolfDen', group: 'lair', name: 'Covil de lobos', icon: '<circle cx="6.5" cy="9.5" r="1.8"/><circle cx="10.5" cy="6" r="1.8"/><circle cx="15" cy="6.5" r="1.8"/><circle cx="18" cy="10.5" r="1.7"/><path d="M8 17.5c0-3.2 2.3-5.6 4.6-5.6s4.2 2.4 4.2 4.8c0 2-1.6 3-3.3 2.4-1.2-.4-1.9-.4-3 .1-1.6.6-2.5-.2-2.5-1.7z"/>' },
  { id: 'spiderNest', group: 'lair', name: 'Ninho de aranhas', icon: '<path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/><path d="M12 7.2l3.4 1.4 1.4 3.4-1.4 3.4-3.4 1.4-3.4-1.4L7.2 12l1.4-3.4z"/>' },
  { id: 'goblinDen', group: 'lair', name: 'Toca de goblins', icon: '<path d="M3 20c0-8 4-13 9-13s9 5 9 13"/><path d="M8 20c0-4 1.8-7 4-7s4 3 4 7M2 20h20"/>' },
  { id: 'trollDen', group: 'lair', name: 'Covil de troll', icon: '<path d="M5 19.5l7.5-7.5"/><path d="M11.5 13c-1.2-3 .8-7.2 4-8.2s4.6 1.8 3.4 4.2-4.4 4-7.4 4z"/>' },
  { id: 'graveyard', group: 'lair', name: 'Cemitério', icon: '<path d="M7 20V10a5 5 0 0 1 10 0v10"/><path d="M4 20h16M12 8.5v6.5M9.5 11h5"/>' },
  { id: 'crypt', group: 'lair', name: 'Cripta', icon: '<path d="M5 20V9l7-5 7 5v11"/><path d="M9.5 20v-6a2.5 2.5 0 0 1 5 0v6M3 20h18"/>' },
  { id: 'banditCamp', group: 'lair', name: 'Acampamento de ladrões', icon: '<path d="M3 19L12 5l9 14z"/><path d="M9 19l3-5.5 3 5.5"/>' },
  { id: 'ruins', group: 'poi', name: 'Ruínas', icon: '<path d="M3 20h18M5.5 20V9H9v11M15 20v-6.5h3.5V20M4.5 9h5.5M14 13.5h5.5M9 9l1.5-2.5"/>' },
  { id: 'shrine', group: 'poi', name: 'Santuário', icon: '<path d="M6 20v-9l6-6 6 6v9M4 20h16"/><path d="M12 10v6M10 12h4"/>' },
  { id: 'well', group: 'poi', name: 'Poço', icon: '<path d="M4 8.5l8-4.5 8 4.5M7 8.5V14M17 8.5V14M12 8.5V11"/><path d="M5 14h14v6H5z"/>' },
  { id: 'mine', group: 'poi', name: 'Mina', icon: '<path d="M4.5 9.5c4.2-4.4 10.8-4.4 15 0"/><path d="M12 6.4L7 20"/><path d="M14 20a4 4 0 0 1 6 0"/>' },
  { id: 'watchtower', group: 'poi', name: 'Torre de vigia', icon: '<path d="M8 20l1.5-11h5L16 20M7 9h10M8 9V5h8v4M10 5V3.5M14 5V3.5M5 20h14"/>' },
  { id: 'bridge', group: 'poi', name: 'Ponte', icon: '<path d="M2 11h20M4 11v6M20 11v6M7 17a5 5 0 0 1 10 0"/>' },
  { id: 'quarry', group: 'poi', name: 'Pedreira', icon: '<path d="M3 19l4-6 3 3 4-7 7 10z"/>' },
  { id: 'gallows', group: 'poi', name: 'Forca', icon: '<path d="M6 20V4h9M6 8l4-4M15 4v4M3 20h8"/><circle cx="15" cy="10" r="2"/>' },
  { id: 'crossroads', group: 'poi', name: 'Encruzilhada', icon: '<path d="M12 21V3M12 6h7l2 2-2 2h-7M12 12H5l-2 2 2 2h7"/>' },
];
const placeType = id => PLACE_TYPES.find(type => type.id === id);
const scenarioDef = id => SCENARIOS.find(item => item.id === id) || SCENARIOS[0];
const scenarioKey = id => `mordavia.scenario.${pad2(id)}`;
const scenarioDraftKey = id => `mordavia.scenario.${pad2(id)}.draft`;
const scenarioTitle = id => `Cenário ${pad2(id)} · ${scenarioDef(id).name}`;
const scenarioFilePath = id => `data/scenarios/${scenarioDef(id).file}.js`;
const versionLabel = serial => `v${String(serial).padStart(3, '0')}`;
const editor = { active: false, scenario: 1, record: null, places: [], base: null, tool: null, group: 'lair', selected: null, drag: null, preview: false, armedDelete: null, status: '' };
let worldScenario = null;

// Troca única: os covis de lobos vão para onde estavam os trolls, e os trolls descem para onde
// estavam os lobos. Cada covil de lobos troca de lugar com o covil de troll mais perto dele.
// Vale para todas as versões salvas e para o rascunho do editor, e roda uma vez só por navegador.
(function swapWolfAndTrollDens() {
  const doneKey = 'mordavia.fix.swapWolfTroll.v1';
  try { if (localStorage.getItem(doneKey)) return; } catch { return; }
  const swapIn = places => {
    if (!Array.isArray(places)) return;
    const trolls = places.filter(place => place?.type === 'trollDen');
    places.filter(place => place?.type === 'wolfDen').forEach(wolf => {
      if (!trolls.length) return;
      const near = trolls.reduce((best, troll) => Math.hypot(troll.x - wolf.x, (troll.y - wolf.y) / 2) < Math.hypot(best.x - wolf.x, (best.y - wolf.y) / 2) ? troll : best);
      trolls.splice(trolls.indexOf(near), 1);
      [wolf.x, wolf.y, near.x, near.y] = [near.x, near.y, wolf.x, wolf.y];
    });
  };
  const fix = (key, apply) => {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      if (!data) return;
      apply(data);
      localStorage.setItem(key, JSON.stringify(data));
    } catch {}
  };
  SCENARIOS.forEach(def => {
    fix(scenarioKey(def.id), data => { swapIn(data.places); (data.versions || []).forEach(version => swapIn(version?.places)); });
    fix(scenarioDraftKey(def.id), data => swapIn(data.places));
  });
  try { localStorage.setItem(doneKey, '1'); } catch {}
})();

const cleanPlaces = list => (Array.isArray(list) ? list : []).filter(place => placeType(place?.type) && Number.isFinite(+place.x) && Number.isFinite(+place.y))
  .map(place => ({ id: String(place.id), type: place.type, x: +place.x, y: +place.y,
    ...(place.mapId === 'city' || place.mapId === 'wilds' ? { mapId: place.mapId } : {}),
    ...(place.type === 'quarry' && Number.isFinite(+place.initialUnits) ? { initialUnits: Math.max(0, +place.initialUnits) } : {}),
    ...(place.type === 'mine' ? { rank: METAL_DEPOSIT_RANKS.some(rank => rank.id === place.rank) ? place.rank : 'II' } : {}) }));
// O registro de um cenário: {id, name, updatedAt, active, versions: [{serial, savedAt, places}]}.
// Aceita o formato antigo ({savedAt, places}) como a versão 1.
function normalizeRecord(data) {
  if (!data || typeof data !== 'object') return null;
  if (Array.isArray(data.versions)) {
    const versions = data.versions.filter(item => Number.isInteger(item?.serial) && item.serial > 0)
      .map(item => ({ serial: item.serial, savedAt: item.savedAt || 0, places: cleanPlaces(item.places) })).sort((a, b) => a.serial - b.serial);
    return { updatedAt: data.updatedAt || 0, active: versions.some(item => item.serial === data.active) ? data.active : versions.at(-1)?.serial ?? null, versions };
  }
  if (Array.isArray(data.places) && (data.places.length || data.savedAt))
    return { updatedAt: data.savedAt || 0, active: 1, versions: [{ serial: 1, savedAt: data.savedAt || 0, places: cleanPlaces(data.places) }] };
  return null;
}
function loadScenarioRecord(id) {
  const def = scenarioDef(id);
  let local = null;
  try { local = normalizeRecord(JSON.parse(localStorage.getItem(scenarioKey(def.id)))); } catch {}
  const fromFile = normalizeRecord(window.MORDAVIA_SCENARIOS?.[def.id]);
  const best = [local, fromFile].filter(Boolean).sort((a, b) => b.updatedAt - a.updatedAt)[0];
  return { id: def.id, name: def.name, updatedAt: best?.updatedAt || 0, active: best?.active ?? null, versions: best?.versions || [] };
}
const activeVersion = record => record.versions.find(item => item.serial === record.active) || record.versions.at(-1) || null;
// O que o jogo mostra: a versão ativa do cenário.
function loadScenario(id) {
  const record = loadScenarioRecord(id);
  return { id: record.id, name: record.name, serial: activeVersion(record)?.serial ?? null, places: activeVersion(record)?.places || [] };
}
function scenarioFileText(record) {
  const json = JSON.stringify({ id: record.id, name: record.name, updatedAt: record.updatedAt, active: record.active, versions: record.versions }, null, 2);
  return `// ${scenarioTitle(record.id)}. Gravado pelo editor de mapas do jogo: cada Salvar é uma versão; "active" é a que o jogo usa.\n// x em % da largura do mapa, y de 0 a 200.\n(window.MORDAVIA_SCENARIOS = window.MORDAVIA_SCENARIOS || {})[${record.id}] = ${json};\n`;
}

// Covis e locais no mapa. No jogo (e no preview do editor) só aparecem; editando, viram botões que dá pra arrastar.
function placeMarkerHTML(place, editable) {
  const type = placeType(place.type);
  const tag = editable ? 'button' : 'div';
  const name = place.type === 'mine' ? `Mina · ${place.rank || 'II'}` : type.name;
  return `<${tag} ${editable ? 'type="button" ' : ''}class="poi ${type.group}${editable && editor.selected === place.id ? ' selected' : ''}" data-place="${place.id}" style="--x:${place.x}%;--y:${place.y / WORLD_Y_UNITS * 100}%;z-index:${Math.round(place.y * 10)}" title="${name}"><span class="poi-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${type.icon}</svg></span><small>${name}</small></${tag}>`;
}
function renderPlaces() {
  const editing = editor.active && !editor.preview;
  let places = editor.active ? editor.places : worldScenario?.places || [];
  places = places.filter(place => place.type !== 'quarry');
  const layer = $('#poi-layer');
  layer.classList.toggle('editing', editing);
  layer.innerHTML = places.map(place => placeMarkerHTML(place, editing)).join('');
  // A sombra do objeto escolhido segue o mouse antes do clique: o preview de onde ele vai ficar.
  if (editing && editor.tool) layer.insertAdjacentHTML('beforeend', placeMarkerHTML({ id: 'ghost', type: editor.tool, x: -50, y: -50 }, false).replace('class="poi ', 'class="poi ghost '));
}

// A pasta do jogo fica lembrada no navegador (IndexedDB) depois da primeira vez.
const FOLDER_DB = 'mordavia-editor';
function folderStore(mode, value) {
  return new Promise(resolve => {
    try {
      const open = indexedDB.open(FOLDER_DB, 1);
      open.onupgradeneeded = () => open.result.createObjectStore('handles');
      open.onerror = () => resolve(null);
      open.onsuccess = () => {
        try {
          const tx = open.result.transaction('handles', mode);
          const request = mode === 'readwrite' ? tx.objectStore('handles').put(value, 'gameFolder') : tx.objectStore('handles').get('gameFolder');
          request.onsuccess = () => resolve(mode === 'readwrite' ? true : request.result || null);
          request.onerror = () => resolve(null);
        } catch { resolve(null); }
      };
    } catch { resolve(null); }
  });
}
async function gameFolder(ask) {
  let folder = await folderStore('readonly');
  if (folder) {
    let permission = await folder.queryPermission({ mode: 'readwrite' });
    if (permission !== 'granted' && ask) permission = await folder.requestPermission({ mode: 'readwrite' });
    if (permission === 'granted') return folder;
  }
  if (!ask) return null;
  folder = await window.showDirectoryPicker({ id: 'wasteland-farming', mode: 'readwrite' });
  try { await folder.getFileHandle('index.html'); await folder.getFileHandle('app.js'); } catch { throw new Error('wrong-folder'); }
  await folderStore('readwrite', folder);
  return folder;
}
// Como o Ember: grava, lê de volta e confere. Se não bater, avisa que não salvou o arquivo.
async function writeScenarioFile(record, ask) {
  if (!window.showDirectoryPicker) return 'unsupported';
  const folder = await gameFolder(ask);
  if (!folder) return 'unlinked';
  const text = scenarioFileText(record);
  const dir = await (await folder.getDirectoryHandle('data', { create: true })).getDirectoryHandle('scenarios', { create: true });
  const handle = await dir.getFileHandle(`${scenarioDef(record.id).file}.js`, { create: true });
  const writable = await handle.createWritable();
  await writable.write(text);
  await writable.close();
  if (await (await handle.getFile()).text() !== text) throw new Error('mismatch');
  return 'ok';
}
function downloadScenarioFile(record) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([scenarioFileText(record)], { type: 'text/javascript' }));
  link.download = `${scenarioDef(record.id).file}.js`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function setEditorStatus(text) {
  editor.status = text;
  if (editor.active && $('#editor-status')) $('#editor-status').textContent = text;
}
// Grava o registro (versões e qual está ativa) no navegador e no arquivo. ask = true só em cliques
// (Salvar, Ativar, Apagar): pode abrir a escolha da pasta do jogo na primeira vez.
let editorWrite = Promise.resolve();
function persistRecord(done, ask = true) {
  const record = editor.record;
  record.updatedAt = Date.now();
  const stored = { id: record.id, name: record.name, updatedAt: record.updatedAt, active: record.active, versions: record.versions };
  try { localStorage.setItem(scenarioKey(record.id), JSON.stringify(stored)); } catch {}
  (window.MORDAVIA_SCENARIOS = window.MORDAVIA_SCENARIOS || {})[record.id] = JSON.parse(JSON.stringify(stored));
  const run = () => writeScenarioFile(stored, ask);
  // O seletor de pasta só abre direto do clique; por isso a gravação pedida por clique não espera a fila.
  editorWrite = (ask ? run() : editorWrite.then(run)).then(result => {
    if (result === 'ok') return setEditorStatus(`${done} Gravado neste navegador e em ${scenarioFilePath(record.id)}.`);
    if (result === 'unsupported') {
      if (ask) downloadScenarioFile(stored);
      return setEditorStatus(`${done} Este navegador não grava na pasta do jogo: baixei o ${scenarioDef(record.id).file}.js; ponha em data/scenarios.`);
    }
    setEditorStatus(`${done} Gravado só neste navegador: escolha a pasta do jogo para gravar o arquivo.`);
  }).catch(error => {
    setEditorStatus(error?.message === 'wrong-folder' ? `${done} Gravado só neste navegador: essa não é a pasta do jogo (a do JOGAR.bat).`
      : error?.name === 'AbortError' ? `${done} Gravado só neste navegador: a pasta do jogo não foi escolhida.`
      : `${done} NÃO GRAVOU o arquivo ${scenarioFilePath(record.id)}; ficou só neste navegador.`);
  });
  return editorWrite;
}

// O rascunho: as mudanças ainda não salvas. Fica no navegador a cada mudança, para não perder nada.
const placesKey = places => JSON.stringify(places.map(({ type, x, y }) => [type, x, y]));
const draftDirty = () => placesKey(editor.places) !== placesKey(activeVersionOf(editor.base)?.places || []);
const activeVersionOf = serial => editor.record.versions.find(item => item.serial === serial) || null;
function keepDraft() {
  try {
    if (draftDirty()) localStorage.setItem(scenarioDraftKey(editor.scenario), JSON.stringify({ base: editor.base, places: editor.places }));
    else localStorage.removeItem(scenarioDraftKey(editor.scenario));
  } catch {}
}
function editorChanged() {
  keepDraft();
  renderEditor();
}

function saveVersion() {
  const record = editor.record;
  const serial = Math.max(0, ...record.versions.map(item => item.serial)) + 1;
  record.versions.push({ serial, savedAt: Date.now(), places: editor.places.map(place => ({ ...place })) });
  record.active = serial;
  editor.base = serial;
  editor.armedDelete = null;
  keepDraft();
  renderEditor();
  persistRecord(`Salvo: ${versionLabel(serial)}, ativa no jogo.`);
}
function loadVersion(serial) {
  const version = activeVersionOf(serial);
  if (!version) return;
  editor.places = version.places.map(place => ({ ...place }));
  editor.base = serial;
  editor.selected = null;
  editor.armedDelete = null;
  keepDraft();
  renderEditor();
  setEditorStatus(`Aberta a ${versionLabel(serial)}.`);
}
function activateVersion(serial) {
  editor.record.active = serial;
  editor.armedDelete = null;
  renderEditor();
  persistRecord(`${versionLabel(serial)} agora é a ativa no jogo.`);
}
function deleteVersion(serial) {
  if (editor.armedDelete !== serial) {
    editor.armedDelete = serial;
    renderEditor();
    return setEditorStatus(`Clique de novo em Confirmar para apagar a ${versionLabel(serial)}. Isso não tem volta.`);
  }
  const record = editor.record;
  record.versions = record.versions.filter(item => item.serial !== serial);
  if (record.active === serial) record.active = record.versions.at(-1)?.serial ?? null;
  if (editor.base === serial) editor.base = null;
  editor.armedDelete = null;
  keepDraft();
  renderEditor();
  persistRecord(`${versionLabel(serial)} apagada.${record.active ? ` Ativa no jogo: ${versionLabel(record.active)}.` : ''}`);
}

const savedAtText = time => time ? new Date(time).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
function versionsHTML() {
  const versions = [...editor.record.versions].reverse();
  if (!versions.length) return `<p class="editor-hint">Nenhuma versão ainda. Salvar grava a ${versionLabel(1)} em ${scenarioFilePath(editor.scenario)}.</p>`;
  return `<ol class="editor-versions">${versions.map(item => {
    const active = item.serial === editor.record.active;
    return `<li class="${active ? 'active' : ''}${item.serial === editor.base ? ' open' : ''}"><b>${versionLabel(item.serial)}</b><span>${savedAtText(item.savedAt)} · ${item.places.length} ${item.places.length === 1 ? 'local' : 'locais'}${active ? ' · ativa no jogo' : ''}${item.serial === editor.base ? ' · aberta' : ''}</span>
      <div><button type="button" data-version-load="${item.serial}">Carregar</button><button type="button" data-version-activate="${item.serial}"${active ? ' disabled' : ''}>Ativar</button><button type="button" class="danger" data-version-delete="${item.serial}">${editor.armedDelete === item.serial ? 'Confirmar' : 'Apagar'}</button></div></li>`;
  }).join('')}</ol>`;
}
function editorPanelHTML() {
  const tools = PLACE_TYPES.filter(type => type.group === editor.group).map(type => `<button type="button" class="editor-tool is-${type.group}${editor.tool === type.id ? ' active' : ''}" data-tool="${type.id}" aria-pressed="${editor.tool === type.id}"><svg viewBox="0 0 24 24" aria-hidden="true">${type.icon}</svg><span>${type.name}</span></button>`).join('');
  const groups = PLACE_GROUPS.map(group => `<button type="button" class="editor-group${editor.group === group.id ? ' active' : ''}" data-group="${group.id}">${group.name} <i>${PLACE_TYPES.filter(type => type.group === group.id).length}</i></button>`).join('');
  const place = editor.places.find(item => item.id === editor.selected);
  const count = editor.places.length;
  const dirty = draftDirty();
  return `<header class="editor-head"><span class="eyebrow">EDITOR DE MAPAS</span>
      <select id="editor-scenario" aria-label="Cenário">${SCENARIOS.map(item => `<option value="${item.id}"${item.id === editor.scenario ? ' selected' : ''}>${scenarioTitle(item.id)}</option>`).join('')}</select></header>
    <div class="editor-groups" role="tablist">${groups}</div>
    <div class="editor-tools">${tools}</div>
    <div class="editor-selected">${place ? `<span><b>${placeType(place.type).name}</b> · x ${place.x.toFixed(1)} · y ${place.y.toFixed(1)}</span><button type="button" class="editor-remove" data-remove="${place.id}">Remover</button>` : `<span>${count ? `${count} ${count === 1 ? 'local' : 'locais'} no mapa` : 'Nada no mapa ainda'}${editor.base ? ` · da ${versionLabel(editor.base)}` : ''}${dirty ? ' · <em>mudanças não salvas</em>' : ''}</span>`}</div>
    ${place?.type === 'mine' ? `<label class="editor-rank"><span>Ranking do depósito</span><select data-deposit-rank="${place.id}">${METAL_DEPOSIT_RANKS.map(rank => `<option value="${rank.id}"${(place.rank || 'II') === rank.id ? ' selected' : ''}>${rank.id} · ${rank.name}</option>`).join('')}</select></label>` : ''}
    <p class="editor-hint">Escolha um objeto e clique no mapa. Arraste para mover. Botão direito ou Delete remove. Esc solta o objeto.</p>
    <div class="editor-actions"><button type="button" class="editor-save" id="editor-save">Salvar</button><button type="button" class="editor-preview${editor.preview ? ' active' : ''}" id="editor-preview" aria-pressed="${editor.preview}">Preview</button><button type="button" class="editor-exit" id="editor-exit">Sair</button></div>
    <p class="editor-status" id="editor-status">${editor.status}</p>
    <div class="food-label">VERSÕES</div>${versionsHTML()}`;
}
function renderEditor() {
  $('#editor-card').innerHTML = editorPanelHTML();
  document.body.classList.toggle('map-preview', editor.preview);
  $('#map-scene').classList.toggle('placing', !!editor.tool && !editor.preview);
  renderPlaces();
}
function openEditor() {
  menu.stack = [];
  $('#menu-layer').hidden = true;
  game.running = false;
  editor.active = true;
  editor.record = loadScenarioRecord(editor.scenario);
  editor.base = activeVersion(editor.record)?.serial ?? null;
  editor.places = (activeVersion(editor.record)?.places || []).map(place => ({ ...place }));
  let draft = null;
  try { draft = JSON.parse(localStorage.getItem(scenarioDraftKey(editor.scenario))); } catch {}
  if (draft && Array.isArray(draft.places)) { editor.places = cleanPlaces(draft.places); editor.base = activeVersionOf(draft.base) ? draft.base : null; }
  editor.tool = null;
  editor.selected = null;
  editor.preview = false;
  editor.armedDelete = null;
  editor.status = draftDirty() ? 'Rascunho reaberto: as mudanças ainda não foram salvas.' : editor.base ? `Aberta a ${versionLabel(editor.base)}, ativa no jogo.` : 'Nada salvo ainda.';
  document.body.classList.add('map-editing');
  $('#editor-card').hidden = false;
  sizeWorld(); renderCamera();
  renderEditor();
}
function closeEditor() {
  editor.active = false;
  editor.drag = null;
  editor.preview = false;
  document.body.classList.remove('map-editing', 'map-preview');
  $('#editor-card').hidden = true;
  $('#map-scene').classList.remove('placing');
  worldScenario = loadScenario(state.scenario || 1);
  renderPlaces();
  sizeWorld(); renderCamera();
  toTitle();
}
function selectPlace(id) {
  editor.selected = id;
  renderEditor();
}
const editorCoord = (value, max) => Math.round(Math.max(2, Math.min(max - 2, value)) * 10) / 10;
function addPlace(x, y) {
  const place = { id: `p${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`, type: editor.tool, x: editorCoord(x, 100), y: editorCoord(y, WORLD_Y_UNITS), ...(editor.tool === 'mine' ? { rank: 'II' } : {}) };
  editor.places.push(place);
  editor.selected = place.id;
  editorChanged();
}
function removePlace(id) {
  editor.places = editor.places.filter(place => place.id !== id);
  if (editor.selected === id) editor.selected = null;
  editorChanged();
}

function initEditor() {
  const scene = $('#map-scene');
  const layer = $('#poi-layer');
  $('#editor-card').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const data = button.dataset;
    if (data.tool) { editor.tool = editor.tool === data.tool ? null : data.tool; editor.preview = false; renderEditor(); }
    else if (data.group) { editor.group = data.group; renderEditor(); }
    else if (data.remove) removePlace(data.remove);
    else if (data.versionLoad) loadVersion(Number(data.versionLoad));
    else if (data.versionActivate) activateVersion(Number(data.versionActivate));
    else if (data.versionDelete) deleteVersion(Number(data.versionDelete));
    else if (button.id === 'editor-save') saveVersion();
    else if (button.id === 'editor-preview') { editor.preview = !editor.preview; editor.tool = null; editor.selected = null; renderEditor(); }
    else if (button.id === 'editor-exit') closeEditor();
  });
  $('#editor-card').addEventListener('change', event => {
    if (event.target.dataset.depositRank) {
      const place = editor.places.find(item => item.id === event.target.dataset.depositRank);
      if (place) { place.rank = event.target.value; keepDraft(); renderEditor(); }
      return;
    }
    if (event.target.id !== 'editor-scenario') return;
    editor.scenario = Number(event.target.value);
    openEditor();
  });
  scene.addEventListener('click', event => {
    if (!editor.active || editor.preview || camera.dragMoved || event.target.closest('.poi:not(.ghost), .map-tools')) return;
    if (editor.tool) { const { x, y } = worldPoint(event); addPlace(x, y); }
    else if (editor.selected) selectPlace(null);
  });
  scene.addEventListener('pointermove', event => {
    const ghost = editor.active && !editor.preview && editor.tool ? $('.poi.ghost', layer) : null;
    if (!ghost) return;
    const { x, y } = worldPoint(event);
    ghost.style.setProperty('--x', `${editorCoord(x, 100)}%`);
    ghost.style.setProperty('--y', `${editorCoord(y, WORLD_Y_UNITS) / WORLD_Y_UNITS * 100}%`);
    ghost.style.zIndex = '2000';
  });
  scene.addEventListener('pointerleave', () => { const ghost = $('.poi.ghost', layer); if (ghost) ghost.style.setProperty('--x', '-50%'); });
  scene.addEventListener('contextmenu', event => {
    if (!editor.active) return;
    event.preventDefault();
    if (editor.preview) return;
    const marker = event.target.closest('.poi:not(.ghost)');
    if (marker) removePlace(marker.dataset.place);
    else if (editor.tool) { editor.tool = null; renderEditor(); }
  });
  layer.addEventListener('pointerdown', event => {
    const marker = event.target.closest('.poi:not(.ghost)');
    if (!editor.active || editor.preview || !marker || event.button !== 0) return;
    editor.drag = { id: marker.dataset.place, pointerId: event.pointerId, x: event.clientX, y: event.clientY, moved: false, marker };
    try { marker.setPointerCapture(event.pointerId); } catch {}
    editor.selected = marker.dataset.place;
    $('#editor-card').innerHTML = editorPanelHTML();
    $$('.poi', layer).forEach(item => item.classList.toggle('selected', item === marker));
  });
  layer.addEventListener('pointermove', event => {
    const drag = editor.drag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (!drag.moved && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 4) return;
    drag.moved = true;
    const place = editor.places.find(item => item.id === drag.id);
    if (!place) return;
    const { x, y } = worldPoint(event);
    place.x = editorCoord(x, 100);
    place.y = editorCoord(y, WORLD_Y_UNITS);
    drag.marker.style.setProperty('--x', `${place.x}%`);
    drag.marker.style.setProperty('--y', `${place.y / WORLD_Y_UNITS * 100}%`);
    drag.marker.style.zIndex = String(Math.round(place.y * 10));
  });
  // Ao soltar, só o painel é redesenhado: o marcador fica no lugar e o clique que vem depois cai nele.
  const endDrag = event => {
    const drag = editor.drag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    editor.drag = null;
    if (drag.moved) { keepDraft(); $('#editor-card').innerHTML = editorPanelHTML(); }
  };
  layer.addEventListener('pointerup', endDrag);
  layer.addEventListener('pointercancel', endDrag);
  document.addEventListener('keydown', event => {
    if (!editor.active || event.target.closest?.('select, input')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      if (editor.preview) { editor.preview = false; renderEditor(); }
      else if (editor.tool) { editor.tool = null; renderEditor(); }
      else if (editor.selected) selectPlace(null);
    } else if ((event.key === 'Delete' || event.key === 'Backspace') && editor.selected && !editor.preview) { event.preventDefault(); removePlace(editor.selected); }
  });
  worldScenario = loadScenario(state.scenario || 1);
  renderPlaces();
}

// ==========================================================================
// O jogador arruma o painel: arrasta as abas e os blocos (Objetivo, abas, mensagens) na ordem que quiser.
// A ordem fica nas opções deste navegador e vale para todas as partidas. Clique simples continua sendo
// clique; só vira arrasto depois de mover o ponteiro alguns pixels.
// ==========================================================================
function makeSortable({ container, items, handle, save }) {
  let drag = null;
  container.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    const item = event.target.closest(handle)?.closest(items);
    if (!item || item.parentElement !== container) return;
    drag = { item, x: event.clientX, y: event.clientY, id: event.pointerId, moving: false };
  });
  container.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    if (!drag.moving) {
      if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 8) return;
      drag.moving = true;
      try { container.setPointerCapture(event.pointerId); } catch {}
      drag.item.classList.add('sort-dragging');
      document.body.classList.add('sorting');
    }
    event.preventDefault();
    const children = [...container.children];
    const target = children.find(el => {
      if (el === drag.item || el.hidden || !el.matches(items)) return false;
      const r = el.getBoundingClientRect();
      return event.clientX >= r.left && event.clientX <= r.right && event.clientY >= r.top && event.clientY <= r.bottom;
    });
    if (!target) return;
    const before = children.indexOf(drag.item) > children.indexOf(target);
    container.insertBefore(drag.item, before ? target : target.nextSibling);
  });
  const end = event => {
    if (!drag || event.pointerId !== drag.id) return;
    const moved = drag.moving;
    drag.item.classList.remove('sort-dragging');
    document.body.classList.remove('sorting');
    drag = null;
    if (!moved) return;
    save([...container.children].filter(el => el.matches(items)));
    // O clique que o navegador manda ao soltar não pode abrir a aba nem o LOG.
    const swallow = click => { click.stopPropagation(); click.preventDefault(); };
    window.addEventListener('click', swallow, true);
    setTimeout(() => window.removeEventListener('click', swallow, true), 60);
  };
  container.addEventListener('pointerup', end);
  container.addEventListener('pointercancel', end);
}

function applySavedOrder(container, items, keyOf, order) {
  if (!Array.isArray(order)) return;
  const nodes = [...container.children].filter(el => el.matches(items));
  order.forEach(id => { const el = nodes.find(node => keyOf(node) === id); if (el) container.appendChild(el); });
  nodes.filter(node => !order.includes(keyOf(node))).forEach(node => container.appendChild(node));
}

function initPanelSorting() {
  const panel = $('.side-panel');
  const tabs = $('.tabs');
  if (!panel || !tabs) return;
  [['.objective-card', 'objective'], ['.command-card', 'command'], ['.event-card', 'event']].forEach(([selector, id]) => { const el = $(selector); if (el) el.dataset.block = id; });
  $$('.objective-head, .event-card').forEach(el => { el.title = 'Arraste para mudar a ordem do painel'; });
  $$('.tab').forEach(el => { el.title = 'Clique para abrir · arraste para mudar a ordem'; });
  applySavedOrder(panel, '[data-block]', el => el.dataset.block, options.panelOrder);
  applySavedOrder(tabs, '.tab', el => el.dataset.tab, options.tabOrder);
  makeSortable({ container: panel, items: '[data-block]', handle: '.objective-head, .event-card, .panel-title',
    save: list => { options.panelOrder = list.map(el => el.dataset.block); writeStore(OPTIONS_KEY, options); } });
  makeSortable({ container: tabs, items: '.tab', handle: '.tab',
    save: list => { options.tabOrder = list.map(el => el.dataset.tab); writeStore(OPTIONS_KEY, options); } });
}

function init() {
  initCamera();
  initPanelSorting();
  initRatePops();
  const scene = $('#map-scene');
  $('#inventory-layer').addEventListener('click', event => { if (event.target.closest('[data-inventory-close]')) closeManorInventory(); });
  $('#manor-inventory-trigger').addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    openManorInventory();
  });
  // O menu da construção fica em cima do mapa: cliques, arrasto e rolagem nele não mexem no mapa.
  ['pointerdown', 'click', 'wheel', 'contextmenu'].forEach(type => $('#site-inspector').addEventListener(type, event => event.stopPropagation()));
  scene.addEventListener('pointermove', event => { if (state.selectedBuild || state.movingSite != null) showPlacementPreview(event); });
  scene.addEventListener('pointerleave', () => { $('#placement-preview').hidden = true; });
  scene.addEventListener('contextmenu', event => {
    if (state.selectedBuild) { event.preventDefault(); cancelPlacement(); }
    else if (state.movingSite != null) { event.preventDefault(); cancelMove(); }
    else if (state.placingBounty) { event.preventDefault(); cancelBountyPlacement(); }
  });
  scene.addEventListener('click', event => {
    // Clique no mapa fora de construções e personagens fecha o menu da construção.
    // O caminho do evento vale mesmo depois que o clique redesenhou a construção e tirou o alvo do botão.
    const isInteractive = event.composedPath().some(node => node instanceof HTMLButtonElement || node?.tagName === 'BUTTON' || (node?.classList && (node.classList.contains('site') || node.classList.contains('character') || node.classList.contains('lair-marker') || node.classList.contains('fishing-spot'))));
    if ((state.selectedSite != null || selectedLairId != null) && state.movingSite == null && !state.selectedBuild && !state.placingBounty && !camera.dragMoved && !isInteractive) {
      state.selectedSite = null; selectedLairId = null; state.demolishArmed = null;
      renderSites(); renderPanel();
      return;
    }
    if ((!state.selectedBuild && state.movingSite == null && !state.placingBounty) || camera.dragMoved || event.target.closest('button')) return;
    const { x, y } = worldPoint(event);
    if (state.placingBounty) placeBountyAt(x, y);
    else if (state.movingSite != null) moveBuilding(x, y); else placeBuilding(x, y);
  });
  $('#site-layer').addEventListener('click', event => {
    const site = event.target.closest('.site');
    if (!site) return;
    event.stopPropagation();
    selectedLairId = null;
    const idx = Number(site.dataset.site);
    const building = state.buildings.find(item => item.site === idx);
    if (state.movingSite != null) {
      if (idx === state.movingSite) cancelMove();
      else say('Aqui já tem construção. Escolha outro lugar.');
      return;
    }
    if (state.selectedBuild) cancelPlacement();
    if (building && building.underConstruction) {
      state.selectedBuild = null;
      state.selectedSite = idx;
      state.demolishArmed = null;
      renderSites();
      renderPanel();
      $('#site-inspector').scrollTop = 0;
      const worker = building.builderId != null ? findActor(building.builderId) : null;
      say(`${buildingName(building)}: em obra, ${Math.floor((building.progress || 0) / BUILD_TIME * 100)}%. ${worker ? `${worker.name} está trabalhando.` : 'Esperando um camponês livre.'}`);
    } else if (building) {
      state.selectedBuild = null;
      state.selectedSite = idx;
      const def = BUILDINGS.find(item => item.id === building.type);
      state.demolishArmed = null;
      renderSites();
      if (def?.id === 'farm') state.selectedFarmType = farmType(building.produce).id;
      renderPanel();
      $('#site-inspector').scrollTop = 0;
      if (def?.id === 'market') {
        say('Mercado: venda o que sobra, compre o que falta.');
      } else if (def?.id === 'hut' || def?.id === 'depot' || def?.id === 'lumber') {
        say(def?.id === 'lumber' ? `Cabana do Lenhador: ${lumberCrew(building).length} de 3 camponeses. Escale no painel.` : def?.id === 'depot' ? `Depósito de Provisões: ${depotCap(building)} unidades. Dá pra ampliar no painel.` : building.big ? 'Casebre Grande: cinco moradores, nenhuma privacidade.' : 'Casebre Pequeno: dá pra ampliar no painel.');
      } else if (def?.id === 'emberLab') {
        say(`Laboratório de Ember: ${remainsCount()} Dead Remains no depósito, ${format(state.ember || 0)} de Ember. Os heróis trazem os restos dos covis.`);
      } else if (def?.id === 'bakery') {
        say(`Padaria, nível ${producerLevel(building) + 1}: assa ${bakeryActiveRecipe(building).name.toLowerCase()}. Troque a fornada ou melhore no painel.`);
      } else if (def?.heroClass || def?.id === 'farm' || def?.id === 'mill') {
        if (def?.id === 'mill') say(`Moinho, nível ${producerLevel(building) + 1}: mói ${rateNumber(millRate(building))} de trigo em farinha por segundo. Dá pra melhorar no painel.`);
        else say(def?.id === 'farm' ? `Fazenda de ${farmType(building.produce).name}, nível ${producerLevel(building) + 1}: troque a produção ou melhore no painel.` : `${def?.name || building.type}: atualize ou especialize no painel.`, def?.id === 'farm' ? `A fazenda está produzindo ${farmType(building.produce).name.toLowerCase()}.` : `${def?.name || building.type} está aberta. A localização afeta quem a procura.`);
      } else say(def?.id === 'tavern' ? 'Taverna: o imposto vem de quem passa o tempo livre bebendo aqui.' : def?.grain ? `${def?.name || building.type}: produz provisões.` : `${def?.name || building.type}.`);
    }
  });
  $('#lair-layer').addEventListener('click', event => {
    if (state.selectedBuild || state.movingSite != null || state.placingBounty) return;
    // Ouro caído no chão: o clique abre o pop-up para mandar um herói buscar.
    const goldMarker = event.target.closest('.lair-marker.gold-pile');
    if (goldMarker) { event.stopPropagation(); openBountyPopup({ kind: 'gold', id: goldMarker.dataset.lair }, event); return; }
    // Restos, materiais (chifre, couro, toras) e carne no chão: o clique abre o pop-up para mandar um herói buscar.
    // Carne e materiais no chão os camponeses recolhem sozinhos: sem recompensa (só informações, no botão direito).
    // Restos de covil (Dead Remains) só heróis recolhem: esses ainda aceitam recompensa.
    const itemMarker = event.target.closest('.lair-marker.remains-pile');
    if (itemMarker) {
      event.stopPropagation();
      const pile = groundItemPile(itemMarker.dataset.lair);
      if (pile && !pile.food && !pile.materials) openBountyPopup({ kind: 'item', id: itemMarker.dataset.lair }, event);
      return;
    }
    const marker = event.target.closest('.lair-marker:not(.remains-pile)');
    if (!marker) return;
    event.stopPropagation();
    const lair = (state.lairs || []).find(item => item.id === marker.dataset.lair && item.active);
    if (!lair) return;
    // Botão esquerdo no covil de criaturas: só a recompensa. As informações vêm com o botão direito.
    if (CREATURE_DENS.includes(lair.kind)) { openBountyPopup({ kind: 'den', id: lair.id }, event); return; }
    openLairInfo(lair);
  });
  // Botão direito: informações. Covil abre a ficha; pilha de carne, restos e ouro mostram o que tem dentro.
  $('#lair-layer').addEventListener('contextmenu', event => {
    if (state.selectedBuild || state.movingSite != null || state.placingBounty) return;
    const marker = event.target.closest('.lair-marker');
    if (!marker) return;
    const id = marker.dataset.lair;
    const gold = (state.goldPiles || []).find(pile => pile.id === id);
    const pile = gold ? null : groundItemPile(id);
    const lair = gold || pile ? null : (state.lairs || []).find(item => item.id === id && item.active);
    if (!gold && !pile && !lair) return;
    event.preventDefault();
    event.stopPropagation();
    if (lair) { openLairInfo(lair); return; }
    if (gold) { showMapInfo('Ouro caído', [['Ouro', `${format(gold.gold)} de ouro`], ['Onde', gold.mapId === 'wilds' ? 'Nas Wilds' : 'Na cidade'], ['Origem', gold.source || 'desconhecida']], event); return; }
    const rows = pile.food
      ? [['Carne', `${format(pile.qty)} de ${foodName(pile.food)}`], ...(pile.materials ? [['Também rende', workshopLootName(pile.materials)]] : [])]
      : [['Conteúdo', groundItemName(pile)]];
    rows.push(['Onde', (pile.mapId || 'city') === 'wilds' ? 'Nas Wilds' : 'Na cidade']);
    showMapInfo(pile.food ? (pile.food === 'boarMeat' ? 'Javali abatido' : pile.food === 'elkMeat' ? 'Alce abatido' : 'Carne no chão') : 'Itens no chão', rows, event);
  });
  $$('.tab').forEach(tab => tab.addEventListener('click', () => {
    state.tab = tab.dataset.tab;
    // Construir sempre abre a lista completa, mesmo com uma construção selecionada.
    if (state.tab === 'build' && (state.selectedSite != null || selectedLairId != null)) { if (state.movingSite != null) cancelMove(); state.selectedSite = null; selectedLairId = null; renderLairs(); renderSites(); }
    $$('.tab').forEach(other => { const active = other === tab; other.classList.toggle('active', active); other.setAttribute('aria-selected', String(active)); });
    renderPanel();
  }));
  $('#heroes-roster-btn').addEventListener('click', () => openRosterPanel('heroes'));
  $('#workers-roster-btn').addEventListener('click', () => openRosterPanel('workers'));
  const setTax = step => {
    changeTaxRate('wages', step);
    say(`Imposto em ${state.taxPercent}%. Descontado do salário, ao meio-dia.`, state.taxPercent >= 15 ? `Imposto em ${state.taxPercent}%. Os camponeses aprenderam palavras novas.` : `Imposto em ${state.taxPercent}%.`);
  };
  $('#tax-down').addEventListener('click', () => setTax(-1));
  $('#tax-up').addEventListener('click', () => setTax(1));
  renderSites(); renderHeroes(); renderPanel(); updateHud();
  initEditor();
  setInterval(() => {
    const start = performance.now();
    try { tick(); } finally { if (window.HeritageRenderer2D) window.HeritageRenderer2D.metrics.simulationMs = performance.now() - start; }
  }, 1000);
  setInterval(() => {
    const start = performance.now();
    try { animateActors(start); } finally { if (window.HeritageRenderer2D) window.HeritageRenderer2D.metrics.animationMs = performance.now() - start; }
  }, 50);
  initMenus();
  // O menu abre assim que a interface estiver pronta; imagens não bloqueiam a navegação.
  const loading = $('#loading-screen');
  if (loading) loading.hidden = true;
}

// Antecipação limitada das próximas telas, sem impedir a tela atual de abrir.
const screenImageQueue = [];
const queuedScreenImages = new Set();
let activeScreenImages = 0;
function queueScreenImages(urls) {
  for (const url of urls) {
    if (!queuedScreenImages.has(url)) { queuedScreenImages.add(url); screenImageQueue.push(url); }
  }
  while (activeScreenImages < 3 && screenImageQueue.length) {
    const img = new Image();
    activeScreenImages++;
    img.onload = img.onerror = () => { activeScreenImages--; queueScreenImages([]); };
    img.src = screenImageQueue.shift();
  }
}

init();

// Desenvolvimento em localhost: quando o código do jogo muda, salva a partida, recarrega e volta nela sozinho.
(function liveReload() {
  if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
  const RESUME_KEY = 'mordavia.resume';
  try {
    const resume = Number(sessionStorage.getItem(RESUME_KEY));
    sessionStorage.removeItem(RESUME_KEY);
    if (resume && readSave(resume)) loadGame(resume);
  } catch {}
  let seen = null;
  setInterval(async () => {
    try {
      const stamp = await (await fetch('/__version', { cache: 'no-store' })).text();
      if (seen === null) { seen = stamp; return; }
      if (stamp === seen) return;
      if (game.slot) { writeSave(game.slot); sessionStorage.setItem(RESUME_KEY, String(game.slot)); }
      location.reload();
    } catch {}
  }, 1500);
})();
