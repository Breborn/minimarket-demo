/* ==========================================================================
   MARKET • MINIMARKET, FRESCOS & BOTILLERÍA (DEMO BREBORN)
   Lógica Interactiva:
   - Carrusel Hero luminoso (4 diapositivas)
   - Catálogo de 24 productos en 6 categorías + Buscador en tiempo real + Filtros rápidos
   - Verificación inteligente Mayoría de Edad (+18, Ley 19.925 Chile)
   - Canasta lateral con barra de envío gratis ($25.000), Delivery/Retiro y pedido a WhatsApp
   ========================================================================== */

const WA_MARKET = '56956823670';
const FREE_DELIVERY_THRESHOLD = 25000;
const DELIVERY_FEE = 1500;

const HERO_SLIDES_DATA = [
  {
    title: 'TU MARKET DE BARRIO',
    sub: 'Despensa, Frescos & Botillería',
    lead: 'Pan calentito del día, abarrotes esenciales, snacks y <strong>cava fría a 2°C con cervezas, vinos y destilados</strong>. Arma tu pedido online en segundos y recíbelo directo por WhatsApp.',
  },
  {
    title: 'BOTILLERÍA SIEMPRE HELADA',
    sub: 'Cervezas, Vinos & Destilados',
    lead: 'Six-packs artesanales, piscos, espumantes, vinos reserva y hielo purificado saliendo directo de cámara de frío para tus juntas (+18).',
  },
  {
    title: 'COMBOS JUNTA & PICOTEO',
    sub: 'Listos en Minutos',
    lead: 'Packs armados con bebidas, hielo, papas rústicas, quesos y charcutería a precio de local, sin el 30% de sobreprecio de aplicaciones externas.',
  },
  {
    title: 'PAN FRESCO & ALMACÉN',
    sub: 'Todos los Días',
    lead: 'Marraquetas y hallullas recién horneadas, huevos de campo, paltas en su punto y todo lo necesario para salvar el desayuno, almuerzo u once.',
  },
];

