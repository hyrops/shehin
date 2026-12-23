import { type FormEvent, useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { INITIAL_WISHES, type WishItem } from '../data/wedding';
import { formatWishTimestamp, getInitials, validateWish } from '../utils/wedding';

const STORAGE_WISHES_KEY = 'shehin_sulekha_wishes_v1';
const STORAGE_LIKED_KEY = 'shehin_sulekha_liked_v1';
const PAGE_SIZE = 6;

function loadWishes(): WishItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_WISHES_KEY);
    if (!raw) return INITIAL_WISHES;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return INITIAL_WISHES;
    return parsed.filter(
      (item): item is WishItem =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as WishItem).id === 'string' &&
        typeof (item as WishItem).name === 'string' &&
        typeof (item as WishItem).message === 'string' &&
        typeof (item as WishItem).ts === 'number' &&
        typeof (item as WishItem).likes === 'number'
    );
  } catch {
    return INITIAL_WISHES;
  }
}

function loadLikedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_LIKED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export default function WishesSection() {
  const [wishes, setWishes] = useState<WishItem[]>(() =>
    typeof window !== 'undefined' ? loadWishes() : INITIAL_WISHES
  );
  const [likedIds, setLikedIds] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadLikedIds() : []
  );
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [nameError, setNameError] = useState('');
  const [messageError, setMessageError] = useState('');
  const [justSubmitted, setJustSubmitted] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota issues
    }
  }, [wishes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LIKED_KEY, JSON.stringify(likedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [likedIds]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const check = validateWish(name, message);
    setNameError(check.nameError);
    setMessageError(check.messageError);
    if (!check.valid) return;

    const newWish: WishItem = {
      id: `wish-${Date.now()}`,
      name: name.trim(),
      message: message.trim(),
      ts: Date.now(),
      likes: 0,
    };

    setWishes((prev) => [newWish, ...prev]);
    setName('');
    setMessage('');
    setNameError('');
    setMessageError('');
    setJustSubmitted(true);
    window.setTimeout(() => setJustSubmitted(false), 4000);
  };

  const handleToggleLike = (id: string) => {
    const alreadyLiked = likedIds.includes(id);
    setLikedIds((prev) => (alreadyLiked ? prev.filter((item) => item !== id) : [...prev, id]));
    setWishes((prev) =>
      prev.map((wish) =>
        wish.id === id
          ? { ...wish, likes: Math.max(0, wish.likes + (alreadyLiked ? -1 : 1)) }
          : wish
      )
    );
  };

  const shownWishes = wishes.slice(0, visibleCount);
  const hasMore = wishes.length > visibleCount;

  return (
    <section id="wishes" className="bg-star-lattice relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl">
        {/* Heading */}
        <p className="font-display text-[11px] tracking-[0.3em] text-[#546c88] uppercase">
          Your Blessings
        </p>
        <h2 className="mt-4 font-serif text-4xl font-light leading-[1.15] text-[#1e2f4a] sm:text-5xl">
          Send your
          <br />
          <em className="italic text-[#3d5980]">heartfelt wishes</em>
        </h2>
        <span aria-hidden="true" className="mt-5 block h-px w-10 bg-[#1e2f4a]/35" />

        {/* Wish Form */}
        <form
          id="wishes-form-box"
          onSubmit={handleSubmit}
          noValidate
          className="mt-9 flex flex-col gap-3"
        >
          <div>
            <label htmlFor="wish-name" className="sr-only">
              Your name
            </label>
            <input
              id="wish-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (nameError) setNameError('');
              }}
              placeholder="Your name"
              maxLength={60}
              aria-invalid={Boolean(nameError)}
              className="w-full rounded-sm border border-[#1e2f4a]/16 bg-white/95 px-4 py-3.5 font-serif text-lg text-[#1e2f4a] placeholder:italic placeholder:text-[#7890aa] transition-colors focus:border-[#2f4263] focus:outline-none"
            />
            {nameError && (
              <p role="alert" className="mt-1.5 font-serif text-sm text-[#9e3636]">
                {nameError}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="wish-message" className="sr-only">
              Your message of love and blessing
            </label>
            <textarea
              id="wish-message"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (messageError) setMessageError('');
              }}
              placeholder="Your message of love & blessing…"
              rows={3}
              maxLength={500}
              aria-invalid={Boolean(messageError)}
              className="w-full resize-y rounded-sm border border-[#1e2f4a]/16 bg-white/95 px-4 py-3.5 font-serif text-lg text-[#1e2f4a] placeholder:italic placeholder:text-[#7890aa] transition-colors focus:border-[#2f4263] focus:outline-none"
            />
            {messageError && (
              <p role="alert" className="mt-1.5 font-serif text-sm text-[#9e3636]">
                {messageError}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="mt-1 flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#273957] px-6 py-3 font-display text-[11px] tracking-[0.26em] text-white uppercase transition-colors duration-200 hover:bg-[#1b2b44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b89552] cursor-pointer"
          >
            Send Your Wish
          </button>

          {justSubmitted && (
            <p
              role="status"
              className="mt-1 font-serif text-base italic text-[#2c5e44]"
            >
              JazakAllahu Khairan — your heartfelt blessing has been added below.
            </p>
          )}
        </form>

        {/* Wishes Counter & Cards Grid */}
        <div className="mt-12">
          <p className="flex items-center gap-2 font-display text-[10px] tracking-[0.26em] text-[#546c88] uppercase sm:text-[11px]">
            <Sparkles className="h-3.5 w-3.5 text-[#b89552]" strokeWidth={1.6} />
            <span data-testid="wishes-count" className="tabular-nums">
              {wishes.length} {wishes.length === 1 ? 'blessing' : 'blessings'} received
            </span>
          </p>

          <div
            data-testid="wishes-list"
            className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {shownWishes.map((wish) => {
              const liked = likedIds.includes(wish.id);
              return (
                <article
                  key={wish.id}
                  className="flex flex-col justify-between border border-[#1e2f4a]/12 bg-white/90 p-5 shadow-[0_4px_18px_rgba(30,47,74,0.03)]"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#5b7594] font-display text-[11px] tracking-wider text-white"
                      >
                        {getInitials(wish.name)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-serif text-lg italic leading-tight text-[#1e2f4a]">
                          {wish.name}
                        </p>
                        <p className="font-display text-[9px] tracking-[0.18em] text-[#6a819c] uppercase tabular-nums">
                          {formatWishTimestamp(wish.ts)}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 font-serif text-[17px] leading-relaxed italic text-[#344b6a]">
                      {wish.message}
                    </p>
                  </div>

                  <div className="mt-4 pt-1">
                    <button
                      type="button"
                      onClick={() => handleToggleLike(wish.id)}
                      aria-label={
                        liked
                          ? `Remove heart from ${wish.name}'s wish (${wish.likes} likes)`
                          : `Send heart to ${wish.name}'s wish (${wish.likes} likes)`
                      }
                      aria-pressed={liked}
                      className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-full border px-3 py-1 font-display text-[10px] tabular-nums transition-colors cursor-pointer ${
                        liked
                          ? 'border-[#b85a6a]/40 bg-[#fdf2f4] text-[#9e364a]'
                          : 'border-[#1e2f4a]/14 bg-white text-[#546c88] hover:border-[#1e2f4a]/30 hover:text-[#1e2f4a]'
                      }`}
                    >
                      <Heart
                        className="h-3 w-3"
                        strokeWidth={1.7}
                        fill={liked ? 'currentColor' : 'none'}
                      />
                      {wish.likes > 0 && <span>{wish.likes}</span>}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {hasMore && (
            <div className="no-print mt-8 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#1e2f4a]/20 bg-white/90 px-8 py-2 font-display text-[10px] tracking-[0.26em] text-[#3a5273] uppercase transition-colors hover:border-[#1e2f4a]/40 hover:text-[#1e2f4a] cursor-pointer"
              >
                Load Older Wishes
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
