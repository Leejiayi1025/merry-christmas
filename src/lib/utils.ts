export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export function pad2(value: number): string {
  return String(Math.max(0, value)).padStart(2, '0');
}

export function dayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date.getTime() - start.getTime()) / 86400000);
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function vibrate(pattern: number | number[] = 10): void {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      /* haptics are optional */
    }
  }
}

export interface CountdownInfo {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isToday: boolean;
  year: number;
  label: string;
}

export function getCountdown(now: Date): CountdownInfo {
  const month = now.getMonth();
  const date = now.getDate();
  const year = now.getFullYear();
  const christmas = new Date(year, 11, 25, 0, 0, 0, 0);
  const christmasEnd = new Date(year, 11, 26, 0, 0, 0, 0);

  if (now >= christmas && now < christmasEnd) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: true, year, label: '今天就是圣诞节' };
  }

  const target = now >= christmasEnd ? new Date(year + 1, 11, 25, 0, 0, 0, 0) : christmas;
  let diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / 86400000);
  diff -= days * 86400000;
  const hours = Math.floor(diff / 3600000);
  diff -= hours * 3600000;
  const minutes = Math.floor(diff / 60000);
  diff -= minutes * 60000;
  const seconds = Math.floor(diff / 1000);

  return {
    days,
    hours,
    minutes,
    seconds,
    isToday: false,
    year: target.getFullYear(),
    label: month === 11 && date > 25 ? '距离下一个圣诞节还有' : '距离圣诞节还有',
  };
}

export function formatDotDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getFullYear()}.${pad2(d.getMonth() + 1)}.${pad2(d.getDate())}`;
}

export function todayISO(): string {
  return new Date().toISOString();
}

/** Keeps the keepsake letter dated to the Christmas it belongs to, even if opened in January. */
export function giftYear(now: Date = new Date()): number {
  const year = now.getFullYear();
  return now.getMonth() === 0 ? year - 1 : year;
}

export function compressPhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('not-image'));
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      reject(new Error('too-large'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read-failed'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('decode-failed'));
      img.onload = () => {
        try {
          const W = 900;
          const H = 675;
          const canvas = document.createElement('canvas');
          canvas.width = W;
          canvas.height = H;
          const ctx = canvas.getContext('2d');
          if (!ctx) throw new Error('no-canvas');
          ctx.fillStyle = '#f3e7d3';
          ctx.fillRect(0, 0, W, H);
          const srcRatio = img.width / img.height;
          const dstRatio = W / H;
          let sw = img.width;
          let sh = img.height;
          let sx = 0;
          let sy = 0;
          if (srcRatio > dstRatio) {
            sw = img.height * dstRatio;
            sx = (img.width - sw) / 2;
          } else {
            sh = img.width / dstRatio;
            sy = (img.height - sh) / 2;
          }
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);
          let result = '';
          for (const quality of [0.78, 0.68, 0.58, 0.48]) {
            result = canvas.toDataURL('image/jpeg', quality);
            if (result.length < 340000) break;
          }
          resolve(result);
        } catch (error) {
          reject(error instanceof Error ? error : new Error('compress-failed'));
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

/** Tiny event bus for confetti bursts fired from anywhere in the app. */
type BurstOrigin = { x: number; y: number };
type BurstListener = (origin: BurstOrigin | null) => void;
const burstListeners = new Set<BurstListener>();

export function fireConfetti(origin?: BurstOrigin | null): void {
  burstListeners.forEach((listener) => listener(origin ?? null));
}

export function onConfettiBurst(listener: BurstListener): () => void {
  burstListeners.add(listener);
  return () => burstListeners.delete(listener);
}
