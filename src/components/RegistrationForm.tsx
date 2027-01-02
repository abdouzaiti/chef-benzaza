import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Registration } from '../types';
import { Award, Loader2 } from 'lucide-react';

interface RegistrationFormProps {
  diplomaType: 'cfpa' | 'school';
  preselectedCourseId?: string;
  onSuccess: (registration: Registration) => void;
}

/**
 * Shared professional registration form with the exact same fields,
 * labels, validation, and submission structure as the Contact section.
 */
export const RegistrationForm: React.FC<RegistrationFormProps> = ({
  diplomaType,
  preselectedCourseId,
  onSuccess,
}) => {
  const { addRegistration, courses, language, t } = useApp();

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
  const [regCourseId, setRegCourseId] = useState(
    preselectedCourseId || courses[0]?.id || ''
  );
  const [regError, setRegError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedCourseId && courses.some((c) => c.id === preselectedCourseId)) {
      setRegCourseId(preselectedCourseId);
    }
  }, [preselectedCourseId, courses]);

  const handleRegistrationSubmit = async (e: React.FormEvent) => {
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

    const cleanLastName = lastName.trim();
    const cleanFirstName = firstName.trim();

    setIsSubmitting(true);
    const result = await addRegistration({
      courseId: regCourseId || courses[0]?.id || 'general',
      courseTitle,
      fullName: `${cleanLastName} ${cleanFirstName}`.trim(),
      lastName: cleanLastName,
      firstName: cleanFirstName,
      birthDetails: birthDetails.trim(),
      cin: cin.trim(),
      familyStatus: familyStatus.trim(),
      email: regEmail.trim() || undefined,
      profession: profession.trim(),
      phone: regPhone.trim(),
      secondaryPhone: secondaryPhone.trim() || undefined,
      fullAddress: fullAddress.trim(),
      educationLevel: educationLevel.trim(),
      diplomaType,
    });
    setIsSubmitting(false);

    if (!result.success || !result.registration) {
      setRegError(
        result.error ||
          (language === 'ar'
            ? 'تعذر حفظ التسجيل في قاعدة البيانات.'
            : "Impossible d'enregistrer votre inscription dans la base de données.")
      );
      return;
    }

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

    onSuccess(result.registration);
  };

  const diplomaLabel =
    diplomaType === 'cfpa' ? t('diplomaCfpaTitle') : t('diplomaSchoolTitle');

  return (
    <form onSubmit={handleRegistrationSubmit} className="space-y-8" noValidate>
      <div>
        <h3 className="text-2xl sm:text-3xl font-medium text-[#103B30] font-display">
          {language === 'ar'
            ? `استمارة التسجيل المهني — ${diplomaLabel}`
            : `Fiche d’Inscription Professionnelle — ${diplomaLabel}`}
        </h3>
        <p className="text-xs sm:text-sm text-[#525E58] mt-1">
          {language === 'ar'
            ? 'يرجى ملء جميع المعلومات بعناية لتأكيد طلب تسجيلك.'
            : 'Veuillez remplir soigneusement toutes les informations ci-dessous pour valider votre demande d’inscription.'}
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
          disabled={isSubmitting}
          className="w-full py-4 bg-[#103B30] hover:bg-[#0A261E] disabled:opacity-60 text-[#F6F4ED] font-semibold text-xs sm:text-sm uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          {isSubmitting ? (
            <Loader2 className="w-4 h-4 text-[#B99A53] animate-spin" />
          ) : (
            <Award className="w-4 h-4 text-[#B99A53]" />
          )}
          <span>
            {isSubmitting
              ? language === 'ar'
                ? 'جاري إرسال التسجيل...'
                : 'Envoi en cours...'
              : t('validateRegistration')}
          </span>
        </button>
      </div>
    </form>
  );
};
