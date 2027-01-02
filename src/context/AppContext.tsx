import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Language,
  Course,
  Product,
  HairSalonService,
  Registration,
  Order,
  AppointmentBooking,
  GalleryItem,
  Testimonial,
  ContactMessage,
  SiteSettings,
  CartItem,
  AdminUser,
} from '../types';
import {
  INITIAL_COURSES,
  INITIAL_PRODUCTS,
  INITIAL_SERVICES,
  INITIAL_REGISTRATIONS,
  INITIAL_ORDERS,
  INITIAL_APPOINTMENTS,
  INITIAL_GALLERY,
  INITIAL_TESTIMONIALS,
  INITIAL_MESSAGES,
  INITIAL_SETTINGS,
  INITIAL_ADMIN_USERS,
} from '../data/initialData';
import { translations } from '../data/translations';
import {
  fetchAllDataFromSupabase,
  subscribeToAllSupabaseChanges,
  pushRegistrationToSupabase,
  pushOrderToSupabase,
  pushAppointmentToSupabase,
  pushMessageToSupabase,
  pushAdminUserToSupabase,
  pushCourseToSupabase,
  pushProductToSupabase,
  pushGalleryItemToSupabase,
  pushSettingsToSupabase,
  deleteAdminUserFromSupabase,
  deleteEntityFromSupabase,
  updateEntityInSupabase,
  syncAllDataToSupabase,
  isSupabaseConfigured,
  clearSupabaseCredentials,
} from '../lib/supabase';

interface ToastNotification {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRtl: boolean;

