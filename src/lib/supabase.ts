import { createClient, SupabaseClient } from '@supabase/supabase-js';
import {
  Course,
  Product,
  Registration,
  Order,
  AppointmentBooking,
  GalleryItem,
  Testimonial,
  ContactMessage,
  SiteSettings,
  AdminUser,
} from '../types';

const STORAGE_URL_KEY = 'chef_benzaza_supabase_url';
const STORAGE_KEY_KEY = 'chef_benzaza_supabase_anon_key';

export function getSavedSupabaseCredentials(): { url: string; anonKey: string } {
  if (typeof window === 'undefined') {
    return {
      url: import.meta.env.VITE_SUPABASE_URL || '',
      anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
    };
  }

  const storedUrl = localStorage.getItem(STORAGE_URL_KEY);
  const storedKey = localStorage.getItem(STORAGE_KEY_KEY);

  const url = (storedUrl || import.meta.env.VITE_SUPABASE_URL || '').trim();
  const anonKey = (storedKey || import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

  return { url, anonKey };
}

export function saveSupabaseCredentials(url: string, anonKey: string) {
  if (typeof window !== 'undefined') {
    if (url) localStorage.setItem(STORAGE_URL_KEY, url.trim());
    else localStorage.removeItem(STORAGE_URL_KEY);

    if (anonKey) localStorage.setItem(STORAGE_KEY_KEY, anonKey.trim());
    else localStorage.removeItem(STORAGE_KEY_KEY);
  }
}

let activeClient: SupabaseClient | null = null;
let lastUrl = '';
let lastKey = '';

export function getSupabaseClient(): SupabaseClient | null {
  const { url, anonKey } = getSavedSupabaseCredentials();
  if (!url || !anonKey) return null;

  if (activeClient && lastUrl === url && lastKey === anonKey) {
    return activeClient;
  }

  try {
    activeClient = createClient(url, anonKey);
    lastUrl = url;
    lastKey = anonKey;
    return activeClient;
  } catch (err) {
    console.error('Failed to create Supabase client:', err);
    return null;
  }
}

export const isSupabaseConfigured = (): boolean => {
  const { url, anonKey } = getSavedSupabaseCredentials();
  return Boolean(url && anonKey);
};

export const supabase = getSupabaseClient();

export async function testSupabaseConnection(): Promise<{ success: boolean; message: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { success: false, message: 'URL ou Anon Key manquant.' };
  }
  try {
    const { error } = await client.from('courses').select('id').limit(1);
    if (error) {
      if (error.code === '42P01') {
        return {
          success: false,
          message: `Connecté à Supabase, mais la table "courses" n'existe pas encore. Exécutez le script SQL ci-dessous dans votre Supabase SQL Editor.`,
        };
      }
      return { success: false, message: `Erreur Supabase: ${error.message}` };
    }
    return { success: true, message: 'Connexion Supabase réussie avec succès !' };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Erreur inconnue de connexion.' };
  }
}

// -------------------------------------------------------------
// Real-Time Supabase WebSocket Subscription
// -------------------------------------------------------------

export function subscribeToAllSupabaseChanges(onDataChange: (table?: string) => void): (() => void) | null {
  const client = getSupabaseClient();
  if (!client) return null;

  try {
    const channel = client
      .channel('applet-live-sync')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public' },
        (payload) => {
          onDataChange(payload.table);
        }
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          console.log('[Supabase Realtime] Écoute active des modifications de la base de données.');
        }
      });

    return () => {
      client.removeChannel(channel);
    };
  } catch (err) {
    console.warn('Supabase Realtime channel subscription warning:', err);
    return null;
  }
}

// -------------------------------------------------------------
// Real Data Fetching & Sync Services
// -------------------------------------------------------------

