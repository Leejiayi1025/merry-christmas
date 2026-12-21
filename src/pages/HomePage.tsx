import { useEffect, useState } from 'react';
import { DAILY_NOTES } from '../data/content';
import { cx, dayOfYear, getCountdown, giftYear, pad2 } from '../lib/utils';
import { SnowGlobe } from '../components/SnowGlobe';
import { Tree } from '../components/Tree';
import {
  ArrowRightIcon,
  EnvelopeIcon,
  LockIcon,
  QuoteIcon,
  ReplayIcon,
  SparkleIcon,
  StarIcon,
} from '../components/icons';

interface HomePageProps {
  hisName: string;
  openedCount: number;
  allOpened: boolean;
  onGoCalendar: () => void;
  onOpenLetter: () => void;
}

const INITIAL_NOTE = dayOfYear(new Date()) % DAILY_NOTES.length;

export function HomePage({ hisName, openedCount, allOpened, onGoCalendar, onOpenLetter }: HomePageProps) {
  const [now, setNow] = useState(() => new Date());
  const [noteIndex, setNoteIndex] = useState(INITIAL_NOTE);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const cd = getCountdown(now);
  const units = [
    { label: '天', value: cd.days },
    { label: '时', value: cd.hours },
    { label: '分', value: cd.minutes },
    { label: '秒', value: cd.seconds },
  ];
  const year = giftYear(now);
  const dateLabel = `${pad2(now.getMonth() + 1)}.${pad2(now.getDate())}`;
  const remaining = 12 - openedCount;

  return (
    <main className="page home" key="home">
      <section className="home-hero">
        <div className="home-hero__eyebrow">
          <span className="hairline" aria-hidden="true" />
          <span>TO MY DEAREST</span>
          <span className="hairline" aria-hidden="true" />
        </div>
        <h1 className="home-hero__title">
          圣诞快乐，
          <br />
          <span className="home-hero__name">{hisName}</span>
          <i className="home-hero__dot">。</i>
        </h1>
        <p className="home-hero__sub">
          十二份小心意，一棵只为你点亮的树，
          <br />
          还有一封想慢慢读给你听的信。
        </p>

        <SnowGlobe />

        <div className={cx('countdown', cd.isToday && 'is-today')} aria-label={cd.isToday ? '今天就是圣诞节' : cd.label}>
          {cd.isToday ? (
            <div className="countdown__today">
              <SparkleIcon size={16} />
              <span>今天就是圣诞节</span>
              <SparkleIcon size={16} />
            </div>
          ) : (
            <>
              <span className="countdown__label">{cd.label}</span>
              <div className="countdown__row">
                {units.map((unit, index) => (
                  <div className="countdown__piece" key={unit.label}>
                    <div className="countdown__unit">
                      <strong>{pad2(unit.value)}</strong>
                      <span>{unit.label}</span>
                    </div>
                    {index < units.length - 1 && (
                      <i className="countdown__colon" aria-hidden="true">
                        :
                      </i>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="daily-note" aria-label="今日份喜欢">
        <div className="daily-note__meta">
          <span>TODAY&apos;S NOTE</span>
          <span className="daily-note__date">{dateLabel}</span>
        </div>
        <QuoteIcon className="daily-note__quote" size={30} />
        <p className="daily-note__text" key={noteIndex}>
          {DAILY_NOTES[noteIndex]}
        </p>
        <div className="daily-note__foot">
          <span className="daily-note__sign">今天也要很喜欢你</span>
          <button
            type="button"
            className="text-btn"
            onClick={() => setNoteIndex((index) => (index + 1) % DAILY_NOTES.length)}
          >
            <ReplayIcon size={13} />
            再听一句
          </button>
        </div>
        <div className="daily-note__stamp" aria-hidden="true">
          <StarIcon size={13} />
          <strong>25</strong>
          <span>DEC</span>
        </div>
        <span className="daily-note__corner daily-note__corner--tl" aria-hidden="true" />
        <span className="daily-note__corner daily-note__corner--br" aria-hidden="true" />
      </section>

      <section className="tree-card" aria-label="我们的圣诞树">
        <div className="tree-card__art">
          <Tree lit={openedCount} />
        </div>
        <div className="tree-card__body">
          <span className="section-eyebrow">OUR CHRISTMAS TREE</span>
          <h2 className="section-title">我们的圣诞树</h2>
          <p className="tree-card__desc">
            {allOpened
              ? '十二颗星都亮了，树顶的星星也醒了。'
              : openedCount === 0
                ? '每拆开一扇小门，就为它点亮一颗星。'
                : `已经点亮 ${openedCount} 颗星，再拆 ${remaining} 扇小门就满啦。`}
          </p>
          <div className="tree-card__progress">
            <div
              className="progress"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={12}
              aria-valuenow={openedCount}
              aria-label="圣诞树点亮进度"
            >
              <span style={{ width: `${(openedCount / 12) * 100}%` }} />
            </div>
            <div className="progress__meta">
              <span>{openedCount} / 12 颗星</span>
              <span>{Math.round((openedCount / 12) * 100)}%</span>
            </div>
          </div>
          <button type="button" className="btn btn--gold btn--sm" onClick={onGoCalendar}>
            <span>{allOpened ? '回顾十二份心意' : '去拆下一份心意'}</span>
            <ArrowRightIcon size={15} />
          </button>
        </div>
      </section>

      <section className={cx('letter-card', allOpened && 'is-unlocked')} aria-label="最后一封信">
        <div className="letter-card__art" aria-hidden="true">
          <svg viewBox="0 0 132 112" className="mini-envelope">
            <g transform="rotate(-7 66 58)">
              <rect x="22" y="34" width="88" height="58" rx="6" fill="#f8f0df" />
              <rect x="22" y="34" width="88" height="58" rx="6" fill="none" stroke="#c9b18a" strokeWidth="1.2" />
              <path d="M22 39 L66 66 L110 39" fill="none" stroke="#d2b992" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M22 88 L49 62 M110 88 L83 62" fill="none" stroke="#d2b992" strokeWidth="1.4" opacity="0.8" />
              <circle cx="66" cy="64" r="15" fill="#c44737" stroke="#f0d08c" strokeWidth="2" />
              <path
                d="M66 55.5 68.4 61.2 74.6 61.6 69.7 65.6 71.4 71.6 66 68.1 60.6 71.6 62.3 65.6 57.4 61.6 63.6 61.2Z"
                fill="#f3d99b"
              />
            </g>
            <path d="M22 26c.3 2.4 1.2 3.3 3.6 3.6-2.4.3-3.3 1.2-3.6 3.6-.3-2.4-1.2-3.3-3.6-3.6 2.4-.3 3.3-1.2 3.6-3.6Z" fill="#f0d08c" opacity="0.85" />
            <path d="M112 78c.25 2 1 2.75 3 3-2 .25-2.75 1-3 3-.25-2-1-2.75-3-3 2-.25 2.75-1 3-3Z" fill="#f0d08c" opacity="0.7" />
          </svg>
        </div>
        <div className="letter-card__body">
          <span className="section-eyebrow section-eyebrow--gold">THE LAST LETTER</span>
          <h2 className="section-title">写给你的最后一封信</h2>
          <p className="letter-card__desc">
            {allOpened
              ? '十二颗星已经全部点亮。这封信，可以拆开了。'
              : `还有 ${remaining} 颗星没亮。集齐它们，树顶的星星会替你打开这封信。`}
          </p>
          <button
            type="button"
            className={cx('btn btn--sm', allOpened ? 'btn--gold' : 'btn--outline-light')}
            onClick={allOpened ? onOpenLetter : onGoCalendar}
          >
            {allOpened ? (
              <>
                <EnvelopeIcon size={16} />
                <span>拆开这封信</span>
              </>
            ) : (
              <>
                <LockIcon size={15} />
                <span>还差 {remaining} 颗星</span>
              </>
            )}
          </button>
        </div>
        <span className="letter-card__pattern" aria-hidden="true" />
      </section>

      <footer className="home-footer">
        <span className="hairline" aria-hidden="true" />
        <span>MADE WITH LOVE · DEC 25, {year}</span>
        <span className="hairline" aria-hidden="true" />
      </footer>
    </main>
  );
}