const PRODUCTS = [
  // 1. Combos & Promos
  {
    id: 'c1',
    cat: 'combos',
    name: 'Combo Junta Piscola Lista',
    unit: 'Pisco 35° 750ml + Cola 2.5L + Hielo 2kg',
    desc: 'Pisco reservado doble destilado, bebida cola familiar helada y bolsa de hielo cristalino listos para servir.',
    price: 14500,
    oldPrice: 16900,
    age18: true,
    cold: true,
    promo: true,
    img: 'assets/combos_picoteo_previa.jpg',
  },
  {
    id: 'c2',
    cat: 'combos',
    name: 'Pack Cervecero & Picoteo',
    unit: '6 Cervezas 330ml + Papas Rústicas + Mix Maní',
    desc: 'Six-pack artesanal frío a 2°C acompañado de papas fritas corte grueso sal de mar y mix de frutos secos tostados.',
    price: 15900,
    oldPrice: 18500,
    age18: true,
    cold: true,
    promo: true,
    img: 'assets/botilleria_cervezas_vinos.jpg',
  },
  {
    id: 'c3',
    cat: 'combos',
    name: 'Tabla Aperitivo Express (Sin Alcohol)',
    unit: 'Queso Mantecoso + Salame + Aceitunas + Crackers',
    desc: 'Queso mantecoso del sur en cubos, salame ahumado laminado, aceitunas sevillanas y galletas de cóctel.',
    price: 11900,
    oldPrice: 13900,
    age18: false,
    cold: true,
    promo: true,
    img: 'assets/combos_picoteo_previa.jpg',
  },
  {
    id: 'c4',
    cat: 'combos',
    name: 'Canasta Once & Desayuno Familiar',
    unit: 'Pan 1kg + 12 Huevos Campo + Palta + Leche 1L',
    desc: 'Bolsa mixta de marraqueta y hallulla del día, docena de huevos de campo, 500g de palta Hass y leche entera.',
    price: 9800,
    oldPrice: 11400,
    age18: false,
    cold: false,
    promo: true,
    img: 'assets/frescos_pan_despensa.jpg',
  },
  {
    id: 'c5',
    cat: 'combos',
    name: 'Pack Asado Parrillero & Vino',
    unit: '2 Vinos Reserva + Carbón 3kg + Papas Rústicas',
    desc: 'Dos botellas de Carmenère Reserva, saco de carbón de espino de 3 kg y papas rústicas para la espera.',
    price: 16900,
    oldPrice: 19600,
    age18: true,
    cold: false,
    promo: true,
    img: 'assets/vinos_espumantes_gin.jpg',
  },
  {
    id: 'c6',
    cat: 'combos',
    name: 'Combo Brindis Espumante & Tabla',
    unit: 'Espumante Brut Frío + Queso + Salame + Hielo',
    desc: 'Espumante Brut a 2°C listo para descorchar junto a queso mantecoso, salame laminado y bolsa de hielo.',
    price: 15490,
    oldPrice: 17900,
    age18: true,
    cold: true,
    promo: true,
    img: 'assets/vinos_espumantes_gin.jpg',
  },

  // 2. Cervezas & Sidras (+18)
  {
    id: 'b1',
    cat: 'cervezas',
    name: 'Six-Pack Cerveza Artesanal Ámbar',
    unit: '6 botellas x 330ml • 5.0° ABV',
    desc: 'Cerveza artesanal sureña con notas acarameladas, entregada directo desde cámara de frío a 2°C.',
    price: 8600,
    oldPrice: 9900,
    age18: true,
    cold: true,
    promo: true,
    img: 'assets/botilleria_cervezas_vinos.jpg',
  },
  {
    id: 'b2',
    cat: 'cervezas',
    name: 'Six-Pack Lager Rubia Helada',
    unit: '6 latones x 473ml • 4.6° ABV',
    desc: 'Refrescante, ligera y bien helada para tardes de terraza, asado o partido con amigos.',
    price: 6900,
    age18: true,
    cold: true,
    promo: false,
    img: 'assets/combos_picoteo_previa.jpg',
  },
  {
    id: 'b3',
    cat: 'cervezas',
    name: 'Pack 4 Cerveza Artesanal IPA Sin Filtrar',
    unit: '4 latas x 473ml • 6.2° ABV',
    desc: 'Aromas cítricos intensos y amargor equilibrado de microcervecería independiente.',
    price: 7800,
    age18: true,
    cold: true,
    promo: false,
    img: 'assets/botilleria_cervezas_vinos.jpg',
  },
  {
    id: 'b4',
    cat: 'cervezas',
    name: 'Pack 4 Sidra Artesanal de Manzana',
    unit: '4 botellas x 330ml • 4.8° ABV',
    desc: 'Elaborada con manzanas seleccionadas del sur de Chile, burbuja fina y servida bien fría.',
    price: 7400,
    age18: true,
    cold: true,
    promo: false,
    img: 'assets/vinos_espumantes_gin.jpg',
  },
  {
    id: 'b5',
    cat: 'cervezas',
    name: 'Pack 12 Cervezas Lager Junta',
    unit: '12 latas x 350ml • En Frío 2°C',
    desc: 'Formato ahorro ideal para reuniones y asados, directo desde nuestra cámara refrigerada.',
    price: 10990,
    oldPrice: 12900,
    age18: true,
    cold: true,
    promo: true,
    img: 'assets/combos_picoteo_previa.jpg',
  },
  {
    id: 'b6',
    cat: 'cervezas',
    name: 'Six-Pack Cerveza Negra Stout Cremosa',
    unit: '6 botellas x 330ml • 5.5° ABV',
    desc: 'Tostada con notas a café y cacao amargo, espuma persistente y temperatura ideal.',
    price: 8800,
    age18: true,
    cold: true,
    promo: false,
    img: 'assets/botilleria_cervezas_vinos.jpg',
  },

  // 3. Vinos & Destilados (+18)
  {
    id: 'l1',
    cat: 'licores',
    name: 'Pisco Especial Envejecido en Roble 35°',
    unit: 'Botella 750ml',
    desc: 'Suave y aromático con guarda en barrica americana, ideal para combinar con bebida cola o preparar pisco sour.',
    price: 8490,
    oldPrice: 9800,
    age18: true,
    cold: false,
    promo: true,
    img: 'assets/botilleria_cervezas_vinos.jpg',
  },
  {
    id: 'l2',
    cat: 'licores',
    name: 'Vino Tinto Carmenère Gran Reserva',
    unit: 'Botella 750ml • Cosecha Seleccionada',
    desc: 'Notas a frutos negros, especias suaves y taninos sedosos, perfecto para carnes, pastas o tabla de quesos.',
    price: 6990,
    age18: true,
    cold: false,
    promo: false,
    img: 'assets/vinos_espumantes_gin.jpg',
  },
  {
    id: 'l3',
    cat: 'licores',
    name: 'Espumante Brut Helado en Cava',
    unit: 'Botella 750ml • En Frío 2°C',
    desc: 'Fresco, cítrico y elegante, mantenido en cava refrigerada listo para descorchar y celebrar.',
    price: 7990,
    age18: true,
    cold: true,
    promo: false,
    img: 'assets/vinos_espumantes_gin.jpg',
  },
  {
    id: 'l4',
    cat: 'licores',
    name: 'Pack Gin Botánico + 2 Aguas Tónicas',
    unit: 'Botella 700ml 40° + 2 Tónicas 200ml',
    desc: 'Destilado con enebro, cítricos y hierbas botánicas más dos aguas tónicas premium heladas.',
    price: 16900,
    oldPrice: 19500,
    age18: true,
    cold: true,
    promo: true,
    img: 'assets/vinos_espumantes_gin.jpg',
  },
  {
    id: 'l5',
    cat: 'licores',
    name: 'Vino Blanco Sauvignon Blanc Frío',
    unit: 'Botella 750ml • En Cava 2°C',
    desc: 'Fresco, mineral y cítrico, listo en frío para mariscos, pescados o aperitivo.',
    price: 6490,
    age18: true,
    cold: true,
    promo: false,
    img: 'assets/vinos_espumantes_gin.jpg',
  },
  {
    id: 'l6',
    cat: 'licores',
    name: 'Aperitivo Spritz Naranja + Espumante',
    unit: 'Aperitivo 750ml + Brut 750ml Frío',
    desc: 'El dúo clásico para preparar spritz refrescantes en casa con rodajas de naranja.',
    price: 15990,
    oldPrice: 18400,
    age18: true,
    cold: true,
    promo: true,
    img: 'assets/vinos_espumantes_gin.jpg',
  },

  // 4. Pan, Lácteos & Frescos
  {
    id: 'f1',
    cat: 'frescos',
    name: 'Pan del Día: Marraqueta y Hallulla',
    unit: 'Bolsa de papel 1 kg aprox.',
    desc: 'Crujiente por fuera y miga suave, recibido calentito en horneada de mañana y de tarde.',
    price: 2390,
    age18: false,
    cold: false,
    promo: false,
    img: 'assets/frescos_pan_despensa.jpg',
  },
  {
    id: 'f2',
    cat: 'frescos',
    name: 'Bandeja 12 Huevos de Campo Extra',
    unit: 'Docena seleccionada',
    desc: 'Huevos frescos de gallina libre con cáscara firme y yema anaranjada de campo.',
    price: 3890,
    age18: false,
    cold: false,
    promo: false,
    img: 'assets/frescos_pan_despensa.jpg',
  },
  {
    id: 'f3',
    cat: 'frescos',
    name: 'Queso Mantecoso del Sur Laminado',
    unit: 'Bandeja sellada 500g',
    desc: 'Queso mantecoso maduro laminado en el día, listo para sándwiches calientes, paila de huevos o picoteo.',
    price: 5490,
    age18: false,
    cold: true,
    promo: false,
    img: 'assets/frescos_pan_despensa.jpg',
  },
  {
    id: 'f4',
    cat: 'frescos',
    name: 'Palta Hass Cremosa en su Punto',
    unit: 'Malla 1 kg',
    desc: 'Selección mixta con paltas listas para moler hoy mismo y otras para los próximos días.',
    price: 4990,
    oldPrice: 5900,
    age18: false,
    cold: false,
    promo: true,
    img: 'assets/frescos_pan_despensa.jpg',
  },
  {
    id: 'f5',
    cat: 'frescos',
    name: 'Jamón Pierna Artesanal Laminado',
    unit: 'Bandeja fresca 250g',
    desc: 'Jamón cocido bajo en sodio recién laminado para pan caliente o colaciones.',
    price: 3490,
    age18: false,
    cold: true,
    promo: false,
    img: 'assets/frescos_pan_despensa.jpg',
  },
  {
    id: 'f6',
    cat: 'frescos',
    name: 'Mantequilla con Sal del Sur + Leche 1L',
    unit: 'Pan 250g + Leche Entera o Sin Lactosa',
    desc: 'Mantequilla cremosa sureña acompañada de un litro de leche fresca.',
    price: 3990,
    age18: false,
    cold: true,
    promo: false,
    img: 'assets/frescos_pan_despensa.jpg',
  },

  // 5. Despensa & Snacks
  {
    id: 'd1',
    cat: 'despensa',
    name: 'Pack 2 Papas Fritas Rústicas Sal de Mar',
    unit: '2 bolsas x 185g',
    desc: 'Papas seleccionadas cocinadas en caldero con corte grueso extra crujiente y toque justo de sal de mar.',
    price: 3990,
    oldPrice: 4800,
    age18: false,
    cold: false,
    promo: true,
    img: 'assets/combos_picoteo_previa.jpg',
  },
  {
    id: 'd2',
    cat: 'despensa',
    name: 'Saco Carbón de Espino Seleccionado',
    unit: 'Saco papel grueso 3 kg',
    desc: 'Carbón vegetal de espino sin chispa, encendido parejo y brasas de larga duración para la parrilla.',
    price: 4690,
    age18: false,
    cold: false,
    promo: false,
    img: 'assets/hero_minimarket_interior.jpg',
  },
  {
    id: 'd3',
    cat: 'despensa',
    name: 'Café de Grano Molido Tostado Medio',
    unit: 'Bolsa válvula 250g',
    desc: '100% arábica recién molido con notas a chocolate y avellana para prensa francesa, italiana o filtro.',
    price: 5290,
    age18: false,
    cold: false,
    promo: false,
    img: 'assets/frescos_pan_despensa.jpg',
  },
  {
    id: 'd4',
    cat: 'despensa',
    name: 'Kit Almuerzo: Spaghetti Bronce + Pomodoro',
    unit: 'Pasta 500g + Frasco Salsa Tomate 400g',
    desc: 'Pasta italiana trefilada al bronce acompañada de salsa artesanal de tomates maduros y albahaca.',
    price: 3690,
    age18: false,
    cold: false,
    promo: false,
    img: 'assets/hero_minimarket_interior.jpg',
  },
  {
    id: 'd5',
    cat: 'despensa',
    name: 'Mix Frutos Secos & Maní Tostado',
    unit: 'Doypack 300g',
    desc: 'Almendras, castañas de cajú, nueces y maní ligeramente salado ideal para picoteo.',
    price: 3490,
    age18: false,
    cold: false,
    promo: false,
    img: 'assets/combos_picoteo_previa.jpg',
  },
  {
    id: 'd6',
    cat: 'despensa',
    name: 'Aceite de Oliva Extra Virgen Chileno',
    unit: 'Botella vidrio oscuro 500ml',
    desc: 'Prensado en frío de primera extracción, aroma frutado fresco y baja acidez.',
    price: 6490,
    age18: false,
    cold: false,
    promo: false,
    img: 'assets/hero_minimarket_interior.jpg',
  },

  // 6. Bebidas & Hielo
  {
    id: 'i1',
    cat: 'bebidas',
    name: 'Promo 2 Bolsas de Hielo Purificado',
    unit: '2 bolsas x 2 kg (4 kg total)',
    desc: 'Cubos macizos de agua purificada y filtrada que enfrían rápido sin aguar tus bebidas.',
    price: 2990,
    oldPrice: 3600,
    age18: false,
    cold: true,
    promo: true,
    img: 'assets/bebidas_hielo_frio.jpg',
  },
  {
    id: 'i2',
    cat: 'bebidas',
    name: 'Bebida Gaseosa Familiar Helada 2.5L',
    unit: 'Botella 2.5L • Original o Sin Azúcar',
    desc: 'Gaseosa familiar mantenida en vitrina de frío lista para llevar directo a la mesa.',
    price: 2590,
    age18: false,
    cold: true,
    promo: false,
    img: 'assets/bebidas_hielo_frio.jpg',
  },
  {
    id: 'i3',
    cat: 'bebidas',
    name: 'Pack 4 Bebidas Energéticas Frías',
    unit: '4 latas grandes x 473ml',
    desc: 'Entregadas heladas a 2°C, disponibles en versión clásica o sin azúcar.',
    price: 5690,
    oldPrice: 6800,
    age18: false,
    cold: true,
    promo: true,
    img: 'assets/bebidas_hielo_frio.jpg',
  },
  {
    id: 'i4',
    cat: 'bebidas',
    name: 'Jugo Naranja Exprimida 1L + Mineral 1.5L',
    unit: 'Botella 1L + Agua con o sin gas',
    desc: 'Jugo 100% fruta natural refrigerado sin azúcar añadida más botella de agua mineral de manantial.',
    price: 3790,
    age18: false,
    cold: true,
    promo: false,
    img: 'assets/bebidas_hielo_frio.jpg',
  },
  {
    id: 'i5',
    cat: 'bebidas',
    name: 'Pack 4 Aguas Tónicas Premium Frías',
    unit: '4 botellas vidrio x 200ml',
    desc: 'Burbuja intensa y quinina natural ideales para coctelería o tomar bien heladas con limón.',
    price: 4990,
    age18: false,
    cold: true,
    promo: false,
    img: 'assets/vinos_espumantes_gin.jpg',
  },
  {
    id: 'i6',
    cat: 'bebidas',
    name: 'Six-Pack Agua Mineral de Manantial 500ml',
    unit: '6 botellas x 500ml • Con o Sin Gas',
    desc: 'Formato práctico refrigerado para hidratación diaria, deporte o mesa.',
    price: 3490,
    age18: false,
    cold: true,
    promo: false,
    img: 'assets/bebidas_hielo_frio.jpg',
  },
];

