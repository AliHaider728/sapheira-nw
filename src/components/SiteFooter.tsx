import { useStore } from '../context/StoreContext';
import { SparkleIcon } from './SparkleIcon';

interface SiteFooterProps {
  tone?: 'dark' | 'light';
}

export function SiteFooter({ tone = 'dark' }: SiteFooterProps) {
  const { navigate } = useStore();
  const isLight = tone === 'light';

  return (
    <footer
      className={`border-t transition-colors ${
        isLight
          ? 'border-[#070d1c]/15 bg-[#e9edf5] text-[#070d1c]'
          : 'border-white/12 bg-[#020610] text-white'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-11 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => navigate('home')}
              className={`inline-flex cursor-pointer items-center gap-2.5 bg-transparent p-0 text-[24px] font-bold tracking-[-0.01em] ${
                isLight ? 'text-[#070d1c]' : 'text-white'
              }`}
            >
              <SparkleIcon className="h-[0.82em] w-[0.82em]" />
              <span>Sapheira</span>
            </button>
            <p
              className={`mt-4 max-w-[360px] text-[15px] leading-[1.65] ${
                isLight ? 'text-[#4d5568]' : 'text-white/62'
              }`}
            >
              Unheated royal-blue sapphires hand-set in solid platinum and white
              gold for life&apos;s most enduring moments.
            </p>
          </div>

          {/* Maison links */}
          <div className="md:col-span-3">
            <h4
              className={`text-[12px] font-semibold tracking-[0.22em] uppercase ${
                isLight ? 'text-[#070d1c]' : 'text-white/90'
              }`}
            >
              Collection
            </h4>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'rings' })}
                  className={`cursor-pointer bg-transparent p-0 transition-colors ${
                    isLight
                      ? 'text-[#4d5568] hover:text-[#1e3a8a]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  Sapphire Rings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'pendants' })}
                  className={`cursor-pointer bg-transparent p-0 transition-colors ${
                    isLight
                      ? 'text-[#4d5568] hover:text-[#1e3a8a]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  Pendants
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'earrings' })}
                  className={`cursor-pointer bg-transparent p-0 transition-colors ${
                    isLight
                      ? 'text-[#4d5568] hover:text-[#1e3a8a]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  Halo Diamond Studs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'bracelets' })}
                  className={`cursor-pointer bg-transparent p-0 transition-colors ${
                    isLight
                      ? 'text-[#4d5568] hover:text-[#1e3a8a]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  Tennis Bracelets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'bridal' })}
                  className={`cursor-pointer bg-transparent p-0 transition-colors ${
                    isLight
                      ? 'text-[#4d5568] hover:text-[#1e3a8a]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  Bridal Bands
                </button>
              </li>
            </ul>
          </div>

          {/* House links */}
          <div className="md:col-span-2">
            <h4
              className={`text-[12px] font-semibold tracking-[0.22em] uppercase ${
                isLight ? 'text-[#070d1c]' : 'text-white/90'
              }`}
            >
              Maison
            </h4>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('home')}
                  className={`cursor-pointer bg-transparent p-0 transition-colors ${
                    isLight
                      ? 'text-[#4d5568] hover:text-[#1e3a8a]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className={`cursor-pointer bg-transparent p-0 transition-colors ${
                    isLight
                      ? 'text-[#4d5568] hover:text-[#1e3a8a]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className={`cursor-pointer bg-transparent p-0 transition-colors ${
                    isLight
                      ? 'text-[#4d5568] hover:text-[#1e3a8a]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  Private Viewings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('cart')}
                  className={`cursor-pointer bg-transparent p-0 transition-colors ${
                    isLight
                      ? 'text-[#4d5568] hover:text-[#1e3a8a]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  Shopping Bag
                </button>
              </li>
            </ul>
          </div>

          {/* Concierge */}
          <div className="md:col-span-2">
            <h4
              className={`text-[12px] font-semibold tracking-[0.22em] uppercase ${
                isLight ? 'text-[#070d1c]' : 'text-white/90'
              }`}
            >
              Salons
            </h4>
            <p
              className={`mt-4 text-[14px] leading-[1.7] ${
                isLight ? 'text-[#4d5568]' : 'text-white/62'
              }`}
            >
              Paris · Place Vendôme
              <br />
              Geneva · Rue du Rhône
              <br />
              New York · Madison Ave
            </p>
          </div>
        </div>

        {/* Bottom signature bar */}
        <div
          className={`mt-12 flex flex-col items-start justify-between gap-3 border-t pt-6 text-[13.5px] sm:flex-row sm:items-center ${
            isLight
              ? 'border-[#070d1c]/15 text-[#4d5568]'
              : 'border-white/12 text-white/60'
          }`}
        >
          <span>© 2026 Sapheira Fine Jewellery. All rights reserved.</span>
          <span className="whitespace-nowrap">
            Developed by{' '}
            <a
              href="https://nexorawebz.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`font-semibold underline underline-offset-4 transition-colors duration-300 ${
                isLight
                  ? 'text-[#070d1c] decoration-[#1e3a8a]/40 hover:text-[#1e3a8a] hover:decoration-[#1e3a8a]'
                  : 'text-white decoration-[#b89b5e]/60 hover:text-[#b89b5e] hover:decoration-[#b89b5e]'
              }`}
            >
              Nexorawebz
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
