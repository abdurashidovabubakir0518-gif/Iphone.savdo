import { useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type {
  CartItem,
  CurrencyCode,
  OrderReceipt,
  PaymentMethod,
} from '../types/store';
import { formatPrice, formatSecondaryPrice } from '../utils/currency';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  currency: CurrencyCode;
  lastReceipt: OrderReceipt | null;
  onClose: () => void;
  onChangeCurrency: (currency: CurrencyCode) => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (payload: {
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
    paymentMethod: PaymentMethod;
  }) => OrderReceipt;
  onClearReceipt: () => void;
}

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  cash: 'Naqd pul (yetkazib berishda)',
  card: 'Karta / Click / Payme',
  installment: 'Muddatli to‘lov',
};

export function CartDrawer({
  isOpen,
  items,
  currency,
  lastReceipt,
  onClose,
  onChangeCurrency,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onClearReceipt,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('+998 ');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [formError, setFormError] = useState('');
  const [activeReceipt, setActiveReceipt] = useState<OrderReceipt | null>(null);

  if (!isOpen) return null;

  const subtotalUsd = items.reduce(
    (sum, item) => sum + item.unitPriceUsd * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const displayedReceipt = activeReceipt ?? (items.length === 0 ? lastReceipt : null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setFormError('Iltimos, ismingizni kiriting.');
      return;
    }
    const digitsCount = customerPhone.replace(/\D/g, '').length;
    if (digitsCount < 9) {
      setFormError('Iltimos, to‘g‘ri telefon raqamini kiriting.');
      return;
    }
    if (!deliveryAddress.trim()) {
      setFormError('Iltimos, yetkazib berish manzilini kiriting.');
      return;
    }

    setFormError('');
    const receipt = onPlaceOrder({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      deliveryAddress: deliveryAddress.trim(),
      paymentMethod,
    });
    setActiveReceipt(receipt);
    setCustomerName('');
    setCustomerPhone('+998 ');
    setDeliveryAddress('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Xarid savati"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-lg h-full bg-[#111215] border-l border-white/[0.08] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 sm:px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D6B28E]" />
            <h2 className="font-display text-lg font-semibold text-[#F4F4F5]">
              Savat
            </h2>
            <span className="font-mono tabular-nums text-xs text-[#A1A1AA]">
              ({totalCount})
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex p-0.5 rounded-lg bg-[#09090B] border border-white/[0.08]">
              <button
                type="button"
                onClick={() => onChangeCurrency('USD')}
                className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-[#F4F4F5] text-[#09090B]'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                USD
              </button>
              <button
                type="button"
                onClick={() => onChangeCurrency('UZS')}
                className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer ${
                  currency === 'UZS'
                    ? 'bg-[#F4F4F5] text-[#09090B]'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                So‘m
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Savatni yopish"
              className="w-9 h-9 rounded-lg border border-white/[0.08] flex items-center justify-center text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">
          {displayedReceipt ? (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-[#141518] border border-[#D6B28E]/30">
                <div className="flex items-center gap-2.5 text-[#D6B28E]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-semibold">
                    Buyurtmangiz tasdiqlandi
                  </span>
                </div>
                <div className="mt-3 font-mono tabular-nums text-xl font-semibold text-[#F4F4F5]">
                  {displayedReceipt.orderNumber}
                </div>
                <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">
                  Operatorimiz 15 daqiqa ichida{' '}
                  <span className="text-[#F4F4F5] font-mono">
                    {displayedReceipt.customerPhone}
                  </span>{' '}
                  raqamiga bog‘lanadi.
                </p>

                <dl className="mt-4 pt-4 border-t border-white/[0.08] space-y-2 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#A1A1AA]">Xaridor</dt>
                    <dd className="text-[#F4F4F5] font-medium">
                      {displayedReceipt.customerName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#A1A1AA]">Manzil</dt>
                    <dd className="text-[#F4F4F5] text-right">
                      {displayedReceipt.deliveryAddress}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#A1A1AA]">To‘lov turi</dt>
                    <dd className="text-[#F4F4F5]">
                      {PAYMENT_LABELS[displayedReceipt.paymentMethod]}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-medium text-[#A1A1AA]">
                  Buyurtma tarkibi
                </h3>
                {displayedReceipt.items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 py-2.5 border-b border-white/[0.06] text-xs"
                  >
                    <div>
                      <div className="font-medium text-[#F4F4F5]">
                        {item.productName} × {item.quantity}
                      </div>
                      <div className="text-[#A1A1AA] mt-0.5">
                        {item.storage} · {item.colorName} · {item.batteryHealthPercent}% Batareyka
                      </div>
                    </div>
                    <div className="font-mono tabular-nums font-medium text-[#F4F4F5] shrink-0">
                      {formatPrice(item.unitPriceUsd * item.quantity, currency)}
                    </div>
                  </div>
                ))}

                <div className="pt-2 flex items-baseline justify-between">
                  <span className="text-sm text-[#A1A1AA]">Jami to‘lov</span>
                  <div className="text-right">
                    <div className="font-mono tabular-nums text-lg font-semibold text-[#F4F4F5]">
                      {formatPrice(displayedReceipt.totalUsd, currency)}
                    </div>
                    <div className="font-mono tabular-nums text-[11px] text-[#A1A1AA]">
                      {formatSecondaryPrice(displayedReceipt.totalUsd, currency)}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveReceipt(null);
                  onClearReceipt();
                  onClose();
                }}
                className="w-full py-3 min-h-[44px] rounded-xl bg-[#F4F4F5] text-[#09090B] text-sm font-semibold hover:bg-[#D6B28E] transition-colors cursor-pointer"
              >
                Katalogga qaytish
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-10 h-10 text-[#A1A1AA]/50 mb-3" strokeWidth={1.5} />
              <p className="text-base font-medium text-[#F4F4F5]">
                Savatingiz hozircha bo‘sh
              </p>
              <p className="mt-1.5 text-sm text-[#A1A1AA] max-w-xs">
                Katalogdan o‘zingizga mos iPhone modeli, xotira hajmi va rangini
                tanlang.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 min-h-[40px] rounded-xl bg-[#F4F4F5] text-[#09090B] text-sm font-semibold hover:bg-[#D6B28E] transition-colors cursor-pointer"
              >
                Modellarni ko‘rish
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-3.5 p-3.5 rounded-xl bg-[#141518] border border-white/[0.08]"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#09090B] shrink-0">
                      <ResilientImage
                        src={item.image}
                        alt={item.productName}
                        fallbackTitle={item.productName}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#F4F4F5] truncate">
                          {item.productName}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label="O'chirish"
                          className="text-[#A1A1AA] hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="mt-0.5 text-xs text-[#A1A1AA]">
                        {item.storage} · {item.colorName} ·{' '}
                        <span className="text-[#D6B28E]">
                          {item.batteryHealthPercent}% Batareyka
                        </span>
                      </p>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-lg bg-[#09090B] border border-white/[0.08]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label="Kamaytirish"
                            className="w-8 h-8 flex items-center justify-center text-[#A1A1AA] hover:text-[#F4F4F5] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center font-mono tabular-nums text-xs text-[#F4F4F5]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label="Oshirish"
                            className="w-8 h-8 flex items-center justify-center text-[#A1A1AA] hover:text-[#F4F4F5] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <div className="font-mono tabular-nums text-sm font-semibold text-[#F4F4F5]">
                            {formatPrice(item.unitPriceUsd * item.quantity, currency)}
                          </div>
                          <div className="font-mono tabular-nums text-[10px] text-[#A1A1AA]">
                            {formatSecondaryPrice(
                              item.unitPriceUsd * item.quantity,
                              currency
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#141518] border border-white/[0.08] space-y-2">
                <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                  <span>Yetkazib berish (Toshkent)</span>
                  <span className="text-[#D6B28E] font-medium">Bepul</span>
                </div>
                <div className="flex items-baseline justify-between pt-2 border-t border-white/[0.06]">
                  <span className="text-sm font-medium text-[#E4E4E7]">
                    Jami summa
                  </span>
                  <div className="text-right">
                    <div className="font-mono tabular-nums text-xl font-semibold text-[#F4F4F5]">
                      {formatPrice(subtotalUsd, currency)}
                    </div>
                    <div className="font-mono tabular-nums text-xs text-[#A1A1AA]">
                      {formatSecondaryPrice(subtotalUsd, currency)}
                    </div>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-white/[0.08]">
                <h3 className="font-display text-base font-semibold text-[#F4F4F5]">
                  Buyurtmani rasmiylashtirish
                </h3>

                {formError && (
                  <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}

                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs text-[#A1A1AA] mb-1.5"
                  >
                    Ismingiz
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Masalan: Jasur Alimov"
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#09090B] border border-white/[0.1] text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:outline-none focus:border-[#D6B28E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs text-[#A1A1AA] mb-1.5"
                  >
                    Telefon raqamingiz
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#09090B] border border-white/[0.1] font-mono text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:outline-none focus:border-[#D6B28E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs text-[#A1A1AA] mb-1.5"
                  >
                    Shahar va yetkazib berish manzili
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Toshkent, Chilonzor tumani..."
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#09090B] border border-white/[0.1] text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:outline-none focus:border-[#D6B28E]"
                  />
                </div>

                <div>
                  <span className="block text-xs text-[#A1A1AA] mb-1.5">
                    To‘lov usuli
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(Object.keys(PAYMENT_LABELS) as PaymentMethod[]).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer ${
                          paymentMethod === method
                            ? 'bg-white/[0.08] border border-[#D6B28E] text-[#F4F4F5]'
                            : 'bg-[#09090B] border border-white/[0.08] text-[#A1A1AA] hover:text-[#F4F4F5]'
                        }`}
                      >
                        {method === 'cash'
                          ? 'Naqd pul'
                          : method === 'card'
                          ? 'Karta / Click'
                          : 'Muddatli to‘lov'}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 min-h-[46px] rounded-xl bg-[#F4F4F5] text-[#09090B] text-sm font-semibold hover:bg-[#D6B28E] transition-colors cursor-pointer"
                >
                  Buyurtmani tasdiqlash · {formatPrice(subtotalUsd, currency)}
                </button>
              </form>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
