import { MapPin, Phone, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer
      id="aloqa"
      className="border-t border-white/[0.08] bg-[#09090B] py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <div className="font-display text-lg font-semibold text-[#F4F4F5]">
              TELEFON MAGAZINI
            </div>
            <p className="mt-2.5 text-sm text-[#A1A1AA] max-w-sm leading-relaxed">
              Faqat yangi, zavoddan ochilmagan iPhone modellari. 100% batareyka
              kafolati va rasmiy IMEI ro‘yxatdan o‘tgan smartfonlar do‘koni.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-xs text-[#A1A1AA]">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#D6B28E] shrink-0" />
              <span>Toshkent sh., Amir Temur shoh ko‘chasi, 42</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#D6B28E] shrink-0" />
              <span>Har kuni: 10:00 – 21:00</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D6B28E] shrink-0" />
              <span className="font-mono tabular-nums text-[#E4E4E7]">
                +998 71 200 45 00
              </span>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2 text-xs text-[#A1A1AA] md:items-end">
            <a href="#katalog" className="hover:text-[#F4F4F5] transition-colors">
              Katalog
            </a>
            <a
              href="#solishtirish"
              className="hover:text-[#F4F4F5] transition-colors"
            >
              Modellar jadvali
            </a>
            <a href="#kafolat" className="hover:text-[#F4F4F5] transition-colors">
              Kafolat shartlari
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-xs text-[#71717A]">
          <span>© 2026 TELEFON MAGAZINI. Barcha huquqlar himoyalangan.</span>
          <span>Apple iPhone ixtisoslashgan do‘koni</span>
        </div>
      </div>
    </footer>
  );
}
