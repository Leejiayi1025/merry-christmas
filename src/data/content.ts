export type CouponTone = 'red' | 'pine' | 'gold' | 'blush';
export type GiftKind = 'coupon' | 'note' | 'memory' | 'task';
export type DoorTone = 'cream' | 'red' | 'pine' | 'gold';
export type DoorMotif = 'ticket' | 'heart' | 'note' | 'star' | 'camera' | 'gift' | 'sparkle' | 'bell';
export type ArtKind = 'snow' | 'cocoa' | 'gift' | 'home';

import personalJson from './personal.json';

const BASE_URL = import.meta.env.BASE_URL;
const personalRaw: unknown = personalJson;

export interface Coupon {
  id: string;
  no: string;
  code: string;
  short: string;
  title: string;
  desc: string;
  tone: CouponTone;
}

export interface Gift {
  id: string;
  n: number;
  kind: GiftKind;
  tone: DoorTone;
  motif: DoorMotif;
  title: string;
  body: string;
  couponId?: string;
  sign?: string;
  memoryIndex?: number;
  tag?: string;
}

export interface Memory {
  id: string;
  date: string;
  en: string;
  title: string;
  caption: string;
  art: ArtKind;
}

export interface MemoryCustom {
  photo: string | null;
  caption: string;
}

export interface Customization {
  hisName: string;
  myName: string;
  letter: string;
  memories: MemoryCustom[];
}

export const COUPONS: Coupon[] = [
  {
    id: 'hug',
    no: '01',
    code: 'HUG · 001',
    short: '抱抱券',
    title: '一个随时兑现的拥抱',
    desc: '不限时间，不限地点。只要你张开手，我就奔向你。',
    tone: 'red',
  },
  {
    id: 'dinner',
    no: '02',
    code: 'DINNER · 002',
    short: '晚餐券',
    title: '一顿你点菜我下厨的晚餐',
    desc: '菜单你定，洗碗我包。哪怕最后变成一起煮泡面，也算数。',
    tone: 'pine',
  },
  {
    id: 'peace',
    no: '03',
    code: 'PEACE · 003',
    short: '和好券',
    title: '一次无理由的和好券',
    desc: '吵架之后，不管谁对谁错，我先向你走一步。当然，你也可以先抱抱我。',
    tone: 'blush',
  },
  {
    id: 'movie',
    no: '04',
    code: 'MOVIE · 004',
    short: '电影夜',
    title: '一场你选片的约会夜',
    desc: '电影你挑，零食我买。看到一半睡着也没关系，我会帮你盖好毯子。',
    tone: 'gold',
  },
  {
    id: 'trip',
    no: '05',
    code: 'TRIP · 005',
    short: '旅行券',
    title: '一次说走就走的短途旅行',
    desc: '选一个我们都没去过的近郊，路线和攻略交给我，你只负责开心。',
    tone: 'pine',
  },
  {
    id: 'wish',
    no: '06',
    code: 'WISH · 006',
    short: '心愿券',
    title: '一张“全都听你的”心愿券',
    desc: '今天你最大。想去哪、想吃什么、想让我陪你做什么，说一声就好。',
    tone: 'red',
  },
];

export const COUPON_MAP: Record<string, Coupon> = Object.fromEntries(
  COUPONS.map((coupon) => [coupon.id, coupon]),
);

export const MEMORIES: Memory[] = [
  {
    id: 'first-snow',
    date: '11.18',
    en: 'THE FIRST SNOW',
    title: '第一次一起等雪',
    caption: '你说初雪要留给喜欢的人。于是那天的雪，落在了我们并肩走过的路灯下。',
    art: 'snow',
  },
  {
    id: 'cocoa',
    date: '12.02',
    en: 'A CUP OF WARMTH',
    title: '两杯热可可',
    caption: '你把奶油蹭到了鼻尖上，我笑了很久，也偷偷记住了那个冬天甜甜的味道。',
    art: 'cocoa',
  },
  {
    id: 'little-thing',
    date: '12.12',
    en: 'A LITTLE THING',
    title: '被你记住的小事',
    caption: '我随口说想吃的那家小店，你绕了很远的路买来。原来被放在心上的感觉，这么具体。',
    art: 'gift',
  },
  {
    id: 'every-christmas',
    date: '12.25',
    en: 'FROM NOW ON',
    title: '往后的每一个圣诞',
    caption: '愿望不大：希望每年的十二月二十五日，身边站着的都还是你。',
    art: 'home',
  },
];

