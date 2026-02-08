import { AppData, Campaign, GameType, GameData, Masterclass } from './types';

// Helper to create generic game data for rapid prototyping of the content
const genericGameData = (type: GameType, title: string): GameData => {
  switch (type) {
    case 'game_phrase':
      return {
        instruction: `Completa la frase sobre: ${title}`,
        phrases: [
          { sentence: "El concepto clave aquí es ____.", correctWord: "esencial", options: ["esencial", "falso", "irrelevante"] },
          { sentence: "Esto afecta directamente al ____.", correctWord: "valor", options: ["valor", "clima", "color"] }
        ]
      };
    case 'game_pair':
      return {
        instruction: `Relaciona conceptos de: ${title}`,
        pairs: [
           { id: "p1", text: "Concepto A", pairId: "1" }, { id: "d1", text: "Definición A", pairId: "1" },
           { id: "p2", text: "Concepto B", pairId: "2" }, { id: "d2", text: "Definición B", pairId: "2" }
        ]
      };
    case 'game_trend':
      return {
        instruction: "Analiza el impacto en el mercado",
        scenarios: [
          { id: "s1", headline: "Noticia positiva sobre adopción.", impact: "bullish", explanation: "Más adopción suele subir el precio." }
        ]
      };
    case 'game_memory':
      return {
        instruction: "Memoriza los símbolos clave",
        memoryCards: [
          { id: "m1", iconName: "BTC", label: "Bitcoin" },
          { id: "m2", iconName: "ETH", label: "Ethereum" }
        ]
      };
    default:
      return {};
  }
};

