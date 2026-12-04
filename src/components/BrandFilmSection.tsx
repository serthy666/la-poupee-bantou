import React, { useRef, useState } from 'react';
import {
  Download,
  Film,
  Maximize2,
  Pause,
  Play,
  Smartphone,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { soundEngine } from '../audio/soundEngine';

export const BrandFilmSection: React.FC = () => {
  const { language, soundOn, toggleSound, brandFilm, resolveVideoUrl } = useStore();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [started, setStarted] = useState(false);

  const isFr = language === 'fr';
  const filmSrc = resolveVideoUrl(brandFilm.videoUrl);
  const verticalSrc = resolveVideoUrl(brandFilm.verticalVideoUrl);

  const handleTogglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      // Quietly pause background Web Audio ambient drone while the cinema commercial soundtrack plays!
      if (soundOn) toggleSound();
      v.muted = muted;
      v.play()
        .then(() => {
          setPlaying(true);
          setStarted(true);
        })
        .catch(() => {
          v.muted = true;
          setMuted(true);
          void v.play().then(() => {
            setPlaying(true);
            setStarted(true);
          });
        });
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    soundEngine.playChime(1);
  };

  const handleFullscreen = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) {
      void v.requestFullscreen();
    }
  };

  return (
    <section id="film" className="relative py-20 sm:py-28 px-4 sm:px-8 overflow-hidden">
      <div className="bantu-border-strip absolute top-0 left-0 right-0 opacity-65" />

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-[11px] font-bold tracking-[0.2em] uppercase text-[#d4af37] mb-4">
              <Film className="w-3.5 h-3.5" />
              <span>
                {isFr
                  ? 'CAMPAGNE OFFICIELLE • FILM DE LANCEMENT'
                  : 'OFFICIAL CAMPAIGN • LAUNCH FILM'}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              {isFr ? 'L’Expérience en Cinéma' : 'The Cinema Experience'}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
            {isFr
              ? 'Découvrez notre film publicitaire haute cosmétique présentant les étagères rotatives, l’effet pénombre et toute la collection corporelle La Poupée Bantou.'
              : 'Watch our luxury French-inspired launch film showcasing the rotating shelves, penumbra composition spotlight, and the full La Poupée Bantou body care collection.'}
          </p>
        </div>

        {/* Widescreen 16:9 Cinema Frame in Frosted Gold-Trimmed Glass */}
        <div className="glass-panel-strong rounded-[32px] p-2.5 sm:p-4 border border-[#d4af37]/35 shadow-2xl">
          <div className="relative aspect-video rounded-[24px] overflow-hidden bg-[#060403] group">
            <video
              key={filmSrc}
              ref={videoRef}
              src={filmSrc}
              poster={brandFilm.posterUrl}
              playsInline
              preload="metadata"
              onEnded={() => setPlaying(false)}
              onClick={handleTogglePlay}
              className="w-full h-full object-cover cursor-pointer"
            />

            {/* Cinema Opening Overlay before first play */}
            {!playing && (
              <div
                onClick={handleTogglePlay}
                className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/35 to-black/45 flex flex-col items-center justify-center text-center p-6 cursor-pointer transition-opacity duration-500"
              >
                <div className="mb-4 px-4 py-1 rounded-full bg-black/55 border border-[#d4af37]/50 text-[10px] font-bold uppercase tracking-[0.26em] text-[#f5d276] backdrop-blur-md">
                  {isFr
                    ? 'ÉDITION HAUTE COSMÉTIQUE • FULL HD 1080P • SON STÉRÉO'
                    : 'HAUTE COSMÉTIQUE EDITION • FULL HD 1080P • STEREO AUDIO'}
                </div>

                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#fae29c] via-[#d4af37] to-[#8f6415] text-[#140c04] flex items-center justify-center shadow-[0_0_50px_rgba(212,175,55,0.75)] ring-4 ring-white/25 transition-transform duration-300 group-hover:scale-110 mb-5">
                  <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current ml-1" />
                </div>

                <h3 className="font-serif-luxury italic text-2xl sm:text-4xl text-white tracking-wide mb-1.5">
                  {isFr
                    ? '« La beauté de nos racines, révélée »'
                    : '“The beauty of our roots, revealed”'}
                </h3>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e5be58]">
                  {started
                    ? isFr
                      ? 'Reprendre la lecture'
                      : 'Resume film'
                    : isFr
                    ? `Lancer le film publicitaire (${brandFilm.durationLabel || '0:36'})`
                    : `Play Official Commercial (${brandFilm.durationLabel || '0:36'})`}
                </span>
              </div>
            )}

            {/* Floating Cinema Controls Bar while playing */}
            {started && (
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                <div className="pointer-events-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="w-10 h-10 rounded-full bg-black/70 backdrop-blur-md border border-[#d4af37]/45 text-white flex items-center justify-center hover:border-[#d4af37] cursor-pointer"
                    aria-label={playing ? 'Pause' : 'Play'}
                  >
                    {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    className="w-10 h-10 rounded-full bg-black/70 backdrop-blur-md border border-[#d4af37]/45 text-white flex items-center justify-center hover:border-[#d4af37] cursor-pointer"
                    aria-label={muted ? 'Unmute' : 'Mute'}
                  >
                    {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#f5d276]" />}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleFullscreen}
                  className="pointer-events-auto w-10 h-10 rounded-full bg-black/70 backdrop-blur-md border border-[#d4af37]/45 text-white flex items-center justify-center hover:border-[#d4af37] cursor-pointer"
                  aria-label="Fullscreen"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Download / Share Bar for Both 16:9 Cinema & 9:16 Social Vertical Editions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 px-2">
            <div className="text-xs text-[var(--text-secondary)]">
              <span className="font-bold text-[#d4af37]">La Poupée Bantou — Spot Officiel</span>{' '}
              • {isFr ? 'Prêt pour YouTube, Instagram, TikTok, LinkedIn & WhatsApp' : 'Ready for YouTube, Instagram, TikTok, LinkedIn & WhatsApp'}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={filmSrc || './assets/videos/film-publicitaire-bantou.mp4'}
                download="La-Poupee-Bantou-Film-Officiel-16x9.mp4"
                className="glass-pill px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 hover:border-[#d4af37] transition whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>{isFr ? 'Télécharger HD 16:9' : 'Download HD 16:9'}</span>
              </a>
              <a
                href={verticalSrc || './assets/videos/film-publicitaire-bantou-vertical.mp4'}
                download="La-Poupee-Bantou-Reels-TikTok-9x16.mp4"
                className="btn-gold px-4 py-2 rounded-full text-xs inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>{isFr ? 'Format Reels / TikTok 9:16' : 'Reels / TikTok 9:16'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
