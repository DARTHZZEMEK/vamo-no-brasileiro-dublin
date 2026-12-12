// Demonstração não oficial. Preços indicativos, a confirmar com o estabelecimento.
export const BUSINESS = {
  "slug": "vamo-no-brasileiro-dublin",
  "storageKey": "vamo-no-brasileiro-dublin_cart_v1",
  "name": "Vamo no Brasileiro",
  "shortName": "Vamo no Brasileiro",
  "neighborhood": "Dublin, Ireland",
  "tagline": "Brazilian food and coffee on Talbot Street: eat in, take away or get it delivered.",
  "heroImage": "/images/hero-loja.webp",
  "heroAlt": "Vamo no Brasileiro",
  "address": "18 Talbot St, Dublin 1",
  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Vamo%20no%20Brasileiro%20Dublin",
  "hoursText": "Opening hours to be confirmed",
  "openLabel": "Demo",
  "closedLabel": "Demo",
  "ratingLabel": "View on Google Maps",
  "whatsapp": "5511977044976",
  "orderTypes": [
    {
      "id": "retirada",
      "label": "Takeaway"
    },
    {
      "id": "mesa",
      "label": "Dine in"
    },
    {
      "id": "delivery",
      "label": "Delivery"
    }
  ],
  "payments": [
    "Card",
    "Revolut",
    "Cash"
  ],
  "paymentSummary": "Card, Revolut and cash (to be confirmed)",
  "highlights": [
    "Brazilian food and coffee",
    "Feijoada and pão de queijo",
    "Orders arrive organised on WhatsApp"
  ],
  "upgradeOffer": null,
  "primaryCta": {
    "categoryId": "food",
    "label": "Brazilian Food"
  },
  "secondaryCta": {
    "categoryId": "coffee",
    "label": "Coffee"
  },
  "searchPlaceholder": "Search the menu...",
  "footerSubtext": "Digital menu proposal, not yet activated.",
  "tutorialSteps": [
    {
      "id": "0",
      "iconName": "smartphone",
      "badge": "1 · One link",
      "title": "The menu opens on any phone",
      "desc": "No app to install: customers open the link or scan the QR code and see photos and prices.",
      "tip": "Works from Google Maps, Instagram and WhatsApp."
    },
    {
      "id": "1",
      "iconName": "trending",
      "badge": "2 · Suggestions",
      "title": "A drink is offered before sending",
      "desc": "When reviewing the order, the customer can add a drink with one tap.",
      "tip": "Fewer back-and-forth messages."
    },
    {
      "id": "2",
      "iconName": "message",
      "badge": "3 · Order on WhatsApp",
      "title": "Everything arrives organised",
      "desc": "Items, quantities, order type and payment in a single message."
    },
    {
      "id": "3",
      "iconName": "zap",
      "badge": "4 · No commission",
      "title": "The orders are yours",
      "desc": "Vamo no Brasileiro receives orders directly, with no per-order commission.",
      "tip": "Try building an order."
    }
  ]
}

export const CATEGORIES = [
  {
    "id": "food",
    "name": "Brazilian Food",
    "subtitle": "Savoury favourites"
  },
  {
    "id": "coffee",
    "name": "Coffee",
    "subtitle": "Made to order"
  },
  {
    "id": "sweet",
    "name": "Sweets & Drinks",
    "subtitle": "Something to finish"
  }
]

export const FEATURED_IDS = [
  "feijoada",
  "paoqueijo2",
  "coxinha",
  "cappuccino"
]
export const CROSS_SELL_DRINK_IDS = [
  "suco",
  "agua"
]

export const ITEMS = [
  {
    "id": "feijoada",
    "category": "food",
    "name": "Feijoada",
    "price": 14.5,
    "image": "/images/feijoada.webp",
    "desc": "Black bean and pork stew with rice and greens.",
    "options": [],
    "tag": "House favourite"
  },
  {
    "id": "paoqueijo2",
    "category": "food",
    "name": "Pão de queijo",
    "price": 3.5,
    "image": "/images/paoqueijo2.webp",
    "desc": "Brazilian cheese bread.",
    "options": []
  },
  {
    "id": "coxinha",
    "category": "food",
    "name": "Coxinha",
    "price": 3.8,
    "image": "/images/coxinha.webp",
    "desc": "Crispy chicken croquette.",
    "options": []
  },
  {
    "id": "espresso",
    "category": "coffee",
    "name": "Espresso",
    "price": 2.5,
    "image": "/images/espresso.webp",
    "desc": "A short, strong coffee.",
    "options": []
  },
  {
    "id": "cappuccino",
    "category": "coffee",
    "name": "Cappuccino",
    "price": 3.8,
    "image": "/images/cappuccino.webp",
    "desc": "Espresso with steamed milk and foam.",
    "options": []
  },
  {
    "id": "latte",
    "category": "coffee",
    "name": "Latte",
    "price": 4.0,
    "image": "/images/latte.webp",
    "desc": "Espresso with plenty of steamed milk.",
    "options": []
  },
  {
    "id": "pudim-ind",
    "category": "sweet",
    "name": "Pudim",
    "price": 4.0,
    "image": "/images/pudim-ind.webp",
    "desc": "Brazilian caramel flan.",
    "options": []
  },
  {
    "id": "brigadeiros",
    "category": "sweet",
    "name": "Brigadeiros",
    "price": 6.0,
    "image": "/images/brigadeiros.webp",
    "desc": "A box of chocolate treats.",
    "options": []
  },
  {
    "id": "suco",
    "category": "sweet",
    "name": "Fresh juice",
    "price": 4.0,
    "image": "/images/suco.webp",
    "desc": "Ask for today’s flavour.",
    "options": []
  },
  {
    "id": "agua",
    "category": "sweet",
    "name": "Water",
    "price": 1.8,
    "image": "/images/agua.webp",
    "desc": "Still or sparkling.",
    "options": []
  }
]

const eur = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })
export function formatEUR(v) {
  return eur.format(v)
}

export function isOpenNow() {
  return true
}
