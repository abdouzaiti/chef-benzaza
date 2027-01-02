import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { ShoppingBag, Plus, Minus, Search, Truck, ShieldCheck, Sparkles } from 'lucide-react';
import { StickFigureGuide } from '../components/StickFigureGuide';

export const StoreView: React.FC = () => {
  const { products, addToCart, t, language, settings } = useApp();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const categories = [
    { id: 'all', label: t('filterAll') },
    { id: 'pastry', label: t('filterPastry') },
    { id: 'pizza', label: t('filterPizza') },
    { id: 'meals', label: t('filterMeals') },
    { id: 'bakery', label: t('filterBakery') },
  ];

  const filteredProducts = products.filter((prod) => {
    const matchesCat = activeCategory === 'all' || prod.category === activeCategory;
    const nameStr = (prod.name[language] || prod.name.fr).toLowerCase();
    const descStr = (prod.description[language] || prod.description.fr).toLowerCase();
    const matchesSearch =
      nameStr.includes(searchQuery.toLowerCase()) || descStr.includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const getQty = (id: string) => quantities[id] || 1;
  const setQty = (id: string, val: number) => {
    setQuantities((prev) => ({ ...prev, [id]: Math.max(1, val) }));
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product, getQty(product.id));
  };

  return (
    <div className="bg-[#F6F4ED] text-[#10241E] py-12 sm:py-16">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Editorial Storefront Header */}
        <header className="pb-8 border-b border-[#103B30]/14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
              {language === 'ar' ? 'إبداعات ورشات المدرسة' : 'La Boutique Artisanale'}
            </div>
            <h1 className="text-3xl sm:text-5xl font-medium text-[#103B30] font-display leading-[1.08]">
              {t('storeTitle')}
            </h1>
            <p className="text-sm text-[#525E58] leading-relaxed">
              {t('storeSubtitle')}. Préparations réalisées dans nos ateliers à Mostaganem avec livraison wilaya ou retrait sur place.
            </p>
          </div>
          <StickFigureGuide
            variant="click-here"
            surface="light"
            pointDirection="down"
            compact
            labelFr="Allez, commandez !"
            labelAr="هيّا، اطلب الآن!"
            className="shrink-0"
          />
        </header>

        {/* Architectural Trust Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 bg-[#FFFFFF] border border-[#103B30]/14 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#103B30]/14">
          <div className="p-5 flex items-center gap-4">
            <Truck className="w-5 h-5 text-[#B99A53] shrink-0" />
            <div className="text-xs">
              <strong className="block text-[#103B30] font-semibold">
                Livraison Wilaya de Mostaganem
              </strong>
              <span className="text-[#525E58]">
                Gratuite dès {settings.freeDeliveryThreshold} {t('dzd')}
              </span>
            </div>
          </div>

          <div className="p-5 flex items-center gap-4">
            <Sparkles className="w-5 h-5 text-[#B99A53] shrink-0" />
            <div className="text-xs">
              <strong className="block text-[#103B30] font-semibold">100% Fait Maison</strong>
              <span className="text-[#525E58]">Matières premières de haute gastronomie</span>
            </div>
          </div>

          <div className="p-5 flex items-center gap-4">
            <ShieldCheck className="w-5 h-5 text-[#B99A53] shrink-0" />
            <div className="text-xs">
              <strong className="block text-[#103B30] font-semibold">Paiement à la Livraison</strong>
              <span className="text-[#525E58]">Réglez en espèces à réception</span>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs & Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#103B30] text-[#F6F4ED] border-[#103B30]'
                    : 'bg-[#FFFFFF] text-[#525E58] border-[#103B30]/14 hover:border-[#103B30] hover:text-[#103B30]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#525E58] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher une création..."
              className="w-full pl-10 pr-4 rtl:pl-4 rtl:pr-10 py-2.5 text-xs bg-[#FFFFFF] border border-[#103B30]/20 text-[#10241E] focus:outline-none focus:border-[#103B30]"
            />
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#FFFFFF] border border-[#103B30]/14">
            <ShoppingBag className="w-10 h-10 mx-auto text-[#103B30]/50 mb-3" />
            <h3 className="text-xl font-medium font-display text-[#103B30]">
              Aucun produit disponible
            </h3>
            <p className="text-xs text-[#525E58] mt-1">
              Modifiez vos critères pour voir nos douceurs.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const qty = getQty(product.id);
              return (
                <article
                  key={product.id}
                  className="bg-[#FFFFFF] border border-[#103B30]/14 flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-[#ECE8DB] border-b border-[#103B30]/10">
                      <img
                        src={product.image}
                        alt={product.name[language] || product.name.fr}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-6 space-y-2.5">
                      <div className="text-[11px] font-medium uppercase tracking-[0.14em] flex items-center justify-between">
                        <span className="text-[#8E7132]">{product.category}</span>
                        <span className={product.stock > 0 ? 'text-[#103B30]' : 'text-red-700'}>
                          {product.stock > 0 ? `En stock (${product.stock})` : 'Rupture'}
                        </span>
                      </div>

                      <h2 className="text-xl font-medium text-[#103B30] font-display leading-snug">
                        {product.name[language] || product.name.fr}
                      </h2>

                      <p className="text-xs text-[#525E58] line-clamp-2 leading-relaxed">
                        {product.description[language] || product.description.fr}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-4 border-t border-[#103B30]/10 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.14em] text-[#525E58] block">
                          {t('unitPrice')}
                        </span>
                        <span className="text-base font-semibold font-mono text-[#103B30] tabular-nums">
                          {product.priceDZD} {t('dzd')}
                        </span>
                      </div>

                      {product.stock > 0 && (
                        <div className="flex items-center border border-[#103B30]/20 bg-[#F6F4ED]">
                          <button
                            type="button"
                            onClick={() => setQty(product.id, qty - 1)}
                            className="px-2.5 py-1.5 text-[#525E58] hover:text-[#103B30] cursor-pointer"
                            aria-label="Diminuer la quantité"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 py-1 text-xs font-mono font-semibold text-[#103B30] tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(product.id, qty + 1)}
                            className="px-2.5 py-1.5 text-[#525E58] hover:text-[#103B30] cursor-pointer"
                            aria-label="Augmenter la quantité"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock <= 0}
                      className={`w-full py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                        product.stock <= 0
                          ? 'bg-[#ECE8DB] text-[#525E58] cursor-not-allowed'
                          : 'bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED]'
                      }`}
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#B99A53]" />
                      <span>{t('addToCart')}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