/* ================= STATE ================= */
const state = {
  heroSlide: 0,
  activeCat: 'combos',
  quickFilter: 'all', // 'all' | 'cold' | 'promo'
  searchQuery: '',
  deliveryMode: 'delivery', // 'delivery' | 'retiro'
  ageVerified: sessionStorage.getItem('market_age18_ok') === '1',
  pendingAgeAction: null,
  cart: {}, // { productId: qty }
};

function clp(n) {
  return '$' + Math.round(n).toLocaleString('es-CL');
}

/* ================= HERO CAROUSEL ================= */
function setHeroSlide(idx) {
  const slides = document.querySelectorAll('#heroSlides .hero-slide');
  const dots = document.querySelectorAll('#heroDots .c-dot');
  const total = slides.length;
  state.heroSlide = ((idx % total) + total) % total;

  slides.forEach((s, i) => s.classList.toggle('active', i === state.heroSlide));
  dots.forEach((d, i) => d.classList.toggle('active', i === state.heroSlide));

  const copy = HERO_SLIDES_DATA[state.heroSlide];
  if (copy) {
    document.getElementById('heroMainTitle').textContent = copy.title;
    document.getElementById('heroScriptSub').textContent = copy.sub;
    document.getElementById('heroLeadCopy').innerHTML = copy.lead;
  }
}

