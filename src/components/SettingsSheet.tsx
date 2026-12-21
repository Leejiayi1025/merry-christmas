import { useEffect, useRef, useState } from 'react';
import {
  MEMORIES,
  createDefaultCustomization,
  type Customization,
} from '../data/content';
import { compressPhoto, cx, pad2 } from '../lib/utils';
import {
  ImageIcon,
  ReplayIcon,
  SparkleIcon,
  TrashIcon,
} from './icons';
import { MemoryArt } from './MemoryArt';
import { Sheet, SheetClose } from './Modal';

interface SettingsSheetProps {
  open: boolean;
  onClose: () => void;
  customization: Customization;
  openedCount: number;
  onSave: (next: Customization) => boolean;
  onReplayIntro: () => void;
  onUnlockAll: () => void;
}

function cloneCustomization(value: Customization): Customization {
  return {
    hisName: value.hisName,
    myName: value.myName,
    letter: value.letter,
    memories: value.memories.map((memory) => ({ ...memory })),
  };
}

/** Photos baked into a published build are file URLs; embed them again so the export is self-contained. */
async function photoToDataUrl(photo: string): Promise<string> {
  if (photo.startsWith('data:')) return photo;
  try {
    const response = await fetch(photo);
    if (!response.ok) return photo;
    const blob = await response.blob();
    return await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : photo);
      reader.onerror = () => resolve(photo);
      reader.readAsDataURL(blob);
    });
  } catch {
    return photo;
  }
}

