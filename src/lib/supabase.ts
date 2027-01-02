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
  Announcement,
} from '../types';

const STORAGE_URL_KEY = 'chef_benzaza_supabase_url';
const STORAGE_KEY_KEY = 'chef_benzaza_supabase_anon_key';

export type SupabaseKeyType = 'empty' | 'publishable' | 'anon_jwt' | 'secret' | 'unknown';

function sanitizeSupabaseUrl(raw: string): string {
  return raw
    .trim()
    .replace(/^['"]+|['"]+$/g, '')
    .replace(/\/rest\/v1\/?$/i, '')
    .replace(/\/+$/, '');
}

function sanitizeSupabaseKey(raw: string): string {
  return raw.trim().replace(/^['"]+|['"]+$/g, '').replace(/\s+/g, '');
}

function decodeJwtRole(token: string): string | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3 || !parts[0].startsWith('eyJ')) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const json = atob(padded);
    const payload = JSON.parse(json);
    return typeof payload?.role === 'string' ? payload.role : null;
  } catch {
    return null;
  }
}

export function detectSupabaseKeyType(rawKey: string): SupabaseKeyType {
  const key = sanitizeSupabaseKey(rawKey);
  if (!key) return 'empty';
  if (key.startsWith('sb_secret_') || key.startsWith('sbp_')) return 'secret';
  if (key.startsWith('sb_publishable_')) return 'publishable';

  const jwtRole = decodeJwtRole(key);
  if (jwtRole === 'service_role') return 'secret';
  if (jwtRole === 'anon') return 'anon_jwt';

  if (key.includes('service_role')) return 'secret';
  return 'unknown';
}

export function getSavedSupabaseCredentials(): { url: string; anonKey: string } {
  if (typeof window === 'undefined') {
    return {
      url: sanitizeSupabaseUrl(import.meta.env.VITE_SUPABASE_URL || ''),
      anonKey: sanitizeSupabaseKey(import.meta.env.VITE_SUPABASE_ANON_KEY || ''),
    };
  }

  const storedUrl = localStorage.getItem(STORAGE_URL_KEY);
  const storedKey = localStorage.getItem(STORAGE_KEY_KEY);

  const url = sanitizeSupabaseUrl(storedUrl || import.meta.env.VITE_SUPABASE_URL || '');
  const anonKey = sanitizeSupabaseKey(storedKey || import.meta.env.VITE_SUPABASE_ANON_KEY || '');

  return { url, anonKey };
}

export function getSupabaseKeyIssue(rawKey?: string): string | null {
  const key = rawKey !== undefined ? sanitizeSupabaseKey(rawKey) : getSavedSupabaseCredentials().anonKey;
  const keyType = detectSupabaseKeyType(key);
  if (keyType === 'secret') {
    return "Clé secrète (sb_secret_ / service_role) détectée et bloquée. Le navigateur autorise uniquement la clé publique « Publishable key » (sb_publishable_...) ou la clé legacy « anon ». Cliquez sur « Effacer la clé » puis collez votre Publishable key.";
  }
  return null;
}

export function saveSupabaseCredentials(url: string, anonKey: string): { success: boolean; error?: string; url?: string; anonKey?: string } {
  const cleanUrl = sanitizeSupabaseUrl(url);
  const cleanKey = sanitizeSupabaseKey(anonKey);

  if (!cleanUrl || !cleanKey) {
    return {
      success: false,
      error: "Veuillez renseigner l'URL du projet Supabase et la clé publique (Publishable key).",
    };
  }

  if (!/^https?:\/\//i.test(cleanUrl)) {
    return {
      success: false,
      error: "L'URL Supabase doit commencer par https:// (ex: https://xxxx.supabase.co).",
    };
  }

  const issue = getSupabaseKeyIssue(cleanKey);
  if (issue) {
    return {
      success: false,
      error: issue,
    };
  }

  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_URL_KEY, cleanUrl);
    localStorage.setItem(STORAGE_KEY_KEY, cleanKey);
  }
  activeClient = null;
  lastUrl = '';
  lastKey = '';
  return { success: true, url: cleanUrl, anonKey: cleanKey };
}

export function clearSupabaseCredentials() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_URL_KEY);
    localStorage.removeItem(STORAGE_KEY_KEY);
  }
  activeClient = null;
  lastUrl = '';
  lastKey = '';
}

let activeClient: SupabaseClient | null = null;
let lastUrl = '';
let lastKey = '';

export function getSupabaseClient(): SupabaseClient | null {
  const { url, anonKey } = getSavedSupabaseCredentials();
  if (!url || !anonKey) return null;

  // Never initialize a browser client with a secret / service_role key
  if (detectSupabaseKeyType(anonKey) === 'secret') {
    activeClient = null;
    lastUrl = '';
    lastKey = '';
    return null;
  }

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
  return Boolean(url && anonKey && detectSupabaseKeyType(anonKey) !== 'secret');
};