export const GIFTS: Gift[] = [
  {
    id: 'door-01',
    n: 1,
    kind: 'coupon',
    tone: 'cream',
    motif: 'ticket',
    couponId: 'hug',
    title: '一个随时兑现的拥抱',
    body: '不限时间，不限地点。只要你张开手，我就奔向你。',
  },
  {
    id: 'door-02',
    n: 2,
    kind: 'note',
    tone: 'red',
    motif: 'heart',
    title: '遇见你之后，冬天有了温度',
    body: '遇见你之前，冬天只是冬天。遇见你之后，冬天变成了热可可、围巾，和总想靠得更近一点的理由。',
    sign: '写给你的第 1 句喜欢',
  },
  {
    id: 'door-03',
    n: 3,
    kind: 'task',
    tone: 'pine',
    motif: 'star',
    tag: 'MOVIE NIGHT',
    title: '今晚一起看一部圣诞电影',
    body: '准备两杯热饮和一条够长的毯子，窝在一起看一部圣诞电影。看什么由你定。',
  },
  {
    id: 'door-04',
    n: 4,
    kind: 'coupon',
    tone: 'gold',
    motif: 'gift',
    couponId: 'dinner',
    title: '一顿你点菜我下厨的晚餐',
    body: '菜单你定，洗碗我包。哪怕最后变成一起煮泡面，也算数。',
  },
  {
    id: 'door-05',
    n: 5,
    kind: 'memory',
    tone: 'cream',
    motif: 'camera',
    memoryIndex: 2,
    title: '藏在日常里的那件小事',
    body: '有一件被你记住的小事，我一直悄悄收藏着。',
  },
  {
    id: 'door-06',
    n: 6,
    kind: 'coupon',
    tone: 'red',
    motif: 'ticket',
    couponId: 'peace',
    title: '一次无理由的和好券',
    body: '吵架之后，不管谁对谁错，我先向你走一步。当然，你也可以先抱抱我。',
  },
  {
    id: 'door-07',
    n: 7,
    kind: 'note',
    tone: 'pine',
    motif: 'note',
    title: '你是今年最好的礼物',
    body: '如果圣诞树上的每一盏灯，都代表我喜欢你的一个理由，那它大概会亮到把整个冬天都照暖。',
    sign: '写给你的第 2 句喜欢',
  },
  {
    id: 'door-08',
    n: 8,
    kind: 'coupon',
    tone: 'gold',
    motif: 'bell',
    couponId: 'movie',
    title: '一场你选片的约会夜',
    body: '电影你挑，零食我买。看到一半睡着也没关系，我会帮你盖好毯子。',
  },
  {
    id: 'door-09',
    n: 9,
    kind: 'task',
    tone: 'cream',
    motif: 'sparkle',
    tag: 'LITTLE GIFT',
    title: '交换一份不超过 50 元的小礼物',
    body: '不许超过 50 元，也不许提前剧透。比起价格，我更想知道你会因为什么想起我。',
  },
  {
    id: 'door-10',
    n: 10,
    kind: 'coupon',
    tone: 'red',
    motif: 'ticket',
    couponId: 'trip',
    title: '一次说走就走的短途旅行',
    body: '选一个我们都没去过的近郊，路线和攻略交给我，你只负责开心。',
  },
  {
    id: 'door-11',
    n: 11,
    kind: 'memory',
    tone: 'pine',
    motif: 'camera',
    memoryIndex: 3,
    title: '关于往后的一个愿望',
    body: '关于以后，我偷偷许了一个和你有关的愿望。',
  },
  {
    id: 'door-12',
    n: 12,
    kind: 'coupon',
    tone: 'gold',
    motif: 'star',
    couponId: 'wish',
    title: '一张“全都听你的”心愿券',
    body: '今天你最大。想去哪、想吃什么、想让我陪你做什么，说一声就好。',
  },
];