function initHeroCarousel() {
  document.getElementById('heroPrev').addEventListener('click', () => setHeroSlide(state.heroSlide - 1));
  document.getElementById('heroNext').addEventListener('click', () => setHeroSlide(state.heroSlide + 1));
  document.querySelectorAll('#heroDots .c-dot').forEach((dot) => {
    dot.addEventListener('click', () => setHeroSlide(Number(dot.dataset.dot)));
  });

  let timer = setInterval(() => setHeroSlide(state.heroSlide + 1), 6200);
  const hero = document.getElementById('inicio');
  hero.addEventListener('mouseenter', () => clearInterval(timer));
  hero.addEventListener('mouseleave', () => {
    clearInterval(timer);
    timer = setInterval(() => setHeroSlide(state.heroSlide + 1), 6200);
  });
}

/* ================= +18 AGE VERIFICATION GATE ================= */
function requireAge18(onConfirmed) {
  if (state.ageVerified) {
    onConfirmed();
    return;
  }
  state.pendingAgeAction = onConfirmed;
  document.getElementById('ageGateModal').hidden = false;
}

function initAgeGate() {
  document.getElementById('confirmAgeYesBtn').addEventListener('click', () => {
    state.ageVerified = true;
    sessionStorage.setItem('market_age18_ok', '1');
    document.getElementById('chkAge18Input').checked = true;
    document.getElementById('ageGateModal').hidden = true;
    const cb = state.pendingAgeAction;
    state.pendingAgeAction = null;
    if (cb) cb();
    renderCatalog();
  });

  document.getElementById('confirmAgeNoBtn').addEventListener('click', () => {
    state.pendingAgeAction = null;
    document.getElementById('ageGateModal').hidden = true;
    selectCategory('frescos', false);
  });
}

