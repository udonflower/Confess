import { useEffect, useState } from 'react';
import { Check, Link as LinkIcon, RotateCcw, X } from 'lucide-react';
import { DEFAULT_PERSONALIZATION, PersonalizationConfig } from '../data/caseContent';

interface PersonalizeModalProps {
  isOpen: boolean;
  config: PersonalizationConfig;
  onSave: (next: PersonalizationConfig) => void;
  onClose: () => void;
}

export function PersonalizeModal({
  isOpen,
  config,
  onSave,
  onClose,
}: PersonalizeModalProps) {
  const [draft, setDraft] = useState<PersonalizationConfig>(config);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    setDraft(config);
  }, [config, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cleanConfig = (): PersonalizationConfig => ({
    herName: draft.herName.trim() || DEFAULT_PERSONALIZATION.herName,
    myName: draft.myName.trim() || DEFAULT_PERSONALIZATION.myName,
    customNote: draft.customNote.trim() || DEFAULT_PERSONALIZATION.customNote,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(cleanConfig());
    onClose();
  };

  const handleCopyShareLink = async () => {
    const cleaned = cleanConfig();
    onSave(cleaned);

    const params = new URLSearchParams();
    params.set('for', cleaned.herName);
    params.set('from', cleaned.myName);
    params.set('note', cleaned.customNote);

    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2400);
    } catch {
      setLinkCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="personalize-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/45 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg bg-[#F8F6F1] border border-[#E5E0D8] rounded-lg p-6 sm:p-8 shadow-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5E0D8]">
          <div>
            <h2
              id="personalize-modal-title"
              className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917]"
            >
              Personalize Names
            </h2>
            <p className="mt-1 text-xs text-[#57534E]">
              Add her name and your name, then copy a direct link to send her.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close personalization dialog"
            className="p-2 text-[#57534E] hover:text-[#1C1917] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#881337]"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="her-name-input"
                className="block text-xs font-medium text-[#44403C] mb-1.5"
              >
                Her Name
              </label>
              <input
                id="her-name-input"
                type="text"
                value={draft.herName}
                onChange={(e) => setDraft({ ...draft, herName: e.target.value })}
                placeholder="Her name"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#E5E0D8] rounded-md text-[#1C1917] focus:outline-none focus:border-[#881337]"
              />
            </div>

            <div>
              <label
                htmlFor="my-name-input"
                className="block text-xs font-medium text-[#44403C] mb-1.5"
              >
                Your Name
              </label>
              <input
                id="my-name-input"
                type="text"
                value={draft.myName}
                onChange={(e) => setDraft({ ...draft, myName: e.target.value })}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#E5E0D8] rounded-md text-[#1C1917] focus:outline-none focus:border-[#881337]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="custom-note-input"
              className="block text-xs font-medium text-[#44403C] mb-1.5"
            >
              Opening Message
            </label>
            <textarea
              id="custom-note-input"
              rows={3}
              value={draft.customNote}
              onChange={(e) => setDraft({ ...draft, customNote: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#E5E0D8] rounded-md text-[#1C1917] focus:outline-none focus:border-[#881337]"
            />
          </div>

          <div className="pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setDraft(DEFAULT_PERSONALIZATION)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] cursor-pointer rounded-sm px-1 py-1"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Reset</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium bg-[#FFFFFF] border border-[#E5E0D8] hover:border-[#1C1917] text-[#1C1917] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                {linkCopied ? (
                  <>
                    <Check className="w-4 h-4 text-[#881337]" strokeWidth={2} />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <LinkIcon className="w-4 h-4 text-[#881337]" strokeWidth={1.75} />
                    <span>Copy Share Link</span>
                  </>
                )}
              </button>

              <button
                type="submit"
                className="px-5 py-2 text-xs sm:text-sm font-medium bg-[#881337] hover:bg-[#6F0F2C] text-[#F8F6F1] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
