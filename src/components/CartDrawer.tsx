import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';

interface CartDrawerProps {
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onOpenCheckout }) => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartSubtotal,
    deliveryFee,
    cartTotal,
    removeFromCart,
    updateCartQuantity,
    t,
    settings,
    language,
    isRtl,
  } = useApp();

  if (!isCartOpen) return null;

  const freeDeliveryRemaining = Math.max(0, settings.freeDeliveryThreshold - cartSubtotal);
  const freeDeliveryPercent = Math.min(100, (cartSubtotal / settings.freeDeliveryThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-[#0A261E]/65 transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 rtl:right-auto rtl:left-0 max-w-full flex pl-4 sm:pl-10 rtl:pl-0 rtl:pr-4 sm:rtl:pr-10">
        <div className="w-screen max-w-md bg-[#FFFFFF] text-[#10241E] border-l rtl:border-l-0 rtl:border-r border-[#103B30]/20 flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 border-b border-[#B99A53]/30 bg-[#103B30] flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <ShoppingBag className="w-4 h-4 text-[#B99A53] shrink-0" />
              <h3 className="text-base font-medium text-[#F6F4ED] font-display tracking-wide truncate">
                {t('cart')} ({cart.reduce((a, b) => a + b.quantity, 0)})
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 text-[#F6F4ED]/80 hover:text-[#B99A53] transition-colors shrink-0 cursor-pointer"
              aria-label={t('close')}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free delivery progress */}
          <div className="px-6 py-3.5 bg-[#F6F4ED] border-b border-[#103B30]/12 text-xs">
            {freeDeliveryRemaining > 0 ? (
              <p className="text-[#525E58]">
                {language === 'ar' ? (
                  <>
                    أضف{' '}
                    <strong className="text-[#103B30] tabular-nums font-mono">
                      {freeDeliveryRemaining} دج
                    </strong>{' '}
                    للاستفادة من التوصيل المجاني بمستغانم
                  </>
                ) : (
                  <>
                    Ajoutez{' '}
                    <strong className="text-[#103B30] tabular-nums font-mono">
                      {freeDeliveryRemaining} DZD
                    </strong>{' '}
                    pour la livraison offerte à Mostaganem.
                  </>
                )}
              </p>
            ) : (
              <p className="text-[#103B30] font-semibold">
                {t('deliveryFree')} activée pour Mostaganem.
              </p>
            )}
            <div className="w-full bg-[#ECE8DB] h-1 mt-2.5 overflow-hidden">
              <div
                className="bg-[#103B30] h-full transition-all duration-300"
                style={{ width: `${freeDeliveryPercent}%` }}
              />
            </div>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <ShoppingBag className="w-8 h-8 mx-auto text-[#103B30]/40" />
                <h4 className="text-lg font-medium font-display text-[#103B30]">
                  {t('cartEmpty')}
                </h4>
                <p className="text-xs text-[#525E58] max-w-xs mx-auto leading-relaxed">
                  {t('cartEmptyDesc')}
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3.5 p-3.5 bg-[#F6F4ED] border border-[#103B30]/14"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name[language] || item.product.name.fr}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 object-cover bg-[#ECE8DB] shrink-0 border border-[#103B30]/10"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-semibold text-[#103B30] truncate">
                        {item.product.name[language] || item.product.name.fr}
                      </h4>
                      <p className="text-xs text-[#8E7132] font-semibold font-mono tabular-nums mt-0.5">
                        {item.product.priceDZD} {t('dzd')}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-[#103B30]/10">
                      <div className="flex items-center bg-[#FFFFFF] border border-[#103B30]/20">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-1 text-[#525E58] hover:text-[#103B30] cursor-pointer"
                          aria-label="Diminuer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 py-0.5 text-xs font-mono tabular-nums text-[#103B30] font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-1 text-[#525E58] hover:text-[#103B30] cursor-pointer"
                          aria-label="Augmenter"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-[#525E58] hover:text-red-700 p-1 transition-colors cursor-pointer"
                        title={t('delete')}
                        aria-label={t('delete')}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Checkout Panel */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-[#103B30]/14 bg-[#F6F4ED] space-y-4">
              <div className="space-y-1.5 text-xs text-[#525E58]">
                <div className="flex justify-between">
                  <span>{t('subtotal')}</span>
                  <span className="font-mono tabular-nums text-[#103B30] font-semibold">
                    {cartSubtotal} {t('dzd')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{t('deliveryFee')}</span>
                  <span className="font-mono tabular-nums text-[#103B30] font-semibold">
                    {deliveryFee === 0 ? t('deliveryFree') : `${deliveryFee} ${t('dzd')}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#103B30] pt-2.5 border-t border-[#103B30]/14">
                  <span>{t('totalAmount')}</span>
                  <span className="font-mono tabular-nums">
                    {cartTotal} {t('dzd')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  onOpenCheckout();
                }}
                className="w-full py-3.5 bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED] font-semibold text-xs uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t('proceedCheckout')}</span>
                <ArrowRight className={`w-4 h-4 text-[#B99A53] ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
