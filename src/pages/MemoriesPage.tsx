import { MEMORIES, type MemoryCustom } from '../data/content';
import { cx } from '../lib/utils';
import { ImageIcon, SparkleIcon } from '../components/icons';
import { MemoryArt } from '../components/MemoryArt';

interface MemoriesPageProps {
  memories: MemoryCustom[];
  onOpenSettings: () => void;
}

export function MemoriesPage({ memories, onOpenSettings }: MemoriesPageProps) {
  return (
    <main className="page memories-page" key="memories">
      <header className="page-head">
        <span className="eyebrow">OUR LITTLE MUSEUM</span>
        <h1>
          我们的
          <br />
          <em>圣诞胶片。</em>
        </h1>
        <p>把记得住的瞬间，夹进这本不会褪色的相册里。每一张，都是我们认真生活过的证据。</p>
      </header>

      <div className="memory-wall">
        {MEMORIES.map((memory, index) => {
          const custom = memories[index] ?? { photo: null, caption: memory.caption };
          return (
            <article key={memory.id} className={cx('memory-card', index % 2 === 1 && 'memory-card--right')}>
              <span className="memory-card__tape" aria-hidden="true" />
              <div className="memory-card__photo">
                {custom.photo ? (
                  <img src={custom.photo} alt={`${memory.title}的照片`} loading="lazy" decoding="async" />
                ) : (
                  <MemoryArt kind={memory.art} />
                )}
                <span className="memory-card__date">{memory.date}</span>
              </div>
              <div className="memory-card__caption">
                <span className="memory-card__en">{memory.en}</span>
                <h2>{memory.title}</h2>
                <p>{custom.caption}</p>
              </div>
              {custom.photo && (
                <span className="memory-card__badge">
                  <SparkleIcon size={10} /> 我们的合照
                </span>
              )}
            </article>
          );
        })}
      </div>

      <div className="memories-actions">
        <button type="button" className="btn btn--outline-light" onClick={onOpenSettings}>
          <ImageIcon size={17} />
          <span>换成我们的合照</span>
        </button>
        <p>在右上角的「定制」里，可以上传照片、修改每张照片下的悄悄话。</p>
      </div>

      <div className="memories-quote">
        <span className="hairline" aria-hidden="true" />
        <span>照片会泛黄，但那一刻不会。</span>
        <span className="hairline" aria-hidden="true" />
      </div>
    </main>
  );
}