/* ================= CATALOG FILTERING & RENDERING ================= */
function selectCategory(cat, scrollToCatalog = false) {
  const isAlcoholCat = cat === 'cervezas' || cat === 'licores';
  const applyCat = () => {
    state.activeCat = cat;
    state.searchQuery = '';
    document.getElementById('catalogSearchInput').value = '';
    document.getElementById('clearSearchBtn').hidden = true;

    document.querySelectorAll('#categoryTabs .cat-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cat === cat);
    });
    document.getElementById('mobileNavDrawer').classList.remove('open');
    renderCatalog();

    if (scrollToCatalog) {
      document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (isAlcoholCat && !state.ageVerified) {
    if (scrollToCatalog) {
      document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    requireAge18(applyCat);
  } else {
    applyCat();
  }
}

function getVisibleProducts() {
  const q = state.searchQuery.trim().toLowerCase();
  return PRODUCTS.filter((p) => {
    if (q) {
      const hay = `${p.name} ${p.unit} ${p.desc} ${p.cat}`.toLowerCase();
      if (!hay.includes(q)) return false;
    } else if (p.cat !== state.activeCat) {
      return false;
    }

    if (state.quickFilter === 'cold' && !p.cold) return false;
    if (state.quickFilter === 'promo' && !p.promo) return false;
    return true;
  });
}

function renderCatalog() {
  const items = getVisibleProducts();
  const hasAlcoholShown = items.some((p) => p.age18) || state.activeCat === 'cervezas' || state.activeCat === 'licores';

  const strip = document.getElementById('age18Strip');
  strip.hidden = !hasAlcoholShown;
  document.getElementById('age18VerifiedBadge').hidden = !state.ageVerified;

  const grid = document.getElementById('productsGrid');
  if (!items.length) {
    grid.innerHTML = `
      <div class="empty-catalog-msg">
        <strong>No encontramos productos con ese filtro.</strong>
        <p style="margin-top:0.35rem; font-size:0.88rem; color:var(--text-muted);">Prueba buscando otro término o vuelve a "Todos".</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map((p) => {
    const qty = state.cart[p.id] || 0;
    const leftBadge = p.promo
      ? '<span class="p-tag p-tag-promo">Oferta</span>'
      : p.cold
        ? '<span class="p-tag p-tag-cold">❄️ 2°C</span>'
        : '<span></span>';
    const rightBadge = p.age18
      ? '<span class="p-tag p-tag-18">+18</span>'
      : p.cold && p.promo
        ? '<span class="p-tag p-tag-cold">❄️ 2°C</span>'
        : '';

    const oldPriceHtml = p.oldPrice ? `<span class="prod-old-price">${clp(p.oldPrice)}</span>` : '';
    const actionHtml = qty === 0
      ? `<button type="button" class="btn-add-prod" data-add-id="${p.id}">＋ Agregar</button>`
      : `<div class="qty-stepper">
           <button type="button" class="qty-btn" data-dec-id="${p.id}" aria-label="Quitar uno">−</button>
           <span class="qty-val">${qty}</span>
           <button type="button" class="qty-btn" data-inc-id="${p.id}" aria-label="Sumar uno">＋</button>
         </div>`;

    return `
      <article class="prod-card">
        <div class="prod-img-box">
          <img src="${p.img}" alt="${p.name}" loading="lazy">
          <div class="prod-badges-top">
            ${leftBadge}
            ${rightBadge}
          </div>
        </div>
        <div class="prod-body">
          <span class="prod-unit">${p.unit}</span>
          <h3 class="prod-title">${p.name}</h3>
          <p class="prod-desc">${p.desc}</p>
          <div class="prod-bottom">
            <div class="prod-price-col">
              ${oldPriceHtml}
              <strong class="prod-price">${clp(p.price)}</strong>
            </div>
            ${actionHtml}
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-add-id]').forEach((btn) => {
    btn.addEventListener('click', () => changeCartQty(btn.dataset.addId, 1));
  });
  grid.querySelectorAll('[data-inc-id]').forEach((btn) => {
    btn.addEventListener('click', () => changeCartQty(btn.dataset.incId, 1));
  });
  grid.querySelectorAll('[data-dec-id]').forEach((btn) => {
    btn.addEventListener('click', () => changeCartQty(btn.dataset.decId, -1));
  });
}

