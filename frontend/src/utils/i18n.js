const translations = {
  en: {
    // Navigation
    home: 'Home',
    dashboard: 'Dashboard',
    profile: 'Profile',
    chat: 'Chat',
    analytics: 'Analytics',
    logout: 'Logout',
    
    // Auth
    login: 'Login',
    register: 'Register',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    fullName: 'Full Name',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    alreadyHaveAccount: 'Already have an account?',
    dontHaveAccount: "Don't have an account?",
    
    // Landing Page
    heroTitle: 'Share Your Wishes, Make Dreams Come True',
    heroSubtitle: 'Create personalized wishlists and let others contribute to making your dreams reality through secure payments',
    getStarted: 'Get Started',
    learnMore: 'Learn More',
    
    // Features
    featuresTitle: 'Everything You Need to Share Your Dreams',
    feature1Title: 'Secure Payments',
    feature1Desc: 'Accept contributions via credit card, bank transfer, or cryptocurrency',
    feature2Title: 'Social Sharing',
    feature2Desc: 'Share your wishlists on Instagram, TikTok, and other social platforms',
    feature3Title: 'Real-time Chat',
    feature3Desc: 'Communicate with contributors and friends directly in the app',
    feature4Title: 'Analytics Dashboard',
    feature4Desc: 'Track your wishlist performance and contributor insights',
    
    // Dashboard
    myWishlists: 'My Wishlists',
    createWishlist: 'Create New Wishlist',
    noWishlists: 'You haven\'t created any wishlists yet',
    
    // Wishlist
    wishlistTitle: 'Wishlist Title',
    wishlistDescription: 'Description',
    addItem: 'Add Item',
    itemName: 'Item Name',
    itemPrice: 'Price',
    itemDescription: 'Item Description',
    contribute: 'Contribute',
    share: 'Share',
    
    // Profile
    profileSettings: 'Profile Settings',
    updateProfile: 'Update Profile',
    changePassword: 'Change Password',
    
    // Common
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    loading: 'Loading...',
    success: 'Success!',
    error: 'Error occurred',
    
    // Payment
    paymentMethods: 'Payment Methods',
    addPaymentMethod: 'Add Payment Method',
    creditCard: 'Credit Card',
    bankAccount: 'Bank Account',
    cryptocurrency: 'Cryptocurrency',
  },
  
  ua: {
    // Navigation
    home: 'Головна',
    dashboard: 'Панель',
    profile: 'Профіль',
    chat: 'Чат',
    analytics: 'Аналітика',
    logout: 'Вийти',
    
    // Auth
    login: 'Увійти',
    register: 'Реєстрація',
    email: 'Електронна пошта',
    password: 'Пароль',
    confirmPassword: 'Підтвердити пароль',
    fullName: 'Повне ім\'я',
    signIn: 'Увійти',
    signUp: 'Зареєструватися',
    alreadyHaveAccount: 'Вже маєте акаунт?',
    dontHaveAccount: 'Немає акаунта?',
    
    // Landing Page
    heroTitle: 'Поділіться Своїми Бажаннями, Здійсніть Мрії',
    heroSubtitle: 'Створюйте персоналізовані списки бажань і дозвольте іншим допомогти здійснити ваші мрії через безпечні платежі',
    getStarted: 'Почати',
    learnMore: 'Дізнатися більше',
    
    // Features
    featuresTitle: 'Все Необхідне для Поділитися Своїми Мріями',
    feature1Title: 'Безпечні Платежі',
    feature1Desc: 'Приймайте внески через кредитну картку, банківський переказ або криптовалюту',
    feature2Title: 'Соціальний Обмін',
    feature2Desc: 'Поділіться своїми списками в Instagram, TikTok та інших соціальних платформах',
    feature3Title: 'Чат у Реальному Часі',
    feature3Desc: 'Спілкуйтесь з донатчиками та друзями прямо в додатку',
    feature4Title: 'Панель Аналітики',
    feature4Desc: 'Відстежуйте ефективність ваших списків та інсайти донатчиків',
    
    // Dashboard
    myWishlists: 'Мої Списки Бажань',
    createWishlist: 'Створити Новий Список',
    noWishlists: 'Ви ще не створили жодного списку бажань',
    
    // Wishlist
    wishlistTitle: 'Назва Списку',
    wishlistDescription: 'Опис',
    addItem: 'Додати Предмет',
    itemName: 'Назва Предмета',
    itemPrice: 'Ціна',
    itemDescription: 'Опис Предмета',
    contribute: 'Допомогти',
    share: 'Поділитися',
    
    // Profile
    profileSettings: 'Налаштування Профілю',
    updateProfile: 'Оновити Профіль',
    changePassword: 'Змінити Пароль',
    
    // Common
    save: 'Зберегти',
    cancel: 'Скасувати',
    delete: 'Видалити',
    edit: 'Редагувати',
    loading: 'Завантаження...',
    success: 'Успіх!',
    error: 'Сталася помилка',
    
    // Payment
    paymentMethods: 'Способи Оплати',
    addPaymentMethod: 'Додати Спосіб Оплати',
    creditCard: 'Кредитна Картка',
    bankAccount: 'Банківський Рахунок',
    cryptocurrency: 'Криптовалюта',
  }
};

export const useTranslation = (language = 'en') => {
  const t = (key) => {
    return translations[language][key] || key;
  };
  
  return { t };
};

export const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ua', name: 'Українська', flag: '🇺🇦' }
];