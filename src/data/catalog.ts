export type CategorySlug =
  | 'all'
  | 'food'
  | 'ayurvedic'
  | 'personal-care'
  | 'health'
  | 'beverages'
  | 'home-care';

export type CategoryLabel =
  | 'Food & Grocery'
  | 'Ayurvedic Products'
  | 'Cosmetics & Personal Care'
  | 'Health & Wellness'
  | 'Beverages'
  | 'Home Care';

export interface CategoryInfo {
  slug: Exclude<CategorySlug, 'all'>;
  label: CategoryLabel;
  homeTitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  shortCategory: string;
  categoryLabel: CategoryLabel;
  categorySlug: Exclude<CategorySlug, 'all'>;
  packSize: string;
  caseDetail: string;
  price: number;
  moq: number;
  step: number;
  stockStatus: 'In Stock' | 'Low Stock';
  stockDetail: string;
  description: string;
  image: string;
  imageAlt: string;
  featuredOnHome?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface RetailerProfile {
  shopName: string;
  ownerName: string;
  mobile: string;
  whatsapp: string;
  email: string;
  gstin: string;
  storeCategory: string;
  address: string;
  city: string;
  pincode: string;
  verified: boolean;
}

export interface WholesaleOrder {
  referenceNumber: string;
  createdAt: string;
  shopName: string;
  ownerName: string;
  mobile: string;
  city: string;
  itemCount: number;
  totalUnits: number;
  estimatedTotal: number;
  status: string;
}

export const HERO_BANNER_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrDVTpiqcwmaGmGA94CEaqDQgfsKM74RS2qSQSa7H9gJVAJpwKrJM7PmZ7EnnCHMiKO9ZNe3bI49rDwOqmMqmAEIYx3Ut3EUZqR50Wtw_GYNcGpPuW4v4Rrvr3uu-XzCf6d7T0jJXEoYi5cM9UvPxERfbe3lQBDNnCvc3-4c5bCSKPHIlr46v_iUlTOFIrO_ghI4sPh7PL1YhswaFF8gGQhDBuar1UhriI7YSO1VWeDTINeODjGGyGMCSQZkwBvBRJztTEo';

export const WAREHOUSE_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAvHxHn85jPrKbXaDqeMj7wfoKJwVvmVAxNX0OV6-8TD_tlpBCUVLCJbEFoV26w_JBuXMqt1jvwngMKK9k7pR-UTda8Ld7gLzTx792QzLkasZ25wqnWFc37HZj7FblFlK650GQtzZ7oX62goitplBfbf2wvvoGZ04HhYW65Nb1pOD8C6s_vb9riAv2T_h7oHyaEXithlcs5ETq_F-a1R4dTerpPMyJZq8VZ70VKZ3an-uI67zcGeaOZyfPi5sU9m5A';

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'food',
    label: 'Food & Grocery',
    homeTitle: 'Food & Grocery',
    description: "Cow's ghee, honey, whole wheat atta, pulses, cooking oils, and spices.",
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBurBZJCs_Wcb7NuIjt3wP-aK2jH5r3UzW5h2sFIxcRgUlHh181b76jQQJk2lUfqmcg8O8idD2Yx7eoT_2NKtWI1Nrb3yr7E_boqCsG1M1EaH3U8isLX-v_GcaQD0_aa9benP6hKwCLwKvxMkul9hciNRqYnEuzzZh6S0X88a-S1vfKb_H_egsPvfqonmhO7keCFrtuXIsUt4IuQo43X546xnvNqe3oO5W75BSDlMAHJxkO4zpaf6s82jYD',
    imageAlt: 'Patanjali Food and Grocery wholesale products',
  },
  {
    slug: 'ayurvedic',
    label: 'Ayurvedic Products',
    homeTitle: 'Ayurvedic Products',
    description: 'Chyawanprash, classical churnas, vatis, and herbal extracts for medical stores.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAszI6JgDwzrlc2eP6W3K-fagw4k1ori8gEFmKQHQIhLkKY71zPCWcYofevLMWWNURyCTsYEru8T8gnNtJWlsdEIe7CsuGZbcW6XspU82c1YjDNJGm0o4i86vFGCgPy53g0KNcVX76e39erxq31KI58gStPBPhUGfE6kJ3RgApvB3aHnEWAxlrc5y5gTc8rE8BFjwSt8-nfg7zlQnF3jpQmK5gKDDtfHfyaFhJv9sCkBTvzMPn2At8',
    imageAlt: 'Patanjali Ayurvedic Products wholesale range',
  },
  {
    slug: 'personal-care',
    label: 'Cosmetics & Personal Care',
    homeTitle: 'Cosmetics & Personal Care',
    description: 'Dant Kanti toothpaste, aloe vera gel, herbal soaps, shampoos, and face washes.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD54NIQBBSb3fezNpwtNdTvWbgn6BR-Q6bMWzFcuqabUXIZUKYB5O2GinYwwt9Nt2BK69DyTDTHR3fpyfMCG95EJ6yHSeXiftxBkh3t_d5w9cDT5lUQbIBYq6MC3KhTqvAH55Cy-4qMDAyzaEYlXLjdb_zCHyFcs1cnXmvkgOgMw_yCBJayU7hyNgOIdcXpaLeOnqjSSJZhjMIAA458lbuZ7nwhNgpwk9ZrgrohrDPbrhAmNuWXfSeYBkoa',
    imageAlt: 'Patanjali Cosmetics and Personal Care products',
  },
  {
    slug: 'health',
    label: 'Health & Wellness',
    homeTitle: 'Health & Wellness',
    description: 'Amla juice, giloy juice, aloe vera juice, and daily immunity supplements.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB5Yx-brXEE745HXmUfKRcBqDiHK2F970h5icP9TNvIW7q5k24uTUT2YGciJp7chutbnZICcweSb8MPxE7UCYf8DRxr01h4poGrJmPm_CTHrKhcow9c420yd2HeFfmZs_oyeWgNZZCwJuN-9cttP4CaomX_UlP8ehBHMCY1CnLdcyWjw1zOw7H_dzCPNbrjPTDVlIoSyU4SbmvI2ulxhExb5y7dz3qGgykm0oNBFnZhjCQ3IottNuaq8erD7Os',
    imageAlt: 'Patanjali Health and Wellness products',
  },
  {
    slug: 'beverages',
    label: 'Beverages',
    homeTitle: 'Beverages',
    description: 'Divya Peya herbal tea, badam pak, sharbat, and natural fruit drinks.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBazL2vnR1_s9L3JlEEQA4paxXFx4KG62-immMdrP1ReDxaT8baVhr2oBwt-n2KGYiPJYeK1HPlrICtO7yZi15AxCcM506plUQ-L5zPnpJs4ZdDa5TEOMSN-Uzqtj2vc0aSkGr8xHFpRuWrlN-LszLN0ajJ3bkpAZ7vkoWhocVnQ9L7cHqo0tP7PaUD4_bmz9CH-J7NTN5ZlCbmTMLyEoDjBy69ZQ-LrzKzH9ZfMbJcYFJdzEqpoMfc',
    imageAlt: 'Patanjali Beverages wholesale range',
  },
  {
    slug: 'home-care',
    label: 'Home Care',
    homeTitle: 'Home Care & Daily Essentials',
    description: 'Herbal dishwash bars and gels, laundry detergents, and floor cleaners.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAa9FimDIJX0jQzUsrNDhdkcqTDJThntYAAHweXjK-ADAPd7xcuKfd_3e5IdDG9vkKPkFbQcuw_ypc1fDnD2dGW9jtWJLT2pZbfuPsWi0Zx0Dd7Ku8zye_E5i_rVUze7_SLkT8Vwd2sMI92wpInsmAa8V7aq-IPHcLqkqeVuc3eKBqTC6btqZwzfIu13I3dYEBifB6zeTG-Itl1g4m_QW1T-WmPcHzcydOrSH5elZ1sS7C32xKWuCDs',
    imageAlt: 'Patanjali Home Care and Daily Essentials',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'patanjali-cows-ghee',
    sku: 'PAT-GHEE-1L',
    name: "Patanjali Cow's Ghee",
    shortCategory: 'Food & Grocery',
    categoryLabel: 'Food & Grocery',
    categorySlug: 'food',
    packSize: '1 Litre Jar',
    caseDetail: '1 Litre Jar (Case of 12)',
    price: 545,
    moq: 12,
    step: 6,
    stockStatus: 'In Stock',
    stockDetail: 'In Stock — Ready for Dispatch',
    description:
      "Pure desi cow's ghee prepared using traditional methods, packed in a tamper-evident 1 Litre retail jar. A high-velocity grocery staple for supermarkets, kirana stores, and general retail outlets.",
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBRM-s8zdFS_Cr3jkrR6a0NlWv3K-DIhnLPVcLBfl0p26SeDSiz_dNbxLXIDvoeck6WCz4ntOCOBxx0B6cgbC1gZ_7-Ynw-IHbVR1CPC83lo8dhVSxmzb-vRdVOlG1eiBbygZZHv98O7LR6AAItKvg-pBw1s4yS4R3athBRz8-a7JTw3_8u56TR7BvqrVD8HQlYrgAqKcNtomp8XSNbJr_7oBrySY5jV88HbxEUT8xuIftQcuRON50',
    imageAlt: "Patanjali Cow's Ghee 1 Litre Jar",
    featuredOnHome: true,
  },
  {
    id: 'dant-kanti-natural-toothpaste',
    sku: 'PAT-DKNT-200G',
    name: 'Dant Kanti Natural Toothpaste',
    shortCategory: 'Personal Care',
    categoryLabel: 'Cosmetics & Personal Care',
    categorySlug: 'personal-care',
    packSize: '200 g Tube',
    caseDetail: '200 g Tube (Master Carton of 24)',
    price: 86,
    moq: 24,
    step: 12,
    stockStatus: 'In Stock',
    stockDetail: 'In Stock — Ready for Dispatch',
    description:
      'Ayurvedic herbal toothpaste formulated with neem, babool, clove, and pudina for daily oral care. Fast-moving personal care SKU ideal for grocery aisles, pharmacies, and general stores.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCUGJ3Ohl1btw8hDQyHStmv-BzZ-ZQMw-ofUh8ybyf1UYU0Wem6jE0RO7ty44i5Tbi7rQoj8JzFRiRDqABpRzISKYoFW204YLu0pvU3JswnpQONR_isSgb1awRMGxIBJlinMQIOCV93Gmb9hZ5UuiA1pX1W0DmleyTKk87d4IwMt7gYAftrDIHtFiXtfWzCvE4pBkA9GmNHSMbz-BqUsTlgBEVebVpmEEXYqU6GGhquz1yxcgHipQZ3IhI',
    imageAlt: 'Patanjali Dant Kanti Natural Toothpaste 200g',
    featuredOnHome: true,
  },
  {
    id: 'patanjali-special-chyawanprash',
    sku: 'PAT-CHYW-1KG',
    name: 'Patanjali Special Chyawanprash',
    shortCategory: 'Ayurvedic',
    categoryLabel: 'Ayurvedic Products',
    categorySlug: 'ayurvedic',
    packSize: '1 kg Jar',
    caseDetail: '1 kg Jar (Case of 12)',
    price: 285,
    moq: 12,
    step: 6,
    stockStatus: 'In Stock',
    stockDetail: 'In Stock — Ready for Dispatch',
    description:
      'Classical Ayurvedic immunity formulation enriched with fresh amla pulp, ashwagandha, giloy, and saffron. High seasonal and year-round demand across medical outlets and supermarkets.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBp8m8Jryz8WVo91KlwFw8NQ_xobpUxukDvWVEWAxBagX4kRV4ADUKmTHG6AJbxY67Sgblh7SFpLtNUW_vA-TyFGvSNyE-CfeMvS9Ri9eEL3tkBd-XtnwUrWDgfYpNDTU_wk1nTrA7OMzR-BJvPpbb_Ihu7k0-Q93R9LTR17NI6XkoKJ7RLpUvGI0anmxy9DuELmmoLEKNP3yc-M05P-0GQgmq9ifgxUnS9N3UQRK9xZmOr-ybYGqxHKNeHZQ',
    imageAlt: 'Patanjali Special Chyawanprash 1kg',
    featuredOnHome: true,
  },
  {
    id: 'patanjali-pure-amla-juice',
    sku: 'PAT-AMLA-1L',
    name: 'Patanjali Pure Amla Juice',
    shortCategory: 'Health & Wellness',
    categoryLabel: 'Health & Wellness',
    categorySlug: 'health',
    packSize: '1 Litre Bottle',
    caseDetail: '1 Litre Bottle (Case of 12)',
    price: 115,
    moq: 12,
    step: 6,
    stockStatus: 'In Stock',
    stockDetail: 'In Stock — Ready for Dispatch',
    description:
      'Cold-pressed Indian gooseberry wellness juice rich in natural Vitamin C and antioxidants. Supplied in sealed 1 Litre retail bottles suited for Ayurvedic pharmacies and health-focused grocers.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD2kMuvKPdHFQmBVG-bAsDHPagDv1TQMj0GycSIxARIBQ4Qk8Zsa4oCt9xKksR9jUaHesraloU9erIVZgBKWL9apMAa3vIm9GqAN3hMMpQrdSBhnQZsu0nxWKaiFclvw5obGpd5l4TooygsGrRKVQpprcniCcqo1erc3Om573CBHSecdNBB2QostQaP4F0Gvu59E4807qvS6EjNSwFg54p_RWXMyywWSoRaTiZzg1V3nuItqrSxl8SXKko',
    imageAlt: 'Patanjali Pure Amla Juice 1 Litre',
    featuredOnHome: true,
  },
  {
    id: 'patanjali-pure-honey',
    sku: 'PAT-HNY-1KG',
    name: 'Patanjali Pure Honey',
    shortCategory: 'Food & Grocery',
    categoryLabel: 'Food & Grocery',
    categorySlug: 'food',
    packSize: '1 kg Jar',
    caseDetail: '1 kg Jar (Case of 10)',
    price: 310,
    moq: 10,
    step: 5,
    stockStatus: 'In Stock',
    stockDetail: 'In Stock — Ready for Dispatch',
    description:
      'Multi-floral natural honey tested for purity and packed in durable 1 kg retail jars. Consistent daily household demand across supermarkets and neighborhood provision stores.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDYOjvTZXgumjKPziG9xY504eUFs0ng5Q-CypzW0yI6AajSpiqjegyiWkQkl5rgqsdFy49yA4TAwYq1DPqt9ImvNMrWgVYWdpP8az-ISDTFkK51LkCX3khirIiVqYa6dE5j-6c6e8UdD_ifWHYQdp6ZXue84v_IcdZFqZOf2YarYgX7DeUbkw7-iPPowEIZA4JaOx2cu6twel0nbEqcGcopQRzzJbv4bXMYtODl2OUV3_GxKEE',
    imageAlt: 'Patanjali Pure Honey 1 kg',
  },
  {
    id: 'saundarya-aloe-vera-gel',
    sku: 'PAT-ALOE-150M',
    name: 'Saundarya Aloe Vera Gel',
    shortCategory: 'Personal Care',
    categoryLabel: 'Cosmetics & Personal Care',
    categorySlug: 'personal-care',
    packSize: '150 ml Tube',
    caseDetail: '150 ml Tube (Carton of 24)',
    price: 78,
    moq: 24,
    step: 12,
    stockStatus: 'Low Stock',
    stockDetail: 'Low Stock — Priority Wholesale Allocation',
    description:
      'Soothing multipurpose herbal skin and hair gel crafted with pure aloe vera extract and vitamin E. Strong retail margin product for cosmetic counters and general stores.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCBx5x6YcxIXN1URbgSoaUDtX615j_x4liD2Z8e1r7obG1PzxQAYW1g9W49qJt3TWnummRo3PWBd8Zj7QuU1xdB9-4pzqzdEj3cVciw_dV34OLBaCcrbTU6ZeGt4Gq5FsbjD02eoDc8QvV5RUkev2p7ZoswfVfHaYAQtgno08rUGoXvyNP2AEYb5J8MzsPEn_VxtFc4T-GzYF7KwxhDtQ94otFai6ptFmRq2xNjMtO8M7D5wRtnT_Pn',
    imageAlt: 'Saundarya Aloe Vera Gel 150ml',
  },
  {
    id: 'herbal-lemon-dishwash-gel',
    sku: 'PAT-DISH-500M',
    name: 'Herbal Lemon Dishwash Gel',
    shortCategory: 'Home Care',
    categoryLabel: 'Home Care',
    categorySlug: 'home-care',
    packSize: '500 ml Bottle',
    caseDetail: '500 ml Bottle (Case of 20)',
    price: 92,
    moq: 20,
    step: 10,
    stockStatus: 'In Stock',
    stockDetail: 'In Stock — Ready for Dispatch',
    description:
      'Concentrated herbal dishwashing liquid infused with lemon and neem extracts for tough grease removal. Dependable repeat-purchase SKU for supermarkets and kirana outlets.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBrlz2Xq1B5iwChmYtgR4bweHwwcevcS0sPrWbKuxuIp3edK8FEpP_RQxg4Ukvs-0Xtq2mlwQSdZW9pZ9TWMFQBvFQnq-YJQ-C_KRP23FY-pZbG4-Lr015KY_b_ZGtliCnTuvIR3tdafy7VqRkfzhPnOpAWF_Zo49TO2XGzPPOW353uZnCl6gHzB1vx2N_rZ7h3Bbg24PsYI7Z2ndsfceVH14E0IgKt7QUr3514jAMEKUn7TOxvC03I',
    imageAlt: 'Patanjali Herbal Dishwash Gel 500ml',
  },
  {
    id: 'whole-wheat-chakki-atta',
    sku: 'PAT-ATTA-5KG',
    name: 'Whole Wheat Chakki Atta',
    shortCategory: 'Food & Grocery',
    categoryLabel: 'Food & Grocery',
    categorySlug: 'food',
    packSize: '5 kg Bag',
    caseDetail: '5 kg Bag (Wholesale Bundle of 10)',
    price: 215,
    moq: 10,
    step: 5,
    stockStatus: 'In Stock',
    stockDetail: 'In Stock — Ready for Dispatch',
    description:
      'Stone-ground 100% whole wheat flour retaining natural bran and dietary fibre. Essential high-volume grocery bag engineered for competitive wholesale margins.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA3ZR1HmdH0D8Pd3YUxeY0dO5bdQTpSlH90kFrfcMiBoYuggPNW_xehmPBpNhk0BzVz_qZiZgGIJk_bSzGaIqmMDaIPol4QzRlt61Pq1W-T2gTaYWTYoUEUnAn0UzwOvq_dXi7M4OspxIvXm0rm7nk5Seb_D11HKN2JfT0oAa7HlG6mEpQhCOW4bL28EmT2miIalhztJ2UEj5dsyuCzKy0wxR4nhEub4VpZ34qQkSmHyso6nA',
    imageAlt: 'Patanjali Whole Wheat Chakki Atta 5kg',
  },
];

export const INITIAL_CART: CartItem[] = [
  { productId: 'patanjali-cows-ghee', quantity: 12 },
  { productId: 'dant-kanti-natural-toothpaste', quantity: 24 },
  { productId: 'patanjali-special-chyawanprash', quantity: 12 },
  { productId: 'patanjali-pure-amla-juice', quantity: 12 },
];

export const DEFAULT_RETAILER: RetailerProfile = {
  shopName: 'Sharma General & Kirana Store',
  ownerName: 'Rajesh Sharma',
  mobile: '+91 98250 12345',
  whatsapp: '+91 98250 12345',
  email: 'sharma.kirana@example.in',
  gstin: '24AABCS9821K1Z8',
  storeCategory: 'Grocery / General Store',
  address: 'Shop 14, Sardar Patel Market, Navrangpura',
  city: 'Ahmedabad',
  pincode: '380009',
  verified: true,
};

export function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