/* ================= CART & WHATSAPP CHECKOUT ================= */
function changeCartQty(prodId, delta) {
  const prod = PRODUCTS.find((p) => p.id === prodId);
  if (!prod) return;

  const applyDelta = () => {
    const next = (state.cart[prodId] || 0) + delta;
    if (next <= 0) delete state.cart[prodId];
    else state.cart[prodId] = next;
    renderCatalog();
    renderCartUI();
  };

  if (delta > 0 && prod.age18 && !state.ageVerified) {
    requireAge18(applyDelta);
  } else {
    applyDelta();
  }
}

function getCartTotals() {
  let count = 0;
  let subtotal = 0;
  let hasAlcohol = false;
  const lines = [];

  for (const [id, qty] of Object.entries(state.cart)) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p || qty <= 0) continue;
    count += qty;
    const lineTotal = p.price * qty;
    subtotal += lineTotal;
    if (p.age18) hasAlcohol = true;
    lines.push({ product: p, qty, lineTotal });
  }

  let deliveryCost = 0;
  if (count > 0 && state.deliveryMode === 'delivery') {
    deliveryCost = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  }

  return {
    count,
    subtotal,
    deliveryCost,
    grandTotal: subtotal + deliveryCost,
    hasAlcohol,
    lines,
  };
}

