import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, CheckCircle, Printer, ShoppingBag, Truck, Store, Loader2 } from 'lucide-react';
import { Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { cart, cartSubtotal, deliveryFee, createOrder, t, settings } = useApp();

  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [commune, setCommune] = useState('Mostaganem Centre');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{
    customerName?: string;
    customerPhone?: string;
    address?: string;
    submit?: string;
  }>({});

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { customerName?: string; customerPhone?: string; address?: string; submit?: string } = {};

    if (cart.length === 0) {
      newErrors.submit = 'Votre panier est vide. Ajoutez au moins un produit avant de commander.';
    }
    if (!customerName.trim()) newErrors.customerName = t('requiredField');
    if (!customerPhone.trim()) {
      newErrors.customerPhone = t('requiredField');
    } else if (customerPhone.trim().length < 8) {
      newErrors.customerPhone = 'Numéro invalide';
    }
    if (deliveryType === 'delivery' && !address.trim()) {
      newErrors.address = t('requiredField');
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    const result = await createOrder({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      deliveryType,
      address: deliveryType === 'delivery' ? address.trim() : settings.address,
      wilaya: 'Mostaganem',
      commune: deliveryType === 'delivery' ? commune : 'Mostaganem (Retrait boutique)',
      notes: notes.trim() || undefined,
      paymentMethod: deliveryType === 'delivery' ? 'cod' : 'pickup_cash',
    });
    setIsSubmitting(false);

    if (!result.success || !result.order) {
      setErrors({
        submit:
          result.error ||
          "Impossible d'enregistrer votre commande dans la base de données.",
      });
      return;
    }

    setConfirmedOrder(result.order);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setConfirmedOrder(null);
    setCustomerName('');
    setCustomerPhone('');
    setAddress('');
    setNotes('');
    setErrors({});
    onClose();
  };

  const currentFee = deliveryType === 'pickup' ? 0 : deliveryFee;
  const currentTotal = cartSubtotal + currentFee;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0A261E]/75 flex items-start sm:items-center justify-center p-3 sm:p-6">
      <div className="relative bg-[#FFFFFF] text-[#10241E] w-full max-w-xl border border-[#B99A53]/45 overflow-hidden my-4">
        {/* Header */}
        <div className="px-6 py-5 bg-[#103B30] border-b border-[#B99A53]/35 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <ShoppingBag className="w-5 h-5 text-[#B99A53] shrink-0" />
            <div className="min-w-0">
              <h3 className="text-lg font-medium text-[#F6F4ED] font-display truncate">
                {t('checkoutTitle')}
              </h3>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#B99A53] truncate">
                Boutique Artisanale — Mostaganem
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
          {confirmedOrder ? (
            <div className="space-y-6 text-center py-2">
              <div className="w-12 h-12 mx-auto bg-[#103B30] text-[#B99A53] flex items-center justify-center">
                <CheckCircle className="w-6 h-6" />
              </div>

              <div>
                <h4 className="text-2xl font-medium text-[#103B30] font-display">
                  {t('orderSuccessTitle')}
                </h4>
                <p className="text-xs text-[#525E58] mt-1">{t('orderSuccessDesc')}</p>
              </div>

              <div className="bg-[#F6F4ED] border border-[#103B30]/14 p-5 text-left rtl:text-right space-y-3">
                <div className="flex flex-wrap justify-between items-center gap-2 border-b border-[#103B30]/12 pb-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#525E58] block">
                      N° Commande
                    </span>
                    <span className="text-base font-bold font-mono text-[#103B30]">
                      {confirmedOrder.orderCode}
                    </span>
                  </div>
                  <div className="text-left sm:text-right rtl:sm:text-left">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#525E58] block">
                      Paiement
                    </span>
                    <span className="text-xs font-semibold text-[#103B30] uppercase">
                      {confirmedOrder.paymentMethod === 'cod'
                        ? 'Espèces à la livraison'
                        : 'Espèces au retrait'}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 py-1 text-xs">
                  <div className="text-[#103B30] font-semibold mb-1">Articles commandés :</div>
                  {confirmedOrder.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between gap-2 text-[#525E58]">
                      <span>
                        {it.quantity}x {it.name}
                      </span>
                      <span className="font-mono tabular-nums text-[#103B30] font-medium shrink-0">
                        {it.unitPrice * it.quantity} {t('dzd')}
                      </span>
                    </div>
                  ))}
                  <div className="border-t border-[#103B30]/12 pt-2 flex justify-between text-[#525E58]">
                    <span>{t('deliveryFee')} :</span>
                    <span className="font-mono tabular-nums text-[#103B30]">
                      {confirmedOrder.deliveryFee === 0
                        ? t('deliveryFree')
                        : `${confirmedOrder.deliveryFee} ${t('dzd')}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-[#103B30] pt-1">
                    <span>{t('totalAmount')} :</span>
                    <span className="font-mono tabular-nums">
                      {confirmedOrder.total} {t('dzd')}
                    </span>
                  </div>
                </div>

                <div className="text-[11px] text-[#525E58] pt-3 border-t border-[#103B30]/12">
                  {confirmedOrder.deliveryType === 'delivery' ? (
                    <p>
                      <strong className="text-[#103B30]">Livraison à :</strong>{' '}
                      {confirmedOrder.address}, {confirmedOrder.commune} ({confirmedOrder.wilaya}).
                      Contact : {confirmedOrder.customerPhone} ({confirmedOrder.customerName}).
                    </p>
                  ) : (
                    <p>
                      <strong className="text-[#103B30]">Retrait sur place :</strong> À l’École Chef
                      Benzaza, {settings.address}, Mostaganem.
                    </p>
                  )}
                  <p className="mt-1 text-[#8E7132] italic">{t('orderSuccessPhoneNotice')}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex-1 py-3 px-4 bg-[#F6F4ED] border border-[#103B30]/20 text-xs font-semibold uppercase tracking-[0.12em] text-[#103B30] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimer le reçu</span>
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
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-2">
                  {t('deliveryMethod')}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryType('delivery')}
                    className={`p-3.5 border text-left rtl:text-right flex items-start gap-3 transition-colors cursor-pointer ${
                      deliveryType === 'delivery'
                        ? 'border-[#103B30] bg-[#103B30] text-[#F6F4ED]'
                        : 'border-[#103B30]/20 bg-[#F6F4ED] text-[#103B30]'
                    }`}
                  >
                    <Truck
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        deliveryType === 'delivery' ? 'text-[#B99A53]' : 'text-[#103B30]'
                      }`}
                    />
                    <div>
                      <span className="block text-xs font-semibold">Livraison à domicile</span>
                      <span className="text-[11px] opacity-75">Wilaya de Mostaganem</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryType('pickup')}
                    className={`p-3.5 border text-left rtl:text-right flex items-start gap-3 transition-colors cursor-pointer ${
                      deliveryType === 'pickup'
                        ? 'border-[#103B30] bg-[#103B30] text-[#F6F4ED]'
                        : 'border-[#103B30]/20 bg-[#F6F4ED] text-[#103B30]'
                    }`}
                  >
                    <Store
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        deliveryType === 'pickup' ? 'text-[#B99A53]' : 'text-[#103B30]'
                      }`}
                    />
                    <div>
                      <span className="block text-xs font-semibold">Retrait à l’École</span>
                      <span className="text-[11px] opacity-75">Gratuit (Mostaganem Centre)</span>
                    </div>
                  </button>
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
                    placeholder="Ex: Amina Mokhtari"
                    className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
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
                    className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] font-mono focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                  />
                  {errors.customerPhone && (
                    <p className="text-[11px] text-red-700 mt-1">{errors.customerPhone}</p>
                  )}
                </div>
              </div>

              {deliveryType === 'delivery' && (
                <div className="space-y-3 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1">
                        {t('wilaya')}
                      </label>
                      <input
                        type="text"
                        disabled
                        value="27 - Mostaganem"
                        className="w-full bg-[#ECE8DB] border border-[#103B30]/15 px-3 py-2 text-xs text-[#525E58] cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1">
                        {t('commune')} *
                      </label>
                      <select
                        value={commune}
                        onChange={(e) => setCommune(e.target.value)}
                        className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3 py-2 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                      >
                        <option value="Mostaganem Centre">Mostaganem Centre</option>
                        <option value="Salamandre">Salamandre</option>
                        <option value="Front de Mer">Front de Mer</option>
                        <option value="Mazagran">Mazagran</option>
                        <option value="Stidia">Stidia</option>
                        <option value="Kharouba">Kharouba</option>
                        <option value="Tidjelit">Tidjelit</option>
                        <option value="Hassi Mameche">Hassi Mameche</option>
                        <option value="Sayada">Sayada</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1">
                      {t('deliveryAddress')} *
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t('deliveryAddressPlaceholder')}
                      className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2.5 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                    />
                    {errors.address && (
                      <p className="text-[11px] text-red-700 mt-1">{errors.address}</p>
                    )}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#103B30] mb-1">
                  Instructions de livraison (optionnel)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex: Livrer entre 12h et 14h..."
                  className="w-full bg-[#F6F4ED] border border-[#103B30]/20 px-3.5 py-2 text-xs text-[#10241E] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#103B30]"
                />
              </div>

              <div className="p-3.5 bg-[#F6F4ED] border border-[#103B30]/14 text-xs space-y-1">
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#525E58] block">
                  {t('paymentMethod')}
                </span>
                <p className="font-semibold text-[#103B30]">
                  {deliveryType === 'delivery'
                    ? 'Espèces à la livraison (Cash on Delivery)'
                    : 'Paiement en espèces au comptoir de l’école'}
                </p>
              </div>

              <div className="bg-[#F6F4ED] p-4 border border-[#103B30]/14 text-xs space-y-1.5">
                <div className="flex justify-between text-[#525E58]">
                  <span>
                    {t('subtotal')} ({cart.reduce((a, b) => a + b.quantity, 0)} articles)
                  </span>
                  <span className="font-mono tabular-nums text-[#103B30] font-medium">
                    {cartSubtotal} {t('dzd')}
                  </span>
                </div>
                <div className="flex justify-between text-[#525E58]">
                  <span>{t('deliveryFee')}</span>
                  <span className="font-mono tabular-nums text-[#103B30] font-medium">
                    {currentFee === 0 ? t('deliveryFree') : `${currentFee} ${t('dzd')}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#103B30] pt-2 border-t border-[#103B30]/14">
                  <span>{t('totalAmount')}</span>
                  <span className="font-mono tabular-nums">
                    {currentTotal} {t('dzd')}
                  </span>
                </div>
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
                <span>{isSubmitting ? 'Envoi en cours...' : t('confirmOrder')}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