export async function fetchAllDataFromSupabase() {
  const client = getSupabaseClient();
  if (!client) return null;

  try {
    const [
      coursesRes,
      registrationsRes,
      productsRes,
      ordersRes,
      appointmentsRes,
      galleryRes,
      messagesRes,
      settingsRes,
      adminsRes,
    ] = await Promise.all([
      client.from('courses').select('*'),
      client.from('registrations').select('*').order('created_at', { ascending: false }),
      client.from('products').select('*'),
      client.from('orders').select('*').order('created_at', { ascending: false }),
      client.from('appointments').select('*').order('created_at', { ascending: false }),
      client.from('gallery').select('*'),
      client.from('contact_messages').select('*').order('created_at', { ascending: false }),
      client.from('site_settings').select('*').limit(1),
      client.from('admin_users').select('*'),
    ]);

    const result: {
      courses?: Course[];
      registrations?: Registration[];
      products?: Product[];
      orders?: Order[];
      appointments?: AppointmentBooking[];
      gallery?: GalleryItem[];
      messages?: ContactMessage[];
      settings?: SiteSettings;
      adminUsers?: AdminUser[];
    } = {};

    if (coursesRes.data && coursesRes.data.length > 0) {
      result.courses = coursesRes.data.map((c: any) => ({
        id: c.id,
        slug: c.slug,
        category: c.category,
        title: c.title,
        shortDesc: c.short_desc,
        fullDesc: c.full_desc,
        priceDZD: Number(c.price_dzd),
        duration: c.duration,
        image: c.image,
        schedules: c.schedules || { fr: [], ar: [] },
        objectives: c.objectives || { fr: [], ar: [] },
        modules: c.modules || [],
        instructor: c.instructor || { name: 'Chef Formateur', role: { fr: '', ar: '' }, experience: { fr: '', ar: '' } },
        featured: c.featured,
      }));
    }

    if (registrationsRes.data && registrationsRes.data.length > 0) {
      result.registrations = registrationsRes.data.map((r: any) => ({
        id: r.id,
        registrationCode: r.registration_code,
        courseId: r.course_id,
        courseTitle: r.course_title,
        fullName: r.full_name,
        lastName: r.last_name,
        firstName: r.first_name,
        birthDetails: r.birth_details,
        cin: r.cin,
        familyStatus: r.family_status,
        email: r.email,
        dateOfBirth: r.date_of_birth,
        profession: r.profession,
        phone: r.phone,
        secondaryPhone: r.secondary_phone,
        fullAddress: r.full_address,
        educationLevel: r.education_level,
        diplomaType: r.diploma_type,
        preferredSchedule: r.preferred_schedule,
        message: r.message,
        status: r.status,
        createdAt: r.created_at,
      }));
    }

    if (productsRes.data && productsRes.data.length > 0) {
      result.products = productsRes.data.map((p: any) => ({
        id: p.id,
        name: p.name,
        description: p.description,
        priceDZD: Number(p.price_dzd),
        category: p.category,
        image: p.image,
        stock: Number(p.stock),
        isPopular: p.is_popular,
      }));
    }

    if (ordersRes.data && ordersRes.data.length > 0) {
      result.orders = ordersRes.data.map((o: any) => ({
        id: o.id,
        orderCode: o.order_code,
        items: o.items || [],
        subtotal: Number(o.subtotal),
        deliveryFee: Number(o.delivery_fee),
        total: Number(o.total),
        customerName: o.customer_name,
        customerPhone: o.customer_phone,
        deliveryType: o.delivery_type,
        address: o.address,
        wilaya: o.wilaya,
        commune: o.commune,
        notes: o.notes,
        paymentMethod: o.payment_method,
        status: o.status,
        createdAt: o.created_at,
      }));
    }

    if (appointmentsRes.data && appointmentsRes.data.length > 0) {
      result.appointments = appointmentsRes.data.map((a: any) => ({
        id: a.id,
        bookingCode: a.booking_code,
        serviceId: a.service_id,
        serviceTitle: a.service_title,
        customerName: a.customer_name,
        customerPhone: a.customer_phone,
        date: a.appointment_date,
        timeSlot: a.time_slot,
        notes: a.notes,
        status: a.status,
        createdAt: a.created_at,
      }));
    }

    if (galleryRes.data && galleryRes.data.length > 0) {
      result.gallery = galleryRes.data.map((g: any) => ({
        id: g.id,
        title: g.title,
        category: g.category,
        image: g.image,
        studentName: g.student_name,
      }));
    }

    if (messagesRes.data && messagesRes.data.length > 0) {
      result.messages = messagesRes.data.map((m: any) => ({
        id: m.id,
        fullName: m.full_name,
        phone: m.phone,
        email: m.email,
        subject: m.subject,
        message: m.message,
        status: m.status,
        createdAt: m.created_at,
      }));
    }

    if (settingsRes.data && settingsRes.data[0]) {
      const s = settingsRes.data[0];
      result.settings = {
        schoolName: s.school_name,
        slogan: s.slogan,
        address: s.address,
        city: s.city,
        country: s.country,
        phone: s.phone,
        phoneSecondary: s.phone_secondary,
        whatsapp: s.whatsapp,
        email: s.email,
        openingHours: s.opening_hours,
        standardDeliveryFee: Number(s.standard_delivery_fee),
        freeDeliveryThreshold: Number(s.free_delivery_threshold),
        mapLat: Number(s.map_lat),
        mapLng: Number(s.map_lng),
      };
    }

    if (adminsRes.data && adminsRes.data.length > 0) {
      result.adminUsers = adminsRes.data.map((u: any) => ({
        id: u.id,
        adminName: u.admin_name,
        username: u.username,
        passwordHash: u.password_hash,
        role: u.role,
        updatedAt: u.updated_at,
      }));
    }

    return result;
  } catch (err) {
    console.error('Error fetching data from Supabase:', err);
    return null;
  }
}