function renderCartUI() {
  const { count, subtotal, deliveryCost, grandTotal, hasAlcohol, lines } = getCartTotals();

  // Header & Mobile badges
  document.getElementById('headerCartCount').textContent = String(count);
  document.getElementById('headerCartTotal').textContent = clp(subtotal);
  document.getElementById('mobileMenuCartCount').textContent = String(count);

  // Floating bottom bar
  const fBar = document.getElementById('floatingCartBar');
  fBar.hidden = count === 0;
  document.getElementById('fcbCount').textContent = String(count);
  document.getElementById('fcbTotal').textContent = clp(grandTotal);

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  document.getElementById('fcbDeliveryHint').textContent =
    state.deliveryMode === 'retiro'
      ? 'Retiro Express en Local ($0)'
      : remaining === 0
        ? '🎉 ¡Tienes Delivery GRATIS!'
        : `Agrega ${clp(remaining)} más para Delivery GRATIS`;

  // Free delivery progress bar in drawer
  const pct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
  document.getElementById('freeShipFill').style.width = `${pct}%`;
  document.getElementById('freeShipText').textContent =
    remaining === 0 && count > 0
      ? '🎉 ¡Desbloqueaste Delivery GRATIS a domicilio!'
      : `Te faltan ${clp(remaining)} para Delivery GRATIS (desde ${clp(FREE_DELIVERY_THRESHOLD)})`;

  // Cart items list
  const listEl = document.getElementById('cartItemsList');
  const formBlock = document.getElementById('checkoutFormBlock');
  const footerEl = document.getElementById('drawerFooter');

  if (count === 0) {
    listEl.innerHTML = `
      <div class="empty-cart-box">
        <p style="font-size:2rem; margin-bottom:0.35rem;">🧺</p>
        <strong>Tu canasta está vacía</strong>
        <p style="margin-top:0.25rem; font-size:0.83rem;">Explora nuestros combos, abarrotes y botillería helada para armar tu pedido.</p>
      </div>
    `;
    formBlock.hidden = true;
    footerEl.hidden = true;
    return;
  }

  formBlock.hidden = false;
  footerEl.hidden = false;

  listEl.innerHTML = lines.map(({ product: p, qty, lineTotal }) => `
    <div class="cart-item-row">
      <div class="ci-info">
        <strong>${p.name}${p.age18 ? '<span class="ci-18-tag">+18</span>' : ''}</strong>
        <span class="ci-meta">${clp(p.price)} c/u • Subtotal ${clp(lineTotal)}</span>
      </div>
      <div class="qty-stepper">
        <button type="button" class="qty-btn" data-ddec="${p.id}" aria-label="Restar">−</button>
        <span class="qty-val">${qty}</span>
        <button type="button" class="qty-btn" data-dinc="${p.id}" aria-label="Sumar">＋</button>
      </div>
    </div>
  `).join('');

  listEl.querySelectorAll('[data-dinc]').forEach((b) => {
    b.addEventListener('click', () => changeCartQty(b.dataset.dinc, 1));
  });
  listEl.querySelectorAll('[data-ddec]').forEach((b) => {
    b.addEventListener('click', () => changeCartQty(b.dataset.ddec, -1));
  });

  // Toggle address field & +18 checkbox
  document.getElementById('chkAddressGroup').hidden = state.deliveryMode === 'retiro';
  document.getElementById('chkAge18Box').hidden = !hasAlcohol;

  document.getElementById('sumSubtotal').textContent = clp(subtotal);
  document.getElementById('sumDeliveryLabel').textContent =
    state.deliveryMode === 'retiro' ? 'Retiro Express en Local' : 'Despacho a domicilio';
  document.getElementById('sumDelivery').textContent =
    deliveryCost === 0 ? 'GRATIS ($0)' : clp(deliveryCost);
  document.getElementById('sumGrandTotal').textContent = clp(grandTotal);
}

