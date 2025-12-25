export type Language = 'English' | 'Arabic';

export const translations = {
  English: {
    home: 'Home',
    cart: 'Cart',
    addToCart: 'Add to Cart',
    added: 'Added',
    settings: 'Settings',
    language: 'Language Settings',
    english: 'English',
    arabic: 'Arabic',
    emptyCart: 'Your cart is empty',
    emptyCartSubtitle: 'Add some products to get started',
    continueShopping: 'Continue Shopping',
    subtotal: 'Subtotal',
    total: 'Total',
    checkout: 'Proceed to Checkout',
    items: 'items',
    item: 'item',
  },
  Arabic: {
    home: 'الرئيسية',
    cart: 'السلة',
    addToCart: 'أضف إلى السلة',
    added: 'تمت الإضافة',
    settings: 'الإعدادات',
    language: 'إعدادات اللغة',
    english: 'English',
    arabic: 'العربية',
    emptyCart: 'سلة التسوق فارغة',
    emptyCartSubtitle: 'أضف بعض المنتجات للبدء',
    continueShopping: 'متابعة التسوق',
    subtotal: 'المجموع الفرعي',
    total: 'المجموع',
    checkout: 'المتابعة إلى الدفع',
    items: 'عناصر',
    item: 'عنصر',
  },
};

export const getTranslations = (lang: Language) => translations[lang];

export const getProductName = (id: number, lang: Language): string => {
  if (lang === 'Arabic') {
    return `منتج ${id}`;
  }
  return `Product ${id}`;
};