export const DAILY_NOTES: string[] = [
  '冬天很冷，但一想到你，心里就自动升起一小团火。',
  '今年最幸运的事，是在茫茫人海里，刚好和你并肩。',
  '你不用总是很厉害，在我这里，你可以随时做个小孩。',
  '喜欢不是圣诞限定，但我很庆幸，今年的圣诞身边是你。',
  '想和你吃很多顿热乎乎的饭，走很多段有路灯的路。',
  '你出现以后，我的“以后”里，就都有了你的名字。',
  '如果圣诞老人真的听见愿望，那我猜，他已经把你送给我了。',
  '比起下雪，我更期待下雪的时候，可以理直气壮地牵紧你。',
  '你是我平淡日子里的糖，也是我认真生活的理由之一。',
  '希望这个冬天，你的手是暖的，胃是饱的，心是被我填满的。',
  '我们不用每天都浪漫，只要每个普通的日子，都有彼此在场。',
  '圣诞树上的灯会灭，但我对你的喜欢，一直亮着。',
  '想把所有好听的话都留给你，又怕不够，只好每天都多说一遍。',
  '十二月很好，有热饮、有初雪，还有一个刚好在身边的你。',
];

export const DEFAULT_LETTER = `圣诞快乐，亲爱的。

今年最开心的事，就是能和你一起把这个冬天过得很暖。谢谢你认真听我说话，记得我的小习惯，也接住我偶尔的小脾气。和你在一起之后，连等红灯、逛超市这样的小事，都变得值得期待。

这十二扇小门里，藏着我想陪你做的事、想对你说的悄悄话，还有六张没有期限的兑换券。它们随时可以兑现，我也随时都在。

新的一年，我们继续一起吃很多顿饭，看很多场雪，把“我们”写得更长一点。

永远爱你。`;

export const DEFAULT_CUSTOMIZATION: Customization = {
  hisName: '我的男孩',
  myName: '爱你的我',
  letter: DEFAULT_LETTER,
  memories: MEMORIES.map((memory) => ({ photo: null, caption: memory.caption })),
};

export const KIND_LABEL: Record<GiftKind, string> = {
  coupon: '兑换券',
  note: '情话',
  memory: '回忆',
  task: '小任务',
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/** Photos either live in the browser as data URLs or ship with a personalized build under `personal/`. */
export function isStoredPhoto(value: unknown): value is string {
  return typeof value === 'string' && (value.startsWith('data:image/') || value.startsWith(`${BASE_URL}personal/`));
}

function resolvePersonalPhoto(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const photo = value.trim();
  if (!photo) return null;
  if (photo.startsWith('data:image/') || /^https?:\/\//.test(photo)) return photo;
  return `${BASE_URL}${photo.replace(/^\/+/, '')}`;
}

/**
 * Defaults shown to every visitor. `personal.json` (generated by `npm run personalize`)
 * can bake a personalized version of the gift into the build; otherwise it is `null`.
 */
export function createDefaultCustomization(): Customization {
  const fallback = DEFAULT_CUSTOMIZATION;
  const personal = isRecord(personalRaw) ? personalRaw : null;
  if (!personal) {
    return { ...fallback, memories: fallback.memories.map((memory) => ({ ...memory })) };
  }

  const rawMemories = Array.isArray(personal.memories) ? personal.memories : [];
  return {
    hisName:
      typeof personal.hisName === 'string' && personal.hisName.trim()
        ? personal.hisName.trim().slice(0, 12)
        : fallback.hisName,
    myName:
      typeof personal.myName === 'string' && personal.myName.trim()
        ? personal.myName.trim().slice(0, 12)
        : fallback.myName,
    letter:
      typeof personal.letter === 'string' && personal.letter.trim()
        ? personal.letter.slice(0, 1200)
        : fallback.letter,
    memories: fallback.memories.map((memory, index) => {
      const incoming = rawMemories[index];
      if (!isRecord(incoming)) return { ...memory };
      return {
        photo: resolvePersonalPhoto(incoming.photo),
        caption:
          typeof incoming.caption === 'string' && incoming.caption.trim()
            ? incoming.caption.trim().slice(0, 120)
            : memory.caption,
      };
    }),
  };
}

export function getCouponForGift(gift: Gift): Coupon | undefined {
  return gift.couponId ? COUPON_MAP[gift.couponId] : undefined;
}
