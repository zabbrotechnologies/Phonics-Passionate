import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, RotateCcw, CheckCircle2 } from 'lucide-react';
import { SOUND_TILES, type SoundTile } from '../data/academyData';

function playSoftChime(freq: number) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.24);
  } catch {
    // Silent fallback
  }
}

/** Pick the warmest, most natural female English voice available in the browser. */
function pickFemaleVoice(): SpeechSynthesisVoice | null {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const englishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const pool = englishVoices.length ? englishVoices : voices;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    let score = 0;

    // Strongly prefer natural / neural female voices
    if (/natural|neural|online/.test(name)) score += 40;
    if (/aria|jenny|neerja|sonia|libby|emma|ava|maya/.test(name)) score += 35;
    if (/google uk english female|google us english/.test(name)) score += 32;
    if (/samantha|karen|moira|tessa|victoria|fiona|veena|raveena|heera|zira|hazel|susan/.test(name)) {
      score += 28;
    }
    if (/female|woman/.test(name)) score += 20;

    // Prefer Indian / British / US warm English accents
    if (v.lang.toLowerCase() === 'en-in') score += 8;
    if (v.lang.toLowerCase() === 'en-gb') score += 6;
    if (v.lang.toLowerCase() === 'en-us') score += 4;

    // Strongly avoid male voices
    if (/\b(male|david|mark|george|daniel|rishi|prabhat|guy|brian|christopher|ryan|thomas|alex|fred|paul|richard|james|john)\b/.test(name)) {
      score -= 60;
    }

    return score;
  };

  return [...pool].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] ?? null;
}

const CHIME_FREQS = [392, 440, 494, 523.25, 587.33, 659.25];

export function SoundPlaygroundSection() {
  const [selected, setSelected] = useState<SoundTile>(SOUND_TILES[0]);
  const [triedLetters, setTriedLetters] = useState<string[]>([SOUND_TILES[0].letter]);
  const [popKey, setPopKey] = useState(0);
  const [voiceName, setVoiceName] = useState<string>('Browser female voice');

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const updateVoice = () => {
      const picked = pickFemaleVoice();
      if (picked) setVoiceName(picked.name.replace(/Microsoft |Google |Online \(Natural\) /g, ''));
    };
    updateVoice();
    window.speechSynthesis.addEventListener?.('voiceschanged', updateVoice);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', updateVoice);
    };
  }, []);

  const speakNatural = (tile: SoundTile) => {
    try {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(tile.sentence);
      const voice = pickFemaleVoice();
      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang;
      } else {
        utter.lang = 'en-IN';
      }
      utter.rate = 0.94;
      utter.pitch = 1.06;
      utter.volume = 1;
      window.speechSynthesis.speak(utter);
    } catch {
      // Silent fallback
    }
  };

  const handleTap = (tile: SoundTile, index: number) => {
    setSelected(tile);
    setPopKey((k) => k + 1);
    setTriedLetters((prev) =>
      prev.includes(tile.letter) ? prev : [...prev, tile.letter]
    );
    playSoftChime(CHIME_FREQS[index % CHIME_FREQS.length]);
    speakNatural(tile);
  };

  const allDone = triedLetters.length === SOUND_TILES.length;

  return (
    <section
      id="playground"
      className="relative py-16 md:py-24 px-5 sm:px-8 lg:px-14 md:pr-24 lg:pr-28 bg-card border-y-2 border-ink/10 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink leading-tight">
            Pop a <span className="text-sky">Phonics</span> Word
          </h2>
          <p className="mt-2.5 text-sm sm:text-base font-semibold text-ink-soft">
            Tap any letter block to hear a clear female-voice word pronunciation.
          </p>
        </div>

        {/* Wooden Letter Blocks Row */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 mb-7">
          {SOUND_TILES.map((tile, index) => {
            const isSelected = selected.letter === tile.letter;
            const isTried = triedLetters.includes(tile.letter);
            return (
              <motion.button
                key={tile.letter}
                type="button"
                onClick={() => handleTap(tile, index)}
                whileHover={{ y: -5, scale: 1.04 }}
                whileTap={{ y: 2, scale: 0.95 }}
                style={{
                  backgroundColor: tile.color,
                  boxShadow: isSelected
                    ? `0 7px 0 0 #231F3A`
                    : `0 5px 0 0 ${tile.darkColor}`,
                }}
                className={`relative aspect-square rounded-[24px] border-2 border-ink flex flex-col items-center justify-center text-white cursor-pointer select-none transition-all ${
                  isSelected ? 'ring-4 ring-sunny/65 -translate-y-1' : ''
                }`}
              >
                <span className="font-display font-bold text-4xl sm:text-5xl leading-none">
                  {tile.letter}
                </span>
                <span className="text-xs font-extrabold opacity-95 mt-1">
                  {tile.soundCue}
                </span>
                {isTried && (
                  <span
                    aria-label="Played"
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-card text-mint-dark border-2 border-ink flex items-center justify-center"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={3} />
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Story Stage */}
        <div
          style={{ backgroundColor: `${selected.color}14` }}
          className="rounded-[30px] border-2 border-ink shadow-toy p-5 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-5 transition-colors duration-300"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selected.letter}-${popKey}`}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="flex items-center gap-5 text-center sm:text-left flex-col sm:flex-row"
            >
              <div
                style={{
                  backgroundColor: selected.color,
                  boxShadow: `0 5px 0 0 ${selected.darkColor}`,
                }}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-[26px] border-2 border-ink flex items-center justify-center text-4xl sm:text-5xl shrink-0"
              >
                {selected.emoji}
              </div>
              <div>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                  <span
                    style={{ backgroundColor: selected.color }}
                    className="px-3 py-0.5 rounded-full text-xs font-extrabold text-white"
                  >
                    {selected.soundCue}
                  </span>
                  <span className="text-xs font-bold text-ink-soft">
                    Voice: {voiceName}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink leading-tight">
                  {selected.letter} is for {selected.word}
                </h3>
                <p className="text-sm sm:text-base font-semibold text-ink-soft mt-1">
                  {selected.sentence}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex sm:flex-col items-center gap-2 shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                playSoftChime(523.25);
                speakNatural(selected);
              }}
              style={{ backgroundColor: selected.color }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-white font-display font-bold text-sm border-2 border-ink shadow-toy-ink-sm cursor-pointer"
            >
              <Volume2 className="w-4 h-4" strokeWidth={2.6} />
              Listen Again
            </motion.button>

            {allDone && (
              <button
                type="button"
                onClick={() => {
                  setTriedLetters([SOUND_TILES[0].letter]);
                  setSelected(SOUND_TILES[0]);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-ink-soft hover:text-ink cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Clean completion banner — NO sparkle icons */}
        <AnimatePresence>
          {allDone && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-2xl bg-sunny text-ink border-2 border-ink shadow-toy-ink-sm px-5 py-3 flex items-center justify-center gap-2 font-display font-bold text-sm sm:text-base text-center"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0" strokeWidth={2.6} />
              Well done! You explored all 6 phonics sounds — try blending “SAT” and “PIN”.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
