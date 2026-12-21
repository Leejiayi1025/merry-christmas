import { useCallback, useEffect, useRef, useState } from 'react';
import { Celebration } from './components/Celebration';
import { BottomNav, TopBar, type TabKey } from './components/Chrome';
import { ConfettiLayer } from './components/ConfettiLayer';
import { GiftSheet } from './components/GiftSheet';
import { LetterModal } from './components/LetterModal';
import { Onboarding } from './components/Onboarding';
import { SettingsSheet } from './components/SettingsSheet';
import { SnowCanvas } from './components/SnowCanvas';
import { GIFTS, type Customization, type Gift } from './data/content';
import { music } from './lib/music';
import { loadState, saveState, type AppState } from './lib/storage';
import { fireConfetti, giftYear, vibrate } from './lib/utils';
import { CalendarPage } from './pages/CalendarPage';
import { HomePage } from './pages/HomePage';
import { MemoriesPage } from './pages/MemoriesPage';
import { WalletPage } from './pages/WalletPage';

interface ToastState {
  id: number;
  message: string;
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const stateRef = useRef(state);
  const [tab, setTab] = useState<TabKey>('home');
  const [activeGift, setActiveGift] = useState<Gift | null>(null);
  const [justCompleted, setJustCompleted] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [celebrateOpen, setCelebrateOpen] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const toastIdRef = useRef(0);