export const supabase = getSupabaseClient();

export async function testSupabaseConnection(): Promise<{ success: boolean; message: string }> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) {
    return { success: false, message: keyIssue };
  }

  const client = getSupabaseClient();
  if (!client) {
    return { success: false, message: 'URL ou clé publique Supabase manquante.' };
  }

  try {
    const adminCheck = await client.from('admin_users').select('id').limit(1);
    if (!adminCheck.error) {
      return { success: true, message: 'Connexion Supabase réussie ! Table admin_users accessible.' };
    }

    if (adminCheck.error.code === '42P01') {
      const courseCheck = await client.from('courses').select('id').limit(1);
      if (courseCheck.error) {
        if (courseCheck.error.code === '42P01') {
          return {
            success: false,
            message: 'Connecté à Supabase, mais les tables ("admin_users", "courses") n\'existent pas encore. Exécutez le script SQL dans Supabase SQL Editor.',
          };
        }
        return { success: false, message: `Erreur Supabase: ${courseCheck.error.message}` };
      }
      return {
        success: false,
        message: 'Connecté à Supabase, mais la table "admin_users" n\'existe pas encore. Exécutez le script SQL ci-dessous dans Supabase SQL Editor.',
      };
    }

    if (adminCheck.error.code === '42501') {
      return {
        success: false,
        message: 'RLS Supabase actif sans politique de lecture/écriture. Exécutez : ALTER TABLE admin_users DISABLE ROW LEVEL SECURITY;',
      };
    }

    return { success: false, message: `Erreur Supabase: ${adminCheck.error.message}` };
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
      rawAdminsRes,
      announcementsRes,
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
      client.from('announcements').select('*').order('created_at', { ascending: false }),
    ]);
    let adminsRes = rawAdminsRes;

    const allResponses = [
      coursesRes,
      registrationsRes,
      productsRes,
      ordersRes,
      appointmentsRes,
      galleryRes,
      messagesRes,
      settingsRes,
      adminsRes,
      announcementsRes,
    ];
    const hasAnySuccess = allResponses.some((r) => !r.error);
    if (!hasAnySuccess) {
      const firstErr = allResponses.find((r) => r.error)?.error;
      if (firstErr) {
        console.warn('[Supabase] Échec de lecture:', firstErr.message);
      }
      return null;
    }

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
      announcements?: Announcement[];
    } = {};

    const toLocalized = (v: any, fallback = '') => {
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        return {
          fr: v.fr ?? v.en ?? v.ar ?? fallback,
          ar: v.ar ?? v.fr ?? v.en ?? fallback,
          en: v.en ?? v.fr ?? v.ar ?? fallback,
        };
      }
      const str = typeof v === 'string' ? v : fallback;
      return { fr: str, ar: str, en: str };
    };

    const mapRegStatus = (s: any): Registration['status'] => {
      if (s === 'en_attente' || s === 'pending') return 'pending';
      if (s === 'contacte' || s === 'contacted') return 'contacted';
      if (s === 'confirme' || s === 'confirmed') return 'confirmed';
      if (s === 'annule' || s === 'cancelled') return 'cancelled';
      return 'pending';
    };

    const mapOrderStatus = (s: any): Order['status'] => {
      if (s === 'en_attente' || s === 'pending') return 'pending';
      if (s === 'en_preparation' || s === 'preparing') return 'preparing';
      if (s === 'en_livraison' || s === 'in_delivery') return 'in_delivery';
      if (s === 'livre' || s === 'delivered') return 'delivered';
      if (s === 'annule' || s === 'cancelled') return 'cancelled';
      return 'pending';
    };

    const mapAppStatus = (s: any): AppointmentBooking['status'] => {
      if (s === 'en_attente' || s === 'pending') return 'pending';
      if (s === 'confirme' || s === 'confirmed') return 'confirmed';
      if (s === 'termine' || s === 'completed') return 'completed';
      if (s === 'annule' || s === 'cancelled') return 'cancelled';
      return 'pending';
    };

    if (!coursesRes.error && coursesRes.data && coursesRes.data.length > 0) {
      result.courses = coursesRes.data.map((c: any) => ({
        id: c.id,
        slug: c.slug || c.id,
        category: c.category || 'culinary',
        title: toLocalized(c.title, 'Formation'),
        shortDesc: toLocalized(c.short_desc, ''),
        fullDesc: toLocalized(c.full_desc, ''),
        priceDZD: Number(c.price_dzd || 0),
        duration: toLocalized(c.duration, '1 Mois'),
        image: c.image || '/images/hero_chef_kitchen_1794418831073.jpg',
        schedules: c.schedules || { fr: [], ar: [], en: [] },
        objectives: c.objectives || { fr: [], ar: [], en: [] },
        modules: Array.isArray(c.modules) ? c.modules : [],
        instructor: c.instructor || { name: 'Chef Formateur', role: { fr: '', ar: '', en: '' }, experience: { fr: '', ar: '', en: '' } },
        featured: Boolean(c.featured),
      }));
    }

    if (!registrationsRes.error && Array.isArray(registrationsRes.data)) {
      result.registrations = registrationsRes.data.map((r: any) => ({
        id: r.id,
        registrationCode: r.registration_code || r.id,
        courseId: r.course_id || '',
        courseTitle: r.course_title || '',
        fullName: r.full_name || `${r.last_name || ''} ${r.first_name || ''}`.trim(),
        lastName: r.last_name || '',
        firstName: r.first_name || '',
        birthDetails: r.birth_details || '',
        cin: r.cin || '',
        familyStatus: r.family_status || '',
        email: r.email || '',
        dateOfBirth: r.date_of_birth || '',
        profession: r.profession || '',
        phone: r.phone || '',
        secondaryPhone: r.secondary_phone || '',
        fullAddress: r.full_address || '',
        educationLevel: r.education_level || '',
        diplomaType: r.diploma_type,
        preferredSchedule: r.preferred_schedule || '',
        message: r.message || '',
        status: mapRegStatus(r.status),
        createdAt: r.created_at || new Date().toISOString(),
      }));
    }

    if (!productsRes.error && productsRes.data && productsRes.data.length > 0) {
      result.products = productsRes.data.map((p: any) => ({
        id: p.id,
        name: toLocalized(p.name, 'Produit'),
        description: toLocalized(p.description, ''),
        priceDZD: Number(p.price_dzd || 0),
        category: p.category || 'pastry',
        image: p.image || '/images/pastry_luxury_entremet_1794418831448.jpg',
        stock: Number(p.stock || 0),
        isPopular: Boolean(p.is_popular),
      }));
    }

    if (!ordersRes.error && Array.isArray(ordersRes.data)) {
      result.orders = ordersRes.data.map((o: any) => ({
        id: o.id,
        orderCode: o.order_code || o.id,
        items: Array.isArray(o.items) ? o.items : [],
        subtotal: Number(o.subtotal || 0),
        deliveryFee: Number(o.delivery_fee || 0),
        total: Number(o.total || 0),
        customerName: o.customer_name || '',
        customerPhone: o.customer_phone || '',
        deliveryType: o.delivery_type === 'pickup' ? 'pickup' : 'delivery',
        address: o.address || '',
        wilaya: o.wilaya || 'Mostaganem',
        commune: o.commune || '',
        notes: o.notes || '',
        paymentMethod: o.payment_method === 'pickup_cash' ? 'pickup_cash' : 'cod',
        status: mapOrderStatus(o.status),
        createdAt: o.created_at || new Date().toISOString(),
      }));
    }

    if (!appointmentsRes.error && Array.isArray(appointmentsRes.data)) {
      result.appointments = appointmentsRes.data.map((a: any) => ({
        id: a.id,
        bookingCode: a.booking_code || a.id,
        serviceId: a.service_id || '',
        serviceTitle: a.service_title || '',
        customerName: a.customer_name || '',
        customerPhone: a.customer_phone || '',
        date: a.appointment_date || '',
        timeSlot: a.time_slot || '',
        notes: a.notes,
        status: mapAppStatus(a.status),
        createdAt: a.created_at || new Date().toISOString(),
      }));
    }

    if (!galleryRes.error && Array.isArray(galleryRes.data)) {
      result.gallery = galleryRes.data.map((g: any) => ({
        id: g.id,
        title: toLocalized(g.title, 'Réalisation'),
        category: g.category || 'pastry',
        image: g.image || '/images/pastry_luxury_entremet_1794418831448.jpg',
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

    if (!adminsRes.data || adminsRes.data.length === 0) {
      const fallbackAdmins = await client.from('admins').select('*');
      if (fallbackAdmins.data && fallbackAdmins.data.length > 0) {
        adminsRes = fallbackAdmins;
      }
    }

    if (adminsRes.data && adminsRes.data.length > 0) {
      result.adminUsers = adminsRes.data.map((u: any) => ({
        id: u.id || 'adm-1',
        adminName: u.admin_name || u.name || 'Admin Direction',
        username: u.username || u.user_name || u.email || 'admin@chefbenzaza.dz',
        passwordHash: u.password_hash || u.password || 'admin123',
        role: u.role || 'Direction Générale',
        updatedAt: u.updated_at || new Date().toISOString(),
      }));
    }

    if (!announcementsRes.error && Array.isArray(announcementsRes.data)) {
      result.announcements = announcementsRes.data.map((a: any) => ({
        id: a.id,
        title: a.title || '',
        image: a.image || '',
        link: a.link || '',
        active: a.active !== false,
        createdAt: a.created_at || new Date().toISOString(),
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

export interface SupabaseWriteResult {
  success: boolean;
  error?: string;
}

function formatSupabaseError(table: string, error: any): string {
  if (!error) return 'Erreur inconnue';
  if (error.code === '42501') {
    return `RLS/permissions bloqués sur "${table}". Exécutez dans SQL Editor : ALTER TABLE public.${table} DISABLE ROW LEVEL SECURITY; GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.${table} TO anon, authenticated;`;
  }
  if (error.code === '42P01' || String(error.message || '').includes('Could not find the table')) {
    return `La table "${table}" n'existe pas encore dans Supabase. Exécutez le script SQL complet.`;
  }
  if (error.code === '42703' || error.code === 'PGRST204' || String(error.message || '').includes('Could not find the')) {
    return `Colonne manquante dans "${table}" (${error.message}). Ajoutez les colonnes manquantes via Supabase SQL Editor.`;
  }
  if (error.code === '23503') {
    return `Contrainte de clé étrangère sur "${table}" (${error.message}). Exécutez dans SQL Editor : ALTER TABLE public.${table} DROP CONSTRAINT IF EXISTS registrations_course_id_fkey;`;
  }
  return error.message || String(error);
}

export async function pushRegistrationToSupabase(reg: Registration): Promise<SupabaseWriteResult> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) return { success: false, error: keyIssue };
  const client = getSupabaseClient();
  if (!client) return { success: false, error: 'Supabase non configuré.' };
  const computedFullName =
    reg.fullName?.trim() || `${reg.lastName || ''} ${reg.firstName || ''}`.trim() || null;
  const payload = {
    id: reg.id,
    registration_code: reg.registrationCode,
    course_id: reg.courseId || null,
    course_title: reg.courseTitle,
    full_name: computedFullName,
    last_name: reg.lastName || null,
    first_name: reg.firstName || null,
    birth_details: reg.birthDetails || null,
    cin: reg.cin || null,
    family_status: reg.familyStatus || null,
    email: reg.email || null,
    date_of_birth: reg.dateOfBirth || null,
    profession: reg.profession || null,
    phone: reg.phone,
    secondary_phone: reg.secondaryPhone || null,
    full_address: reg.fullAddress || null,
    education_level: reg.educationLevel || null,
    diploma_type: reg.diplomaType || null,
    preferred_schedule: reg.preferredSchedule || null,
    message: reg.message || null,
    status: reg.status,
    created_at: reg.createdAt,
  };
  try {
    let { error } = await client.from('registrations').upsert(payload).select();
    // If course_id does not yet exist in public.courses (FK 23503), retry with null while preserving course_title
    if (error && error.code === '23503' && String(error.message || '').includes('course_id')) {
      const retry = await client
        .from('registrations')
        .upsert({ ...payload, course_id: null })
        .select();
      error = retry.error;
    }
    if (error) return { success: false, error: formatSupabaseError('registrations', error) };
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Erreur réseau' };
  }
}

export async function pushOrderToSupabase(order: Order): Promise<SupabaseWriteResult> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) return { success: false, error: keyIssue };
  const client = getSupabaseClient();
  if (!client) return { success: false, error: 'Supabase non configuré.' };
  const payload = {
    id: order.id,
    order_code: order.orderCode,
    items: order.items,
    subtotal: order.subtotal,
    delivery_fee: order.deliveryFee,
    total: order.total,
    customer_name: order.customerName,
    customer_phone: order.customerPhone,
    delivery_type: order.deliveryType,
    address: order.address || null,
    wilaya: order.wilaya || 'Mostaganem',
    commune: order.commune || '',
    notes: order.notes || null,
    payment_method: order.paymentMethod,
    status: order.status,
    created_at: order.createdAt,
  };
  try {
    const { error } = await client.from('orders').upsert(payload).select();
    if (error) return { success: false, error: formatSupabaseError('orders', error) };
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Erreur réseau' };
  }
}

export async function pushAppointmentToSupabase(booking: AppointmentBooking): Promise<SupabaseWriteResult> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) return { success: false, error: keyIssue };
  const client = getSupabaseClient();
  if (!client) return { success: false, error: 'Supabase non configuré.' };
  const payload = {
    id: booking.id,
    booking_code: booking.bookingCode,
    service_id: booking.serviceId || null,
    service_title: booking.serviceTitle,
    customer_name: booking.customerName,
    customer_phone: booking.customerPhone,
    appointment_date: booking.date,
    time_slot: booking.timeSlot,
    notes: booking.notes || null,
    status: booking.status,
    created_at: booking.createdAt,
  };
  try {
    let { error } = await client.from('appointments').upsert(payload).select();
    if (error && error.code === '23503' && String(error.message || '').includes('service_id')) {
      const retry = await client
        .from('appointments')
        .upsert({ ...payload, service_id: null })
        .select();
      error = retry.error;
    }
    if (error) return { success: false, error: formatSupabaseError('appointments', error) };
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Erreur réseau' };
  }
}

export async function pushMessageToSupabase(msg: ContactMessage): Promise<SupabaseWriteResult> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) return { success: false, error: keyIssue };
  const client = getSupabaseClient();
  if (!client) return { success: false, error: 'Supabase non configuré.' };
  try {
    const { error } = await client.from('contact_messages').upsert({
      id: msg.id,
      full_name: msg.fullName,
      phone: msg.phone,
      email: msg.email,
      subject: msg.subject,
      message: msg.message,
      status: msg.status,
      created_at: msg.createdAt,
    });
    if (error) return { success: false, error: formatSupabaseError('contact_messages', error) };
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Erreur réseau' };
  }
}

