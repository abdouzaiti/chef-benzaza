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
    <div className="bg-[#FFFFFF] text-[#10241E] py-12 sm:py-16">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-2">
            {filteredProducts.map((product) => {
              const qty = getQty(product.id);
              const isSweet =
                product.category === 'pastry' || product.category === 'bakery';
              const isPizza = product.category === 'pizza';

              return (
                <article
                  key={product.id}
                  className="group relative bg-[#FFFFFF] border border-[#103B30]/20 rounded-t-[170px] rounded-b-[28px] p-3 transition-all duration-300 hover:border-[#B99A53] flex flex-col justify-between"
                >
                  {/* Inner fine-drawn architectural double-line frame */}
                  <div className="border border-[#B99A53]/45 rounded-t-[158px] rounded-b-[20px] p-3 sm:p-4 flex-1 flex flex-col justify-between bg-[#F6F4ED]/35">
                    <div>
                      {/* Arched Portrait Frame */}
                      <div className="aspect-[4/3.6] rounded-t-[146px] rounded-b-lg bg-[#ECE8DB] overflow-hidden border border-[#103B30]/12">
                        <img
                          src={product.image}
                          alt={product.name[language] || product.name.fr}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </div>

                      {/* Drawn Line Divider + Bespoke Sweet / Culinary Line-Art Motif */}
                      <div className="flex items-center justify-center gap-3 pt-4 pb-2">
                        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B99A53]/65" />
                        <span
                          aria-hidden="true"
                          className="w-9 h-9 rounded-full border border-[#B99A53]/55 bg-[#FFFFFF] flex items-center justify-center text-[#103B30] shadow-xs"
                        >
                          {isSweet ? (
                            /* Fine-line Pâtisserie Entremet / Sweet Tartlet Drawing */
                            <svg
                              viewBox="0 0 28 28"
                              fill="none"
                              className="w-5 h-5"
                            >
                              <path
                                d="M6.5 16.5H21.5L19.8 22.2C19.5 23 18.8 23.5 18 23.5H10C9.2 23.5 8.5 23 8.2 22.2L6.5 16.5Z"
                                stroke="#103B30"
                                strokeWidth="1.3"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M6.2 16.5C5.4 14.3 7.1 12.2 9.4 12.4C10.2 10.1 12.9 9 15 10.1C16.8 8.9 19.6 9.8 20.4 12.1C22.4 12.2 23.3 14.4 21.8 16.5"
                                stroke="#B99A53"
                                strokeWidth="1.35"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <circle
                                cx="14"
                                cy="7"
                                r="2"
                                stroke="#103B30"
                                strokeWidth="1.3"
                              />
                              <path
                                d="M14 5C14.7 3.8 16 3.2 17 3.5"
                                stroke="#B99A53"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                              />
                              <path
                                d="M10.5 19.2V21M14 19.2V21M17.5 19.2V21"
                                stroke="#B99A53"
                                strokeWidth="1.15"
                                strokeLinecap="round"
                              />
                            </svg>
                          ) : isPizza ? (
                            /* Fine-line Artisan Wood-Fired Pizza Drawing */
                            <svg
                              viewBox="0 0 28 28"
                              fill="none"
                              className="w-5 h-5"
                            >
                              <path
                                d="M14 4.5L23 20.5C17.4 23.2 10.6 23.2 5 20.5L14 4.5Z"
                                stroke="#103B30"
                                strokeWidth="1.3"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M6.8 17.5C11.4 19.6 16.6 19.6 21.2 17.5"
                                stroke="#B99A53"
                                strokeWidth="1.35"
                                strokeLinecap="round"
                              />
                              <circle
                                cx="14"
                                cy="11.5"
                                r="1.3"
                                stroke="#B99A53"
                                strokeWidth="1.2"
                              />
                              <circle
                                cx="11.5"
                                cy="15.2"
                                r="1.2"
                                stroke="#103B30"
                                strokeWidth="1.2"
                              />
                              <circle
                                cx="16.4"
                                cy="15.2"
                                r="1.2"
                                stroke="#103B30"
                                strokeWidth="1.2"
                              />
                            </svg>
                          ) : (
                            /* Fine-line Gastronomie Cloche Drawing */
                            <svg
                              viewBox="0 0 28 28"
                              fill="none"
                              className="w-5 h-5"
                            >
                              <path
                                d="M6 18.5C6 13.5 9.6 9.5 14 9.5C18.4 9.5 22 13.5 22 18.5"
                                stroke="#103B30"
                                strokeWidth="1.3"
                                strokeLinecap="round"
                              />
                              <path
                                d="M4.5 18.5H23.5M7 21.5H21"
                                stroke="#B99A53"
                                strokeWidth="1.35"
                                strokeLinecap="round"
                              />
                              <circle
                                cx="14"
                                cy="7.5"
                                r="1.5"
                                stroke="#B99A53"
                                strokeWidth="1.3"
                              />
                            </svg>
                          )}
                        </span>
                        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B99A53]/65" />
                      </div>

                      {/* Centered Editorial Product Info */}
                      <div className="px-2 pb-4 text-center space-y-2">
                        <div className="flex items-center justify-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em]">
                          <span className="text-[#8E7132]">{product.category}</span>
                          <span aria-hidden="true" className="text-[#B99A53]">·</span>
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

                    {/* Sculpted Bottom Action Bar */}
                    <div className="pt-3 border-t border-[#103B30]/12 space-y-3 px-1">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.14em] text-[#525E58] block">
                            {t('unitPrice')}
                          </span>
                          <span className="text-sm font-semibold tabular-nums text-[#103B30]">
                            {product.priceDZD} {t('dzd')}
                          </span>
                        </div>

                        {product.stock > 0 && (
                          <div className="flex items-center rounded-full border border-[#B99A53]/50 bg-[#FFFFFF]">
                            <button
                              type="button"
                              onClick={() => setQty(product.id, qty - 1)}
                              className="px-2.5 py-1.5 text-[#525E58] hover:text-[#103B30] cursor-pointer"
                              aria-label="Diminuer la quantité"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 py-1 text-xs font-mono font-semibold text-[#103B30] tabular-nums">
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
                        className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                          product.stock <= 0
                            ? 'bg-[#ECE8DB] text-[#525E58] cursor-not-allowed'
                            : 'bg-[#103B30] hover:bg-[#B99A53] text-[#F6F4ED] hover:text-[#0A261E]'
                        }`}
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{t('addToCart')}</span>
                      </button>
                    </div>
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
