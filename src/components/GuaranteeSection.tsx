import { BatteryCharging, CheckCircle2, PackageCheck, Truck } from 'lucide-react';
import { IPHONE_CATALOG, WARRANTY_IMAGE } from '../data/iphones';
import type { CurrencyCode, IphoneProduct, StorageSize } from '../types/store';
import { formatPrice } from '../utils/currency';
import { ResilientImage } from './ResilientImage';

interface GuaranteeSectionProps {
  currency: CurrencyCode;
  onSelectModel: (
    product: IphoneProduct,
    storage: StorageSize,
    colorId: string
  ) => void;
}

export function GuaranteeSection({
  currency,
  onSelectModel,
}: GuaranteeSectionProps) {
  return (
    <>
      <section
        id="solishtirish"
        className="border-t border-white/[0.08] bg-[#0B0C0E] py-14 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F5]">
              Modellar va Batareyka Ko‘rsatkichlari
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#A1A1AA]">
              Barcha modellar yangi va ochilmagan qadoqda keladi — batareyka holati
              100%, zaryad sikli esa 0 ga teng.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#141518]">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-white/[0.08] text-xs font-medium text-[#A1A1AA]">
                  <th className="py-4 px-5">Model</th>
                  <th className="py-4 px-4">Batareyka</th>
                  <th className="py-4 px-4">Sig‘imi va Ishlashi</th>
                  <th className="py-4 px-4">Xotira variantlari</th>
                  <th className="py-4 px-4">Protsessor</th>
                  <th className="py-4 px-5 text-right">Boshlang‘ich narx</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {IPHONE_CATALOG.map((item) => {
                  const minPrice = Math.min(
                    ...item.storageOptions.map((s) => s.priceUsd)
                  );
                  const storageRange = item.storageOptions
                    .map((s) => s.size.replace(' GB', '').replace(' TB', 'TB'))
                    .join(' / ');

                  return (
                    <tr
                      key={item.id}
                      onClick={() =>
                        onSelectModel(
                          item,
                          item.storageOptions[0].size,
                          item.colors[0].id
                        )
                      }
                      className="hover:bg-white/[0.03] transition-colors cursor-pointer"
                    >
                      <td className="py-4 px-5 font-medium text-[#F4F4F5]">
                        {item.name}
                      </td>
                      <td className="py-4 px-4 font-mono tabular-nums text-[#D6B28E]">
                        {item.batteryHealthPercent}% · Yangi
                      </td>
                      <td className="py-4 px-4 font-mono tabular-nums text-[#A1A1AA]">
                        {item.batteryCapacityMah} mAh · {item.videoPlaybackHours} soat
                      </td>
                      <td className="py-4 px-4 font-mono tabular-nums text-[#E4E4E7]">
                        {storageRange} GB
                      </td>
                      <td className="py-4 px-4 text-[#A1A1AA]">{item.chip}</td>
                      <td className="py-4 px-5 text-right font-mono tabular-nums font-semibold text-[#F4F4F5]">
                        {formatPrice(minPrice, currency)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        id="kafolat"
        className="border-t border-white/[0.08] bg-[#09090B] py-14 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[260px] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#141518]">
                <ResilientImage
                  src={WARRANTY_IMAGE}
                  alt="Zavoddan ochilmagan yangi iPhone qadog'i va Titanium smartfon"
                  fallbackTitle="Rasmiy Zavod Qadog'i"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F5]">
                Har bir xarid — zavod aniqligi bilan kafolatlangan
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-2xl">
                TELEFON MAGAZINI faqat original, ochilmagan qadoqdagi iPhone
                modellarini taklif qiladi. Xarid paytida seriya raqami va IMEI
                holatini joyida tekshirib olishingiz mumkin.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/[0.08]">
                <div>
                  <BatteryCharging className="w-5 h-5 text-[#D6B28E]" strokeWidth={1.75} />
                  <h3 className="mt-3 text-sm font-semibold text-[#F4F4F5]">
                    100% Batareyka
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    Barcha telefonlar zavoddan chiqqan holatda, 0 ta zaryad sikli
                    va 100% sig‘imga ega.
                  </p>
                </div>

                <div>
                  <PackageCheck className="w-5 h-5 text-[#D6B28E]" strokeWidth={1.75} />
                  <h3 className="mt-3 text-sm font-semibold text-[#F4F4F5]">
                    Ochilmagan Qadoq
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    Original Apple plombasi, rasmiy UZIMEI ro‘yxatidan o‘tgan va 1
                    yillik kafolat taloni.
                  </p>
                </div>

                <div>
                  <Truck className="w-5 h-5 text-[#D6B28E]" strokeWidth={1.75} />
                  <h3 className="mt-3 text-sm font-semibold text-[#F4F4F5]">
                    Tezkor Yetkazish
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    Toshkent bo‘ylab 2 soatda bepul yetkazib berish, viloyatlarga
                    1–2 kun ichida yetkazamiz.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-[#A1A1AA]">
                <CheckCircle2 className="w-4 h-4 text-[#D6B28E] shrink-0" />
                <span>
                  Buyurtma yetkazilganda qutini ochib, Apple sayti orqali
                  aktivatsiyasini tekshirish imkoniyati mavjud.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