export const ADMIN_USERS_SQL = `-- ========================================================
-- Table des Administrateurs pour Chef Benzaza
-- Exécutez ce script dans Supabase -> SQL Editor
-- ========================================================

-- (Optionnel) Supprimer l'ancienne table si elle a des colonnes manquantes
-- DROP TABLE IF EXISTS public.admin_users CASCADE;

CREATE TABLE IF NOT EXISTS public.admin_users (
  id TEXT PRIMARY KEY DEFAULT ('adm-' || substr(gen_random_uuid()::text, 1, 8)),
  admin_name TEXT NOT NULL DEFAULT 'Administrateur',
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT,
  password TEXT,
  role TEXT DEFAULT 'Direction Générale',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- S'assurer que les colonnes password et password_hash existent si la table existait déjà
ALTER TABLE public.admin_users ADD COLUMN IF NOT EXISTS password_hash TEXT;
ALTER TABLE public.admin_users ADD COLUMN IF NOT EXISTS password TEXT;
ALTER TABLE public.admin_users ADD COLUMN IF NOT EXISTS admin_name TEXT;
ALTER TABLE public.admin_users ADD COLUMN IF NOT EXISTS role TEXT;

-- Désactiver le RLS pour autoriser les modifications directes
ALTER TABLE public.admin_users DISABLE ROW LEVEL SECURITY;

-- Insérer ou mettre à jour le compte initial
INSERT INTO public.admin_users (id, admin_name, username, password_hash, password, role)
VALUES ('adm-1', 'Chef Benzaza', 'admin@chefbenzaza.dz', 'admin123', 'admin123', 'Direction Générale')
ON CONFLICT (id) DO UPDATE SET
  admin_name = EXCLUDED.admin_name,
  username = EXCLUDED.username,
  password_hash = EXCLUDED.password_hash,
  password = EXCLUDED.password,
  role = EXCLUDED.role,
  updated_at = NOW();
`;