function openCartDrawer() {
  document.getElementById('cartBackdrop').hidden = false;
  const drawer = document.getElementById('cartDrawer');
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeCartDrawer() {
  document.getElementById('cartBackdrop').hidden = true;
  const drawer = document.getElementById('cartDrawer');
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
}

function submitOrderToWhatsApp() {
  const { count, subtotal, deliveryCost, grandTotal, hasAlcohol, lines } = getCartTotals();
  if (count === 0) return;

  const alertEl = document.getElementById('checkoutAlert');
  alertEl.hidden = true;

  const nameEl = document.getElementById('chkName');
  const phoneEl = document.getElementById('chkPhone');
  const addrEl = document.getElementById('chkAddress');
  const ageCheck = document.getElementById('chkAge18Input');

  [nameEl, phoneEl, addrEl].forEach((el) => el.classList.remove('input-invalid'));

  const missing = [];
  if (nameEl.value.trim().length < 2) {
    nameEl.classList.add('input-invalid');
    missing.push('Nombre y Apellido');
  }
  if (phoneEl.value.replace(/\D/g, '').length < 8) {
    phoneEl.classList.add('input-invalid');
    missing.push('Teléfono válido');
  }
  if (state.deliveryMode === 'delivery' && addrEl.value.trim().length < 4) {
    addrEl.classList.add('input-invalid');
    missing.push('Dirección de entrega');
  }
  if (hasAlcohol && !ageCheck.checked) {
    missing.push('Confirmación de mayoría de edad (+18)');
  }

  if (missing.length > 0) {
    alertEl.textContent = `⚠️ Por favor completa antes de enviar: ${missing.join(', ')}.`;
    alertEl.hidden = false;
    return;
  }

  const itemsText = lines
    .map(({ product: p, qty, lineTotal }) => `• ${qty}x ${p.name}${p.age18 ? ' (+18)' : ''} — ${clp(lineTotal)}`)
    .join('\n');

  const modeLabel =
    state.deliveryMode === 'retiro'
      ? '🏪 Retiro Express en Local ($0)'
      : `🛵 Delivery a Domicilio (${deliveryCost === 0 ? 'GRATIS' : clp(deliveryCost)})`;

  const notes = document.getElementById('chkNotes').value.trim();

  const msg =
    `¡Hola *MARKET*! 👋 Quiero realizar el siguiente pedido online:\n\n` +
    `🛒 *Detalle de Canasta:*\n${itemsText}\n\n` +
    `📦 *Modalidad:* ${modeLabel}\n` +
    `💳 *Medio de pago:* ${document.getElementById('chkPayment').value}\n` +
    `💰 *Subtotal:* ${clp(subtotal)}\n` +
    `💵 *TOTAL A PAGAR:* *${clp(grandTotal)}*\n` +
    (hasAlcohol ? `🔞 *Verificación +18:* Confirmado mayor de 18 años (presentaré cédula al recibir).\n` : '') +
    `\n👤 *Datos de Entrega:*\n` +
    `• Nombre: ${nameEl.value.trim()}\n` +
    `• Teléfono: ${phoneEl.value.trim()}\n` +
    (state.deliveryMode === 'delivery' ? `• Dirección: ${addrEl.value.trim()}\n` : '') +
    (notes ? `• Notas: ${notes}\n` : '');

  window.open(`https://wa.me/${WA_MARKET}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

/* ================= INIT ================= */
function init() {
  initHeroCarousel();
  initAgeGate();
  renderCatalog();
  renderCartUI();

  // Category tabs
  document.querySelectorAll('#categoryTabs .cat-tab').forEach((btn) => {
    btn.addEventListener('click', () => selectCategory(btn.dataset.cat, false));
  });

  // Jump links (Hero, Header, Split 50/50, Board)
  document.querySelectorAll('[data-jump-cat]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      selectCategory(el.dataset.jumpCat, true);
    });
  });

  // Quick filter chips (Todos / Frío / Ofertas)
  document.querySelectorAll('.q-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.q-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.quickFilter = chip.dataset.qfilter;
      renderCatalog();
    });
  });

  // Instant Search Input
  const searchInput = document.getElementById('catalogSearchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  searchInput.addEventListener('input', () => {
    state.searchQuery = searchInput.value;
    clearBtn.hidden = !state.searchQuery.length;
    renderCatalog();
  });
  clearBtn.addEventListener('click', () => {
    state.searchQuery = '';
    searchInput.value = '';
    clearBtn.hidden = true;
    renderCatalog();
  });

  // Cart Drawer Triggers
  ['openCartHeaderBtn', 'openCartMobileMenuBtn', 'openCartBoardBtn', 'openCartFloatingBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', openCartDrawer);
  });
  document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
  document.getElementById('cartBackdrop').addEventListener('click', closeCartDrawer);

  // Delivery vs Retiro Switch
  document.querySelectorAll('.d-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.d-mode-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.deliveryMode = btn.dataset.dmode;
      renderCartUI();
    });
  });

  // Checkout Input Cleanup & Submit
  ['chkName', 'chkPhone', 'chkAddress'].forEach((id) => {
    document.getElementById(id).addEventListener('input', (e) => e.target.classList.remove('input-invalid'));
  });
  document.getElementById('sendOrderWaBtn').addEventListener('click', submitOrderToWhatsApp);

  // Mobile Menu Toggle
  const mBtn = document.getElementById('mobileMenuBtn');
  const mDrawer = document.getElementById('mobileNavDrawer');
  mBtn.addEventListener('click', () => {
    const open = mDrawer.classList.toggle('open');
    mBtn.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.m-nav-item').forEach((a) => {
    a.addEventListener('click', () => mDrawer.classList.remove('open'));
  });
}

document.addEventListener('DOMContentLoaded', init);
