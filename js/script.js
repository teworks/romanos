
(() => {
  const CONFIG = {
    whatsapp: "", // Informe o número oficial com DDI + DDD, somente números.
    openingTime: "10:00",
    closingTime: "00:40",
    banners: ["assets/banner-1.jpg", "assets/banner-2.jpg", "assets/banner-3.jpg"]
  };

  const menu = window.ROMANOS_MENU || [];

let currentLanguage = sessionStorage.getItem("romanosLanguage") || null;
  const translations = {
  "pt-BR": {
    categories: {
      "Pizzas salgadas": "Pizzas salgadas",
      "Pizzas doces": "Pizzas doces",
      "Esfihas salgadas": "Esfihas salgadas",
      "Esfihas doces": "Esfihas doces",
      "Fogazzas salgadas": "Fogazzas salgadas",
      "Fogazzas doces": "Fogazzas doces",
      "Combos": "Combos",
      "Lanches": "Lanches",
      "Beirutes": "Beirutes",
      "Bebidas": "Bebidas",
      "Porções": "Porções",
      "Bordas e adicionais": "Bordas e adicionais",
      "Pastéis": "Pastéis",
      "Salgados": "Salgados",
      "Marmitex": "Marmitex",
      "Sobremesas": "Sobremesas",
      "Cigarros": "Cigarros"
    }
  },
  "es": {
    categories: {
      "Pizzas salgadas": "Pizzas saladas",
      "Pizzas doces": "Pizzas dulces",
      "Esfihas salgadas": "Esfihas saladas",
      "Esfihas doces": "Esfihas dulces",
      "Fogazzas salgadas": "Fogazzas saladas",
      "Fogazzas doces": "Fogazzas dulces",
      "Combos": "Combos",
      "Lanches": "Sándwiches",
      "Beirutes": "Beirutes",
      "Bebidas": "Bebidas",
      "Porções": "Porciones",
      "Bordas e adicionais": "Bordes y adicionales",
      "Pastéis": "Empanadas",
      "Salgados": "Salados",
      "Marmitex": "Comidas en bandeja",
      "Sobremesas": "Postres",
      "Cigarros": "Cigarrillos"
    },

    products: {
      "A moda do chefe": "Especial del chef",
    "Carne seca desfiada,catupiry,Bacon e parmesão": "Carne seca desmenuzada, Catupiry, tocino y parmesano",

    "Bauru 2": "Bauru 2",
    "Mussarela, presunto, Bacon,milho,azeitona e orégano": "Mozzarella, jamón, tocino, maíz, aceitunas y orégano",

    "Hambúrguer": "Hamburguesa",
    "Mussarela, hambúrguer, cheddar e Bacon": "Mozzarella, hamburguesa, cheddar y tocino",

    "Atum com requeijão cremoso": "Atún con queso cremoso",
    "Atum e catupiry": "Atún y Catupiry",

    "A moda da casa": "Especial de la casa",
    "Calabresa,Bacon,ervilha e catupiry": "Longaniza, tocino, guisantes y Catupiry",

    "Alho": "Ajo",
    "Mussarela coberto com alho frito": "Mozzarella cubierta con ajo frito",

    "Atum": "Atún",
    "Atum coberto com cebola": "Atún cubierto con cebolla",

    "Atum 2": "Atún 2",
    "Atum,cebola,mussarela,parmesão e tomate fatiado": "Atún, cebolla, mozzarella, parmesano y tomate en rodajas",

    "Argentina": "Argentina",
    "Frango,escarola e catupiry": "Pollo, escarola y Catupiry",

    "Americana": "Americana",
    "Frango,mussarela e batata palha": "Pollo, mozzarella y papas fritas en tiras",

    "Bauru": "Bauru",
    "Presunto, tomate fatiado,mussarela": "Jamón, tomate en rodajas y mozzarella",

    "Bacon": "Tocino",
    "Mussarela e Bacon": "Mozzarella y tocino",

    "Baiana": "Bahiana",
    "Calabresa moída, pimenta Calabresa, ovos e cebola": "Longaniza molida, pimienta calabresa, huevos y cebolla",

    "Baiana 2": "Bahiana 2",
    "Calabresa moída, parmesão, ovos,cebola,pimentão e mussarela": "Longaniza molida, parmesano, huevos, cebolla, pimiento y mozzarella",

    "Brasileira": "Brasileña",
    "Atum,palmito,ervilha e mussarela": "Atún, palmito, guisantes y mozzarella",

    "Brócolis": "Brócoli",
    "Mussarela, brócolis, Bacon e alho frito": "Mozzarella, brócoli, tocino y ajo frito",

    "Calabacon": "Calabacon",
    "Calabresa, cebola e Bacon": "Longaniza, cebolla y tocino",

    "Canadense": "Canadiense",
    "Lombo defumado e catupiry": "Lomo ahumado y Catupiry",

    "Champignom": "Champiñón",
    "Champignom picado,presunto e mussarela": "Champiñones picados, jamón y mozzarella",

    "Caipira": "Campera",
    "Frango desfiado,milho verde e catupiry": "Pollo desmenuzado, maíz dulce y Catupiry",

    "Catumilho": "Catumilho",
    "Catupiry e milho verde": "Catupiry y maíz dulce",

    "Cinco queijos": "Cinco quesos",
    "Provolone, mussarela, catupiry, gorgonzola e parmesão": "Provolone, mozzarella, Catupiry, gorgonzola y parmesano",

    "Crock": "Crock",
    "Presunto, ovos, mussarela, catupiry e batata palha": "Jamón, huevos, mozzarella, Catupiry y papas fritas en tiras",

    "Calabresa": "Longaniza",
    "Calabresa e cebola": "Longaniza y cebolla",

       "Catubacon": "Catubacon",
    "Provolone, catupiry e Bacon": "Provolone, Catupiry y tocino",

    "Escarola": "Escarola",
    "Mussarela, escarola, Bacon e alho frito": "Mozzarella, escarola, tocino y ajo frito",

    "Frango com requeijão cremoso": "Pollo con queso cremoso",
    "Frango desfiado e catupiry": "Pollo desmenuzado y Catupiry",

    "Frango especial": "Pollo especial",
    "Frango desfiado, mussarela e catupiry": "Pollo desmenuzado, mozzarella y Catupiry",

    "Hot dog": "Perro caliente",
    "Mussarela, salsicha, catupiry, cheddar,milho e batata palha": "Mozzarella, salchicha, Catupiry, cheddar, maíz y papas fritas en tiras",

    "Jardineira": "Jardinera",
    "Frango desfiado, milho, ervilha, cebola e mussarela": "Pollo desmenuzado, maíz, guisantes, cebolla y mozzarella",

    "Jamaicana": "Jamaicana",
    "Mussarela, escarola, tomate seco e alho frito": "Mozzarella, escarola, tomate seco y ajo frito",

    "Lombo com requeijão cremoso": "Lomo con queso cremoso",
    "Lombo canadense, cebola, catupiry e alho frito": "Lomo canadiense, cebolla, Catupiry y ajo frito",

    "Marguerita": "Margarita",
    "Mussarela, tomate fatiado, parmesão e manjericão": "Mozzarella, tomate en rodajas, parmesano y albahaca",

    "Romanos": "Romanos",
    "Mussarela, catupiry, parmesão e manjericão": "Mozzarella, Catupiry, parmesano y albahaca",

    "Mussarela": "Mozzarella",
    "Mussarela e tomate fatiado": "Mozzarella y tomate en rodajas",

    "Napolitana": "Napolitana",
    "Mussarela, tomate fatiado e parmesão": "Mozzarella, tomate en rodajas y parmesano",

    "Nordestina": "Nordestina",
    "Mussarela, cebola, parmesão e pimentão": "Mozzarella, cebolla, parmesano y pimiento",

    "Palmito": "Palmito",
    "Mussarela, palmito e parmesão": "Mozzarella, palmito y parmesano",

    "Peito de peru": "Pechuga de pavo",
    "Peito de Peru fatiado, cebola e catupiry": "Pechuga de pavo en rodajas, cebolla y Catupiry",

    "Pepperoni": "Pepperoni",
    "Mussarela, pimentão, cebola, pepperoni e parmesão": "Mozzarella, pimiento, cebolla, pepperoni y parmesano",

    "Peruana": "Peruana",
    "Atum, milho, palmito, ovos e mussarela": "Atún, maíz, palmito, huevos y mozzarella",

    "Pizzaiolo": "Pizzaiolo",
    "Mussarela, palmito e tomate seco": "Mozzarella, palmito y tomate seco",

    "Portuguesa": "Portuguesa",
    "Presunto, ovos, ervilha, cebola e mussarela": "Jamón, huevos, guisantes, cebolla y mozzarella",

    "Quatro queijos": "Cuatro quesos",
    "Mussarela, catupiry, Provolone e parmesão": "Mozzarella, Catupiry, provolone y parmesano",

    "Siciliana": "Siciliana",
    "Mussarela, Bacon, champignom e alho frito": "Mozzarella, tocino, champiñones y ajo frito",

    "Salame": "Salami",
    "Mussarela, salame, tomate fatiado e catupiry": "Mozzarella, salami, tomate en rodajas y Catupiry",

    "Toscana": "Toscana",
    "Calabresa, cebola e mussarela": "Longaniza, cebolla y mozzarella",

    "Três queijos": "Tres quesos",
    "Mussarela, Provolone e catupiry": "Mozzarella, provolone y Catupiry",

    "Vegetariana": "Vegetariana",
    "Brócolis, escarola, milho, ervilha, champignom e mussarela": "Brócoli, escarola, maíz, guisantes, champiñones y mozzarella",

    "Calabresa com requeijão cremoso": "Longaniza con queso cremoso",
    "Calabresa, cebola e catupiry": "Longaniza, cebolla y Catupiry",

    "Calabresa com cheddar": "Longaniza con cheddar",
    "Calabresa, cebola e cheddar": "Longaniza, cebolla y cheddar",

    "Dois queijos": "Dos quesos",
    "Mussarela e catupiry": "Mozzarella y Catupiry",

    "Doritos": "Doritos",
    "Cheddar e nachos": "Cheddar y nachos",

    "Frango com mussarela": "Pollo con mozzarella",
    "Frango desfiado e mussarela": "Pollo desmenuzado y mozzarella",

    "Frango com cheddar": "Pollo con cheddar",
    "Frango desfiado e cheddar": "Pollo desmenuzado y cheddar",

    "Frango puro": "Pollo",
    "Frango desfiado": "Pollo desmenuzado",

    "Romanos 2": "Romanos 2",
    "Mussarela, tomate fatiado, ovos, Bacon e milho": "Mozzarella, tomate en rodajas, huevos, tocino y maíz",

    "Milho verde": "Maíz dulce",
    "Mussarela e milho verde": "Mozzarella y maíz dulce",

    "Requeijão cremoso puro": "Queso cremoso",
    "Catupiry": "Catupiry",

    "pizza de frango com catupiry original": "Pizza de pollo con Catupiry original",

    "pizza de toscana com vinagrete": "Pizza de longaniza toscana con vinagreta",
    "molho de tomate mussarela linguiça fresca catupiry vinagrete oregano azeitonas": "Salsa de tomate, mozzarella, longaniza fresca, Catupiry, vinagreta, orégano y aceitunas",

    "Pizza meio a meio": "Pizza mitad y mitad",
    "Escolha dois sabores. Valor a partir do sabor selecionado.": "Elige dos sabores. El precio se calcula según el sabor seleccionado.",

    "Pizza broto meio a meio": "Pizza pequeña mitad y mitad",

    "Coca-Cola 2 litros": "Coca-Cola 2 litros",
    "Guaraná antártica 2 litros": "Guaraná Antarctica 2 litros",
    "Fanta laranja 2 litros": "Fanta naranja 2 litros",
    "Fanta uva 2 litros": "Fanta uva 2 litros",
    "Convenção guaraná 2 litros": "Guaraná Convención 2 litros",
    "Sprite 2 litros": "Sprite 2 litros",
    "Coca-Cola lata 350ml": "Coca-Cola lata 350 ml",
    "Fanta laranja lata 350ml": "Fanta naranja lata 350 ml",
    "Fanta uva lata 350ml": "Fanta uva lata 350 ml",
    "Coca-Cola 600ml": "Coca-Cola 600 ml",


    "Suco del valle 1 litro": "Jugo Del Valle 1 litro",
    "Coca-Cola 200ml": "Coca-Cola 200 ml",
    "Coca-Cola zero 2 litros": "Coca-Cola Zero 2 litros",
    "Água sem gás": "Agua sin gas",
    "Água com gás": "Agua con gas",
    "Brahma duplo malte 350ml +18": "Brahma Doble Malta 350 ml +18",
    "Itaipava lata 350ml +18": "Itaipava lata 350 ml +18",
    "Skol lata 350ml +18": "Skol lata 350 ml +18",
    "Skol latão 473ml +18": "Skol lata grande 473 ml +18",
    "Coca-Cola 1,5 litros": "Coca-Cola 1,5 litros",

    "Fanta guaraná lata 350ml": "Fanta Guaraná lata 350 ml",
    "Fanta laranja 1,5 litros": "Fanta naranja 1,5 litros",
    "Fanta laranja 600ml": "Fanta naranja 600 ml",
    "Fanta uva 600ml": "Fanta uva 600 ml",
    "guaraná antártica lata 350ml": "Guaraná Antarctica lata 350 ml",
    "guaraná antártica 600ml": "Guaraná Antarctica 600 ml",
    "Schweppes 1,5 litros": "Schweppes 1,5 litros",
    "Schweppes lata 350ml": "Schweppes lata 350 ml",
    "Soda limão lata 350ml": "Soda limón lata 350 ml",
    "Sprite lata 350ml": "Sprite lata 350 ml",
    "Sprite 600ml": "Sprite 600 ml",
    "Suco natural laranja 500 ml": "Jugo natural de naranja 500 ml",
    "Suco de laranja natural 500 ml": "Jugo de naranja natural 500 ml",

    "Bhama lata 350 ml": "Brahma lata 350 ml",
    "Cerveja original lata 350ml +18": "Cerveza Original lata 350 ml +18",
    "Heineken 350 ml +18": "Heineken 350 ml +18",
    "Spaten 269 ml": "Spaten 269 ml",
    "Cerveja Heineken 269 ml +18": "Cerveza Heineken 269 ml +18",
    "Cerveja spaten 269 +18": "Cerveza Spaten 269 ml +18",
    "suco de maracuja natural 500 ml": "Jugo natural de maracuyá 500 ml",

    "Beirute de Bacon": "Beirut de Bacon",
    "Pão, maionese,alface, tomate ,mussarela, presunto e ovos": "Pan, mayonesa, lechuga, tomate, mozzarella, jamón y huevos",

    "Beirute de calabresa": "Beirut de longaniza",
    "Pão, maionese,alface,tomate,calabresa fatiada,mussarela, presunto e ovos": "Pan, mayonesa, lechuga, tomate, longaniza en rodajas, mozzarella, jamón y huevos",

    "Beirute de contra filé": "Beirut de bife de res",
    "Pão, maionese,alface, tomate, contra filé, mussarela, presunto e ovos": "Pan, mayonesa, lechuga, tomate, bife de res, mozzarella, jamón y huevos",

    "Beirute de filé de frango": "Beirut de filete de pollo",
    "Pão, maionese, alface, tomate, filé de frango picado,mussarela, presunto e ovos": "Pan, mayonesa, lechuga, tomate, filete de pollo picado, mozzarella, jamón y huevos",

    "Beirute de hambúrguer": "Beirut de hamburguesa",
    "Pão, maionese, alface, tomate, hambúrguer, mussarela, presunto e ovos": "Pan, mayonesa, lechuga, tomate, hamburguesa, mozzarella, jamón y huevos",

    "Beirute de peito de Peru": "Beirut de pechuga de pavo",
    "Pão, maionese, alface, tomate, peito de Peru, mussarela, presunto e ovos": "Pan, mayonesa, lechuga, tomate, pechuga de pavo, mozzarella, jamón y huevos",


    "Marmitex 25 reais": "Marmita 25 reales",
    "Arroz.,feijão, farofa,batata frita e salada": "Arroz, frijoles, farofa, papas fritas y ensalada",

    "Marmitex 29.00 reais": "Marmita 29,00 reales",

    "Marmitex trio churrasco": "Marmita trío de barbacoa",
    "Carne, linguiça e frango": "Carne de res, chorizo y pollo",

    "Pastéis 12 reais": "Pasteles 12 reales",
    "Pastéis 14 reais": "Pasteles 14 reales",
    "Pastel de camarão com queijo": "Pastel de camarones con queso",
    "Pastel de chocolate": "Pastel de chocolate",
    "Pastel de Nutella": "Pastel de Nutella",

    "Coxinha de frango grande": "Coxinha de pollo grande",
    "Mini coxinha de frango": "Mini coxinha de pollo",
    "Risole grande": "Risole grande",
    "Mine pastel presunto e queijo": "Mini pastel de jamón y queso",

    "Combo Duplo egg": "Combo Doble Egg",
    "Pão, maionese, 2 hambúrguer, queijo e ovo batata e refrigerante": "Pan, mayonesa, 2 hamburguesas, queso, huevo, papas fritas y refresco",

    "Combo x-americano": "Combo X-americano",
    "Combo x-bacon": "Combo X-bacon",
    "Combo x-barbecue": "Combo X-barbacoa",
    "Combo x-bob": "Combo X-Bob",
    "Combo x-burguer": "Combo X-hamburguesa",
    "Combo x-calabresa": "Combo X-longaniza",
    "Combo x-cheddar": "Combo X-cheddar",
    "Combo x-duplo cheddar": "Combo X-doble cheddar",
    "Combo x-egg": "Combo X-huevo",
    "Combo x-Romanos": "Combo X-Romanos",
    "Combo x-salada": "Combo X-ensalada",
    "Lanche, batata e refrigerante": "Sándwich, papas fritas y refresco",


    }
  }

};


const interfaceTranslations = {
  "pt-BR": {
    menu: "Cardápio",
    about: "Nossa casa",
    onlineOrder: "Faça seu pedido online",
    welcome: "BEM-VINDO À ROMANOS",
    welcomeTitle: "Qual vai ser o sabor de hoje?",
    welcomeText: "Encontre seu favorito ou descubra algo novo no nosso cardápio.",
    searchPlaceholder: "Digite para buscar um item...",
    clearSearch: "Limpar",
    cartTitle: "Seu carrinho",
    emptyCart: "Seu carrinho está vazio",
    emptyCartText: "Escolha seus favoritos no cardápio para começar.",
    subtotal: "Subtotal",
    deliveryNote: "A taxa de entrega será calculada na próxima etapa.",
    continueOrder: "CONTINUAR PEDIDO",
    orderConfirmation: "Pedido sujeito à confirmação da loja.",

    storeOpen: "Estamos abertos",
    storeClosed: "Estamos fechados",
    receivingOrders: "Recebendo pedidos agora",
    storeHours: "Funcionamento: 10h às 00h40"
  },

  "es": {
    menu: "Menú",
    about: "Nuestra casa",
    onlineOrder: "Haz tu pedido en línea",
    welcome: "BIENVENIDO A ROMANOS",
    welcomeTitle: "¿Cuál será el sabor de hoy?",
    welcomeText: "Encuentra tu favorito o descubre algo nuevo en nuestro menú.",
    searchPlaceholder: "Escribe para buscar un producto...",
    clearSearch: "Limpiar",
    cartTitle: "Tu carrito",
    emptyCart: "Tu carrito está vacío",
    emptyCartText: "Elige tus favoritos del menú para comenzar.",
    subtotal: "Subtotal",
    deliveryNote: "El costo de envío se calculará en el siguiente paso.",
    continueOrder: "CONTINUAR PEDIDO",
    orderConfirmation: "Pedido sujeto a la confirmación de la tienda.",

    storeOpen: "Estamos abiertos",
    storeClosed: "Estamos cerrados",
    receivingOrders: "Recibiendo pedidos ahora",
    storeHours: "Horario: 10:00 a 00:40"
  }
};



function applyInterfaceTranslations() {
  const language = currentLanguage || "pt-BR";
  const texts = interfaceTranslations[language];

  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (texts[key] !== undefined) {
      element.textContent = texts[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;

    if (texts[key] !== undefined) {
      element.placeholder = texts[key];
    }
  });
}


  function tCategory(category) {
    return translations[currentLanguage || "pt-BR"].categories[category] || category;
  }

  function tProduct(text) {
  const language = currentLanguage || "pt-BR";

  return translations[language].products?.[text] || text;
  }

  const categories = [
    ["Pizzas salgadas", "🍕"], ["Pizzas doces", "🍫"], ["Esfihas salgadas", "🥟"],
    ["Esfihas doces", "🍬"], ["Fogazzas salgadas", "🥖"], ["Fogazzas doces", "🍫"],
    ["Combos", "🎁"], ["Lanches", "🍔"], ["Beirutes", "🥪"], ["Bebidas", "🥤"],
    ["Porções", "🍟"], ["Bordas e adicionais", "🧀"], ["Pastéis", "🥟"],
    ["Salgados", "🥐"], ["Marmitex", "🍱"], ["Sobremesas", "🍰"], ["Cigarros", "+"]
  ];
  const emojiFor = category => ({
    "Pizzas salgadas": "🍕", "Pizzas doces": "🍫", "Esfihas salgadas": "🥟", "Esfihas doces": "🍬",
    "Fogazzas salgadas": "🥖", "Fogazzas doces": "🥖", "Combos": "🎁", "Lanches": "🍔", "Beirutes": "🥪",
    "Bebidas": "🥤", "Porções": "🍟", "Bordas e adicionais": "🧀", "Pastéis": "🥟", "Salgados": "🥐",
    "Marmitex": "🍱", "Sobremesas": "🍰", "Cigarros": "＋"
  }[category] || "🍽️");


function createPizzaVisual(product) {
  const category = product.category.toLowerCase();
  const name = product.name.toLowerCase();

  const isHalf = name.includes("meio a meio") || category.includes("meio a meio");
  const isSweet = category.includes("doces") || category.includes("doce");

  const toppings = isSweet
    ? `
      <circle cx="42" cy="42" r="5" fill="#f6c45a"/>
      <circle cx="75" cy="38" r="6" fill="#fff0c2"/>
      <circle cx="55" cy="72" r="6" fill="#f6c45a"/>
      <circle cx="82" cy="75" r="5" fill="#fff0c2"/>
      <path d="M25 55 Q45 35 60 55 T95 50 M30 80 Q55 60 85 85" fill="none" stroke="#6b260f" stroke-width="4" stroke-linecap="round"/>
    `
    : `
      <circle cx="40" cy="40" r="6" fill="#c93620"/>
      <circle cx="76" cy="39" r="6" fill="#c93620"/>
      <circle cx="53" cy="65" r="6" fill="#c93620"/>
      <circle cx="80" cy="75" r="6" fill="#c93620"/>
      <circle cx="35" cy="76" r="5" fill="#4d8a37"/>
      <circle cx="63" cy="88" r="5" fill="#4d8a37"/>
      <circle cx="61" cy="38" r="4" fill="#4d8a37"/>
    `;

  const leftToppings = `
    <circle cx="40" cy="40" r="6" fill="#c93620"/>
    <circle cx="45" cy="72" r="6" fill="#4d8a37"/>
    <circle cx="28" cy="60" r="5" fill="#c93620"/>
  `;

  const rightToppings = `
    <circle cx="76" cy="40" r="6" fill="#e2a22a"/>
    <circle cx="78" cy="72" r="6" fill="#6b260f"/>
    <circle cx="92" cy="58" r="5" fill="#e2a22a"/>
  `;

  return `
    <svg viewBox="0 0 120 120" width="112" height="112"
      role="img" aria-label="${isHalf ? "Pizza inteira meio a meio" : isSweet ? "Pizza doce inteira" : "Pizza salgada inteira"}">
      <circle cx="60" cy="60" r="51" fill="#a85b25"/>
      <circle cx="60" cy="60" r="46" fill="#e9b45f"/>
      <circle cx="60" cy="60" r="41" fill="${isSweet ? "#74351f" : "#f5d77e"}"/>

      ${isHalf ? `
        <path d="M60 19 A41 41 0 0 0 60 101 Z" fill="#f5d77e"/>
        <path d="M60 19 A41 41 0 0 1 60 101 Z" fill="#e7ad58"/>
        ${leftToppings}
        ${rightToppings}
        <path d="M60 19 L60 101" stroke="#a85b25" stroke-width="2.5"/>
      ` : toppings}

      <circle cx="60" cy="60" r="51" fill="none" stroke="#8c421e" stroke-width="2"/>
    </svg>
  `;
}


  const $ = selector => document.querySelector(selector);
  const money = value => Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const cart = [];
  let selectedProduct = null;
  let selectedSize = null;
  let modalQuantity = 1;
  let slideIndex = 0;
  let slideTimer;
  let toastTimer;

  function setWhatsappLinks() {
    const href = CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}` : "#";
    ["#whatsappLink", "#whatsappInline"].forEach(id => {
      const el = $(id); if (el) {
        el.href = href;
        if (!CONFIG.whatsapp) el.addEventListener("click", event => { event.preventDefault(); showToast("Adicione o WhatsApp oficial em js/script.js."); });
      }
    });
  }

  function updateStoreStatus() {
    const now = new Date();
    const current = now.getHours() * 60 + now.getMinutes();
    const [oh, om] = CONFIG.openingTime.split(":").map(Number);
    const [ch, cm] = CONFIG.closingTime.split(":").map(Number);
    const open = oh * 60 + om, close = ch * 60 + cm;
    const isOpen = close < open ? current >= open || current <= close : current >= open && current <= close;
    const dot = $("#statusDot");
    dot.className = `status-dot ${isOpen ? "open" : "closed"}`;
    const language = currentLanguage || "pt-BR";
    const texts = interfaceTranslations[language];

    $("#storeStatus").textContent = isOpen
      ? texts.storeOpen
      : texts.storeClosed;

    $(".store-hours").textContent = isOpen
      ? texts.receivingOrders
      : texts.storeHours; 
 }

  function setupSlider() {
    const slides = [...document.querySelectorAll(".hero-slide")];
    const dots = $("#sliderDots");
    slides.forEach((slide, index) => {
      const button = document.createElement("button");
      button.type = "button"; button.setAttribute("aria-label", `Mostrar banner ${index + 1}`);
      button.addEventListener("click", () => showSlide(index, true));
      dots.append(button);
    });
    function refreshDots() {
      [...dots.children].forEach((dot, i) => dot.classList.toggle("active", i === slideIndex));
    }
    window.showRomanosSlide = showSlide;
    function showSlide(index, reset = false) {
      slides[slideIndex].classList.remove("active");
      slideIndex = index % slides.length;
      slides[slideIndex].classList.add("active");
      refreshDots();
      if (reset) { clearInterval(slideTimer); start(); }
    }
    function start() { slideTimer = setInterval(() => showSlide((slideIndex + 1) % slides.length), 5000); }
    refreshDots(); start();
  }

  function setupCategories() {
    const nav = $("#categoryNav");
    nav.innerHTML = "";

    categories.forEach(([name, emoji]) => {
      const anchor = document.createElement("a");
      anchor.href = `#section-${slug(name)}`;
      anchor.innerHTML = `<span>${emoji}</span> ${tCategory(name)}`;

      anchor.addEventListener("click", () => {
        nav.querySelectorAll("a").forEach(a => a.classList.remove("active"));
        anchor.classList.add("active");
      });

      nav.append(anchor);
    });
  }

  function slug(text) {
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  function formatPrice(product) {
    if (product.sizes) return `A partir de ${money(Math.min(...product.sizes.map(s => s.price)))}`;
    if (product.price === 0) return "Consulte";
    return `${product.fromPrice ? "A partir de " : ""}${money(product.price)}`;
  }

  function productCard(product, index) {
    const card = document.createElement("article");
    card.className = "product-card";
    const visual = document.createElement("div");
    visual.className = "product-visual";
    if (product.category.toLowerCase().includes("pizza") ||
        product.name.toLowerCase().includes("meio a meio")) {
      visual.innerHTML = createPizzaVisual(product);
    } else {
      const emoji = document.createElement("span");
      emoji.textContent = emojiFor(product.category);
      visual.append(emoji);
    }
    if (product.tag) { const tag = document.createElement("b"); tag.className = "product-tag"; tag.textContent = product.tag; visual.append(tag); }
    const info = document.createElement("div"); info.className = "product-info";
      const title = document.createElement("h3");
      title.textContent = tProduct(product.name);

      const description = document.createElement("p");
      description.textContent = tProduct(product.description || "Uma opção deliciosa para o seu pedido.");    const bottom = document.createElement("div"); bottom.className = "product-bottom";
    const price = document.createElement("strong"); price.className = "product-price"; price.textContent = formatPrice(product);
    const add = document.createElement("button"); add.className = "add-button"; add.type = "button"; add.textContent = "+"; add.setAttribute("aria-label", `Adicionar ${product.name}`);
    add.disabled = !product.sizes && product.price === 0;
    if (add.disabled) add.title = "Preço a confirmar com a Romanos";
    add.addEventListener("click", () => openProduct(product));
    bottom.append(price, add); info.append(title, description, bottom); card.append(visual, info);
    return card;
  }

  function renderMenu(filter = "") {
    const container = $("#menuSections"); container.innerHTML = "";
    const query = filter.trim().toLocaleLowerCase("pt-BR");
    const filtered = menu.filter(p => `${p.name} ${p.description} ${p.category}`.toLocaleLowerCase("pt-BR").includes(query));
    categories.forEach(([category]) => {
      const items = filtered.filter(p => p.category === category);
      if (!items.length) return;
      const section = document.createElement("section");
      section.className = "menu-section"; section.id = `section-${slug(category)}`;
      const title = document.createElement("div"); title.className = "menu-section-title";
      const h = document.createElement("h2");
      h.textContent = tCategory(category);
      const count = document.createElement("span"); count.textContent = `${items.length} ${items.length === 1 ? "opção" : "opções"}`;
      title.append(h, count);
      const grid = document.createElement("div"); grid.className = "product-grid";
      items.forEach((product, index) => grid.append(productCard(product, index)));
      section.append(title, grid); container.append(section);
    });
    if (query && !filtered.length) {
      const empty = document.createElement("p"); empty.className = "no-results"; empty.textContent = "Não encontramos produtos com esse nome."; container.append(empty);
    }
  }

  function renderFeatured() {
    const counts = JSON.parse(localStorage.getItem("romanosProductCounts") || "{}");
    const ranked = menu.filter(p => p.category.startsWith("Pizzas") || p.category === "Lanches" || p.category === "Esfihas salgadas")
      .sort((a, b) => (counts[b.name] || 0) - (counts[a.name] || 0));
    const chosen = ranked.slice(0, 3);
    const grid = $("#featuredGrid"); grid.innerHTML = "";
    chosen.forEach((product, index) => grid.append(productCard(product, index)));
    $("#featuredHeading .section-note").textContent = Object.values(counts).some(v => v > 0) ? "Atualizado pelos itens adicionados neste navegador" : "Sugestões para começar seu pedido";
  }

  function openProduct(product) {
    selectedProduct = product;
    selectedSize = product.sizes ? product.sizes[0] : null;
    modalQuantity = 1;
    $("#modalTitle").textContent = product.name;
    $("#modalDescription").textContent = product.description || "Escolha as opções e adicione ao carrinho.";
    $("#modalQty").textContent = modalQuantity;
    const options = $("#sizeOptions"); options.innerHTML = "";
    if (product.sizes) {
      product.sizes.forEach((size, index) => {
        const button = document.createElement("button"); button.type = "button";
        button.className = `size-option ${index === 0 ? "selected" : ""}`;
        button.innerHTML = `<strong>${size.label}</strong><span>${money(size.price)}</span>`;
        button.addEventListener("click", () => {
          selectedSize = size;
          options.querySelectorAll("button").forEach(b => b.classList.remove("selected"));
          button.classList.add("selected");
          $("#modalAddButton").textContent = `ADICIONAR • ${money(selectedSize.price)}`;
          $("#modalAddButton").disabled = selectedSize.price <= 0;
        });
        options.append(button);
      });
      options.style.display = "grid";
    } else {
      options.style.display = "none";
    }
    const hasPrice = (selectedSize?.price ?? product.price) > 0;
    $("#modalAddButton").textContent = hasPrice ? `ADICIONAR • ${money(selectedSize?.price ?? product.price)}` : "PREÇO A CONFIRMAR";
    $("#modalAddButton").disabled = !hasPrice;
    $("#productModal").classList.add("show"); $("#productModal").setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    $("#productModal").classList.remove("show"); $("#productModal").setAttribute("aria-hidden", "true");
  }

  function addToCart() {
    if (!selectedProduct) return;
    const price = selectedSize?.price ?? selectedProduct.price;
    const sizeLabel = selectedSize?.label || "";
    const key = `${selectedProduct.name}|${sizeLabel}`;
    const existing = cart.find(item => item.key === key);
    if (existing) existing.quantity += modalQuantity;
    else cart.push({ key, name: selectedProduct.name, description: selectedProduct.description, price, size: sizeLabel, quantity: modalQuantity });
    const counts = JSON.parse(localStorage.getItem("romanosProductCounts") || "{}");
    counts[selectedProduct.name] = (counts[selectedProduct.name] || 0) + modalQuantity;
    localStorage.setItem("romanosProductCounts", JSON.stringify(counts));
    closeModal(); renderCart(); renderFeatured(); showToast("Produto adicionado ao carrinho!");
  }

  function renderCart() {
    const items = $("#cartItems"); items.innerHTML = "";
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    const language = currentLanguage || "pt-BR";

    $("#cartCount").textContent = language === "es"
      ? `${totalQty} ${totalQty === 1 ? "artículo" : "artículos"}`
      : `${totalQty} ${totalQty === 1 ? "item" : "itens"}`;  
    $("#mobileCartCount").textContent = totalQty;
        if (!cart.length) {
      const texts = interfaceTranslations[language];

      items.innerHTML = `
        <div class="empty-cart">
          <span>🛍️</span>
          <strong>${texts.emptyCart}</strong>
          <p>${texts.emptyCartText}</p>
        </div>
      `;
    } else {
      cart.forEach(item => {
        const row = document.createElement("div"); row.className = "cart-line";
        const left = document.createElement("div");
        const name = document.createElement("div"); name.className = "cart-line-name"; name.textContent = item.name;
        const meta = document.createElement("div"); meta.className = "cart-line-meta"; meta.textContent = [item.size, item.description].filter(Boolean).join(" • ");
        const controls = document.createElement("div"); controls.className = "cart-line-controls";
        const minus = document.createElement("button"); minus.textContent = "−"; minus.type = "button"; minus.setAttribute("aria-label", "Diminuir quantidade");
        const qty = document.createElement("span"); qty.textContent = item.quantity;
        const plus = document.createElement("button"); plus.textContent = "+"; plus.type = "button"; plus.setAttribute("aria-label", "Aumentar quantidade");
        minus.addEventListener("click", () => changeQuantity(item.key, -1)); plus.addEventListener("click", () => changeQuantity(item.key, 1));
        controls.append(minus, qty, plus); left.append(name, meta, controls);
        const price = document.createElement("strong"); price.className = "cart-line-price"; price.textContent = money(item.price * item.quantity);
        row.append(left, price); items.append(row);
      });
    }
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  $("#cartSubtotal").textContent = money(subtotal);
$("#checkoutButton").disabled = !cart.length;

const texts = interfaceTranslations[language];

$(".delivery-note").textContent = texts.deliveryNote;

$("#checkoutButton span:first-child").textContent = texts.continueOrder;

$(".cart-summary small").textContent = texts.orderConfirmation;


  }

  function changeQuantity(key, delta) {
    const item = cart.find(p => p.key === key); if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) cart.splice(cart.indexOf(item), 1);
    renderCart();
  }

  function showToast(message) {
    const toast = $("#toast"); toast.textContent = message; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function setupEvents() {

        const languageModal = $("#languageModal");
    const languageOptions = document.querySelectorAll(".language-option");

   
    function selectLanguage(language) {
      currentLanguage = language;

     sessionStorage.setItem("romanosLanguage", language);
      languageModal.classList.remove("show");
      languageModal.setAttribute("aria-hidden", "true");

      applyInterfaceTranslations();

      setupCategories();
      renderMenu();
      renderFeatured();
      updateStoreStatus();
      renderCart();
    }


    languageOptions.forEach(button => {
      button.addEventListener("click", () => {
        selectLanguage(button.dataset.language);
      });
    });

    if (!currentLanguage) {
      languageModal.classList.add("show");
      languageModal.setAttribute("aria-hidden", "false");
    }

    const searchInput = $("#searchInput");
const searchButton = $("#searchButton");

function performSearch() {
  const query = searchInput.value.trim();

  renderMenu(query);

  if (!query) return;

  const firstSection = $("#menuSections .menu-section");

  if (firstSection) {
    firstSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

searchInput.addEventListener("input", event => {
  renderMenu(event.target.value);
});

searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    performSearch();
  }
});

searchButton.addEventListener("click", performSearch);

    $("#clearSearch").addEventListener("click", () => { $("#searchInput").value = ""; renderMenu(); });
    $("#closeModal").addEventListener("click", closeModal);
    $("#productModal").addEventListener("click", event => { if (event.target.id === "productModal") closeModal(); });
    $("#qtyMinus").addEventListener("click", () => { modalQuantity = Math.max(1, modalQuantity - 1); $("#modalQty").textContent = modalQuantity; });
    $("#qtyPlus").addEventListener("click", () => { modalQuantity++; $("#modalQty").textContent = modalQuantity; });
    $("#modalAddButton").addEventListener("click", addToCart);
    $("#mobileCartButton").addEventListener("click", () => $("#cartPanel").scrollIntoView({ behavior: "smooth", block: "start" }));
    $("#loginButton").addEventListener("click", () => showToast("O acesso de clientes será conectado ao sistema atual da Romanos."));
    $("#checkoutButton").addEventListener("click", () => showToast("A finalização será integrada ao sistema de pedidos existente."));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeModal();
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#searchInput").focus(); }
    });
  }


    function init() {
      setWhatsappLinks();

      applyInterfaceTranslations();

      updateStoreStatus();
      setInterval(updateStoreStatus, 30000);

      setupSlider();
      setupCategories();
      renderMenu();
      renderFeatured();
      renderCart();
      setupEvents();

      $("#year").textContent = new Date().getFullYear();
    }

  document.addEventListener("DOMContentLoaded", init);
})();