export const MASTERCLASSES: Masterclass[] = [
  {
    id: 1001,
    title: "Trading Institucional",
    description: "Aprende a leer la liquidez como lo hacen los bancos y fondos de inversión. No más retail traps.",
    isPremium: true,
    instructor: {
      name: "Satoshi_Trader",
      avatar: "🦁",
      role: "Ex-Wall Street"
    },
    nodes: [
      { id: 10011, status: "active", type: "video", title: "Order Blocks", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", xp: 100 },
      { id: 10012, status: "locked", type: "game_trend", title: "Liquidez Expuesta", gameData: genericGameData('game_trend', "Liquidity Grabs"), xp: 100 },
      { id: 10013, status: "locked", type: "game_phrase", title: "Estructura de Mercado", gameData: genericGameData('game_phrase', "Market Structure"), xp: 100 },
      { id: 10014, status: "locked", type: "game_pair", title: "Wyckoff Basics", gameData: genericGameData('game_pair', "Accumulation"), xp: 100 },
      { id: 10015, status: "locked", type: "video", title: "Psicología de Masas", xp: 100 }
    ]
  },
  {
    id: 1002,
    title: "Auditoría de Smart Contracts",
    description: "Conviértete en un White Hat Hacker. Encuentra vulnerabilidades y gana bounties millonarios.",
    isPremium: true,
    instructor: {
      name: "Dev_Vitalik",
      avatar: "🦄",
      role: "Security Researcher"
    },
    nodes: [
      { id: 10021, status: "active", type: "video", title: "Reentrancy Attacks", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", xp: 100 },
      { id: 10022, status: "locked", type: "game_phrase", title: "Solidity Security", gameData: genericGameData('game_phrase', "Safe Math"), xp: 100 },
      { id: 10023, status: "locked", type: "game_memory", title: "Opcodes EVM", gameData: genericGameData('game_memory', "Opcodes"), xp: 100 },
      { id: 10024, status: "locked", type: "game_pair", title: "Audit Tools", gameData: genericGameData('game_pair', "Slither & Mythril"), xp: 100 },
      { id: 10025, status: "locked", type: "video", title: "Flash Loans", xp: 100 }
    ]
  }
];

export const SPECIAL_CAMPAIGNS: Campaign[] = [
  {
    id: "c_binance",
    title: "Binance Academy Pro",
    sponsorName: "Binance",
    description: "Aprende a usar el Exchange más grande del mundo y participa por el Bounty Pool.",
    logo: "🟡", 
    bannerColor: "#F0B90B",
    accentColor: "#1E2329",
    reward: "Bounty Share",
    totalBountyParticipants: 12403,
    totalBountyActivities: 4,
    bountyPrizePool: "$10,000 USDT",
    modules: [
      {
        id: 901,
        title: "Campaña: First Trade",
        nodes: [
          {
            id: 9011,
            status: "active",
            type: "video",
            title: "Intro al Exchange",
            videoUrl: "https://www.youtube.com/embed/gbHpJLg8b24",
            xp: 100
          },
          {
            id: 9012,
            status: "locked",
            type: "game_phrase",
            title: "Seguridad P2P",
            xp: 100,
            gameData: {
              instruction: "Completa las reglas de oro del P2P:",
              phrases: [
                {
                  sentence: "Nunca liberes las criptos sin ver el ____ en tu banco.",
                  correctWord: "dinero",
                  options: ["sms", "dinero", "email", "emoji"]
                },
                {
                  sentence: "Usa siempre el ____ interno de Binance.",
                  correctWord: "chat",
                  options: ["chat", "whatsapp", "telegram", "correo"]
                }
              ]
            }
          },
          {
            id: 9013,
            status: "locked",
            type: "action",
            title: "Crea tu Cuenta",
            xp: 200,
            gameData: {
              instruction: "Regístrate en Binance y obtén 10% de descuento en fees.",
              action: {
                actionType: "register",
                label: "Registrarse en Binance",
                url: "https://accounts.binance.com/register",
                verificationDelay: 5
              }
            }
          },
          {
            id: 9014,
            status: "locked",
            type: "action",
            title: "Síguenos en X",
            xp: 50,
            gameData: {
              instruction: "Mantente al día con las alertas de seguridad.",
              action: {
                actionType: "twitter",
                label: "Seguir @BinanceES",
                url: "https://twitter.com/binance_es",
                verificationDelay: 3
              }
            }
          }
        ]
      }
    ]
  },
  {
    id: "c_bros",
    title: "CryptoBros Army",
    sponsorName: "Los CryptoBros",
    description: "Educación sin filtro. Aprende a detectar gemas y evitar estafas con la comunidad más ácida.",
    logo: "🎙️",
    bannerColor: "#3B82F6", // Blue
    accentColor: "#1E3A8A",
    reward: "Discord Pro",
    totalBountyParticipants: 2105,
    totalBountyActivities: 3,
    bountyPrizePool: "Lifetime Access",
    modules: [
      {
        id: 903,
        title: "Campaña: Degen",
        nodes: [
          {
            id: 9031,
            status: "active",
            type: "video",
            title: "¿Qué es ser Degen?",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            xp: 100
          },
          {
            id: 9032,
            status: "locked",
            type: "game_trend",
            title: "Detecta la Gema",
            xp: 150,
            gameData: {
              instruction: "Analiza si estos proyectos son Gemas (Bull) o Rugpulls (Bear).",
              scenarios: [
                { 
                  id: "s1", 
                  headline: "Dev anónimo con liquidez bloqueada 100 años.", 
                  impact: "bullish", 
                  explanation: "Liquidez bloqueada es buena señal en memecoins." 
                },
                { 
                  id: "s2", 
                  headline: "El contrato permite mintear tokens infinitos.", 
                  impact: "bearish", 
                  explanation: "¡PELIGRO! Es un honeypot o rugpull seguro." 
                }
              ]
            }
          },
          {
            id: 9033,
            status: "locked",
            type: "action",
            title: "Suscríbete al Canal",
            xp: 50,
            gameData: {
              instruction: "No te pierdas ningún episodio del podcast.",
              action: {
                actionType: "youtube",
                label: "Suscribirse en YT",
                url: "https://youtube.com",
                verificationDelay: 5
              }
            }
          }
        ]
      }
    ]
  }
];

export const INITIAL_DATA: AppData = {
  user: { 
    lifetimeXP: 1250, 
    weeklyScore: 450, 
    weeklyRank: 45, // Not in top 10 yet
    streak: 1, 
    level: 2, 
    gas: 20, 
    maxGas: 20,
    isPro: false, // Default Free
    pol: 0 // Starts empty, no farming
  },
  specialCampaigns: SPECIAL_CAMPAIGNS,
  masterclasses: MASTERCLASSES,
  modules: [
    // --- FASE 1: FUNDAMENTOS (Narrativo Lineal) ---
    {
      id: 1,
      title: "Módulo 1: La Mentira del Dinero 💸",
      description: "Entiende por qué el dinero que usas no vale lo que crees.",
      nodes: [
        { id: 101, status: "active", type: "video", title: "Dinero es energía", videoUrl: "https://www.youtube.com/embed/S9jgO76DSbk", xp: 50 },
        { id: 102, status: "locked", type: "game_pair", title: "Trueque fallido", gameData: genericGameData('game_pair', "Problemas del Trueque"), xp: 50 },
        { id: 103, status: "locked", type: "game_phrase", title: "Valor subjetivo (Pizza)", gameData: genericGameData('game_phrase', "Valor Subjetivo"), xp: 50 },
        { id: 104, status: "locked", type: "game_trend", title: "Impresión infinita", gameData: genericGameData('game_trend', "Impresión de Dinero"), xp: 50 },
        { id: 105, status: "locked", type: "video", title: "Inflación (Ladrón)", videoUrl: "https://www.youtube.com/embed/gbHpJLg8b24", xp: 50 },
      ]
    },
    {
      id: 2,
      title: "Módulo 2: De las Piedras a la Nube 🗿☁️",
      description: "La evolución histórica del valor.",
      nodes: [
        { id: 201, status: "locked", type: "game_memory", title: "Trueque", gameData: genericGameData('game_memory', "Bienes de Intercambio"), xp: 50 },
        { id: 202, status: "locked", type: "video", title: "Conchas y Piedras", videoUrl: "https://www.youtube.com/embed/S9jgO76DSbk", xp: 50 },
        { id: 203, status: "locked", type: "game_pair", title: "El Oro", gameData: genericGameData('game_pair', "Propiedades del Oro"), xp: 50 },
        { id: 204, status: "locked", type: "game_phrase", title: "Papel Moneda", gameData: genericGameData('game_phrase', "Origen del Billete"), xp: 50 },
        { id: 205, status: "locked", type: "game_trend", title: "Fin del Patrón Oro", gameData: genericGameData('game_trend', "Nixon Shock 1971"), xp: 50 },
        { id: 206, status: "locked", type: "video", title: "Dinero Digital", videoUrl: "https://www.youtube.com/embed/2_Z6556eKPY", xp: 50 },
      ]
    },
    {
      id: 3,
      title: "Módulo 3: La Máquina Mágica 🚂",
      description: "Blockchain explicado para niños de 5 años.",
      nodes: [
        { id: 301, status: "locked", type: "game_phrase", title: "📒 El Cuaderno Imborrable", gameData: genericGameData('game_phrase', "Ledger"), xp: 50 },
        { id: 302, status: "locked", type: "game_trend", title: "🏦 Adiós al Banco", gameData: genericGameData('game_trend', "Intermediarios"), xp: 50 },
        { id: 303, status: "locked", type: "game_memory", title: "👮 Los Guardianes", gameData: genericGameData('game_memory', "Nodos"), xp: 50 },
        { id: 304, status: "locked", type: "video", title: "💾 Copias Infinitas", xp: 50 },
        { id: 305, status: "locked", type: "game_pair", title: "📮 Tu Buzón Público", gameData: genericGameData('game_pair', "Dirección Pública"), xp: 50 },
        { id: 306, status: "locked", type: "game_phrase", title: "🔑 Tu Llave Secreta", gameData: genericGameData('game_phrase', "Private Key"), xp: 50 },
        { id: 307, status: "locked", type: "video", title: "✍️ La Firma Digital", xp: 50 },
        { id: 308, status: "locked", type: "game_trend", title: "🕵️‍♂️ Anonimato", xp: 50 },
        { id: 309, status: "locked", type: "game_memory", title: "📦 La Caja de Cristal", xp: 50 },
        { id: 310, status: "locked", type: "game_phrase", title: "👆 La Huella (Hash)", xp: 50 },
        { id: 311, status: "locked", type: "video", title: "🦋 Efecto Mariposa", xp: 50 },
        { id: 312, status: "locked", type: "game_pair", title: "🔗 Cadena Irrompible", xp: 50 },
        { id: 313, status: "locked", type: "game_phrase", title: "🧩 El Sudoku (Nonce)", xp: 50 },
        { id: 314, status: "locked", type: "video", title: "⚡ Gasto de Energía", xp: 50 },
        { id: 315, status: "locked", type: "game_trend", title: "🏆 ¡Lotería Ganada!", xp: 50 },
        { id: 316, status: "locked", type: "game_memory", title: "✅ Todos Verifican", xp: 50 },
        { id: 317, status: "locked", type: "game_pair", title: "⚖️ La Mayoría Manda", xp: 50 },
        { id: 318, status: "locked", type: "video", title: "🗽 Sin Jefes", xp: 50 },
        { id: 319, status: "locked", type: "game_phrase", title: "🗿 Escrito en Piedra", xp: 50 },
        { id: 320, status: "locked", type: "game_trend", title: "🌍 La Red Inmortal", xp: 50 },
      ]
    },

    // --- FASE 2: ESPECIALIZACIÓN (Fast Track: 5 Core + 5 Bonus) ---
    {
      id: 4,
      title: "Módulo 4: Bitcoin - El Rey 🟠",
      description: "La primera criptomoneda y reserva de valor.",
      mandatory_count: 5,
      nodes: [
        // CORE
        { id: 401, status: "locked", type: "video", title: "Inflación vs BTC", xp: 50 },
        { id: 402, status: "locked", type: "game_phrase", title: "Escasez 21M", gameData: genericGameData('game_phrase', "Escasez Digital"), xp: 50 },
        { id: 403, status: "locked", type: "game_trend", title: "Descentralización", gameData: genericGameData('game_trend', "Poder Distribuido"), xp: 50 },
        { id: 404, status: "locked", type: "game_pair", title: "Minería PoW", gameData: genericGameData('game_pair', "Proof of Work"), xp: 50 },
        { id: 405, status: "locked", type: "video", title: "El Halving", xp: 50 },
        // BONUS
        { id: 406, status: "locked", type: "game_memory", title: "Satoshi Nakamoto", is_bonus: true, xp: 100 },
        { id: 407, status: "locked", type: "game_phrase", title: "UTXO", is_bonus: true, xp: 100 },
        { id: 408, status: "locked", type: "video", title: "Lightning Network", is_bonus: true, xp: 100 },
        { id: 409, status: "locked", type: "game_pair", title: "Forks (BCH)", is_bonus: true, xp: 100 },
        { id: 410, status: "locked", type: "game_trend", title: "Ordinals & BRC20", is_bonus: true, xp: 100 },
      ]
    },
    {
      id: 5,
      title: "Módulo 5: Ethereum - La Computadora 🔷",
      description: "Contratos inteligentes y aplicaciones descentralizadas.",
      mandatory_count: 5,
      nodes: [
        // CORE
        { id: 501, status: "locked", type: "video", title: "Calc vs Smartphone", xp: 50 },
        { id: 502, status: "locked", type: "game_phrase", title: "Smart Contracts", gameData: genericGameData('game_phrase', "Código es Ley"), xp: 50 },
        { id: 503, status: "locked", type: "game_trend", title: "Gas y Gwei", gameData: genericGameData('game_trend', "Costo de Red"), xp: 50 },
        { id: 504, status: "locked", type: "game_pair", title: "Tokens ERC20", gameData: genericGameData('game_pair', "Estándares de Token"), xp: 50 },
        { id: 505, status: "locked", type: "video", title: "La EVM", xp: 50 },
        // BONUS
        { id: 506, status: "locked", type: "game_memory", title: "Vitalik Buterin", is_bonus: true, xp: 100 },
        { id: 507, status: "locked", type: "game_phrase", title: "Proof of Stake", is_bonus: true, xp: 100 },
        { id: 508, status: "locked", type: "video", title: "Layer 2s (L2)", is_bonus: true, xp: 100 },
        { id: 509, status: "locked", type: "game_pair", title: "NFTs (ERC721)", is_bonus: true, xp: 100 },
        { id: 510, status: "locked", type: "game_trend", title: "El Trilema", is_bonus: true, xp: 100 },
      ]
    },
    {
      id: 6,
      title: "Módulo 6: Survival Kit 🛡️",
      description: "Herramientas esenciales para sobrevivir en Web3.",
      mandatory_count: 5,
      nodes: [
        // CORE
        { id: 601, status: "locked", type: "video", title: "Exchange vs Wallet", xp: 50 },
        { id: 602, status: "locked", type: "game_phrase", title: "Seed Phrase", gameData: genericGameData('game_phrase', "12 Palabras"), xp: 50 },
        { id: 603, status: "locked", type: "game_trend", title: "Direcciones Públicas", gameData: genericGameData('game_trend', "0x..."), xp: 50 },
        { id: 604, status: "locked", type: "game_pair", title: "Redes (Networks)", gameData: genericGameData('game_pair', "Chains"), xp: 50 },
        { id: 605, status: "locked", type: "video", title: "1ra Transacción", xp: 50 },
        // BONUS
        { id: 606, status: "locked", type: "game_memory", title: "Hot vs Cold", is_bonus: true, xp: 100 },
        { id: 607, status: "locked", type: "game_phrase", title: "Hardware Wallets", is_bonus: true, xp: 100 },
        { id: 608, status: "locked", type: "video", title: "Exploradores (Etherscan)", is_bonus: true, xp: 100 },
        { id: 609, status: "locked", type: "game_pair", title: "Revoke Cash", is_bonus: true, xp: 100 },
        { id: 610, status: "locked", type: "game_trend", title: "Uso de VPN", is_bonus: true, xp: 100 },
      ]
    },
    {
      id: 7,
      title: "Módulo 7: Staking - Dinero Pasivo 🥩",
      description: "Haz que tus monedas trabajen por ti.",
      mandatory_count: 5,
      nodes: [
        // CORE
        { id: 701, status: "locked", type: "video", title: "PoS Explicado", xp: 50 },
        { id: 702, status: "locked", type: "game_phrase", title: "APR vs APY", gameData: genericGameData('game_phrase', "Interés Compuesto"), xp: 50 },
        { id: 703, status: "locked", type: "game_trend", title: "Validadores", gameData: genericGameData('game_trend', "Seguridad de Red"), xp: 50 },
        { id: 704, status: "locked", type: "game_pair", title: "Slashing (Riesgos)", gameData: genericGameData('game_pair', "Penalizaciones"), xp: 50 },
        { id: 705, status: "locked", type: "video", title: "CEX Staking", xp: 50 },
        // BONUS
        { id: 706, status: "locked", type: "game_memory", title: "Liquid Staking", is_bonus: true, xp: 100 },
        { id: 707, status: "locked", type: "game_phrase", title: "Restaking (Eigen)", is_bonus: true, xp: 100 },
        { id: 708, status: "locked", type: "video", title: "Tiempos de Desbloqueo", is_bonus: true, xp: 100 },
        { id: 709, status: "locked", type: "game_pair", title: "Impuestos en Staking", is_bonus: true, xp: 100 },
        { id: 710, status: "locked", type: "game_trend", title: "Correr un Nodo", is_bonus: true, xp: 100 },
      ]
    },
    {
      id: 8,
      title: "Módulo 8: DeFi - Finanzas Abiertas 🦄",
      description: "El futuro de las finanzas sin intermediarios.",
      mandatory_count: 5,
      nodes: [
        // CORE
        { id: 801, status: "locked", type: "video", title: "Mundo sin Bancos", xp: 50 },
        { id: 802, status: "locked", type: "game_phrase", title: "Stablecoins", gameData: genericGameData('game_phrase', "Dólar Digital"), xp: 50 },
        { id: 803, status: "locked", type: "game_trend", title: "DEX (Uniswap)", gameData: genericGameData('game_trend', "Swap"), xp: 50 },
        { id: 804, status: "locked", type: "game_pair", title: "Lending (Aave)", gameData: genericGameData('game_pair', "Préstamos"), xp: 50 },
        { id: 805, status: "locked", type: "video", title: "Liquidity Pools", xp: 50 },
        // BONUS
        { id: 806, status: "locked", type: "game_memory", title: "Impermanent Loss", is_bonus: true, xp: 100 },
        { id: 807, status: "locked", type: "game_phrase", title: "Yield Farming", is_bonus: true, xp: 100 },
        { id: 808, status: "locked", type: "video", title: "Bridges", is_bonus: true, xp: 100 },
        { id: 809, status: "locked", type: "game_pair", title: "Aggregators (1inch)", is_bonus: true, xp: 100 },
        { id: 810, status: "locked", type: "game_trend", title: "Flash Loans", is_bonus: true, xp: 100 },
      ]
    }
  ],
  events: [
    {
      id: 1,
      title: "Bitcoin Pizza Day Party",
      date: "22 MAY",
      time: "18:00 PM",
      location: "WeWork 93, Bogotá",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=500",
      description: "¡Celebra el día más icónico de la historia cripto! Habrá pizza gratis, networking con desarrolladores y una charla exclusiva sobre el futuro de BTC.",
      creator: {
        name: "Crypto Bogotá",
        avatar: "🍕",
        verified: true
      },
      attendees: 142,
      isLive: true
    },
    {
      id: 2,
      title: "ETHGlobal Watch Party",
      date: "15 JUN",
      time: "10:00 AM",
      location: "Selina Medellín",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=500",
      description: "Únete a nosotros para ver en vivo las finales de ETHGlobal. Tendremos pantallas gigantes, snacks y mentoría para quienes quieran participar en la próxima hackathon.",
      creator: {
        name: "ETH Colombia",
        avatar: "Ξ",
        verified: true
      },
      attendees: 85,
      isLive: false
    }
  ]
};
