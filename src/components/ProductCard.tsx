import { useEffect, useState } from 'react';
import { BatteryCharging, Check, Plus } from 'lucide-react';
import type { CurrencyCode, IphoneProduct, StorageSize } from '../types/store';
import { formatPrice, formatSecondaryPrice } from '../utils/currency';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: IphoneProduct;
  currency: CurrencyCode;
  preferredStorageFilter: StorageSize | 'ALL';
  onAddToCart: (
    product: IphoneProduct,
    storage: StorageSize,
    colorId: string
  ) => void;
  onOpenDetail: (
    product: IphoneProduct,
    storage: StorageSize,
    colorId: string
  ) => void;
}

export function ProductCard({
  product,
  currency,
  preferredStorageFilter,
  onAddToCart,
  onOpenDetail,
}: ProductCardProps) {
  const [selectedStorage, setSelectedStorage] = useState<StorageSize>(
    product.storageOptions[0].size
  );
  const [selectedColorId, setSelectedColorId] = useState<string>(product.colors[0].id);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (
      preferredStorageFilter !== 'ALL' &&
      product.storageOptions.some((opt) => opt.size === preferredStorageFilter)
    ) {
      setSelectedStorage(preferredStorageFilter);
    }
  }, [preferredStorageFilter, product.storageOptions]);

  const storageVariant =
    product.storageOptions.find((s) => s.size === selectedStorage) ??
    product.storageOptions[0];
  const colorOption =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];

  const handleStorageSelect = (size: StorageSize) => {
    setSelectedStorage(size);
  };

  const handleAdd = () => {
    onAddToCart(product, storageVariant.size, colorOption.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col bg-[#141518] border border-white/[0.08] rounded-2xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/[0.16]">
      <button
        type="button"
        onClick={() => onOpenDetail(product, storageVariant.size, colorOption.id)}
        className="relative aspect-[4/3] w-full bg-[#101114] overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D6B28E]"
      >
        <ResilientImage
          src={colorOption.image}
          alt={`${product.name} — ${colorOption.name}`}
          fallbackTitle={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#141518] to-transparent"
        />
        <span className="absolute top-3.5 left-4 text-[11px] font-medium text-[#D6B28E] tracking-wide">
          {product.conditionLabel}
        </span>
      </button>

      <div className="flex-1 flex flex-col p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs text-[#A1A1AA] font-mono tabular-nums">
          <span>{product.series} seriyasi</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 text-[#D6B28E]">
            <BatteryCharging className="w-3.5 h-3.5" />
            {product.batteryHealthPercent}% Batareyka
          </span>
          <span aria-hidden="true">·</span>
          <span>{product.videoPlaybackHours} soat</span>
        </div>

        <div className="mt-2 flex items-baseline justify-between gap-3">
          <button
            type="button"
            onClick={() => onOpenDetail(product, storageVariant.size, colorOption.id)}
            className="font-display text-lg font-semibold text-[#F4F4F5] hover:text-[#D6B28E] transition-colors text-left cursor-pointer"
          >
            {product.name}
          </button>
          <span className="text-xs font-mono tabular-nums text-[#A1A1AA] shrink-0">
            {product.batteryCapacityMah} mAh
          </span>
        </div>

        <p className="mt-1.5 text-sm text-[#A1A1AA] line-clamp-2 leading-relaxed">
          {product.tagline}
        </p>

        <div className="mt-5 space-y-3.5">
          <div>
            <div className="flex items-center justify-between text-xs text-[#A1A1AA] mb-2">
              <span>Xotira hajmi</span>
              <span className="font-mono tabular-nums text-[#F4F4F5]">
                {storageVariant.size}
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
              {product.storageOptions.map((opt) => {
                const isActive = opt.size === storageVariant.size;
                return (
                  <button
                    key={opt.size}
                    type="button"
                    onClick={() => handleStorageSelect(opt.size)}
                    className={`py-2 px-1.5 rounded-lg text-xs font-mono tabular-nums font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#F4F4F5] text-[#09090B]'
                        : 'bg-[#09090B]/60 text-[#A1A1AA] border border-white/[0.08] hover:text-[#F4F4F5] hover:border-white/[0.18]'
                    }`}
                  >
                    {opt.size}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-[#A1A1AA] truncate pr-2">
              Rang: <span className="text-[#E4E4E7]">{colorOption.name}</span>
            </span>
            <div className="flex items-center gap-2 shrink-0">
              {product.colors.map((color) => {
                const active = color.id === colorOption.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    aria-label={color.name}
                    title={color.name}
                    onClick={() => setSelectedColorId(color.id)}
                    className={`w-5 h-5 rounded-full transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B28E] ${
                      active
                        ? 'ring-2 ring-[#D6B28E] ring-offset-2 ring-offset-[#141518] scale-110'
                        : 'ring-1 ring-white/20 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="font-mono tabular-nums text-xl font-semibold text-[#F4F4F5] truncate">
              {formatPrice(storageVariant.priceUsd, currency)}
            </div>
            <div className="font-mono tabular-nums text-[11px] text-[#A1A1AA] mt-0.5 truncate">
              {formatSecondaryPrice(storageVariant.priceUsd, currency)}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenDetail(product, storageVariant.size, colorOption.id)}
              className="px-3 py-2.5 min-h-[40px] rounded-xl border border-white/[0.12] text-xs font-medium text-[#E4E4E7] hover:bg-white/[0.05] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Batafsil
            </button>
            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-xl text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                justAdded
                  ? 'bg-[#D6B28E] text-[#09090B]'
                  : 'bg-[#F4F4F5] text-[#09090B] hover:bg-[#D6B28E]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Qo‘shildi</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Savatga</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
