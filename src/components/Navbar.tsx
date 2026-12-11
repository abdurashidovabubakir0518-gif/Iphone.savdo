import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-[#09090B]/90 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#F4F4F5] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B28E] rounded"
        >
          TELEFON MAGAZINI
        </a>

        <nav
          aria-label="Asosiy menyu"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1AA]"
        >
          <a
            href="#katalog"
            className="hover:text-[#F4F4F5] hover:underline underline-offset-8 decoration-[#D6B28E]/70 transition-colors whitespace-nowrap shrink-0"
          >
            Katalog
          </a>
          <a
            href="#solishtirish"
            className="hover:text-[#F4F4F5] hover:underline underline-offset-8 decoration-[#D6B28E]/70 transition-colors whitespace-nowrap shrink-0"
          >
            Modellar
          </a>
          <a
            href="#kafolat"
            className="hover:text-[#F4F4F5] hover:underline underline-offset-8 decoration-[#D6B28E]/70 transition-colors whitespace-nowrap shrink-0"
          >
            Kafolat
          </a>
          <a
            href="#aloqa"
            className="hover:text-[#F4F4F5] hover:underline underline-offset-8 decoration-[#D6B28E]/70 transition-colors whitespace-nowrap shrink-0"
          >
            Aloqa
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 min-h-[40px] rounded-lg bg-[#F4F4F5] text-[#09090B] text-xs sm:text-sm font-semibold hover:bg-[#E4E4E7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B28E]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span>Savat</span>
            <span className="font-mono tabular-nums text-xs px-1.5 py-0.5 rounded bg-[#09090B]/10">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
