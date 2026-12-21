import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { music } from '../lib/music';
import { cx, fireConfetti, prefersReducedMotion, vibrate } from '../lib/utils';
import { HeartIcon, SparkleIcon, StarIcon } from './icons';
import { useDialog } from './Modal';
import { SnowCanvas } from './SnowCanvas';

interface LetterModalProps {
  open: boolean;
  onClose: () => void;
  hisName: string;
  myName: string;
  letter: string;
  year: number;
}

type Stage = 'envelope' | 'opening' | 'letter';

export function LetterModal({ open, onClose, hisName, myName, letter, year }: LetterModalProps) {
  const [stage, setStage] = useState<Stage>('envelope');
  const panelRef = useDialog(open, onClose);
  const timersRef = useRef<number[]>([]);
  const doneBtnRef = useRef<HTMLButtonElement>(null);
  const envelopeRef = useRef<HTMLButtonElement>(null);
  const paragraphs = letter
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  useEffect(() => {
    if (!open) return;
    setStage('envelope');
    return () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current = [];
    };
  }, [open]);

  useEffect(() => {
    if (!open || stage !== 'letter') return;
    const timer = window.setTimeout(() => doneBtnRef.current?.focus({ preventScroll: true }), 120);
    return () => window.clearTimeout(timer);
  }, [open, stage]);

  useEffect(() => {
    if (!open || stage !== 'envelope') return;
    const timer = window.setTimeout(() => envelopeRef.current?.focus({ preventScroll: true }), 140);
    return () => window.clearTimeout(timer);
  }, [open, stage]);

  const openEnvelope = () => {
    if (stage !== 'envelope') return;
    const reduce = prefersReducedMotion();
    setStage('opening');
    music.doorChime();
    vibrate(14);
    const t1 = window.setTimeout(
      () => {
        setStage('letter');
        music.sparkle();
        fireConfetti(reduce ? null : { x: window.innerWidth / 2, y: window.innerHeight * 0.3 });
      },
      reduce ? 80 : 780,
    );
    timersRef.current.push(t1);
  };

  if (!open) return null;

  return createPortal(
    <div className="modal-root modal-root--letter">
      <div className="letter-modal">
        <SnowCanvas fixed density={1.15} />
        <div className="letter-modal__vignette" aria-hidden="true" />
        <button type="button" className="icon-btn letter-modal__close" onClick={onClose} aria-label="关闭信件">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="letter-modal__inner" ref={panelRef} role="dialog" aria-modal="true" aria-label="写给你的一封信" tabIndex={-1}>
          {stage !== 'letter' ? (
            <div className={cx('letter-stage', 'envelope-stage', stage === 'opening' && 'is-opening')}>
              <div className="letter-stage__intro">
                <span className="eyebrow eyebrow--gold">A LETTER FOR YOU</span>
                <h1>
                  有一封信，
                  <br />
                  <em>想慢慢读给你听。</em>
                </h1>
                <p>
                  寄给 {hisName} <span aria-hidden="true">·</span> 来自 {myName}
                </p>
              </div>

              <button
                ref={envelopeRef}
                type="button"
                className={cx('envelope', stage === 'opening' && 'is-opening')}
                onClick={openEnvelope}
                aria-label="拆开信封，阅读信件"
              >
                <span className="envelope__body" aria-hidden="true">
                  <span className="envelope__shadow" />
                  <span className="envelope__back" />
                  <span className="envelope__letter">
                    <span className="env-line env-line--short" />
                    <span className="env-line" />
                    <span className="env-line" />
                    <span className="env-line env-line--mid" />
                    <span className="env-heart">♥</span>
                  </span>
                  <span className="envelope__front" />
                  <span className="envelope__flap" />
                  <span className="envelope__seal">
                    <StarIcon size={21} />
                  </span>
                </span>
              </button>

              <p className="envelope-stage__hint">
                <SparkleIcon size={12} />
                <span>{stage === 'opening' ? '正在拆开…' : '点一下信封，拆开它'}</span>
                <SparkleIcon size={12} />
              </p>
            </div>
          ) : (
            <div className="letter-stage letter-stage--paper">
              <article className="letter-paper" tabIndex={-1}>
                <div className="letter-paper__border" aria-hidden="true" />
                <div className="letter-paper__holly" aria-hidden="true">
                  <svg viewBox="0 0 120 34" width="120" height="34">
                    <path d="M60 26 Q42 18 24 22 M60 26 Q78 18 96 22" fill="none" stroke="#b48a51" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M40 21 Q28 6 12 12 Q22 24 40 21Z" fill="#2c6653" />
                    <path d="M80 21 Q92 6 108 12 Q98 24 80 21Z" fill="#35735e" />
                    <path d="M52 18 Q48 4 36 2 Q38 14 52 18Z" fill="#3c7c65" />
                    <path d="M68 18 Q72 4 84 2 Q82 14 68 18Z" fill="#2c6653" />
                    <circle cx="57" cy="24" r="4" fill="#c44737" />
                    <circle cx="64" cy="23" r="3.6" fill="#d85747" />
                    <circle cx="60.5" cy="29" r="3.4" fill="#a9362c" />
                  </svg>
                </div>
                <div className="letter-paper__top">
                  <span>CHRISTMAS LETTER</span>
                  <span>DEC 25, {year}</span>
                </div>
                <h2 className="letter-paper__salutation">致{hisName}：</h2>
                <div className="letter-paper__body">
                  {paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
                <div className="letter-paper__sign">
                  <span>—— {myName}</span>
                  <small>{year}.12.25 · 圣诞夜</small>
                </div>
                <div className="letter-paper__seal" aria-hidden="true">
                  <StarIcon size={16} />
                </div>
                <div className="letter-paper__foot">MERRY CHRISTMAS · WITH ALL MY LOVE</div>
              </article>

              <div className="letter-actions">
                <button ref={doneBtnRef} type="button" className="btn btn--gold btn--lg" onClick={onClose}>
                  <HeartIcon size={17} />
                  <span>收下这封信</span>
                </button>
                <button type="button" className="text-btn text-btn--light" onClick={() => setStage('envelope')}>
                  把信折好，放回信封
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
