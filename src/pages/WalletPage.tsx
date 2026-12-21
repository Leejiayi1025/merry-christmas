import { COUPONS, type Coupon } from '../data/content';
import { cx, formatDotDate } from '../lib/utils';
import { ArrowRightIcon, CheckIcon, ReplayIcon, SparkleIcon, StarIcon, TicketIcon } from '../components/icons';

interface WalletPageProps {
  collectedIds: string[];
  usedCoupons: Record<string, string>;
  onToggleCoupon: (coupon: Coupon, origin: { x: number; y: number }) => void;
  onGoCalendar: () => void;
}

export function WalletPage({ collectedIds, usedCoupons, onToggleCoupon, onGoCalendar }: WalletPageProps) {
  const collected = COUPONS.filter((coupon) => collectedIds.includes(coupon.id));
  const usedList = collected.filter((coupon) => Boolean(usedCoupons[coupon.id]));
  const availableCount = collected.length - usedList.length;
  const lockedCount = COUPONS.length - collected.length;

  return (
    <main className="page wallet-page" key="wallet">
      <header className="page-head">
        <span className="eyebrow">LOVE COUPONS</span>
        <h1>
          兑换券<em>夹</em>
        </h1>
        <p>十二扇门里藏着六张券。不限日期，永久有效，随时可以来找我兑现。</p>
      </header>

      <div className="wallet-stats" aria-label="兑换券统计">
        <div className="wallet-stats__item">
          <strong>
            {collected.length}
            <small>/ 6</small>
          </strong>
          <span>已收好</span>
        </div>
        <i aria-hidden="true" />
        <div className="wallet-stats__item">
          <strong>{availableCount}</strong>
          <span>待兑现</span>
        </div>
        <i aria-hidden="true" />
        <div className="wallet-stats__item">
          <strong>{usedList.length}</strong>
          <span>已兑现</span>
        </div>
      </div>

      {collected.length === 0 ? (
        <section className="wallet-empty">
          <div className="wallet-empty__art" aria-hidden="true">
            <div className="empty-ticket empty-ticket--back">
              <SparkleIcon size={18} />
            </div>
            <div className="empty-ticket empty-ticket--front">
              <TicketIcon size={30} />
              <span>LOVE COUPON</span>
              <StarIcon size={13} />
            </div>
          </div>
          <h2>兑换券夹还是空的</h2>
          <p>六张小心意，正藏在圣诞小门后面。去把它们一张张找出来吧。</p>
          <button type="button" className="btn btn--gold" onClick={onGoCalendar}>
            <span>去拆圣诞小门</span>
            <ArrowRightIcon size={16} />
          </button>
        </section>
      ) : (
        <section className="coupon-list" aria-label="已收集的兑换券">
          {collected.map((coupon) => {
            const usedDate = usedCoupons[coupon.id];
            const used = Boolean(usedDate);
            return (
              <article key={coupon.id} className={cx('coupon-card', `coupon-card--${coupon.tone}`, used && 'is-used')}>
                <div className="coupon-card__stub">
                  <span className="coupon-card__no">NO.{coupon.no}</span>
                  <TicketIcon size={23} />
                  <span className="coupon-card__short">{coupon.short}</span>
                </div>
                <div className="coupon-card__body">
                  <div className="coupon-card__top">
                    <span className="coupon-card__brand">LOVE COUPON</span>
                    <span className="coupon-card__valid">永久有效</span>
                  </div>
                  <h2>{coupon.title}</h2>
                  <p>{coupon.desc}</p>
                  <div className="coupon-card__foot">
                    <span className="coupon-card__code">{coupon.code}</span>
                    <button
                      type="button"
                      className="coupon-use"
                      onClick={(event) => {
                        const rect = event.currentTarget.getBoundingClientRect();
                        onToggleCoupon(coupon, { x: rect.left + rect.width / 2, y: rect.top });
                      }}
                    >
                      {used ? (
                        <>
                          <ReplayIcon size={12} />
                          撤回
                        </>
                      ) : (
                        <>
                          <CheckIcon size={13} />
                          兑现
                        </>
                      )}
                    </button>
                  </div>
                </div>
                {used && (
                  <div className="coupon-card__stamp" aria-label={`已于 ${formatDotDate(usedDate)} 兑现`}>
                    <span>已兑现</span>
                    <small>{formatDotDate(usedDate)}</small>
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}

      {collected.length > 0 && lockedCount > 0 && (
        <button type="button" className="wallet-more" onClick={onGoCalendar}>
          <span className="wallet-more__mark" aria-hidden="true">
            ?
          </span>
          <span className="wallet-more__text">
            <strong>还有 {lockedCount} 张券没找到</strong>
            <small>它们藏在还没拆开的圣诞小门里</small>
          </span>
          <ArrowRightIcon size={18} />
        </button>
      )}

      <p className="wallet-note">
        <SparkleIcon size={12} />
        券不过期，爱也不过期
        <SparkleIcon size={12} />
      </p>
    </main>
  );
}