// -------------------------------------------------------------
// Push single entities to Supabase
// -------------------------------------------------------------

export async function pushRegistrationToSupabase(reg: Registration) {
  const client = getSupabaseClient();
  if (!client) return;
  try {
    await client.from('registrations').upsert({
      id: reg.id,
      registration_code: reg.registrationCode,
      course_id: reg.courseId,
      course_title: reg.courseTitle,
      full_name: reg.fullName,
      last_name: reg.lastName,
      first_name: reg.firstName,
      birth_details: reg.birthDetails,
      cin: reg.cin,
      family_status: reg.familyStatus,
      email: reg.email,
      date_of_birth: reg.dateOfBirth,
      profession: reg.profession,
      phone: reg.phone,
      secondary_phone: reg.secondaryPhone,
      full_address: reg.fullAddress,
      education_level: reg.educationLevel,
      diploma_type: reg.diplomaType,
      preferred_schedule: reg.preferredSchedule,
      message: reg.message,
      status: reg.status,
      created_at: reg.createdAt,
    });
  } catch (e) {
    console.warn('Failed to push registration to Supabase', e);
  }
}

export async function pushOrderToSupabase(order: Order) {
  const client = getSupabaseClient();
  if (!client) return;
  try {
    await client.from('orders').upsert({
      id: order.id,
      order_code: order.orderCode,
      items: order.items,
      subtotal: order.subtotal,
      delivery_fee: order.deliveryFee,
      total: order.total,
      customer_name: order.customerName,
      customer_phone: order.customerPhone,
      delivery_type: order.deliveryType,
      address: order.address,
      wilaya: order.wilaya,
      commune: order.commune,
      notes: order.notes,
      payment_method: order.paymentMethod,
      status: order.status,
      created_at: order.createdAt,
    });
  } catch (e) {
    console.warn('Failed to push order to Supabase', e);
  }
}

export async function pushAppointmentToSupabase(booking: AppointmentBooking) {
  const client = getSupabaseClient();
  if (!client) return;
  try {
    await client.from('appointments').upsert({
      id: booking.id,
      booking_code: booking.bookingCode,
      service_id: booking.serviceId,
      service_title: booking.serviceTitle,
      customer_name: booking.customerName,
      customer_phone: booking.customerPhone,
      appointment_date: booking.date,
      time_slot: booking.timeSlot,
      notes: booking.notes,
      status: booking.status,
      created_at: booking.createdAt,
    });
  } catch (e) {
    console.warn('Failed to push appointment to Supabase', e);
  }
}

export async function pushMessageToSupabase(msg: ContactMessage) {
  const client = getSupabaseClient();
  if (!client) return;
  try {
    await client.from('contact_messages').upsert({
      id: msg.id,
      full_name: msg.fullName,
      phone: msg.phone,
      email: msg.email,
      subject: msg.subject,
      message: msg.message,
      status: msg.status,
      created_at: msg.createdAt,
    });
  } catch (e) {
    console.warn('Failed to push message to Supabase', e);
  }
}

export async function pushAdminUserToSupabase(user: AdminUser) {
  const client = getSupabaseClient();
  if (!client) return;
  try {
    await client.from('admin_users').upsert({
      id: user.id,
      admin_name: user.adminName,
      username: user.username,
      password_hash: user.passwordHash,
      role: user.role,
      updated_at: user.updatedAt,
    });
  } catch (e) {
    console.warn('Failed to push admin user to Supabase', e);
  }
}

