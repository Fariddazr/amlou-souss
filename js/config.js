// Configuration de la boutique
export const BRAND_NAME = 'Amlou Souss';
export const WHATSAPP_NUMBER = '212600000000'; // Format international sans '+'
export const DELIVERY_FEE = 30;
export const FREE_DELIVERY_THRESHOLD = 400;

// Catalogue des produits
export const PRODUCTS = [
    {
        id: 1,
        name: 'Amlou amandes et huile d\'argan',
        variants: [
            { weight: '250g', price: 95 },
            { weight: '500g', price: 180 },
            { weight: '1kg', price: 340 }
        ]
    },
    {
        id: 2,
        name: 'Amlou amandes torréfiées (sans sucre)',
        variants: [
            { weight: '250g', price: 105 },
            { weight: '500g', price: 195 },
            { weight: '1kg', price: 360 } // Ajusté pour cohérence
        ]
    },
    {
        id: 3,
        name: 'Amlou cacahuètes et miel',
        variants: [
            { weight: '250g', price: 60 },
            { weight: '500g', price: 110 }
        ]
    }
];
