import type { Gift } from '../data/content';
import { GIFTS, KIND_LABEL } from '../data/content';
import { cx, pad2 } from '../lib/utils';
import {
  BellIcon,
  CameraIcon,
  GiftIcon,
  HeartIcon,
  NoteIcon,
  SparkleIcon,
  StarIcon,
  TicketIcon,
} from '../components/icons';

interface CalendarPageProps {
  openedDoors: number[];
  onOpenGift: (gift: Gift, origin: { x: number; y: number }) => void;
  onCelebrate: () => void;
  onOpenLetter: () => void;
}

function MotifIcon({ motif, size = 23 }: { motif: Gift['motif']; size?: number }) {
  switch (motif) {
    case 'ticket':
      return <TicketIcon size={size} />;
    case 'heart':
      return <HeartIcon size={size} />;
    case 'note':
      return <NoteIcon size={size} />;
    case 'star':
      return <StarIcon size={size} />;
    case 'camera':
      return <CameraIcon size={size} />;
    case 'gift':
      return <GiftIcon size={size} />;
    case 'sparkle':
      return <SparkleIcon size={size} />;
    case 'bell':
      return <BellIcon size={size} />;
  }
}

export function CalendarPage({ openedDoors, onOpenGift, onCelebrate, onOpenLetter }: CalendarPageProps) {
  const openedCount = openedDoors.length;
  const allOpened = openedCount === 12;

  return (
    <main className="page calendar-page" key="calendar">
      <header className="page-head">
        <span className="eyebrow">THE ADVENT CALENDAR</span>
        <h1>
          十二扇小门，
          <br />
          <em>十二份心意。</em>
        </h1>
        <p>不用按顺序，挑一扇最顺眼的先打开。每一扇门后，都藏着一份可以兑现的心意。</p>
      </header>

      <div className="calendar-progress" aria-label={`已点亮 ${openedCount} / 12 颗星`}>
        <div className="calendar-progress__stars" aria-hidden="true">
          {GIFTS.map((gift, index) => (
            <StarIcon key={gift.id} size={13} className={cx('mini-star', index < openedCount && 'is-lit')} />
          ))}
        </div>
        <div className="calendar-progress__text">
          <strong>{pad2(openedCount)}</strong>
          <span>/ 12 已点亮</span>
        </div>
      </div>

      {allOpened && (
        <section className="complete-banner">
          <div className="complete-banner__icon" aria-hidden="true">
            <StarIcon size={21} />
          </div>
          <div className="complete-banner__text">
            <h2>十二颗星，全部点亮</h2>
            <p>树顶的星星已经醒了，最后一封信正在等你。</p>
          </div>
          <div className="complete-banner__actions">
            <button type="button" className="btn btn--gold btn--sm" onClick={onOpenLetter}>
              拆开那封信
            </button>
            <button type="button" className="text-btn text-btn--gold" onClick={onCelebrate}>
              再看一次点灯
            </button>
          </div>
        </section>
      )}

      <section className="door-grid" aria-label="十二扇圣诞小门">
        {GIFTS.map((gift) => {
          const opened = openedDoors.includes(gift.n);
          return (
            <button
              key={gift.id}
              type="button"
              className={cx('door', `door--${gift.tone}`, opened && 'is-open', gift.n === 12 && 'door--grand')}
              onClick={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                onOpenGift(gift, { x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.38 });
              }}
              aria-label={`第 ${gift.n} 扇小门，${opened ? '已拆开' : '未拆开'}，里面是${KIND_LABEL[gift.kind]}`}
            >
              <span className="door__frame">
                <span className="door__top">
                  <span className="door__no">{pad2(gift.n)}</span>
                  <span className="door__dec">DEC</span>
                </span>
                <span className="door__motif">
                  <MotifIcon motif={gift.motif} />
                </span>
                <span className="door__hint">{opened ? '已拆开' : '点开看看'}</span>
              </span>
              <span className="door__knob" aria-hidden="true" />
              {opened && (
                <span className="door__seal" aria-hidden="true">
                  <StarIcon size={12} />
                  <span>已拆</span>
                </span>
              )}
              {gift.n === 12 && !opened && (
                <span className="door__ribbon" aria-hidden="true">
                  FINAL
                </span>
              )}
            </button>
          );
        })}
      </section>

      <p className="calendar-footnote">
        <SparkleIcon size={13} />
        集齐 12 颗星，唤醒树顶的星星，解锁最后一封信
      </p>
    </main>
  );
}
