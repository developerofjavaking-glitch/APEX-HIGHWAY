import React, { useEffect, useState } from 'react';
import { Check, Gift, Lock, Sparkles, X } from 'lucide-react';
import {
  DAILY_REWARDS,
  IMG_FILES,
  getLocalDateKey,
  getPreviousDateKey,
} from '../../data/gameConfig';
import type { DailyRewardState } from '../../types/game';

interface DailyRewardModalProps {
  open: boolean;
  daily: DailyRewardState;
  onClaim: () => number;
  onClose: () => void;
}

export const DailyRewardModal: React.FC<DailyRewardModalProps> = ({
  open,
  daily,
  onClaim,
  onClose,
}) => {
  const [justClaimed, setJustClaimed] = useState<number | null>(null);

  useEffect(() => {
    if (!open) setJustClaimed(null);
  }, [open]);

  if (!open) return null;

  const today = getLocalDateKey();
  const yesterday = getPreviousDateKey(today);
  const claimedToday = daily.lastClaim === today;
  const streakValid = claimedToday || daily.lastClaim === yesterday;
  const currentStreak = streakValid ? daily.streak : 0;
  const completedCount = claimedToday ? currentStreak : currentStreak % 7;
  const activeDay = claimedToday ? currentStreak : completedCount + 1;
  const nextReward = DAILY_REWARDS[(activeDay - 1) % 7] ?? DAILY_REWARDS[0];

  const handleClaim = () => {
    const awarded = onClaim();
    if (awarded > 0) setJustClaimed(awarded);
  };

  const regularDays = DAILY_REWARDS.slice(0, 6);
  const day7Amount = DAILY_REWARDS[6];
  const day7Claimed = 7 <= completedCount;
  const day7Current = !claimedToday && activeDay === 7;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md"
      onClick={e => {
        if (e.target === e.currentTarget) {
          setJustClaimed(null);
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="daily-reward-title"
        className="w-full max-w-[440px] max-h-[92dvh] overflow-y-auto rounded-2xl p-4 sm:p-5 bg-[#101728] border border-white/15 shadow-2xl scroll-panel"
      >
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2.5">
            <Gift className="w-5 h-5 text-amber-400 shrink-0" />
            <h3
              id="daily-reward-title"
              className="font-display text-3xl font-black italic tracking-wide text-white leading-none"
            >
              DAILY REWARD
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setJustClaimed(null);
              onClose();
            }}
            aria-label="Close daily rewards"
            className="w-11 h-11 rounded-xl bg-white/10 hover:bg-rose-500/80 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-amber-400 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-300 mb-3.5 leading-relaxed">
          Come back every day to keep your streak alive. Missing a day resets the calendar to Day 1.
        </p>

        <div className="grid grid-cols-3 gap-2 mb-3.5">
          {regularDays.map((amount, idx) => {
            const dayNum = idx + 1;
            const isClaimed = dayNum <= completedCount;
            const isCurrent = !claimedToday && dayNum === activeDay;

            return (
              <div
                key={dayNum}
                className={`min-h-[88px] sm:min-h-[96px] flex flex-col items-center justify-between px-1.5 py-2.5 sm:px-2.5 sm:py-3 rounded-xl border text-center transition-all ${
                  isCurrent
                    ? 'bg-amber-400/18 border-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.28)]'
                    : isClaimed
                      ? 'bg-emerald-500/12 border-emerald-400/45'
                      : 'bg-white/5 border-white/10'
                }`}
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 leading-none">
                  Day {dayNum}
                </span>

                <div className="inline-flex items-center justify-center gap-1 font-display text-xl sm:text-2xl font-black text-amber-300 tabular-nums leading-none whitespace-nowrap">
                  <img
                    src={IMG_FILES.coin}
                    alt=""
                    draggable={false}
                    className="w-4 h-4 sm:w-5 sm:h-5 object-contain shrink-0"
                  />
                  <span>+{amount}</span>
                </div>

                <div className="h-4 flex items-center justify-center">
                  {isClaimed ? (
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold text-emerald-300 uppercase leading-none">
                      <Check className="w-3 h-3 stroke-[3]" />
                      Claimed
                    </span>
                  ) : isCurrent ? (
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold text-amber-200 uppercase leading-none">
                      <Sparkles className="w-3 h-3" />
                      Ready
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-slate-500 uppercase leading-none">
                      <Lock className="w-2.5 h-2.5" />
                      Locked
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {/* Day 7 Mega Bonus Banner */}
          <div
            className={`col-span-3 flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-all ${
              day7Current
                ? 'bg-amber-400/18 border-amber-400 shadow-[0_0_18px_rgba(251,191,36,0.3)]'
                : day7Claimed
                  ? 'bg-emerald-500/12 border-emerald-400/45'
                  : 'bg-white/5 border-white/10'
            }`}
          >
            <div className="flex flex-col items-start">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 leading-none">
                Day 7 · Mega Bonus
              </span>
              <span className="mt-1 text-xs font-bold text-slate-200 leading-none">
                {day7Claimed
                  ? 'Streak Complete!'
                  : day7Current
                    ? 'Ready to Claim Today!'
                    : '7-Day Streak Jackpot'}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 font-display text-2xl sm:text-3xl font-black text-amber-300 tabular-nums leading-none shrink-0">
              <img
                src={IMG_FILES.coin}
                alt=""
                draggable={false}
                className="w-5 h-5 sm:w-6 sm:h-6 object-contain shrink-0"
              />
              <span>+{day7Amount}</span>
            </div>
          </div>
        </div>

        {justClaimed && (
          <div className="mb-3 px-3 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-xs font-bold text-emerald-200 text-center tabular-nums">
            Claimed +{justClaimed} Star Coins!
          </div>
        )}

        <button
          type="button"
          disabled={claimedToday}
          onClick={handleClaim}
          className={`w-full min-h-12 rounded-xl font-display text-2xl font-black italic tracking-wide transition-all focus-visible:outline-2 focus-visible:outline-white ${
            claimedToday
              ? 'bg-white/10 border border-white/10 text-slate-400 cursor-not-allowed'
              : 'bg-gradient-to-b from-yellow-200 via-amber-400 to-amber-500 border-2 border-yellow-100 text-amber-950 shadow-lg hover:brightness-105 active:translate-y-0.5'
          }`}
        >
          {claimedToday ? 'COME BACK TOMORROW' : `CLAIM +${nextReward} COINS`}
        </button>
      </div>
    </div>
  );
};