  const notify = useCallback((message: string) => {
    toastIdRef.current += 1;
    setToast({ id: toastIdRef.current, message });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  useEffect(() => {
    document.title = `圣诞快乐，${state.customization.hisName} · 专属圣诞礼物`;
  }, [state.customization.hisName]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  /** Update state immediately and persist best-effort for small preference changes. */
  const commit = useCallback((updater: (prev: AppState) => AppState): boolean => {
    const next = updater(stateRef.current);
    stateRef.current = next;
    setState(next);
    return saveState(next);
  }, []);

  // Browsers require a user gesture before audio can play. Start the music box on
  // the first tap/keypress for returning visitors who already opened the gift.
  useEffect(() => {
    const start = () => {
      window.removeEventListener('pointerdown', start);
      window.removeEventListener('keydown', start);
      if (stateRef.current.soundOn) music.enableFromGesture();
    };
    window.addEventListener('pointerdown', start);
    window.addEventListener('keydown', start);
    return () => {
      window.removeEventListener('pointerdown', start);
      window.removeEventListener('keydown', start);
    };
  }, []);

  const openedCount = state.openedDoors.length;
  const allOpened = openedCount === 12;
  const remaining = 12 - openedCount;
  const collectedCouponIds = GIFTS.filter((gift) => gift.couponId && state.openedDoors.includes(gift.n)).map(
    (gift) => gift.couponId as string,
  );

  const switchTab = (next: TabKey) => {
    setTab(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleEnter = () => {
    commit((prev) => ({ ...prev, entered: true }));
    window.setTimeout(() => notify('圣诞快乐，慢慢拆，不着急 ♡'), 650);
  };

  const handleOpenGift = (gift: Gift, origin: { x: number; y: number }) => {
    const wasOpened = stateRef.current.openedDoors.includes(gift.n);
    let completedNow = false;
    if (!wasOpened) {
      const nextOpened = [...stateRef.current.openedDoors, gift.n];
      completedNow = nextOpened.length === 12;
      commit((prev) => ({ ...prev, openedDoors: nextOpened }));
      music.doorChime();
      vibrate(14);
      fireConfetti(origin);
    } else {
      music.pop();
    }
    setJustCompleted(completedNow);
    setActiveGift(gift);
  };

  const closeGift = () => {
    setActiveGift(null);
    setJustCompleted(false);
  };

  const handleToggleCoupon = (coupon: { id: string; title: string }, origin: { x: number; y: number }) => {
    const wasUsed = Boolean(stateRef.current.usedCoupons[coupon.id]);
    if (wasUsed) {
      commit((prev) => {
        const nextUsed = { ...prev.usedCoupons };
        delete nextUsed[coupon.id];
        return { ...prev, usedCoupons: nextUsed };
      });
      music.pop();
      notify('已撤回，这张券继续有效');
    } else {
      commit((prev) => ({
        ...prev,
        usedCoupons: { ...prev.usedCoupons, [coupon.id]: new Date().toISOString() },
      }));
      music.sparkle();
      vibrate(18);
      fireConfetti(origin);
      notify('已兑现 · 记得拿给她看，兑换这份心意');
    }
  };

  const handleToggleTask = (gift: Gift, origin: { x: number; y: number }) => {
    const wasDone = stateRef.current.doneTasks.includes(gift.id);
    if (wasDone) {
      commit((prev) => ({ ...prev, doneTasks: prev.doneTasks.filter((id) => id !== gift.id) }));
      music.pop();
      notify('已取消完成标记');
    } else {
      commit((prev) => ({ ...prev, doneTasks: [...prev.doneTasks, gift.id] }));
      music.sparkle();
      vibrate(18);
      fireConfetti(origin);
      notify('小任务完成，盖章！');
    }
  };

  const handleToggleSound = () => {
    const next = !stateRef.current.soundOn;
    commit((prev) => ({ ...prev, soundOn: next }));
    music.setEnabled(next);
    notify(next ? '音乐已打开 ♪' : '已静音');
  };

  const applyCustomization = (next: Customization): boolean => {
    const candidate: AppState = { ...stateRef.current, customization: next };
    if (!saveState(candidate)) return false;
    stateRef.current = candidate;
    setState(candidate);
    notify('专属定制已保存，只属于你们的版本生效了');
    return true;
  };

  const handleReplayIntro = () => {
    setSettingsOpen(false);
    commit((prev) => ({ ...prev, entered: false }));
  };

  const handleUnlockAll = () => {
    commit((prev) => ({ ...prev, openedDoors: GIFTS.map((gift) => gift.n) }));
    setCelebrateOpen(true);
    fireConfetti(null);
    music.sparkle();
  };

  const handleOpenLetter = () => {
    if (!allOpened) {
      switchTab('calendar');
      notify(`还差 ${remaining} 颗星，先去拆开更多小门吧`);
      return;
    }
    setLetterOpen(true);
  };

  const handleGoWallet = () => {
    closeGift();
    switchTab('wallet');
  };

  const handleGoMemories = () => {
    closeGift();
    switchTab('memories');
  };

  const handleCelebrationLetter = () => {
    setCelebrateOpen(false);
    window.setTimeout(() => setLetterOpen(true), 220);
  };

  return (
    <div className="app">
      <div className="app__bg" aria-hidden="true" />
      <SnowCanvas fixed density={1} />

      <div className="stage-ornaments" aria-hidden="true">
        <div className="stage-ornaments__left">
          <span>TWELVE LITTLE DOORS</span>
          <i>✦</i>
          <span>ONE CHRISTMAS TREE</span>
          <i>✦</i>
          <span>A LETTER FOR YOU</span>
        </div>
        <div className="stage-ornaments__stamp">
          <svg viewBox="0 0 200 200" width="196" height="196">
            <defs>
              <path id="stampPath" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
            </defs>
            <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
            <circle cx="100" cy="100" r="54" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" strokeDasharray="2 5" />
            <text fill="currentColor" fontSize="11.5" letterSpacing="3.2" fontFamily="'Manrope', sans-serif" fontWeight="600">
              <textPath href="#stampPath" startOffset="2%">
                MERRY CHRISTMAS · WITH LOVE · DECEMBER 25 ·
              </textPath>
            </text>
            <path
              d="M100 76 105.6 89.5 120.3 90.6 109 100.3 112.5 114.7 100 107.1 87.5 114.7 91 100.3 79.7 90.6 94.4 89.5Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>

      <TopBar soundOn={state.soundOn} onToggleSound={handleToggleSound} onOpenSettings={() => setSettingsOpen(true)} />

      <div className="shell">
        {tab === 'home' && (
          <HomePage
            hisName={state.customization.hisName}
            openedCount={openedCount}
            allOpened={allOpened}
            onGoCalendar={() => switchTab('calendar')}
            onOpenLetter={handleOpenLetter}
          />
        )}
        {tab === 'calendar' && (
          <CalendarPage
            openedDoors={state.openedDoors}
            onOpenGift={handleOpenGift}
            onCelebrate={() => setCelebrateOpen(true)}
            onOpenLetter={handleOpenLetter}
          />
        )}
        {tab === 'wallet' && (
          <WalletPage
            collectedIds={collectedCouponIds}
            usedCoupons={state.usedCoupons}
            onToggleCoupon={handleToggleCoupon}
            onGoCalendar={() => switchTab('calendar')}
          />
        )}
        {tab === 'memories' && (
          <MemoriesPage
            memories={state.customization.memories}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        )}
      </div>

      <BottomNav active={tab} onChange={switchTab} remaining={remaining} />

      <GiftSheet
        gift={activeGift}
        justCompleted={justCompleted}
        memories={state.customization.memories}
        doneTasks={state.doneTasks}
        onClose={closeGift}
        onToggleTask={handleToggleTask}
        onGoWallet={handleGoWallet}
        onGoMemories={handleGoMemories}
        onCelebrate={() => setCelebrateOpen(true)}
      />

      <Celebration open={celebrateOpen} onClose={() => setCelebrateOpen(false)} onOpenLetter={handleCelebrationLetter} />

      <LetterModal
        open={letterOpen}
        onClose={() => setLetterOpen(false)}
        hisName={state.customization.hisName}
        myName={state.customization.myName}
        letter={state.customization.letter}
        year={giftYear()}
      />

      <SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        customization={state.customization}
        openedCount={openedCount}
        onSave={applyCustomization}
        onReplayIntro={handleReplayIntro}
        onUnlockAll={handleUnlockAll}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite" key={toast.id}>
          {toast.message}
        </div>
      )}

      <ConfettiLayer />

      {!state.entered && <Onboarding onEnter={handleEnter} />}
    </div>
  );
}