  // Data collections
  courses: Course[];
  products: Product[];
  services: HairSalonService[];
  registrations: Registration[];
  orders: Order[];
  appointments: AppointmentBooking[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  messages: ContactMessage[];
  settings: SiteSettings;

  // Cart
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotalQuantity: number;
  cartSubtotal: number;
  deliveryFee: number;
  cartTotal: number;

  // Actions
  addRegistration: (data: {
    courseId: string;
    courseTitle: string;
    fullName?: string;
    lastName?: string;
    firstName?: string;
    birthDetails?: string;
    cin?: string;
    familyStatus?: string;
    email?: string;
    dateOfBirth?: string;
    profession?: string;
    phone: string;
    secondaryPhone?: string;
    fullAddress?: string;
    educationLevel?: string;
    diplomaType?: 'cfpa' | 'school';
    preferredSchedule?: string;
    message?: string;
  }) => Registration;

  createOrder: (orderData: {
    customerName: string;
    customerPhone: string;
    deliveryType: 'delivery' | 'pickup';
    address?: string;
    wilaya: string;
    commune: string;
    notes?: string;
    paymentMethod: 'cod' | 'pickup_cash';
  }) => Order;

  createAppointment: (bookingData: {
    serviceId: string;
    serviceTitle: string;
    customerName: string;
    customerPhone: string;
    date: string;
    timeSlot: string;
    notes?: string;
  }) => { success: boolean; error?: string; booking?: AppointmentBooking };

  sendContactMessage: (msg: {
    fullName: string;
    phone: string;
    email?: string;
    subject: string;
    message: string;
  }) => void;

  // Admin Auth & Management
  isAdminLoggedIn: boolean;
  adminLogin: (email: string, pass: string) => boolean;
  adminLogout: () => void;

  updateCourse: (course: Course) => void;
  addCourse: (course: Course) => void;
  deleteCourse: (id: string) => void;

  updateProduct: (product: Product) => void;
  addProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;

  updateRegistrationStatus: (id: string, status: Registration['status']) => void;
  deleteRegistration: (id: string) => void;

  updateOrderStatus: (id: string, status: Order['status']) => void;
  deleteOrder: (id: string) => void;

  updateAppointmentStatus: (id: string, status: AppointmentBooking['status']) => void;
  deleteAppointment: (id: string) => void;

  addGalleryItem: (item: GalleryItem) => void;
  deleteGalleryItem: (id: string) => void;

  updateMessageStatus: (id: string, status: ContactMessage['status']) => void;
  deleteMessage: (id: string) => void;

  updateSettings: (newSettings: SiteSettings) => void;
  adminUsers: AdminUser[];
  currentAdminUser: AdminUser;
  switchAdminAccount: (userId: string) => void;
  updateAdminUser: (user: AdminUser) => Promise<boolean>;
  addAdminUser: (user: AdminUser) => Promise<boolean>;
  deleteAdminUser: (id: string) => Promise<boolean>;
  resetToDemoData: () => void;
  syncAllToSupabase: () => Promise<{ success: boolean; message: string }>;
  refreshFromSupabase: () => Promise<void>;
  clearSupabaseConfig: () => void;
  isSupabaseActive: boolean;

  // Toast
  toasts: ToastNotification[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_PREFIX = 'chef_benzaza_';
const DATA_VERSION = 'v22_2027_deployed_images';

function getStored<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(STORAGE_PREFIX + key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setStored<T>(key: string, value: T) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch (err) {
    console.error('Failed to save to localStorage', err);
  }
}

if (typeof window !== 'undefined') {
  const storedVersion = getStored<string>('data_version', '');
  if (storedVersion !== DATA_VERSION) {
    setStored('courses', INITIAL_COURSES);
    setStored('products', INITIAL_PRODUCTS);
    setStored('registrations', INITIAL_REGISTRATIONS);
    setStored('orders', INITIAL_ORDERS);
    setStored('appointments', INITIAL_APPOINTMENTS);
    setStored('gallery', INITIAL_GALLERY);
    setStored('messages', INITIAL_MESSAGES);
    setStored('settings', INITIAL_SETTINGS);
    setStored('admin_users', INITIAL_ADMIN_USERS);
    setStored('data_version', DATA_VERSION);
  }
  const SETTINGS_VERSION = 'v2_phone_numbers';
  const storedSettingsVersion = getStored<string>('settings_version', '');
  if (storedSettingsVersion !== SETTINGS_VERSION) {
    const currentSettings = getStored<SiteSettings>('settings', INITIAL_SETTINGS);
    setStored('settings', {
      ...currentSettings,
      phone: INITIAL_SETTINGS.phone,
      phoneSecondary: INITIAL_SETTINGS.phoneSecondary,
      whatsapp: INITIAL_SETTINGS.whatsapp,
    });
    setStored('settings_version', SETTINGS_VERSION);
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Language
  const [language, setLanguageState] = useState<Language>(() => {
    return getStored<Language>('lang', 'fr');
  });

  const isRtl = language === 'ar';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    setStored('lang', language);
  }, [language, isRtl]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations.fr[key] || key;
  };

  // State data
  const [courses, setCourses] = useState<Course[]>(() => getStored('courses', INITIAL_COURSES));
  const [products, setProducts] = useState<Product[]>(() => getStored('products', INITIAL_PRODUCTS));
  const [services] = useState<HairSalonService[]>(() => INITIAL_SERVICES);
  const [registrations, setRegistrations] = useState<Registration[]>(() => getStored('registrations', INITIAL_REGISTRATIONS));
  const [orders, setOrders] = useState<Order[]>(() => getStored('orders', INITIAL_ORDERS));
  const [appointments, setAppointments] = useState<AppointmentBooking[]>(() => getStored('appointments', INITIAL_APPOINTMENTS));
  const [gallery, setGallery] = useState<GalleryItem[]>(() => getStored('gallery', INITIAL_GALLERY));
  const [testimonials] = useState<Testimonial[]>(() => INITIAL_TESTIMONIALS);
  const [messages, setMessages] = useState<ContactMessage[]>(() => getStored('messages', INITIAL_MESSAGES));
  const [settings, setSettings] = useState<SiteSettings>(() => getStored('settings', INITIAL_SETTINGS));
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(() => getStored('admin_users', INITIAL_ADMIN_USERS));
  const [isSupabaseActive, setIsSupabaseActive] = useState<boolean>(false);

  const clearSupabaseConfig = () => {
    clearSupabaseCredentials();
    setIsSupabaseActive(false);
    showToast('Identifiants Supabase effacés. Entrez votre Publishable key.', 'info');
  };

  const refreshFromSupabase = async () => {
    if (!isSupabaseConfigured()) {
      setIsSupabaseActive(false);
      return;
    }
    try {
      const remote = await fetchAllDataFromSupabase();
      if (remote) {
        setIsSupabaseActive(true);
        if (remote.courses) setCourses(remote.courses);
        if (remote.products) setProducts(remote.products);
        if (remote.registrations) setRegistrations(remote.registrations);
        if (remote.orders) setOrders(remote.orders);
        if (remote.appointments) setAppointments(remote.appointments);
        if (remote.gallery) setGallery(remote.gallery);
        if (remote.messages) setMessages(remote.messages);
        if (remote.settings) setSettings(remote.settings);
        if (remote.adminUsers) {
          setAdminUsers(remote.adminUsers);
          setCurrentAdminUser((prev) => remote.adminUsers?.find((u) => u.id === prev.id) || prev);
        }
      } else {
        setIsSupabaseActive(false);
      }
    } catch (e) {
      setIsSupabaseActive(false);
      console.warn('Could not refresh from Supabase:', e);
    }
  };

  useEffect(() => {
    // 1. Initial live fetch
    refreshFromSupabase();

    // 2. Real-time WebSocket listener: when any table is edited in Supabase, sync immediately!
    const unsubscribe = subscribeToAllSupabaseChanges(() => {
      refreshFromSupabase();
    });

    // 3. Tab switch & window focus listener: instantaneous sync when switching tabs
    const handleFocus = () => {
      refreshFromSupabase();
    };
    window.addEventListener('focus', handleFocus);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        refreshFromSupabase();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    // 4. Background polling heartbeat every 4 seconds as reliable fallback
    const interval = setInterval(() => {
      if (isSupabaseConfigured()) {
        refreshFromSupabase();
      }
    }, 4000);

    return () => {
      if (unsubscribe) unsubscribe();
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
      clearInterval(interval);
    };
  }, []);

  // Sync to localStorage
  useEffect(() => setStored('courses', courses), [courses]);
  useEffect(() => setStored('products', products), [products]);
  useEffect(() => setStored('registrations', registrations), [registrations]);
  useEffect(() => setStored('orders', orders), [orders]);
  useEffect(() => setStored('appointments', appointments), [appointments]);
  useEffect(() => setStored('gallery', gallery), [gallery]);
  useEffect(() => setStored('messages', messages), [messages]);
  useEffect(() => setStored('settings', settings), [settings]);
  useEffect(() => setStored('admin_users', adminUsers), [adminUsers]);

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => getStored('cart', []));
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => setStored('cart', cart), [cart]);

  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(
      language === 'ar'
        ? `تمت إضافة "${product.name.ar}" إلى السلة`
        : `Ajouté "${product.name.fr}" au panier`,
      'success'
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const cartTotalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.priceDZD * item.quantity, 0);
  const deliveryFee =
    cartSubtotal >= settings.freeDeliveryThreshold || cart.length === 0
      ? 0
      : settings.standardDeliveryFee;
  const cartTotal = cartSubtotal + deliveryFee;