export async function pushCourseToSupabase(course: Course) {
  const client = getSupabaseClient();
  if (!client) return;
  try {
    await client.from('courses').upsert({
      id: course.id,
      slug: course.slug,
      category: course.category,
      title: course.title,
      short_desc: course.shortDesc,
      full_desc: course.fullDesc,
      price_dzd: course.priceDZD,
      duration: course.duration,
      image: course.image,
      schedules: course.schedules,
      objectives: course.objectives,
      modules: course.modules,
      instructor: course.instructor,
      featured: course.featured || false,
    });
  } catch (e) {
    console.warn('Failed to push course to Supabase', e);
  }
}

export async function pushProductToSupabase(product: Product) {
  const client = getSupabaseClient();
  if (!client) return;
  try {
    await client.from('products').upsert({
      id: product.id,
      name: product.name,
      description: product.description,
      price_dzd: product.priceDZD,
      category: product.category,
      image: product.image,
      stock: product.stock,
      is_popular: product.isPopular || false,
    });
  } catch (e) {
    console.warn('Failed to push product to Supabase', e);
  }
}

export async function pushGalleryItemToSupabase(item: GalleryItem) {
  const client = getSupabaseClient();
  if (!client) return;
  try {
    await client.from('gallery').upsert({
      id: item.id,
      title: item.title,
      category: item.category,
      image: item.image,
      student_name: item.studentName,
    });
  } catch (e) {
    console.warn('Failed to push gallery item to Supabase', e);
  }
}

export async function pushSettingsToSupabase(settings: SiteSettings) {
  const client = getSupabaseClient();
  if (!client) return;
  try {
    await client.from('site_settings').upsert({
      id: 'main',
      school_name: settings.schoolName,
      slogan: settings.slogan,
      address: settings.address,
      city: settings.city,
      country: settings.country,
      phone: settings.phone,
      phone_secondary: settings.phoneSecondary,
      whatsapp: settings.whatsapp,
      email: settings.email,
      opening_hours: settings.openingHours,
      standard_delivery_fee: settings.standardDeliveryFee,
      free_delivery_threshold: settings.freeDeliveryThreshold,
      map_lat: settings.mapLat,
      map_lng: settings.mapLng,
    });
  } catch (e) {
    console.warn('Failed to push settings to Supabase', e);
  }
}

export async function deleteEntityFromSupabase(table: string, id: string) {
  const client = getSupabaseClient();
  if (!client) return;
  try {
    await client.from(table).delete().eq('id', id);
  } catch (e) {
    console.warn(`Failed to delete from ${table} in Supabase`, e);
  }
}

export async function updateEntityInSupabase(table: string, id: string, updates: Record<string, any>) {
  const client = getSupabaseClient();
  if (!client) return;
  try {
    await client.from(table).update(updates).eq('id', id);
  } catch (e) {
    console.warn(`Failed to update ${table} in Supabase`, e);
  }
}

// -------------------------------------------------------------
// Seed / Push All Initial & Current App Data to Supabase
// -------------------------------------------------------------

