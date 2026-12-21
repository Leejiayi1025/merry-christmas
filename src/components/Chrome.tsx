import { cx } from '../lib/utils';
import { CameraIcon, DoorIcon, HomeIcon, MusicIcon, MusicOffIcon, SettingsIcon, StarIcon, TicketIcon } from './icons';

export type TabKey = 'home' | 'calendar' | 'wallet' | 'memories';

interface TopBarProps {
  soundOn: boolean;
  onToggleSound: () => void;
  onOpenSettings: () => void;
}

export function TopBar({ soundOn, onToggleSound, onOpenSettings }: TopBarProps) {
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <div className="brand" aria-label="Our Christmas，专属圣诞礼物">
          <span className="brand__badge" aria-hidden="true">
            <StarIcon size={12} />
          </span>
          <span className="brand__text">
            <strong>OUR CHRISTMAS</strong>
            <small>2026 · 专属限定</small>
          </span>
        </div>
        <div className="topbar__actions">
          <button
            type="button"
            className={cx('icon-btn', soundOn && 'icon-btn--sound-on')}
            onClick={onToggleSound}
            aria-label={soundOn ? '关闭音乐与音效' : '打开音乐与音效'}
            aria-pressed={soundOn}
            title={soundOn ? '关闭声音' : '打开声音'}
          >
            {soundOn ? <MusicIcon size={18} /> : <MusicOffIcon size={18} />}
            {soundOn && <span className="sound-dot" aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={onOpenSettings}
            aria-label="定制这份礼物"
            title="定制这份礼物"
          >
            <SettingsIcon size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

interface BottomNavProps {
  active: TabKey;
  onChange: (tab: TabKey) => void;
  remaining: number;
}

const TABS: Array<{ key: TabKey; label: string; Icon: typeof HomeIcon }> = [
  { key: 'home', label: '首页', Icon: HomeIcon },
  { key: 'calendar', label: '圣诞小门', Icon: DoorIcon },
  { key: 'wallet', label: '兑换券', Icon: TicketIcon },
  { key: 'memories', label: '回忆', Icon: CameraIcon },
];

export function BottomNav({ active, onChange, remaining }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="主导航">
      {TABS.map(({ key, label, Icon }) => {
        const isActive = active === key;
        return (
          <button
            key={key}
            type="button"
            className={cx('bottom-nav__tab', isActive && 'is-active')}
            onClick={() => onChange(key)}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className="bottom-nav__icon">
              <Icon size={21} />
              {key === 'calendar' && remaining > 0 && <span className="bottom-nav__badge">{remaining}</span>}
              {key === 'calendar' && remaining === 0 && (
                <span className="bottom-nav__badge bottom-nav__badge--done" aria-hidden="true">
                  ✓
                </span>
              )}
            </span>
            <span className="bottom-nav__label">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
