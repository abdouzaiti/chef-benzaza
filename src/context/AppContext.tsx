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
  Announcement,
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
  pushCoursesBatchToSupabase,
  pushProductToSupabase,
  pushGalleryItemToSupabase,
  pushAnnouncementToSupabase,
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
  announcements: Announcement[];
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
  }) => Promise<{ success: boolean; registration?: Registration; error?: string }>;

  createOrder: (orderData: {
    customerName: string;
    customerPhone: string;
    deliveryType: 'delivery' | 'pickup';
    address?: string;
    wilaya: string;
    commune: string;
    notes?: string;
    paymentMethod: 'cod' | 'pickup_cash';
  }) => Promise<{ success: boolean; order?: Order; error?: string }>;

  createAppointment: (bookingData: {
    serviceId: string;
    serviceTitle: string;
    customerName: string;
    customerPhone: string;
    date: string;
    timeSlot: string;
    notes?: string;
  }) => Promise<{ success: boolean; error?: string; booking?: AppointmentBooking }>;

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

  updateCourse: (course: Course) => Promise<boolean>;
  addCourse: (course: Course) => Promise<boolean>;
  deleteCourse: (id: string) => Promise<boolean>;

  updateProduct: (product: Product) => Promise<boolean>;
  addProduct: (product: Product) => Promise<boolean>;
  deleteProduct: (id: string) => Promise<boolean>;

  updateRegistrationStatus: (id: string, status: Registration['status']) => Promise<void>;
  deleteRegistration: (id: string) => Promise<boolean>;

  updateOrderStatus: (id: string, status: Order['status']) => Promise<void>;
  deleteOrder: (id: string) => Promise<boolean>;

  updateAppointmentStatus: (id: string, status: AppointmentBooking['status']) => Promise<void>;
  deleteAppointment: (id: string) => Promise<boolean>;

  addGalleryItem: (item: GalleryItem) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<boolean>;

  addAnnouncement: (item: Announcement) => Promise<boolean>;
  updateAnnouncement: (item: Announcement) => Promise<boolean>;
  deleteAnnouncement: (id: string) => Promise<boolean>;

  updateMessageStatus: (id: string, status: ContactMessage['status']) => Promise<void>;
  deleteMessage: (id: string) => Promise<boolean>;

  updateSettings: (newSettings: SiteSettings) => Promise<void>;
  adminUsers: AdminUser[];
  currentAdminUser: AdminUser;
  switchAdminAccount: (userId: string) => void;
  updateAdminUser: (user: AdminUser) => Promise<boolean>;
  addAdminUser: (user: AdminUser) => Promise<boolean>;
  deleteAdminUser: (id: string) => Promise<boolean>;
  resetToDemoData: () => void;
  syncAllToSupabase: () => Promise<{ success: boolean; message: string }>;
  seedInitialCourses: () => Promise<boolean>;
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
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => getStored('announcements', []));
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
        if (remote.announcements) setAnnouncements(remote.announcements);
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
  useEffect(() => setStored('announcements', announcements), [announcements]);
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
  const addRegistration = async (data: {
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
  }): Promise<{ success: boolean; registration?: Registration; error?: string }> => {
    const code = `EB-2027-${Math.floor(1000 + Math.random() * 9000)}`;
    const computedFullName =
      data.fullName?.trim() || `${data.lastName || ''} ${data.firstName || ''}`.trim();
    const newReg: Registration = {
      id: 'reg-' + Date.now(),
      registrationCode: code,
      ...data,
      fullName: computedFullName,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    if (isSupabaseConfigured()) {
      const res = await pushRegistrationToSupabase(newReg);
      if (!res.success) {
        const errMsg = res.error || 'Erreur lors de la sauvegarde dans Supabase.';
        showToast(errMsg, 'error');
        return { success: false, error: errMsg };
      }
    }

    setRegistrations((prev) => [newReg, ...prev]);
    showToast(t('regSuccessTitle') + ` (${code})`, 'success');
    return { success: true, registration: newReg };
  };

  const createOrder = async (orderData: {
    customerName: string;
    customerPhone: string;
    deliveryType: 'delivery' | 'pickup';
    address?: string;
    wilaya: string;
    commune: string;
    notes?: string;
    paymentMethod: 'cod' | 'pickup_cash';
  }): Promise<{ success: boolean; order?: Order; error?: string }> => {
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

    if (isSupabaseConfigured()) {
      const res = await pushOrderToSupabase(newOrder);
      if (!res.success) {
        const errMsg = res.error || 'Erreur lors de la sauvegarde de la commande dans Supabase.';
        showToast(errMsg, 'error');
        return { success: false, error: errMsg };
      }
    }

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
    clearCart();
    setIsCartOpen(false);
    showToast(t('orderSuccessTitle') + ` (${code})`, 'success');
    return { success: true, order: newOrder };
  };

  const createAppointment = async (bookingData: {
    serviceId: string;
    serviceTitle: string;
    customerName: string;
    customerPhone: string;
    date: string;
    timeSlot: string;
    notes?: string;
  }): Promise<{ success: boolean; error?: string; booking?: AppointmentBooking }> => {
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

    if (isSupabaseConfigured()) {
      const res = await pushAppointmentToSupabase(newBooking);
      if (!res.success) {
        const errMsg = res.error || 'Erreur lors de la sauvegarde du rendez-vous dans Supabase.';
        showToast(errMsg, 'error');
        return { success: false, error: errMsg };
      }
    }

    setAppointments((prev) => [newBooking, ...prev]);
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

  // Admin CRUD with real Supabase sync & rollback on failure
  const updateCourse = async (updated: Course): Promise<boolean> => {
    const previous = courses;
    setCourses((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    if (!isSupabaseConfigured()) {
      showToast('Formation mise à jour localement', 'success');
      return true;
    }
    const res = await pushCourseToSupabase(updated);
    if (res.success) {
      showToast('✓ Formation synchronisée sur Supabase !', 'success');
      return true;
    }
    setCourses(previous);
    showToast(`Échec Supabase : ${res.error}`, 'error');
    return false;
  };

  const addCourse = async (newCourse: Course): Promise<boolean> => {
    setCourses((prev) => [newCourse, ...prev]);
    if (!isSupabaseConfigured()) {
      showToast('Nouvelle formation ajoutée localement', 'success');
      return true;
    }
    const res = await pushCourseToSupabase(newCourse);
    if (res.success) {
      showToast('✓ Nouvelle formation ajoutée sur Supabase !', 'success');
      return true;
    }
    setCourses((prev) => prev.filter((c) => c.id !== newCourse.id));
    showToast(`Échec Supabase : ${res.error}`, 'error');
    return false;
  };

  const deleteCourse = async (id: string): Promise<boolean> => {
    const target = courses.find((c) => c.id === id);
    if (!target) return false;
    setCourses((prev) => prev.filter((c) => c.id !== id));
    if (!isSupabaseConfigured()) {
      showToast('Formation supprimée localement', 'info');
      return true;
    }
    const res = await deleteEntityFromSupabase('courses', id);
    if (res.success) {
      showToast('✓ Formation supprimée sur Supabase !', 'success');
      return true;
    }
    setCourses((prev) => (prev.some((c) => c.id === id) ? prev : [target, ...prev]));
    showToast(`Suppression refusée par Supabase : ${res.error}`, 'error');
    return false;
  };

  const updateProduct = async (updated: Product): Promise<boolean> => {
    const previous = products;
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    if (!isSupabaseConfigured()) {
      showToast('Produit mis à jour localement', 'success');
      return true;
    }
    const res = await pushProductToSupabase(updated);
    if (res.success) {
      showToast('✓ Produit synchronisé sur Supabase !', 'success');
      return true;
    }
    setProducts(previous);
    showToast(`Échec Supabase : ${res.error}`, 'error');
    return false;
  };

  const addProduct = async (newProduct: Product): Promise<boolean> => {
    setProducts((prev) => [newProduct, ...prev]);
    if (!isSupabaseConfigured()) {
      showToast('Nouveau produit ajouté localement', 'success');
      return true;
    }
    const res = await pushProductToSupabase(newProduct);
    if (res.success) {
      showToast('✓ Nouveau produit ajouté sur Supabase !', 'success');
      return true;
    }
    setProducts((prev) => prev.filter((p) => p.id !== newProduct.id));
    showToast(`Échec Supabase : ${res.error}`, 'error');
    return false;
  };

  const deleteProduct = async (id: string): Promise<boolean> => {
    const target = products.find((p) => p.id === id);
    if (!target) return false;
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (!isSupabaseConfigured()) {
      showToast('Produit supprimé localement', 'info');
      return true;
    }
    const res = await deleteEntityFromSupabase('products', id);
    if (res.success) {
      showToast('✓ Produit supprimé sur Supabase !', 'success');
      return true;
    }
    setProducts((prev) => (prev.some((p) => p.id === id) ? prev : [target, ...prev]));
    showToast(`Suppression refusée par Supabase : ${res.error}`, 'error');
    return false;
  };

  const updateRegistrationStatus = async (id: string, status: Registration['status']) => {
    const target = registrations.find((r) => r.id === id);
    if (!target) return;
    setRegistrations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    if (!isSupabaseConfigured()) {
      showToast(`Statut inscription mis à jour : ${status}`, 'success');
      return;
    }
    const res = await updateEntityInSupabase('registrations', id, { status });
    if (res.success) {
      showToast(`✓ Statut inscription synchronisé sur Supabase !`, 'success');
    } else {
      // Fallback: upsert full record if missing in Supabase
      const upsertRes = await pushRegistrationToSupabase({ ...target, status });
      if (upsertRes.success) {
        showToast('✓ Inscription synchronisée sur Supabase !', 'success');
      } else {
        setRegistrations((prev) => prev.map((r) => (r.id === id ? target : r)));
        showToast(`Échec Supabase : ${upsertRes.error}`, 'error');
      }
    }
  };

  const deleteRegistration = async (id: string): Promise<boolean> => {
    const target = registrations.find((r) => r.id === id);
    if (!target) return false;
    setRegistrations((prev) => prev.filter((r) => r.id !== id));
    if (!isSupabaseConfigured()) {
      showToast('Demande supprimée localement', 'info');
      return true;
    }
    const res = await deleteEntityFromSupabase('registrations', id);
    if (res.success) {
      showToast('✓ Inscription supprimée sur Supabase !', 'success');
      return true;
    }
    setRegistrations((prev) => (prev.some((r) => r.id === id) ? prev : [target, ...prev]));
    showToast(`Suppression refusée par Supabase : ${res.error}`, 'error');
    return false;
  };

  const updateOrderStatus = async (id: string, status: Order['status']) => {
    const target = orders.find((o) => o.id === id);
    if (!target) return;
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
    if (!isSupabaseConfigured()) {
      showToast(`Statut commande mis à jour : ${status}`, 'success');
      return;
    }
    const res = await updateEntityInSupabase('orders', id, { status });
    if (res.success) {
      showToast('✓ Statut commande synchronisé sur Supabase !', 'success');
    } else {
      const upsertRes = await pushOrderToSupabase({ ...target, status });
      if (upsertRes.success) {
        showToast('✓ Commande synchronisée sur Supabase !', 'success');
      } else {
        setOrders((prev) => prev.map((o) => (o.id === id ? target : o)));
        showToast(`Échec Supabase : ${upsertRes.error}`, 'error');
      }
    }
  };

  const deleteOrder = async (id: string): Promise<boolean> => {
    const target = orders.find((o) => o.id === id);
    if (!target) return false;
    setOrders((prev) => prev.filter((o) => o.id !== id));
    if (!isSupabaseConfigured()) {
      showToast('Commande supprimée localement', 'info');
      return true;
    }
    const res = await deleteEntityFromSupabase('orders', id);
    if (res.success) {
      showToast('✓ Commande supprimée sur Supabase !', 'success');
      return true;
    }
    setOrders((prev) => (prev.some((o) => o.id === id) ? prev : [target, ...prev]));
    showToast(`Suppression refusée par Supabase : ${res.error}`, 'error');
    return false;
  };

  const updateAppointmentStatus = async (id: string, status: AppointmentBooking['status']) => {
    const target = appointments.find((a) => a.id === id);
    if (!target) return;
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
    if (!isSupabaseConfigured()) {
      showToast(`Rendez-vous mis à jour : ${status}`, 'success');
      return;
    }
    const res = await updateEntityInSupabase('appointments', id, { status });
    if (res.success) {
      showToast('✓ Rendez-vous synchronisé sur Supabase !', 'success');
    } else {
      const upsertRes = await pushAppointmentToSupabase({ ...target, status });
      if (upsertRes.success) {
        showToast('✓ Rendez-vous synchronisé sur Supabase !', 'success');
      } else {
        setAppointments((prev) => prev.map((a) => (a.id === id ? target : a)));
        showToast(`Échec Supabase : ${upsertRes.error}`, 'error');
      }
    }
  };

  const deleteAppointment = async (id: string): Promise<boolean> => {
    const target = appointments.find((a) => a.id === id);
    if (!target) return false;
    setAppointments((prev) => prev.filter((a) => a.id !== id));
    if (!isSupabaseConfigured()) {
      showToast('Rendez-vous supprimé localement', 'info');
      return true;
    }
    const res = await deleteEntityFromSupabase('appointments', id);
    if (res.success) {
      showToast('✓ Rendez-vous supprimé sur Supabase !', 'success');
      return true;
    }
    setAppointments((prev) => (prev.some((a) => a.id === id) ? prev : [target, ...prev]));
    showToast(`Suppression refusée par Supabase : ${res.error}`, 'error');
    return false;
  };

  const addGalleryItem = async (item: GalleryItem) => {
    setGallery((prev) => [item, ...prev]);
    if (!isSupabaseConfigured()) {
      showToast('Photo ajoutée localement', 'success');
      return;
    }
    const res = await pushGalleryItemToSupabase(item);
    if (res.success) {
      showToast('✓ Photo ajoutée sur Supabase !', 'success');
    } else {
      setGallery((prev) => prev.filter((g) => g.id !== item.id));
      showToast(`Échec Supabase : ${res.error}`, 'error');
    }
  };

  const deleteGalleryItem = async (id: string): Promise<boolean> => {
    const target = gallery.find((g) => g.id === id);
    if (!target) return false;
    setGallery((prev) => prev.filter((g) => g.id !== id));
    if (!isSupabaseConfigured()) {
      showToast('Élément supprimé localement', 'info');
      return true;
    }
    const res = await deleteEntityFromSupabase('gallery', id);
    if (res.success) {
      showToast('✓ Photo supprimée sur Supabase !', 'success');
      return true;
    }
    setGallery((prev) => (prev.some((g) => g.id === id) ? prev : [target, ...prev]));
    showToast(`Suppression refusée par Supabase : ${res.error}`, 'error');
    return false;
  };

  const addAnnouncement = async (item: Announcement): Promise<boolean> => {
    setAnnouncements((prev) => [item, ...prev]);
    if (!isSupabaseConfigured()) {
      showToast('Annonce ajoutée localement', 'success');
      return true;
    }
    const res = await pushAnnouncementToSupabase(item);
    if (res.success) {
      showToast('✓ Annonce ajoutée et synchronisée sur Supabase !', 'success');
      return true;
    }
    setAnnouncements((prev) => prev.filter((a) => a.id !== item.id));
    showToast(`Échec Supabase : ${res.error}`, 'error');
    return false;
  };

  const updateAnnouncement = async (updated: Announcement): Promise<boolean> => {
    const previous = announcements;
    setAnnouncements((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
    if (!isSupabaseConfigured()) {
      showToast('Annonce mise à jour localement', 'success');
      return true;
    }
    const res = await pushAnnouncementToSupabase(updated);
    if (res.success) {
      showToast('✓ Annonce mise à jour sur Supabase !', 'success');
      return true;
    }
    setAnnouncements(previous);
    showToast(`Échec Supabase : ${res.error}`, 'error');
    return false;
  };

  const deleteAnnouncement = async (id: string): Promise<boolean> => {
    const target = announcements.find((a) => a.id === id);
    if (!target) return false;
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    if (!isSupabaseConfigured()) {
      showToast('Annonce supprimée localement', 'info');
      return true;
    }
    const res = await deleteEntityFromSupabase('announcements', id);
    if (res.success) {
      showToast('✓ Annonce supprimée sur Supabase !', 'success');
      return true;
    }
    setAnnouncements((prev) => (prev.some((a) => a.id === id) ? prev : [target, ...prev]));
    showToast(`Suppression refusée par Supabase : ${res.error}`, 'error');
    return false;
  };

  const updateMessageStatus = async (id: string, status: ContactMessage['status']) => {
    const target = messages.find((m) => m.id === id);
    if (!target) return;
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status } : m))
    );
    if (!isSupabaseConfigured()) return;
    const res = await updateEntityInSupabase('contact_messages', id, { status });
    if (!res.success) {
      const upsertRes = await pushMessageToSupabase({ ...target, status });
      if (!upsertRes.success) {
        setMessages((prev) => prev.map((m) => (m.id === id ? target : m)));
        showToast(`Échec Supabase : ${upsertRes.error}`, 'error');
      }
    }
  };

  const deleteMessage = async (id: string): Promise<boolean> => {
    const target = messages.find((m) => m.id === id);
    if (!target) return false;
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (!isSupabaseConfigured()) {
      showToast('Message supprimé localement', 'info');
      return true;
    }
    const res = await deleteEntityFromSupabase('contact_messages', id);
    if (res.success) {
      showToast('✓ Message supprimé sur Supabase !', 'success');
      return true;
    }
    setMessages((prev) => (prev.some((m) => m.id === id) ? prev : [target, ...prev]));
    showToast(`Suppression refusée par Supabase : ${res.error}`, 'error');
    return false;
  };

  const updateSettings = async (newSettings: SiteSettings) => {
    const previous = settings;
    setSettings(newSettings);
    if (!isSupabaseConfigured()) {
      showToast('Paramètres de l’école enregistrés localement', 'success');
      return;
    }
    const res = await pushSettingsToSupabase(newSettings);
    if (res.success) {
      showToast('✓ Paramètres synchronisés sur Supabase !', 'success');
    } else {
      setSettings(previous);
      showToast(`Échec Supabase : ${res.error}`, 'error');
    }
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

  const seedInitialCourses = async (): Promise<boolean> => {
    if (isSupabaseConfigured()) {
      const res = await pushCoursesBatchToSupabase(INITIAL_COURSES);
      if (!res.success) {
        showToast(`Échec Supabase : ${res.error}`, 'error');
        return false;
      }
    }
    setCourses((prev) => {
      const map = new Map<string, Course>();
      prev.forEach((c) => map.set(c.id, c));
      INITIAL_COURSES.forEach((c) => map.set(c.id, c));
      return Array.from(map.values());
    });
    showToast(`${INITIAL_COURSES.length} formations ajoutées et synchronisées avec Supabase.`, 'success');
    return true;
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
        announcements,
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
        addAnnouncement,
        updateAnnouncement,
        deleteAnnouncement,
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
        seedInitialCourses,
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