export function SettingsSheet({
  open,
  onClose,
  customization,
  openedCount,
  onSave,
  onReplayIntro,
  onUnlockAll,
}: SettingsSheetProps) {
  const [draft, setDraft] = useState<Customization>(() => cloneCustomization(customization));
  const [busyIndex, setBusyIndex] = useState<number | null>(null);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState('');
  const fileRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (open) {
      setDraft(cloneCustomization(customization));
      setError('');
      setBusyIndex(null);
    }
    // Reset the draft only when the sheet is opened.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const updateMemory = (index: number, patch: Partial<Customization['memories'][number]>) => {
    setDraft((prev) => ({
      ...prev,
      memories: prev.memories.map((memory, i) => (i === index ? { ...memory, ...patch } : memory)),
    }));
  };

  const handleFile = async (index: number, file: File | undefined) => {
    if (!file) return;
    setError('');
    setBusyIndex(index);
    try {
      const dataUrl = await compressPhoto(file);
      updateMemory(index, { photo: dataUrl });
    } catch {
      setError('这张照片读取失败了。请换成 JPG / PNG 格式的合照再试一次。');
    } finally {
      setBusyIndex(null);
    }
  };

  const buildDraftPayload = (): Customization => {
    const defaults = createDefaultCustomization();
    return {
      hisName: draft.hisName.trim() || defaults.hisName,
      myName: draft.myName.trim() || defaults.myName,
      letter: draft.letter.trim() || defaults.letter,
      memories: draft.memories.map((memory, index) => ({
        photo: memory.photo,
        caption: memory.caption.trim() || defaults.memories[index].caption,
      })),
    };
  };

  const handleExport = async () => {
    if (busyIndex !== null || exporting) return;
    setError('');
    setExporting(true);
    try {
      const payload = buildDraftPayload();
      const memories = await Promise.all(
        payload.memories.map(async (memory) => ({
          ...memory,
          photo: memory.photo ? await photoToDataUrl(memory.photo) : null,
        })),
      );
      const blob = new Blob([JSON.stringify({ ...payload, memories }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'personal.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch {
      setError('导出失败了，请再点一次试试。');
    } finally {
      setExporting(false);
    }
  };

  const handleSave = () => {
    if (busyIndex !== null) return;
    const ok = onSave(buildDraftPayload());
    if (!ok) {
      setError('保存失败：浏览器的存储空间不够了。请先移除一张照片，或换一张更小的照片再试。');
      return;
    }
    onClose();
  };

  return (
    <Sheet open={open} onClose={onClose} className="settings-sheet" label="定制这份礼物">
      <div className="settings-head">
        <div>
          <span className="eyebrow">MAKE IT YOURS</span>
          <h2>把礼物变成你们的专属</h2>
        </div>
        <SheetClose onClick={onClose} />
      </div>

      <div className="settings-scroll">
        <p className="settings-intro">改完之后记得点最下面的「保存」。你在这里做的修改只保存在这台设备的浏览器里；想让别人打开链接也看到专属版，看最下面的「发布到线上」。</p>

        <section className="settings-section">
          <h3>
            <span>01</span> 怎么称呼你们
          </h3>
          <div className="field-row">
            <label className="field" htmlFor="field-his-name">
              <span className="field__label">给他的称呼</span>
              <input
                id="field-his-name"
                className="input"
                type="text"
                value={draft.hisName}
                maxLength={12}
                placeholder="我的男孩"
                onChange={(event) => setDraft((prev) => ({ ...prev, hisName: event.target.value }))}
              />
            </label>
            <label className="field" htmlFor="field-my-name">
              <span className="field__label">你的署名</span>
              <input
                id="field-my-name"
                className="input"
                type="text"
                value={draft.myName}
                maxLength={12}
                placeholder="爱你的我"
                onChange={(event) => setDraft((prev) => ({ ...prev, myName: event.target.value }))}
              />
            </label>
          </div>
          <p className="field-hint">会出现在首页问候、信件开头和落款里。</p>
        </section>

        <section className="settings-section">
          <h3>
            <span>02</span> 写给他的信
          </h3>
          <label className="field" htmlFor="field-letter">
            <span className="field__label">最后一封信的正文</span>
            <textarea
              id="field-letter"
              className="input textarea"
              rows={10}
              value={draft.letter}
              maxLength={1000}
              placeholder="写下你最想对他说的话…"
              onChange={(event) => setDraft((prev) => ({ ...prev, letter: event.target.value }))}
            />
          </label>
          <div className="field-hint field-hint--row">
            <span>空行会变成新的段落，换行不会丢。</span>
            <span>{draft.letter.length} / 1000</span>
          </div>
        </section>

        <section className="settings-section">
          <h3>
            <span>03</span> 我们的回忆
          </h3>
          <p className="settings-intro settings-intro--tight">
            四张卡片可以换成你们的真实合照（会自动裁成 4:3 并压缩），说明文字也可以改成只属于你们的故事。
          </p>

          <div className="memory-edit-list">
            {MEMORIES.map((memory, index) => {
              const current = draft.memories[index];
              const busy = busyIndex === index;
              return (
                <div className="memory-edit" key={memory.id}>
                  <div className="memory-edit__thumb">
                    {current.photo ? (
                      <img src={current.photo} alt={`${memory.title}已上传的照片`} />
                    ) : (
                      <MemoryArt kind={memory.art} />
                    )}
                    <span>{pad2(index + 1)}</span>
                  </div>
                  <div className="memory-edit__fields">
                    <div className="memory-edit__title">
                      <strong>{memory.title}</strong>
                      <small>{memory.date}</small>
                    </div>
                    <div className="memory-edit__buttons">
                      <button
                        type="button"
                        className="chip-btn"
                        disabled={busy}
                        onClick={() => fileRefs.current[index]?.click()}
                      >
                        <ImageIcon size={14} />
                        {busy ? '正在处理照片…' : current.photo ? '更换照片' : '上传合照'}
                      </button>
                      {current.photo && (
                        <button
                          type="button"
                          className="chip-btn chip-btn--quiet"
                          onClick={() => updateMemory(index, { photo: null })}
                        >
                          <TrashIcon size={13} />
                          移除
                        </button>
                      )}
                    </div>
                    <input
                      ref={(node) => {
                        fileRefs.current[index] = node;
                      }}
                      type="file"
                      accept="image/*"
                      className="hidden-file"
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        event.target.value = '';
                        void handleFile(index, file);
                      }}
                    />
                    <input
                      className="input memory-edit__caption"
                      type="text"
                      value={current.caption}
                      maxLength={120}
                      placeholder="写一句关于这段回忆的悄悄话"
                      aria-label={`${memory.title}的说明文字`}
                      onChange={(event) => updateMemory(index, { caption: event.target.value })}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="settings-section">
          <h3>
            <span>04</span> 发布到线上，给 TA 看到专属版
          </h3>
          <p className="settings-intro settings-intro--tight">
            保存在浏览器里的修改只有你自己看得到。点下面导出 <code>personal.json</code>，回到电脑的项目文件夹双击「更新线上礼物.cmd」，一两分钟后线上链接就会换成你们的名字、信和合照。
          </p>
          <div className="settings-publish__actions">
            <button type="button" className="btn btn--outline-dark btn--sm" onClick={() => void handleExport()} disabled={busyIndex !== null || exporting}>
              <SparkleIcon size={14} />
              <span>{exporting ? '正在打包…' : '导出 personal.json'}</span>
            </button>
          </div>
        </section>

        <section className={cx('settings-section', 'settings-preview')}>
          <div className="settings-preview__head">
            <span className="settings-preview__tag">FOR PREVIEW</span>
            <h3>送礼前，自己先 preview 一下</h3>
            <p>这两种操作只会改变你这台设备上的体验，方便提前检查全部内容。</p>
          </div>
          <div className="settings-preview__actions">
            <button
              type="button"
              className="btn btn--outline-dark btn--sm"
              onClick={() => {
                onReplayIntro();
              }}
            >
              <ReplayIcon size={15} />
              <span>重看开场动画</span>
            </button>
            <button
              type="button"
              className="btn btn--outline-dark btn--sm"
              onClick={() => {
                onUnlockAll();
                onClose();
              }}
            >
              <SparkleIcon size={14} />
              <span>{openedCount >= 12 ? '重温点灯仪式' : '直接解锁全部内容'}</span>
            </button>
          </div>
        </section>

        <button
          type="button"
          className="text-btn text-btn--center settings-restore"
          onClick={() => {
            setDraft(createDefaultCustomization());
            setError('');
          }}
        >
          <ReplayIcon size={13} />
          恢复默认文案与插画（点保存后生效）
        </button>
      </div>

      {error && (
        <div className="settings-error" role="alert">
          {error}
        </div>
      )}

      <div className="settings-foot">
        <button type="button" className="btn btn--primary btn--lg" onClick={handleSave} disabled={busyIndex !== null}>
          {busyIndex !== null ? '照片处理中，请稍候…' : '保存这份专属定制'}
        </button>
        <p>照片与文字仅保存在当前设备浏览器中，不会上传服务器。</p>
      </div>
    </Sheet>
  );
}
