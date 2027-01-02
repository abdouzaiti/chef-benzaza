import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X, CheckCircle, Printer, Scissors, AlertCircle, Loader2 } from 'lucide-react';
import { AppointmentBooking, HairSalonService } from '../types';

interface SalonBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
}

export const SalonBookingModal: React.FC<SalonBookingModalProps> = ({
  isOpen,
  onClose,
  preselectedServiceId,
}) => {
  const { services, appointments, createAppointment, t, settings, language } = useApp();

  const womenServices = services.filter((s: HairSalonService) => s.category === 'women');
  const [serviceId, setServiceId] = useState(preselectedServiceId || (womenServices[0]?.id || ''));
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('10:00');
  const [notes, setNotes] = useState('');

  const [confirmedBooking, setConfirmedBooking] = useState<AppointmentBooking | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ customerName?: string; customerPhone?: string }>({});

  useEffect(() => {
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  if (!isOpen) return null;

  const selectedService: HairSalonService =
    womenServices.find((s: HairSalonService) => s.id === serviceId) || womenServices[0];

  const timeSlots = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

  const isSlotBooked = (slot: string) => {
    return appointments.some(
      (b: AppointmentBooking) => b.date === date && b.timeSlot === slot && b.status !== 'cancelled'
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const newErrors: { customerName?: string; customerPhone?: string } = {};
    if (!selectedService) {
      setErrorMessage('Aucune prestation disponible pour le moment.');
      return;
    }
    if (!customerName.trim()) newErrors.customerName = t('requiredField');
    if (!customerPhone.trim()) {
      newErrors.customerPhone = t('requiredField');
    } else if (customerPhone.trim().length < 8) {
      newErrors.customerPhone = 'Numéro invalide';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    const result = await createAppointment({
      serviceId: selectedService.id,
      serviceTitle: selectedService.title[language] || selectedService.title.fr,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      date,
      timeSlot,
      notes: notes.trim() || undefined,
    });
    setIsSubmitting(false);

    if (!result.success || !result.booking) {
      setErrorMessage(result.error || t('bookingConflictError'));
      return;
    }

    setConfirmedBooking(result.booking);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setConfirmedBooking(null);
    setCustomerName('');
    setCustomerPhone('');
    setNotes('');
    setErrorMessage(null);
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0A261E]/75 flex items-start sm:items-center justify-center p-3 sm:p-6">
      <div className="relative bg-[#FFFFFF] text-[#10241E] w-full max-w-lg border border-[#B99A53]/45 overflow-hidden my-4">
        <div className="px-6 py-5 bg-[#103B30] border-b border-[#B99A53]/35 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Scissors className="w-5 h-5 text-[#B99A53] shrink-0" />
            <div className="min-w-0">
              <h3 className="text-lg font-medium text-[#F6F4ED] font-display truncate">
                {t('bookAppointment')}
              </h3>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#B99A53] truncate">
                Salon d&apos;Application — Mostaganem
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
          {confirmedBooking ? (
            <div className="space-y-6 text-center py-2">
              <div className="w-12 h-12 mx-auto bg-[#103B30] text-[#B99A53] flex items-center justify-center">
                <CheckCircle className="w-6 h-6" />
              </div>

              <div>
                <h4 className="text-2xl font-medium text-[#103B30] font-display">
                  {t('bookingSuccessTitle')}
                </h4>
                <p className="text-xs text-[#525E58] mt-1">{t('bookingSuccessDesc')}</p>
              </div>

              <div className="bg-[#F6F4ED] border border-[#103B30]/14 p-5 text-left rtl:text-right space-y-3">
                <div className="flex flex-wrap justify-between items-center gap-2 border-b border-[#103B30]/12 pb-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#525E58] block">
                      Code Rendez-vous
                    </span>
                    <span className="text-base font-bold font-mono text-[#103B30]">
                      {confirmedBooking.bookingCode}
                    </span>
                  </div>
                  <div className="text-left sm:text-right rtl:sm:text-left">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#525E58] block">
                      Date &amp; Heure
                    </span>
                    <span className="text-xs font-semibold text-[#103B30] font-mono">
                      {confirmedBooking.date} · {confirmedBooking.timeSlot}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 py-1 text-xs">
                  <div>
                    <span className="text-[#525E58] block">Prestation :</span>
                    <strong className="text-[#103B30] block mt-0.5 font-semibold">
                      {confirmedBooking.serviceTitle}
                    </strong>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <span className="text-[#525E58] block">Client :</span>
                      <span className="text-[#10241E] block mt-0.5">
                        {confirmedBooking.customerName}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#525E58] block">Téléphone :</span>
                      <span className="text-[#10241E] font-mono block mt-0.5">
                        {confirmedBooking.customerPhone}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-[#525E58] pt-3 border-t border-[#103B30]/12">
                  Lieu : Salon d’application École Chef Benzaza, {settings.address}, Mostaganem.
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex-1 py-3 px-4 bg-[#F6F4ED] border border-[#103B30]/20 text-xs font-semibold uppercase tracking-[0.12em] text-[#103B30] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimer le coupon</span>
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
              {errorMessage && (
                <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1.5">
                  Prestation souhaitée *
                </label>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                >
                  {womenServices.map((s: HairSalonService) => (
                    <option key={s.id} value={s.id}>
                      {s.title[language] || s.title.fr} ({s.durationMinutes} min) — {s.priceDZD}{' '}
                      {t('dzd')}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1.5">
                    {t('appointmentDate')} *
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1.5">
                    {t('appointmentTime')} *
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2 text-xs text-[#10241E] font-mono focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                  >
                    {timeSlots.map((slot) => {
                      const booked = isSlotBooked(slot);
                      return (
                        <option key={slot} value={slot} disabled={booked}>
                          {slot} {booked ? '(Déjà réservé)' : '(Disponible)'}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1.5">
                    {t('fullName')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex: Sara Benali"
                    className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                  />
                  {errors.customerName && (
                    <p className="text-[11px] text-red-700 mt-1">{errors.customerName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1.5">
                    {t('phone')} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={t('phonePlaceholder')}
                    className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2 text-xs text-[#10241E] font-mono focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                  />
                  {errors.customerPhone && (
                    <p className="text-[11px] text-red-700 mt-1">{errors.customerPhone}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1.5">
                  {t('notes')}
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex: Brushing wavy, soin kératine, couleur souhaitée..."
                  className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                />
              </div>

              <button
                type="submit"
                disabled={isSlotBooked(timeSlot) || isSubmitting}
                className={`w-full py-3.5 font-semibold text-xs uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  isSlotBooked(timeSlot)
                    ? 'bg-[#ECE8DB] text-[#525E58] cursor-not-allowed'
                    : 'bg-[#103B30] hover:bg-[#0A261E] disabled:opacity-60 text-[#F6F4ED]'
                }`}
              >
                {isSubmitting && <Loader2 className="w-4 h-4 text-[#B99A53] animate-spin" />}
                <span>
                  {isSubmitting
                    ? 'Envoi en cours...'
                    : isSlotBooked(timeSlot)
                    ? 'Créneau non disponible'
                    : t('submitBooking')}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
