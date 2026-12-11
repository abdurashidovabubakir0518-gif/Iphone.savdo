import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/iphones';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="top" className="border-b border-white/[0.08] bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#D6B28E] mb-4">
                Faqat yangi iPhone modellari · Toshkent
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-[1.08] tracking-tight text-[#F4F4F5] max-w-xl">
                Yangi iPhone. Titanium Aniqligi.
              </h1>
              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#A1A1AA] max-w-lg">
                Har bir smartfon zavod plombasidan ochilmagan holda, 100% batareyka
                resursi va rasmiy IMEI ro‘yxati bilan taqdim etiladi. Xotira va
                rangni tanlab, USD yoki so‘mda darhol buyurtma bering.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#katalog"
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-[#F4F4F5] text-[#09090B] text-sm font-semibold hover:bg-[#D6B28E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B28E]"
              >
                <span>Katalogni ko‘rish</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#kafolat"
                className="inline-flex items-center px-5 py-3 min-h-[44px] rounded-xl border border-white/[0.12] text-sm font-medium text-[#F4F4F5] hover:bg-white/[0.04] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Kafolat shartlari
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#141518]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Tabiiy Titanium va Qora Titanium iPhone flagman modellari"
                fallbackTitle="TELEFON MAGAZINI — Titanium Flagmanlar"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#E4E4E7]">
                <span className="font-medium">
                  iPhone 17 Pro Max · iPhone 16 Pro · iPhone 15
                </span>
                <span className="font-mono tabular-nums text-[#D6B28E]">
                  100% Batareyka · 0 Sikl
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="font-mono tabular-nums text-xl font-semibold text-[#F4F4F5]">
              100%
            </div>
            <div className="mt-1 text-xs text-[#A1A1AA]">
              Batareyka holati · Zavoddan 0 sikl
            </div>
          </div>
          <div>
            <div className="font-mono tabular-nums text-xl font-semibold text-[#F4F4F5]">
              128 GB – 1 TB
            </div>
            <div className="mt-1 text-xs text-[#A1A1AA]">
              Barcha xotira hajmlari mavjud
            </div>
          </div>
          <div>
            <div className="font-mono tabular-nums text-xl font-semibold text-[#F4F4F5]">
              1 Yil
            </div>
            <div className="mt-1 text-xs text-[#A1A1AA]">
              Rasmiy Apple va do‘kon kafolati
            </div>
          </div>
          <div>
            <div className="font-mono tabular-nums text-xl font-semibold text-[#F4F4F5]">
              USD / UZS
            </div>
            <div className="mt-1 text-xs text-[#A1A1AA]">
              Ikkala valyutada qulay xarid
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
