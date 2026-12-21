import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { music } from '../lib/music';
import { fireConfetti, prefersReducedMotion, vibrate } from '../lib/utils';
import { EnvelopeIcon } from './icons';
import { useDialog } from './Modal';
import { SnowCanvas } from './SnowCanvas';
import { Tree } from './Tree';

interface CelebrationProps {
  open: boolean;
  onClose: () => void;
  onOpenLetter: () => void;
}

export function Celebration({ open, onClose, onOpenLetter }: CelebrationProps) {
  const panelRef = useDialog(open, onClose);

  useEffect(() => {
    if (!open) return;
    const reduce = prefersReducedMotion();
    const t1 = window.setTimeout(() => {
      fireConfetti(null);
      music.sparkle();
      vibrate([18, 50, 18, 50, 60]);
    }, reduce ? 30 : 320);
    const t2 = window.setTimeout(() => {
      if (!reduce) fireConfetti(null);
    }, reduce ? 60 : 900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="modal-root modal-root--celebration">
      <div className="celebration" ref={panelRef} role="dialog" aria-modal="true" aria-label="十二颗星全部点亮" tabIndex={-1}>
        <SnowCanvas fixed={false} density={1.3} className="celebration__snow" />
        <div className="celebration__glow" aria-hidden="true" />
        <button type="button" className="icon-btn celebration__close" onClick={onClose} aria-label="关闭">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="celebration__content">
          <span className="eyebrow eyebrow--gold">ALL TWELVE STARS ARE LIT</span>
          <div className="celebration__tree-wrap">
            <span className="celebration__ring celebration__ring--1" aria-hidden="true" />
            <span className="celebration__ring celebration__ring--2" aria-hidden="true" />
            <Tree lit={12} celebrate className="celebration__tree" />
          </div>
          <h1 className="celebration__title">
            十二颗星，
            <br />
            <em>全部点亮。</em>
          </h1>
          <p className="celebration__sub">树顶的星星醒了。最后一封信，也可以拆开了。</p>
          <div className="celebration__actions">
            <button type="button" className="btn btn--gold btn--lg" onClick={onOpenLetter} data-autofocus>
              <EnvelopeIcon size={18} />
              <span>拆开写给你的信</span>
            </button>
            <button type="button" className="celebration__later" onClick={onClose}>
              先回圣诞树看看
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
