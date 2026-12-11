import { useEffect, useState } from 'react';
import { BatteryCharging, ShieldCheck, ShoppingBag, X, Zap } from 'lucide-react';
import type { CurrencyCode, IphoneProduct, StorageSize } from '../types/store';
import { formatPrice, formatSecondaryPrice } from '../utils/currency';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: IphoneProduct | null;
  initialStorage: StorageSize | null;
  initialColorId: string | null;
  currency: CurrencyCode;
  onClose: () => void;
  onAddToCart: (
    product: IphoneProduct,
    storage: StorageSize,
    colorId: string,
    openCartImmediately?: boolean
  ) => void;
}

export function ProductDetailModal({
  product,
  initialStorage,
  initialColorId,
  currency,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [storage, setStorage] = useState<StorageSize>('256 GB');
  const [colorId, setColorId] = useState<string>('');

  useEffect(() => {
    if (!product) return;
    setStorage(initialStorage ?? product.storageOptions[0].size);
    setColorId(initialColorId ?? product.colors[0].id);
  }, [product, initialStorage, initialColorId]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeStorage =
    product.storageOptions.find((opt) => opt.size === storage) ??
    product.storageOptions[0];
  const activeColor =
    product.colors.find((c) => c.id === colorId) ?? product.colors[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#141518] border border-white/[0.1] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Oynani yopish"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-xl bg-[#09090B]/80 border border-white/[0.1] flex items-center justify-center text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-[#101114] p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/[0.08]">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#09090B]">
              <ResilientImage
                src={activeColor.image}
                alt={`${product.name} — ${activeColor.name}`}
                fallbackTitle={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.08] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#D6B28E] font-medium">
                  <BatteryCharging className="w-4 h-4" />
                  Batareyka holati
                </span>
                <span className="font-mono tabular-nums text-sm font-semibold text-[#F4F4F5]">
                  {product.batteryHealthPercent}% (Yangi)
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                <span>Zaryad sikllari soni</span>
                <span className="font-mono tabular-nums text-[#E4E4E7]">0 sikl</span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                <span>Akkumulyator sig‘imi</span>
                <span className="font-mono tabular-nums text-[#E4E4E7]">
                  {product.batteryCapacityMah} mAh · {product.videoPlaybackHours} soat video
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                <span>{product.series} seriyasi</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#D6B28E]">{product.conditionLabel}</span>
              </div>

              <h2
                id="pdp-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F5]"
              >
                {product.name}
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                {product.tagline}
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#A1A1AA] mb-2.5">
                    <span>Xotira hajmini tanlang</span>
                    <span className="font-mono tabular-nums text-[#F4F4F5]">
                      {activeStorage.size}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {product.storageOptions.map((opt) => {
                      const active = opt.size === activeStorage.size;
                      return (
                        <button
                          key={opt.size}
                          type="button"
                          onClick={() => setStorage(opt.size)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-mono tabular-nums font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#F4F4F5] text-[#09090B]'
                              : 'bg-[#09090B] text-[#A1A1AA] border border-white/[0.1] hover:text-[#F4F4F5]'
                          }`}
                        >
                          {opt.size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-[#A1A1AA] mb-2.5">
                    <span>Korpus rangi</span>
                    <span className="text-[#F4F4F5]">{activeColor.name}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {product.colors.map((c) => {
                      const active = c.id === activeColor.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setColorId(c.id)}
                          className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                            active
                              ? 'bg-white/[0.08] border border-[#D6B28E] text-[#F4F4F5]'
                              : 'bg-[#09090B] border border-white/[0.08] text-[#A1A1AA] hover:text-[#F4F4F5]'
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-white/20"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span>{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/[0.08] text-xs">
                  <div>
                    <dt className="text-[#A1A1AA]">Protsessor</dt>
                    <dd className="mt-0.5 font-medium text-[#E4E4E7]">{product.chip}</dd>
                  </div>
                  <div>
                    <dt className="text-[#A1A1AA]">Ekran</dt>
                    <dd className="mt-0.5 font-medium text-[#E4E4E7]">{product.display}</dd>
                  </div>
                  <div>
                    <dt className="text-[#A1A1AA]">Kamera tizimi</dt>
                    <dd className="mt-0.5 font-medium text-[#E4E4E7]">{product.camera}</dd>
                  </div>
                  <div>
                    <dt className="text-[#A1A1AA]">Aloqa va Kafolat</dt>
                    <dd className="mt-0.5 font-medium text-[#E4E4E7]">
                      {product.simType}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#F4F4F5]">
                  {formatPrice(activeStorage.priceUsd, currency)}
                </div>
                <div className="font-mono tabular-nums text-xs text-[#A1A1AA] mt-0.5">
                  {formatSecondaryPrice(activeStorage.priceUsd, currency)} ·{' '}
                  <span className="inline-flex items-center gap-1 text-[#D6B28E]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {product.warrantyLabel}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, activeStorage.size, activeColor.id, false);
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] rounded-xl border border-white/[0.14] text-xs sm:text-sm font-medium text-[#F4F4F5] hover:bg-white/[0.06] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Savatga qo‘shish</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, activeStorage.size, activeColor.id, true);
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#F4F4F5] text-[#09090B] text-xs sm:text-sm font-semibold hover:bg-[#D6B28E] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Zap className="w-4 h-4" />
                  <span>Tezkor xarid</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
