import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  CheckCircle,
  ExternalLink,
  GraduationCap,
  Award,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';

export const ContactView: React.FC = () => {
  const { settings, addRegistration, courses, t, language, isRtl } = useApp();

  // Inscription École Chef Benzaza state
  const [regDiplomaType, setRegDiplomaType] = useState<'school' | null>(null);
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [birthDetails, setBirthDetails] = useState('');
  const [cin, setCin] = useState('');
  const [familyStatus, setFamilyStatus] = useState('Célibataire');
  const [regEmail, setRegEmail] = useState('');
  const [profession, setProfession] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [secondaryPhone, setSecondaryPhone] = useState('');
  const [fullAddress, setFullAddress] = useState('');
  const [educationLevel, setEducationLevel] = useState('');
  const [regCourseId, setRegCourseId] = useState(courses[0]?.id || '');
  const [regError, setRegError] = useState('');
  const [regSuccessCode, setRegSuccessCode] = useState<string | null>(null);

  const handleRegistrationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    if (!lastName.trim() || !firstName.trim() || !regPhone.trim() || !cin.trim() || !birthDetails.trim() || !profession.trim() || !fullAddress.trim() || !educationLevel.trim()) {
      setRegError(
        language === 'ar'
          ? 'يرجى ملء جميع الحقول الإجبارية.'
          : 'Veuillez remplir tous les champs obligatoires du formulaire.'
      );
      return;
    }

    const selectedCourse = courses.find((c) => c.id === regCourseId) || courses[0];
    const courseTitle = selectedCourse
      ? selectedCourse.title[language] || selectedCourse.title.fr
      : 'Formation professionnelle';

    const newReg = addRegistration({
      courseId: regCourseId || courses[0]?.id || 'general',
      courseTitle,
      lastName: lastName.trim(),
      firstName: firstName.trim(),
      birthDetails: birthDetails.trim(),
      cin: cin.trim(),
      familyStatus: familyStatus.trim(),
      email: regEmail.trim() || undefined,
      profession: profession.trim(),
      phone: regPhone.trim(),
      secondaryPhone: secondaryPhone.trim() || undefined,
      fullAddress: fullAddress.trim(),
      educationLevel: educationLevel.trim(),
      diplomaType: 'school',
    });

    setRegSuccessCode(newReg.registrationCode);
    setLastName('');
    setFirstName('');
    setBirthDetails('');
    setCin('');
    setFamilyStatus('Célibataire');
    setRegEmail('');
    setProfession('');
    setRegPhone('');
    setSecondaryPhone('');
    setFullAddress('');
    setEducationLevel('');
  };

  const handleCfpaClick = () => {
    window.location.href = 'https://takwin.dz/Offersinscription?wilaya=27&code=PDHNY&niveau=3AS';
  };

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    `${settings.address}, ${settings.city}, Algérie`
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="text-xs font-bold uppercase tracking-widest text-[#063B2E]">
          Accès & Renseignements
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold text-[#062B22] font-display text-balance">
          {t('contactTitle')}
        </h1>
        <p className="text-sm text-[#5C6660] leading-relaxed">
          {t('contactSubtitle')}
        </p>
      </div>

      {/* DIPLOMA SELECTION & INTERNAL FORM SECTION */}
      <section className="bg-gradient-to-br from-white via-[#FAF7F2] to-[#F5EEDB] rounded-2xl border-2 border-[#D6AD4F]/60 p-6 sm:p-10 lg:p-12 shadow-md transition-all duration-300 space-y-8">
        
        {regSuccessCode ? (
          <div className="bg-white p-8 rounded-xl border border-[#063B2E]/30 text-center space-y-5 max-w-2xl mx-auto shadow-sm animate-fade-in">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#063B2E] text-[#E5BD5B] flex items-center justify-center border-2 border-[#D6AD4F]">
              <CheckCircle className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-[#062B22] font-display">
                {t('registrationSuccessModalTitle')}
              </h3>
              <p className="text-xs sm:text-sm text-[#5C6660] leading-relaxed">
                Votre dossier d'inscription pour le diplôme de l'École Chef Benzaza a bien été enregistré. Notre équipe vous contactera rapidement pour finaliser votre dossier.
              </p>
              <div className="inline-block mt-2 p-3 bg-[#FAF7F2] border border-[#D6AD4F]/50 rounded-lg">
                <span className="text-[11px] uppercase tracking-wider text-[#5C6660] block mb-1">Code de suivi du dossier</span>
                <strong className="text-lg font-mono font-bold text-[#062B22] tracking-wider">{regSuccessCode}</strong>
              </div>
            </div>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => {
                  setRegSuccessCode(null);
                  setRegDiplomaType(null);
                }}
                className="px-6 py-3 bg-[#063B2E] hover:bg-[#042119] text-[#FAF6ED] border border-[#D6AD4F]/60 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors shadow-sm cursor-pointer"
              >
                Inscrire un autre candidat
              </button>
            </div>
          </div>
        ) : regDiplomaType === null ? (
          /* ================= STEP 1 : CHOIX DU DIPLÔME ================= */
          <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#063B2E] text-[#E5BD5B] text-xs font-bold uppercase tracking-wider border border-[#D6AD4F]/40">
                <GraduationCap className="w-4 h-4" />
                <span>Plateforme officielle & Académie</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#062B22] font-display">
                {t('chooseDiplomaTitle')}
              </h2>
              <p className="text-xs sm:text-sm text-[#5C6660] max-w-xl mx-auto leading-relaxed">
                {t('chooseDiplomaSubtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {/* CFPA Card -> Redirects to https://takwin.dz/Offersinscription */}
              <div
                onClick={handleCfpaClick}
                className="group relative bg-white p-6 sm:p-8 rounded-2xl border-2 border-[#E8DEC8] hover:border-blue-600 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-900 border border-blue-200 flex items-center justify-center font-bold">
                    <Award className="w-6 h-6 text-blue-800" />
                  </div>
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-blue-100 text-blue-900 border border-blue-200 mb-2">
                      Takwin.dz · Code : PDHNY
                    </span>
                    <h3 className="text-xl font-bold text-[#062B22] font-display group-hover:text-blue-700 transition-colors flex items-center gap-1.5">
                      <span>{t('diplomaCfpaTitle')}</span>
                      <ExternalLink className="w-4 h-4 text-blue-600" />
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C6660] mt-2 leading-relaxed">
                      {t('diplomaCfpaDesc')} Redirection vers takwin.dz (Wilaya : 27 Mostaganem · Établissement : École Chef Benzaza · Code : PDHNY).
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#F1ECE1] flex items-center justify-between text-xs font-bold uppercase tracking-wider text-blue-900">
                  <span>Accéder à takwin.dz</span>
                  <div className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                    {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </div>
                </div>
              </div>

              {/* School Card -> Opens Internal Form */}
              <div
                onClick={() => setRegDiplomaType('school')}
                className="group relative bg-white p-6 sm:p-8 rounded-2xl border-2 border-[#E8DEC8] hover:border-[#063B2E] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#063B2E]/10 text-[#063B2E] border border-[#D6AD4F]/50 flex items-center justify-center font-bold">
                    <GraduationCap className="w-6 h-6 text-[#063B2E]" />
                  </div>
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-[#D6AD4F]/20 text-[#8C6B28] border border-[#D6AD4F]/50 mb-2">
                      Excellence Privée & Pro
                    </span>
                    <h3 className="text-xl font-bold text-[#062B22] font-display group-hover:text-[#063B2E] transition-colors">
                      {t('diplomaSchoolTitle')}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C6660] mt-2 leading-relaxed">
                      {t('diplomaSchoolDesc')}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#F1ECE1] flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#063B2E]">
                  <span>Remplir le formulaire interne</span>
                  <div className="w-8 h-8 rounded-full bg-[#063B2E] text-[#E5BD5B] flex items-center justify-center transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                    {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ================= STEP 2 : FORMULAIRE PROFESSIONNEL (ÉCOLE CHEF BENZAZA) ================= */
          <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            
            {/* Top Navigation Bar for Step 2 */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-[#E8DEC8] shadow-2xs">
              <button
                type="button"
                onClick={() => {
                  setRegDiplomaType(null);
                  setRegError('');
                }}
                className="inline-flex items-center gap-2 text-xs font-bold text-[#063B2E] hover:text-[#8C6B28] transition-colors cursor-pointer"
              >
                {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                <span>{t('backToChoice')}</span>
              </button>

              <div className="flex items-center gap-2">
                <span className="text-xs text-[#5C6660]">{t('selectedDiplomaLabel')}</span>
                <span className="px-3 py-1 rounded-lg text-xs font-bold uppercase bg-[#063B2E] text-[#E5BD5B] border border-[#D6AD4F]/50">
                  {t('diplomaSchoolTitle')}
                </span>
              </div>
            </div>

            <form onSubmit={handleRegistrationSubmit} className="bg-white p-6 sm:p-10 rounded-2xl border border-[#E8DEC8] shadow-sm space-y-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#062B22] font-display">
                  Fiche d'Inscription Professionnelle — École Chef Benzaza
                </h3>
                <p className="text-xs sm:text-sm text-[#5C6660] mt-1">
                  Veuillez remplir soigneusement toutes les informations ci-dessous pour valider votre demande d'inscription.
                </p>
              </div>

              {/* INFORMATIONS PERSONNELLES */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#063B2E] border-b border-[#D6AD4F]/50 pb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#063B2E]"></span>
                  <span>1. Informations Personnelles (المعلومات الشخصية)</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#062B22] uppercase tracking-wider mb-1.5">
                      Nom (الاسم) *
                    </label>
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Ex: Benali"
                      className="w-full bg-[#FAF7F2] border border-[#E8DEC8] rounded-lg px-3.5 py-2.5 text-xs text-[#062B22] focus:outline-none focus:border-[#063B2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#062B22] uppercase tracking-wider mb-1.5">
                      Prénom (اللقب) *
                    </label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Ex: Amine"
                      className="w-full bg-[#FAF7F2] border border-[#E8DEC8] rounded-lg px-3.5 py-2.5 text-xs text-[#062B22] focus:outline-none focus:border-[#063B2E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#062B22] uppercase tracking-wider mb-1.5">
                      Date et lieu de naissance (تاريخ ومكان الميلاد) *
                    </label>
                    <input
                      type="text"
                      required
                      value={birthDetails}
                      onChange={(e) => setBirthDetails(e.target.value)}
                      placeholder="Ex: 14/05/1998 à Mostaganem"
                      className="w-full bg-[#FAF7F2] border border-[#E8DEC8] rounded-lg px-3.5 py-2.5 text-xs text-[#062B22] focus:outline-none focus:border-[#063B2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#062B22] uppercase tracking-wider mb-1.5">
                      Numéro de la carte nationale d'identité (رقم بطاقة التعريف الوطنية) *
                    </label>
                    <input
                      type="text"
                      required
                      value={cin}
                      onChange={(e) => setCin(e.target.value)}
                      placeholder="Ex: 27014589..."
                      className="w-full bg-[#FAF7F2] border border-[#E8DEC8] rounded-lg px-3.5 py-2.5 text-xs text-[#062B22] font-mono focus:outline-none focus:border-[#063B2E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#062B22] uppercase tracking-wider mb-1.5">
                      Situation familiale (الحالة العائلية) *
                    </label>
                    <select
                      value={familyStatus}
                      onChange={(e) => setFamilyStatus(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#E8DEC8] rounded-lg px-3.5 py-2.5 text-xs text-[#062B22] focus:outline-none focus:border-[#063B2E]"
                    >
                      <option value="Célibataire">Célibataire (أعزب / عزباء)</option>
                      <option value="Marié(e)">Marié(e) (متزوج / ة)</option>
                      <option value="Divorcé(e)">Divorcé(e) (مطلق / ة)</option>
                      <option value="Veuf(ve)">Veuf(ve) (أرمل / ة)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#062B22] uppercase tracking-wider mb-1.5">
                      Profession (المهنة) *
                    </label>
                    <input
                      type="text"
                      required
                      value={profession}
                      onChange={(e) => setProfession(e.target.value)}
                      placeholder="Ex: Étudiant, Salarié, Commerçant..."
                      className="w-full bg-[#FAF7F2] border border-[#E8DEC8] rounded-lg px-3.5 py-2.5 text-xs text-[#062B22] focus:outline-none focus:border-[#063B2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#062B22] uppercase tracking-wider mb-1.5">
                      Niveau scolaire (المستوى الدراسي) *
                    </label>
                    <input
                      type="text"
                      required
                      value={educationLevel}
                      onChange={(e) => setEducationLevel(e.target.value)}
                      placeholder="Ex: 3ème Année Secondaire, Universitaire..."
                      className="w-full bg-[#FAF7F2] border border-[#E8DEC8] rounded-lg px-3.5 py-2.5 text-xs text-[#062B22] focus:outline-none focus:border-[#063B2E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#062B22] uppercase tracking-wider mb-1.5">
                      Numéro de téléphone principal (رقم الهاتف) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="Ex: 0550 12 34 56"
                      className="w-full bg-[#FAF7F2] border border-[#E8DEC8] rounded-lg px-3.5 py-2.5 text-xs text-[#062B22] font-mono focus:outline-none focus:border-[#063B2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#5C6660] mb-1.5">
                      Deuxième numéro de téléphone (رقم هاتف إضافي - facultatif)
                    </label>
                    <input
                      type="tel"
                      value={secondaryPhone}
                      onChange={(e) => setSecondaryPhone(e.target.value)}
                      placeholder="Ex: 0661 98 76 54"
                      className="w-full bg-[#FAF7F2] border border-[#E8DEC8] rounded-lg px-3.5 py-2.5 text-xs text-[#062B22] font-mono focus:outline-none focus:border-[#063B2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#5C6660] mb-1.5">
                      Adresse e-mail (البريد الإلكتروني - facultatif)
                    </label>
                    <input
                      type="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="email@domaine.com"
                      className="w-full bg-[#FAF7F2] border border-[#E8DEC8] rounded-lg px-3.5 py-2.5 text-xs text-[#062B22] focus:outline-none focus:border-[#063B2E]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#062B22] uppercase tracking-wider mb-1.5">
                    Adresse complète (العنوان) *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullAddress}
                    onChange={(e) => setFullAddress(e.target.value)}
                    placeholder="Ex: Boulevard Akid Lotfi, Mostaganem"
                    className="w-full bg-[#FAF7F2] border border-[#E8DEC8] rounded-lg px-3.5 py-2.5 text-xs text-[#062B22] focus:outline-none focus:border-[#063B2E]"
                  />
                </div>
              </div>

              {/* INFORMATIONS SUR LA FORMATION */}
              <div className="space-y-4 pt-4 border-t border-[#E8DEC8]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#062B22] border-b border-[#D6AD4F]/50 pb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#063B2E]"></span>
                  <span>2. Informations sur la Formation (معلومات التكوين)</span>
                </h4>

                <div>
                  <label className="block text-xs font-semibold text-[#062B22] uppercase tracking-wider mb-1.5">
                    Spécialité souhaitée (التخصص المطلوب) *
                  </label>
                  <select
                    value={regCourseId}
                    onChange={(e) => setRegCourseId(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#E8DEC8] rounded-lg px-3.5 py-3 text-xs text-[#062B22] font-medium focus:outline-none focus:border-[#063B2E]"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title[language] || c.title.fr} — ({c.priceDZD} DZD)
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] text-[#5C6660] mt-1">
                    Choisissez parmi nos filières d'excellence dispensées à l'École Chef Benzaza à Mostaganem.
                  </p>
                </div>
              </div>

              {regError && (
                <div className="p-3 bg-red-50 border border-red-300 text-red-800 text-xs rounded-lg font-medium">
                  {regError}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#D6AD4F] via-[#E5BD5B] to-[#C89B3C] hover:from-[#E5BD5B] hover:via-[#F3D784] hover:to-[#D6AD4F] text-[#05261D] font-bold text-xs sm:text-sm uppercase tracking-widest rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Award className="w-5 h-5 text-[#05261D]" />
                  <span>VALIDER MON INSCRIPTION</span>
                </button>
              </div>
            </form>

          </div>
        )}

      </section>

      <div className="max-w-2xl mx-auto">
        {/* Contact Info Card */}
        <div className="bg-gradient-to-br from-[#063B2E] via-[#062B22] to-[#021510] text-[#FAF6ED] p-6 sm:p-10 lg:p-12 rounded-2xl border border-[#D6AD4F]/40 shadow-lg space-y-6 sm:space-y-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#E5BD5B] font-bold block mb-1">
              Siège Officiel
            </span>
            <h2 className="text-2xl font-bold font-display text-[#FAF6ED]">
              {settings.schoolName}
            </h2>
            <p className="text-xs text-[#EAE2CF]/80 mt-1">
              Institut de Formation Professionnelle Agréé — Mostaganem, Algérie
            </p>
          </div>

          <div className="space-y-5 text-xs">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded bg-[#042119] text-[#E5BD5B] shrink-0 border border-[#D6AD4F]/35">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-[#FAF6ED] text-sm">{t('address')}</strong>
                <span className="text-[#EAE2CF]/85 mt-0.5 block leading-relaxed">
                  {settings.address}, {settings.city}, {settings.country}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded bg-[#042119] text-[#E5BD5B] shrink-0 border border-[#D6AD4F]/35">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-[#FAF6ED] text-sm">{t('callUs')}</strong>
                <div className="text-[#EAE2CF]/90 font-mono tabular-nums mt-0.5 font-medium flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                    className="hover:text-[#E5BD5B] transition-colors"
                    dir="ltr"
                  >
                    {settings.phone}
                  </a>
                  <span className="text-[#EAE2CF]/50">/</span>
                  <a
                    href={`tel:${settings.phoneSecondary.replace(/\s+/g, '')}`}
                    className="hover:text-[#E5BD5B] transition-colors"
                    dir="ltr"
                  >
                    {settings.phoneSecondary}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded bg-[#042119] text-[#E5BD5B] shrink-0 border border-[#D6AD4F]/35">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-[#FAF6ED] text-sm">Email</strong>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-[#EAE2CF]/90 hover:text-[#E5BD5B] block mt-0.5 transition-colors"
                >
                  {settings.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded bg-[#042119] text-[#E5BD5B] shrink-0 border border-[#D6AD4F]/35">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-[#FAF6ED] text-sm">{t('openingHoursTitle')}</strong>
                <span className="text-[#EAE2CF]/85 mt-0.5 block leading-relaxed">
                  {settings.openingHours[language] || settings.openingHours.fr}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#D6AD4F]/25">
            <a
              href={`https://wa.me/${settings.whatsapp.replace(/\+/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Contacter sur WhatsApp</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="pt-2 text-center text-xs text-[#EAE2CF]/70">
            <span className="block mb-2">Suivez nos ateliers sur les réseaux :</span>
            <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-[#EAE2CF]/90">
              <a href="https://www.facebook.com/share/1FJFEqnjYa/?mibextid=wwXIfr" target="_blank" rel="noreferrer" className="hover:text-[#E5BD5B] transition-colors">Facebook</a>
              <span>·</span>
              <a href="https://www.instagram.com/ecole_chef_benzaza?dmpr=MTlvMjRyMzRzM3dtYw==" target="_blank" rel="noreferrer" className="hover:text-[#E5BD5B] transition-colors">Instagram</a>
              <span>·</span>
              <a href="https://www.tiktok.com/@ecolechefbenzaza?_r=1&_t=ZS-9CfMwSQPgZD" target="_blank" rel="noreferrer" className="hover:text-[#E5BD5B] transition-colors">TikTok</a>
            </div>
          </div>
        </div>
      </div>

      {/* Google Maps Embed with editable location in Mostaganem */}
      <div className="bg-white p-4 rounded-2xl border border-[#E8DEC8] shadow-sm space-y-3">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#062B22]">
            <MapPin className="w-4 h-4 text-[#063B2E]" />
            <span>Localisation satellite de l'école à Mostaganem</span>
          </div>
          <a
            href="https://maps.app.goo.gl/NESR6YSxBXRgXjSu9"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#063B2E] text-[#E5BD5B] hover:bg-[#042119] text-xs font-bold uppercase tracking-wider rounded-lg transition-colors shadow-2xs"
          >
            <span>Ouvrir la localisation exacte (Google Maps)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="h-80 w-full rounded-xl overflow-hidden bg-neutral-200 border border-[#EAE3D6]">
          <iframe
            title="Google Maps Location Mostaganem"
            src={mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

    </div>
  );
};
