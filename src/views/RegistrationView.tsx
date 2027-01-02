import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Registration } from '../types';
import { RegistrationForm } from '../components/RegistrationForm';
import { StickFigureGuide } from '../components/StickFigureGuide';
import {
  Award,
  GraduationCap,
  CheckCircle,
  Check,
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  Printer,
} from 'lucide-react';

interface RegistrationViewProps {
  preselectedCourseId?: string;
  onNavigateHome: () => void;
}

export const RegistrationView: React.FC<RegistrationViewProps> = ({
  preselectedCourseId,
  onNavigateHome,
}) => {
  const { courses, t, language, isRtl } = useApp();

  const [step, setStep] = useState<1 | 2>(1);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const [selectedDiploma, setSelectedDiploma] = useState<'cfpa' | 'school' | null>(null);
  const [submittedReg, setSubmittedReg] = useState<Registration | null>(null);

  const diplomaOptions: {
    id: 'cfpa' | 'school';
    badge: string;
    title: string;
    description: string;
    highlights: string[];
    icon: React.FC<{ className?: string }>;
    dark?: boolean;
  }[] = [
    {
      id: 'cfpa',
      badge: 'Takwin.dz · Code : PDHNY',
      title: t('diplomaCfpaTitle'),
      description:
        language === 'ar'
          ? 'تكوين مهني معتمد بشهادة دولة (CFPA) — ولاية 27 مستغانم، مؤسسة مدرسة الشيف بن زازة.'
          : `${t('diplomaCfpaDesc')} Établissement agréé · Wilaya 27 Mostaganem · Code : PDHNY.`,
      highlights:
        language === 'ar'
          ? ['شهادة دولة معترف بها', 'رمز المؤسسة: PDHNY', 'تكوين تطبيقي 100%']
          : ['Diplôme d’État reconnu', 'Code établissement : PDHNY', 'Pratique encadrée 100%'],
      icon: Award,
    },
    {
      id: 'school',
      badge: language === 'ar' ? 'امتياز خاص واحترافي' : 'Excellence Privée & Pro',
      title: t('diplomaSchoolTitle'),
      description: t('diplomaSchoolDesc'),
      highlights:
        language === 'ar'
          ? ['شهادة احترافية من الأكاديمية', 'تأطير مباشر من كبار الشيفات', 'جاهزية فورية لسوق العمل']
          : ['Certificat officiel de l’Académie', 'Encadrement direct des chefs', 'Insertion professionnelle rapide'],
      icon: GraduationCap,
      dark: true,
    },
  ];

  const handleContinue = () => {
    if (!selectedDiploma) return;
    setDirection('forward');
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToStep1 = () => {
    setDirection('back');
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setSubmittedReg(null);
    setSelectedDiploma(null);
    setDirection('back');
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedDiplomaLabel =
    selectedDiploma === 'cfpa' ? t('diplomaCfpaTitle') : t('diplomaSchoolTitle');

  const preselectedCourse = preselectedCourseId
    ? courses.find((c) => c.id === preselectedCourseId)
    : undefined;

  return (
    <div className="bg-[#F6F4ED] text-[#10241E] py-12 sm:py-16 min-h-[calc(100vh-100px)]">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-10 sm:space-y-12">
        {/* Page Header */}
        <header className="pb-8 border-b border-[#103B30]/14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8E7132]">
              {language === 'ar'
                ? 'التسجيل الرسمي · مدرسة الشيف بن زازة'
                : 'Admissions Officielles · École Chef Benzaza'}
            </div>
            <h1 className="text-3xl sm:text-5xl font-medium text-[#103B30] font-display leading-[1.08]">
              {language === 'ar' ? 'التسجيل عبر الإنترنت' : 'Inscription en ligne'}
            </h1>
            <p className="text-sm text-[#525E58] leading-relaxed">
              {language === 'ar'
                ? 'اختر نوع الشهادة المطلوبة ثم أكمل استمارة التسجيل الرسمية في خطوتين بسيطتين.'
                : 'Suivez ces deux étapes pour choisir votre type de diplôme et soumettre votre dossier d’inscription à l’École Chef Benzaza.'}
            </p>
          </div>

          {preselectedCourse && (
            <div className="bg-[#FFFFFF] border border-[#B99A53]/45 px-5 py-3.5 shrink-0">
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#8E7132] block font-semibold">
                {language === 'ar' ? 'التكوين المحدد' : 'Formation présélectionnée'}
              </span>
              <span className="text-base font-medium font-display text-[#103B30] block mt-0.5">
                {preselectedCourse.title[language] || preselectedCourse.title.fr}
              </span>
            </div>
          )}
        </header>

        {/* Two-Step Progress Navigation */}
        {!submittedReg && (
          <nav
            aria-label={language === 'ar' ? 'مراحل التسجيل' : 'Étapes d’inscription'}
            className="grid grid-cols-1 sm:grid-cols-2 border border-[#103B30]/16 bg-[#FFFFFF] divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-[#103B30]/12"
          >
            <button
              type="button"
              onClick={handleBackToStep1}
              className={`px-6 py-5 text-left rtl:text-right flex items-center gap-4 transition-colors cursor-pointer ${
                step === 1
                  ? 'bg-[#103B30] text-[#F6F4ED]'
                  : 'bg-[#FFFFFF] text-[#103B30] hover:bg-[#F6F4ED]/70'
              }`}
            >
              <span
                className={`w-9 h-9 shrink-0 flex items-center justify-center text-xs font-mono font-bold border transition-colors ${
                  step === 1
                    ? 'border-[#B99A53] text-[#B99A53]'
                    : 'border-[#103B30]/30 bg-[#103B30] text-[#B99A53]'
                }`}
              >
                {step > 1 ? <Check className="w-4 h-4" /> : '01'}
              </span>
              <div className="min-w-0">
                <span
                  className={`block text-[10px] uppercase tracking-[0.18em] font-semibold ${
                    step === 1 ? 'text-[#B99A53]' : 'text-[#8E7132]'
                  }`}
                >
                  {language === 'ar' ? 'الخطوة الأولى' : 'Étape 1 sur 2'}
                </span>
                <span className="block text-base sm:text-lg font-medium font-display truncate">
                  {t('chooseDiplomaTitle')}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                if (selectedDiploma && step === 1) handleContinue();
              }}
              disabled={!selectedDiploma}
              className={`px-6 py-5 text-left rtl:text-right flex items-center gap-4 transition-colors ${
                step === 2
                  ? 'bg-[#103B30] text-[#F6F4ED] cursor-default'
                  : selectedDiploma
                    ? 'bg-[#FFFFFF] text-[#103B30] hover:bg-[#F6F4ED]/70 cursor-pointer'
                    : 'bg-[#FFFFFF] text-[#525E58]/60 cursor-not-allowed'
              }`}
            >
              <span
                className={`w-9 h-9 shrink-0 flex items-center justify-center text-xs font-mono font-bold border ${
                  step === 2
                    ? 'border-[#B99A53] text-[#B99A53]'
                    : selectedDiploma
                      ? 'border-[#103B30]/30 text-[#103B30]'
                      : 'border-[#103B30]/15 text-[#525E58]/50'
                }`}
              >
                02
              </span>
              <div className="min-w-0">
                <span
                  className={`block text-[10px] uppercase tracking-[0.18em] font-semibold ${
                    step === 2 ? 'text-[#B99A53]' : 'text-[#8E7132]'
                  }`}
                >
                  {language === 'ar' ? 'الخطوة الثانية' : 'Étape 2 sur 2'}
                </span>
                <span className="block text-base sm:text-lg font-medium font-display truncate">
                  {language === 'ar' ? 'استمارة التسجيل' : 'Formulaire d’inscription'}
                </span>
              </div>
            </button>
          </nav>
        )}

        {/* Main Content Panel */}
        <section className="bg-[#FFFFFF] border border-[#103B30]/14 p-6 sm:p-10 lg:p-12 overflow-hidden">
          {submittedReg ? (
            /* ================= CONFIRMATION ================= */
            <div className="max-w-2xl mx-auto text-center space-y-6 py-4 animate-reg-step-forward">
              <div className="w-14 h-14 mx-auto bg-[#103B30] text-[#B99A53] flex items-center justify-center">
                <CheckCircle className="w-7 h-7" />
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8E7132] block">
                  {language === 'ar' ? 'تم التسجيل بنجاح' : 'Dossier enregistré'}
                </span>
                <h2 className="text-3xl font-medium text-[#103B30] font-display">
                  {t('regSuccessTitle')}
                </h2>
                <p className="text-xs sm:text-sm text-[#525E58] leading-relaxed">
                  {language === 'ar'
                    ? 'تم تسجيل طلبكم بنجاح مع نوع الشهادة المختار. سيتواصل معكم فريق الأكاديمية قريباً لإتمام الإجراءات.'
                    : 'Votre demande d’inscription a bien été enregistrée avec le type de diplôme sélectionné. Notre équipe vous contactera rapidement pour finaliser votre dossier.'}
                </p>
              </div>

              <div className="bg-[#F6F4ED] border border-[#103B30]/16 p-6 text-left rtl:text-right space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#103B30]/12">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#525E58] block">
                      {language === 'ar' ? 'رمز متابعة الملف' : 'Code de suivi du dossier'}
                    </span>
                    <strong className="text-xl font-mono font-bold text-[#103B30] tracking-wider">
                      {submittedReg.registrationCode}
                    </strong>
                  </div>
                  <span className="px-3 py-1.5 bg-[#103B30] text-[#B99A53] text-[11px] font-semibold uppercase tracking-[0.14em]">
                    {submittedReg.diplomaType === 'cfpa'
                      ? t('diplomaCfpaTitle')
                      : t('diplomaSchoolTitle')}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-[#525E58] block">
                      {language === 'ar' ? 'المترشح :' : 'Candidat :'}
                    </span>
                    <strong className="text-[#103B30] block mt-0.5 font-semibold">
                      {submittedReg.lastName} {submittedReg.firstName}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#525E58] block">
                      {language === 'ar' ? 'الهاتف :' : 'Téléphone :'}
                    </span>
                    <strong className="text-[#103B30] block mt-0.5 font-mono" dir="ltr">
                      {submittedReg.phone}
                    </strong>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-[#525E58] block">
                      {language === 'ar' ? 'التخصص المطلوب :' : 'Spécialité choisie :'}
                    </span>
                    <strong className="text-[#8E7132] block mt-0.5">
                      {submittedReg.courseTitle}
                    </strong>
                  </div>
                </div>
              </div>

              {submittedReg.diplomaType === 'cfpa' && (
                <div className="p-4 bg-[#F6F4ED] border border-[#B99A53]/45 flex flex-col sm:flex-row items-center justify-between gap-3 text-left rtl:text-right">
                  <p className="text-xs text-[#525E58] leading-relaxed">
                    {language === 'ar'
                      ? 'لإتمام ملف شهادة الدولة عبر المنصة الرسمية، يمكنك أيضاً زيارة بوابة takwin.dz.'
                      : 'Pour compléter votre démarche officielle de diplôme d’État, vous pouvez également accéder au portail takwin.dz.'}
                  </p>
                  <a
                    href="https://takwin.dz/Offersinscription?wilaya=27&code=PDHNY&niveau=3AS"
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 border border-[#103B30] text-[#103B30] hover:bg-[#103B30] hover:text-[#F6F4ED] text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors"
                  >
                    <span>Takwin.dz</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-6 py-3.5 bg-[#F6F4ED] border border-[#103B30]/20 hover:border-[#103B30] text-[#103B30] text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>{t('downloadReceipt')}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3.5 border border-[#103B30] text-[#103B30] hover:bg-[#103B30] hover:text-[#F6F4ED] text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer transition-colors"
                >
                  {language === 'ar' ? 'تسجيل مترشح آخر' : 'Nouvelle inscription'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateHome();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED] text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer transition-colors"
                >
                  {t('navHome')}
                </button>
              </div>
            </div>
          ) : step === 1 ? (
            /* ================= STEP 1 : CHOIX DU TYPE DE DIPLÔME ================= */
            <div
              key="step-1"
              className={`max-w-4xl mx-auto space-y-10 ${
                direction === 'back' ? 'animate-reg-step-back' : 'animate-reg-step-forward'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2.5 text-center sm:text-left rtl:sm:text-right">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8E7132] block">
                    {language === 'ar' ? 'الخطوة 01 · مسار التكوين' : 'Étape 01 · Parcours de formation'}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-medium text-[#103B30] font-display leading-tight">
                    {t('chooseDiplomaTitle')}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#525E58] max-w-2xl leading-relaxed">
                    {language === 'ar'
                      ? 'اختر نوع الشهادة التي ترغب في الحصول عليها للمتابعة إلى استمارة التسجيل.'
                      : 'Sélectionnez un seul type de diplôme parmi les parcours agréés de l’École Chef Benzaza pour continuer vers le formulaire d’inscription.'}
                  </p>
                </div>

                <StickFigureGuide
                  variant="click-here"
                  surface="light"
                  pointDirection="down"
                  compact
                  labelFr="Allez, choisissez !"
                  labelAr="هيّا، اختر مسارك!"
                  className="mx-auto sm:mx-0 shrink-0"
                />
              </div>

              {/* Interactive Single-Select Diploma Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" role="radiogroup" aria-label={t('chooseDiplomaTitle')}>
                {diplomaOptions.map((option) => {
                  const Icon = option.icon;
                  const isSelected = selectedDiploma === option.id;
                  const isDarkCard = Boolean(option.dark);

                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedDiploma(option.id)}
                      className={`group relative text-left rtl:text-right p-7 sm:p-8 border-2 transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A53] ${
                        isSelected
                          ? isDarkCard
                            ? 'bg-[#103B30] text-[#F6F4ED] border-[#B99A53] shadow-[0_12px_30px_rgba(16,59,48,0.18)]'
                            : 'bg-[#F6F4ED] text-[#10241E] border-[#103B30] shadow-[0_12px_30px_rgba(16,59,48,0.12)]'
                          : isDarkCard
                            ? 'bg-[#103B30]/95 text-[#F6F4ED] border-[#103B30] hover:border-[#B99A53]/70'
                            : 'bg-[#F6F4ED] text-[#10241E] border-[#103B30]/18 hover:border-[#103B30]/60'
                      }`}
                    >
                      <div className="space-y-5">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`w-11 h-11 flex items-center justify-center border ${
                                isDarkCard
                                  ? 'border-[#B99A53]/45 text-[#B99A53] bg-[#0A261E]/35'
                                  : 'border-[#103B30]/20 text-[#103B30] bg-[#FFFFFF]'
                              }`}
                            >
                              <Icon className="w-5 h-5" />
                            </span>
                            <span
                              className={`text-[10px] font-mono font-semibold uppercase tracking-wider ${
                                isDarkCard ? 'text-[#B99A53]' : 'text-[#8E7132]'
                              }`}
                            >
                              {option.badge}
                            </span>
                          </div>

                          {/* Selection Radio Mark */}
                          <span
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? 'bg-[#B99A53] border-[#B99A53] text-[#0A261E]'
                                : isDarkCard
                                  ? 'border-[#F6F4ED]/35'
                                  : 'border-[#103B30]/30'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.8]" />}
                          </span>
                        </div>

                        <div className="space-y-2">
                          <h3
                            className={`text-2xl sm:text-[1.7rem] font-medium font-display leading-snug ${
                              isDarkCard ? 'text-[#F6F4ED]' : 'text-[#103B30]'
                            }`}
                          >
                            {option.title}
                          </h3>
                          <p
                            className={`text-xs sm:text-sm leading-relaxed ${
                              isDarkCard ? 'text-[#F6F4ED]/82' : 'text-[#525E58]'
                            }`}
                          >
                            {option.description}
                          </p>
                        </div>

                        <ul
                          className={`pt-4 border-t space-y-2 text-xs ${
                            isDarkCard
                              ? 'border-[#F6F4ED]/15 text-[#F6F4ED]/88'
                              : 'border-[#103B30]/12 text-[#103B30]'
                          }`}
                        >
                          {option.highlights.map((item) => (
                            <li key={item} className="flex items-center gap-2.5">
                              <span className="w-1.5 h-1.5 bg-[#B99A53] shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className={`pt-4 border-t flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] ${
                          isDarkCard
                            ? 'border-[#F6F4ED]/15 text-[#B99A53]'
                            : 'border-[#103B30]/12 text-[#103B30]'
                        }`}
                      >
                        <span>
                          {isSelected
                            ? language === 'ar'
                              ? 'تم الاختيار'
                              : 'Diplôme sélectionné'
                            : language === 'ar'
                              ? 'اختيار هذا المسار'
                              : 'Sélectionner ce diplôme'}
                        </span>
                        <Check
                          className={`w-4 h-4 transition-opacity ${
                            isSelected ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Registered Formations Reference Strip */}
              <div className="pt-6 border-t border-[#103B30]/12 space-y-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8E7132] block">
                  {language === 'ar'
                    ? 'التكوينات المتاحة في الأكاديمية'
                    : 'Formations disponibles dans notre académie'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {courses.map((c) => (
                    <span
                      key={c.id}
                      className={`px-3 py-1.5 text-xs border ${
                        preselectedCourseId === c.id
                          ? 'bg-[#103B30] text-[#F6F4ED] border-[#103B30] font-medium'
                          : 'bg-[#F6F4ED] text-[#103B30] border-[#103B30]/15'
                      }`}
                    >
                      {c.title[language] || c.title.fr}
                    </span>
                  ))}
                </div>
              </div>

              {/* Continue Action Bar */}
              <div className="pt-4 border-t border-[#103B30]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#525E58]">
                  {selectedDiploma
                    ? language === 'ar'
                      ? `المسار المحدد : ${selectedDiplomaLabel}`
                      : `Choix sélectionné : ${selectedDiplomaLabel}`
                    : language === 'ar'
                      ? 'يرجى اختيار نوع شهادة واحد للمتابعة.'
                      : 'Veuillez sélectionner un type de diplôme pour continuer.'}
                </p>

                <button
                  type="button"
                  disabled={!selectedDiploma}
                  onClick={handleContinue}
                  className={`inline-flex items-center justify-center gap-3 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    selectedDiploma
                      ? 'bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED] cursor-pointer'
                      : 'bg-[#ECE8DB] text-[#525E58]/60 cursor-not-allowed'
                  }`}
                >
                  <span>{language === 'ar' ? 'متابعة' : 'Continuer'}</span>
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4 text-[#B99A53]" />
                  ) : (
                    <ArrowRight
                      className={`w-4 h-4 ${
                        selectedDiploma ? 'text-[#B99A53]' : 'text-[#525E58]/50'
                      }`}
                    />
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* ================= STEP 2 : FORMULAIRE D'INSCRIPTION (IDENTIQUE À CONTACT) ================= */
            <div key="step-2" className="max-w-4xl mx-auto space-y-6 animate-reg-step-forward">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#103B30]/14">
                <button
                  type="button"
                  onClick={handleBackToStep1}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#103B30] hover:text-[#8E7132] transition-colors cursor-pointer"
                >
                  {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                  <span>
                    {language === 'ar' ? 'العودة لتغيير نوع الشهادة' : 'Modifier le type de diplôme'}
                  </span>
                </button>

                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-[#525E58]">{t('selectedDiplomaLabel')}</span>
                  <span className="px-3.5 py-1.5 bg-[#103B30] text-[#B99A53] text-xs font-semibold uppercase tracking-wider">
                    {selectedDiplomaLabel}
                  </span>
                </div>
              </div>

              <RegistrationForm
                diplomaType={selectedDiploma || 'school'}
                preselectedCourseId={preselectedCourseId}
                onSuccess={(reg) => {
                  setSubmittedReg(reg);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
