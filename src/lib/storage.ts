import { createDefaultCustomization, isStoredPhoto, MEMORIES, type Customization } from '../data/content';

export interface AppState {
  version: 1;
  entered: boolean;
  openedDoors: number[];
  usedCoupons: Record<string, string>;
  doneTasks: string[];
  soundOn: boolean;
  customization: Customization;
}

const STORAGE_KEY = 'our-christmas-gift-v1';

export function createDefaultState(): AppState {
  return {
    version: 1,
    entered: false,
    openedDoors: [],
    usedCoupons: {},
    doneTasks: [],
    soundOn: true,
    customization: createDefaultCustomization(),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function sanitizeCustomization(raw: unknown): Customization {
  const fallback = createDefaultCustomization();
  if (!isRecord(raw)) return fallback;

  const memories = fallback.memories.map((memory, index) => {
    const incoming = Array.isArray(raw.memories) ? raw.memories[index] : undefined;
    if (!isRecord(incoming)) return memory;
    return {
      photo: isStoredPhoto(incoming.photo) ? incoming.photo : null,
      caption: typeof incoming.caption === 'string' && incoming.caption.trim() ? incoming.caption.slice(0, 120) : memory.caption,
    };
  });

  return {
    hisName: typeof raw.hisName === 'string' && raw.hisName.trim() ? raw.hisName.trim().slice(0, 12) : fallback.hisName,
    myName: typeof raw.myName === 'string' && raw.myName.trim() ? raw.myName.trim().slice(0, 12) : fallback.myName,
    letter: typeof raw.letter === 'string' && raw.letter.trim() ? raw.letter.slice(0, 1200) : fallback.letter,
    memories,
  };
}

export function loadState(): AppState {
  const fallback = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return fallback;
    const usedCoupons: Record<string, string> = {};
    if (isRecord(parsed.usedCoupons)) {
      for (const [key, value] of Object.entries(parsed.usedCoupons)) {
        if (typeof value === 'string') usedCoupons[key] = value;
      }
    }
    return {
      version: 1,
      entered: parsed.entered === true,
      openedDoors: Array.isArray(parsed.openedDoors)
        ? parsed.openedDoors.filter((n): n is number => Number.isInteger(n) && n >= 1 && n <= 12)
        : [],
      usedCoupons,
      doneTasks: Array.isArray(parsed.doneTasks) ? parsed.doneTasks.filter((id): id is string => typeof id === 'string') : [],
      soundOn: parsed.soundOn !== false,
      customization: sanitizeCustomization(parsed.customization),
    };
  } catch {
    return fallback;
  }
}

export function saveState(state: AppState): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function memoryCaptionDefaults(): string[] {
  return MEMORIES.map((memory) => memory.caption);
}
