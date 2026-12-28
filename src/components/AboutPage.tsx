import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { HIGGSFIELD_ASSETS, STUDIO_ASSETS } from '../data/catalog';
import { SiteFooter } from './SiteFooter';

const PILLARS = [
  {
    number: '01.',
    title: 'Unheated Origin',
    text: 'Every centre stone is sourced directly from trusted Sri Lankan and Malagasy gem merchants for pure, natural royal-blue saturation without thermal enhancement.',
  },
  {
    number: '02.',
    title: 'Master Platinum Setting',
    text: 'Our bench jewellers carve each basket and claw by hand in solid 950 platinum, minimising metal presence so daylight enters from every angle.',
  },
  {
    number: '03.',
    title: 'Enduring Care',
    text: 'Each Sapheira piece is accompanied by independent laboratory certification, our signature navy velvet presentation box, and complimentary lifetime cleaning.',
  },
];

export function AboutPage() {
  const { navigate } = useStore();

  return (
    <div className="page-enter min-h-screen bg-[#020610] text-white">
      {/* Dark Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-10%] top-[-10%] h-[500px] w-[700px] rounded-full opacity-30 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(46,104,255,0.5) 0%, rgba(30,64,175,0.12) 60%, transparent 100%)',
          }}
        />
        <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 py-14 md:px-11 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[12px] tracking-[0.34em] text-[#b89b5e] uppercase">
              Our Maison
            </p>
            <h1 className="mt-4 text-[44px] font-black leading-[1.02] tracking-[-0.02em] text-white md:text-[72px]">
              A Rare Blue, Made to Last
            </h1>
            <p className="mt-6 max-w-[560px] text-[17px] leading-[1.7] text-white/75">
              Founded on a singular devotion to natural royal-blue sapphires,
              Sapheira unites ethical sourcing, disciplined proportion, and
              patient hand craftsmanship to create modern heirlooms.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border-none bg-[#b89b5e] px-7 py-3 text-[15.5px] font-medium text-white transition-all duration-300 hover:brightness-110"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="cursor-pointer rounded-full border border-white/75 bg-transparent px-7 py-3 text-[15.5px] text-white transition-all duration-300 hover:bg-white hover:text-[#020610]"
              >
                Book Private Viewing
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-square max-w-[460px] overflow-hidden rounded-[24px] border border-white/15 bg-[#00030e] p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[44%] h-[65%] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-2xl"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(46,104,255,0.75) 0%, rgba(30,64,175,0.18) 65%, transparent 100%)',
                }}
              />
              <img
                src={HIGGSFIELD_ASSETS.oval}
                alt="Sapheira oval royal-blue sapphire solitaire"
                referrerPolicy="no-referrer"
                draggable={false}
                className="relative h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pale Light Editorial Story */}
      <section className="bg-[#e9edf5] text-[#070d1c]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-11 md:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[24px] border border-[#070d1c]/12 shadow-sm">
                <img
                  src={STUDIO_ASSETS.atelier}
                  alt="Sapheira atelier workbench with loose blue sapphires and brass loupe"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] tracking-[0.34em] text-[#1e3a8a] uppercase">
                The Atelier
              </p>
              <h2 className="mt-3 text-[36px] font-bold leading-[1.08] tracking-[-0.015em] text-[#070d1c] md:text-[50px]">
                Every Stone Begins With Light
              </h2>
              <p className="mt-5 text-[16.5px] leading-[1.72] text-[#4d5568]">
                Before a sketch is ever drawn, our gemologists examine hundreds
                of loose sapphires under natural north light. Fewer than one in
                fifty reveals the velvet depth, crystal transparency, and crisp
                blue fire worthy of the Sapheira name.
              </p>
              <p className="mt-4 text-[16.5px] leading-[1.72] text-[#4d5568]">
                Each mounting is then sculpted around the exact geometry of that
                stone—never cast to a generic template—before resting inside our
                signature round navy velvet box.
              </p>
              <div className="mt-8 h-px w-52 bg-[#070d1c]" aria-hidden="true" />
            </div>
          </div>

          {/* Pillars */}
          <div className="mt-20 grid grid-cols-1 gap-10 border-t border-[#070d1c]/14 pt-14 md:grid-cols-3 md:gap-12">
            {PILLARS.map((pillar) => (
              <div key={pillar.number}>
                <div className="text-[13px] font-semibold tracking-[0.16em] text-[#1e3a8a] tabular-nums">
                  {pillar.number}
                </div>
                <h3 className="mt-2 text-[26px] font-bold tracking-[-0.01em] text-[#070d1c]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.68] text-[#4d5568]">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter tone="dark" />
    </div>
  );
}
