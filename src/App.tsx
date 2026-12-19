import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { PersonalizeModal } from './components/PersonalizeModal';
import { StoryStage } from './components/StoryStage';
import {
  DEFAULT_PERSONALIZATION,
  PersonalizationConfig,
  REASON_PAGES,
} from './data/caseContent';

const STORAGE_KEY = 'the-case-for-us-config-v2';
const TOTAL_PAGES = REASON_PAGES.length + 2; // Opening + 6 Reasons + Final Question

function loadInitialConfig(): PersonalizationConfig {
  if (typeof window === 'undefined') return DEFAULT_PERSONALIZATION;

  const params = new URLSearchParams(window.location.search);
  const paramHer = params.get('for');
  const paramMy = params.get('from');
  const paramNote = params.get('note');

  if (paramHer || paramMy || paramNote) {
    return {
      herName: paramHer || DEFAULT_PERSONALIZATION.herName,
      myName: paramMy || DEFAULT_PERSONALIZATION.myName,
      customNote: paramNote || DEFAULT_PERSONALIZATION.customNote,
    };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersonalizationConfig>;
      const legacyDefaultNote =
        'I made this quiet little space to tell you honestly why I want to date you—one page at a time, straight from my heart.';
      const note =
        !parsed.customNote || parsed.customNote === legacyDefaultNote
          ? DEFAULT_PERSONALIZATION.customNote
          : parsed.customNote;
      return {
        herName: parsed.herName || DEFAULT_PERSONALIZATION.herName,
        myName: parsed.myName || DEFAULT_PERSONALIZATION.myName,
        customNote: note,
      };
    }
  } catch {
    return DEFAULT_PERSONALIZATION;
  }

  return DEFAULT_PERSONALIZATION;
}

export default function App() {
  const [config, setConfig] = useState<PersonalizationConfig>(loadInitialConfig);
  const [isPersonalizeOpen, setIsPersonalizeOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  const handleNavigate = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_PAGES - 1, nextIndex));
      if (clamped === pageIndex) return;
      setDirection(clamped > pageIndex ? 1 : -1);
      setPageIndex(clamped);
    },
    [pageIndex]
  );

  useEffect(() => {
    if (isPersonalizeOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        handleNavigate(pageIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        handleNavigate(pageIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNavigate, isPersonalizeOpen, pageIndex]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#1C1917]">
        <Header
          currentPage={pageIndex}
          totalPages={TOTAL_PAGES}
          onNavigate={handleNavigate}
        />

        <StoryStage
          pageIndex={pageIndex}
          direction={direction}
          totalPages={TOTAL_PAGES}
          config={config}
          accepted={accepted}
          onNavigate={handleNavigate}
          onAccept={() => setAccepted(true)}
          onResetAccepted={() => setAccepted(false)}
          onOpenPersonalize={() => setIsPersonalizeOpen(true)}
        />

        <PersonalizeModal
          isOpen={isPersonalizeOpen}
          config={config}
          onSave={setConfig}
          onClose={() => setIsPersonalizeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
