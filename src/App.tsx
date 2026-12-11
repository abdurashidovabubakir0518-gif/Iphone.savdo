import { useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, Search, ShoppingBag, X } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { GuaranteeSection } from './components/GuaranteeSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { IPHONE_CATALOG } from './data/iphones';
import type {
  CartItem,
  CurrencyCode,
  IphoneProduct,
  IphoneSeries,
  OrderReceipt,
  PaymentMethod,
  StorageSize,
} from './types/store';
import { USD_TO_UZS_RATE } from './utils/currency';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'battery-desc';

const STORAGE_FILTERS: Array<StorageSize | 'ALL'> = [
  'ALL',
  '128 GB',
  '256 GB',
  '512 GB',
  '1 TB',
];

const SERIES_FILTERS: Array<{ value: IphoneSeries | 'ALL'; label: string }> = [
  { value: 'ALL', label: 'Barchasi' },
  { value: '17', label: '17 seriyasi' },
  { value: '16', label: '16 seriyasi' },
  { value: '15', label: '15 seriyasi' },
];

const CURRENCY_KEY = 'tm_currency';
const CART_KEY = 'tm_cart';
const RECEIPT_KEY = 'tm_last_receipt';

function readStoredCurrency(): CurrencyCode {
  try {
    const saved = localStorage.getItem(CURRENCY_KEY);
    return saved === 'UZS' ? 'UZS' : 'USD';
  } catch {
    return 'USD';
  }
}

function readStoredCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStoredReceipt(): OrderReceipt | null {
  try {
    const raw = localStorage.getItem(RECEIPT_KEY);
    return raw ? (JSON.parse(raw) as OrderReceipt) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [currency, setCurrency] = useState<CurrencyCode>(readStoredCurrency);
  const [cart, setCart] = useState<CartItem[]>(readStoredCart);
  const [lastReceipt, setLastReceipt] = useState<OrderReceipt | null>(readStoredReceipt);

  const [searchQuery, setSearchQuery] = useState('');
  const [seriesFilter, setSeriesFilter] = useState<IphoneSeries | 'ALL'>('ALL');
  const [storageFilter, setStorageFilter] = useState<StorageSize | 'ALL'>('ALL');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [detailState, setDetailState] = useState<{
    product: IphoneProduct;
    storage: StorageSize;
    colorId: string;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_KEY, currency);
    } catch {
      // Ignore storage quota errors
    }
  }, [currency]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (lastReceipt) {
        localStorage.setItem(RECEIPT_KEY, JSON.stringify(lastReceipt));
      } else {
        localStorage.removeItem(RECEIPT_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [lastReceipt]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = IPHONE_CATALOG.filter((product) => {
      if (seriesFilter !== 'ALL' && product.series !== seriesFilter) {
        return false;
      }
      if (
        storageFilter !== 'ALL' &&
        !product.storageOptions.some((s) => s.size === storageFilter)
      ) {
        return false;
      }
      if (query) {
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesTagline = product.tagline.toLowerCase().includes(query);
        const matchesChip = product.chip.toLowerCase().includes(query);
        if (!matchesName && !matchesTagline && !matchesChip) {
          return false;
        }
      }
      return true;
    });

    const getComparablePrice = (item: IphoneProduct) => {
      if (storageFilter !== 'ALL') {
        const match = item.storageOptions.find((s) => s.size === storageFilter);
        if (match) return match.priceUsd;
      }
      return item.storageOptions[0].priceUsd;
    };

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') {
        return getComparablePrice(a) - getComparablePrice(b);
      }
      if (sortBy === 'price-desc') {
        return getComparablePrice(b) - getComparablePrice(a);
      }
      if (sortBy === 'battery-desc') {
        return b.batteryCapacityMah - a.batteryCapacityMah;
      }
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [searchQuery, seriesFilter, storageFilter, sortBy]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToCart = (
    product: IphoneProduct,
    storage: StorageSize,
    colorId: string,
    openCartImmediately = false
  ) => {
    const storageObj =
      product.storageOptions.find((s) => s.size === storage) ??
      product.storageOptions[0];
    const colorObj =
      product.colors.find((c) => c.id === colorId) ?? product.colors[0];
    const key = `${product.id}__${storageObj.size}__${colorObj.id}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          productName: product.name,
          series: product.series,
          storage: storageObj.size,
          colorName: colorObj.name,
          colorHex: colorObj.hex,
          image: colorObj.image,
          batteryHealthPercent: product.batteryHealthPercent,
          unitPriceUsd: storageObj.priceUsd,
          quantity: 1,
        },
      ];
    });

    if (openCartImmediately) {
      setIsCartOpen(true);
    } else {
      setToastMessage(`${product.name} (${storageObj.size}) savatga qo‘shildi`);
    }
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (payload: {
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
    paymentMethod: PaymentMethod;
  }): OrderReceipt => {
    const totalUsd = cart.reduce(
      (sum, item) => sum + item.unitPriceUsd * item.quantity,
      0
    );
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const receipt: OrderReceipt = {
      orderNumber: `#TM-${randomSuffix}`,
      createdAt: new Date().toISOString(),
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      deliveryAddress: payload.deliveryAddress,
      paymentMethod: payload.paymentMethod,
      currency,
      totalUsd,
      items: cart,
    };

    setLastReceipt(receipt);
    setCart([]);
    return receipt;
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSeriesFilter('ALL');
    setStorageFilter('ALL');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-[#F4F4F5]">
      <Navbar cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <HeroSection />

        <section id="katalog" className="py-12 sm:py-16 bg-[#09090B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F5]">
                  Yangi iPhone Katalogi
                </h2>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">
                  Model, xotira hajmi va rangni tanlang — barcha qurilmalar 100%
                  batareyka holati bilan.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono tabular-nums text-[#A1A1AA]">
                  1 USD = {USD_TO_UZS_RATE.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so‘m
                </span>
                <div
                  role="group"
                  aria-label="Valyutani tanlash"
                  className="inline-flex p-1 rounded-xl bg-[#141518] border border-white/[0.08]"
                >
                  <button
                    type="button"
                    onClick={() => setCurrency('USD')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-mono font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      currency === 'USD'
                        ? 'bg-[#F4F4F5] text-[#09090B]'
                        : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                    }`}
                  >
                    USD ($)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency('UZS')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-mono font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      currency === 'UZS'
                        ? 'bg-[#F4F4F5] text-[#09090B]'
                        : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                    }`}
                  >
                    So‘m (UZS)
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Model yoki protsessor bo‘yicha qidirish..."
                    className="w-full pl-10 pr-4 py-2.5 min-h-[42px] rounded-xl bg-[#141518] border border-white/[0.08] text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:outline-none focus:border-[#D6B28E]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#141518] border border-white/[0.08]">
                    {SERIES_FILTERS.map((tab) => {
                      const active = seriesFilter === tab.value;
                      return (
                        <button
                          key={tab.value}
                          type="button"
                          onClick={() => setSeriesFilter(tab.value)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#F4F4F5] text-[#09090B]'
                              : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative inline-flex items-center">
                    <ArrowUpDown className="w-3.5 h-3.5 text-[#A1A1AA] absolute left-3 pointer-events-none" />
                    <select
                      aria-label="Saralash"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="pl-8 pr-8 py-2 min-h-[40px] rounded-xl bg-[#141518] border border-white/[0.08] text-xs font-medium text-[#E4E4E7] focus:outline-none focus:border-[#D6B28E] cursor-pointer"
                    >
                      <option value="featured">Tavsiya etilgan</option>
                      <option value="price-asc">Narxi: arzondan qimmatga</option>
                      <option value="price-desc">Narxi: qimmatdan arzonga</option>
                      <option value="battery-desc">Batareyka sig‘imi bo‘yicha</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#A1A1AA] mr-1">Xotira:</span>
                  {STORAGE_FILTERS.map((size) => {
                    const active = storageFilter === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setStorageFilter(size)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#D6B28E] text-[#09090B] font-semibold'
                            : 'bg-[#141518] border border-white/[0.08] text-[#A1A1AA] hover:text-[#F4F4F5]'
                        }`}
                      >
                        {size === 'ALL' ? 'Barcha xotira' : size}
                      </button>
                    );
                  })}
                </div>

                <span className="text-xs font-mono tabular-nums text-[#A1A1AA]">
                  {filteredProducts.length} ta model topildi
                </span>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="mt-12 py-16 px-6 rounded-2xl bg-[#141518] border border-white/[0.08] text-center">
                <p className="text-base font-medium text-[#F4F4F5]">
                  Tanlangan parametrlar bo‘yicha iPhone topilmadi
                </p>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">
                  Qidiruv so‘zini o‘zgartiring yoki xotira filtrini tozalang.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-5 px-5 py-2.5 min-h-[40px] rounded-xl bg-[#F4F4F5] text-[#09090B] text-xs font-semibold hover:bg-[#D6B28E] transition-colors cursor-pointer"
                >
                  Filtrlarni tozalash
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    currency={currency}
                    preferredStorageFilter={storageFilter}
                    onAddToCart={(p, storage, colorId) =>
                      handleAddToCart(p, storage, colorId, false)
                    }
                    onOpenDetail={(p, storage, colorId) =>
                      setDetailState({ product: p, storage, colorId })
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <GuaranteeSection
          currency={currency}
          onSelectModel={(product, storage, colorId) =>
            setDetailState({ product, storage, colorId })
          }
        />
      </main>

      <Footer />

      <ProductDetailModal
        product={detailState?.product ?? null}
        initialStorage={detailState?.storage ?? null}
        initialColorId={detailState?.colorId ?? null}
        currency={currency}
        onClose={() => setDetailState(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        currency={currency}
        lastReceipt={lastReceipt}
        onClose={() => setIsCartOpen(false)}
        onChangeCurrency={setCurrency}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        onClearReceipt={() => setLastReceipt(null)}
      />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#18181B] border border-[#D6B28E]/40 shadow-2xl text-xs sm:text-sm text-[#F4F4F5]"
        >
          <ShoppingBag className="w-4 h-4 text-[#D6B28E] shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="text-xs font-semibold text-[#D6B28E] hover:underline whitespace-nowrap cursor-pointer"
          >
            Savatni ochish
          </button>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Yopish"
            className="text-[#A1A1AA] hover:text-[#F4F4F5] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