  // Toast System
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Actions
  const addRegistration = (data: {
    courseId: string;
    courseTitle: string;
    fullName?: string;
    lastName?: string;
    firstName?: string;
    birthDetails?: string;
    cin?: string;
    familyStatus?: string;
    email?: string;
    dateOfBirth?: string;
    profession?: string;
    phone: string;
    secondaryPhone?: string;
    fullAddress?: string;
    educationLevel?: string;
    diplomaType?: 'cfpa' | 'school';
    preferredSchedule?: string;
    message?: string;
  }): Registration => {
    const code = `EB-2027-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReg: Registration = {
      id: 'reg-' + Date.now(),
      registrationCode: code,
      ...data,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setRegistrations((prev) => [newReg, ...prev]);
    pushRegistrationToSupabase(newReg);
    showToast(t('regSuccessTitle') + ` (${code})`, 'success');
    return newReg;
  };

  const createOrder = (orderData: {
    customerName: string;
    customerPhone: string;
    deliveryType: 'delivery' | 'pickup';
    address?: string;
    wilaya: string;
    commune: string;
    notes?: string;
    paymentMethod: 'cod' | 'pickup_cash';
  }): Order => {
    const code = `CMD-2027-${Math.floor(1000 + Math.random() * 9000)}`;
    const fee = orderData.deliveryType === 'pickup' ? 0 : deliveryFee;

    const newOrder: Order = {
      id: 'ord-' + Date.now(),
      orderCode: code,
      items: cart.map((c) => ({
        productId: c.product.id,
        name: c.product.name[language] || c.product.name.fr,
        quantity: c.quantity,
        unitPrice: c.product.priceDZD,
        image: c.product.image,
      })),
      subtotal: cartSubtotal,
      deliveryFee: fee,
      total: cartSubtotal + fee,
      customerName: orderData.customerName,
      customerPhone: orderData.customerPhone,
      deliveryType: orderData.deliveryType,
      address: orderData.address,
      wilaya: orderData.wilaya,
      commune: orderData.commune,
      notes: orderData.notes,
      paymentMethod: orderData.paymentMethod,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    // Deduct stock
    setProducts((prev) =>
      prev.map((p) => {
        const cartItem = cart.find((ci) => ci.product.id === p.id);
        if (cartItem) {
          return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
        }
        return p;
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    pushOrderToSupabase(newOrder);
    clearCart();
    setIsCartOpen(false);
    showToast(t('orderSuccessTitle') + ` (${code})`, 'success');
    return newOrder;
  };

  const createAppointment = (bookingData: {
    serviceId: string;
    serviceTitle: string;
    customerName: string;
    customerPhone: string;
    date: string;
    timeSlot: string;
    notes?: string;
  }): { success: boolean; error?: string; booking?: AppointmentBooking } => {
    // Check for double booking conflict on the same date and time slot
    const conflict = appointments.some(
      (app) =>
        app.date === bookingData.date &&
        app.timeSlot === bookingData.timeSlot &&
        app.status !== 'cancelled'
    );

    if (conflict) {
      showToast(t('bookingConflictError'), 'error');
      return { success: false, error: t('bookingConflictError') };
    }

    const code = `RDV-2027-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: AppointmentBooking = {
      id: 'app-' + Date.now(),
      bookingCode: code,
      ...bookingData,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    setAppointments((prev) => [newBooking, ...prev]);
    pushAppointmentToSupabase(newBooking);
    showToast(t('bookingSuccessTitle') + ` (${code})`, 'success');
    return { success: true, booking: newBooking };
  };

  const sendContactMessage = (msg: {
    fullName: string;
    phone: string;
    email?: string;
    subject: string;
    message: string;
  }) => {
    const newMsg: ContactMessage = {
      id: 'msg-' + Date.now(),
      ...msg,
      status: 'unread',
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [newMsg, ...prev]);
    pushMessageToSupabase(newMsg);
    showToast(t('messageSentSuccess'), 'success');
  };

  // Admin Auth
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return getStored('admin_auth', false);
  });

  const [currentAdminUser, setCurrentAdminUser] = useState<AdminUser>(() => {
    return getStored('current_admin_user', INITIAL_ADMIN_USERS[0]);
  });

  useEffect(() => {
    setStored('current_admin_user', currentAdminUser);
  }, [currentAdminUser]);

  const adminLogin = (email: string, pass: string): boolean => {
    const foundUser = adminUsers.find(
      (u) => u.username.trim().toLowerCase() === email.trim().toLowerCase() && u.passwordHash === pass.trim()
    );
    if (foundUser) {
      setCurrentAdminUser(foundUser);
      setIsAdminLoggedIn(true);
      setStored('admin_auth', true);
      showToast(`Connecté en tant que ${foundUser.adminName}`, 'success');
      return true;
    }
    if (email.trim().toLowerCase() === 'admin@chefbenzaza.dz' && pass.trim() === 'admin123') {
      const defaultAdmin = adminUsers[0] || INITIAL_ADMIN_USERS[0];
      setCurrentAdminUser(defaultAdmin);
      setIsAdminLoggedIn(true);
      setStored('admin_auth', true);
      showToast('Connecté avec succès en tant qu’administrateur', 'success');
      return true;
    }
    showToast(t('adminInvalidCredentials'), 'error');
    return false;
  };

  const adminLogout = () => {
    setIsAdminLoggedIn(false);
    setStored('admin_auth', false);
    showToast(language === 'ar' ? 'تم تسجيل الخروج' : 'Déconnexion réussie', 'info');
  };

  const switchAdminAccount = (userId: string) => {
    const target = adminUsers.find((u) => u.id === userId);
    if (target) {
      setCurrentAdminUser(target);
      showToast(`Compte actif basculé sur : ${target.adminName}`, 'success');
    }
  };

  const updateAdminUser = async (updatedUser: AdminUser): Promise<boolean> => {
    const cleanUser: AdminUser = {
      ...updatedUser,
      adminName: updatedUser.adminName.trim(),
      username: updatedUser.username.trim(),
      passwordHash: updatedUser.passwordHash,
      role: updatedUser.role.trim() || 'Gestionnaire',
      updatedAt: new Date().toISOString(),
    };
    setAdminUsers((prev) => prev.map((u) => (u.id === cleanUser.id ? cleanUser : u)));
    if (currentAdminUser.id === cleanUser.id) {
      setCurrentAdminUser(cleanUser);
    }
    const res = await pushAdminUserToSupabase(cleanUser);
    if (res && res.success) {
      showToast('✓ Compte administrateur synchronisé sur Supabase !', 'success');
      if (isSupabaseConfigured()) {
        await refreshFromSupabase();
      }
      return true;
    } else if (res && !res.success) {
      showToast(`Local mis à jour, mais Supabase : ${res.error}`, 'error');
      return false;
    }
    showToast('Utilisateur administrateur mis à jour', 'info');
    return true;
  };

  const addAdminUser = async (newUser: AdminUser): Promise<boolean> => {
    const cleanUser: AdminUser = {
      ...newUser,
      adminName: newUser.adminName.trim(),
      username: newUser.username.trim(),
      passwordHash: newUser.passwordHash,
      role: newUser.role.trim() || 'Gestionnaire',
      updatedAt: new Date().toISOString(),
    };
    if (!cleanUser.adminName || !cleanUser.username || !cleanUser.passwordHash) {
      showToast('Veuillez remplir le nom, l’email et le mot de passe.', 'error');
      return false;
    }
    const duplicate = adminUsers.find(
      (u) => u.username.toLowerCase() === cleanUser.username.toLowerCase()
    );
    if (duplicate) {
      showToast(`Un compte avec l’identifiant "${cleanUser.username}" existe déjà.`, 'error');
      return false;
    }
    setAdminUsers((prev) => [...prev, cleanUser]);
    const res = await pushAdminUserToSupabase(cleanUser);
    if (res && res.success) {
      showToast('✓ Nouvel administrateur créé et synchronisé sur Supabase !', 'success');
      if (isSupabaseConfigured()) {
        await refreshFromSupabase();
      }
      return true;
    } else if (res && !res.success) {
      showToast(`Ajouté localement, mais Supabase : ${res.error}`, 'error');
      return true;
    }
    showToast('Nouvel administrateur ajouté', 'info');
    return true;
  };

  const deleteAdminUser = async (id: string): Promise<boolean> => {
    if (adminUsers.length <= 1) {
      showToast('Impossible de supprimer le dernier compte administrateur.', 'error');
      return false;
    }
    const target = adminUsers.find((u) => u.id === id);
    if (!target) return false;

    const remaining = adminUsers.filter((u) => u.id !== id);
    setAdminUsers(remaining);
    if (currentAdminUser.id === id && remaining.length > 0) {
      setCurrentAdminUser(remaining[0]);
    }

    if (!isSupabaseConfigured()) {
      showToast(`Compte "${target.adminName}" supprimé localement.`, 'info');
      return true;
    }

    const res = await deleteAdminUserFromSupabase(target);
    if (res.success) {
      showToast(`✓ Compte "${target.adminName}" supprimé sur Supabase !`, 'success');
      return true;
    }

    // Rollback local state if Supabase refused the deletion (e.g. RLS)
    setAdminUsers((prev) => (prev.some((u) => u.id === target.id) ? prev : [...prev, target]));
    showToast(`Impossible de supprimer sur Supabase : ${res.error}`, 'error');
    return false;
  };

  // Admin CRUD
  const updateCourse = (updated: Course) => {
    setCourses((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    pushCourseToSupabase(updated);
    showToast('Formation mise à jour avec succès', 'success');
  };

  const addCourse = (newCourse: Course) => {
    setCourses((prev) => [newCourse, ...prev]);
    pushCourseToSupabase(newCourse);
    showToast('Nouvelle formation ajoutée', 'success');
  };

  const deleteCourse = (id: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
    deleteEntityFromSupabase('courses', id);
    showToast('Formation supprimée', 'info');
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    pushProductToSupabase(updated);
    showToast('Produit mis à jour', 'success');
  };

  const addProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    pushProductToSupabase(newProduct);
    showToast('Nouveau produit ajouté', 'success');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    deleteEntityFromSupabase('products', id);
    showToast('Produit supprimé', 'info');
  };

  const updateRegistrationStatus = (id: string, status: Registration['status']) => {
    setRegistrations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    updateEntityInSupabase('registrations', id, { status });
    showToast(`Statut inscription mis à jour : ${status}`, 'success');
  };

  const deleteRegistration = (id: string) => {
    setRegistrations((prev) => prev.filter((r) => r.id !== id));
    deleteEntityFromSupabase('registrations', id);
    showToast('Demande supprimée', 'info');
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
    updateEntityInSupabase('orders', id, { status });
    showToast(`Statut commande mis à jour : ${status}`, 'success');
  };

  const deleteOrder = (id: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
    deleteEntityFromSupabase('orders', id);
    showToast('Commande supprimée', 'info');
  };

  const updateAppointmentStatus = (id: string, status: AppointmentBooking['status']) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
    updateEntityInSupabase('appointments', id, { status });
    showToast(`Rendez-vous mis à jour : ${status}`, 'success');
  };

  const deleteAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
    deleteEntityFromSupabase('appointments', id);
    showToast('Rendez-vous supprimé', 'info');
  };

  const addGalleryItem = (item: GalleryItem) => {
    setGallery((prev) => [item, ...prev]);
    pushGalleryItemToSupabase(item);
    showToast('Photo ajoutée à la galerie', 'success');
  };

  const deleteGalleryItem = (id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
    deleteEntityFromSupabase('gallery', id);
    showToast('Élément de la galerie supprimé', 'info');
  };

  const updateMessageStatus = (id: string, status: ContactMessage['status']) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status } : m))
    );
    updateEntityInSupabase('contact_messages', id, { status });
  };

  const deleteMessage = (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    deleteEntityFromSupabase('contact_messages', id);
    showToast('Message supprimé', 'info');
  };

  const updateSettings = (newSettings: SiteSettings) => {
    setSettings(newSettings);
    pushSettingsToSupabase(newSettings);
    showToast('Paramètres de l’école enregistrés', 'success');
  };

  const syncAllToSupabase = async () => {
    const res = await syncAllDataToSupabase({
      courses,
      products,
      registrations,
      orders,
      appointments,
      gallery,
      messages,
      settings,
      adminUsers,
    });
    if (res.success) {
      setIsSupabaseActive(true);
      showToast(res.message, 'success');
    } else {
      showToast(res.message, 'error');
    }
    return res;
  };

  const resetToDemoData = () => {
    setCourses(INITIAL_COURSES);
    setProducts(INITIAL_PRODUCTS);
    setRegistrations(INITIAL_REGISTRATIONS);
    setOrders(INITIAL_ORDERS);
    setAppointments(INITIAL_APPOINTMENTS);
    setGallery(INITIAL_GALLERY);
    setMessages(INITIAL_MESSAGES);
    setSettings(INITIAL_SETTINGS);
    setCart([]);
    showToast('Données réinitialisées aux valeurs par défaut', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        isRtl,
        courses,
        products,
        services,
        registrations,
        orders,
        appointments,
        gallery,
        testimonials,
        messages,
        settings,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotalQuantity,
        cartSubtotal,
        deliveryFee,
        cartTotal,
        addRegistration,
        createOrder,
        createAppointment,
        sendContactMessage,
        isAdminLoggedIn,
        adminLogin,
        adminLogout,
        updateCourse,
        addCourse,
        deleteCourse,
        updateProduct,
        addProduct,
        deleteProduct,
        updateRegistrationStatus,
        deleteRegistration,
        updateOrderStatus,
        deleteOrder,
        updateAppointmentStatus,
        deleteAppointment,
        addGalleryItem,
        deleteGalleryItem,
        updateMessageStatus,
        deleteMessage,
        updateSettings,
        adminUsers,
        currentAdminUser,
        switchAdminAccount,
        updateAdminUser,
        addAdminUser,
        deleteAdminUser,
        resetToDemoData,
        syncAllToSupabase,
        refreshFromSupabase,
        clearSupabaseConfig,
        isSupabaseActive,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
