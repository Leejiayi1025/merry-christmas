import {
  KIND_LABEL,
  MEMORIES,
  getCouponForGift,
  type Gift,
  type MemoryCustom,
} from '../data/content';
import { cx, pad2 } from '../lib/utils';
import {
  ArrowRightIcon,
  CameraIcon,
  CheckIcon,
  HeartIcon,
  QuoteIcon,
  SparkleIcon,
  StarIcon,
} from './icons';
import { MemoryArt } from './MemoryArt';
import { Sheet, SheetClose } from './Modal';

interface GiftSheetProps {
  gift: Gift | null;
  justCompleted: boolean;
  memories: MemoryCustom[];
  doneTasks: string[];
  onClose: () => void;
  onToggleTask: (gift: Gift, origin: { x: number; y: number }) => void;
  onGoWallet: () => void;
  onGoMemories: () => void;
  onCelebrate: () => void;
}

export function GiftSheet({
  gift,
  justCompleted,
  memories,
  doneTasks,
  onClose,
  onToggleTask,
  onGoWallet,
  onGoMemories,
  onCelebrate,
}: GiftSheetProps) {
  if (!gift) return null;

  const coupon = getCouponForGift(gift);
  const memoryMeta = typeof gift.memoryIndex === 'number' ? MEMORIES[gift.memoryIndex] : MEMORIES[0];
  const memoryCustom = typeof gift.memoryIndex === 'number' ? memories[gift.memoryIndex] : memories[0];
  const memoryCaption = memoryCustom?.caption?.trim() || memoryMeta.caption;
  const taskDone = doneTasks.includes(gift.id);

  const primaryLabel = justCompleted
    ? '点亮树顶的星星'
    : gift.kind === 'coupon'
      ? '收下这份心意'
      : gift.kind === 'note'
        ? '把这句话收进心里'
        : gift.kind === 'memory'
          ? '把这段回忆收好'
          : '接下这个小任务';

  const finish = () => {
    onClose();
    if (justCompleted) {
      window.setTimeout(() => onCelebrate(), 160);
    }
  };

  return (
    <Sheet open={Boolean(gift)} onClose={onClose} className="gift-sheet" label={`第 ${gift.n} 扇小门的礼物`}>
      <div className="gift-sheet__head">
        <div className="gift-sheet__tag">
          <span className="gift-sheet__tag-no">第 {pad2(gift.n)} 扇小门</span>
          <span className="gift-sheet__tag-sep" aria-hidden="true" />
          <span className="gift-sheet__tag-kind">{KIND_LABEL[gift.kind]}</span>
        </div>
        <SheetClose onClick={onClose} />
      </div>

      {coupon && (
        <div className="reveal reveal--coupon">
          <p className="reveal__lead">
            {justCompleted ? '最后一扇门也打开了。这张券，和树顶的星星一起送给你。' : '门后掉出一张还带着温度的兑换券。'}
          </p>
          <div className={cx('reveal-ticket', `reveal-ticket--${coupon.tone}`)}>
            <div className="reveal-ticket__main">
              <div className="reveal-ticket__top">
                <span>LOVE COUPON</span>
                <span>NO. {coupon.no}</span>
              </div>
              <span className="reveal-ticket__short">{coupon.short}</span>
              <h2>{coupon.title}</h2>
              <p>{coupon.desc}</p>
              <div className="reveal-ticket__foot">
                <span>有效期 · 永久</span>
                <span>{coupon.code}</span>
              </div>
            </div>
            <div className="reveal-ticket__stub" aria-hidden="true">
              <StarIcon size={15} />
              <span>MERRY &amp; BRIGHT</span>
              <StarIcon size={12} />
            </div>
          </div>
        </div>
      )}

      {gift.kind === 'note' && (
        <div className="reveal reveal--note">
          <article className="reveal-note">
            <div className="reveal-note__top">
              <span>A LITTLE NOTE</span>
              <span>FOR YOU</span>
            </div>
            <QuoteIcon size={34} className="reveal-note__quote" />
            <h2>{gift.title}</h2>
            <p>{gift.body}</p>
            <div className="reveal-note__sign">
              <span className="reveal-note__line" aria-hidden="true" />
              <span>{gift.sign}</span>
            </div>
            <span className="reveal-note__corner" aria-hidden="true" />
          </article>
        </div>
      )}

      {gift.kind === 'memory' && (
        <div className="reveal reveal--memory">
          <div className="reveal-polaroid">
            <span className="reveal-polaroid__tape" aria-hidden="true" />
            <div className="reveal-polaroid__photo">
              {memoryCustom?.photo ? (
                <img src={memoryCustom.photo} alt={`${memoryMeta.title}的照片`} />
              ) : (
                <MemoryArt kind={memoryMeta.art} />
              )}
              <span className="reveal-polaroid__date">{memoryMeta.date}</span>
            </div>
            <div className="reveal-polaroid__caption">
              <span className="reveal-polaroid__en">{memoryMeta.en}</span>
              <h2>{memoryMeta.title}</h2>
              <p>{memoryCaption}</p>
            </div>
          </div>
        </div>
      )}

      {gift.kind === 'task' && (
        <div className="reveal reveal--task">
          <article className="reveal-task">
            <div className="reveal-task__badge">
              <StarIcon size={11} />
              <span>{gift.tag}</span>
            </div>
            <span className="reveal-task__label">CHRISTMAS MISSION</span>
            <h2>{gift.title}</h2>
            <p>{gift.body}</p>
            <button
              type="button"
              className={cx('task-check', taskDone && 'is-done')}
              onClick={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                onToggleTask(gift, { x: rect.left + rect.width / 2, y: rect.top + 20 });
              }}
              aria-pressed={taskDone}
            >
              <span className="task-check__box" aria-hidden="true">
                {taskDone && <CheckIcon size={17} />}
              </span>
              <span className="task-check__text">
                <strong>{taskDone ? '任务完成，盖章！' : '完成后，在这里打个勾'}</strong>
                <small>{taskDone ? '已存入我们的圣诞记忆' : '不着急，等你们一起完成'}</small>
              </span>
            </button>
          </article>
        </div>
      )}

      <div className="gift-actions">
        <button type="button" className="btn btn--primary btn--lg" onClick={finish}>
          {justCompleted ? (
            <SparkleIcon size={17} />
          ) : gift.kind === 'coupon' ? (
            <CheckIcon size={18} />
          ) : gift.kind === 'note' ? (
            <HeartIcon size={17} />
          ) : gift.kind === 'memory' ? (
            <CameraIcon size={17} />
          ) : (
            <StarIcon size={16} />
          )}
          <span>{primaryLabel}</span>
        </button>

        {!justCompleted && gift.kind === 'coupon' && (
          <button type="button" className="text-btn text-btn--center" onClick={onGoWallet}>
            去兑换券夹看看
            <ArrowRightIcon size={13} />
          </button>
        )}
        {!justCompleted && gift.kind === 'memory' && (
          <button type="button" className="text-btn text-btn--center" onClick={onGoMemories}>
            去回忆胶片看看
            <ArrowRightIcon size={13} />
          </button>
        )}
      </div>
    </Sheet>
  );
}