export async function pushAdminUserToSupabase(user: AdminUser): Promise<{ success: boolean; error?: string }> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) {
    return { success: false, error: keyIssue };
  }

  const client = getSupabaseClient();
  if (!client) {
    const msg = 'Supabase non configuré (URL ou clé publique manquante dans les paramètres).';
    console.warn(msg);
    return { success: false, error: msg };
  }

  try {
    const nowIso = new Date().toISOString();

    // 1. Detect which table exists: 'admin_users' or 'admins'
    let targetTable = 'admin_users';
    const check = await client.from('admin_users').select('id').limit(1);
    if (check.error) {
      if (check.error.code === '42P01' || check.error.message.includes('Could not find the table')) {
        const checkAdmins = await client.from('admins').select('id').limit(1);
        if (!checkAdmins.error) {
          targetTable = 'admins';
        } else if (checkAdmins.error.code === '42P01' || checkAdmins.error.message.includes('Could not find the table')) {
          return {
            success: false,
            error: 'La table "admin_users" (ou "admins") n\'existe pas dans votre projet Supabase. Exécutez le script SQL dans Supabase SQL Editor.',
          };
        } else {
          return { success: false, error: checkAdmins.error.message };
        }
      } else if (check.error.code === '42501') {
        return {
          success: false,
          error: 'RLS Supabase actif sur "admin_users". Exécutez : ALTER TABLE public.admin_users DISABLE ROW LEVEL SECURITY;',
        };
      } else {
        return { success: false, error: check.error.message };
      }
    }

    // 2. Search for existing row in Supabase: first by username, then by id
    let existingRow: any = null;
    let { data: byUsername, error: byUserErr } = await client
      .from(targetTable)
      .select('*')
      .eq('username', user.username)
      .limit(1);

    if (byUserErr && byUserErr.message.includes('username')) {
      const byUserName = await client
        .from(targetTable)
        .select('*')
        .eq('user_name', user.username)
        .limit(1);
      if (byUserName.data && byUserName.data.length > 0) {
        existingRow = byUserName.data[0];
      }
    } else if (byUsername && byUsername.length > 0) {
      existingRow = byUsername[0];
    }

    // If not found by username, try searching by id (safe check)
    if (!existingRow && user.id) {
      try {
        const { data: byId } = await client
          .from(targetTable)
          .select('*')
          .eq('id', user.id)
          .limit(1);
        if (byId && byId.length > 0) {
          existingRow = byId[0];
        }
      } catch (err) {
        // ignore invalid uuid / int format
      }
    }

    // 3. If row exists: update it with all known column variants
    if (existingRow) {
      const rowId = existingRow.id;
      const keys = Object.keys(existingRow);

      const updateData: Record<string, any> = {};

      // Handle password columns
      if (keys.includes('password')) updateData.password = user.passwordHash;
      if (keys.includes('password_hash')) updateData.password_hash = user.passwordHash;
      if (!keys.includes('password') && !keys.includes('password_hash')) {
        updateData.password_hash = user.passwordHash;
      }

      // Handle admin name columns
      if (keys.includes('admin_name')) updateData.admin_name = user.adminName;
      else if (keys.includes('name')) updateData.name = user.adminName;

      // Handle username columns
      if (keys.includes('username')) updateData.username = user.username;
      else if (keys.includes('user_name')) updateData.user_name = user.username;

      // Handle role & timestamp
      if (keys.includes('role')) updateData.role = user.role;
      if (keys.includes('updated_at')) updateData.updated_at = nowIso;

      let updRes = await client.from(targetTable).update(updateData).eq('id', rowId).select();

      // If failed due to a missing column, retry with fallback
      if (updRes.error) {
        if (updRes.error.code === '42501') {
          return {
            success: false,
            error: `RLS Supabase actif sur "${targetTable}". Exécutez : ALTER TABLE ${targetTable} DISABLE ROW LEVEL SECURITY;`,
          };
        }

        // Try simpler payload with only password
        if (updRes.error.message.includes('password_hash')) {
          delete updateData.password_hash;
          updateData.password = user.passwordHash;
          updRes = await client.from(targetTable).update(updateData).eq('id', rowId).select();
        } else if (updRes.error.message.includes('password')) {
          delete updateData.password;
          updateData.password_hash = user.passwordHash;
          updRes = await client.from(targetTable).update(updateData).eq('id', rowId).select();
        }
      }

      if (updRes.error) {
        return { success: false, error: updRes.error.message };
      }
      if (!updRes.data || updRes.data.length === 0) {
        return {
          success: false,
          error: `Aucune ligne mise à jour dans "${targetTable}". Vérifiez les politiques RLS : ALTER TABLE public.${targetTable} DISABLE ROW LEVEL SECURITY;`,
        };
      }

      console.log(`[Supabase] ✓ Mot de passe mis à jour dans "${targetTable}" pour l'utilisateur`, user.username);
      return { success: true };
    }

    // 4. If row does NOT exist yet in Supabase: Insert a new row
    const insertPayload: Record<string, any> = {
      admin_name: user.adminName,
      username: user.username,
      password_hash: user.passwordHash,
      password: user.passwordHash,
      role: user.role,
      updated_at: nowIso,
    };

    if (user.id) {
      insertPayload.id = user.id;
    }

    let insRes = await client.from(targetTable).insert(insertPayload).select();

    // If ID type syntax error (22P02), omit id and let Supabase auto-generate
    if (insRes.error && insRes.error.code === '22P02') {
      delete insertPayload.id;
      insRes = await client.from(targetTable).insert(insertPayload).select();
    }

    // If column missing, clean payload and retry
    if (insRes.error && (insRes.error.code === '42703' || insRes.error.code === 'PGRST204')) {
      if (insRes.error.message.includes('password_hash')) {
        delete insertPayload.password_hash;
      }
      if (insRes.error.message.includes('password') && !insertPayload.password_hash) {
        delete insertPayload.password;
        insertPayload.password_hash = user.passwordHash;
      }
      insRes = await client.from(targetTable).insert(insertPayload).select();
    }

    if (insRes.error) {
      if (insRes.error.code === '42501') {
        return {
          success: false,
          error: `RLS Supabase actif sur "${targetTable}". Exécutez : ALTER TABLE ${targetTable} DISABLE ROW LEVEL SECURITY;`,
        };
      }
      return { success: false, error: insRes.error.message };
    }

    console.log(`[Supabase] ✓ Nouveau compte administrateur inséré dans "${targetTable}":`, user.username);
    return { success: true };
  } catch (e: any) {
    console.error('Failed to push admin user to Supabase', e);
    return { success: false, error: e?.message || 'Erreur réseau inconnue' };
  }
}

