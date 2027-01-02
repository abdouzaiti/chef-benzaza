import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X, CheckCircle, Printer, GraduationCap, Loader2 } from 'lucide-react';
import { Registration } from '../types';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedCourseId?: string;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  preselectedCourseId,
}) => {
  const { courses, addRegistration, t, language } = useApp();

  const [courseId, setCourseId] = useState(preselectedCourseId || (courses[0]?.id || ''));
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [schedule, setSchedule] = useState('Matinée (09h00 - 13h00)');
  const [message, setMessage] = useState('');

  const [submittedReg, setSubmittedReg] = useState<Registration | null>(null);
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string; submit?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedCourseId) {
      setCourseId(preselectedCourseId);
    }
  }, [preselectedCourseId]);

  if (!isOpen) return null;

  const selectedCourse = courses.find((c) => c.id === courseId) || courses[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { fullName?: string; phone?: string; submit?: string } = {};

    if (!fullName.trim()) newErrors.fullName = t('requiredField');
    if (!phone.trim()) {
      newErrors.phone = t('requiredField');
    } else if (phone.trim().length < 8) {
      newErrors.phone = 'Numéro de téléphone invalide';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    const result = await addRegistration({
      courseId: selectedCourse.id,
      courseTitle: selectedCourse.title[language] || selectedCourse.title.fr,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      dateOfBirth: dateOfBirth || undefined,
      preferredSchedule: schedule,
      message: message.trim() || undefined,
    });
    setIsSubmitting(false);

    if (!result.success || !result.registration) {
      setErrors({
        submit:
          result.error ||
          "Impossible d'enregistrer votre inscription dans la base de données.",
      });
      return;
    }

    setSubmittedReg(result.registration);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setSubmittedReg(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setDateOfBirth('');
    setMessage('');
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0A261E]/75 flex items-start sm:items-center justify-center p-3 sm:p-6">
      <div className="relative bg-[#FFFFFF] text-[#10241E] w-full max-w-xl border border-[#B99A53]/45 overflow-hidden my-4">
        {/* Header */}
        <div className="px-6 py-5 bg-[#103B30] border-b border-[#B99A53]/35 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <GraduationCap className="w-5 h-5 text-[#B99A53] shrink-0" />
            <div className="min-w-0">
              <h3 className="text-lg font-medium text-[#F6F4ED] font-display truncate">
                {t('regModalTitle')}
              </h3>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#B99A53] truncate">
                ECOLE CHEF BENZAZA — Mostaganem
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 text-[#F6F4ED]/80 hover:text-[#B99A53] transition-colors shrink-0 cursor-pointer"
            aria-label={t('close')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedReg ? (
            <div className="space-y-6 text-center py-2">
              <div className="w-12 h-12 mx-auto bg-[#103B30] text-[#B99A53] flex items-center justify-center">
                <CheckCircle className="w-6 h-6" />
              </div>

              <div>
                <h4 className="text-2xl font-medium text-[#103B30] font-display">
                  {t('regSuccessTitle')}
                </h4>
                <p className="text-xs text-[#525E58] mt-1 max-w-md mx-auto">
                  {t('regSuccessDesc')}
                </p>
              </div>

              <div
                id="registration-ticket"
                className="bg-[#F6F4ED] border border-[#103B30]/14 p-5 text-left rtl:text-right space-y-3"
              >
                <div className="flex flex-wrap justify-between items-center gap-2 border-b border-[#103B30]/12 pb-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#525E58] block">
                      Code Dossier
                    </span>
                    <span className="text-base font-bold font-mono text-[#103B30]">
                      {submittedReg.registrationCode}
                    </span>
                  </div>
                  <div className="text-left sm:text-right rtl:sm:text-left">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#525E58] block">
                      Statut
                    </span>
                    <span className="text-xs font-semibold text-[#8E7132] uppercase">
                      {t('status_pending')}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                  <div>
                    <span className="text-[#525E58] block">Candidat :</span>
                    <strong className="text-[#103B30] block mt-0.5 font-semibold">
                      {submittedReg.fullName}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#525E58] block">Téléphone :</span>
                    <strong className="text-[#103B30] block font-mono mt-0.5">
                      {submittedReg.phone}
                    </strong>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-[#525E58] block">Formation choisie :</span>
                    <strong className="text-[#8E7132] block mt-0.5">
                      {submittedReg.courseTitle}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#525E58] block">Session préférée :</span>
                    <span className="text-[#10241E] block mt-0.5">
                      {submittedReg.preferredSchedule}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#525E58] block">Lieu de formation :</span>
                    <span className="text-[#10241E] block mt-0.5">
                      Mostaganem (Siège Benzaza)
                    </span>
                  </div>
                </div>

                <div className="text-[11px] text-[#525E58] pt-3 border-t border-[#103B30]/12 italic">
                  {t('regSuccessNotice')}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex-1 py-3 px-4 bg-[#F6F4ED] border border-[#103B30]/20 text-xs font-semibold uppercase tracking-[0.12em] text-[#103B30] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>{t('downloadReceipt')}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 py-3 px-4 bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED] text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
                >
                  {t('close')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-[#525E58]">{t('regSubtitle')}</p>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1.5">
                  {t('selectCourse')} *
                </label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title[language] || c.title.fr} — {c.priceDZD} {t('dzd')}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1.5">
                    {t('fullName')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex: Karim Benali"
                    className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                  />
                  {errors.fullName && (
                    <p className="text-[11px] text-red-700 mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1.5">
                    {t('phone')} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t('phonePlaceholder')}
                    className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2 text-xs text-[#10241E] font-mono focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                  />
                  {errors.phone && (
                    <p className="text-[11px] text-red-700 mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1.5">
                    {t('email')}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@domaine.com"
                    className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1.5">
                    {t('dob')}
                  </label>
                  <input
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1.5">
                  {t('selectSchedule')}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    t('scheduleMorning'),
                    t('scheduleAfternoon'),
                    t('scheduleWeekend'),
                    t('scheduleAccelerated'),
                  ].map((item) => (
                    <label
                      key={item}
                      className={`flex items-center gap-2 p-2.5 border cursor-pointer text-xs transition-colors ${
                        schedule === item
                          ? 'border-[#103B30] bg-[#103B30] text-[#F6F4ED] font-semibold'
                          : 'border-[#103B30]/20 bg-[#F6F4ED] text-[#103B30] hover:bg-[#FFFFFF]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="schedule"
                        value={item}
                        checked={schedule === item}
                        onChange={(e) => setSchedule(e.target.value)}
                        className="accent-[#B99A53]"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1.5">
                  {t('message')}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Questions sur le matériel, projet professionnel, facilités de paiement..."
                  className="w-full bg-[#F6F4ED] border border-[#103B30]/20 p-3 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30] resize-none"
                />
              </div>

              {errors.submit && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs font-medium">
                  {errors.submit}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-[#103B30] hover:bg-[#0A261E] disabled:opacity-60 text-[#F6F4ED] font-semibold text-xs uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 text-[#B99A53] animate-spin" />}
                <span>{isSubmitting ? 'Envoi en cours...' : t('submitRegistration')}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
