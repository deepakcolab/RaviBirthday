import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Maximize2, X } from 'lucide-react';
import {
  BROTHERHOOD_CHAPTERS,
  MemoryCategory,
  PHOTO_MEMORIES,
  PhotoMemory,
  RAVI_FULL_NAME,
} from '../data/raviContent';
import { FairyLightDivider } from './FestiveDecorations';

const CATEGORIES: MemoryCategory[] = ['All', 'Celebration', 'Brotherhood', 'Portraits'];
const STORAGE_HEARTS_KEY = 'ravi_bday_memory_hearts_v1';

export function MemoriesGallery() {
  const [selectedCategory, setSelectedCategory] = useState<MemoryCategory>('All');
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [heartedIds, setHeartedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_HEARTS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const visiblePhotos =
    selectedCategory === 'All'
      ? PHOTO_MEMORIES
      : PHOTO_MEMORIES.filter((p) => p.category === selectedCategory);

  const lightboxIndex = lightboxId
    ? PHOTO_MEMORIES.findIndex((p) => p.id === lightboxId)
    : -1;
  const activeMemory: PhotoMemory | null =
    lightboxIndex >= 0 ? PHOTO_MEMORIES[lightboxIndex] : null;

  const toggleHeart = (id: string) => {
    setHeartedIds((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_HEARTS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  useEffect(() => {
    if (!activeMemory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxId(null);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (lightboxIndex + 1) % PHOTO_MEMORIES.length;
        setLightboxId(PHOTO_MEMORIES[nextIdx].id);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx = (lightboxIndex - 1 + PHOTO_MEMORIES.length) % PHOTO_MEMORIES.length;
        setLightboxId(PHOTO_MEMORIES[prevIdx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeMemory, lightboxIndex]);

  return (
    <section id="memories" className="py-14 sm:py-20 bg-[#FFFBF2] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FairyLightDivider />

        {/* Birthday Boy Spotlight Card (Using Ravi's Real Photo) */}
        <div className="relative rounded-3xl overflow-hidden border-2 border-[#F59E0B]/40 bg-[#1B0D16] mb-12 mt-4 shadow-[0_20px_50px_rgba(180,83,9,0.14)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px]">
              <img
                src="/assets/aistudio/IMG20220729230122-01_fbee6b38.jpeg"
                alt={`Birthday spotlight of ${RAVI_FULL_NAME}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-center bg-gradient-to-br from-[#230C1A] to-[#140A12] text-white">
              <p className="text-xs sm:text-sm font-semibold text-[#FDE047] mb-2">
                Birthday Boy Spotlight · December 14
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold leading-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                Celebrating the Man of the Hour, {RAVI_FULL_NAME}
              </h2>
              <p className="text-sm sm:text-base text-[#F0DCE5] leading-relaxed">
                From golden fairy lights and marigold garlands to every candid photo we have saved
                over the years — December 14 belongs completely to you, Ravi!
              </p>
            </div>
          </div>
        </div>

        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#E11D48] mb-2">
              Captured Moments · Real Photo Wall
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#18181B]"
              style={{ textWrap: 'balance' }}
            >
              Memories &amp; Frames of Ravi
            </h2>
            <p className="text-base text-[#52525B] mt-3 leading-relaxed">
              Every photograph tells a piece of our story — click any frame to read the memory
              behind it in full screen.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter photo memories"
            className="inline-flex items-center gap-1 p-1 bg-[#F5ECD9] rounded-xl self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#E11D48] text-white shadow-xs'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid of All 6 Original Photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 auto-rows-[270px] sm:auto-rows-[290px] gap-5">
          {visiblePhotos.map((photo) => {
            const isHearted = Boolean(heartedIds[photo.id]);
            const spanClass = selectedCategory === 'All' ? photo.bentoSpan : 'md:col-span-1';

            return (
              <article
                key={photo.id}
                className={`group relative rounded-2xl overflow-hidden bg-[#18181B] border-2 border-[#F59E0B]/30 hover:border-[#E11D48]/60 transition-colors ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxId(photo.id)}
                  className="block w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                >
                  {!imgErrors[photo.id] ? (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgErrors((prev) => ({ ...prev, [photo.id]: true }))}
                      className={`w-full h-full object-cover ${photo.objectPosition} transition-transform duration-500 ease-out group-hover:scale-105`}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#27272A] to-[#121318] flex items-center justify-center p-6">
                      <span className="font-display text-xl text-white">{photo.title}</span>
                    </div>
                  )}

                  {/* Measured Contrast Scrim */}
                  <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/88 via-black/45 to-transparent pointer-events-none" />

                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-xs text-[#FDE047] font-semibold mb-1">
                      {photo.category} · {photo.moment}
                    </p>
                    <h3 className="font-display text-xl font-semibold leading-snug">
                      {photo.title}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute top-4 left-4 w-9 h-9 rounded-full bg-black/45 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                {/* Favorite Heart Toggle */}
                <button
                  type="button"
                  aria-label={isHearted ? `Remove heart from ${photo.title}` : `Heart ${photo.title}`}
                  aria-pressed={isHearted}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleHeart(photo.id);
                  }}
                  className={`absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-transform hover:scale-105 cursor-pointer ${
                    isHearted
                      ? 'bg-[#E11D48] text-white'
                      : 'bg-black/45 text-white hover:bg-black/65'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isHearted ? 'fill-current' : ''}`} />
                </button>
              </article>
            );
          })}
        </div>

        {/* 3-Column Brotherhood Appreciation Chapters */}
        <div className="mt-14 pt-12 border-t border-[#F1E4CD]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {BROTHERHOOD_CHAPTERS.map((chapter) => (
              <div
                key={chapter.number}
                className="rounded-2xl bg-white border border-[#F1E4CD] p-6"
              >
                <p className="font-mono text-sm font-semibold text-[#E11D48] mb-2">
                  {chapter.number}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#18181B] mb-2.5">
                  {chapter.title}
                </h3>
                <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                  {chapter.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activeMemory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeMemory.title}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxId(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#160B13] border border-[#F59E0B]/40 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close photo viewer"
              onClick={() => setLightboxId(null)}
              className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-black/65 text-white hover:bg-black flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="lg:col-span-7 bg-black flex items-center justify-center max-h-[55vh] lg:max-h-[85vh] overflow-hidden">
              <img
                src={activeMemory.src}
                alt={activeMemory.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between text-white overflow-y-auto">
              <div>
                <p className="text-xs font-semibold text-[#FDE047] mb-2">
                  {activeMemory.category} · {activeMemory.moment}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold mb-4 tracking-wide">
                  {activeMemory.title}
                </h3>
                <p className="text-sm sm:text-base text-[#F0DCE5] leading-relaxed">
                  {activeMemory.story}
                </p>
              </div>

              <div className="pt-6 mt-8 border-t border-white/15 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => toggleHeart(activeMemory.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    heartedIds[activeMemory.id]
                      ? 'bg-[#E11D48] text-white'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${heartedIds[activeMemory.id] ? 'fill-current' : ''}`}
                  />
                  {heartedIds[activeMemory.id] ? 'Memory Loved' : 'Love This Memory'}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous memory"
                    onClick={() => {
                      const prevIdx =
                        (lightboxIndex - 1 + PHOTO_MEMORIES.length) % PHOTO_MEMORIES.length;
                      setLightboxId(PHOTO_MEMORIES[prevIdx].id);
                    }}
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next memory"
                    onClick={() => {
                      const nextIdx = (lightboxIndex + 1) % PHOTO_MEMORIES.length;
                      setLightboxId(PHOTO_MEMORIES[nextIdx].id);
                    }}
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