export async function pushCourseToSupabase(course: Course): Promise<SupabaseWriteResult> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) return { success: false, error: keyIssue };
  const client = getSupabaseClient();
  if (!client) return { success: false, error: 'Supabase non configuré.' };
  try {
    const { error } = await client.from('courses').upsert({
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
    if (error) return { success: false, error: formatSupabaseError('courses', error) };
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Erreur réseau' };
  }
}

export async function pushCoursesBatchToSupabase(courses: Course[]): Promise<SupabaseWriteResult> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) return { success: false, error: keyIssue };
  const client = getSupabaseClient();
  if (!client) return { success: false, error: 'Supabase non configuré.' };
  try {
    const payload = courses.map((course) => ({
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
    }));
    const { error } = await client.from('courses').upsert(payload).select();
    if (error) return { success: false, error: formatSupabaseError('courses', error) };
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Erreur réseau' };
  }
}

export async function pushProductToSupabase(product: Product): Promise<SupabaseWriteResult> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) return { success: false, error: keyIssue };
  const client = getSupabaseClient();
  if (!client) return { success: false, error: 'Supabase non configuré.' };
  try {
    const { error } = await client.from('products').upsert({
      id: product.id,
      name: product.name,
      description: product.description,
      price_dzd: product.priceDZD,
      category: product.category,
      image: product.image,
      stock: product.stock,
      is_popular: product.isPopular || false,
    });
    if (error) return { success: false, error: formatSupabaseError('products', error) };
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Erreur réseau' };
  }
}

