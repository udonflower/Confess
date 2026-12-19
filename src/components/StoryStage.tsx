import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Heart,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HERO_IMAGE,
  PersonalizationConfig,
  REASON_PAGES,
} from '../data/caseContent';
import { ResilientImage } from './ResilientImage';

interface StoryStageProps {
  pageIndex: number;
  direction: number;
  totalPages: number;
  config: PersonalizationConfig;
  accepted: boolean;
  onNavigate: (nextIndex: number) => void;
  onAccept: () => void;
  onResetAccepted: () => void;
  onOpenPersonalize: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function StoryStage({
  pageIndex,
  direction,
  totalPages,
  config,
  accepted,
  onNavigate,
  onAccept,
  onResetAccepted,
  onOpenPersonalize,
}: StoryStageProps) {
  const [copied, setCopied] = useState(false);

  const isOpening = pageIndex === 0;
  const isFinal = pageIndex === totalPages - 1;
  const activeReason = !isOpening && !isFinal ? REASON_PAGES[pageIndex - 1] : null;

  const progressRatio = (pageIndex + 1) / totalPages;

  const handleCopyReply = async () => {
    const text = `Hey ${config.myName}, I read every single page. Yes — officially your sayang & girlfriend.`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="flex-1 flex flex-col justify-between relative">
      {/* Subtle compositor-only reading progress line */}
      <div className="h-[2px] w-full bg-[#E5E0D8] overflow-hidden">
        <motion.div
          className="h-full bg-[#881337] origin-left"
          initial={false}
          animate={{ scaleX: progressRatio }}
          transition={{ duration: 0.35, ease: EASE }}
        />
      </div>

      {/* Main Single-Page Stage */}
      <div className="flex-1 flex items-center py-8 sm:py-12 lg:py-14">
        <div className="w-full max-w-[1160px] mx-auto px-5 sm:px-8">
          <AnimatePresence mode="wait" custom={direction}>
            {isOpening && (
              <motion.section
                key="page-opening"
                custom={direction}
                initial={{ opacity: 0, x: direction * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -36 }}
                transition={{ duration: 0.35, ease: EASE }}
                aria-label="Opening page"
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
              >
                <div className="lg:col-span-6 flex flex-col justify-between py-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-5">
                      <span>For {config.herName}</span>
                      <span aria-hidden="true">·</span>
                      <span>From {config.myName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">01 / 08</span>
                    </div>

                    <h1 className="font-serif text-[clamp(2.5rem,4.6vw,4.1rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#1C1917] [text-wrap:balance] mb-6">
                      Reasons why I love you.
                    </h1>

                    <p className="text-base sm:text-[17px] leading-[1.75] text-[#44403C] max-w-[50ch]">
                      {config.customNote}
                    </p>
                  </div>

                  <div className="mt-10 pt-6 border-t border-[#E5E0D8] flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate(1)}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#881337] hover:bg-[#6F0F2C] active:scale-[0.98] text-[#F8F6F1] rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#881337]"
                    >
                      <span>Start Reading</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                    </button>

                    <button
                      type="button"
                      onClick={onOpenPersonalize}
                      className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#44403C] hover:text-[#1C1917] bg-[#EFECE6]/80 hover:bg-[#E7E2D8] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#881337]"
                    >
                      <SlidersHorizontal className="w-4 h-4 text-[#881337]" strokeWidth={1.75} />
                      <span>Personalize</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col">
                  <div className="flex-1 min-h-[360px] sm:min-h-[430px] lg:min-h-[470px] max-h-[540px] overflow-hidden rounded-lg border border-[#E5E0D8] bg-[#EFECE6]">
                    <ResilientImage
                      src={HERO_IMAGE.src}
                      alt={HERO_IMAGE.alt}
                      fallbackTitle="Speaking straight from the heart."
                      className="w-full h-full lg:h-full object-cover object-[50%_42%]"
                    />
                  </div>
                  <p className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                    {HERO_IMAGE.caption}
                  </p>
                </div>
              </motion.section>
            )}

            {activeReason && (
              <motion.section
                key={`page-reason-${activeReason.id}`}
                custom={direction}
                initial={{ opacity: 0, x: direction * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -36 }}
                transition={{ duration: 0.35, ease: EASE }}
                aria-label={`Reason ${activeReason.number}`}
                className="bg-[#FFFFFF] border border-[#E5E0D8] rounded-lg p-6 sm:p-10 lg:p-12"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-5">
                        <span className="font-mono tabular-nums text-[#881337] font-medium">
                          Reason {activeReason.number} of 06
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{activeReason.kicker}</span>
                      </div>

                      <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#1C1917] [text-wrap:balance] mb-5">
                        {activeReason.title}
                      </h2>

                      <p className="text-base sm:text-[17px] leading-[1.75] text-[#44403C] max-w-[52ch]">
                        {activeReason.body}
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-[#F1EDE6]">
                      <p className="font-serif italic text-base text-[#881337]">
                        {activeReason.closingLine}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-6 flex flex-col">
                    <div className="flex-1 min-h-[300px] sm:min-h-[360px] lg:min-h-[410px] max-h-[460px] overflow-hidden rounded-md border border-[#E5E0D8] bg-[#EFECE6]">
                      <ResilientImage
                        src={activeReason.image.src}
                        alt={activeReason.image.alt}
                        fallbackTitle={activeReason.image.caption}
                        className={`w-full h-full lg:h-full object-cover ${activeReason.image.objectPositionClass}`}
                      />
                    </div>
                    <p className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                      {activeReason.image.caption}
                    </p>
                  </div>
                </div>
              </motion.section>
            )}

            {isFinal && (
              <motion.section
                key="page-final"
                custom={direction}
                initial={{ opacity: 0, x: direction * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -36 }}
                transition={{ duration: 0.35, ease: EASE }}
                aria-label="Final question"
                className="max-w-2xl mx-auto bg-[#FFFFFF] border border-[#E5E0D8] rounded-lg p-7 sm:p-12 relative overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  {!accepted ? (
                    <motion.div
                      key="final-ask"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: EASE }}
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-4">
                        <span>Final Page</span>
                        <span aria-hidden="true">·</span>
                        <span>For {config.herName}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">08 / 08</span>
                      </div>

                      <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1] tracking-tight text-[#1C1917] [text-wrap:balance]">
                        So, {config.herName} — will you let me be the one beside you?
                      </h2>

                      <p className="mt-5 text-base leading-[1.75] text-[#44403C]">
                        I want to help you heal, stand with you through every silent struggle,
                        make you feel loved every day, and above all, just see you happy.
                        Whenever you are ready, my hand is right here.
                      </p>

                      <div className="mt-8 pt-6 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={onAccept}
                          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#881337] hover:bg-[#6F0F2C] active:scale-[0.98] text-[#F8F6F1] rounded-md transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#881337]"
                        >
                          <Heart className="w-4 h-4" strokeWidth={2} />
                          <span>Yes, I Want That Too</span>
                        </button>

                        <span className="font-serif italic text-base text-[#57534E]">
                          — {config.myName}
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="final-accepted"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="relative"
                    >
                      {/* Gentle falling rose-petal accents (compositor-only) */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-6 overflow-hidden"
                      >
                        {[
                          { leftClass: 'left-[8%]', delay: 0, drift: 14, rotate: 28, duration: 5.2 },
                          { leftClass: 'left-[22%]', delay: 0.6, drift: -16, rotate: -35, duration: 6.1 },
                          { leftClass: 'left-[42%]', delay: 0.25, drift: 12, rotate: 20, duration: 5.6 },
                          { leftClass: 'left-[64%]', delay: 0.9, drift: -14, rotate: -22, duration: 5.8 },
                          { leftClass: 'left-[81%]', delay: 0.4, drift: 10, rotate: 32, duration: 6.4 },
                          { leftClass: 'left-[92%]', delay: 1.1, drift: -12, rotate: -18, duration: 5.4 },
                        ].map((petal, idx) => (
                          <motion.span
                            key={idx}
                            initial={{ opacity: 0, y: -24, x: 0, rotate: 0 }}
                            animate={{
                              opacity: [0, 0.55, 0.55, 0],
                              y: [-24, 140, 310, 440],
                              x: [0, petal.drift, -petal.drift * 0.6, petal.drift * 0.5],
                              rotate: [0, petal.rotate, -petal.rotate * 0.5, petal.rotate],
                            }}
                            transition={{
                              duration: petal.duration,
                              delay: petal.delay,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            className={`absolute top-0 ${petal.leftClass} text-[#881337]/45 select-none`}
                          >
                            <Heart className="w-3.5 h-3.5 fill-current" strokeWidth={1.5} />
                          </motion.span>
                        ))}
                      </div>

                      {/* Keepsake double-frame certificate border */}
                      <div className="relative rounded-md border border-[#D8CBB8] bg-[#FCFBF8] p-6 sm:p-9">
                        {/* Corner botanical hairline ornaments */}
                        <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#EAE3D7]">
                          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#881337]">
                            <Check className="w-4 h-4" strokeWidth={2.2} />
                            <span>Official Keepsake</span>
                          </div>

                          <motion.div
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
                            aria-hidden="true"
                            className="w-11 h-11 rounded-full border border-[#881337]/30 bg-[#881337]/8 flex items-center justify-center"
                          >
                            <div className="w-8 h-8 rounded-full border border-[#881337]/50 flex items-center justify-center text-[#881337]">
                              <Heart className="w-4 h-4 fill-[#881337]" strokeWidth={1.75} />
                            </div>
                          </motion.div>
                        </div>

                        <div className="pt-6">
                          <h2 className="font-serif text-3xl sm:text-[44px] font-medium leading-[1.1] tracking-tight text-[#1C1917] [text-wrap:balance]">
                            Officially, I can truly call you my sayang and girlfriend.
                          </h2>

                          <p className="mt-4 text-base leading-[1.75] text-[#44403C]">
                            Thank you for saying yes and trusting me with your heart,{' '}
                            {config.herName}. You never have to carry anything alone again—from
                            today onward, loving you, protecting your peace, and seeing you
                            happy is my favorite promise to keep.
                          </p>

                          <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#EAE3D7]">
                            <div>
                              <dt className="text-xs text-[#57534E]">For My Sayang</dt>
                              <dd className="mt-0.5 font-serif text-xl font-medium text-[#1C1917]">
                                {config.herName}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-xs text-[#57534E]">Always Yours</dt>
                              <dd className="mt-0.5 font-serif text-xl font-medium text-[#881337]">
                                {config.myName}
                              </dd>
                            </div>
                          </dl>
                        </div>
                      </div>

                      <div className="mt-7 pt-5 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-4 relative">
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={handleCopyReply}
                            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#1C1917] hover:bg-[#292524] text-[#F8F6F1] rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#881337]"
                          >
                            {copied ? (
                              <>
                                <Check className="w-4 h-4" strokeWidth={2} />
                                <span>Message Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4" strokeWidth={1.75} />
                                <span>Copy Message to Send</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              onResetAccepted();
                              onNavigate(0);
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-[#57534E] hover:text-[#1C1917] transition-colors duration-150 whitespace-nowrap cursor-pointer rounded-md"
                          >
                            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
                            <span>Read Again</span>
                          </button>
                        </div>

                        <span className="font-serif italic text-base text-[#57534E]">
                          — Forever grateful, {config.myName}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Transition Navigation Controls */}
      <footer className="border-t border-[#E5E0D8] bg-[#F3EFE7]/70 py-4">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={pageIndex === 0}
              onClick={() => onNavigate(pageIndex - 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-md border border-[#E5E0D8] bg-[#FFFFFF] text-[#1C1917] hover:border-[#1C1917] disabled:opacity-40 disabled:pointer-events-none transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#881337]"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
              <span>Previous</span>
            </button>

            <button
              type="button"
              disabled={pageIndex === totalPages - 1}
              onClick={() => onNavigate(pageIndex + 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-md bg-[#1C1917] hover:bg-[#292524] text-[#F8F6F1] disabled:opacity-40 disabled:pointer-events-none transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#881337]"
            >
              <span>{pageIndex === 6 ? 'Final Page' : 'Next Page'}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>

          {/* Direct page step selectors */}
          <div className="flex items-center gap-1.5 overflow-x-auto" role="tablist" aria-label="Jump to page">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const active = idx === pageIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Page ${idx + 1}`}
                  onClick={() => onNavigate(idx)}
                  className={`px-2.5 py-1.5 font-mono text-xs tabular-nums rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#881337] ${
                    active
                      ? 'bg-[#881337] text-[#F8F6F1] font-medium'
                      : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#E7E2D8]/70'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenPersonalize}
            className="text-xs font-medium text-[#881337] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#881337] rounded-sm"
          >
            Personalize Names
          </button>
        </div>
      </footer>
    </main>
  );
}
