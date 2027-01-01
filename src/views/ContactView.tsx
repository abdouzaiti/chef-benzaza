import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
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
    if (
      !lastName.trim() ||
      !firstName.trim() ||
      !regPhone.trim() ||
      !cin.trim() ||
      !birthDetails.trim() ||
      !profession.trim() ||
      !fullAddress.trim() ||
      !educationLevel.trim()
    ) {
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
    <div className="bg-[#F6F4ED] text-[#10241E] py-12 sm:py-16">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-14 sm:space-y-16">
        {/* Header */}
        <header className="pb-8 border-b border-[#103B30]/14 space-y-3 max-w-2xl">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
            Admissions &amp; Renseignements
          </div>
          <h1 className="text-3xl sm:text-5xl font-medium text-[#103B30] font-display leading-[1.08]">
            {t('contactTitle')}
          </h1>
          <p className="text-sm text-[#525E58] leading-relaxed">{t('contactSubtitle')}</p>
        </header>

        {/* DIPLOMA SELECTION & INTERNAL FORM SECTION */}
        <section className="bg-[#FFFFFF] border border-[#103B30]/14 p-6 sm:p-10 lg:p-12 space-y-8">
          {regSuccessCode ? (
            <div className="p-8 border border-[#103B30]/20 text-center space-y-5 max-w-2xl mx-auto bg-[#F6F4ED]">
              <div className="w-12 h-12 mx-auto bg-[#103B30] text-[#B99A53] flex items-center justify-center">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-medium text-[#103B30] font-display">
                  {t('registrationSuccessModalTitle')}
                </h3>
                <p className="text-xs sm:text-sm text-[#525E58] leading-relaxed">
                  Votre dossier d&apos;inscription pour le diplôme de l&apos;École Chef Benzaza a bien été enregistré. Notre équipe vous contactera rapidement pour finaliser votre dossier.
                </p>
                <div className="inline-block mt-2 p-4 bg-[#FFFFFF] border border-[#B99A53]/50">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#525E58] block mb-1">
                    Code de suivi du dossier
                  </span>
                  <strong className="text-lg font-mono font-bold text-[#103B30] tracking-wider">
                    {regSuccessCode}
                  </strong>
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setRegSuccessCode(null);
                    setRegDiplomaType(null);
                  }}
                  className="px-6 py-3 bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  Inscrire un autre candidat
                </button>
              </div>
            </div>
          ) : regDiplomaType === null ? (
            /* ================= STEP 1 : CHOIX DU DIPLÔME ================= */
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="space-y-2">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E7132] block">
                  Plateforme officielle &amp; Académie
                </span>
                <h2 className="text-2xl sm:text-3xl font-medium text-[#103B30] font-display">
                  {t('chooseDiplomaTitle')}
                </h2>
                <p className="text-xs sm:text-sm text-[#525E58] max-w-xl leading-relaxed">
                  {t('chooseDiplomaSubtitle')}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* CFPA Card -> Redirects to takwin.dz */}
                <div
                  onClick={handleCfpaClick}
                  className="group bg-[#F6F4ED] p-7 border border-[#103B30]/18 hover:border-[#103B30] transition-colors cursor-pointer flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Award className="w-6 h-6 text-[#103B30]" />
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8E7132]">
                        Takwin.dz · Code : PDHNY
                      </span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-medium text-[#103B30] font-display flex items-center gap-2">
                        <span>{t('diplomaCfpaTitle')}</span>
                        <ExternalLink className="w-4 h-4 text-[#8E7132]" />
                      </h3>
                      <p className="text-xs sm:text-sm text-[#525E58] mt-2 leading-relaxed">
                        {t('diplomaCfpaDesc')} Redirection vers takwin.dz (Wilaya : 27 Mostaganem · Établissement : École Chef Benzaza · Code : PDHNY).
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#103B30]/12 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#103B30]">
                    <span>Accéder à takwin.dz</span>
                    {isRtl ? (
                      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    ) : (
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    )}
                  </div>
                </div>

                {/* School Card -> Opens Internal Form */}
                <div
                  onClick={() => setRegDiplomaType('school')}
                  className="group bg-[#103B30] text-[#F6F4ED] p-7 border border-[#103B30] hover:border-[#B99A53] transition-colors cursor-pointer flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <GraduationCap className="w-6 h-6 text-[#B99A53]" />
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#B99A53]">
                        Excellence Privée &amp; Pro
                      </span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-medium text-[#F6F4ED] font-display">
                        {t('diplomaSchoolTitle')}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#F6F4ED]/80 mt-2 leading-relaxed">
                        {t('diplomaSchoolDesc')}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#F6F4ED]/15 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#B99A53]">
                    <span>Remplir le formulaire interne</span>
                    {isRtl ? (
                      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    ) : (
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ================= STEP 2 : FORMULAIRE PROFESSIONNEL (ÉCOLE CHEF BENZAZA) ================= */
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#103B30]/14">
                <button
                  type="button"
                  onClick={() => {
                    setRegDiplomaType(null);
                    setRegError('');
                  }}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#103B30] hover:text-[#8E7132] transition-colors cursor-pointer"
                >
                  {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                  <span>{t('backToChoice')}</span>
                </button>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#525E58]">{t('selectedDiplomaLabel')}</span>
                  <span className="px-3 py-1 bg-[#103B30] text-[#B99A53] text-xs font-semibold uppercase tracking-wider">
                    {t('diplomaSchoolTitle')}
                  </span>
                </div>
              </div>

              <form onSubmit={handleRegistrationSubmit} className="space-y-8">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-medium text-[#103B30] font-display">
                    Fiche d&apos;Inscription Professionnelle — École Chef Benzaza
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525E58] mt-1">
                    Veuillez remplir soigneusement toutes les informations ci-dessous pour valider votre demande d&apos;inscription.
                  </p>
                </div>

                {/* INFORMATIONS PERSONNELLES */}
                <div className="space-y-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E7132] border-b border-[#103B30]/14 pb-2">
                    1. Informations Personnelles (المعلومات الشخصية)
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#103B30] uppercase tracking-wider mb-1.5">
                        Nom (الاسم) *
                      </label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Ex: Benali"
                        className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#103B30] uppercase tracking-wider mb-1.5">
                        Prénom (اللقب) *
                      </label>
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Ex: Amine"
                        className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#103B30] uppercase tracking-wider mb-1.5">
                        Date et lieu de naissance (تاريخ ومكان الميلاد) *
                      </label>
                      <input
                        type="text"
                        required
                        value={birthDetails}
                        onChange={(e) => setBirthDetails(e.target.value)}
                        placeholder="Ex: 14/05/1998 à Mostaganem"
                        className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#103B30] uppercase tracking-wider mb-1.5">
                        Numéro de la carte nationale d&apos;identité (رقم بطاقة التعريف الوطنية) *
                      </label>
                      <input
                        type="text"
                        required
                        value={cin}
                        onChange={(e) => setCin(e.target.value)}
                        placeholder="Ex: 27014589..."
                        className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] font-mono focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#103B30] uppercase tracking-wider mb-1.5">
                        Situation familiale (الحالة العائلية) *
                      </label>
                      <select
                        value={familyStatus}
                        onChange={(e) => setFamilyStatus(e.target.value)}
                        className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                      >
                        <option value="Célibataire">Célibataire (أعزب / عزباء)</option>
                        <option value="Marié(e)">Marié(e) (متزوج / ة)</option>
                        <option value="Divorcé(e)">Divorcé(e) (مطلق / ة)</option>
                        <option value="Veuf(ve)">Veuf(ve) (أرمل / ة)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#103B30] uppercase tracking-wider mb-1.5">
                        Profession (المهنة) *
                      </label>
                      <input
                        type="text"
                        required
                        value={profession}
                        onChange={(e) => setProfession(e.target.value)}
                        placeholder="Ex: Étudiant, Salarié, Commerçant..."
                        className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#103B30] uppercase tracking-wider mb-1.5">
                        Niveau scolaire (المستوى الدراسي) *
                      </label>
                      <input
                        type="text"
                        required
                        value={educationLevel}
                        onChange={(e) => setEducationLevel(e.target.value)}
                        placeholder="Ex: 3ème Année Secondaire, Universitaire..."
                        className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#103B30] uppercase tracking-wider mb-1.5">
                        Numéro de téléphone principal (رقم الهاتف) *
                      </label>
                      <input
                        type="tel"
                        required
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="Ex: 0550 12 34 56"
                        className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] font-mono focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-[#525E58] mb-1.5">
                        Deuxième numéro de téléphone (رقم هاتف إضافي - facultatif)
                      </label>
                      <input
                        type="tel"
                        value={secondaryPhone}
                        onChange={(e) => setSecondaryPhone(e.target.value)}
                        placeholder="Ex: 0661 98 76 54"
                        className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] font-mono focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-[#525E58] mb-1.5">
                        Adresse e-mail (البريد الإلكتروني - facultatif)
                      </label>
                      <input
                        type="email"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="email@domaine.com"
                        className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#103B30] uppercase tracking-wider mb-1.5">
                      Adresse complète (العنوان) *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullAddress}
                      onChange={(e) => setFullAddress(e.target.value)}
                      placeholder="Ex: Boulevard Akid Lotfi, Mostaganem"
                      className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                    />
                  </div>
                </div>

                {/* INFORMATIONS SUR LA FORMATION */}
                <div className="space-y-4 pt-6 border-t border-[#103B30]/14">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E7132] border-b border-[#103B30]/14 pb-2">
                    2. Informations sur la Formation (معلومات التكوين)
                  </h4>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#103B30] uppercase tracking-wider mb-1.5">
                      Spécialité souhaitée (التخصص المطلوب) *
                    </label>
                    <select
                      value={regCourseId}
                      onChange={(e) => setRegCourseId(e.target.value)}
                      className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-3 text-xs text-[#10241E] font-medium focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                    >
                      {courses.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title[language] || c.title.fr} — ({c.priceDZD} DZD)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {regError && (
                  <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs font-medium">
                    {regError}
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED] font-semibold text-xs sm:text-sm uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Award className="w-4 h-4 text-[#B99A53]" />
                    <span>VALIDER MON INSCRIPTION</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </section>

        {/* CENTERED CAMPUS CONTACT CARD + OFFICIAL SOCIALS */}
        <section className="max-w-2xl mx-auto bg-[#103B30] text-[#F6F4ED] p-8 sm:p-12 border border-[#B99A53]/30 space-y-8">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#B99A53] block mb-1.5">
              Siège Officiel
            </span>
            <h2 className="text-3xl font-medium font-display text-[#F6F4ED]">
              {settings.schoolName}
            </h2>
            <p className="text-xs text-[#F6F4ED]/75 mt-1">
              Institut de Formation Professionnelle Agréé — Mostaganem, Algérie
            </p>
          </div>

          <div className="space-y-5 text-xs border-t border-[#F6F4ED]/15 pt-6">
            <div className="flex items-start gap-4">
              <MapPin className="w-4 h-4 text-[#B99A53] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-[#F6F4ED] font-semibold">{t('address')}</strong>
                <span className="text-[#F6F4ED]/80 mt-0.5 block leading-relaxed">
                  {settings.address}, {settings.city}, {settings.country}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-4 h-4 text-[#B99A53] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-[#F6F4ED] font-semibold">{t('callUs')}</strong>
                <div
                  className="text-[#F6F4ED]/90 font-mono tabular-nums mt-0.5 flex flex-wrap items-center gap-x-2"
                  dir="ltr"
                >
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                    className="hover:text-[#B99A53] transition-colors"
                  >
                    {settings.phone}
                  </a>
                  <span className="text-[#F6F4ED]/40">/</span>
                  <a
                    href={`tel:${settings.phoneSecondary.replace(/\s+/g, '')}`}
                    className="hover:text-[#B99A53] transition-colors"
                  >
                    {settings.phoneSecondary}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="w-4 h-4 text-[#B99A53] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-[#F6F4ED] font-semibold">Email</strong>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-[#F6F4ED]/85 hover:text-[#B99A53] block mt-0.5 transition-colors"
                >
                  {settings.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-4 h-4 text-[#B99A53] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-[#F6F4ED] font-semibold">
                  {t('openingHoursTitle')}
                </strong>
                <span className="text-[#F6F4ED]/80 mt-0.5 block leading-relaxed">
                  {settings.openingHours[language] || settings.openingHours.fr}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#F6F4ED]/15 space-y-6">
            <a
              href={`https://wa.me/${settings.whatsapp.replace(/\+/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 bg-[#B99A53] hover:bg-[#C9AA63] text-[#0A261E] font-semibold text-xs uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contacter sur WhatsApp</span>
            </a>

            {/* Official Socials: Facebook, Instagram, TikTok (No YouTube) */}
            <div className="text-center space-y-3">
              <span className="block text-[11px] uppercase tracking-[0.14em] text-[#F6F4ED]/65">
                Réseaux sociaux officiels
              </span>
              <div className="flex items-center justify-center gap-4">
                <a
                  href="https://www.facebook.com/share/1FJFEqnjYa/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Officiel École Chef Benzaza"
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#F6F4ED]/25 hover:border-[#B99A53] text-[#F6F4ED] hover:text-[#B99A53] text-xs font-medium transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.3l.7-3H13v-1.5c0-.28.22-.5.5-.5z" />
                  </svg>
                  <span>Facebook</span>
                </a>

                <a
                  href="https://www.instagram.com/ecole_chef_benzaza?dmpr=MTlvMjRyMzRzM3dtYw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Officiel École Chef Benzaza"
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#F6F4ED]/25 hover:border-[#B99A53] text-[#F6F4ED] hover:text-[#B99A53] text-xs font-medium transition-colors"
                >
                  <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                  </svg>
                  <span>Instagram</span>
                </a>

                <a
                  href="https://www.tiktok.com/@ecolechefbenzaza?_r=1&_t=ZS-9CfMwSQPgZD"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok Officiel École Chef Benzaza"
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#F6F4ED]/25 hover:border-[#B99A53] text-[#F6F4ED] hover:text-[#B99A53] text-xs font-medium transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.23 8.23 0 0 0 4.76 1.5V6.86a4.82 4.82 0 0 1-1-.17z" />
                  </svg>
                  <span>TikTok</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Google Maps Embed with exact localisation link */}
        <section className="bg-[#FFFFFF] p-5 sm:p-6 border border-[#103B30]/14 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#103B30]">
              <MapPin className="w-4 h-4 text-[#B99A53]" />
              <span>Localisation de l&apos;école à Mostaganem</span>
            </div>
            <a
              href="https://maps.app.goo.gl/NESR6YSxBXRgXjSu9"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED] text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              <span>Ouvrir la localisation exacte (Google Maps)</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#B99A53]" />
            </a>
          </div>

          <div className="h-80 w-full bg-[#ECE8DB] border border-[#103B30]/12 overflow-hidden">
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
        </section>
      </div>
    </div>
  );
};