export async function pushGalleryItemToSupabase(item: GalleryItem): Promise<SupabaseWriteResult> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) return { success: false, error: keyIssue };
  const client = getSupabaseClient();
  if (!client) return { success: false, error: 'Supabase non configuré.' };
  try {
    const { error } = await client.from('gallery').upsert({
      id: item.id,
      title: item.title,
      category: item.category,
      image: item.image,
      student_name: item.studentName,
    });
    if (error) return { success: false, error: formatSupabaseError('gallery', error) };
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Erreur réseau' };
  }
}

export async function pushAnnouncementToSupabase(
  item: Announcement
): Promise<SupabaseWriteResult> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) return { success: false, error: keyIssue };
  const client = getSupabaseClient();
  if (!client) return { success: false, error: 'Supabase non configuré.' };
  try {
    const { error } = await client
      .from('announcements')
      .upsert({
        id: item.id,
        title: item.title,
        image: item.image || null,
        link: item.link || null,
        active: item.active !== false,
        created_at: item.createdAt,
      })
      .select();
    if (error) return { success: false, error: formatSupabaseError('announcements', error) };
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Erreur réseau' };
  }
}

export async function pushSettingsToSupabase(settings: SiteSettings): Promise<SupabaseWriteResult> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) return { success: false, error: keyIssue };
  const client = getSupabaseClient();
  if (!client) return { success: false, error: 'Supabase non configuré.' };
  try {
    const { error } = await client.from('site_settings').upsert({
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
    if (error) return { success: false, error: formatSupabaseError('site_settings', error) };
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Erreur réseau' };
  }
}

export async function deleteAdminUserFromSupabase(
  user: Pick<AdminUser, 'id' | 'username'>
): Promise<{ success: boolean; error?: string }> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) {
    return { success: false, error: keyIssue };
  }

  const client = getSupabaseClient();
  if (!client) {
    return {
      success: false,
      error: 'Supabase non configuré (URL ou clé publique manquante).',
    };
  }

  try {
    // 1. Detect table name: 'admin_users' or 'admins'
    let targetTable = 'admin_users';
    const check = await client.from('admin_users').select('id').limit(1);
    if (check.error) {
      if (check.error.code === '42P01' || check.error.message.includes('Could not find the table')) {
        const checkAdmins = await client.from('admins').select('id').limit(1);
        if (!checkAdmins.error) {
          targetTable = 'admins';
        } else {
          return {
            success: false,
            error: 'La table "admin_users" (ou "admins") n\'existe pas dans Supabase.',
          };
        }
      } else if (check.error.code === '42501') {
        return {
          success: false,
          error: 'RLS Supabase actif sur "admin_users". Exécutez : ALTER TABLE public.admin_users DISABLE ROW LEVEL SECURITY;',
        };
      } else {
        return { success: false, error: check.error.message };
      }
    }

    // 2. Try deleting by id first
    let delRes = await client.from(targetTable).delete().eq('id', user.id).select();
    if (delRes.error) {
      if (delRes.error.code === '42501') {
        return {
          success: false,
          error: `Suppression bloquée par RLS sur "${targetTable}". Exécutez : ALTER TABLE public.${targetTable} DISABLE ROW LEVEL SECURITY; GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.${targetTable} TO anon, authenticated;`,
        };
      }
      // Invalid UUID syntax when querying id: fall back to username below
      if (delRes.error.code !== '22P02') {
        return { success: false, error: delRes.error.message };
      }
    }

    // 3. Fallback: delete by username (or user_name) if id didn't match any row
    if (delRes.error || !delRes.data || delRes.data.length === 0) {
      let byUser = await client.from(targetTable).delete().eq('username', user.username).select();
      if (byUser.error && byUser.error.message.includes('username')) {
        byUser = await client.from(targetTable).delete().eq('user_name', user.username).select();
      }
      if (byUser.error) {
        if (byUser.error.code === '42501') {
          return {
            success: false,
            error: `Suppression bloquée par RLS sur "${targetTable}". Exécutez : ALTER TABLE public.${targetTable} DISABLE ROW LEVEL SECURITY; GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.${targetTable} TO anon, authenticated;`,
          };
        }
        return { success: false, error: byUser.error.message };
      }
    }

    console.log(`[Supabase] ✓ Compte administrateur supprimé de "${targetTable}":`, user.username);
    return { success: true };
  } catch (e: any) {
    console.error('Failed to delete admin user from Supabase', e);
    return { success: false, error: e?.message || 'Erreur réseau inconnue' };
  }
}

