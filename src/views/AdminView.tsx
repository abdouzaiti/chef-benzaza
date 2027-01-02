import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Course, Product, SiteSettings, Registration, Order, AppointmentBooking, AdminUser, Announcement } from '../types';
import {
  getSavedSupabaseCredentials,
  saveSupabaseCredentials,
  testSupabaseConnection,
  detectSupabaseKeyType,
  getSupabaseKeyIssue,
  ADMIN_USERS_SQL,
} from '../lib/supabase';
import {
  LogOut,
  LayoutDashboard,
  GraduationCap,
  Users,
  ShoppingBag,
  Scissors,
  Image as ImageIcon,
  MessageSquare,
  Settings,
  Plus,
  Trash2,
  Edit,
  Save,
  CheckCircle,
  RefreshCw,
  KeyRound,
  Cloud,
  Eye,
  EyeOff,
  Copy,
  Check,
  Code,
  Upload,
  Megaphone,
  ExternalLink,
} from 'lucide-react';

export const AdminView: React.FC = () => {
  const {
    isAdminLoggedIn,
    adminLogin,
    adminLogout,
    courses,
    updateCourse,
    addCourse,
    deleteCourse,
    products,
    updateProduct,
    addProduct,
    deleteProduct,
    registrations,
    updateRegistrationStatus,
    deleteRegistration,
    orders,
    updateOrderStatus,
    deleteOrder,
    appointments,
    updateAppointmentStatus,
    deleteAppointment,
    gallery,
    addGalleryItem,
    deleteGalleryItem,
    announcements,
    addAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    messages,
    updateMessageStatus,
    deleteMessage,
    settings,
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
    t,
    language,
  } = useApp();

  // Login form state
  const [email, setEmail] = useState('admin@chefbenzaza.dz');
  const [password, setPassword] = useState('admin123');

  // Supabase credentials & real-time sync state
  const [supabaseUrlInput, setSupabaseUrlInput] = useState(() => getSavedSupabaseCredentials().url);
  const [supabaseKeyInput, setSupabaseKeyInput] = useState(() => getSavedSupabaseCredentials().anonKey);
  const [isTestingSupabase, setIsTestingSupabase] = useState(false);
  const [supabaseStatusMsg, setSupabaseStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isSyncingSupabase, setIsSyncingSupabase] = useState(false);
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});
  const [showAdminSupabaseConfig, setShowAdminSupabaseConfig] = useState(
    () => detectSupabaseKeyType(getSavedSupabaseCredentials().anonKey) === 'secret'
  );
  const [showSupabaseKey, setShowSupabaseKey] = useState(false);
  const [showSqlCode, setShowSqlCode] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);
  const [isSavingAdmin, setIsSavingAdmin] = useState(false);

  const handleImageFileUpload = (
    file: File | undefined,
    onLoaded: (dataUrl: string) => void
  ) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      const img = new Image();
      img.onload = () => {
        const maxDim = 900;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          onLoaded(canvas.toDataURL('image/jpeg', 0.82));
        } else {
          onLoaded(result);
        }
      };
      img.onerror = () => onLoaded(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  const savedKeyIssue = getSupabaseKeyIssue();
  const inputKeyType = detectSupabaseKeyType(supabaseKeyInput);

  // Active Tab - default to 'admins' so user immediately sees accounts table on white page
  const [activeTab, setActiveTab] = useState<
    | 'admins'
    | 'registrations'
    | 'orders'
    | 'appointments'
    | 'courses'
    | 'products'
    | 'announcements'
    | 'gallery'
    | 'messages'
    | 'settings'
    | 'overview'
  >('admins');

  // Modals state
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingAdmin, setEditingAdmin] = useState<AdminUser | null>(null);
  const [viewingRegistration, setViewingRegistration] = useState<Registration | null>(null);
  const [viewingOrder, setViewingOrder] = useState<Order | null>(null);
  const [isCreatingAdmin, setIsCreatingAdmin] = useState(false);
  const [adminFormError, setAdminFormError] = useState<string | null>(null);
  const [confirmDeleteAdmin, setConfirmDeleteAdmin] = useState<AdminUser | null>(null);
  const [isDeletingAdmin, setIsDeletingAdmin] = useState(false);
  const [isCreatingCourse, setIsCreatingCourse] = useState(false);
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);
  const [isSavingEntity, setIsSavingEntity] = useState(false);
  const [isSeedingCourses, setIsSeedingCourses] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
  const [isCreatingAnnouncement, setIsCreatingAnnouncement] = useState(false);
  const [confirmDeleteEntity, setConfirmDeleteEntity] = useState<{
    type: 'registration' | 'order' | 'appointment' | 'course' | 'product' | 'announcement' | 'gallery' | 'message';
    id: string;
    label: string;
  } | null>(null);
  const [isDeletingEntity, setIsDeletingEntity] = useState(false);

  // New Gallery Item State
  const [newGalleryTitle, setNewGalleryTitle] = useState('');
  const [newGalleryCategory, setNewGalleryCategory] = useState<'pastry' | 'culinary' | 'pizza' | 'hair' | 'it'>('pastry');
  const [newGalleryImage] = useState('/images/pastry_luxury_entremet_1794418831448.jpg');
  const [newGalleryStudent, setNewGalleryStudent] = useState('');

  // Editable settings local state
  const [localSettings, setLocalSettings] = useState<SiteSettings>(settings);

  const handleSaveAndTestSupabase = async () => {
    setIsTestingSupabase(true);
    setSupabaseStatusMsg(null);
    try {
      const saveRes = saveSupabaseCredentials(supabaseUrlInput.trim(), supabaseKeyInput.trim());
      if (!saveRes.success) {
        setSupabaseStatusMsg({
          type: 'error',
          text: saveRes.error || 'Erreur lors de l’enregistrement des identifiants.',
        });
        setIsTestingSupabase(false);
        return;
      }
      if (saveRes.url) setSupabaseUrlInput(saveRes.url);
      if (saveRes.anonKey) setSupabaseKeyInput(saveRes.anonKey);
      const testRes = await testSupabaseConnection();
      if (testRes.success) {
        setSupabaseStatusMsg({
          type: 'success',
          text: '✓ Connexion établie ! Synchronisation bidirectionnelle en temps réel activée.',
        });
        await refreshFromSupabase();
      } else {
        setSupabaseStatusMsg({
          type: 'error',
          text: testRes.message,
        });
      }
    } catch (err: any) {
      setSupabaseStatusMsg({
        type: 'error',
        text: err?.message || 'Erreur de configuration Supabase.',
      });
    } finally {
      setIsTestingSupabase(false);
    }
  };

  const handleClearSupabase = () => {
    clearSupabaseConfig();
    setSupabaseKeyInput('');
    setShowSupabaseKey(true);
    setSupabaseStatusMsg({
      type: 'error',
      text: 'Ancienne clé supprimée. Collez maintenant votre clé « Publishable key » (sb_publishable_...) puis cliquez sur Enregistrer & Tester.',
    });
  };

  const renderSupabaseKeyBadge = () => {
    if (inputKeyType === 'secret') {
      return (
        <p className="text-[11px] font-semibold text-red-700 mt-1">
          Clé secrète détectée (sb_secret_ / service_role) — interdite dans le navigateur. Utilisez la « Publishable key » (sb_publishable_...).
        </p>
      );
    }
    if (inputKeyType === 'publishable') {
      return (
        <p className="text-[11px] font-semibold text-emerald-700 mt-1">
          ✓ Format valide : Publishable key (sb_publishable_...)
        </p>
      );
    }
    if (inputKeyType === 'anon_jwt') {
      return (
        <p className="text-[11px] font-semibold text-emerald-700 mt-1">
          ✓ Format valide : clé publique legacy (anon)
        </p>
      );
    }
    if (inputKeyType === 'unknown') {
      return (
        <p className="text-[11px] font-semibold text-amber-700 mt-1">
          Format de clé inhabituel — assurez-vous de copier la clé complète sous « Publishable key ».
        </p>
      );
    }
    return null;
  };

  const handleSyncAll = async () => {
    setIsSyncingSupabase(true);
    try {
      const res = await syncAllToSupabase();
      if (res && !res.success) {
        setSupabaseStatusMsg({ type: 'error', text: res.message });
      }
    } finally {
      setIsSyncingSupabase(false);
    }
  };

  const togglePasswordVisibility = (adminId: string) => {
    setShowPasswords((prev) => ({ ...prev, [adminId]: !prev[adminId] }));
  };

  // If not logged in, show secure login screen (pure white, no heavy card)
  if (!isAdminLoggedIn) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-5 py-16 bg-[#FFFFFF]">
        <div className="w-full max-w-md bg-[#FFFFFF] text-[#10241E] space-y-6">
          <div className="text-center space-y-2">
            <img
              src="/logo.png"
              alt="Logo Chef Benzaza"
              className="h-16 w-auto mx-auto object-contain"
            />
            <h2 className="text-2xl font-medium font-display text-[#103B30]">
              {t('adminLoginTitle')}
            </h2>
            <p className="text-xs uppercase tracking-wider text-[#8E7132]">
              Espace d'administration — Mostaganem
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              adminLogin(email, password);
            }}
            className="space-y-4 pt-2"
          >
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#103B30] mb-1">
                {t('adminEmail')}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#FFFFFF] border-b-2 border-[#103B30] px-1 py-2 text-sm text-[#10241E] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#103B30] mb-1">
                {t('adminPassword')}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#FFFFFF] border-b-2 border-[#103B30] px-1 py-2 text-sm text-[#10241E] focus:outline-none"
              />
            </div>

            <div className="text-[11px] text-[#525E58] pt-1">
              Identifiants de démonstration : <strong>admin@chefbenzaza.dz</strong> / <strong>admin123</strong>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#103B30] hover:bg-[#0A261E] text-[#FFFFFF] font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer"
            >
              {t('adminLoginButton')}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Calculate quick metrics
  const totalCourseRevenueEstimated = registrations
    .filter((r) => r.status === 'confirmed')
    .reduce((acc, r) => {
      const c = courses.find((x) => x.id === r.courseId);
      return acc + (c ? c.priceDZD : 35000);
    }, 0);

  const totalStoreRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((acc, o) => acc + o.total, 0);

  const totalRevenue = totalCourseRevenueEstimated + totalStoreRevenue;

  const tabs = [
    { id: 'admins', label: `Comptes Administrateurs (${adminUsers.length})`, icon: KeyRound },
    { id: 'registrations', label: `Inscriptions (${registrations.length})`, icon: Users },
    { id: 'orders', label: `Commandes Boutique (${orders.length})`, icon: ShoppingBag },
    { id: 'appointments', label: `Rendez-vous Salon (${appointments.length})`, icon: Scissors },
    { id: 'courses', label: `Formations (${courses.length})`, icon: GraduationCap },
    { id: 'products', label: `Produits (${products.length})`, icon: ShoppingBag },
    { id: 'announcements', label: `Annonces (${announcements.length})`, icon: Megaphone },
    { id: 'gallery', label: `Galerie (${gallery.length})`, icon: ImageIcon },
    { id: 'messages', label: `Messages (${messages.length})`, icon: MessageSquare },
    { id: 'settings', label: `Paramètres École`, icon: Settings },
    { id: 'overview', label: `Statistiques`, icon: LayoutDashboard },
  ] as const;

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-8 space-y-8 bg-[#FFFFFF] text-[#10241E]">
      
      {/* Top Header - Frameless directly on white */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold font-display text-[#103B30] tracking-tight">
              Administration École Chef Benzaza
            </h1>
            {isSupabaseActive ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 rounded">
                <Cloud className="w-3.5 h-3.5" /> Supabase Connecté
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 bg-amber-50 rounded">
                Mode local (Supabase en attente)
              </span>
            )}
          </div>
          <p className="text-xs text-[#525E58] mt-1">
            Compte actif : <strong className="text-[#103B30]">{currentAdminUser.adminName}</strong> ({currentAdminUser.username}) · Rôle : {currentAdminUser.role}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleSyncAll}
            disabled={isSyncingSupabase}
            className="px-4 py-2 bg-[#103B30] hover:bg-[#0A261E] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>{isSyncingSupabase ? 'Synchronisation...' : 'Synchroniser vers Supabase'}</span>
          </button>

          <button
            onClick={resetToDemoData}
            className="px-3.5 py-2 text-[#525E58] hover:text-[#103B30] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Réinitialiser toutes les données par défaut"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Réinitialiser démo</span>
          </button>

          <button
            onClick={adminLogout}
            className="px-3.5 py-2 text-red-700 hover:text-red-900 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t('adminLogout')}</span>
          </button>
        </div>
      </div>

      {/* Clean frameless tabs bar */}
      <div className="flex items-center gap-6 overflow-x-auto pb-2 scrollbar-none border-b border-neutral-200">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 py-2 text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-[2px] ${
                isActive
                  ? 'border-[#103B30] text-[#103B30]'
                  : 'border-transparent text-[#707D77] hover:text-[#103B30]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ======================================================== */}
      {/* 1. COMPTES ADMINISTRATEURS (ACCOUNTS TABLE & EDIT)      */}
      {/* ======================================================== */}
      {activeTab === 'admins' && (
        <div className="space-y-6 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold font-display text-[#103B30]">
                Table des Comptes Administrateurs
              </h2>
              <p className="text-xs text-[#525E58]">
                Basculez entre vos comptes administrateurs, modifiez les identifiants et les mots de passe.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#525E58] font-medium">Basculer sur :</span>
                <select
                  value={currentAdminUser.id}
                  onChange={(e) => switchAdminAccount(e.target.value)}
                  className="bg-white text-[#103B30] text-xs font-bold py-1.5 px-2.5 border-b-2 border-[#103B30] focus:outline-none cursor-pointer"
                >
                  {adminUsers.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.adminName} ({u.username})
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => {
                  setAdminFormError(null);
                  setIsCreatingAdmin(true);
                  setEditingAdmin({
                    id: 'adm-' + Date.now(),
                    adminName: '',
                    username: '',
                    passwordHash: '',
                    role: 'Gestionnaire',
                    updatedAt: new Date().toISOString(),
                  });
                }}
                className="px-4 py-2 bg-[#8E7132] hover:bg-[#725925] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter un compte</span>
              </button>
            </div>
          </div>

          {/* Supabase Realtime Sync Status Banner for Admin Accounts */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-2.5 px-3.5 bg-neutral-50 rounded text-xs">
            <div className="flex items-center gap-2">
              <Cloud className="w-4 h-4 text-[#8E7132] shrink-0" />
              {savedKeyIssue ? (
                <span className="text-red-700 font-semibold">
                  {savedKeyIssue}
                </span>
              ) : isSupabaseActive ? (
                <span className="text-emerald-800 font-semibold">
                  ✓ Connecté à Supabase : toute modification de mot de passe est envoyée en direct à la table <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-neutral-200">admin_users</code>.
                </span>
              ) : (
                <span className="text-amber-800 font-semibold">
                  Supabase non connecté : vos modifications restent locales. Cliquez sur "Identifiants Supabase" pour coller votre Publishable key.
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowAdminSupabaseConfig(!showAdminSupabaseConfig)}
              className="text-[#103B30] hover:underline font-bold text-xs uppercase tracking-wider shrink-0 cursor-pointer"
            >
              {showAdminSupabaseConfig ? 'Masquer la configuration' : 'Identifiants Supabase'}
            </button>
          </div>

          {/* Collapsible Supabase Connection Controls on Accounts Tab */}
          {showAdminSupabaseConfig && (
            <div className="p-4 bg-white border border-neutral-200 space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-700 font-semibold mb-1">URL du Projet Supabase</label>
                  <input
                    type="text"
                    placeholder="https://votre-projet.supabase.co"
                    value={supabaseUrlInput}
                    onChange={(e) => setSupabaseUrlInput(e.target.value)}
                    className="w-full py-1.5 px-2 bg-neutral-50 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#103B30]"
                  />
                </div>
                <div>
                  <label className="block text-neutral-700 font-semibold mb-1">Publishable key Supabase (sb_publishable_...)</label>
                  <div className="relative">
                    <input
                      type={showSupabaseKey ? 'text' : 'password'}
                      placeholder="sb_publishable_..."
                      value={supabaseKeyInput}
                      onChange={(e) => setSupabaseKeyInput(e.target.value)}
                      className="w-full py-1.5 pl-2 pr-9 bg-neutral-50 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#103B30]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSupabaseKey(!showSupabaseKey)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-800 cursor-pointer"
                      title={showSupabaseKey ? 'Masquer la clé' : 'Afficher la clé'}
                    >
                      {showSupabaseKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  {renderSupabaseKeyBadge()}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleSaveAndTestSupabase}
                  disabled={isTestingSupabase}
                  className="px-3.5 py-1.5 bg-[#103B30] hover:bg-[#0A261E] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isTestingSupabase ? 'Connexion en cours...' : 'Enregistrer & Tester la connexion'}
                </button>
                <button
                  type="button"
                  onClick={handleClearSupabase}
                  className="px-3.5 py-1.5 border border-red-300 hover:bg-red-50 text-red-700 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Effacer la clé
                </button>
                <button
                  type="button"
                  onClick={handleSyncAll}
                  disabled={isSyncingSupabase}
                  className="px-3.5 py-1.5 bg-[#8E7132] hover:bg-[#725925] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isSyncingSupabase ? 'Envoi...' : 'Pousser tous les comptes vers Supabase'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSqlCode(!showSqlCode)}
                  className="px-3.5 py-1.5 border border-neutral-300 hover:border-neutral-500 text-neutral-700 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Code className="w-3.5 h-3.5" />
                  <span>{showSqlCode ? 'Masquer le script SQL' : 'Voir le script SQL Supabase'}</span>
                </button>
              </div>

              {showSqlCode && (
                <div className="mt-3 p-3 bg-neutral-900 text-neutral-100 rounded text-xs space-y-2 font-mono">
                  <div className="flex items-center justify-between text-neutral-300 pb-1 border-b border-neutral-800">
                    <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-amber-400">
                      Script SQL Supabase (Table admin_users & RLS)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(ADMIN_USERS_SQL);
                        setCopiedSql(true);
                        setTimeout(() => setCopiedSql(false), 2500);
                      }}
                      className="px-2 py-1 bg-neutral-800 hover:bg-neutral-700 text-white rounded text-[11px] font-sans flex items-center gap-1 cursor-pointer"
                    >
                      {copiedSql ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copié !</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copier le script</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="text-[11px] leading-relaxed overflow-x-auto p-2 bg-neutral-950 rounded text-emerald-300 select-all">
                    {ADMIN_USERS_SQL}
                  </pre>
                  <p className="text-[11px] font-sans text-neutral-400">
                    💡 Copiez ce script et exécutez-le dans le <strong>SQL Editor</strong> de Supabase pour créer ou réparer la table avec les colonnes <code className="text-amber-300">password</code> et <code className="text-amber-300">password_hash</code>, et désactiver le blocage RLS.
                  </p>
                </div>
              )}

              {supabaseStatusMsg && (
                <div className={`p-2.5 rounded font-medium ${supabaseStatusMsg.type === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`}>
                  {supabaseStatusMsg.text}
                </div>
              )}
            </div>
          )}

          {/* Frameless Table directly on white */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b-2 border-[#103B30] text-[#103B30] font-bold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-2">Nom de l'Admin</th>
                  <th className="py-3 px-2">Nom d'utilisateur (Email)</th>
                  <th className="py-3 px-2">Mot de passe</th>
                  <th className="py-3 px-2">Rôle</th>
                  <th className="py-3 px-2">Statut Session</th>
                  <th className="py-3 px-2">Dernière MàJ</th>
                  <th className="py-3 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {adminUsers.map((usr) => {
                  const isCurrent = usr.id === currentAdminUser.id;
                  const isPassVisible = Boolean(showPasswords[usr.id]);

                  return (
                    <tr key={usr.id} className="hover:bg-neutral-50/60 transition-colors">
                      <td className="py-3.5 px-2 font-bold text-neutral-900">
                        {usr.adminName}
                      </td>
                      <td className="py-3.5 px-2 font-mono text-[#8E7132] font-semibold">
                        {usr.username}
                      </td>
                      <td className="py-3.5 px-2 font-mono text-neutral-700">
                        <div className="flex items-center gap-2">
                          <span>{isPassVisible ? usr.passwordHash : '••••••••'}</span>
                          <button
                            type="button"
                            onClick={() => togglePasswordVisibility(usr.id)}
                            className="text-neutral-400 hover:text-neutral-700 p-0.5"
                            title={isPassVisible ? 'Masquer' : 'Afficher'}
                          >
                            {isPassVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </td>
                      <td className="py-3.5 px-2">
                        <span className="font-semibold text-neutral-800">
                          {usr.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-2">
                        {isCurrent ? (
                          <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                            <CheckCircle className="w-3.5 h-3.5" /> Connecté
                          </span>
                        ) : (
                          <button
                            onClick={() => switchAdminAccount(usr.id)}
                            className="text-[#8E7132] hover:underline font-semibold cursor-pointer"
                          >
                            Basculer sur ce compte
                          </button>
                        )}
                      </td>
                      <td className="py-3.5 px-2 font-mono text-[11px] text-neutral-400">
                        {new Date(usr.updatedAt).toLocaleDateString()}
                      </td>
                      <td className="py-3.5 px-2 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setAdminFormError(null);
                              setIsCreatingAdmin(false);
                              setEditingAdmin(usr);
                            }}
                            className="text-[#103B30] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                          >
                            <Edit className="w-3.5 h-3.5" />
                            <span>Modifier</span>
                          </button>
                          <button
                            type="button"
                            disabled={adminUsers.length <= 1}
                            onClick={() => setConfirmDeleteAdmin(usr)}
                            className="text-neutral-400 hover:text-red-600 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                            title={
                              adminUsers.length <= 1
                                ? 'Impossible de supprimer le dernier compte administrateur'
                                : `Supprimer ${usr.adminName}`
                            }
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Admin User Create / Edit Modal */}
          {editingAdmin && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-black/30 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white text-[#10241E] w-full max-w-lg p-6 space-y-4 shadow-xl">
                <div className="flex justify-between items-center pb-2 border-b border-neutral-200">
                  <h3 className="text-base font-bold font-display text-[#103B30]">
                    {isCreatingAdmin
                      ? 'Ajouter un nouvel administrateur'
                      : 'Modifier le compte administrateur'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAdmin(null);
                      setIsCreatingAdmin(false);
                      setAdminFormError(null);
                    }}
                    className="text-neutral-400 hover:text-neutral-800 text-lg cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                {adminFormError && (
                  <div className="p-2.5 bg-red-50 text-red-700 text-xs font-semibold rounded">
                    {adminFormError}
                  </div>
                )}

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-neutral-600 font-semibold mb-1">Nom de l'administrateur *</label>
                    <input
                      type="text"
                      placeholder="Ex: Karim Mansouri"
                      value={editingAdmin.adminName}
                      onChange={(e) => {
                        setAdminFormError(null);
                        setEditingAdmin({ ...editingAdmin, adminName: e.target.value });
                      }}
                      className="w-full bg-white border-b border-neutral-300 py-1.5 text-neutral-900 focus:outline-none focus:border-[#103B30]"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-600 font-semibold mb-1">Nom d'utilisateur (Email de connexion) *</label>
                    <input
                      type="email"
                      placeholder="Ex: karim@chefbenzaza.dz"
                      value={editingAdmin.username}
                      onChange={(e) => {
                        setAdminFormError(null);
                        setEditingAdmin({ ...editingAdmin, username: e.target.value });
                      }}
                      className="w-full bg-white border-b border-neutral-300 py-1.5 font-mono text-neutral-900 focus:outline-none focus:border-[#103B30]"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-600 font-semibold mb-1">Mot de passe *</label>
                    <input
                      type="text"
                      placeholder="Choisir un mot de passe"
                      value={editingAdmin.passwordHash}
                      onChange={(e) => {
                        setAdminFormError(null);
                        setEditingAdmin({ ...editingAdmin, passwordHash: e.target.value });
                      }}
                      className="w-full bg-white border-b border-neutral-300 py-1.5 font-mono text-neutral-900 focus:outline-none focus:border-[#103B30]"
                    />
                    <p className="text-[11px] text-neutral-500 mt-1">
                      La modification est automatiquement propagée à Supabase (colonnes <code className="font-mono text-neutral-700">password</code> et <code className="font-mono text-neutral-700">password_hash</code>).
                    </p>
                  </div>

                  <div>
                    <label className="block text-neutral-600 font-semibold mb-1">Rôle / Attribution</label>
                    <input
                      type="text"
                      placeholder="Ex: Gestionnaire, Direction Générale..."
                      value={editingAdmin.role}
                      onChange={(e) => setEditingAdmin({ ...editingAdmin, role: e.target.value })}
                      className="w-full bg-white border-b border-neutral-300 py-1.5 text-neutral-900 focus:outline-none focus:border-[#103B30]"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAdmin(null);
                      setIsCreatingAdmin(false);
                      setAdminFormError(null);
                    }}
                    disabled={isSavingAdmin}
                    className="px-4 py-2 text-neutral-600 hover:text-neutral-900 text-xs font-semibold cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!editingAdmin.adminName.trim() || !editingAdmin.username.trim() || !editingAdmin.passwordHash.trim()) {
                        setAdminFormError('Veuillez remplir le nom, l’email et le mot de passe.');
                        return;
                      }
                      setAdminFormError(null);
                      setIsSavingAdmin(true);
                      const ok = isCreatingAdmin
                        ? await addAdminUser(editingAdmin)
                        : await updateAdminUser(editingAdmin);
                      setIsSavingAdmin(false);
                      if (ok) {
                        setEditingAdmin(null);
                        setIsCreatingAdmin(false);
                      }
                    }}
                    disabled={isSavingAdmin}
                    className="px-5 py-2 bg-[#103B30] hover:bg-[#0A261E] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isSavingAdmin ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Synchronisation Supabase...</span>
                      </>
                    ) : (
                      <span>{isCreatingAdmin ? 'Créer le compte' : 'Enregistrer les modifications'}</span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Delete Admin Confirmation Modal */}
          {confirmDeleteAdmin && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-black/30 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white text-[#10241E] w-full max-w-md p-6 space-y-4 shadow-xl">
                <div className="flex justify-between items-center pb-2 border-b border-neutral-200">
                  <h3 className="text-base font-bold font-display text-red-700">
                    Supprimer le compte administrateur
                  </h3>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteAdmin(null)}
                    disabled={isDeletingAdmin}
                    className="text-neutral-400 hover:text-neutral-800 text-lg cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <p className="text-xs text-neutral-700 leading-relaxed">
                  Voulez-vous vraiment supprimer définitivement le compte{' '}
                  <strong className="text-neutral-900">{confirmDeleteAdmin.adminName}</strong>{' '}
                  (<span className="font-mono text-[#8E7132]">{confirmDeleteAdmin.username}</span>) ?
                  Cette action le supprimera également dans votre table Supabase.
                </p>

                <div className="pt-3 flex justify-end gap-3 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteAdmin(null)}
                    disabled={isDeletingAdmin}
                    className="px-4 py-2 text-neutral-600 hover:text-neutral-900 text-xs font-semibold cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      setIsDeletingAdmin(true);
                      await deleteAdminUser(confirmDeleteAdmin.id);
                      setIsDeletingAdmin(false);
                      setConfirmDeleteAdmin(null);
                    }}
                    disabled={isDeletingAdmin}
                    className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isDeletingAdmin ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Suppression...</span>
                      </>
                    ) : (
                      <>
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Supprimer définitivement</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}



      {/* ======================================================== */}
      {/* 3. INSCRIPTIONS (REGISTRATIONS TABLE)                   */}
      {/* ======================================================== */}
      {activeTab === 'registrations' && (
        <div className="space-y-6 pt-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold font-display text-[#103B30]">
                Dossiers d'Inscriptions aux Formations ({registrations.length})
              </h2>
              <p className="text-xs text-[#525E58]">
                Toutes les informations du formulaire d'inscription (identité, état civil, contact, adresse, profil et formation).
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b-2 border-[#103B30] text-[#103B30] font-bold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-2 whitespace-nowrap">Code & Date</th>
                  <th className="py-3 px-2">Candidat & État civil</th>
                  <th className="py-3 px-2">Coordonnées & Adresse</th>
                  <th className="py-3 px-2">Profil & Niveau</th>
                  <th className="py-3 px-2">Formation & Diplôme</th>
                  <th className="py-3 px-2">Statut</th>
                  <th className="py-3 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {registrations.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-neutral-400 italic">
                      Aucune inscription enregistrée pour le moment.
                    </td>
                  </tr>
                )}
                {registrations.map((reg) => (
                  <tr key={reg.id} className="hover:bg-neutral-50/60 transition-colors align-top">
                    <td className="py-3.5 px-2 whitespace-nowrap">
                      <span className="font-mono font-bold text-[#8E7132] block">
                        {reg.registrationCode}
                      </span>
                      <span className="text-[10px] text-neutral-400 block mt-0.5">
                        {reg.createdAt ? new Date(reg.createdAt).toLocaleDateString('fr-FR') : '—'}
                      </span>
                    </td>
                    <td className="py-3.5 px-2 space-y-0.5">
                      <strong className="block text-neutral-900 font-semibold">
                        {reg.lastName || reg.firstName
                          ? `${reg.lastName || ''} ${reg.firstName || ''}`.trim()
                          : reg.fullName || 'Candidat'}
                      </strong>
                      {reg.birthDetails && (
                        <span className="text-[11px] text-neutral-600 block">
                          Né(e): {reg.birthDetails}
                        </span>
                      )}
                      {reg.cin && (
                        <span className="text-[11px] text-neutral-600 font-mono block">
                          CIN: {reg.cin}
                        </span>
                      )}
                      {reg.familyStatus && (
                        <span className="text-[10px] text-neutral-500 block">
                          Situation: {reg.familyStatus}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-2 space-y-0.5 max-w-[240px]">
                      <span className="font-mono text-neutral-800 block">
                        {reg.phone}
                      </span>
                      {reg.secondaryPhone && (
                        <span className="font-mono text-[11px] text-neutral-500 block">
                          Tél 2: {reg.secondaryPhone}
                        </span>
                      )}
                      {reg.email && (
                        <span className="text-[11px] text-neutral-500 block break-all">
                          {reg.email}
                        </span>
                      )}
                      {reg.fullAddress && (
                        <span className="text-[11px] text-neutral-600 block">
                          {reg.fullAddress}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-2 space-y-0.5">
                      {reg.profession ? (
                        <span className="text-neutral-800 font-medium block">
                          {reg.profession}
                        </span>
                      ) : (
                        <span className="text-neutral-400 italic block">—</span>
                      )}
                      {reg.educationLevel && (
                        <span className="text-[11px] text-neutral-500 block">
                          Niveau: {reg.educationLevel}
                        </span>
                      )}
                      {reg.preferredSchedule && (
                        <span className="text-[10px] text-neutral-400 block">
                          Créneau: {reg.preferredSchedule}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-2 space-y-1">
                      <span className="font-medium text-neutral-900 block">
                        {reg.courseTitle}
                      </span>
                      {reg.diplomaType === 'cfpa' ? (
                        <span className="text-[11px] font-bold text-blue-800 block">
                          Diplôme État CFPA
                        </span>
                      ) : reg.diplomaType === 'school' ? (
                        <span className="text-[11px] font-bold text-[#8E7132] block">
                          École Chef Benzaza
                        </span>
                      ) : (
                        <span className="text-[11px] text-neutral-400 italic block">Standard</span>
                      )}
                    </td>
                    <td className="py-3.5 px-2">
                      <select
                        value={reg.status}
                        onChange={(e) =>
                          updateRegistrationStatus(reg.id, e.target.value as Registration['status'])
                        }
                        className="text-xs font-semibold py-1 px-2 border-b border-[#103B30] bg-white cursor-pointer"
                      >
                        <option value="pending">En attente</option>
                        <option value="contacted">Contacté</option>
                        <option value="confirmed">Confirmé</option>
                        <option value="cancelled">Annulé</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-2 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setViewingRegistration(reg)}
                          className="text-neutral-500 hover:text-[#103B30] transition-colors cursor-pointer"
                          title="Voir la fiche complète"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDeleteEntity({
                              type: 'registration',
                              id: reg.id,
                              label: `l'inscription ${reg.registrationCode} (${reg.lastName || reg.fullName})`,
                            })
                          }
                          className="text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 4. COMMANDES BOUTIQUE                                  */}
      {/* ======================================================== */}
      {activeTab === 'orders' && (
        <div className="space-y-6 pt-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold font-display text-[#103B30]">
                Commandes Boutique ({orders.length})
              </h2>
              <p className="text-xs text-[#525E58]">
                Suivi des commandes de pâtisserie et gâteaux personnalisés.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b-2 border-[#103B30] text-[#103B30] font-bold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-2 whitespace-nowrap">N° & Date</th>
                  <th className="py-3 px-2">Client & Livraison</th>
                  <th className="py-3 px-2">Articles</th>
                  <th className="py-3 px-2">Total DZD</th>
                  <th className="py-3 px-2">Mode & Paiement</th>
                  <th className="py-3 px-2">Statut</th>
                  <th className="py-3 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {orders.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-neutral-400 italic">
                      Aucune commande boutique pour le moment.
                    </td>
                  </tr>
                )}
                {orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-neutral-50/60 transition-colors align-top">
                    <td className="py-3.5 px-2 whitespace-nowrap">
                      <span className="font-mono font-bold text-[#8E7132] block">
                        {ord.orderCode}
                      </span>
                      <span className="text-[10px] text-neutral-400 block mt-0.5">
                        {ord.createdAt ? new Date(ord.createdAt).toLocaleDateString('fr-FR') : '—'}
                      </span>
                    </td>
                    <td className="py-3.5 px-2 space-y-0.5 max-w-[240px]">
                      <strong className="block text-neutral-900">{ord.customerName}</strong>
                      <span className="font-mono text-neutral-600 block">{ord.customerPhone}</span>
                      {ord.deliveryType === 'delivery' ? (
                        <span className="text-[11px] text-neutral-500 block">
                          {[ord.address, ord.commune, ord.wilaya].filter(Boolean).join(', ')}
                        </span>
                      ) : (
                        <span className="text-[11px] text-neutral-500 block">
                          Retrait à l&apos;École (Mostaganem)
                        </span>
                      )}
                      {ord.notes && (
                        <span className="text-[10px] text-[#8E7132] italic block">
                          Note: {ord.notes}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-2 text-neutral-700 space-y-0.5">
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="text-[11px]">
                          <strong className="font-mono">{it.quantity}x</strong> {it.name}{' '}
                          <span className="text-neutral-400 font-mono">
                            ({it.unitPrice * it.quantity} {t('dzd')})
                          </span>
                        </div>
                      ))}
                    </td>
                    <td className="py-3.5 px-2 whitespace-nowrap">
                      <strong className="font-mono font-bold text-[#103B30] block">
                        {ord.total} {t('dzd')}
                      </strong>
                      <span className="text-[10px] text-neutral-400 font-mono block">
                        {ord.subtotal} + {ord.deliveryFee === 0 ? 'Gratuit' : ord.deliveryFee} livr.
                      </span>
                    </td>
                    <td className="py-3.5 px-2 text-neutral-700 whitespace-nowrap">
                      <span className="block font-medium">
                        {ord.deliveryType === 'delivery' ? 'Livraison' : 'Retrait École'}
                      </span>
                      <span className="text-[10px] text-neutral-500 block">
                        {ord.paymentMethod === 'cod'
                          ? 'Espèces livraison'
                          : 'Espèces retrait'}
                      </span>
                    </td>
                    <td className="py-3.5 px-2">
                      <select
                        value={ord.status}
                        onChange={(e) =>
                          updateOrderStatus(ord.id, e.target.value as Order['status'])
                        }
                        className="text-xs font-semibold py-1 px-2 border-b border-[#103B30] bg-white cursor-pointer"
                      >
                        <option value="pending">En attente</option>
                        <option value="preparing">En préparation</option>
                        <option value="in_delivery">En livraison</option>
                        <option value="delivered">Livré</option>
                        <option value="cancelled">Annulé</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-2 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setViewingOrder(ord)}
                          className="text-neutral-500 hover:text-[#103B30] transition-colors cursor-pointer"
                          title="Voir le détail de la commande"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDeleteEntity({
                              type: 'order',
                              id: ord.id,
                              label: `la commande ${ord.orderCode} (${ord.customerName})`,
                            })
                          }
                          className="text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. RENDEZ-VOUS SALON                                   */}
      {/* ======================================================== */}
      {activeTab === 'appointments' && (
        <div className="space-y-6 pt-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold font-display text-[#103B30]">
                Rendez-vous Salon & Coiffure ({appointments.length})
              </h2>
              <p className="text-xs text-[#525E58]">
                Planning des réservations pour le salon d'application.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b-2 border-[#103B30] text-[#103B30] font-bold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-2">Réf RDV</th>
                  <th className="py-3 px-2">Client & Téléphone</th>
                  <th className="py-3 px-2">Prestation</th>
                  <th className="py-3 px-2">Date & Heure</th>
                  <th className="py-3 px-2">Statut</th>
                  <th className="py-3 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {appointments.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-neutral-400 italic">
                      Aucun rendez-vous salon pour le moment.
                    </td>
                  </tr>
                )}
                {appointments.map((app) => (
                  <tr key={app.id} className="hover:bg-neutral-50/60 transition-colors">
                    <td className="py-3.5 px-2 whitespace-nowrap">
                      <span className="font-mono font-bold text-[#8E7132] block">
                        {app.bookingCode}
                      </span>
                      <span className="text-[10px] text-neutral-400 block mt-0.5">
                        {app.createdAt ? new Date(app.createdAt).toLocaleDateString('fr-FR') : '—'}
                      </span>
                    </td>
                    <td className="py-3.5 px-2">
                      <strong className="block text-neutral-900">{app.customerName}</strong>
                      <span className="font-mono text-neutral-500 block">{app.customerPhone}</span>
                      {app.notes && (
                        <span className="text-[10px] text-[#8E7132] italic block mt-0.5">
                          Note: {app.notes}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-2 font-medium text-neutral-800">
                      {app.serviceTitle}
                    </td>
                    <td className="py-3.5 px-2 font-mono font-semibold text-[#103B30]">
                      {app.date} @ {app.timeSlot}
                    </td>
                    <td className="py-3.5 px-2">
                      <select
                        value={app.status}
                        onChange={(e) =>
                          updateAppointmentStatus(app.id, e.target.value as AppointmentBooking['status'])
                        }
                        className="text-xs font-semibold py-1 px-2 border-b border-[#103B30] bg-white cursor-pointer"
                      >
                        <option value="pending">En attente</option>
                        <option value="confirmed">Confirmé</option>
                        <option value="completed">Terminé</option>
                        <option value="cancelled">Annulé</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-2 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDeleteEntity({
                            type: 'appointment',
                            id: app.id,
                            label: `le rendez-vous ${app.bookingCode} (${app.customerName})`,
                          })
                        }
                        className="text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 6. FORMATIONS & TARIFS                                 */}
      {/* ======================================================== */}
      {activeTab === 'courses' && (
        <div className="space-y-6 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold font-display text-[#103B30]">
                Formations Professionnelles & Tarifs DZD ({courses.length})
              </h2>
              <p className="text-xs text-[#525E58]">
                Gérez le catalogue des formations dispensées à Mostaganem.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={isSeedingCourses}
                onClick={async () => {
                  setIsSeedingCourses(true);
                  await seedInitialCourses();
                  setIsSeedingCourses(false);
                }}
                className="px-4 py-2 border border-[#103B30] text-[#103B30] hover:bg-[#F6F4ED] disabled:opacity-60 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSeedingCourses ? 'animate-spin' : ''}`} />
                <span>{isSeedingCourses ? 'Importation...' : 'Importer les 7 formations'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsCreatingCourse(true);
                  setEditingCourse({
                    id: 'course-' + Date.now(),
                    slug: 'formation-' + Date.now(),
                    category: 'culinary',
                    title: {
                      fr: '',
                      ar: '',
                      en: '',
                    },
                    shortDesc: {
                      fr: 'Description synthétique de la nouvelle formation.',
                      ar: 'وصف مختصر للدورة التكوينية.',
                      en: 'Short summary of the training course.',
                    },
                    fullDesc: {
                      fr: 'Programme détaillé de formation pratique en atelier à Mostaganem.',
                      ar: 'برنامج تدريبي تطبيقي مفصل في ورشات مستغانم.',
                      en: 'Full practical training syllabus in Mostaganem.',
                    },
                    image: '/images/hero_chef_kitchen_1794418831073.jpg',
                    priceDZD: 35000,
                    duration: {
                      fr: '2 Mois',
                      ar: 'شهران',
                      en: '2 Months',
                    },
                    schedules: {
                      fr: ['Matinée', 'Soirée', 'Weekend'],
                      ar: ['صباحي', 'مسائي', 'نهاية الأسبوع'],
                      en: ['Morning', 'Evening', 'Weekend'],
                    },
                    objectives: {
                      fr: ['Objectif pratique 1', 'Objectif pratique 2'],
                      ar: ['هدف تطبيقي 1', 'هدف تطبيقي 2'],
                      en: ['Practical goal 1', 'Practical goal 2'],
                    },
                    modules: [
                      {
                        title: { fr: 'Module 1', ar: 'المحور 1', en: 'Module 1' },
                        content: { fr: 'Contenu du module', ar: 'محتوى المحور', en: 'Module content' },
                      },
                    ],
                    instructor: {
                      name: 'Chef Formateur',
                      image: '/images/hero_chef_kitchen_1794418831073.jpg',
                      role: { fr: 'Chef Formateur', ar: 'مدرب رئيسي', en: 'Lead Instructor' },
                      experience: { fr: '10 ans d’expérience', ar: '10 سنوات خبرة', en: '10 years experience' },
                    },
                  });
                }}
                className="px-4 py-2 bg-[#103B30] hover:bg-[#0A261E] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter une formation</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b-2 border-[#103B30] text-[#103B30] font-bold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-2">Formation</th>
                  <th className="py-3 px-2">Catégorie</th>
                  <th className="py-3 px-2">Durée</th>
                  <th className="py-3 px-2">Tarif DZD</th>
                  <th className="py-3 px-2">Formateur</th>
                  <th className="py-3 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {courses.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-neutral-400 italic">
                      Aucune formation enregistrée.
                    </td>
                  </tr>
                )}
                {courses.map((course) => (
                  <tr key={course.id} className="hover:bg-neutral-50/60 transition-colors">
                    <td className="py-3.5 px-2">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={course.image || '/images/hero_chef_kitchen_1794418831073.jpg'}
                          alt={course.title.fr}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 object-cover bg-neutral-100 border border-neutral-200 shrink-0"
                        />
                        <span className="font-bold text-neutral-900">
                          {course.title[language] || course.title.fr}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-2 uppercase font-mono text-[11px] text-neutral-500">
                      {course.category}
                    </td>
                    <td className="py-3.5 px-2 text-neutral-700">
                      {course.duration[language] || course.duration.fr}
                    </td>
                    <td className="py-3.5 px-2 font-mono font-bold text-[#8E7132]">
                      {course.priceDZD} {t('dzd')}
                    </td>
                    <td className="py-3.5 px-2 text-neutral-600">
                      <div className="flex items-center gap-2">
                        <img
                          src={course.instructor.image || course.image || '/images/hero_chef_kitchen_1794418831073.jpg'}
                          alt={course.instructor.name}
                          referrerPolicy="no-referrer"
                          className="w-8 h-8 rounded-full object-cover object-top bg-neutral-100 border border-neutral-200 shrink-0"
                        />
                        <span>{course.instructor.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-2 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setIsCreatingCourse(false);
                            setEditingCourse(course);
                          }}
                          className="text-[#103B30] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>Modifier</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDeleteEntity({
                              type: 'course',
                              id: course.id,
                              label: `la formation "${course.title.fr}"`,
                            })
                          }
                          className="text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                          title="Supprimer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Create / Edit Course Modal */}
          {editingCourse && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-black/30 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white text-[#10241E] w-full max-w-xl p-6 space-y-4 shadow-xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center pb-2 border-b border-neutral-200">
                  <h3 className="text-base font-bold font-display text-[#103B30]">
                    {isCreatingCourse
                      ? 'Ajouter une nouvelle formation'
                      : `Modifier la formation : ${editingCourse.title.fr}`}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCourse(null);
                      setIsCreatingCourse(false);
                    }}
                    className="text-neutral-400 hover:text-neutral-800 text-lg cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-neutral-600 font-semibold mb-1">Titre (Français) *</label>
                    <input
                      type="text"
                      placeholder="Ex: Pâtisserie Française Moderne"
                      value={editingCourse.title.fr}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEditingCourse({
                          ...editingCourse,
                          title: isCreatingCourse
                            ? { fr: val, ar: val, en: val }
                            : { ...editingCourse.title, fr: val },
                        });
                      }}
                      className="w-full bg-white border-b border-neutral-300 py-1.5 text-neutral-900 focus:outline-none focus:border-[#103B30]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-neutral-600 font-semibold mb-1">Catégorie</label>
                      <select
                        value={editingCourse.category}
                        onChange={(e) =>
                          setEditingCourse({
                            ...editingCourse,
                            category: e.target.value as Course['category'],
                          })
                        }
                        className="w-full bg-white border-b border-neutral-300 py-1.5 text-neutral-900 focus:outline-none focus:border-[#103B30]"
                      >
                        <option value="culinary">Cuisine</option>
                        <option value="pastry">Pâtisserie</option>
                        <option value="pizza">Pizza</option>
                        <option value="hairdressing">Coiffure Femme</option>
                        <option value="barber">Coiffure Homme / Barber</option>
                        <option value="it">Informatique</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-neutral-600 font-semibold mb-1">Tarif en DZD *</label>
                      <input
                        type="number"
                        value={editingCourse.priceDZD}
                        onChange={(e) => setEditingCourse({ ...editingCourse, priceDZD: Number(e.target.value) })}
                        className="w-full bg-white border-b border-neutral-300 py-1.5 font-mono text-neutral-900 focus:outline-none focus:border-[#103B30]"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-600 font-semibold mb-1">Durée (ex: 3 Mois)</label>
                      <input
                        type="text"
                        value={editingCourse.duration.fr}
                        onChange={(e) => {
                          const val = e.target.value;
                          setEditingCourse({
                            ...editingCourse,
                            duration: isCreatingCourse
                              ? { fr: val, ar: val, en: val }
                              : { ...editingCourse.duration, fr: val },
                          });
                        }}
                        className="w-full bg-white border-b border-neutral-300 py-1.5 text-neutral-900 focus:outline-none focus:border-[#103B30]"
                      />
                    </div>
                  </div>

                  {/* Photo de la formation */}
                  <div className="pt-2 border-t border-neutral-100">
                    <label className="block text-neutral-600 font-semibold mb-1.5">
                      Photo de la formation
                    </label>
                    <div className="flex items-center gap-3">
                      <img
                        src={editingCourse.image || '/images/hero_chef_kitchen_1794418831073.jpg'}
                        alt="Aperçu formation"
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 object-cover bg-neutral-100 border border-neutral-200 shrink-0"
                      />
                      <div className="flex-1 space-y-2 min-w-0">
                        <input
                          type="text"
                          placeholder="/benzaza3.jpeg ou URL https://..."
                          value={editingCourse.image}
                          onChange={(e) =>
                            setEditingCourse({ ...editingCourse, image: e.target.value })
                          }
                          className="w-full bg-white border-b border-neutral-300 py-1 text-neutral-900 font-mono text-[11px] focus:outline-none focus:border-[#103B30]"
                        />
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#103B30]/30 hover:bg-[#F6F4ED] text-[#103B30] text-[11px] font-semibold cursor-pointer">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Importer une image</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              handleImageFileUpload(e.target.files?.[0], (dataUrl) => {
                                setEditingCourse((prev) =>
                                  prev ? { ...prev, image: dataUrl } : prev
                                );
                              });
                              e.target.value = '';
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Formateur & Photo du formateur */}
                  <div className="pt-2 border-t border-neutral-100 space-y-3">
                    <div>
                      <label className="block text-neutral-600 font-semibold mb-1">Nom du formateur</label>
                      <input
                        type="text"
                        value={editingCourse.instructor.name}
                        onChange={(e) =>
                          setEditingCourse({
                            ...editingCourse,
                            instructor: { ...editingCourse.instructor, name: e.target.value },
                          })
                        }
                        className="w-full bg-white border-b border-neutral-300 py-1.5 text-neutral-900 focus:outline-none focus:border-[#103B30]"
                      />
                    </div>

                    <div>
                      <label className="block text-neutral-600 font-semibold mb-1.5">
                        Photo du formateur
                      </label>
                      <div className="flex items-center gap-3">
                        <img
                          src={
                            editingCourse.instructor.image ||
                            editingCourse.image ||
                            '/images/hero_chef_kitchen_1794418831073.jpg'
                          }
                          alt="Aperçu formateur"
                          referrerPolicy="no-referrer"
                          className="w-16 h-16 rounded-full object-cover object-top bg-neutral-100 border border-neutral-200 shrink-0"
                        />
                        <div className="flex-1 space-y-2 min-w-0">
                          <input
                            type="text"
                            placeholder="/amine.png ou URL https://..."
                            value={editingCourse.instructor.image || ''}
                            onChange={(e) =>
                              setEditingCourse({
                                ...editingCourse,
                                instructor: {
                                  ...editingCourse.instructor,
                                  image: e.target.value,
                                },
                              })
                            }
                            className="w-full bg-white border-b border-neutral-300 py-1 text-neutral-900 font-mono text-[11px] focus:outline-none focus:border-[#103B30]"
                          />
                          <div className="flex flex-wrap items-center gap-2">
                            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#103B30]/30 hover:bg-[#F6F4ED] text-[#103B30] text-[11px] font-semibold cursor-pointer">
                              <Upload className="w-3.5 h-3.5" />
                              <span>Choisir photo formateur</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  handleImageFileUpload(e.target.files?.[0], (dataUrl) => {
                                    setEditingCourse((prev) =>
                                      prev
                                        ? {
                                            ...prev,
                                            instructor: {
                                              ...prev.instructor,
                                              image: dataUrl,
                                            },
                                          }
                                        : prev
                                    );
                                  });
                                  e.target.value = '';
                                }}
                              />
                            </label>
                            {editingCourse.instructor.image && (
                              <button
                                type="button"
                                onClick={() =>
                                  setEditingCourse({
                                    ...editingCourse,
                                    instructor: { ...editingCourse.instructor, image: '' },
                                  })
                                }
                                className="text-[11px] text-neutral-500 hover:text-red-600 cursor-pointer"
                              >
                                Retirer
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCourse(null);
                      setIsCreatingCourse(false);
                    }}
                    disabled={isSavingEntity}
                    className="px-4 py-2 text-neutral-600 hover:text-neutral-900 text-xs font-semibold cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    disabled={isSavingEntity || !editingCourse.title.fr.trim()}
                    onClick={async () => {
                      setIsSavingEntity(true);
                      const ok = isCreatingCourse
                        ? await addCourse(editingCourse)
                        : await updateCourse(editingCourse);
                      setIsSavingEntity(false);
                      if (ok) {
                        setEditingCourse(null);
                        setIsCreatingCourse(false);
                      }
                    }}
                    className="px-5 py-2 bg-[#103B30] hover:bg-[#0A261E] text-white font-bold text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50"
                  >
                    {isSavingEntity
                      ? 'Synchronisation...'
                      : isCreatingCourse
                      ? 'Créer la formation'
                      : 'Enregistrer la formation'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* 7. PRODUITS & BOUTIQUE                                  */}
      {/* ======================================================== */}
      {activeTab === 'products' && (
        <div className="space-y-6 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold font-display text-[#103B30]">
                Boutique & Stocks ({products.length})
              </h2>
              <p className="text-xs text-[#525E58]">
                Gérez les pâtisseries et créations en vente directe.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsCreatingProduct(true);
                setEditingProduct({
                  id: 'prod-' + Date.now(),
                  name: {
                    fr: '',
                    ar: '',
                    en: '',
                  },
                  description: {
                    fr: 'Préparé fraîchement avec ingrédients de premier choix.',
                    ar: 'محضر طازجاً بمكونات فاخرة.',
                    en: 'Freshly prepared with prime ingredients.',
                  },
                  priceDZD: 1500,
                  category: 'pastry',
                  image: '/images/pastry_luxury_entremet_1794418831448.jpg',
                  stock: 10,
                  isPopular: true,
                });
              }}
              className="px-4 py-2 bg-[#103B30] hover:bg-[#0A261E] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Ajouter un produit</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b-2 border-[#103B30] text-[#103B30] font-bold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-2">Produit</th>
                  <th className="py-3 px-2">Catégorie</th>
                  <th className="py-3 px-2">Prix DZD</th>
                  <th className="py-3 px-2">Stock Disponible</th>
                  <th className="py-3 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {products.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-neutral-400 italic">
                      Aucun produit enregistré.
                    </td>
                  </tr>
                )}
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-neutral-50/60 transition-colors">
                    <td className="py-3.5 px-2 font-bold text-neutral-900">
                      {p.name[language] || p.name.fr}
                    </td>
                    <td className="py-3.5 px-2 uppercase font-mono text-[11px] text-neutral-500">
                      {p.category}
                    </td>
                    <td className="py-3.5 px-2 font-mono font-bold text-[#8E7132]">
                      {p.priceDZD} {t('dzd')}
                    </td>
                    <td className="py-3.5 px-2">
                      <input
                        type="number"
                        min={0}
                        value={p.stock}
                        onChange={(e) => updateProduct({ ...p, stock: Math.max(0, Number(e.target.value)) })}
                        className="w-16 py-1 px-1 bg-white border-b border-neutral-300 font-mono text-center font-bold"
                      />
                    </td>
                    <td className="py-3.5 px-2 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setIsCreatingProduct(false);
                            setEditingProduct(p);
                          }}
                          className="text-[#103B30] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>Modifier</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDeleteEntity({
                              type: 'product',
                              id: p.id,
                              label: `le produit "${p.name.fr}"`,
                            })
                          }
                          className="text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                          title="Supprimer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Create / Edit Product Modal */}
          {editingProduct && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-black/30 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white text-[#10241E] w-full max-w-lg p-6 space-y-4 shadow-xl">
                <div className="flex justify-between items-center pb-2 border-b border-neutral-200">
                  <h3 className="text-base font-bold font-display text-[#103B30]">
                    {isCreatingProduct ? 'Ajouter un produit' : 'Modifier le produit'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProduct(null);
                      setIsCreatingProduct(false);
                    }}
                    className="text-neutral-400 hover:text-neutral-800 text-lg cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-neutral-600 font-semibold mb-1">Nom (FR) *</label>
                    <input
                      type="text"
                      placeholder="Ex: Entremet Chocolat Noisette"
                      value={editingProduct.name.fr}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEditingProduct({
                          ...editingProduct,
                          name: isCreatingProduct
                            ? { fr: val, ar: val, en: val }
                            : { ...editingProduct.name, fr: val },
                        });
                      }}
                      className="w-full bg-white border-b border-neutral-300 py-1.5 text-neutral-900 focus:outline-none focus:border-[#103B30]"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-neutral-600 font-semibold mb-1">Catégorie</label>
                      <select
                        value={editingProduct.category}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            category: e.target.value as Product['category'],
                          })
                        }
                        className="w-full bg-white border-b border-neutral-300 py-1.5 text-neutral-900 focus:outline-none focus:border-[#103B30]"
                      >
                        <option value="pastry">Pâtisserie</option>
                        <option value="cake">Gâteaux</option>
                        <option value="traditional">Traditionnel</option>
                        <option value="pizza">Salé / Pizza</option>
                        <option value="gift">Coffret</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-neutral-600 font-semibold mb-1">Prix DZD</label>
                      <input
                        type="number"
                        value={editingProduct.priceDZD}
                        onChange={(e) => setEditingProduct({ ...editingProduct, priceDZD: Number(e.target.value) })}
                        className="w-full bg-white border-b border-neutral-300 py-1.5 font-mono text-neutral-900 focus:outline-none focus:border-[#103B30]"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-600 font-semibold mb-1">Stock disponible</label>
                      <input
                        type="number"
                        value={editingProduct.stock}
                        onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
                        className="w-full bg-white border-b border-neutral-300 py-1.5 font-mono text-neutral-900 focus:outline-none focus:border-[#103B30]"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProduct(null);
                      setIsCreatingProduct(false);
                    }}
                    disabled={isSavingEntity}
                    className="px-4 py-2 text-neutral-600 hover:text-neutral-900 text-xs font-semibold cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    disabled={isSavingEntity || !editingProduct.name.fr.trim()}
                    onClick={async () => {
                      setIsSavingEntity(true);
                      const ok = isCreatingProduct
                        ? await addProduct(editingProduct)
                        : await updateProduct(editingProduct);
                      setIsSavingEntity(false);
                      if (ok) {
                        setEditingProduct(null);
                        setIsCreatingProduct(false);
                      }
                    }}
                    className="px-5 py-2 bg-[#103B30] hover:bg-[#0A261E] text-white font-bold text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50"
                  >
                    {isSavingEntity ? 'Synchronisation...' : isCreatingProduct ? 'Créer le produit' : 'Enregistrer'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* 7.5 ANNONCES OFFICIELLES                                 */}
      {/* ======================================================== */}
      {activeTab === 'announcements' && (
        <div className="space-y-6 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold font-display text-[#103B30]">
                Gestion des Annonces ({announcements.length})
              </h2>
              <p className="text-xs text-[#525E58]">
                Affichées sur la page d&apos;accueil juste après la section Histoire, avec les deux bonshommes animés.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsCreatingAnnouncement(true);
                setEditingAnnouncement({
                  id: 'ann-' + Date.now(),
                  title: '',
                  image: '',
                  link: '',
                  active: true,
                  createdAt: new Date().toISOString(),
                });
              }}
              className="px-4 py-2 bg-[#103B30] hover:bg-[#0A261E] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
            >
              <Plus className="w-4 h-4 text-[#B99A53]" />
              <span>Ajouter une annonce</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b-2 border-[#103B30]/20 text-[10px] uppercase tracking-wider text-[#525E58] font-bold">
                <tr>
                  <th className="py-3 pr-4">Annonce</th>
                  <th className="py-3 px-4">Lien</th>
                  <th className="py-3 px-4">Statut</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 pl-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {announcements.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-[#525E58]">
                      Aucune annonce publiée. Cliquez sur « Ajouter une annonce » pour en créer une.
                    </td>
                  </tr>
                ) : (
                  announcements.map((ann) => (
                    <tr key={ann.id} className="hover:bg-neutral-50 transition-colors">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3">
                          {ann.image ? (
                            <img
                              src={ann.image}
                              alt={ann.title}
                              referrerPolicy="no-referrer"
                              className="w-16 h-11 object-cover bg-neutral-100 shrink-0"
                            />
                          ) : (
                            <div className="w-16 h-11 bg-[#103B30]/10 text-[#103B30] flex items-center justify-center shrink-0">
                              <Megaphone className="w-4 h-4" />
                            </div>
                          )}
                          <span className="font-semibold text-[#103B30] max-w-[260px] line-clamp-2">
                            {ann.title}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        {ann.link ? (
                          <a
                            href={ann.link}
                            target={/^https?:\/\//i.test(ann.link) ? '_blank' : undefined}
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#8E7132] hover:underline max-w-[220px] truncate"
                          >
                            <span className="truncate">{ann.link}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        ) : (
                          <span className="text-neutral-400">Aucun lien</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={async () => {
                            await updateAnnouncement({ ...ann, active: !ann.active });
                          }}
                          className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider cursor-pointer ${
                            ann.active !== false
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-neutral-100 text-neutral-500'
                          }`}
                        >
                          {ann.active !== false ? 'Publiée' : 'Masquée'}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-[#525E58] whitespace-nowrap">
                        {new Date(ann.createdAt).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="py-3 pl-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setIsCreatingAnnouncement(false);
                              setEditingAnnouncement(ann);
                            }}
                            className="p-1.5 text-[#103B30] hover:text-[#8E7132] cursor-pointer"
                            title="Modifier l'annonce"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDeleteEntity({
                                type: 'announcement',
                                id: ann.id,
                                label: `l'annonce « ${ann.title} »`,
                              })
                            }
                            className="p-1.5 text-red-600 hover:text-red-800 cursor-pointer"
                            title="Supprimer l'annonce"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {editingAnnouncement && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-black/30 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white text-[#10241E] w-full max-w-lg p-6 space-y-5 shadow-xl">
                <div className="flex justify-between items-center pb-2 border-b border-neutral-200">
                  <h3 className="text-base font-bold font-display text-[#103B30]">
                    {isCreatingAnnouncement ? 'Ajouter une annonce' : "Modifier l'annonce"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAnnouncement(null);
                      setIsCreatingAnnouncement(false);
                    }}
                    className="text-neutral-400 hover:text-neutral-800 text-lg cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#525E58] mb-1">
                      Titre de l&apos;annonce *
                    </label>
                    <input
                      type="text"
                      value={editingAnnouncement.title}
                      onChange={(e) =>
                        setEditingAnnouncement({ ...editingAnnouncement, title: e.target.value })
                      }
                      placeholder="Ex: Ouverture des inscriptions session Printemps 2027"
                      className="w-full px-3 py-2 border border-neutral-300 text-xs focus:border-[#103B30] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#525E58]">
                      Image de l&apos;annonce (URL ou fichier)
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={editingAnnouncement.image}
                        onChange={(e) =>
                          setEditingAnnouncement({ ...editingAnnouncement, image: e.target.value })
                        }
                        placeholder="https://... ou importez un fichier"
                        className="flex-1 px-3 py-2 border border-neutral-300 text-xs focus:border-[#103B30] focus:outline-none"
                      />
                      <label className="px-3 py-2 bg-[#F6F4ED] border border-[#103B30]/25 hover:border-[#103B30] text-[#103B30] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Importer</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            handleImageFileUpload(file, (dataUrl) => {
                              setEditingAnnouncement((prev) =>
                                prev ? { ...prev, image: dataUrl } : prev
                              );
                            });
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </div>
                    {editingAnnouncement.image && (
                      <div className="aspect-[16/9] max-h-40 w-full bg-neutral-100 overflow-hidden border border-neutral-200">
                        <img
                          src={editingAnnouncement.image}
                          alt="Aperçu annonce"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#525E58] mb-1">
                      Lien à suivre (URL)
                    </label>
                    <input
                      type="url"
                      value={editingAnnouncement.link}
                      onChange={(e) =>
                        setEditingAnnouncement({ ...editingAnnouncement, link: e.target.value })
                      }
                      placeholder="https://..."
                      className="w-full px-3 py-2 border border-neutral-300 text-xs focus:border-[#103B30] focus:outline-none"
                    />
                  </div>

                  <label className="inline-flex items-center gap-2 text-xs text-[#10241E] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingAnnouncement.active !== false}
                      onChange={(e) =>
                        setEditingAnnouncement({ ...editingAnnouncement, active: e.target.checked })
                      }
                      className="accent-[#103B30]"
                    />
                    <span className="font-semibold">Publiée sur la page d&apos;accueil</span>
                  </label>
                </div>

                <div className="pt-3 flex justify-end gap-3 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAnnouncement(null);
                      setIsCreatingAnnouncement(false);
                    }}
                    className="px-4 py-2 text-neutral-600 hover:text-neutral-900 text-xs font-semibold cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    disabled={isSavingEntity || !editingAnnouncement.title.trim()}
                    onClick={async () => {
                      setIsSavingEntity(true);
                      const clean: Announcement = {
                        ...editingAnnouncement,
                        title: editingAnnouncement.title.trim(),
                        image: editingAnnouncement.image.trim(),
                        link: editingAnnouncement.link.trim(),
                      };
                      const ok = isCreatingAnnouncement
                        ? await addAnnouncement(clean)
                        : await updateAnnouncement(clean);
                      setIsSavingEntity(false);
                      if (ok) {
                        setEditingAnnouncement(null);
                        setIsCreatingAnnouncement(false);
                      }
                    }}
                    className="px-5 py-2 bg-[#103B30] hover:bg-[#0A261E] text-white font-bold text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50"
                  >
                    {isSavingEntity
                      ? 'Synchronisation...'
                      : isCreatingAnnouncement
                      ? "Publier l'annonce"
                      : 'Enregistrer'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* 8. GALERIE ÉTUDIANTS                                    */}
      {/* ======================================================== */}
      {activeTab === 'gallery' && (
        <div className="space-y-6 pt-2">
          <div>
            <h2 className="text-xl font-bold font-display text-[#103B30]">
              Galerie des Réalisations des Étudiants ({gallery.length})
            </h2>
            <p className="text-xs text-[#525E58]">
              Photos des chefs d'œuvres réalisés durant les ateliers pratiques à Mostaganem.
            </p>
          </div>

          {/* Quick add photo line */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end pb-4 border-b border-neutral-200 text-xs">
            <div>
              <label className="block text-neutral-600 mb-1">Titre de la photo</label>
              <input
                type="text"
                placeholder="Ex: Tarte au citron meringuée"
                value={newGalleryTitle}
                onChange={(e) => setNewGalleryTitle(e.target.value)}
                className="w-full py-1.5 border-b border-neutral-300 bg-white"
              />
            </div>
            <div>
              <label className="block text-neutral-600 mb-1">Promotion / Étudiant</label>
              <input
                type="text"
                placeholder="Ex: Atelier Pâtisserie 2027"
                value={newGalleryStudent}
                onChange={(e) => setNewGalleryStudent(e.target.value)}
                className="w-full py-1.5 border-b border-neutral-300 bg-white"
              />
            </div>
            <div>
              <label className="block text-neutral-600 mb-1">Catégorie</label>
              <select
                value={newGalleryCategory}
                onChange={(e) => setNewGalleryCategory(e.target.value as any)}
                className="w-full py-1.5 border-b border-neutral-300 bg-white"
              >
                <option value="pastry">Pâtisserie</option>
                <option value="pizza">Pizza</option>
                <option value="culinary">Cuisine</option>
                <option value="hair">Coiffure & Barber</option>
                <option value="it">Informatique</option>
              </select>
            </div>
            <div>
              <button
                onClick={() => {
                  if (!newGalleryTitle.trim()) return;
                  addGalleryItem({
                    id: 'gal-' + Date.now(),
                    title: {
                      fr: newGalleryTitle,
                      ar: newGalleryTitle,
                      en: newGalleryTitle,
                    },
                    category: newGalleryCategory,
                    image: newGalleryImage,
                    studentName: newGalleryStudent || 'Promotion Chef Benzaza',
                  });
                  setNewGalleryTitle('');
                  setNewGalleryStudent('');
                }}
                className="w-full py-2 bg-[#103B30] hover:bg-[#0A261E] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Ajouter à la galerie
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {gallery.map((g) => (
              <div key={g.id} className="space-y-1.5 group">
                <img
                  src={g.image}
                  alt={g.title.fr}
                  referrerPolicy="no-referrer"
                  className="w-full h-36 object-cover bg-neutral-100"
                />
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <strong className="block font-semibold text-neutral-900 truncate">
                      {g.title.fr}
                    </strong>
                    <span className="text-[10px] text-neutral-500 uppercase">{g.category}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmDeleteEntity({
                        type: 'gallery',
                        id: g.id,
                        label: `la photo "${g.title.fr}"`,
                      })
                    }
                    className="text-neutral-400 hover:text-red-600 p-1 cursor-pointer"
                    title="Supprimer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 9. MESSAGES DE CONTACT                                  */}
      {/* ======================================================== */}
      {activeTab === 'messages' && (
        <div className="space-y-6 pt-2">
          <div>
            <h2 className="text-xl font-bold font-display text-[#103B30]">
              Messages & Demandes Reçues ({messages.length})
            </h2>
            <p className="text-xs text-[#525E58]">
              Questions et demandes d'information envoyées depuis le site.
            </p>
          </div>

          <div className="divide-y divide-neutral-200">
            {messages.map((msg) => (
              <div key={msg.id} className="py-4 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-neutral-900">
                      {msg.subject}
                    </h3>
                    <p className="text-xs text-neutral-500">
                      De : <strong className="text-neutral-800">{msg.fullName}</strong> · Téléphone : <span className="font-mono text-neutral-800">{msg.phone}</span> {msg.email && `· Email : ${msg.email}`}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateMessageStatus(msg.id, msg.status === 'unread' ? 'read' : 'unread')}
                      className="text-xs text-[#103B30] hover:underline font-semibold"
                    >
                      {msg.status === 'unread' ? 'Marquer comme lu' : 'Marquer non-lu'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDeleteEntity({
                          type: 'message',
                          id: msg.id,
                          label: `le message "${msg.subject}"`,
                        })
                      }
                      className="text-neutral-400 hover:text-red-600 cursor-pointer"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="text-xs text-neutral-700 leading-relaxed italic">
                  "{msg.message}"
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 10. PARAMÈTRES ÉCOLE                                    */}
      {/* ======================================================== */}
      {activeTab === 'settings' && (
        <div className="space-y-6 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold font-display text-[#103B30]">
                Coordonnées & Paramètres Officiels de l'École
              </h2>
              <p className="text-xs text-[#525E58]">
                Ces données sont reflétées partout sur le site public et dans le pied de page.
              </p>
            </div>

            <button
              onClick={() => updateSettings(localSettings)}
              className="px-5 py-2.5 bg-[#103B30] hover:bg-[#0A261E] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{t('saveChanges')}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs pt-2">
            <div>
              <label className="block text-neutral-700 font-semibold mb-1">Nom de l'établissement</label>
              <input
                type="text"
                value={localSettings.schoolName}
                onChange={(e) => setLocalSettings({ ...localSettings, schoolName: e.target.value })}
                className="w-full py-2 bg-white border-b-2 border-neutral-300 text-neutral-900 focus:outline-none focus:border-[#103B30]"
              />
            </div>

            <div>
              <label className="block text-neutral-700 font-semibold mb-1">Adresse à Mostaganem</label>
              <input
                type="text"
                value={localSettings.address}
                onChange={(e) => setLocalSettings({ ...localSettings, address: e.target.value })}
                className="w-full py-2 bg-white border-b-2 border-neutral-300 text-neutral-900 focus:outline-none focus:border-[#103B30]"
              />
            </div>

            <div>
              <label className="block text-neutral-700 font-semibold mb-1">Téléphone Principal</label>
              <input
                type="text"
                value={localSettings.phone}
                onChange={(e) => setLocalSettings({ ...localSettings, phone: e.target.value })}
                className="w-full py-2 bg-white border-b-2 border-neutral-300 text-neutral-900 font-mono focus:outline-none focus:border-[#103B30]"
              />
            </div>

            <div>
              <label className="block text-neutral-700 font-semibold mb-1">Numéro WhatsApp Officiel</label>
              <input
                type="text"
                value={localSettings.whatsapp}
                onChange={(e) => setLocalSettings({ ...localSettings, whatsapp: e.target.value })}
                className="w-full py-2 bg-white border-b-2 border-neutral-300 text-neutral-900 font-mono focus:outline-none focus:border-[#103B30]"
              />
            </div>

            <div>
              <label className="block text-neutral-700 font-semibold mb-1">Email de contact</label>
              <input
                type="email"
                value={localSettings.email}
                onChange={(e) => setLocalSettings({ ...localSettings, email: e.target.value })}
                className="w-full py-2 bg-white border-b-2 border-neutral-300 text-neutral-900 focus:outline-none focus:border-[#103B30]"
              />
            </div>

            <div>
              <label className="block text-neutral-700 font-semibold mb-1">Frais de livraison standard (Mostaganem)</label>
              <input
                type="number"
                value={localSettings.standardDeliveryFee}
                onChange={(e) => setLocalSettings({ ...localSettings, standardDeliveryFee: Number(e.target.value) })}
                className="w-full py-2 bg-white border-b-2 border-neutral-300 text-neutral-900 font-mono focus:outline-none focus:border-[#103B30]"
              />
            </div>

            {/* Supabase 2-Way Realtime Sync Configuration */}
            <div className="col-span-1 sm:col-span-2 pt-6 border-t border-neutral-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#103B30] flex items-center gap-2">
                    <Cloud className="w-4 h-4 text-[#8E7132]" />
                    <span>Synchronisation Cloud Supabase (Temps Réel Bidirectionnel)</span>
                  </h3>
                  <p className="text-xs text-[#525E58] mt-0.5">
                    Modifiez vos données sur Supabase ou dans cette interface : les modifications se reflètent instantanément des deux côtés.
                  </p>
                </div>

                {isSupabaseActive ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
                    <CheckCircle className="w-3.5 h-3.5" /> Synchronisation Active en Direct
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 bg-amber-50 px-2.5 py-1 rounded">
                    En attente de connexion Supabase
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-700 font-semibold mb-1">URL du Projet Supabase</label>
                  <input
                    type="text"
                    placeholder="https://votre-projet.supabase.co"
                    value={supabaseUrlInput}
                    onChange={(e) => setSupabaseUrlInput(e.target.value)}
                    className="w-full py-2 bg-white border-b-2 border-neutral-300 text-neutral-900 font-mono text-xs focus:outline-none focus:border-[#103B30]"
                  />
                </div>

                <div>
                  <label className="block text-neutral-700 font-semibold mb-1">Publishable key (sb_publishable_...)</label>
                  <div className="relative">
                    <input
                      type={showSupabaseKey ? 'text' : 'password'}
                      placeholder="sb_publishable_..."
                      value={supabaseKeyInput}
                      onChange={(e) => setSupabaseKeyInput(e.target.value)}
                      className="w-full py-2 pr-9 bg-white border-b-2 border-neutral-300 text-neutral-900 font-mono text-xs focus:outline-none focus:border-[#103B30]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSupabaseKey(!showSupabaseKey)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-800 cursor-pointer"
                      title={showSupabaseKey ? 'Masquer la clé' : 'Afficher la clé'}
                    >
                      {showSupabaseKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {renderSupabaseKeyBadge()}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleSaveAndTestSupabase}
                  disabled={isTestingSupabase}
                  className="px-4 py-2 bg-[#103B30] hover:bg-[#0A261E] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isTestingSupabase ? 'animate-spin' : ''}`} />
                  <span>{isTestingSupabase ? 'Vérification...' : 'Connecter & Activer le temps réel'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleClearSupabase}
                  className="px-4 py-2 border border-red-300 hover:bg-red-50 text-red-700 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Effacer la clé
                </button>

                <button
                  type="button"
                  onClick={handleSyncAll}
                  disabled={isSyncingSupabase}
                  className="px-4 py-2 bg-[#8E7132] hover:bg-[#725925] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Cloud className="w-3.5 h-3.5" />
                  <span>{isSyncingSupabase ? 'Synchronisation...' : 'Pousser toutes les données vers Supabase'}</span>
                </button>
              </div>

              {supabaseStatusMsg && (
                <div
                  className={`p-3 text-xs font-medium rounded ${
                    supabaseStatusMsg.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800'
                      : 'bg-red-50 text-red-800'
                  }`}
                >
                  {supabaseStatusMsg.text}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 11. STATISTIQUES GLOBALES                               */}
      {/* ======================================================== */}
      {activeTab === 'overview' && (
        <div className="space-y-8 pt-2">
          <div>
            <h2 className="text-xl font-bold font-display text-[#103B30]">
              Vue d'ensemble de l'Activité
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#525E58] block">
                {t('metricTotalRevenue')}
              </span>
              <strong className="text-3xl font-bold font-mono text-[#8E7132] tabular-nums block mt-1">
                {totalRevenue.toLocaleString()} {t('dzd')}
              </strong>
              <span className="text-[11px] text-[#525E58]/70">Formations & Boutique</span>
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#525E58] block">
                {t('metricRegistrations')}
              </span>
              <strong className="text-3xl font-bold font-mono text-[#103B30] tabular-nums block mt-1">
                {registrations.length}
              </strong>
              <span className="text-[11px] text-[#8E7132] font-semibold">
                {registrations.filter((r) => r.status === 'pending').length} dossiers en attente
              </span>
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#525E58] block">
                {t('metricOrders')}
              </span>
              <strong className="text-3xl font-bold font-mono text-[#103B30] tabular-nums block mt-1">
                {orders.length}
              </strong>
              <span className="text-[11px] text-[#525E58]/70">
                Total : {totalStoreRevenue} {t('dzd')}
              </span>
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#525E58] block">
                {t('metricAppointments')}
              </span>
              <strong className="text-3xl font-bold font-mono text-[#103B30] tabular-nums block mt-1">
                {appointments.length}
              </strong>
              <span className="text-[11px] text-[#525E58]/70">
                Salon & Barbershop
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Shared In-App Delete Confirmation Modal (replaces blocked window.confirm) */}
      {confirmDeleteEntity && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/30 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white text-[#10241E] w-full max-w-md p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-center pb-2 border-b border-neutral-200">
              <h3 className="text-base font-bold font-display text-red-700">
                Confirmer la suppression
              </h3>
              <button
                type="button"
                onClick={() => setConfirmDeleteEntity(null)}
                disabled={isDeletingEntity}
                className="text-neutral-400 hover:text-neutral-800 text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-neutral-700 leading-relaxed">
              Voulez-vous vraiment supprimer définitivement{' '}
              <strong className="text-neutral-900">{confirmDeleteEntity.label}</strong> ?
              Cette suppression sera immédiatement envoyée à Supabase.
            </p>

            <div className="pt-3 flex justify-end gap-3 border-t border-neutral-100">
              <button
                type="button"
                onClick={() => setConfirmDeleteEntity(null)}
                disabled={isDeletingEntity}
                className="px-4 py-2 text-neutral-600 hover:text-neutral-900 text-xs font-semibold cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="button"
                disabled={isDeletingEntity}
                onClick={async () => {
                  setIsDeletingEntity(true);
                  const { type, id } = confirmDeleteEntity;
                  if (type === 'registration') await deleteRegistration(id);
                  else if (type === 'order') await deleteOrder(id);
                  else if (type === 'appointment') await deleteAppointment(id);
                  else if (type === 'course') await deleteCourse(id);
                  else if (type === 'product') await deleteProduct(id);
                  else if (type === 'announcement') await deleteAnnouncement(id);
                  else if (type === 'gallery') await deleteGalleryItem(id);
                  else if (type === 'message') await deleteMessage(id);
                  setIsDeletingEntity(false);
                  setConfirmDeleteEntity(null);
                }}
                className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isDeletingEntity ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Suppression...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Supprimer définitivement</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Registration Dossier Detail Modal */}
      {viewingRegistration && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/30 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white text-[#10241E] w-full max-w-2xl p-6 space-y-5 shadow-xl">
            <div className="flex justify-between items-start pb-3 border-b border-[#103B30]/20">
              <div>
                <span className="text-[11px] font-mono font-bold text-[#8E7132] uppercase tracking-wider">
                  {viewingRegistration.registrationCode}
                </span>
                <h3 className="text-lg font-bold font-display text-[#103B30] mt-0.5">
                  Fiche d&apos;Inscription Complète
                </h3>
                <span className="text-[11px] text-neutral-400">
                  Enregistrée le{' '}
                  {viewingRegistration.createdAt
                    ? new Date(viewingRegistration.createdAt).toLocaleString('fr-FR')
                    : '—'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setViewingRegistration(null)}
                className="text-neutral-400 hover:text-neutral-800 text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E7132] border-b border-neutral-100 pb-1 mb-3">
                  1. Informations Personnelles
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 block">Nom</span>
                    <strong className="text-neutral-900">{viewingRegistration.lastName || '—'}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 block">Prénom</span>
                    <strong className="text-neutral-900">{viewingRegistration.firstName || '—'}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 block">Nom complet</span>
                    <strong className="text-neutral-900">
                      {viewingRegistration.fullName ||
                        `${viewingRegistration.lastName || ''} ${viewingRegistration.firstName || ''}`.trim() ||
                        '—'}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 block">Date et lieu de naissance</span>
                    <strong className="text-neutral-900">
                      {viewingRegistration.birthDetails || viewingRegistration.dateOfBirth || '—'}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 block">N° Carte Nationale (CIN)</span>
                    <strong className="text-neutral-900 font-mono">{viewingRegistration.cin || '—'}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 block">Situation familiale</span>
                    <strong className="text-neutral-900">{viewingRegistration.familyStatus || '—'}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 block">Profession</span>
                    <strong className="text-neutral-900">{viewingRegistration.profession || '—'}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 block">Niveau scolaire</span>
                    <strong className="text-neutral-900">{viewingRegistration.educationLevel || '—'}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 block">Téléphone principal</span>
                    <strong className="text-neutral-900 font-mono">{viewingRegistration.phone || '—'}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 block">Deuxième téléphone</span>
                    <strong className="text-neutral-900 font-mono">
                      {viewingRegistration.secondaryPhone || '—'}
                    </strong>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-[10px] uppercase text-neutral-400 block">E-mail</span>
                    <strong className="text-neutral-900">{viewingRegistration.email || '—'}</strong>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-[10px] uppercase text-neutral-400 block">Adresse complète</span>
                    <strong className="text-neutral-900">{viewingRegistration.fullAddress || '—'}</strong>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E7132] border-b border-neutral-100 pb-1 mb-3">
                  2. Formation & Diplôme
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <span className="text-[10px] uppercase text-neutral-400 block">Spécialité souhaitée</span>
                    <strong className="text-[#103B30]">{viewingRegistration.courseTitle || '—'}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 block">Type de diplôme</span>
                    <strong className="text-neutral-900">
                      {viewingRegistration.diplomaType === 'cfpa'
                        ? 'Diplôme État CFPA'
                        : viewingRegistration.diplomaType === 'school'
                        ? 'École Chef Benzaza'
                        : 'Standard'}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 block">Créneau préféré</span>
                    <strong className="text-neutral-900">
                      {viewingRegistration.preferredSchedule || '—'}
                    </strong>
                  </div>
                  {viewingRegistration.message && (
                    <div className="sm:col-span-2">
                      <span className="text-[10px] uppercase text-neutral-400 block">Message</span>
                      <p className="text-neutral-800 mt-0.5">{viewingRegistration.message}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-3 flex items-center justify-between border-t border-neutral-100">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-neutral-500">Statut :</span>
                <select
                  value={viewingRegistration.status}
                  onChange={(e) => {
                    const nextStatus = e.target.value as Registration['status'];
                    updateRegistrationStatus(viewingRegistration.id, nextStatus);
                    setViewingRegistration((prev) => (prev ? { ...prev, status: nextStatus } : null));
                  }}
                  className="text-xs font-semibold py-1 px-2 border-b border-[#103B30] bg-white cursor-pointer"
                >
                  <option value="pending">En attente</option>
                  <option value="contacted">Contacté</option>
                  <option value="confirmed">Confirmé</option>
                  <option value="cancelled">Annulé</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() => setViewingRegistration(null)}
                className="px-5 py-2 bg-[#103B30] hover:bg-[#0A261E] text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Order Detail Modal */}
      {viewingOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/30 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white text-[#10241E] w-full max-w-xl p-6 space-y-5 shadow-xl">
            <div className="flex justify-between items-start pb-3 border-b border-[#103B30]/20">
              <div>
                <span className="text-[11px] font-mono font-bold text-[#8E7132] uppercase tracking-wider">
                  {viewingOrder.orderCode}
                </span>
                <h3 className="text-lg font-bold font-display text-[#103B30] mt-0.5">
                  Détail de la Commande
                </h3>
                <span className="text-[11px] text-neutral-400">
                  Passée le{' '}
                  {viewingOrder.createdAt
                    ? new Date(viewingOrder.createdAt).toLocaleString('fr-FR')
                    : '—'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setViewingOrder(null)}
                className="text-neutral-400 hover:text-neutral-800 text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="text-[10px] uppercase text-neutral-400 block">Client</span>
                  <strong className="text-neutral-900">{viewingOrder.customerName}</strong>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-neutral-400 block">Téléphone</span>
                  <strong className="text-neutral-900 font-mono">{viewingOrder.customerPhone}</strong>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-neutral-400 block">Mode de réception</span>
                  <strong className="text-neutral-900">
                    {viewingOrder.deliveryType === 'delivery'
                      ? 'Livraison à domicile'
                      : 'Retrait à l’École'}
                  </strong>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-neutral-400 block">Paiement</span>
                  <strong className="text-neutral-900">
                    {viewingOrder.paymentMethod === 'cod'
                      ? 'Espèces à la livraison'
                      : 'Espèces au retrait'}
                  </strong>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-[10px] uppercase text-neutral-400 block">Adresse / Commune</span>
                  <strong className="text-neutral-900">
                    {[viewingOrder.address, viewingOrder.commune, viewingOrder.wilaya]
                      .filter(Boolean)
                      .join(', ') || '—'}
                  </strong>
                </div>
                {viewingOrder.notes && (
                  <div className="sm:col-span-2">
                    <span className="text-[10px] uppercase text-neutral-400 block">
                      Instructions de livraison
                    </span>
                    <p className="text-neutral-800 mt-0.5">{viewingOrder.notes}</p>
                  </div>
                )}
              </div>

              <div className="border-t border-neutral-100 pt-3 space-y-2">
                <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E7132]">
                  Articles commandés
                </h4>
                {viewingOrder.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between items-center gap-2 py-1 border-b border-neutral-50">
                    <span className="text-neutral-800">
                      <strong className="font-mono">{it.quantity}x</strong> {it.name}
                    </span>
                    <span className="font-mono text-neutral-700">
                      {it.unitPrice * it.quantity} {t('dzd')}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between text-neutral-500 pt-1">
                  <span>Sous-total</span>
                  <span className="font-mono">{viewingOrder.subtotal} {t('dzd')}</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>Frais de livraison</span>
                  <span className="font-mono">
                    {viewingOrder.deliveryFee === 0
                      ? 'Gratuit'
                      : `${viewingOrder.deliveryFee} ${t('dzd')}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#103B30] pt-2 border-t border-neutral-200">
                  <span>Total</span>
                  <span className="font-mono">{viewingOrder.total} {t('dzd')}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 flex items-center justify-between border-t border-neutral-100">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-neutral-500">Statut :</span>
                <select
                  value={viewingOrder.status}
                  onChange={(e) => {
                    const nextStatus = e.target.value as Order['status'];
                    updateOrderStatus(viewingOrder.id, nextStatus);
                    setViewingOrder((prev) => (prev ? { ...prev, status: nextStatus } : null));
                  }}
                  className="text-xs font-semibold py-1 px-2 border-b border-[#103B30] bg-white cursor-pointer"
                >
                  <option value="pending">En attente</option>
                  <option value="preparing">En préparation</option>
                  <option value="in_delivery">En livraison</option>
                  <option value="delivered">Livré</option>
                  <option value="cancelled">Annulé</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() => setViewingOrder(null)}
                className="px-5 py-2 bg-[#103B30] hover:bg-[#0A261E] text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
