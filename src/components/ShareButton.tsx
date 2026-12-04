import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, MessageCircle, Share2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { soundEngine } from '../audio/soundEngine';

interface ShareButtonProps {
  title?: string;
  text?: string;
  url?: string;
  compact?: boolean;
  label?: string;
  direction?: 'up' | 'down';
  align?: 'left' | 'right';
  className?: string;
}

export const ShareButton: React.FC<ShareButtonProps> = ({
  title,
  text,
  url,
  compact = false,
  label,
  direction = 'up',
  align = 'right',
  className = '',
}) => {
  const { language } = useStore();
  const isFr = language === 'fr';
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');
  const shareTitle =
    title ||
    (isFr
      ? 'La Poupée Bantou Skin Care — Soins Corporels Afro-Modernes'
      : 'La Poupée Bantou Skin Care — Afro-Modern Body Care');
  const shareText =
    text ||
    (isFr
      ? 'Découvrez les soins corporels 100 % naturels La Poupée Bantou Skin Care :'
      : 'Discover 100% natural body care rituals by La Poupée Bantou Skin Care:');

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [open]);

  const handleTrigger = async (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playChime(1);
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function' && window.innerWidth < 768) {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch {
        // User cancelled or unsupported — fall back to menu
      }
    }
    setOpen((prev) => !prev);
  };

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      soundEngine.playChime(3);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 1600);
    } catch {
      window.prompt(isFr ? 'Copiez ce lien :' : 'Copy this link:', shareUrl);
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;

  return (
    <div ref={wrapRef} className="relative inline-flex">
      <button
        type="button"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => void handleTrigger(e)}
        aria-label={isFr ? 'Partager' : 'Share'}
        title={isFr ? 'Partager' : 'Share'}
        className={
          className ||
          (compact
            ? 'w-8 h-8 rounded-full glass-pill flex items-center justify-center hover:border-[#d4af37] hover:text-[#d4af37] transition cursor-pointer shrink-0'
            : 'glass-pill px-4 py-2 rounded-full text-xs sm:text-sm font-semibold hover:border-[#d4af37] flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap')
        }
      >
        <Share2 className={compact ? 'w-3.5 h-3.5' : 'w-4 h-4 text-[#d4af37]'} />
        {!compact && <span>{label || (isFr ? 'Partager' : 'Share')}</span>}
      </button>

      {open && (
        <div
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          className={`absolute ${align === 'left' ? 'left-0' : 'right-0'} ${
            direction === 'down' ? 'top-full mt-2' : 'bottom-full mb-2'
          } w-56 rounded-2xl p-2 bg-[#16100a]/96 backdrop-blur-2xl border border-[#d4af37]/45 shadow-2xl z-50 text-left text-[#f8f2e6]`}
        >
          <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4af37] border-b border-white/10 mb-1">
            {isFr ? 'Partager via' : 'Share via'}
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-semibold hover:bg-white/10 transition"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
            <span>WhatsApp</span>
          </a>

          <a
            href={facebookHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-semibold hover:bg-white/10 transition"
          >
            <span className="w-4 h-4 rounded-full bg-[#1877F2] text-white text-[10px] font-black flex items-center justify-center shrink-0">
              f
            </span>
            <span>Facebook</span>
          </a>

          <a
            href={xHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-semibold hover:bg-white/10 transition"
          >
            <span className="w-4 h-4 rounded-full bg-white/15 text-white text-[10px] font-black flex items-center justify-center shrink-0">
              𝕏
            </span>
            <span>X / Twitter</span>
          </a>

          <button
            type="button"
            onClick={(e) => void handleCopy(e)}
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-semibold hover:bg-white/10 transition cursor-pointer mt-0.5 border-t border-white/10 pt-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-emerald-300">
                  {isFr ? 'Lien copié !' : 'Link copied!'}
                </span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>{isFr ? 'Copier le lien' : 'Copy link'}</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