export async function syncAllDataToSupabase(data: {
  courses: Course[];
  products: Product[];
  registrations: Registration[];
  orders: Order[];
  appointments: AppointmentBooking[];
  gallery: GalleryItem[];
  messages: ContactMessage[];
  settings: SiteSettings;
  adminUsers: AdminUser[];
}): Promise<{ success: boolean; message: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { success: false, message: 'Supabase non configuré.' };
  }

  try {
    // 1. Courses
    if (data.courses.length > 0) {
      const coursesPayload = data.courses.map((c) => ({
        id: c.id,
        slug: c.slug,
        category: c.category,
        title: c.title,
        short_desc: c.shortDesc,
        full_desc: c.fullDesc,
        price_dzd: c.priceDZD,
        duration: c.duration,
        image: c.image,
        schedules: c.schedules,
        objectives: c.objectives,
        modules: c.modules,
        instructor: c.instructor,
        featured: c.featured || false,
      }));
      await client.from('courses').upsert(coursesPayload);
    }

    // 2. Products
    if (data.products.length > 0) {
      const productsPayload = data.products.map((p) => ({
        id: p.id,
        name: p.name,
        description: p.description,
        price_dzd: p.priceDZD,
        category: p.category,
        image: p.image,
        stock: p.stock,
        is_popular: p.isPopular || false,
      }));
      await client.from('products').upsert(productsPayload);
    }

    // 3. Registrations
    if (data.registrations.length > 0) {
      const regPayload = data.registrations.map((r) => ({
        id: r.id,
        registration_code: r.registrationCode,
        course_id: r.courseId,
        course_title: r.courseTitle,
        full_name: r.fullName,
        last_name: r.lastName,
        first_name: r.firstName,
        birth_details: r.birthDetails,
        cin: r.cin,
        family_status: r.familyStatus,
        email: r.email,
        date_of_birth: r.dateOfBirth,
        profession: r.profession,
        phone: r.phone,
        secondary_phone: r.secondaryPhone,
        full_address: r.fullAddress,
        education_level: r.educationLevel,
        diploma_type: r.diplomaType,
        preferred_schedule: r.preferredSchedule,
        message: r.message,
        status: r.status,
        created_at: r.createdAt,
      }));
      await client.from('registrations').upsert(regPayload);
    }

    // 4. Orders
    if (data.orders.length > 0) {
      const ordersPayload = data.orders.map((o) => ({
        id: o.id,
        order_code: o.orderCode,
        items: o.items,
        subtotal: o.subtotal,
        delivery_fee: o.deliveryFee,
        total: o.total,
        customer_name: o.customerName,
        customer_phone: o.customerPhone,
        delivery_type: o.deliveryType,
        address: o.address,
        wilaya: o.wilaya,
        commune: o.commune,
        notes: o.notes,
        payment_method: o.paymentMethod,
        status: o.status,
        created_at: o.createdAt,
      }));
      await client.from('orders').upsert(ordersPayload);
    }

    // 5. Appointments
    if (data.appointments.length > 0) {
      const appPayload = data.appointments.map((a) => ({
        id: a.id,
        booking_code: a.bookingCode,
        service_id: a.serviceId,
        service_title: a.serviceTitle,
        customer_name: a.customerName,
        customer_phone: a.customerPhone,
        appointment_date: a.date,
        time_slot: a.timeSlot,
        notes: a.notes,
        status: a.status,
        created_at: a.createdAt,
      }));
      await client.from('appointments').upsert(appPayload);
    }

    // 6. Gallery
    if (data.gallery.length > 0) {
      const galPayload = data.gallery.map((g) => ({
        id: g.id,
        title: g.title,
        category: g.category,
        image: g.image,
        student_name: g.studentName,
      }));
      await client.from('gallery').upsert(galPayload);
    }

    // 7. Messages
    if (data.messages.length > 0) {
      const msgPayload = data.messages.map((m) => ({
        id: m.id,
        full_name: m.fullName,
        phone: m.phone,
        email: m.email,
        subject: m.subject,
        message: m.message,
        status: m.status,
        created_at: m.createdAt,
      }));
      await client.from('contact_messages').upsert(msgPayload);
    }

    // 8. Site Settings
    await client.from('site_settings').upsert({
      id: 'main',
      school_name: data.settings.schoolName,
      slogan: data.settings.slogan,
      address: data.settings.address,
      city: data.settings.city,
      country: data.settings.country,
      phone: data.settings.phone,
      phone_secondary: data.settings.phoneSecondary,
      whatsapp: data.settings.whatsapp,
      email: data.settings.email,
      opening_hours: data.settings.openingHours,
      standard_delivery_fee: data.settings.standardDeliveryFee,
      free_delivery_threshold: data.settings.freeDeliveryThreshold,
      map_lat: data.settings.mapLat,
      map_lng: data.settings.mapLng,
    });

    // 9. Admin Users
    if (data.adminUsers.length > 0) {
      const adminsPayload = data.adminUsers.map((u) => ({
        id: u.id,
        admin_name: u.adminName,
        username: u.username,
        password_hash: u.passwordHash,
        role: u.role,
        updated_at: u.updatedAt,
      }));
      await client.from('admin_users').upsert(adminsPayload);
    }

    return {
      success: true,
      message: 'Toutes les données de l’application ont été synchronisées avec succès vers votre base Supabase !',
    };
  } catch (err: any) {
    console.error('Sync failed:', err);
    return {
      success: false,
      message: `Erreur lors de la synchronisation vers Supabase: ${err?.message || err}`,
    };
  }
}