export async function deleteEntityFromSupabase(table: string, id: string): Promise<SupabaseWriteResult> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) return { success: false, error: keyIssue };
  const client = getSupabaseClient();
  if (!client) return { success: false, error: 'Supabase non configuré.' };
  try {
    const { error } = await client.from(table).delete().eq('id', id).select();
    if (error) {
      return { success: false, error: formatSupabaseError(table, error) };
    }
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Erreur réseau' };
  }
}

export async function updateEntityInSupabase(
  table: string,
  id: string,
  updates: Record<string, any>
): Promise<SupabaseWriteResult> {
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) return { success: false, error: keyIssue };
  const client = getSupabaseClient();
  if (!client) return { success: false, error: 'Supabase non configuré.' };
  try {
    const { data, error } = await client.from(table).update(updates).eq('id', id).select();
    if (error) {
      return { success: false, error: formatSupabaseError(table, error) };
    }
    if (!data || data.length === 0) {
      return {
        success: false,
        error: `Aucune ligne mise à jour dans "${table}". Vérifiez RLS ou si l'élément existe dans Supabase.`,
      };
    }
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Erreur réseau' };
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
  const keyIssue = getSupabaseKeyIssue();
  if (keyIssue) {
    return { success: false, message: keyIssue };
  }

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
      const { error: coursesErr } = await client.from('courses').upsert(coursesPayload).select();
      if (coursesErr) {
        return { success: false, message: formatSupabaseError('courses', coursesErr) };
      }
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
        full_name: r.fullName?.trim() || `${r.lastName || ''} ${r.firstName || ''}`.trim() || null,
        last_name: r.lastName || null,
        first_name: r.firstName || null,
        birth_details: r.birthDetails || null,
        cin: r.cin || null,
        family_status: r.familyStatus || null,
        email: r.email || null,
        date_of_birth: r.dateOfBirth || null,
        profession: r.profession || null,
        phone: r.phone,
        secondary_phone: r.secondaryPhone || null,
        full_address: r.fullAddress || null,
        education_level: r.educationLevel || null,
        diploma_type: r.diplomaType || null,
        preferred_schedule: r.preferredSchedule || null,
        message: r.message || null,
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
      const adminErrors: string[] = [];
      for (const u of data.adminUsers) {
        const res = await pushAdminUserToSupabase(u);
        if (!res.success && res.error) {
          adminErrors.push(`${u.username}: ${res.error}`);
        }
      }
      if (adminErrors.length > 0) {
        return {
          success: false,
          message: `Synchronisation des comptes admin échouée : ${adminErrors[0]}`,
        };
      }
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
