const productos = [
  {
    id: "nutrideli-coffee-cream",
    nombre: "Nutrideli Coffee & Cream",
    linea: "Nutrideli",
    gramaje: "800 g",
    categoria: "800g",
    beneficio: "Energía y bienestar diario",
    stevia: false,
    precio: 65000,
    imagenes: [
      "img/nutrideli-coffee.jpg"
    ],
    descripcionCorta: "Colágeno hidrolizado con café y crema.",
    descripcionCompleta: "Fórmula de colágeno hidrolizado con delicioso sabor a café y crema, ideal para incorporar en tu rutina de la mañana mientras apoyas el cuidado de piel y articulaciones.",
    ingredientes: ["Colágeno hidrolizado", "Café soluble", "Crema no láctea"]
  },
  {
    id: "sharky-cartilago-tiburon",
    nombre: "Sharky Cartílago de Tiburón",
    linea: "Sharky",
    gramaje: "800 g",
    categoria: "800g",
    beneficio: "Articulaciones y huesos",
    stevia: false,
    precio: 68000,
    imagenes: [
      "img/sharky.jpg"
    ],
    descripcionCorta: "Colágeno hidrolizado marino con cartílago de tiburón y calcio.",
    descripcionCompleta: "Combinación de colágeno hidrolizado marino enriquecido con cartílago de tiburón y calcio, diseñado para el soporte nutricional de huesos y articulaciones.",
    ingredientes: ["Colágeno hidrolizado marino", "Cartílago de tiburón", "Calcio"]
  },
  {
    id: "nutrideli-resveratrol",
    nombre: "Nutrideli Colágeno + Resveratrol",
    linea: "Nutrideli",
    gramaje: "800 g",
    categoria: "800g",
    beneficio: "Piel y antioxidantes",
    stevia: true,
    precio: 67000,
    imagenes: [
      "img/nutrideli-resveratrol.jpg"
    ],
    descripcionCorta: "Sabor uva, con magnesio y multivitaminas (endulzado con stevia).",
    descripcionCompleta: "Colágeno hidrolizado sabor uva enriquecido con resveratrol, magnesio y complejo multivitamínico. Endulzado con stevia para disfrutar sin azúcar añadida.",
    ingredientes: ["Colágeno hidrolizado", "Resveratrol", "Magnesio", "Multivitaminas", "Stevia"]
  },
  {
    id: "nutrideli-marino",
    nombre: "Nutrideli Colágeno Hidrolizado Marino",
    linea: "Nutrideli",
    gramaje: "800 g",
    categoria: "800g",
    beneficio: "Piel, cabello y uñas",
    stevia: true,
    precio: 69000,
    imagenes: [
      "img/nutrideli-marino.jpg"
    ],
    descripcionCorta: "Sabor vainilla, con biotina, calcio, magnesio, zinc y vitaminas C, D, E (stevia).",
    descripcionCompleta: "Colágeno hidrolizado marino sabor vainilla con biotina, minerales esenciales (calcio, magnesio, zinc) y vitaminas C, D y E. Endulzado con stevia.",
    ingredientes: ["Colágeno hidrolizado marino", "Biotina", "Calcio", "Magnesio", "Zinc", "Vitaminas C, D, E", "Stevia"]
  },
  {
    id: "nutrideli-estandar",
    nombre: "Nutrideli Colágeno Hidrolizado Estándar",
    linea: "Nutrideli",
    gramaje: "800 g",
    categoria: "800g",
    beneficio: "Nutrición y vitalidad",
    stevia: false,
    precio: 62000,
    imagenes: [
      "img/nutrideli-estandar.jpg"
    ],
    descripcionCorta: "Con vitamina C, vitamina D, ácido fólico y biotina.",
    descripcionCompleta: "Fórmula clásica de colágeno hidrolizado potenciada con vitamina C para favorecer la síntesis natural de colágeno, además de vitamina D, ácido fólico y biotina.",
    ingredientes: ["Colágeno hidrolizado", "Vitamina C", "Vitamina D", "Ácido fólico", "Biotina"]
  },
  {
    id: "nutrideli-mix",
    nombre: "Nutrideli Mix con Colágeno Hidrolizado",
    linea: "Nutrideli",
    gramaje: "800 g",
    categoria: "800g",
    beneficio: "Proteína y nutrición diaria",
    stevia: false,
    precio: 64000,
    imagenes: [
      "img/nutrideli-mix.jpg"
    ],
    descripcionCorta: "Sabor vainilla, con proteína de soya, vitaminas y biotina.",
    descripcionCompleta: "Mezcla nutricional sabor vainilla que combina colágeno hidrolizado con proteína de soya, vitaminas y biotina para complementar tu alimentación diaria.",
    ingredientes: ["Colágeno hidrolizado", "Proteína de soya", "Vitaminas", "Biotina"]
  },
  {
    id: "sportive-tendoforte",
    nombre: "Sportive Colágeno Hidrolizado (TENDOFORTE®)",
    linea: "Especializada",
    gramaje: "Presentación especializada",
    categoria: "especializada",
    beneficio: "Tendones y articulaciones",
    stevia: false,
    precio: 75000,
    imagenes: [
      "img/sportive.jpg"
    ],
    descripcionCorta: "Enfocado en tendones y articulaciones.",
    descripcionCompleta: "Fórmula especializada con péptidos bioactivos de colágeno TENDOFORTE®, desarrollada para personas activas y deportistas que buscan cuidar tendones, ligamentos y articulaciones.",
    ingredientes: ["Péptidos de colágeno TENDOFORTE®"]
  },
  {
    id: "nutrigen-verisol",
    nombre: "Nutrigen.L Colágeno Hidrolizado (VERISOL®)",
    linea: "Especializada",
    gramaje: "Presentación especializada",
    categoria: "especializada",
    beneficio: "Piel, cabello y uñas",
    stevia: true,
    precio: 78000,
    imagenes: [
      "img/NUTRIDELI-COLAGENO-1.webp",
      "img/hidrolizado.webp"
    ],
    descripcionCorta: "Sabor uva, con resveratrol para piel, cabello y uñas.",
    descripcionCompleta: "Suplemento especializado con péptidos bioactivos VERISOL® y resveratrol en un refrescante sabor uva, enfocado en la elasticidad de la piel y el fortalecimiento de cabello y uñas.",
    ingredientes: ["Péptidos de colágeno VERISOL®", "Resveratrol"]
  }
];