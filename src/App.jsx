import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Volume2,
  VolumeX,
  Settings,
  Sparkles,
  Shirt,
  Gift,
  ArrowLeft,
  Check,
  X,
  Lock,
  Clock,
  Star,
  Flame,
  Eye,
  RotateCw,
  Upload,
  Trash2,
  Play,
  Music,
  Scissors,
  Palette,
  Mic,
  Award,
  RefreshCw,
  ChevronRight,
  Layers,
  Bell
} from 'lucide-react';

// ==========================================
// 1. CONSTANTS, COLORS & WARDROBE CATALOG
// ==========================================
const SAVE_KEY = 'forest_math_fun_save_v1';

const BLOCK_COLORS = {
  1: { bg: '#F3EFE6', border: '#D4C8B4', text: '#4A3B2C' },
  2: { bg: '#F08A8A', border: '#D16666', text: '#FFFFFF' },
  3: { bg: '#8CC272', border: '#6EA355', text: '#FFFFFF' },
  4: { bg: '#9E7CC1', border: '#7F5CA3', text: '#FFFFFF' },
  5: { bg: '#F4C063', border: '#D9A043', text: '#4A3B2C' },
  6: { bg: '#4AA88D', border: '#34876F', text: '#FFFFFF' },
  7: { bg: '#5E7C99', border: '#46617B', text: '#FFFFFF' },
  8: { bg: '#D68945', border: '#B56D2E', text: '#FFFFFF' },
  9: { bg: '#7E65A8', border: '#614A8A', text: '#FFFFFF' },
};

const AGE_TIERS = [
  { id: 'tier_3_4', shortZh: '萌芽 (3–4歲)', labelEn: 'Sprout (3-4y)' },
  { id: 'tier_5_6', shortZh: '建構 (5–6歲)', labelEn: 'Builder (5-6y)' },
  { id: 'tier_7_8', shortZh: '飛躍 (7–8歲)', labelEn: 'Explorer (7-8y)' },
];

const SLOTS = [
  { id: 'hat', labelZh: '帽飾', labelEn: 'Hat', icon: '🧢' },
  { id: 'top', labelZh: '上衫', labelEn: 'Top', icon: '👕' },
  { id: 'bottom', labelZh: '下裝', labelEn: 'Bottom', icon: '🩳' },
  { id: 'socks', labelZh: '襪子', labelEn: 'Socks', icon: '🧦' },
  { id: 'shoes', labelZh: '鞋子', labelEn: 'Shoes', icon: '👟' },
];

const OUTFIT_SETS = [
  { id: 'dino', nameZh: '森林恐龍套裝', nameEn: 'Forest Dino Set', emoji: '🦖' },
  { id: 'sport', nameZh: '活力運動套裝', nameEn: 'Sport Star Set', emoji: '⚽' },
  { id: 'cat', nameZh: '軟萌貓仔套裝', nameEn: 'Cute Kitty Set', emoji: '🐱' },
  { id: 'martial', nameZh: '小勇者武道服', nameEn: 'Martial Arts Set', emoji: '🥋' },
  { id: 'princess', nameZh: '森靈小公主套裝', nameEn: 'Forest Princess Set', emoji: '👑' },
  { id: 'angel', nameZh: '純白小天使套裝', nameEn: 'Little Angel Set', emoji: '😇' },
  { id: 'devil', nameZh: '俏皮小惡魔套裝', nameEn: 'Playful Devil Set', emoji: '😈' },
  { id: 'dog', nameZh: '暖暖小狗套裝', nameEn: 'Cozy Puppy Set', emoji: '🐶' },
  { id: 'xmas', nameZh: '歡樂聖誕套裝', nameEn: 'Merry Xmas Set', emoji: '🎅' },
  { id: 'cny', nameZh: '喜慶新年套裝', nameEn: 'Lunar New Year Set', emoji: '🧧' },
];

const WARDROBE_CATALOG = [
  { id: 'dino_hat', setId: 'dino', slot: 'hat', nameZh: '恐龍連帽頭套', nameEn: 'Dino Hood' },
  { id: 'dino_top', setId: 'dino', slot: 'top', nameZh: '恐龍爪印衛衣', nameEn: 'Dino Sweatshirt' },
  { id: 'dino_bottom', setId: 'dino', slot: 'bottom', nameZh: '恐龍鱗紋連尾短褲', nameEn: 'Dino Tail Shorts' },
  { id: 'dino_socks', setId: 'dino', slot: 'socks', nameZh: '淺黃綠波點中筒襪', nameEn: 'Dino Dot Socks' },
  { id: 'dino_shoes', setId: 'dino', slot: 'shoes', nameZh: '恐龍白爪波鞋', nameEn: 'Dino Claw Sneakers' },

  { id: 'sport_hat', setId: 'sport', slot: 'hat', nameZh: '森林綠白邊棒球帽', nameEn: 'Forest Cap' },
  { id: 'sport_top', setId: 'sport', slot: 'top', nameZh: '活力橘白10號球衣', nameEn: 'No.10 Jersey' },
  { id: 'sport_bottom', setId: 'sport', slot: 'bottom', nameZh: '深藍白邊運動短褲', nameEn: 'Sport Shorts' },
  { id: 'sport_socks', setId: 'sport', slot: 'socks', nameZh: '雙紅間條運動襪', nameEn: 'Striped Sport Socks' },
  { id: 'sport_shoes', setId: 'sport', slot: 'shoes', nameZh: '紅白氣墊輕跑鞋', nameEn: 'Red Runners' },

  { id: 'cat_hat', setId: 'cat', slot: 'hat', nameZh: '奶油貓耳貝雷帽', nameEn: 'Cat Ear Beret' },
  { id: 'cat_top', setId: 'cat', slot: 'top', nameZh: '粉白金鈴針織衫', nameEn: 'Kitty Bell Sweater' },
  { id: 'cat_bottom', setId: 'cat', slot: 'bottom', nameZh: '焦糖微蓬連尾短褲', nameEn: 'Cat Tail Shorts' },
  { id: 'cat_socks', setId: 'cat', slot: 'socks', nameZh: '灰虎斑條紋中筒襪', nameEn: 'Tabby Socks' },
  { id: 'cat_shoes', setId: 'cat', slot: 'shoes', nameZh: '淺棕貓咪搭扣小鞋', nameEn: 'Kitty Strap Shoes' },

  { id: 'martial_hat', setId: 'martial', slot: 'hat', nameZh: '「勇」字武道頭帶', nameEn: 'Brave Headband' },
  { id: 'martial_top', setId: 'martial', slot: 'top', nameZh: '純白黑帶武道上衣', nameEn: 'Black Belt Gi Top' },
  { id: 'martial_bottom', setId: 'martial', slot: 'bottom', nameZh: '純白綁腳武道長褲', nameEn: 'Martial Pants' },
  { id: 'martial_socks', setId: 'martial', slot: 'socks', nameZh: '純白傳統武道短襪', nameEn: 'White Dojo Socks' },
  { id: 'martial_shoes', setId: 'martial', slot: 'shoes', nameZh: '黑面白底布功夫鞋', nameEn: 'Kung-Fu Shoes' },

  { id: 'princess_hat', setId: 'princess', slot: 'hat', nameZh: '玫瑰金葉片小皇冠', nameEn: 'Leaf Tiara Crown' },
  { id: 'princess_top', setId: 'princess', slot: 'top', nameZh: '櫻花粉泡泡袖上衣', nameEn: 'Puff Sleeve Blouse' },
  { id: 'princess_bottom', setId: 'princess', slot: 'bottom', nameZh: '粉白雙層蓬蓬紗裙', nameEn: 'Tulle Skirt' },
  { id: 'princess_socks', setId: 'princess', slot: 'socks', nameZh: '荷葉蕾絲花邊白襪', nameEn: 'Lace Ruffle Socks' },
  { id: 'princess_shoes', setId: 'princess', slot: 'shoes', nameZh: '淡粉蝴蝶結瑪麗珍鞋', nameEn: 'Bow Mary-Janes' },

  { id: 'angel_hat', setId: 'angel', slot: 'hat', nameZh: '天使光環羽翼頭箍', nameEn: 'Angel Halo Band' },
  { id: 'angel_top', setId: 'angel', slot: 'top', nameZh: '純白羽翼蝴蝶結上衣', nameEn: 'Angel Wing Top' },
  { id: 'angel_bottom', setId: 'angel', slot: 'bottom', nameZh: '雲朵荷葉蓬蓬裙', nameEn: 'Cloud Ruffle Skirt' },
  { id: 'angel_socks', setId: 'angel', slot: 'socks', nameZh: '純白小絲帶短襪', nameEn: 'White Ribbon Socks' },
  { id: 'angel_shoes', setId: 'angel', slot: 'shoes', nameZh: '羽翼純白小皮鞋', nameEn: 'Winged Shoes' },

  { id: 'devil_hat', setId: 'devil', slot: 'hat', nameZh: '紫黑俏皮小惡魔角', nameEn: 'Devil Horns' },
  { id: 'devil_top', setId: 'devil', slot: 'top', nameZh: '蝙蝠翼紫黑長袖衫', nameEn: 'Bat Wing Top' },
  { id: 'devil_bottom', setId: 'devil', slot: 'bottom', nameZh: '小惡魔愛心尾短褲', nameEn: 'Devil Tail Shorts' },
  { id: 'devil_socks', setId: 'devil', slot: 'socks', nameZh: '深紫間條短襪', nameEn: 'Purple Stripe Socks' },
  { id: 'devil_shoes', setId: 'devil', slot: 'shoes', nameZh: '酷炫紫黑綁帶短靴', nameEn: 'Dark Lace Boots' },

  { id: 'dog_hat', setId: 'dog', slot: 'hat', nameZh: '垂耳斑點小狗帽', nameEn: 'Floppy Puppy Hat' },
  { id: 'dog_top', setId: 'dog', slot: 'top', nameZh: '暖棕雪花針織毛衣', nameEn: 'Puppy Knit Sweater' },
  { id: 'dog_bottom', setId: 'dog', slot: 'bottom', nameZh: '焦糖搖搖尾休閒褲', nameEn: 'Wagging Tail Pants' },
  { id: 'dog_socks', setId: 'dog', slot: 'socks', nameZh: '奶茶條紋暖暖襪', nameEn: 'Milk Tea Socks' },
  { id: 'dog_shoes', setId: 'dog', slot: 'shoes', nameZh: '毛絨狗掌室內拖鞋', nameEn: 'Puppy Paw Slippers' },

  { id: 'xmas_hat', setId: 'xmas', slot: 'hat', nameZh: '毛球紅白聖誕帽', nameEn: 'Santa Pom Hat' },
  { id: 'xmas_top', setId: 'xmas', slot: 'top', nameZh: '金鈴毛領聖誕外套', nameEn: 'Santa Bell Coat' },
  { id: 'xmas_bottom', setId: 'xmas', slot: 'bottom', nameZh: '森林綠毛邊聖誕長褲', nameEn: 'Green Fur-Trim Xmas Pants' },
  { id: 'xmas_socks', setId: 'xmas', slot: 'socks', nameZh: '紅白糖果聖誕襪', nameEn: 'Candy Cane Socks' },
  { id: 'xmas_shoes', setId: 'xmas', slot: 'shoes', nameZh: '毛邊深棕雪地靴', nameEn: 'Snow Fur Boots' },

  { id: 'cny_hat', setId: 'cny', slot: 'hat', nameZh: '金穗紅繡雙丸子頭飾', nameEn: 'Festive Bun Clips' },
  { id: 'cny_top', setId: 'cny', slot: 'top', nameZh: '醒獅金繡賀年唐裝', nameEn: 'Lion Dance Jacket' },
  { id: 'cny_bottom', setId: 'cny', slot: 'bottom', nameZh: '祥雲金邊紅長褲', nameEn: 'Lucky Cloud Pants' },
  { id: 'cny_socks', setId: 'cny', slot: 'socks', nameZh: '喜慶吉祥紅短襪', nameEn: 'Lucky Red Socks' },
  { id: 'cny_shoes', setId: 'cny', slot: 'shoes', nameZh: '金邊紅面繡花布鞋', nameEn: 'Embroidered Shoes' },
];

const GAME_ISLANDS = [
  { id: 'number_recognition', icon: '🔢', titleZh: '認數字', titleEn: 'Number Recognition', descZh: '認識 1–10 數字與數量配對', descEn: 'Learn numbers 1-10', badgeZh: '數字啟蒙', tiers: ['tier_3_4'] },
  { id: 'size_compare', icon: '🧸', titleZh: '大小比較', titleEn: 'Big & Small', descZh: '分辨大物件與小物件', descEn: 'Compare big vs small', badgeZh: '啟蒙感知', tiers: ['tier_3_4'] },
  { id: 'spatial_hide', icon: '🐱', titleZh: '空間躲貓貓', titleEn: 'Spatial Hide & Seek', descZh: '上面、下面與盒內位置', descEn: 'On, under & inside', badgeZh: '空間方位', tiers: ['tier_3_4'] },
  { id: 'more_less', icon: '🍎', titleZh: '多與少對比', titleEn: 'More or Less', descZh: '比較哪一碟水果數量較多', descEn: 'Compare quantities', badgeZh: '數量直覺', tiers: ['tier_3_4'] },
  { id: 'color_sort', icon: '🧺', titleZh: '顏色分類配對', titleEn: 'Color Sorting', descZh: '為水果配對相同顏色籃子', descEn: 'Match same colors', badgeZh: '邏輯分類', tiers: ['tier_3_4'] },
  { id: 'subitizing', icon: '🍓', titleZh: '瞬間識數森林', titleEn: 'Subitizing Forest', descZh: '快速辨認數量與數感', descEn: 'Instant dot counting', badgeZh: '數感啟蒙', tiers: ['tier_3_4', 'tier_5_6'] },
  { id: 'bridge_ten', icon: '🌉', titleZh: '合十積木斷橋', titleEn: 'Make-10 Bridge', descZh: '分拆組合與湊十練習', descEn: 'Split & build to 10', badgeZh: '加減湊十', tiers: ['tier_3_4', 'tier_5_6'] },
  { id: 'balance_scale', icon: '⚖️', titleZh: '物理邏輯天秤', titleEn: 'Logic Balance Scale', descZh: '等量平衡與圖形代換', descEn: 'Equation balance', badgeZh: '等號邏輯', tiers: ['tier_3_4', 'tier_5_6', 'tier_7_8'] },
  { id: 'spatial_workshop', icon: '🦋', titleZh: '空間拼砌工坊', titleEn: 'Spatial Workshop', descZh: '旋轉圖形、對稱與立體積木', descEn: 'Rotate, symmetry & 3D', badgeZh: '幾何空間', tiers: ['tier_3_4', 'tier_5_6', 'tier_7_8'] },
  { id: 'rhythm_train', icon: '🚂', titleZh: '節奏規律火車', titleEn: 'Rhythm Train', descZh: '節奏規律與積木階梯', descEn: 'Audio & number patterns', badgeZh: '規律推理', tiers: ['tier_3_4', 'tier_5_6', 'tier_7_8'] },
  { id: 'place_value', icon: '🧱', titleZh: '百十個位值積木', titleEn: 'Place Value Blocks', descZh: '十格條與個位積木運算', descEn: 'Tens & ones blocks', badgeZh: '進退位加減', tiers: ['tier_5_6', 'tier_7_8'] },
  { id: 'array_grid', icon: '🌻', titleZh: '面積方格陣乘除', titleEn: 'Array Mul & Div', descZh: '行列排列與乘除概念', descEn: 'Visual multiply & divide', badgeZh: '乘除原理', tiers: ['tier_7_8'] },
  { id: 'creator_treehouse', icon: '🎨', titleZh: '小小出題家樹屋', titleEn: 'Creator Treehouse', descZh: '自設數學題目考驗家長', descEn: 'Design puzzles for parents', badgeZh: '創造者模式', tiers: ['tier_3_4', 'tier_5_6', 'tier_7_8'] },
];

// ==========================================
// 2. AUDIO & CANTONESE VOICE ENGINE
// ==========================================
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
const getTodayStr = () => new Date().toISOString().slice(0, 10);

class SoundFX {
  constructor() {
    this.ctx = null;
  }
  ensureCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }
  playTone(freq, type = 'sine', duration = 0.15, delay = 0, vol = 0.22) {
    try {
      this.ensureCtx();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
      gain.gain.setValueAtTime(vol, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + duration);
    } catch {}
  }
  playClick() {
    this.playTone(520, 'sine', 0.08, 0, 0.15);
  }
  playCorrect() {
    this.playTone(523.25, 'triangle', 0.14, 0, 0.25);
    this.playTone(659.25, 'triangle', 0.14, 0.1, 0.25);
    this.playTone(783.99, 'triangle', 0.25, 0.2, 0.28);
  }
  playWrong() {
    this.playTone(260, 'sine', 0.18, 0, 0.18);
    this.playTone(220, 'sine', 0.22, 0.14, 0.18);
  }
  playGachaSpin() {
    [330, 392, 440, 494, 523, 587, 659].forEach((f, i) =>
      this.playTone(f, 'triangle', 0.1, i * 0.08, 0.2)
    );
  }
  playGachaPop() {
    this.playTone(587.33, 'triangle', 0.15, 0, 0.28);
    this.playTone(880, 'triangle', 0.35, 0.12, 0.3);
  }
  playInstrument(kind) {
    if (kind === 'dong') this.playTone(150, 'sine', 0.22, 0, 0.35);
    else if (kind === 'pa') this.playTone(420, 'square', 0.12, 0, 0.2);
    else this.playTone(987.77, 'sine', 0.28, 0, 0.25);
  }
}
const soundFX = new SoundFX();

const getCantoneseVoices = (voices) => {
  if (!voices || voices.length === 0) return [];
  const hk = voices.filter((v) => {
    const l = (v.lang || '').toLowerCase();
    const n = (v.name || '').toLowerCase();
    return (
      l.includes('hk') ||
      l.includes('yue') ||
      n.includes('cantonese') ||
      n.includes('hong kong') ||
      n.includes('粵語') ||
      n.includes('廣東')
    );
  });
  return [...hk].sort((a, b) => {
    const score = (v) => {
      const n = (v.name || '').toLowerCase();
      let s = 0;
      if (/hiugaai|hiumaan|sin-?ji|tracy|曉佳|曉曼|善怡/.test(n)) s += 100;
      if (/natural|neural|google|online/.test(n)) s += 50;
      if (/female|女/.test(n)) s += 30;
      return s;
    };
    return score(b) - score(a);
  });
};

const speakText = (text, lang, enabled, selectedVoiceURI, voicesList) => {
  if (!enabled || typeof window === 'undefined' || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voices =
      voicesList && voicesList.length > 0 ? voicesList : window.speechSynthesis.getVoices();
    if (lang === 'zh-HK') {
      const yueVoices = getCantoneseVoices(voices);
      const chosen = yueVoices.find((v) => v.voiceURI === selectedVoiceURI) || yueVoices[0];
      if (chosen) {
        utter.voice = chosen;
        utter.lang = chosen.lang || 'zh-HK';
      } else {
        utter.lang = 'zh-HK';
      }
    } else {
      const enVoice = voices.find((v) => (v.lang || '').toLowerCase().startsWith('en'));
      if (enVoice) utter.voice = enVoice;
      utter.lang = 'en-US';
    }
    utter.rate = 0.94;
    utter.pitch = 1.02;
    window.speechSynthesis.speak(utter);
  } catch {}
};

// ==========================================
// 3. QUESTION GENERATOR ENGINE (100% RANDOMIZED + WRITTEN STYLE + SMART HINTS)
// ==========================================
const buildOptions = (answer, minVal = 1, maxVal = 20) => {
  const set = new Set([answer]);
  let guard = 0;
  while (set.size < 4 && guard < 60) {
    guard++;
    const delta = randInt(-3, 4);
    const cand = answer + (delta === 0 ? 2 : delta);
    if (cand >= minVal && cand <= maxVal) set.add(cand);
  }
  while (set.size < 4) set.add(answer + set.size);
  return shuffle(Array.from(set));
};

const generateSingleQuestion = (index, ageTier, enabledOps, forcedWidget = null) => {
  const activeOps = Object.entries(enabledOps)
    .filter(([, on]) => on)
    .map(([op]) => op);
  const ops = activeOps.length > 0 ? activeOps : ['add'];
  let widgetType = forcedWidget;
  if (!widgetType) {
    if (ageTier === 'tier_3_4') {
      widgetType = shuffle([
        'number_recognition',
        'size_compare',
        'spatial_hide',
        'more_less',
        'color_sort',
        'subitizing',
        'bridge_ten',
        'balance_scale',
      ])[0];
    } else if (ageTier === 'tier_5_6') {
      widgetType = shuffle([
        'bridge_ten',
        'balance_scale',
        'place_value',
        'spatial_workshop',
        'rhythm_train',
      ])[0];
    } else {
      const pool = ['place_value', 'balance_scale', 'spatial_workshop', 'rhythm_train'];
      if (ops.includes('mul') || ops.includes('div')) pool.push('array_grid', 'array_grid');
      widgetType = shuffle(pool)[0];
    }
  }

  if (widgetType === 'number_recognition') {
    const targetNum = randInt(1, 10);
    const options = buildOptions(targetNum, 1, 10);
    const zhNumWords = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
    const mode = Math.random() > 0.5 ? 'listen' : 'count';

    if (mode === 'listen') {
      return {
        id: `q_${Date.now()}_${index}_${Math.random()}`,
        index,
        op: 'add',
        widgetType,
        promptZh: '請聆聽語音，選出正確的數字。',
        speechZh: `請撳出數字 ${targetNum}！`,
        promptEn: 'Listen carefully and tap the right number!',
        speechEn: `Please tap the number ${targetNum}!`,
        hintZh: `提示：可點擊大喇叭再聽一次，也可以數數看下方共有 ${targetNum} 粒圓點（中文寫作「${zhNumWords[targetNum]}」）。`,
        hintEn: `Hint: Tap the big speaker to listen again, or count the ${targetNum} dots below.`,
        parentTipZh: '家長伴玩：可與小朋友一同唸出這個數字，並用手指比出相同數量，加深數字讀音與外形的連結。',
        parentTipEn: 'Parent Tip: Say the number aloud together and show the same count on your fingers!',
        payload: {
          mode: 'listen',
          targetNum,
          zhWord: zhNumWords[targetNum],
          listenSpeechZh: `數字 ${targetNum}！請撳出數字 ${targetNum}！`,
          listenSpeechEn: `Number ${targetNum}! Please tap the number ${targetNum}!`,
          options,
          answer: targetNum,
        },
        attempts: 0,
        isCorrect: false,
      };
    }

    const forestItems = [
      { emoji: '🍎', zh: '蘋果', speechZh: '蘋果', en: 'apples' },
      { emoji: '🍓', zh: '士多啤梨', speechZh: '士多啤梨', en: 'strawberries' },
      { emoji: '🍌', zh: '香蕉', speechZh: '香蕉', en: 'bananas' },
      { emoji: '🍊', zh: '橙', speechZh: '橙', en: 'oranges' },
      { emoji: '🍄', zh: '蘑菇', speechZh: '蘑菇', en: 'mushrooms' },
      { emoji: '🌸', zh: '小花', speechZh: '花仔', en: 'flowers' },
      { emoji: '🦋', zh: '蝴蝶', speechZh: '蝴蝶', en: 'butterflies' },
      { emoji: '🌰', zh: '橡果', speechZh: '橡果', en: 'acorns' },
    ];
    const item = forestItems[randInt(0, forestItems.length - 1)];

    return {
      id: `q_${Date.now()}_${index}_${Math.random()}`,
      index,
      op: 'add',
      widgetType,
      promptZh: `請數一數圖中有多少個${item.zh}，並選出正確的數字。`,
      speechZh: `一齊數吓有幾多個${item.speechZh}啦！數完撳出正確嘅數字！`,
      promptEn: `Count the ${item.en} and tap the matching number!`,
      speechEn: `Let's count how many ${item.en} there are, then tap the matching number!`,
      hintZh: `提示：用手指逐個點數圖中的${item.zh}，從 1 開始慢慢數到最後一個（答案寫作「${zhNumWords[targetNum]}」）。`,
      hintEn: `Hint: Tap and count each one slowly from 1 to the last one.`,
      parentTipZh: '家長伴玩：鼓勵小朋友用手指逐個點著圖案大聲數「1、2、3……」，數完後再對應下方的數字卡片。',
      parentTipEn: 'Parent Tip: Point and count each picture aloud ("1, 2, 3...") before tapping the number card!',
      payload: {
        mode: 'count',
        targetNum,
        emoji: item.emoji,
        itemZh: item.zh,
        itemEn: item.en,
        options,
        answer: targetNum,
      },
      attempts: 0,
      isCorrect: false,
    };
  }

  if (widgetType === 'size_compare') {
    const items = [
      { emoji: '🧸', zh: '熊仔', en: 'bear' },
      { emoji: '⚽', zh: '足球', en: 'football' },
      { emoji: '🎈', zh: '氣球', en: 'balloon' },
    ];
    const item = items[randInt(0, items.length - 1)];
    const askBig = Math.random() > 0.5;
    return {
      id: `q_${Date.now()}_${index}_${Math.random()}`,
      index,
      op: 'add',
      widgetType,
      promptZh: askBig ? `請選出較「大」的${item.zh}。` : `請選出較「小」的${item.zh}。`,
      speechZh: askBig ? `請搵出大大個嘅${item.zh}！` : `請搵出細細個嘅${item.zh}！`,
      promptEn: askBig ? `Tap the BIG ${item.en}!` : `Tap the SMALL ${item.en}!`,
      hintZh: askBig
        ? '提示：比較兩個圖案的大小，體積較大的是較大的物件。'
        : '提示：比較兩個圖案的大小，體積較小的是較小的物件。',
      hintEn: askBig
        ? 'Hint: Compare both sizes and pick the larger one.'
        : 'Hint: Compare both sizes and pick the smaller one.',
      parentTipZh: '家長伴玩：可與小朋友一同張開雙手表示「大」，合攏手指表示「小」，加深大小概念。',
      parentTipEn: 'Parent Tip: Stretch arms wide for "Big" and pinch fingers for "Small"!',
      payload: {
        emoji: item.emoji,
        askBig,
        bigOnLeft: Math.random() > 0.5,
        answer: askBig ? 'big' : 'small',
      },
      attempts: 0,
      isCorrect: false,
    };
  }

  if (widgetType === 'spatial_hide') {
    const targets = [
      { id: 'on', labelZh: '木頭上面', speechZh: '木頭上面', labelEn: 'On the log' },
      { id: 'under', labelZh: '荷葉下面', speechZh: '荷葉下面', labelEn: 'Under the leaf' },
      { id: 'in', labelZh: '盒內', speechZh: '盒入面', labelEn: 'Inside the box' },
    ];
    const target = targets[randInt(0, 2)];
    return {
      id: `q_${Date.now()}_${index}_${Math.random()}`,
      index,
      op: 'add',
      widgetType,
      promptZh: `小貓在什麼位置？請選出「${target.labelZh}」的圖片。`,
      speechZh: `小貓匿埋喺邊度？搵出「${target.speechZh}」嘅貓咪！`,
      promptEn: `Where is kitty hiding? Find the kitty ${target.labelEn.toLowerCase()}!`,
      hintZh: `提示：留意小貓與其他物件的上下或內外位置（${target.labelZh}）。`,
      hintEn: `Hint: Look closely at where the kitty is (${target.labelEn}).`,
      parentTipZh: '家長伴玩：可用日常玩具與杯子示範「上面、下面、入面」，建立方位詞彙。',
      parentTipEn: 'Parent Tip: Play hide-and-seek with a cup and toy using "in, on, under"!',
      payload: { answer: target.id, scenes: shuffle(targets) },
      attempts: 0,
      isCorrect: false,
    };
  }

  if (widgetType === 'more_less') {
    const fruits = ['🍎', '🍓', '🍌', '🍊', '🍇', '🍑', '🍐'];
    const fruit = fruits[randInt(0, fruits.length - 1)];
    const askMore = Math.random() > 0.5;
    const moreLeft = Math.random() > 0.5;
    const fewCount = randInt(1, 2);
    const manyCount = randInt(fewCount + 4, 9);
    const ansSide = (askMore && moreLeft) || (!askMore && !moreLeft) ? 'left' : 'right';
    const ansCount = ansSide === 'left' ? (moreLeft ? manyCount : fewCount) : moreLeft ? fewCount : manyCount;
    return {
      id: `q_${Date.now()}_${index}_${Math.random()}`,
      index,
      op: 'add',
      widgetType,
      promptZh: askMore ? '哪一碟的水果數量較「多」？請點選該碟。' : '哪一碟的水果數量較「少」？請點選該碟。',
      speechZh: askMore ? '邊隻碟有好多生果？撳佢啦！' : '邊隻碟得少少生果？撳佢啦！',
      promptEn: askMore ? 'Which plate has MORE fruits?' : 'Which plate has FEWER fruits?',
      hintZh: `提示：逐一數算左右兩碟的水果數量，${askMore ? '數量較多' : '數量較少'}的一邊共有 ${ansCount} 個。`,
      hintEn: `Hint: Count each plate; the ${askMore ? 'larger' : 'smaller'} side has ${ansCount}.`,
      parentTipZh: '家長伴玩：可抓一把積木與一粒積木作對比，讓小朋友感受「多」與「少」。',
      parentTipEn: 'Parent Tip: Compare a handful of blocks vs one block!',
      payload: {
        fruit,
        leftCount: moreLeft ? manyCount : fewCount,
        rightCount: moreLeft ? fewCount : manyCount,
        answer: ansSide,
      },
      attempts: 0,
      isCorrect: false,
    };
  }

  if (widgetType === 'color_sort') {
    const colorNameMap = { red: '紅色', yellow: '黃色', blue: '藍色' };
    const items = [
      { emoji: '🍎', color: 'red' },
      { emoji: '🍓', color: 'red' },
      { emoji: '🍌', color: 'yellow' },
      { emoji: '🍋', color: 'yellow' },
      { emoji: '🫐', color: 'blue' },
      { emoji: '🐳', color: 'blue' },
    ];
    const picked = items[randInt(0, items.length - 1)];
    return {
      id: `q_${Date.now()}_${index}_${Math.random()}`,
      index,
      op: 'add',
      widgetType,
      promptZh: '請為圖中物件配對「相同顏色」的籃子。',
      speechZh: '幫呢個圖案搵返同顏色嘅籃仔啦！',
      promptEn: 'Match this item to the basket of the SAME color!',
      hintZh: `提示：圖中物件屬於${colorNameMap[picked.color]}，請選擇對應顏色的籃子。`,
      hintEn: `Hint: Match the ${picked.color} color basket.`,
      parentTipZh: '家長伴玩：可在家中尋找與畫面同色的物品進行顏色分類遊戲。',
      parentTipEn: 'Parent Tip: Find a toy or shirt at home with the exact same color!',
      payload: {
        emoji: picked.emoji,
        answer: picked.color,
        baskets: [
          { id: 'yellow', labelZh: '黃色籃子', labelEn: 'Yellow', bg: '#FFF6D6', border: '#F4C063' },
          { id: 'blue', labelZh: '藍色籃子', labelEn: 'Blue', bg: '#E3F2FD', border: '#64B5F6' },
          { id: 'red', labelZh: '紅色籃子', labelEn: 'Red', bg: '#FFEBEE', border: '#E57373' },
        ],
      },
      attempts: 0,
      isCorrect: false,
    };
  }

  if (widgetType === 'subitizing') {
    const maxDots = ageTier === 'tier_3_4' ? 5 : 9;
    const count = randInt(2, maxDots);
    const fruit = ['🍓', '🍎', '🍊', '🍇'][randInt(0, 3)];
    return {
      id: `q_${Date.now()}_${index}_${Math.random()}`,
      index,
      op: 'add',
      widgetType,
      promptZh: '請數一數圖中共有多少個水果，並選擇正確數字。',
      speechZh: '快啲睇清楚有幾多粒果實！一陣樹葉會遮住㗎！',
      promptEn: 'Count the fruits and pick the right number!',
      hintZh: `提示：可按「再看一次」重新顯示水果，再逐一數出總數（答案介乎 ${Math.max(1, count - 1)} 至 ${count + 1}）。`,
      hintEn: `Hint: Tap Look Again to recount carefully (around ${count}).`,
      payload: { count, fruit, answer: count, options: buildOptions(count, 1, 10) },
      attempts: 0,
      isCorrect: false,
    };
  }

  if (widgetType === 'bridge_ten') {
    const isSplit = ageTier !== 'tier_3_4' && Math.random() > 0.55;
    if (isSplit) {
      const total = randInt(6, 10);
      const partA = randInt(2, total - 2);
      return {
        id: `q_${Date.now()}_${index}_${Math.random()}`,
        index,
        op: 'sub',
        widgetType,
        promptZh: `請在積木間點擊剪刀 ✂️，將總數 ${total} 分拆成 ${partA} 和 ${total - partA}。`,
        speechZh: `用手指切開呢條長積木，分成 ${partA} 同 ${total - partA} 兩份！`,
        promptEn: `Tap ✂️ to split ${total} into ${partA} and ${total - partA}!`,
        hintZh: `提示：由左邊第 1 格數起，數到第 ${partA} 格右邊的位置就是分拆點。`,
        hintEn: `Hint: Count ${partA} blocks from the left to find the cut position.`,
        payload: { mode: 'split', total, partA, partB: total - partA, answer: partA },
        attempts: 0,
        isCorrect: false,
      };
    }
    const total = ageTier === 'tier_3_4' ? 6 : 10;
    const startVal = randInt(2, total - 1);
    const answer = total - startVal;
    const pool = new Set([answer, 1, 2, 3, 4, 5, 6]);
    const options = Array.from(pool)
      .filter((n) => n < total)
      .slice(0, 5)
      .sort((a, b) => a - b);
    return {
      id: `q_${Date.now()}_${index}_${Math.random()}`,
      index,
      op: 'add',
      widgetType,
      promptZh: `斷橋已有 ${startVal} 格，還需要多少格才能湊成 ${total}？`,
      speechZh: `斷橋有缺口！已經有 ${startVal} 格，仲差幾多格先夠 ${total}？`,
      promptEn: `Bridge has ${startVal}. How many more to make ${total}?`,
      hintZh: `提示：由 ${startVal} 向上數到 ${total}，看看一共數了多少步（${total} − ${startVal} = ${answer}）。`,
      hintEn: `Hint: Count up from ${startVal} to ${total} (${total} − ${startVal}).`,
      payload: { mode: 'build', total, startVal, answer, options },
      attempts: 0,
      isCorrect: false,
    };
  }

  if (widgetType === 'balance_scale') {
    if (ageTier === 'tier_7_8' && Math.random() > 0.45) {
      const fruitVal = randInt(2, 4);
      const knownLeft = randInt(2, 4);
      const knownRight = randInt(1, Math.min(3, fruitVal + knownLeft - 1));
      const answer = fruitVal + knownLeft - knownRight;
      const startOpt = Math.max(1, answer - 5);
      const options = Array.from({ length: 6 }, (_, i) => startOpt + i);
      return {
        id: `q_${Date.now()}_${index}_${Math.random()}`,
        index,
        op: 'add',
        widgetType,
        promptZh: '根據提示數值計算左盤總和，再選出使天秤平衡的數字。',
        speechZh: '睇下提示牌，幫天秤左右兩邊變得一樣重！',
        promptEn: 'Use the fruit value to balance both sides of the scale!',
        hintZh: `提示：左盤總數為 ${fruitVal} + ${knownLeft} = ${fruitVal + knownLeft}；右盤已有 ${knownRight}，需要加上 ${answer}。`,
        hintEn: `Hint: Left side is ${fruitVal + knownLeft}. Right has ${knownRight}, so add ${answer}.`,
        payload: {
          mode: 'mystery',
          fruitEmoji: '🍍',
          fruitVal,
          leftItems: [
            { type: 'fruit', emoji: '🍍', value: fruitVal },
            { type: 'num', value: knownLeft },
          ],
          rightItems: [{ type: 'num', value: knownRight }],
          answer,
          options,
        },
        attempts: 0,
        isCorrect: false,
      };
    }
    if (ageTier === 'tier_3_4') {
      const target = randInt(2, 6);
      return {
        id: `q_${Date.now()}_${index}_${Math.random()}`,
        index,
        op: 'add',
        widgetType,
        promptZh: '請在右盤選擇合適的積木，使天秤左右兩邊保持平衡。',
        speechZh: '左邊重咗！放積木去右邊，令天秤變得平平穩穩！',
        promptEn: 'Pick a block on the right to balance the scale!',
        hintZh: `提示：左盤數值是 ${target}，右盤也需要放 ${target} 才會平衡。`,
        hintEn: `Hint: Left side is ${target}, so pick ${target} to balance.`,
        payload: {
          mode: 'basic',
          leftItems: [{ type: 'num', value: target }],
          rightItems: [],
          answer: target,
          options: [1, 2, 3, 4, 5, 6],
        },
        attempts: 0,
        isCorrect: false,
      };
    }
    const a = randInt(2, 4);
    const b = randInt(3, 5);
    const c = randInt(1, Math.min(3, a + b - 1));
    const answer = a + b - c;
    const startOpt = Math.max(1, answer - 5);
    const options = Array.from({ length: 6 }, (_, i) => startOpt + i);
    return {
      id: `q_${Date.now()}_${index}_${Math.random()}`,
      index,
      op: 'sub',
      widgetType,
      promptZh: `右盤已有 ${c}，需加上多少才與左盤（${a} + ${b}）相等？`,
      speechZh: `右邊已經有 ${c}，仲要放幾多先同左邊一樣重？`,
      promptEn: `Right has ${c}. How much more to match ${a} + ${b}?`,
      hintZh: `提示：左盤總和是 ${a + b}，先用 ${a + b} 減去已有的 ${c}，得出 ${answer}。`,
      hintEn: `Hint: Left sum is ${a + b}; ${a + b} − ${c} = ${answer}.`,
      payload: {
        mode: 'equation',
        leftItems: [
          { type: 'num', value: a },
          { type: 'num', value: b },
        ],
        rightItems: [{ type: 'num', value: c }],
        answer,
        options,
      },
      attempts: 0,
      isCorrect: false,
    };
  }

  if (widgetType === 'spatial_workshop') {
    const mode = ageTier === 'tier_3_4' ? 'rotate' : ageTier === 'tier_5_6' ? 'symmetry' : 'cubes';
    if (mode === 'rotate') {
      const targetAngle = [90, 180, 270][randInt(0, 2)];
      return {
        id: `q_${Date.now()}_${index}_${Math.random()}`,
        index,
        op: 'add',
        widgetType,
        promptZh: '請旋轉三角形至符合右方剪影的方向，再放入剪影中。',
        speechZh: '撳「轉一轉」把積木轉啱方向，放落去森林剪影！',
        promptEn: 'Rotate the triangle to match the silhouette!',
        hintZh: `提示：每次按「轉一轉」順時針轉 90°，目標角度為 ${targetAngle}°。`,
        hintEn: `Hint: Each tap rotates 90° clockwise; target is ${targetAngle}°.`,
        payload: { mode: 'rotate', targetAngle, answer: targetAngle },
        attempts: 0,
        isCorrect: false,
      };
    }
    if (mode === 'symmetry') {
      const gems = ['🌸', '🍃', '🔶'];
      const leftGrid = Array.from({ length: 4 }, () => Array(3).fill(null));
      const allCells = [];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 3; c++) allCells.push([r, c]);
      }
      const gemCount = randInt(3, 5);
      const chosenCells = shuffle(allCells).slice(0, gemCount);
      chosenCells.forEach(([r, c], idx) => {
        leftGrid[r][c] = idx < 2 ? gems[idx] : gems[randInt(0, gems.length - 1)];
      });
      return {
        id: `q_${Date.now()}_${index}_${Math.random()}`,
        index,
        op: 'add',
        widgetType,
        promptZh: '請在右翼擺放與左翼成「鏡像對稱」的圖案，完成後按摺疊檢查。',
        speechZh: '幫蝴蝶右邊翅膀貼上鏡像對稱嘅寶石，貼完撳摺埋對比！',
        promptEn: 'Place mirror-symmetric gems on the right butterfly wing!',
        hintZh: '提示：以中間虛線為軸，左邊最靠近中線的一格，對應右邊最靠近中線的一格。',
        hintEn: 'Hint: Mirror across the center dashed line, like folding paper in half.',
        payload: { mode: 'symmetry', leftGrid, gems, answer: 'symmetry_ok' },
        attempts: 0,
        isCorrect: false,
      };
    }
    const baseMandatory = [
      [0, 0],
      [1, 0],
      [0, 1],
    ];
    const baseOptional = shuffle([
      [1, 1],
      [2, 0],
      [2, 1],
    ]).slice(0, randInt(1, 2));
    const bottomCoords = [...baseMandatory, ...baseOptional];
    const topCount = randInt(1, Math.min(3, bottomCoords.length - 1));
    const topCoords = shuffle(bottomCoords).slice(0, topCount);
    const cubes = [
      ...bottomCoords.map(([x, y]) => [x, y, 0]),
      ...topCoords.map(([x, y]) => [x, y, 1]),
    ];
    const total = cubes.length;
    return {
      id: `q_${Date.now()}_${index}_${Math.random()}`,
      index,
      op: 'add',
      widgetType,
      promptZh: '請計算圖中共有多少粒正方體（包括底層被遮擋的積木）。',
      speechZh: '小心睇清楚底層收埋咗嘅積木！總共有幾多粒正方體？',
      promptEn: 'Count all cubes including hidden ones at the bottom!',
      hintZh: `提示：可按「分層透視看清楚」分開底層（${bottomCoords.length} 粒）與上層（${topCoords.length} 粒）點算。`,
      hintEn: `Hint: Use X-Ray Layers to see bottom (${bottomCoords.length}) and top (${topCoords.length}).`,
      payload: {
        mode: 'cubes',
        cubes,
        bottomCount: bottomCoords.length,
        topCount: topCoords.length,
        answer: total,
        options: buildOptions(total, 3, 10),
      },
      attempts: 0,
      isCorrect: false,
    };
  }

  if (widgetType === 'rhythm_train') {
    if (ageTier === 'tier_7_8') {
      const start = randInt(1, 2);
      const step = randInt(1, 2);
      const cols = [start, start + step, start + step * 2];
      const answer = start + step * 3;
      return {
        id: `q_${Date.now()}_${index}_${Math.random()}`,
        index,
        op: 'add',
        widgetType,
        promptZh: '觀察積木階梯的高度變化規律，選出下一級應有的數量。',
        speechZh: '每級積木樓梯都按規律長高緊！下一級有幾高？',
        promptEn: 'The block stairs grow in a pattern! How tall is the next step?',
        hintZh: `提示：相鄰階梯相差 +${step} 粒積木，現時最後一級為 ${cols[cols.length - 1]} 粒。`,
        hintEn: `Hint: Each step adds +${step} block(s) from ${cols[cols.length - 1]}.`,
        payload: { mode: 'stairs', cols, answer, options: buildOptions(answer, 2, 10) },
        attempts: 0,
        isCorrect: false,
      };
    }
    const instMap = {
      dong: { id: 'dong', emoji: '🥁', labelZh: '咚', bg: '#FFE6C7', border: '#E5A95C' },
      pa: { id: 'pa', emoji: '👏', labelZh: '啪', bg: '#DDF2E4', border: '#6EA37B' },
      ding: { id: 'ding', emoji: '🔔', labelZh: '叮', bg: '#FADCE6', border: '#D47A96' },
    };
    const [A, B, C] = shuffle(['dong', 'pa', 'ding']);
    if (ageTier === 'tier_3_4') {
      const fullSeq = Math.random() > 0.3 ? [A, B, A, B, A, B] : [A, A, B, B, A, A];
      const missingIdx = randInt(4, 5);
      const answer = fullSeq[missingIdx];
      const sequence = fullSeq.map((item, idx) => (idx === missingIdx ? null : item));
      return {
        id: `q_${Date.now()}_${index}_${Math.random()}`,
        index,
        op: 'add',
        widgetType,
        promptZh: '觀察前方車廂的排列規律，選出問號處應填補的樂器。',
        speechZh: `聽下火車樂器節奏（${instMap[A].labelZh}／${instMap[B].labelZh}）！漏咗嗰卡車廂應該放邊個？`,
        promptEn: 'Listen to the rhythm! Which instrument goes in the missing carriage?',
        hintZh: '提示：先找出前面重複出現的節奏組合，再推算空格位置。',
        hintEn: 'Hint: Find the repeating rhythm pattern from the earlier carriages.',
        payload: {
          mode: 'train',
          sequence,
          answer,
          choices: shuffle([instMap[A], instMap[B]]),
          instMap,
        },
        attempts: 0,
        isCorrect: false,
      };
    }
    const patternType = randInt(0, 2);
    const fullSeq =
      patternType === 0
        ? [A, B, C, A, B, C]
        : patternType === 1
        ? [A, B, B, A, B, B]
        : [A, A, B, A, A, B];
    const missingIdx = randInt(3, 5);
    const answer = fullSeq[missingIdx];
    const sequence = fullSeq.map((item, idx) => (idx === missingIdx ? null : item));
    return {
      id: `q_${Date.now()}_${index}_${Math.random()}`,
      index,
      op: 'add',
      widgetType,
      promptZh: '找出車廂排列的規律，選出正確的樂器填補空缺。',
      speechZh: '中間漏咗一卡車廂！補啱樂器令音樂火車順暢開出！',
      promptEn: 'A carriage is missing! Pick the right instrument to complete the pattern!',
      hintZh: '提示：把整組節奏分組對照，看看哪一個樂器出現在相同位置。',
      hintEn: 'Hint: Compare groups of carriages to see which instrument repeats.',
      payload: {
        mode: 'train',
        sequence,
        answer,
        choices: shuffle([instMap.ding, instMap.pa, instMap.dong]),
        instMap,
      },
      attempts: 0,
      isCorrect: false,
    };
  }

  if (widgetType === 'place_value') {
    const canSub = ops.includes('sub');
    const isSub = canSub && (!ops.includes('add') || Math.random() > 0.5);
    const maxNum = ageTier === 'tier_5_6' ? 20 : 45;
    const a = randInt(11, maxNum);
    const b = randInt(3, isSub ? a - 2 : 15);
    const answer = isSub ? a - b : a + b;
    return {
      id: `q_${Date.now()}_${index}_${Math.random()}`,
      index,
      op: isSub ? 'sub' : 'add',
      widgetType,
      promptZh: `請計算 ${a} ${isSub ? '−' : '+'} ${b} 的結果，並選出正確答案。`,
      speechZh: `數一數十格條同小方塊：${a} ${isSub ? '減' : '加'} ${b} 等於幾多？`,
      promptEn: `Count the tens rods and ones cubes: ${a} ${isSub ? '−' : '+'} ${b} = ?`,
      hintZh: `提示：每條長積木代表 10，每粒小方塊代表 1；先處理十位與個位再計算。`,
      hintEn: `Hint: Each rod = 10 and each small cube = 1. Calculate ${a} ${isSub ? '−' : '+'} ${b}.`,
      payload: {
        a,
        b,
        opSymbol: isSub ? '−' : '+',
        answer,
        options: buildOptions(answer, 2, 65),
      },
      attempts: 0,
      isCorrect: false,
    };
  }

  const canDiv = ops.includes('div');
  const isDiv = canDiv && (!ops.includes('mul') || Math.random() > 0.5);
  const rows = randInt(2, 5);
  const cols = randInt(2, 6);
  const total = rows * cols;
  const answer = isDiv ? cols : total;
  return {
    id: `q_${Date.now()}_${index}_${Math.random()}`,
    index,
    op: isDiv ? 'div' : 'mul',
    widgetType: 'array_grid',
    promptZh: isDiv
      ? `將 ${total} 粒方塊平均分成 ${rows} 排，每排有多少粒？`
      : `計算 ${rows} 排 × ${cols} 列的方格陣共有多少格。`,
    speechZh: isDiv
      ? `把 ${total} 粒方塊平均分成 ${rows} 排，每排有幾多粒？`
      : `睇下呢個 ${rows} 排乘 ${cols} 列嘅方格陣，總共有幾多格？`,
    promptEn: isDiv
      ? `Divide ${total} blocks equally into ${rows} rows. How many in each row?`
      : `How many squares in a ${rows} × ${cols} array grid?`,
    hintZh: isDiv
      ? `提示：把 ${total} 粒方塊平均分入 ${rows} 排，數一數其中一排有幾多粒。`
      : `提示：每排有 ${cols} 格，共有 ${rows} 排，可用加法或乘法計算總數。`,
    hintEn: isDiv
      ? `Hint: Share ${total} equally into ${rows} rows and count one row.`
      : `Hint: ${rows} rows with ${cols} squares in each row.`,
    payload: {
      mode: isDiv ? 'div' : 'mul',
      rows,
      cols,
      total,
      answer,
      options: buildOptions(answer, 2, 36),
    },
    attempts: 0,
    isCorrect: false,
  };
};

const generateDailyQuestions = (ageTier, enabledOps) =>
  Array.from({ length: 10 }, (_, idx) => generateSingleQuestion(idx + 1, ageTier, enabledOps));

// ==========================================
// 4. SAVE / LOAD HELPERS
// ==========================================
const createInitialSave = () => {
  const defaultOps = { add: true, sub: true, mul: true, div: true };
  return {
    version: 2,
    profile: {
      nickname: '小小數感家',
      gender: 'boy',
      ageTier: 'tier_5_6',
      language: 'zh-HK',
      soundEnabled: true,
      selectedVoiceURI: '',
      enabledOps: defaultOps,
      dailyTimeLimitMin: 15,
    },
    economy: {
      gachaCoins: 1,
      starFragments: 0,
      totalPulls: 0,
      streakDays: 1,
      lastCompletedDate: null,
      creatorWins: 0,
    },
    dailyChallenge: {
      date: getTodayStr(),
      currentIndex: 0,
      questions: generateDailyQuestions('tier_5_6', defaultOps),
      isCompleted: false,
      rewardClaimed: false,
    },
    wardrobe: {
      equipped: { hat: null, top: null, bottom: null, socks: null, shoes: null },
      ownedIds: [],
    },
    learningStats: { recentHistory: [] },
  };
};

const loadSave = () => {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createInitialSave();
    const parsed = JSON.parse(raw);
    const today = getTodayStr();
    if (parsed.dailyChallenge?.date !== today) {
      parsed.dailyChallenge = {
        date: today,
        currentIndex: 0,
        questions: generateDailyQuestions(parsed.profile.ageTier, parsed.profile.enabledOps),
        isCompleted: false,
        rewardClaimed: false,
      };
    }
    return parsed;
  } catch {
    return createInitialSave();
  }
};

// ==========================================
// 5. PAPER-DOLL CHARACTER AVATAR (AUTO-LOAD PNG + FALLBACK SVG)
// ==========================================
const getAssetUrl = (key) => {
  if (key === 'char_base') return '/assets/wardrobe/base/char_base.png';
  if (key === 'char_base_girl') return '/assets/wardrobe/base/char_base_girl.png';
  const setId = key.split('_')[0];
  return `/assets/wardrobe/${setId}/${key}.png`;
};

const CharacterAvatar = ({
  equipped = {},
  customImages = {},
  gender = 'boy',
  size = 240,
  headOnly = false,
  bounce = false,
  onClick,
}) => {
  const [failedAssets, setFailedAssets] = useState({});

  const markAssetFailed = useCallback((key) => {
    setFailedAssets((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  }, []);

  const baseKey = gender === 'girl' ? 'char_base_girl' : 'char_base';
  const baseSrc = customImages[baseKey] || (!failedAssets[baseKey] ? getAssetUrl(baseKey) : null);

  const renderSlotSvg = (slot) => {
    const itemId = equipped[slot];
    if (!itemId) return null;

    const itemSrc = customImages[itemId] || (!failedAssets[itemId] ? getAssetUrl(itemId) : null);
    if (itemSrc) {
      return (
        <img
          src={itemSrc}
          alt={itemId}
          onError={() => {
            if (!customImages[itemId]) markAssetFailed(itemId);
          }}
          className="absolute inset-0 w-full h-full object-contain pointer-events-none"
        />
      );
    }

    const setId = itemId.split('_')[0];
    return (
      <svg
        viewBox="0 0 240 240"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {slot === 'socks' && (
          <g stroke="#5C4B3B" strokeWidth="2.6" strokeLinejoin="round">
            {setId === 'dino' && (
              <>
                <path d="M98 182 L112 182 L112 204 Q112 213 102 214 L92 214 Q86 212 89 205 L98 197 Z" fill="#E6F0B4" />
                <path d="M128 182 L142 182 L142 197 L151 205 Q154 212 148 214 L138 214 Q128 213 128 204 Z" fill="#E6F0B4" />
                <circle cx="105" cy="193" r="2" fill="#6E9962" stroke="none" />
                <circle cx="135" cy="193" r="2" fill="#6E9962" stroke="none" />
              </>
            )}
            {setId === 'sport' && (
              <>
                <path d="M98 182 L112 182 L112 204 Q112 213 102 214 L92 214 Q86 212 89 205 L98 197 Z" fill="#FFFFFF" />
                <path d="M128 182 L142 182 L142 197 L151 205 Q154 212 148 214 L138 214 Q128 213 128 204 Z" fill="#FFFFFF" />
                <line x1="99" y1="188" x2="111" y2="188" stroke="#E06A6A" strokeWidth="2.5" />
                <line x1="129" y1="188" x2="141" y2="188" stroke="#E06A6A" strokeWidth="2.5" />
              </>
            )}
            {setId === 'cat' && (
              <>
                <path d="M98 182 L112 182 L112 204 Q112 213 102 214 L92 214 Q86 212 89 205 L98 197 Z" fill="#FFFFFF" />
                <path d="M128 182 L142 182 L142 197 L151 205 Q154 212 148 214 L138 214 Q128 213 128 204 Z" fill="#FFFFFF" />
                <line x1="99" y1="189" x2="111" y2="189" stroke="#A6A6A6" strokeWidth="2.2" />
                <line x1="99" y1="196" x2="111" y2="196" stroke="#A6A6A6" strokeWidth="2.2" />
                <line x1="129" y1="189" x2="141" y2="189" stroke="#A6A6A6" strokeWidth="2.2" />
                <line x1="129" y1="196" x2="141" y2="196" stroke="#A6A6A6" strokeWidth="2.2" />
              </>
            )}
            {setId === 'martial' && (
              <>
                <path d="M98 182 L112 182 L112 204 Q112 213 102 214 L92 214 Q86 212 89 205 L98 197 Z" fill="#FAFAFA" />
                <path d="M128 182 L142 182 L142 197 L151 205 Q154 212 148 214 L138 214 Q128 213 128 204 Z" fill="#FAFAFA" />
              </>
            )}
            {setId === 'princess' && (
              <>
                <path d="M97 183 L113 183 L112 204 Q112 213 102 214 L92 214 Q86 212 89 205 L98 197 Z" fill="#FFFFFF" />
                <path d="M127 183 L143 183 L142 197 L151 205 Q154 212 148 214 L138 214 Q128 213 128 204 Z" fill="#FFFFFF" />
                <path d="M96 183 Q100 179 105 183 Q110 179 114 183" fill="none" stroke="#E8B8C8" strokeWidth="2.5" />
                <path d="M126 183 Q130 179 135 183 Q140 179 144 183" fill="none" stroke="#E8B8C8" strokeWidth="2.5" />
              </>
            )}
            {['angel', 'devil', 'dog', 'xmas', 'cny'].includes(setId) && (
              <>
                <path d="M98 182 L112 182 L112 204 Q112 213 102 214 L92 214 Q86 212 89 205 L98 197 Z" fill={setId === 'devil' ? '#58446E' : setId === 'dog' ? '#EEDCC6' : setId === 'cny' ? '#D64545' : '#FFFFFF'} />
                <path d="M128 182 L142 182 L142 197 L151 205 Q154 212 148 214 L138 214 Q128 213 128 204 Z" fill={setId === 'devil' ? '#58446E' : setId === 'dog' ? '#EEDCC6' : setId === 'cny' ? '#D64545' : '#FFFFFF'} />
                {setId === 'xmas' && (
                  <>
                    <line x1="99" y1="190" x2="111" y2="190" stroke="#D94E4E" strokeWidth="3" />
                    <line x1="129" y1="190" x2="141" y2="190" stroke="#D94E4E" strokeWidth="3" />
                  </>
                )}
              </>
            )}
          </g>
        )}

        {slot === 'bottom' && (
          <g stroke="#5C4B3B" strokeWidth="2.8" strokeLinejoin="round">
            {setId === 'dino' && (
              <>
                <path d="M142 158 Q166 164 168 176 Q155 181 142 172 Z" fill="#82AE79" />
                <path d="M94 148 L146 148 L149 175 L125 175 L120 164 L115 175 L91 175 Z" fill="#5D8759" />
              </>
            )}
            {setId === 'sport' && (
              <>
                <path d="M94 148 L146 148 L149 175 L125 175 L120 164 L115 175 L91 175 Z" fill="#3B5378" />
                <line x1="96" y1="150" x2="94" y2="173" stroke="#FFFFFF" strokeWidth="2.5" />
                <line x1="144" y1="150" x2="146" y2="173" stroke="#FFFFFF" strokeWidth="2.5" />
              </>
            )}
            {setId === 'cat' && (
              <>
                <path d="M144 164 Q165 172 167 160" fill="none" stroke="#C78C4E" strokeWidth="6" strokeLinecap="round" />
                <path d="M94 148 L146 148 Q152 166 147 175 L125 175 L120 164 L115 175 L93 175 Q88 166 94 148 Z" fill="#D49B5E" />
              </>
            )}
            {setId === 'martial' && (
              <path d="M95 148 L145 148 L149 194 Q138 198 127 194 L120 168 L113 194 Q102 198 91 194 Z" fill="#F8F3E6" />
            )}
            {setId === 'princess' && (
              <>
                <path d="M94 148 L146 148 L162 178 Q140 185 120 180 Q100 185 78 178 Z" fill="#FBCAD8" />
                <path d="M84 172 Q102 180 120 174 Q138 180 156 172 L160 179 Q140 186 120 180 Q100 186 80 179 Z" fill="#FFF3F6" />
              </>
            )}
            {setId === 'angel' && (
              <path d="M94 148 L146 148 L162 178 Q140 186 120 180 Q100 186 78 178 Z" fill="#FFFDF5" />
            )}
            {setId === 'devil' && (
              <>
                <path d="M144 162 Q168 170 172 154" fill="none" stroke="#453A4E" strokeWidth="4" strokeLinecap="round" />
                <polygon points="172,150 178,158 168,159" fill="#453A4E" />
                <path d="M94 148 L146 148 L149 175 L125 175 L120 164 L115 175 L91 175 Z" fill="#453A4E" />
              </>
            )}
            {setId === 'dog' && (
              <>
                <path d="M144 164 Q165 168 170 156" fill="none" stroke="#8C6239" strokeWidth="7" strokeLinecap="round" />
                <path d="M95 148 L145 148 L148 192 L126 192 L120 168 L114 192 L92 192 Z" fill="#B89B7A" />
              </>
            )}
            {setId === 'xmas' && (
              <path d="M95 148 L145 148 L148 190 L126 190 L120 168 L114 190 L92 190 Z" fill="#63483A" />
            )}
            {setId === 'cny' && (
              <path d="M95 148 L145 148 L148 194 L126 194 L120 168 L114 194 L92 194 Z" fill="#C93838" />
            )}
          </g>
        )}

        {slot === 'shoes' && (
          <g stroke="#5C4B3B" strokeWidth="2.8" strokeLinejoin="round">
            {setId === 'dino' && (
              <>
                <rect x="84" y="200" width="30" height="17" rx="8" fill="#6F9A69" />
                <rect x="126" y="200" width="30" height="17" rx="8" fill="#6F9A69" />
                <circle cx="91" cy="212" r="2.2" fill="#FFFFFF" stroke="none" />
                <circle cx="98" cy="212" r="2.2" fill="#FFFFFF" stroke="none" />
                <circle cx="142" cy="212" r="2.2" fill="#FFFFFF" stroke="none" />
                <circle cx="149" cy="212" r="2.2" fill="#FFFFFF" stroke="none" />
              </>
            )}
            {setId === 'sport' && (
              <>
                <rect x="84" y="200" width="30" height="17" rx="8" fill="#DE6B6B" />
                <rect x="126" y="200" width="30" height="17" rx="8" fill="#DE6B6B" />
                <path d="M85 213 L113 213" stroke="#FFFFFF" strokeWidth="3" />
                <path d="M127 213 L155 213" stroke="#FFFFFF" strokeWidth="3" />
              </>
            )}
            {setId === 'cat' && (
              <>
                <rect x="84" y="201" width="30" height="16" rx="8" fill="#C9A07A" />
                <rect x="126" y="201" width="30" height="16" rx="8" fill="#C9A07A" />
                <circle cx="96" cy="209" r="2" fill="#5C4B3B" stroke="none" />
                <circle cx="144" cy="209" r="2" fill="#5C4B3B" stroke="none" />
              </>
            )}
            {setId === 'martial' && (
              <>
                <rect x="84" y="202" width="30" height="15" rx="7" fill="#3B3A39" />
                <rect x="126" y="202" width="30" height="15" rx="7" fill="#3B3A39" />
                <line x1="87" y1="215" x2="111" y2="215" stroke="#FFFFFF" strokeWidth="2.5" />
                <line x1="129" y1="215" x2="153" y2="215" stroke="#FFFFFF" strokeWidth="2.5" />
              </>
            )}
            {setId === 'princess' && (
              <>
                <rect x="84" y="201" width="30" height="16" rx="8" fill="#F5B8C8" />
                <rect x="126" y="201" width="30" height="16" rx="8" fill="#F5B8C8" />
                <circle cx="96" cy="207" r="3" fill="#E88AA4" />
                <circle cx="144" cy="207" r="3" fill="#E88AA4" />
              </>
            )}
            {['angel', 'devil', 'dog', 'xmas', 'cny'].includes(setId) && (
              <>
                <rect x="84" y="201" width="30" height="16" rx="8" fill={setId === 'angel' ? '#FFFDF7' : setId === 'devil' ? '#3B3045' : setId === 'dog' ? '#C79B6B' : setId === 'xmas' ? '#704935' : '#C93838'} />
                <rect x="126" y="201" width="30" height="16" rx="8" fill={setId === 'angel' ? '#FFFDF7' : setId === 'devil' ? '#3B3045' : setId === 'dog' ? '#C79B6B' : setId === 'xmas' ? '#704935' : '#C93838'} />
              </>
            )}
          </g>
        )}

        {slot === 'top' && (
          <g stroke="#5C4B3B" strokeWidth="2.8" strokeLinejoin="round">
            {setId === 'dino' && (
              <>
                <path d="M96 105 L72 138 L83 146 L96 125 L94 150 L146 150 L144 125 L157 146 L168 138 L144 105 Q120 112 96 105 Z" fill="#90B489" />
                <circle cx="131" cy="126" r="4" fill="#54784E" stroke="none" />
              </>
            )}
            {setId === 'sport' && (
              <>
                <path d="M96 105 L79 125 L91 133 L96 122 L94 150 L146 150 L144 122 L149 133 L161 125 L144 105 Q120 113 96 105 Z" fill="#F59C3D" />
                <text x="120" y="138" textAnchor="middle" fill="#FFFFFF" stroke="none" fontSize="19" fontWeight="900">10</text>
              </>
            )}
            {setId === 'cat' && (
              <>
                <path d="M96 105 L72 138 L83 146 L96 125 L94 150 L146 150 L144 125 L157 146 L168 138 L144 105 Q120 112 96 105 Z" fill="#FAD2DC" />
                <ellipse cx="120" cy="132" rx="18" ry="15" fill="#FFF7F8" stroke="none" />
                <circle cx="120" cy="112" r="5" fill="#F2C94C" />
              </>
            )}
            {setId === 'martial' && (
              <>
                <path d="M96 105 L74 136 L86 144 L96 124 L92 156 L148 156 L144 124 L154 144 L166 136 L144 105 L120 124 Z" fill="#F9F4E8" />
                <line x1="106" y1="108" x2="128" y2="140" stroke="#CBBBA0" strokeWidth="2.5" />
                <rect x="93" y="140" width="54" height="7" rx="2" fill="#333333" />
                <path d="M116 147 L111 164 L118 164 L120 148 L125 162 L131 160 L124 147 Z" fill="#333333" />
              </>
            )}
            {setId === 'princess' && (
              <>
                <circle cx="88" cy="117" r="13" fill="#FBCAD8" />
                <circle cx="152" cy="117" r="13" fill="#FBCAD8" />
                <path d="M96 105 L94 150 L146 150 L144 105 Z" fill="#FBCAD8" />
                <path d="M107 106 Q113 116 120 110 Q127 116 133 106 Z" fill="#FFFFFF" />
              </>
            )}
            {setId === 'angel' && (
              <>
                <path d="M94 118 Q62 96 58 122 Q68 134 94 134 Z" fill="#E8F6FA" />
                <path d="M146 118 Q178 96 182 122 Q172 134 146 134 Z" fill="#E8F6FA" />
                <path d="M96 105 L94 150 L146 150 L144 105 Z" fill="#FFFDF5" />
              </>
            )}
            {setId === 'devil' && (
              <>
                <path d="M94 118 L58 104 L68 132 L94 132 Z" fill="#4E3B5E" />
                <path d="M146 118 L182 104 L172 132 L146 132 Z" fill="#4E3B5E" />
                <path d="M96 105 L74 136 L84 144 L96 124 L94 148 L146 148 L144 124 L156 144 L166 136 L144 105 Z" fill="#3D3147" />
              </>
            )}
            {setId === 'dog' && (
              <path d="M96 105 L72 138 L83 146 L96 125 L94 150 L146 150 L144 125 L157 146 L168 138 L144 105 Q120 112 96 105 Z" fill="#7D5333" />
            )}
            {setId === 'xmas' && (
              <>
                <path d="M95 148 L145 148 L148 190 L126 190 L120 168 L114 190 L92 190 Z" fill="#4E7A56" />
                <rect x="91" y="184" width="24" height="8" rx="4" fill="#FFFFFF" />
                <rect x="125" y="184" width="24" height="8" rx="4" fill="#FFFFFF" />
              </>
            )}
            {setId === 'cny' && (
              <>
                <path d="M96 105 L72 138 L83 146 L96 125 L93 152 L147 152 L144 125 L157 146 L168 138 L144 105 Z" fill="#D13838" />
                <circle cx="126" cy="126" r="8" fill="#F4C063" />
              </>
            )}
          </g>
        )}

        {slot === 'hat' && (
          <g stroke="#5C4B3B" strokeWidth="2.8" strokeLinejoin="round">
            {setId === 'dino' && (
              <>
                <path d="M112 24 L120 14 L127 25 L136 19 L140 31 L149 28 L148 39" fill="#6F9A69" />
                <path d="M76 66 C76 24 164 24 164 66 C164 85 152 96 144 98 L140 90 C150 84 153 74 153 62 C153 42 87 42 87 62 C87 74 90 84 100 90 L96 98 C88 96 76 85 76 66 Z" fill="#90B489" />
                <path d="M98 46 L104 53 L110 45 L117 53 L123 45 L130 53 L136 45 L142 52" fill="#FFFFFF" />
              </>
            )}
            {setId === 'sport' && (
              <>
                <path d="M82 54 C84 26 156 26 158 54 Z" fill="#4E7A56" />
                <path d="M80 54 Q120 42 160 54 Q120 50 80 54 Z" fill="#3D6344" />
                <circle cx="120" cy="28" r="3.5" fill="#4E7A56" />
              </>
            )}
            {setId === 'cat' && (
              <>
                <polygon points="88,44 92,24 108,34" fill="#F8E2BC" />
                <polygon points="152,44 148,24 132,34" fill="#F8E2BC" />
                <path d="M80 52 C84 28 156 28 160 52 Q120 44 80 52 Z" fill="#F8E2BC" />
              </>
            )}
            {setId === 'martial' && (
              <>
                <path d="M83 49 Q120 38 157 49 L156 61 Q120 50 84 61 Z" fill="#D95B5B" />
                <text x="120" y="54" textAnchor="middle" fill="#FFFFFF" stroke="none" fontSize="13" fontWeight="900">勇</text>
              </>
            )}
            {setId === 'princess' && (
              <path d="M96 42 L102 25 L112 34 L120 18 L128 34 L138 25 L144 42 Q120 37 96 42 Z" fill="#E8A990" />
            )}
            {setId === 'angel' && (
              <ellipse cx="120" cy="24" rx="22" ry="6" fill="none" stroke="#F4D37A" strokeWidth="4.5" />
            )}
            {setId === 'devil' && (
              <>
                <path d="M92 42 Q86 24 98 20 Q100 32 104 38 Z" fill="#4E3B5E" />
                <path d="M148 42 Q154 24 142 20 Q140 32 136 38 Z" fill="#4E3B5E" />
              </>
            )}
            {setId === 'dog' && (
              <>
                <ellipse cx="78" cy="52" rx="12" ry="18" fill="#7D5333" />
                <ellipse cx="162" cy="52" rx="12" ry="18" fill="#7D5333" />
                <path d="M82 54 C84 24 156 24 158 54 Q120 46 82 54 Z" fill="#D4B48C" />
              </>
            )}
            {setId === 'xmas' && (
              <>
                <path d="M82 52 C88 18 150 18 164 46 L158 54 Z" fill="#C93B3B" />
                <rect x="78" y="48" width="84" height="12" rx="6" fill="#FFFFFF" />
                <circle cx="166" cy="48" r="7" fill="#FFFFFF" />
              </>
            )}
            {setId === 'cny' && (
              <>
                <circle cx="88" cy="36" r="11" fill="#D13838" />
                <circle cx="152" cy="36" r="11" fill="#D13838" />
              </>
            )}
          </g>
        )}
      </svg>
    );
  };

  return (
    <div
      onClick={onClick}
      style={{ width: size, height: size }}
      className={`relative select-none mx-auto ${onClick ? 'cursor-pointer' : ''} ${
        bounce ? 'animate-bounce' : ''
      } ${headOnly ? 'overflow-hidden rounded-full bg-[#EBF5ED] border-2 border-[#C8DEC9]' : ''}`}
    >
      <div
        className="relative w-full h-full"
        style={
          headOnly
            ? { transform: 'scale(1.85) translateY(20%)', transformOrigin: 'center center' }
            : undefined
        }
      >
        {baseSrc ? (
          <img
            src={baseSrc}
            alt="Character Base"
            onError={() => {
              if (!customImages[baseKey]) markAssetFailed(baseKey);
            }}
            className="absolute inset-0 w-full h-full object-contain"
          />
        ) : (
          <svg viewBox="0 0 240 240" className="absolute inset-0 w-full h-full">
            {!headOnly && <ellipse cx="120" cy="218" rx="46" ry="8" fill="#DCE8D7" />}
            {gender === 'girl' && (
              <path
                d="M78 66 C76 92 84 104 98 102 L142 102 C156 104 164 92 162 66 Z"
                fill="#A88464"
                stroke="#5C4B3B"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
            )}
            <g stroke="#5C4B3B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M94 115 L72 152 Q68 159 75 162 Q81 164 85 157 L102 128 Z" fill="#FCD9BC" />
              <path d="M146 115 L168 152 Q172 159 165 162 Q159 164 155 157 L138 128 Z" fill="#FCD9BC" />
            </g>
            <g stroke="#5C4B3B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <path
                d="M98 172 L98 201 L91 206 Q84 211 90 215 L106 215 Q113 215 112 206 L112 172 Z"
                fill="#FCD9BC"
              />
              <path d="M92 214 Q92 210 95 210" fill="none" strokeWidth="1.8" />
              <path d="M97 214 Q97 210 100 210" fill="none" strokeWidth="1.8" />
              <path d="M102 214 Q102 211 105 211" fill="none" strokeWidth="1.8" />
              <path
                d="M128 172 L128 206 Q127 215 134 215 L150 215 Q156 211 149 206 L142 201 L142 172 Z"
                fill="#FCD9BC"
              />
              <path d="M148 214 Q148 210 145 210" fill="none" strokeWidth="1.8" />
              <path d="M143 214 Q143 210 140 210" fill="none" strokeWidth="1.8" />
              <path d="M138 214 Q138 211 135 211" fill="none" strokeWidth="1.8" />
            </g>
            <g stroke="#5C4B3B" strokeWidth="2.8" strokeLinejoin="round">
              <path d="M95 148 L145 148 L147 174 L125 174 L120 164 L115 174 L93 174 Z" fill="#FAF5E6" />
              <path d="M97 105 L81 124 L92 132 L96 122 L95 149 L145 149 L144 122 L148 132 L159 124 L143 105 Q120 112 97 105 Z" fill="#FAF5E6" />
            </g>
            <rect x="113" y="94" width="14" height="14" rx="5" fill="#F5C5A3" stroke="#5C4B3B" strokeWidth="2.6" />
            <circle cx="83" cy="70" r="8" fill="#FCD9BC" stroke="#5C4B3B" strokeWidth="2.8" />
            <circle cx="157" cy="70" r="8" fill="#FCD9BC" stroke="#5C4B3B" strokeWidth="2.8" />
            <ellipse cx="120" cy="68" rx="37" ry="33" fill="#FCD9BC" stroke="#5C4B3B" strokeWidth="2.8" />
            <path
              d={
                gender === 'girl'
                  ? 'M80 72 C78 26 162 26 160 72 C156 84 150 92 146 92 C148 76 146 58 139 48 C134 56 125 58 119 50 C112 58 101 58 95 49 C88 58 88 76 94 92 C88 92 82 84 80 72 Z'
                  : 'M83 64 C83 28 157 28 157 64 C150 56 144 50 137 46 C133 54 124 56 118 50 C112 58 100 58 94 52 C89 58 86 61 83 64 Z'
              }
              fill={gender === 'girl' ? '#B8916C' : '#967A66'}
              stroke="#5C4B3B"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <circle cx="105" cy="70" r="3.6" fill="#4A3B2C" />
            <circle cx="135" cy="70" r="3.6" fill="#4A3B2C" />
            <ellipse cx="96" cy="77" rx="5.5" ry="3.2" fill="#F4A49E" opacity="0.7" />
            <ellipse cx="144" cy="77" rx="5.5" ry="3.2" fill="#F4A49E" opacity="0.7" />
            <path d="M111 79 Q120 86 129 79" fill="none" stroke="#5C4B3B" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        )}

        <div className="absolute inset-0 z-20">{renderSlotSvg('socks')}</div>
        <div className="absolute inset-0 z-30">{renderSlotSvg('bottom')}</div>
        <div className="absolute inset-0 z-40">{renderSlotSvg('shoes')}</div>
        <div className="absolute inset-0 z-50">{renderSlotSvg('top')}</div>
        <div className="absolute inset-0 z-60">{renderSlotSvg('hat')}</div>
      </div>
    </div>
  );
};

// ==========================================
// 6. INTERACTIVE MATH WIDGETS
// ==========================================
const MathWidget = ({ question, onAnswer, feedback, showHint, lang, soundEnabled, onSpeak }) => {
  const t = (zh, en) => (lang === 'zh-HK' ? zh : en);
  const { widgetType, payload } = question;

  const [leafHidden, setLeafHidden] = useState(false);
  const [bridgePicked, setBridgePicked] = useState(null);
  const [foxWalking, setFoxWalking] = useState(false);
  const [splitCut, setSplitCut] = useState(null);
  const [scalePicked, setScalePicked] = useState(null);
  const [rotAngle, setRotAngle] = useState(0);
  const [symRight, setSymRight] = useState(() =>
    Array.from({ length: 4 }, () => Array(3).fill(null))
  );
  const [selectedGem, setSelectedGem] = useState('🌸');
  const [showXray, setShowXray] = useState(false);
  const [trainPicked, setTrainPicked] = useState(null);
  const [playingCar, setPlayingCar] = useState(-1);
  const [speakerPulse, setSpeakerPulse] = useState(false);
  const [countedDots, setCountedDots] = useState([]);

  useEffect(() => {
    setLeafHidden(false);
    setBridgePicked(null);
    setFoxWalking(false);
    setSplitCut(null);
    setScalePicked(null);
    setRotAngle(0);
    setSymRight(Array.from({ length: 4 }, () => Array(3).fill(null)));
    setSelectedGem('🌸');
    setShowXray(false);
    setTrainPicked(null);
    setPlayingCar(-1);
    setSpeakerPulse(false);
    setCountedDots([]);

    if (widgetType === 'subitizing') {
      const timer = setTimeout(() => setLeafHidden(true), 2400);
      return () => clearTimeout(timer);
    }
  }, [question.id, widgetType]);

  const hintBanner = showHint && question.hintZh && (
    <div className="w-full max-w-xl px-4 py-3 rounded-2xl bg-[#FFF8E6] border-2 border-[#E8C97A] text-base sm:text-lg font-extrabold text-[#7A5412] text-center shadow-xs">
      💡 {t(question.hintZh, question.hintEn)}
    </div>
  );

  if (widgetType === 'number_recognition') {
    const numberOptionGrid = (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 w-full max-w-lg">
        {payload.options.map((opt) => (
          <button
            key={opt}
            onClick={() => onAnswer(opt)}
            className="py-5 sm:py-6 rounded-3xl bg-white border-2 border-b-4 border-[#DDD2BE] hover:border-[#4E7A56] hover:bg-[#F6FBF7] text-3xl sm:text-4xl font-black text-[#4A3B2C] shadow-sm active:translate-y-0.5 active:scale-95 transition"
          >
            {opt}
          </button>
        ))}
      </div>
    );

    if (payload.mode === 'listen') {
      return (
        <div className="flex flex-col items-center gap-6 py-3">
          <div className="flex flex-col items-center gap-3">
            <button
              onClick={() => {
                if (soundEnabled) soundFX.playClick();
                setSpeakerPulse(true);
                setTimeout(() => setSpeakerPulse(false), 750);
                onSpeak?.(t(payload.listenSpeechZh, payload.listenSpeechEn), true);
              }}
              aria-label={t('點擊重聽數字', 'Tap to hear the number again')}
              className={`w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-b from-[#FFE699] to-[#F4B841] border-4 border-[#D99B26] shadow-lg hover:scale-105 active:scale-95 transition flex flex-col items-center justify-center gap-1.5 text-[#4A3B2C] ${
                speakerPulse ? 'scale-105 ring-8 ring-[#F4B841]/35' : ''
              }`}
            >
              <Volume2 className={`w-16 h-16 sm:w-20 sm:h-20 ${speakerPulse ? 'animate-bounce' : ''}`} />
              <span className="font-black text-base sm:text-lg">
                {t('再聽一次', 'Listen')}
              </span>
            </button>
            <div className="text-sm sm:text-base font-extrabold text-[#7C6A58]">
              🔊 {t('點擊大喇叭即可重聽數字語音', 'Tap the big speaker to listen again')}
            </div>
          </div>

          {showHint && (
            <div className="w-full max-w-md rounded-2xl bg-[#F3F8F1] border-2 border-dashed border-[#B7D3B9] p-4 flex flex-col items-center gap-2">
              <div className="text-xs sm:text-sm font-extrabold text-[#4E7A56]">
                {t('數數小幫手：數一數有多少粒小圓點', 'Counting Helper: Count the dots')}
              </div>
              <div
                className={
                  payload.targetNum <= 5
                    ? 'flex justify-center gap-2.5'
                    : 'grid grid-cols-5 gap-2.5 justify-items-center'
                }
              >
                {Array.from({ length: payload.targetNum }).map((_, idx) => (
                  <span
                    key={idx}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#4E7A56] border-2 border-[#3B6443] shadow-xs"
                  />
                ))}
              </div>
            </div>
          )}

          {hintBanner}
          {numberOptionGrid}

          {question.parentTipZh && (
            <div className="px-4 py-2.5 rounded-2xl bg-[#FFF8E6] border-2 border-dashed border-[#E8CFA0] text-sm sm:text-base font-bold text-[#8A6216] text-center max-w-lg">
              👨‍👩‍👧 {t(question.parentTipZh, question.parentTipEn)}
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center gap-6 py-3">
        <div className="w-full max-w-lg rounded-3xl bg-[#F3F8F1] border-2 border-dashed border-[#B7D3B9] p-5 sm:p-6 flex flex-col items-center gap-3">
          <div
            className={
              payload.targetNum <= 5
                ? 'flex flex-wrap justify-center gap-3 sm:gap-4'
                : 'grid grid-cols-5 gap-2.5 sm:gap-3.5 justify-items-center w-full max-w-md'
            }
          >
            {Array.from({ length: payload.targetNum }).map((_, idx) => {
              const isMarked = countedDots.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundFX.playClick();
                    setCountedDots((prev) =>
                      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
                    );
                  }}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 flex items-center justify-center text-4xl sm:text-5xl transition active:scale-90 ${
                    isMarked
                      ? 'bg-[#E3F2E5] border-[#4E7A56] scale-105 shadow-xs'
                      : 'bg-white/90 border-[#D7E8D2] hover:border-[#8CC272]'
                  }`}
                >
                  {payload.emoji}
                </button>
              );
            })}
          </div>
          <div className="text-xs sm:text-sm font-bold text-[#5C7A60]">
            👆 {t('可逐個輕點圖案協助點數', 'Tap each picture as you count')}
          </div>
        </div>

        {hintBanner}
        {numberOptionGrid}

        {question.parentTipZh && (
          <div className="px-4 py-2.5 rounded-2xl bg-[#FFF8E6] border-2 border-dashed border-[#E8CFA0] text-sm sm:text-base font-bold text-[#8A6216] text-center max-w-lg">
            👨‍👩‍👧 {t(question.parentTipZh, question.parentTipEn)}
          </div>
        )}
      </div>
    );
  }

  if (widgetType === 'size_compare') {
    const { emoji, bigOnLeft } = payload;
    const renderBtn = (isBig) => (
      <button
        onClick={() => onAnswer(isBig ? 'big' : 'small')}
        className={`rounded-3xl bg-white border-4 border-[#E6DFD1] hover:border-[#4E7A56] active:scale-95 transition shadow-md flex items-center justify-center ${
          isBig ? 'w-36 h-36 sm:w-44 sm:h-44 text-7xl sm:text-8xl' : 'w-24 h-24 sm:w-28 sm:h-28 text-4xl sm:text-5xl'
        }`}
      >
        {emoji}
      </button>
    );
    return (
      <div className="flex flex-col items-center gap-6 py-4">
        <div className="flex items-end justify-center gap-8 sm:gap-12">
          {bigOnLeft ? (
            <>
              {renderBtn(true)}
              {renderBtn(false)}
            </>
          ) : (
            <>
              {renderBtn(false)}
              {renderBtn(true)}
            </>
          )}
        </div>
        {hintBanner}
        {question.parentTipZh && (
          <div className="px-4 py-2.5 rounded-2xl bg-[#FFF8E6] border-2 border-dashed border-[#E8CFA0] text-sm sm:text-base font-bold text-[#8A6216] text-center max-w-lg">
            👨‍👩‍👧 {t(question.parentTipZh, question.parentTipEn)}
          </div>
        )}
      </div>
    );
  }

  if (widgetType === 'spatial_hide') {
    return (
      <div className="flex flex-col items-center gap-6 py-4">
        <div className="grid grid-cols-3 gap-3 sm:gap-5 w-full max-w-md">
          {payload.scenes.map((sc) => (
            <button
              key={sc.id}
              onClick={() => onAnswer(sc.id)}
              className="flex flex-col items-center justify-between p-4 rounded-3xl bg-white border-4 border-[#E6DFD1] hover:border-[#4E7A56] active:scale-95 transition shadow-sm min-h-[144px]"
            >
              <div className="relative flex flex-col items-center justify-center h-20 w-full">
                {sc.id === 'on' && (
                  <>
                    <span className="text-4xl -mb-2 z-10">🐱</span>
                    <span className="text-4xl">🪵</span>
                  </>
                )}
                {sc.id === 'under' && (
                  <>
                    <span className="text-4xl -mb-3 z-10">🍃</span>
                    <span className="text-4xl">🐱</span>
                  </>
                )}
                {sc.id === 'in' && (
                  <div className="relative flex items-center justify-center">
                    <span className="text-5xl">📦</span>
                    <span className="text-3xl absolute -top-2">🐱</span>
                  </div>
                )}
              </div>
              <span className="font-extrabold text-base sm:text-lg text-[#4A3B2C] mt-2">
                {t(sc.labelZh, sc.labelEn)}
              </span>
            </button>
          ))}
        </div>
        {hintBanner}
        {question.parentTipZh && (
          <div className="px-4 py-2.5 rounded-2xl bg-[#FFF8E6] border-2 border-dashed border-[#E8CFA0] text-sm sm:text-base font-bold text-[#8A6216] text-center max-w-lg">
            👨‍👩‍👧 {t(question.parentTipZh, question.parentTipEn)}
          </div>
        )}
      </div>
    );
  }

  if (widgetType === 'more_less') {
    const renderPlate = (side, count) => (
      <button
        onClick={() => onAnswer(side)}
        className="w-36 h-44 sm:w-44 sm:h-52 rounded-[50%] bg-white border-4 border-[#DED5C3] hover:border-[#4E7A56] active:scale-95 transition shadow-md flex flex-wrap items-center justify-center content-center gap-1.5 p-5"
      >
        {Array.from({ length: count }).map((_, i) => (
          <span key={i} className="text-3xl sm:text-4xl leading-none">
            {payload.fruit}
          </span>
        ))}
      </button>
    );
    return (
      <div className="flex flex-col items-center gap-6 py-3">
        <div className="flex items-center justify-center gap-6 sm:gap-10">
          {renderPlate('left', payload.leftCount)}
          {renderPlate('right', payload.rightCount)}
        </div>
        {hintBanner}
        {question.parentTipZh && (
          <div className="px-4 py-2.5 rounded-2xl bg-[#FFF8E6] border-2 border-dashed border-[#E8CFA0] text-sm sm:text-base font-bold text-[#8A6216] text-center max-w-lg">
            👨‍👩‍👧 {t(question.parentTipZh, question.parentTipEn)}
          </div>
        )}
      </div>
    );
  }

  if (widgetType === 'color_sort') {
    return (
      <div className="flex flex-col items-center gap-6 py-3">
        <div className="text-7xl sm:text-8xl animate-bounce">{payload.emoji}</div>
        <div className="grid grid-cols-3 gap-3 sm:gap-5 w-full max-w-md">
          {payload.baskets.map((b) => (
            <button
              key={b.id}
              onClick={() => onAnswer(b.id)}
              style={{ backgroundColor: b.bg, borderColor: b.border }}
              className="p-4 rounded-3xl border-4 hover:scale-105 active:scale-95 transition shadow-sm flex flex-col items-center gap-2"
            >
              <span className="text-4xl">🧺</span>
              <span className="font-extrabold text-base text-[#4A3B2C]">
                {t(b.labelZh, b.labelEn)}
              </span>
            </button>
          ))}
        </div>
        {hintBanner}
        {question.parentTipZh && (
          <div className="px-4 py-2.5 rounded-2xl bg-[#FFF8E6] border-2 border-dashed border-[#E8CFA0] text-sm sm:text-base font-bold text-[#8A6216] text-center max-w-lg">
            👨‍👩‍👧 {t(question.parentTipZh, question.parentTipEn)}
          </div>
        )}
      </div>
    );
  }

  if (widgetType === 'subitizing') {
    return (
      <div className="flex flex-col items-center gap-5 py-2">
        <div className="w-full max-w-md min-h-[144px] rounded-3xl bg-[#F3F8F1] border-2 border-dashed border-[#B7D3B9] flex items-center justify-center p-5">
          {leafHidden && feedback !== 'correct' ? (
            <div className="text-center space-y-2">
              <div className="text-xl sm:text-2xl font-extrabold text-[#4E7A56]">
                🍃 {t('水果已暫時遮蓋，請作答或按「再看一次」。', 'Covered by leaves! Pick or peek again!')}
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-3 max-w-xs">
              {Array.from({ length: payload.count }).map((_, i) => (
                <span key={i} className="text-4xl sm:text-5xl">
                  {payload.fruit}
                </span>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={() => {
            if (soundEnabled) soundFX.playClick();
            setLeafHidden(false);
            setTimeout(() => setLeafHidden(true), 2200);
          }}
          className="px-5 py-2.5 rounded-full bg-white border-2 border-[#E6DFD1] font-extrabold text-base text-[#4A3B2C] hover:bg-[#FAF7F0] flex items-center gap-2 shadow-xs"
        >
          <Eye className="w-4 h-4 text-[#4E7A56]" />
          {t('再看一次', 'Look Again')}
        </button>

        {hintBanner}

        <div className="grid grid-cols-4 gap-3 w-full max-w-sm">
          {payload.options.map((opt) => (
            <button
              key={opt}
              onClick={() => onAnswer(opt)}
              className="py-4 rounded-2xl bg-white border-b-4 border-2 border-[#DDD2BE] hover:border-[#4E7A56] text-2xl sm:text-3xl font-black text-[#4A3B2C] active:translate-y-0.5 transition"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (widgetType === 'bridge_ten') {
    if (payload.mode === 'split') {
      const { total, partA } = payload;
      return (
        <div className="flex flex-col items-center gap-5 py-4 w-full">
          <div className="px-4 py-2 rounded-full bg-[#FFF8E6] border-2 border-[#F0DCA8] font-extrabold text-base sm:text-lg text-[#8A6216] text-center">
            {splitCut !== null && (splitCut === partA || splitCut === total - partA)
              ? `${total} = ${splitCut} + ${total - splitCut}`
              : t(`點擊積木中間的剪刀 ✂️ 分拆成 ${partA} 與 ${total - partA}`, `Tap ✂️ between blocks to split into ${partA} & ${total - partA}`)}
          </div>
          <div className="w-full overflow-x-auto pb-2">
            <div className="flex flex-nowrap items-center justify-center gap-0.5 sm:gap-1 p-3 sm:p-4 rounded-3xl bg-white border-2 border-[#E6DFD1] min-w-max mx-auto">
              {Array.from({ length: total }).map((_, idx) => {
                const isLeft = splitCut !== null && idx < splitCut;
                const isRight = splitCut !== null && idx >= splitCut;
                return (
                  <React.Fragment key={idx}>
                    <div
                      className={`w-8 h-12 sm:w-10 sm:h-14 rounded-xl border-2 flex items-center justify-center font-black text-base sm:text-lg transition shrink-0 ${
                        isLeft
                          ? 'bg-[#8CC272] border-[#6EA355] text-white'
                          : isRight
                          ? 'bg-[#F4C063] border-[#D9A043] text-[#4A3B2C]'
                          : 'bg-[#5E7C99] border-[#46617B] text-white'
                      }`}
                    >
                      {idx + 1}
                    </div>
                    {idx < total - 1 && (
                      <button
                        onClick={() => {
                          const cutVal = idx + 1;
                          setSplitCut(cutVal);
                          if (cutVal === partA || cutVal === total - partA) {
                            onAnswer(partA);
                          } else {
                            onAnswer(-1);
                          }
                        }}
                        className="flex flex-col items-center justify-center px-1 py-1.5 rounded-xl hover:bg-[#FFF0D6] active:scale-90 transition shrink-0"
                        title={t(`在第 ${idx + 1} 與第 ${idx + 2} 格之間分拆`, `Cut between ${idx + 1} and ${idx + 2}`)}
                      >
                        <span className="text-base sm:text-lg leading-none">✂️</span>
                        <span className="w-0.5 h-3 border-r-2 border-dashed border-[#D9A043] mt-0.5" />
                      </button>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
          {hintBanner}
        </div>
      );
    }

    const { total, startVal, options } = payload;
    const isExact = bridgePicked !== null && startVal + bridgePicked === total;
    const startColor = BLOCK_COLORS[startVal] || BLOCK_COLORS[8];
    const pickedColor = bridgePicked ? BLOCK_COLORS[bridgePicked] || BLOCK_COLORS[2] : null;

    return (
      <div className="flex flex-col items-center gap-5 py-2 w-full">
        <div className="w-full max-w-xl rounded-3xl bg-gradient-to-b from-[#EDF7FB] to-[#DFF0F8] border-2 border-[#C7E0EC] p-5 flex flex-col items-center gap-4">
          <div className="px-5 py-1.5 rounded-full bg-[#FFF8E6] border-2 border-[#F0DCA8] font-black text-xl sm:text-2xl text-[#4A3B2C]">
            {startVal} + {bridgePicked ?? '?'} = {total}
          </div>

          <div className="relative w-full flex items-center gap-2">
            <div className="relative w-12 h-12 rounded-xl bg-[#7CB368] border-2 border-[#558445] flex items-center justify-center text-2xl shrink-0">
              🌳
              <div
                className="absolute -top-9 transition-all duration-700 text-2xl bg-white rounded-full p-1 border-2 border-[#D9A043] shadow-sm"
                style={{ left: foxWalking ? 'calc(100% + 260px)' : '4px' }}
              >
                🦊
              </div>
            </div>

            <div className="flex-1 h-12 rounded-xl border-2 border-dashed border-[#8DB7C9] bg-white/50 p-1 flex items-center gap-1 overflow-hidden">
              <div
                style={{
                  width: `${(startVal / total) * 100}%`,
                  backgroundColor: startColor.bg,
                  borderColor: startColor.border,
                  color: startColor.text,
                }}
                className="h-full rounded-lg border-2 flex items-center justify-center font-black text-lg transition-all"
              >
                {startVal}
              </div>
              {bridgePicked && (
                <div
                  style={{
                    width: `${Math.min(100 - (startVal / total) * 100, (bridgePicked / total) * 100)}%`,
                    backgroundColor: pickedColor.bg,
                    borderColor: pickedColor.border,
                    color: pickedColor.text,
                  }}
                  className="h-full rounded-lg border-2 flex items-center justify-center font-black text-lg transition-all"
                >
                  {bridgePicked}
                </div>
              )}
            </div>

            <div className="w-12 h-12 rounded-xl bg-[#7CB368] border-2 border-[#558445] flex items-center justify-center text-2xl shrink-0">
              {foxWalking ? '🎉' : '🚩'}
            </div>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#7DC0E6]/60" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 p-3 rounded-2xl bg-[#F4EFE4] border-2 border-[#E6DFD1] w-full max-w-xl">
          {options.map((n) => {
            const c = BLOCK_COLORS[n] || BLOCK_COLORS[3];
            const active = bridgePicked === n;
            return (
              <button
                key={n}
                onClick={() => {
                  if (soundEnabled) soundFX.playClick();
                  setBridgePicked(n);
                }}
                style={{
                  width: `${Math.max(48, n * 28)}px`,
                  backgroundColor: c.bg,
                  borderColor: active ? '#4A3B2C' : c.border,
                  color: c.text,
                }}
                className={`h-12 rounded-xl border-2 font-black text-xl shadow-xs transition active:scale-95 ${
                  active ? 'ring-4 ring-[#4E7A56]/40 scale-105' : ''
                }`}
              >
                {n}
              </button>
            );
          })}
        </div>

        {hintBanner}

        <button
          disabled={bridgePicked === null}
          onClick={() => {
            if (isExact) {
              setFoxWalking(true);
              setTimeout(() => onAnswer(bridgePicked), 550);
            } else {
              onAnswer(bridgePicked);
            }
          }}
          className="px-7 py-3 rounded-2xl bg-[#4E7A56] disabled:opacity-40 text-white font-extrabold text-lg shadow-md hover:bg-[#3F6646] active:scale-95 transition"
        >
          🦊 {foxWalking ? t('正在過橋……', 'Walking across...') : t('確認過橋', 'Try Crossing!')}
        </button>
      </div>
    );
  }

  if (widgetType === 'balance_scale') {
    const leftSum = payload.leftItems.reduce((s, x) => s + x.value, 0);
    const rightBase = payload.rightItems.reduce((s, x) => s + x.value, 0);
    const rightSum = rightBase + (scalePicked || 0);
    const diff = rightSum - leftSum;
    const isBalanced = diff === 0 && scalePicked !== null;
    const tiltDeg = Math.max(-14, Math.min(14, diff * 3.5));

    return (
      <div className="flex flex-col items-center gap-5 py-2 w-full">
        {payload.mode === 'mystery' && (
          <div className="px-4 py-1.5 rounded-full bg-[#FFF8E6] border-2 border-[#F0DCA8] font-black text-lg text-[#4A3B2C]">
            {payload.fruitEmoji} = {payload.fruitVal}
          </div>
        )}

        <div className="px-5 py-1.5 rounded-full bg-[#FFF8E6] border-2 border-[#F0DCA8] font-black text-xl sm:text-2xl text-[#4A3B2C] flex items-center gap-2">
          <span>
            {payload.leftItems.map((it) => (it.type === 'fruit' ? it.emoji : it.value)).join(' + ')}
          </span>
          <span className={isBalanced ? 'text-[#4E7A56] text-2xl' : ''}>
            {isBalanced ? '=' : '⚖️'}
          </span>
          <span>
            {payload.rightItems.length > 0
              ? `${payload.rightItems.map((it) => it.value).join(' + ')} + ${scalePicked ?? '?'}`
              : `${scalePicked ?? '?'}`}
          </span>
        </div>

        <div className="relative w-full max-w-md h-40 flex flex-col items-center justify-end pb-3">
          <div
            className="w-full flex flex-col items-center transition-transform duration-500 ease-out"
            style={{ transform: `rotate(${tiltDeg}deg)` }}
          >
            <div className="w-full flex justify-between px-4 sm:px-8 mb-1">
              <div className="w-36 sm:w-40 h-20 rounded-2xl bg-white border-2 border-[#D6CBB8] flex items-center justify-center gap-2 shadow-xs">
                {payload.leftItems.map((it, idx) => {
                  const c = BLOCK_COLORS[it.value] || BLOCK_COLORS[3];
                  return (
                    <div
                      key={idx}
                      style={
                        it.type === 'fruit'
                          ? { backgroundColor: '#FFF5D6', borderColor: '#E5C46D' }
                          : { backgroundColor: c.bg, borderColor: c.border, color: c.text }
                      }
                      className="w-11 h-11 rounded-xl border-2 flex items-center justify-center font-black text-xl"
                    >
                      {it.type === 'fruit' ? it.emoji : it.value}
                    </div>
                  );
                })}
              </div>

              <div className="w-36 sm:w-40 h-20 rounded-2xl bg-white border-2 border-[#D6CBB8] flex items-center justify-center gap-2 shadow-xs">
                {payload.rightItems.map((it, idx) => {
                  const c = BLOCK_COLORS[it.value] || BLOCK_COLORS[2];
                  return (
                    <div
                      key={idx}
                      style={{ backgroundColor: c.bg, borderColor: c.border, color: c.text }}
                      className="w-11 h-11 rounded-xl border-2 flex items-center justify-center font-black text-xl"
                    >
                      {it.value}
                    </div>
                  );
                })}
                {scalePicked !== null && (
                  <div
                    style={{
                      backgroundColor: (BLOCK_COLORS[scalePicked] || BLOCK_COLORS[4]).bg,
                      borderColor: (BLOCK_COLORS[scalePicked] || BLOCK_COLORS[4]).border,
                      color: (BLOCK_COLORS[scalePicked] || BLOCK_COLORS[4]).text,
                    }}
                    className="w-11 h-11 rounded-xl border-2 flex items-center justify-center font-black text-xl animate-bounce"
                  >
                    {scalePicked}
                  </div>
                )}
              </div>
            </div>
            <div
              className={`w-[88%] h-3 rounded-full transition-colors duration-300 ${
                isBalanced ? 'bg-[#4E7A56]' : 'bg-[#B37E4B]'
              }`}
            />
          </div>
          <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-b-[26px] border-b-[#7A5432] -mt-0.5" />
        </div>

        <div className="flex flex-wrap justify-center gap-2.5 p-3 rounded-2xl bg-[#F4EFE4] border-2 border-[#E6DFD1]">
          {payload.options.map((n) => {
            const c = BLOCK_COLORS[n] || BLOCK_COLORS[1];
            return (
              <button
                key={n}
                onClick={() => {
                  setScalePicked(n);
                  onAnswer(n);
                }}
                style={{ backgroundColor: c.bg, borderColor: c.border, color: c.text }}
                className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl border-2 border-b-4 font-black text-2xl active:scale-95 transition shadow-xs"
              >
                {n}
              </button>
            );
          })}
        </div>
        {hintBanner}
      </div>
    );
  }

  if (widgetType === 'spatial_workshop') {
    if (payload.mode === 'rotate') {
      return (
        <div className="flex flex-col items-center gap-6 py-4">
          <div className="flex items-center justify-center gap-6 sm:gap-10">
            <div className="flex flex-col items-center gap-3">
              <div className="w-28 h-28 rounded-3xl bg-[#EDF6EE] border-4 border-[#6E9974] flex items-center justify-center">
                <svg
                  viewBox="0 0 60 60"
                  className="w-16 h-16 transition-transform duration-300"
                  style={{ transform: `rotate(${rotAngle}deg)` }}
                >
                  <polygon points="12,10 12,50 50,50" fill="#F08A8A" stroke="#4A3B2C" strokeWidth="3" strokeLinejoin="round" />
                </svg>
              </div>
              <button
                onClick={() => {
                  if (soundEnabled) soundFX.playClick();
                  setRotAngle((prev) => (prev + 90) % 360);
                }}
                className="px-4 py-2 rounded-full bg-white border-2 border-[#D6CBB8] font-extrabold text-base flex items-center gap-1.5 hover:bg-[#FAF7F0] active:scale-95"
              >
                <RotateCw className="w-4 h-4 text-[#4E7A56]" />
                {t('旋轉 90°', 'Rotate 90°')}
              </button>
            </div>

            <ChevronRight className="w-8 h-8 text-[#8E7F6F]" />

            <button
              onClick={() => onAnswer(rotAngle)}
              className="w-28 h-28 rounded-3xl bg-[#F5F1E8] border-4 border-dashed border-[#B7A995] hover:border-[#4E7A56] flex items-center justify-center active:scale-95 transition"
              title={t('點擊放入剪影', 'Tap to place into silhouette')}
            >
              <svg
                viewBox="0 0 60 60"
                className="w-16 h-16"
                style={{ transform: `rotate(${payload.targetAngle}deg)` }}
              >
                <polygon points="12,10 12,50 50,50" fill="#D5C8B3" />
              </svg>
            </button>
          </div>
          {hintBanner}
          <button
            onClick={() => onAnswer(rotAngle)}
            className="px-7 py-3 rounded-2xl bg-[#4E7A56] text-white font-extrabold text-lg shadow-md hover:bg-[#3F6646]"
          >
            {t('放入剪影', 'Fit Silhouette!')}
          </button>
        </div>
      );
    }

    if (payload.mode === 'symmetry') {
      const checkSymmetry = () => {
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 3; c++) {
            if (payload.leftGrid[r][c] !== symRight[r][2 - c]) {
              onAnswer('wrong_sym');
              return;
            }
          }
        }
        onAnswer('symmetry_ok');
      };

      return (
        <div className="flex flex-col items-center gap-4 py-2">
          <div className="flex items-center gap-2">
            {payload.gems.map((g) => (
              <button
                key={g}
                onClick={() => {
                  if (soundEnabled) soundFX.playClick();
                  setSelectedGem(g);
                }}
                className={`w-11 h-11 rounded-full border-2 text-xl flex items-center justify-center transition ${
                  selectedGem === g
                    ? 'bg-[#DFF2E2] border-[#4E7A56] scale-110'
                    : 'bg-white border-[#E6DFD1]'
                }`}
              >
                {g}
              </button>
            ))}
            <button
              onClick={() => setSelectedGem(null)}
              className={`px-3 h-11 rounded-full border-2 text-sm font-extrabold transition ${
                selectedGem === null
                  ? 'bg-[#FFE8E0] border-[#E88D72] text-[#A84A32]'
                  : 'bg-white border-[#E6DFD1] text-[#6E5D4D]'
              }`}
            >
              🧽 {t('清除', 'Erase')}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="grid grid-cols-3 gap-1.5 p-2.5 rounded-2xl bg-[#F4EFE4] border-2 border-[#DDD2BE]">
              {payload.leftGrid.map((row, r) =>
                row.map((cell, c) => (
                  <div
                    key={`l_${r}_${c}`}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white border-2 border-[#E6DFD1] flex items-center justify-center text-xl"
                  >
                    {cell}
                  </div>
                ))
              )}
            </div>

            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl">🦋</span>
              <div className="w-1 h-40 border-r-4 border-dashed border-[#E88D72]" />
            </div>

            <div className="grid grid-cols-3 gap-1.5 p-2.5 rounded-2xl bg-[#F4EFE4] border-2 border-[#DDD2BE]">
              {symRight.map((row, r) =>
                row.map((cell, c) => (
                  <button
                    key={`r_${r}_${c}`}
                    onClick={() => {
                      if (soundEnabled) soundFX.playClick();
                      setSymRight((prev) => {
                        const copy = prev.map((rw) => [...rw]);
                        copy[r][c] = copy[r][c] === selectedGem ? null : selectedGem;
                        return copy;
                      });
                    }}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white border-2 border-[#E6DFD1] hover:border-[#4E7A56] flex items-center justify-center text-xl active:scale-95"
                  >
                    {cell}
                  </button>
                ))
              )}
            </div>
          </div>

          {hintBanner}

          <button
            onClick={checkSymmetry}
            className="px-7 py-3 rounded-2xl bg-[#4E7A56] text-white font-extrabold text-lg shadow-md hover:bg-[#3F6646]"
          >
            🦋 {t('摺疊檢查', 'Fold & Check!')}
          </button>
        </div>
      );
    }

    const drawCube = (x, y, z, idx) => {
      const isoX = 110 + (x - y) * 24;
      const isoY = 105 + (x + y) * 14 - z * 24;
      const fillTop = z === 0 ? '#F4C063' : '#F8D488';
      const fillLeft = z === 0 ? '#D99E3F' : '#E5B45C';
      const fillRight = z === 0 ? '#BD8228' : '#CA953B';
      return (
        <g
          key={idx}
          transform={`translate(${isoX}, ${isoY})`}
          opacity={showXray && z > 0 ? 0.35 : 1}
        >
          <polygon points="0,-14 24,0 0,14 -24,0" fill={fillTop} stroke="#5C4B3B" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="-24,0 0,14 0,38 -24,24" fill={fillLeft} stroke="#5C4B3B" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="24,0 0,14 0,38 24,24" fill={fillRight} stroke="#5C4B3B" strokeWidth="2" strokeLinejoin="round" />
        </g>
      );
    };

    const sortedCubes = [...payload.cubes].sort((a, b) => a[2] - b[2] || a[0] + a[1] - (b[0] + b[1]));
    return (
      <div className="flex flex-col items-center gap-4 py-2">
        <svg viewBox="0 0 220 175" className="w-56 h-44">
          {sortedCubes.map((c, idx) => drawCube(c[0], c[1], c[2], idx))}
        </svg>

        <button
          onClick={() => {
            if (soundEnabled) soundFX.playClick();
            setShowXray((p) => !p);
          }}
          className={`px-5 py-2 rounded-full border-2 font-extrabold text-sm sm:text-base flex items-center gap-1.5 transition ${
            showXray
              ? 'bg-[#EBF5ED] border-[#4E7A56] text-[#4E7A56]'
              : 'bg-white border-[#E6DFD1] text-[#4A3B2C]'
          }`}
        >
          <Layers className="w-4 h-4" />
          {showXray
            ? t(`底層有 ${payload.bottomCount} 粒 ＋ 上層有 ${payload.topCount} 粒`, `Bottom: ${payload.bottomCount} + Top: ${payload.topCount}`)
            : t('👁️ 分層透視看清楚', '👁️ X-Ray Layers')}
        </button>

        {hintBanner}

        <div className="grid grid-cols-4 gap-3 w-full max-w-sm">
          {payload.options.map((opt) => (
            <button
              key={opt}
              onClick={() => onAnswer(opt)}
              className="py-4 rounded-2xl bg-white border-2 border-b-4 border-[#DDD2BE] hover:border-[#4E7A56] text-2xl sm:text-3xl font-black text-[#4A3B2C]"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (widgetType === 'rhythm_train') {
    if (payload.mode === 'stairs') {
      return (
        <div className="flex flex-col items-center gap-6 py-4">
          <div className="flex items-end justify-center gap-4 h-40">
            {payload.cols.map((h, idx) => {
              const c = BLOCK_COLORS[idx + 1] || BLOCK_COLORS[3];
              return (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <div className="flex flex-col gap-1">
                    {Array.from({ length: h }).map((_, bi) => (
                      <div
                        key={bi}
                        style={{ backgroundColor: c.bg, borderColor: c.border }}
                        className="w-11 h-5 rounded-md border-2"
                      />
                    ))}
                  </div>
                  <span className="font-black text-base text-[#4A3B2C]">{h}</span>
                </div>
              );
            })}
            <div className="flex flex-col items-center gap-1">
              <div className="w-12 h-28 rounded-xl border-2 border-dashed border-[#D9A043] bg-[#FFF8E6] flex items-center justify-center font-black text-2xl text-[#8A6216]">
                ?
              </div>
              <span className="font-black text-base text-[#8A6216]">?</span>
            </div>
          </div>
          {hintBanner}
          <div className="grid grid-cols-4 gap-3 w-full max-w-sm">
            {payload.options.map((opt) => (
              <button
                key={opt}
                onClick={() => onAnswer(opt)}
                className="py-4 rounded-2xl bg-white border-2 border-b-4 border-[#DDD2BE] hover:border-[#4E7A56] text-2xl sm:text-3xl font-black text-[#4A3B2C]"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      );
    }

    const playTrainSong = () => {
      payload.sequence.forEach((item, idx) => {
        setTimeout(() => {
          setPlayingCar(idx);
          const actual = item || trainPicked;
          if (actual && soundEnabled) soundFX.playInstrument(actual);
        }, idx * 420);
      });
      setTimeout(() => setPlayingCar(-1), payload.sequence.length * 420 + 200);
    };

    return (
      <div className="flex flex-col items-center gap-5 py-3 w-full">
        <div className="w-full max-w-xl overflow-x-auto pb-2">
          <div className="flex items-end justify-center gap-2 min-w-[460px] p-4 rounded-3xl bg-[#F5F9FA] border-2 border-[#D7E4E8]">
            <div className="text-4xl mr-1">🚂</div>
            {payload.sequence.map((item, idx) => {
              const shown = item || trainPicked;
              const meta = shown ? payload.instMap[shown] : null;
              const isPlaying = playingCar === idx;
              return (
                <div
                  key={idx}
                  style={
                    meta
                      ? { backgroundColor: meta.bg, borderColor: meta.border }
                      : { backgroundColor: '#FFFDF5', borderColor: '#D9A043' }
                  }
                  className={`w-16 h-20 rounded-2xl border-2 flex flex-col items-center justify-center transition ${
                    !item ? 'border-dashed' : ''
                  } ${isPlaying ? 'scale-110 -translate-y-2 shadow-md' : ''}`}
                >
                  <span className="text-2xl">{meta ? meta.emoji : '❓'}</span>
                  <span className="text-xs font-black text-[#4A3B2C] mt-1">
                    {meta ? meta.labelZh : '?'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-center gap-4">
          {payload.choices.map((ch) => (
            <button
              key={ch.id}
              onClick={() => {
                if (soundEnabled) soundFX.playInstrument(ch.id);
                setTrainPicked(ch.id);
                onAnswer(ch.id);
              }}
              style={{ backgroundColor: ch.bg, borderColor: ch.border }}
              className="w-24 py-3 rounded-2xl border-2 border-b-4 flex flex-col items-center gap-1 hover:scale-105 active:scale-95 transition"
            >
              <span className="text-3xl">{ch.emoji}</span>
              <span className="text-base font-black text-[#4A3B2C]">{ch.labelZh}</span>
            </button>
          ))}
        </div>

        {hintBanner}

        <button
          onClick={playTrainSong}
          className="px-5 py-2.5 rounded-full bg-white border-2 border-[#E6DFD1] font-extrabold text-base text-[#4A3B2C] hover:bg-[#FAF7F0] flex items-center gap-2"
        >
          <Music className="w-4 h-4 text-[#4E7A56]" />
          {t('播放節奏火車', 'Play Rhythm Train!')}
        </button>
      </div>
    );
  }

  if (widgetType === 'place_value') {
    const renderBlocks = (num, colorHex) => {
      const tens = Math.floor(num / 10);
      const ones = num % 10;
      return (
        <div className="flex items-end gap-2 p-3 rounded-2xl bg-white border-2 border-[#E6DFD1]">
          {Array.from({ length: tens }).map((_, i) => (
            <div
              key={`t_${i}`}
              style={{ backgroundColor: colorHex }}
              className="w-4 h-20 rounded-md border border-black/15 flex flex-col justify-between p-0.5"
            >
              {Array.from({ length: 5 }).map((__, j) => (
                <div key={j} className="w-full h-0.5 bg-white/40" />
              ))}
            </div>
          ))}
          {ones > 0 && (
            <div className="grid grid-cols-2 gap-1">
              {Array.from({ length: ones }).map((_, i) => (
                <div
                  key={`o_${i}`}
                  style={{ backgroundColor: colorHex }}
                  className="w-3.5 h-3.5 rounded-xs border border-black/15"
                />
              ))}
            </div>
          )}
        </div>
      );
    };

    return (
      <div className="flex flex-col items-center gap-5 py-2">
        <div className="text-3xl sm:text-4xl font-black text-[#4A3B2C] bg-[#FFF8E6] px-6 py-2 rounded-full border-2 border-[#F0DCA8]">
          {payload.a} {payload.opSymbol} {payload.b} = ?
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {renderBlocks(payload.a, '#4AA88D')}
          <span className="text-3xl font-black text-[#8E7F6F]">{payload.opSymbol}</span>
          {renderBlocks(payload.b, '#F4C063')}
        </div>
        {hintBanner}
        <div className="grid grid-cols-4 gap-3 w-full max-w-sm">
          {payload.options.map((opt) => (
            <button
              key={opt}
              onClick={() => onAnswer(opt)}
              className="py-4 rounded-2xl bg-white border-2 border-b-4 border-[#DDD2BE] hover:border-[#4E7A56] text-2xl sm:text-3xl font-black text-[#4A3B2C]"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-5 py-2">
      <div className="text-3xl sm:text-4xl font-black text-[#4A3B2C] bg-[#FFF8E6] px-6 py-2 rounded-full border-2 border-[#F0DCA8]">
        {payload.mode === 'mul'
          ? `${payload.rows} × ${payload.cols} = ?`
          : `${payload.total} ÷ ${payload.rows} = ?`}
      </div>

      <div className="p-4 rounded-3xl bg-white border-2 border-[#E6DFD1] space-y-2">
        {Array.from({ length: payload.rows }).map((_, r) => (
          <div
            key={r}
            className={`flex gap-1.5 p-1 rounded-xl ${
              payload.mode === 'div' || showHint ? 'bg-[#EBF5ED] border border-dashed border-[#7AA882]' : ''
            }`}
          >
            {Array.from({ length: payload.cols }).map((__, c) => (
              <div
                key={c}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#8CC272] border-2 border-[#6EA355]"
              />
            ))}
          </div>
        ))}
      </div>

      {hintBanner}

      <div className="grid grid-cols-4 gap-3 w-full max-w-sm">
        {payload.options.map((opt) => (
          <button
            key={opt}
            onClick={() => onAnswer(opt)}
            className="py-4 rounded-2xl bg-white border-2 border-b-4 border-[#DDD2BE] hover:border-[#4E7A56] text-2xl sm:text-3xl font-black text-[#4A3B2C]"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 7. CREATOR TREEHOUSE (KIDS QUIZ PARENTS!)
// ==========================================
const CreatorTreehouse = ({ lang, soundEnabled, creatorWins, onWin, onBack }) => {
  const t = (zh, en) => (lang === 'zh-HK' ? zh : en);
  const [puzzleType, setPuzzleType] = useState('bridge');
  const [phase, setPhase] = useState('design');

  const [bridgeTotal, setBridgeTotal] = useState(10);
  const [bridgeStart, setBridgeStart] = useState(4);

  const [scaleLeft, setScaleLeft] = useState([3, 4]);
  const [solveGuess, setSolveGuess] = useState(null);
  const [wrongMsg, setWrongMsg] = useState(false);

  const expectedAnswer =
    puzzleType === 'bridge'
      ? bridgeTotal - bridgeStart
      : scaleLeft.reduce((s, n) => s + n, 0);

  const handleSolveAttempt = (val) => {
    setSolveGuess(val);
    if (val === expectedAnswer) {
      if (soundEnabled) soundFX.playCorrect();
      setPhase('won');
      onWin();
    } else {
      if (soundEnabled) soundFX.playWrong();
      setWrongMsg(true);
      setTimeout(() => setWrongMsg(false), 900);
    }
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-[#E6DFD1] p-5 sm:p-7 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[#E6DFD1] pb-4">
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-full bg-[#FAF7F0] border-2 border-[#E6DFD1] font-extrabold text-base flex items-center gap-1.5 hover:bg-[#F1EAD9]"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('返回主頁', 'Back')}
        </button>
        <div className="font-extrabold text-xl text-[#4A3B2C] flex items-center gap-2">
          🎨 {t('小小出題家樹屋', 'Creator Treehouse')}
        </div>
        <div className="px-3 py-1 rounded-full bg-[#FFF8E6] border border-[#F0DCA8] text-xs font-extrabold text-[#8A6216]">
          🏆 {t(`已挑戰成功 ${creatorWins} 次`, `${creatorWins} Challenges Won`)}
        </div>
      </div>

      {phase === 'design' && (
        <div className="flex flex-col items-center gap-5">
          <p className="text-base font-bold text-[#6E5D4D] text-center">
            {t('請設定題目內容，完成後按「鎖定題目」考驗家長。', 'Be the teacher today! Design a puzzle and challenge your parents!')}
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => setPuzzleType('bridge')}
              className={`px-4 py-2 rounded-full border-2 font-extrabold text-sm sm:text-base ${
                puzzleType === 'bridge'
                  ? 'bg-[#EBF5ED] border-[#4E7A56] text-[#4E7A56]'
                  : 'bg-white border-[#E6DFD1]'
              }`}
            >
              🌉 {t('斷橋題目', 'Bridge Puzzle')}
            </button>
            <button
              onClick={() => setPuzzleType('scale')}
              className={`px-4 py-2 rounded-full border-2 font-extrabold text-sm sm:text-base ${
                puzzleType === 'scale'
                  ? 'bg-[#EBF5ED] border-[#4E7A56] text-[#4E7A56]'
                  : 'bg-white border-[#E6DFD1]'
              }`}
            >
              ⚖️ {t('天秤題目', 'Scale Puzzle')}
            </button>
          </div>

          {puzzleType === 'bridge' ? (
            <div className="w-full max-w-lg space-y-4 flex flex-col items-center">
              <div className="flex flex-wrap justify-center gap-4">
                <div className="flex items-center gap-2 bg-[#FFF8E6] px-3 py-1.5 rounded-full border border-[#F0DCA8]">
                  <span className="font-extrabold text-base">{t(`總長：${bridgeTotal}`, `Total: ${bridgeTotal}`)}</span>
                  <button
                    onClick={() => {
                      const next = Math.max(5, bridgeTotal - 1);
                      setBridgeTotal(next);
                      if (bridgeStart >= next) setBridgeStart(next - 1);
                    }}
                    className="w-7 h-7 rounded-full bg-white border font-black"
                  >
                    −
                  </button>
                  <button
                    onClick={() => setBridgeTotal(Math.min(12, bridgeTotal + 1))}
                    className="w-7 h-7 rounded-full bg-white border font-black"
                  >
                    +
                  </button>
                </div>

                <div className="flex items-center gap-2 bg-[#FFF8E6] px-3 py-1.5 rounded-full border border-[#F0DCA8]">
                  <span className="font-extrabold text-base">{t(`已放：${bridgeStart}`, `Placed: ${bridgeStart}`)}</span>
                  <button
                    onClick={() => setBridgeStart(Math.max(1, bridgeStart - 1))}
                    className="w-7 h-7 rounded-full bg-white border font-black"
                  >
                    −
                  </button>
                  <button
                    onClick={() => setBridgeStart(Math.min(bridgeTotal - 1, bridgeStart + 1))}
                    className="w-7 h-7 rounded-full bg-white border font-black"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="w-full p-4 rounded-2xl bg-[#EDF7FB] border-2 border-[#C7E0EC] flex items-center gap-2">
                <span className="text-2xl">🌳</span>
                <div className="flex-1 h-11 rounded-xl border-2 border-dashed border-[#8DB7C9] bg-white/60 p-1 flex">
                  <div
                    style={{ width: `${(bridgeStart / bridgeTotal) * 100}%` }}
                    className="h-full rounded-lg bg-[#9E7CC1] text-white font-black flex items-center justify-center text-lg"
                  >
                    {bridgeStart}
                  </div>
                </div>
                <span className="text-2xl">🚩</span>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-md space-y-4 flex flex-col items-center">
              <div className="p-4 rounded-2xl bg-[#FAF7F0] border-2 border-[#E6DFD1] w-full flex flex-col items-center gap-2">
                <div className="text-sm font-bold text-[#7C6A58]">
                  {t('點擊下方積木加至左盤（最多 2 塊）：', 'Tap blocks to add to left pan (max 2):')}
                </div>
                <div className="flex gap-2 min-h-[48px] items-center">
                  {scaleLeft.map((n, i) => (
                    <button
                      key={i}
                      onClick={() => setScaleLeft((p) => p.filter((_, idx) => idx !== i))}
                      style={{
                        backgroundColor: BLOCK_COLORS[n].bg,
                        borderColor: BLOCK_COLORS[n].border,
                        color: BLOCK_COLORS[n].text,
                      }}
                      className="w-12 h-12 rounded-xl border-2 font-black text-lg"
                      title={t('點擊移除', 'Tap to remove')}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <button
                    key={n}
                    onClick={() => {
                      if (scaleLeft.length < 2) setScaleLeft((p) => [...p, n]);
                    }}
                    style={{
                      backgroundColor: BLOCK_COLORS[n].bg,
                      borderColor: BLOCK_COLORS[n].border,
                      color: BLOCK_COLORS[n].text,
                    }}
                    className="w-11 h-11 rounded-xl border-2 font-black"
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            disabled={puzzleType === 'scale' && scaleLeft.length === 0}
            onClick={() => {
              if (soundEnabled) soundFX.playClick();
              setSolveGuess(null);
              setPhase('solve');
            }}
            className="px-7 py-3 rounded-2xl bg-[#D98829] disabled:opacity-40 text-white font-extrabold text-lg shadow-md hover:bg-[#BF741F]"
          >
            🔒 {t('鎖定題目，請家長作答', 'Lock Puzzle & Quiz Parents!')}
          </button>
        </div>
      )}

      {phase === 'solve' && (
        <div className="flex flex-col items-center gap-5 py-3">
          <div className="px-5 py-2 rounded-full bg-[#FFF8E6] border-2 border-[#F0DCA8] font-extrabold text-base text-[#8A6216]">
            👨‍👩‍👧 {t('請家長選出答案：', 'Parents, solve this puzzle!')}
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#4A3B2C]">
            {puzzleType === 'bridge'
              ? `${bridgeStart} + ? = ${bridgeTotal}`
              : `${scaleLeft.join(' + ')} = ?`}
          </div>
          {wrongMsg && (
            <div className="text-base font-extrabold text-[#D95B5B]">
              {t('答案未正確，請再計算一次。', 'Oops! Try calculating again!')}
            </div>
          )}
          <div className="flex flex-wrap justify-center gap-2.5 max-w-md">
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                onClick={() => handleSolveAttempt(n)}
                className="w-13 h-13 rounded-2xl bg-white border-2 border-b-4 border-[#DDD2BE] hover:border-[#4E7A56] font-black text-2xl text-[#4A3B2C]"
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === 'won' && (
        <div className="flex flex-col items-center gap-4 py-6 text-center">
          <div className="text-6xl">🎉🏆</div>
          <h3 className="text-2xl font-black text-[#4E7A56]">
            {t(`回答正確！答案是 ${expectedAnswer}。`, `Correct! The answer is ${expectedAnswer}!`)}
          </h3>
          <button
            onClick={() => setPhase('design')}
            className="px-7 py-3 rounded-2xl bg-[#4E7A56] text-white font-extrabold text-lg shadow-md"
          >
            {t('再出一題', 'Create Another Puzzle!')}
          </button>
        </div>
      )}
    </div>
  );
};

// ==========================================
// 8. MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [save, setSave] = useState(loadSave);
  const [view, setView] = useState('home');
  const [showAllIslands, setShowAllIslands] = useState(false);

  const [practiceWidget, setPracticeWidget] = useState(null);
  const [practiceQ, setPracticeQ] = useState(null);
  const [practiceScore, setPracticeScore] = useState(0);
  const [showPracticeMilestone, setShowPracticeMilestone] = useState(false);

  const [feedback, setFeedback] = useState(null);
  const [hintOpened, setHintOpened] = useState(false);
  const [shake, setShake] = useState(false);
  const [avatarBounce, setAvatarBounce] = useState(false);

  const [gachaSpinning, setGachaSpinning] = useState(false);
  const [gachaResult, setGachaResult] = useState(null);

  const [activeSlot, setActiveSlot] = useState('hat');
  const [customImages, setCustomImages] = useState({});

  const [showParentLock, setShowParentLock] = useState(false);
  const [parentLockInput, setParentLockInput] = useState('');
  const [parentLockError, setParentLockError] = useState(false);
  const [showDailyComplete, setShowDailyComplete] = useState(false);
  const [showRestModal, setShowRestModal] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [availableVoices, setAvailableVoices] = useState([]);
  const [timeLeftSec, setTimeLeftSec] = useState(() => (save.profile.dailyTimeLimitMin || 15) * 60);
  const [parentToast, setParentToast] = useState('');

  const triggerParentToast = useCallback((msg) => {
    setParentToast(msg);
    setTimeout(() => setParentToast((cur) => (cur === msg ? '' : cur)), 3200);
  }, []);

  const lang = save.profile.language || 'zh-HK';
  const t = useCallback((zh, en) => (lang === 'zh-HK' ? zh : en), [lang]);
  const getSpeechPrompt = useCallback(
    (q) => {
      if (!q) return '';
      if (lang === 'zh-HK') return q.speechZh || q.promptZh;
      return q.speechEn || q.promptEn;
    },
    [lang]
  );

  useEffect(() => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    } catch {}
  }, [save]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    const syncVoices = () => {
      const list = window.speechSynthesis.getVoices() || [];
      if (list.length > 0) setAvailableVoices(list);
    };
    syncVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', syncVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', syncVoices);
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeftSec((prev) => {
        if (prev <= 1) {
          setShowRestModal(true);
          return (save.profile.dailyTimeLimitMin || 15) * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [save.profile.dailyTimeLimitMin]);

  const cantoneseVoices = getCantoneseVoices(availableVoices);
  const activeCantoneseVoice =
    availableVoices.find((v) => v.voiceURI === save.profile.selectedVoiceURI) ||
    cantoneseVoices[0] ||
    null;

  const speak = useCallback(
    (text, forceEnabled = null, overrideURI = null) => {
      const shouldSpeak = forceEnabled !== null ? forceEnabled : save.profile.soundEnabled;
      const uri = overrideURI !== null ? overrideURI : save.profile.selectedVoiceURI;
      speakText(text, lang, shouldSpeak, uri, availableVoices);
    },
    [lang, save.profile.soundEnabled, save.profile.selectedVoiceURI, availableVoices]
  );

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleChangeAgeTier = (newTier) => {
    if (save.profile.soundEnabled) soundFX.playClick();
    setSave((prev) => ({
      ...prev,
      profile: { ...prev.profile, ageTier: newTier },
      dailyChallenge: prev.dailyChallenge.isCompleted
        ? prev.dailyChallenge
        : {
            ...prev.dailyChallenge,
            currentIndex: 0,
            questions: generateDailyQuestions(newTier, prev.profile.enabledOps),
          },
    }));
  };

  const startPractice = (widgetType) => {
    if (save.profile.soundEnabled) soundFX.playClick();
    if (widgetType === 'creator_treehouse') {
      setView('creator');
      return;
    }
    setPracticeWidget(widgetType);
    setPracticeScore(0);
    const q = generateSingleQuestion(1, save.profile.ageTier, save.profile.enabledOps, widgetType);
    setPracticeQ(q);
    setFeedback(null);
    setHintOpened(false);
    setView('practice');
    speak(getSpeechPrompt(q));
  };

  const activeQuestion =
    view === 'daily'
      ? save.dailyChallenge.questions[save.dailyChallenge.currentIndex]
      : view === 'practice'
      ? practiceQ
      : null;

  useEffect(() => {
    if ((view === 'daily' || view === 'practice') && activeQuestion) {
      setHintOpened(false);
    }
  }, [view, activeQuestion?.id]);

  useEffect(() => {
    if (view === 'daily' && activeQuestion) {
      speak(getSpeechPrompt(activeQuestion));
    }
  }, [view, save.dailyChallenge.currentIndex, speak, getSpeechPrompt]);

  const handleAnswer = (selected) => {
    if (!activeQuestion || feedback === 'correct') return;

    if (selected === activeQuestion.payload.answer) {
      if (save.profile.soundEnabled) {
        soundFX.playCorrect();
        speak(t('好叻呀！答啱晒！', 'Awesome! You got it!'), true);
      }
      setFeedback('correct');
      setAvatarBounce(true);
      setTimeout(() => setAvatarBounce(false), 900);

      setTimeout(() => {
        setFeedback(null);
        setHintOpened(false);
        if (view === 'daily') {
          setSave((prev) => {
            const dc = { ...prev.dailyChallenge };
            const qs = [...dc.questions];
            qs[dc.currentIndex] = { ...qs[dc.currentIndex], isCorrect: true };
            const isLast = dc.currentIndex >= qs.length - 1;

            if (isLast) {
              const alreadyClaimed = dc.rewardClaimed;
              const correctFirstTry = qs.filter((q) => q.attempts === 0).length;
              const newHist = [
                {
                  date: getTodayStr(),
                  ageTier: prev.profile.ageTier,
                  accuracyRate: Math.round((correctFirstTry / qs.length) * 100),
                },
                ...(prev.learningStats.recentHistory || []).slice(0, 6),
              ];
              setShowDailyComplete(true);
              return {
                ...prev,
                economy: {
                  ...prev.economy,
                  gachaCoins: alreadyClaimed ? prev.economy.gachaCoins : prev.economy.gachaCoins + 1,
                  streakDays:
                    prev.economy.lastCompletedDate === getTodayStr()
                      ? prev.economy.streakDays
                      : prev.economy.streakDays + 1,
                  lastCompletedDate: getTodayStr(),
                },
                dailyChallenge: {
                  ...dc,
                  questions: qs,
                  isCompleted: true,
                  rewardClaimed: true,
                },
                learningStats: { recentHistory: newHist },
              };
            }

            return {
              ...prev,
              dailyChallenge: {
                ...dc,
                questions: qs,
                currentIndex: dc.currentIndex + 1,
              },
            };
          });
        } else if (view === 'practice') {
          const nextScore = practiceScore + 1;
          setPracticeScore(nextScore);
          if (nextScore % 10 === 0) {
            setShowPracticeMilestone(true);
            return;
          }
          const nextQ = generateSingleQuestion(
            nextScore + 1,
            save.profile.ageTier,
            save.profile.enabledOps,
            practiceWidget
          );
          setPracticeQ(nextQ);
          speak(getSpeechPrompt(nextQ));
        }
      }, 950);
    } else {
      setHintOpened(true);
      if (save.profile.soundEnabled) {
        soundFX.playWrong();
        speak(
          activeQuestion.hintZh
            ? `爭少少咋，聽下提示再試多次啦！${activeQuestion.hintZh}`
            : t('爭少少咋，再試多一次啦！', 'Almost! Try one more time!'),
          true
        );
      }
      setFeedback('wrong');
      setShake(true);
      setTimeout(() => setShake(false), 450);

      if (view === 'daily') {
        setSave((prev) => {
          const qs = [...prev.dailyChallenge.questions];
          const idx = prev.dailyChallenge.currentIndex;
          qs[idx] = { ...qs[idx], attempts: (qs[idx].attempts || 0) + 1 };
          return { ...prev, dailyChallenge: { ...prev.dailyChallenge, questions: qs } };
        });
      } else if (view === 'practice') {
        setPracticeQ((prev) => (prev ? { ...prev, attempts: (prev.attempts || 0) + 1 } : prev));
      }
    }
  };

  const handleDrawGacha = () => {
    if (save.economy.gachaCoins < 1 || gachaSpinning) return;
    if (save.profile.soundEnabled) soundFX.playGachaSpin();
    setGachaSpinning(true);
    setGachaResult(null);

    setTimeout(() => {
      const owned = save.wardrobe.ownedIds;
      const unowned = WARDROBE_CATALOG.filter((it) => !owned.includes(it.id));
      let chosen = null;

      if (save.economy.totalPulls < 5 && unowned.length > 0) {
        const missingSlots = SLOTS.map((s) => s.id).filter(
          (slotId) => !owned.some((id) => WARDROBE_CATALOG.find((c) => c.id === id)?.slot === slotId)
        );
        const preferredPool = unowned.filter((it) => missingSlots.includes(it.slot));
        const pool = preferredPool.length > 0 ? preferredPool : unowned;
        chosen = pool[randInt(0, pool.length - 1)];
      } else if (unowned.length > 0 && Math.random() < 0.75) {
        chosen = unowned[randInt(0, unowned.length - 1)];
      } else {
        chosen = WARDROBE_CATALOG[randInt(0, WARDROBE_CATALOG.length - 1)];
      }

      const isDuplicate = owned.includes(chosen.id);
      setSave((prev) => ({
        ...prev,
        economy: {
          ...prev.economy,
          gachaCoins: prev.economy.gachaCoins - 1,
          totalPulls: prev.economy.totalPulls + 1,
          starFragments: isDuplicate ? prev.economy.starFragments + 1 : prev.economy.starFragments,
        },
        wardrobe: {
          ...prev.wardrobe,
          ownedIds: isDuplicate ? prev.wardrobe.ownedIds : [...prev.wardrobe.ownedIds, chosen.id],
        },
      }));

      setGachaSpinning(false);
      setGachaResult({ item: chosen, isDuplicate });
      if (save.profile.soundEnabled) {
        soundFX.playGachaPop();
        speak(
          isDuplicate
            ? t('抽到重複衫仔，變咗一粒閃耀星星碎片！', 'Duplicate! Converted into a Star Fragment!')
            : t(`恭喜你抽到${chosen.nameZh}！`, `You got ${chosen.nameEn}!`),
          true
        );
      }
    }, 950);
  };

  const handleEquip = (item) => {
    if (save.profile.soundEnabled) soundFX.playClick();
    setSave((prev) => ({
      ...prev,
      wardrobe: {
        ...prev.wardrobe,
        equipped: {
          ...prev.wardrobe.equipped,
          [item.slot]: prev.wardrobe.equipped[item.slot] === item.id ? null : item.id,
        },
      },
    }));
  };

  const handleRedeemFragment = (item) => {
    if (save.economy.starFragments < 3) return;
    if (save.profile.soundEnabled) soundFX.playGachaPop();
    setSave((prev) => ({
      ...prev,
      economy: { ...prev.economy, starFragments: prev.economy.starFragments - 3 },
      wardrobe: {
        ...prev.wardrobe,
        ownedIds: [...prev.wardrobe.ownedIds, item.id],
        equipped: { ...prev.wardrobe.equipped, [item.slot]: item.id },
      },
    }));
  };

  const handlePngUpload = (key, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setCustomImages((prev) => ({ ...prev, [key]: e.target.result }));
    };
    reader.readAsDataURL(file);
  };

  const filteredIslands = showAllIslands
    ? GAME_ISLANDS
    : GAME_ISLANDS.filter((g) => g.tiers.includes(save.profile.ageTier));

  const dailyDoneCount = save.dailyChallenge.isCompleted
    ? 10
    : save.dailyChallenge.currentIndex;

  const isHintVisible = hintOpened || (activeQuestion?.attempts || 0) >= 1;

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#4A3B2C] font-sans pb-10">
      <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-sm border-b-2 border-[#E6DFD1] px-3 sm:px-5 py-2.5">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView('home')}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EBF5ED] border-2 border-[#C8DEC9] font-black text-[#3B6443] text-base sm:text-lg hover:bg-[#DEF0E2] transition"
            >
              🌱 {t('森林數數樂', 'Forest Math Fun')}
            </button>
            <div className="hidden sm:flex items-center gap-1 bg-white p-1 rounded-full border-2 border-[#E6DFD1]">
              {AGE_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  onClick={() => handleChangeAgeTier(tier.id)}
                  className={`px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold transition ${
                    save.profile.ageTier === tier.id
                      ? 'bg-[#4E7A56] text-white'
                      : 'text-[#7C6A58] hover:bg-[#FAF7F0]'
                  }`}
                >
                  {t(tier.shortZh, tier.labelEn)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#FFF8E6] border-2 border-[#F0DCA8] text-xs font-extrabold text-[#8A6216]">
              <Clock className="w-3.5 h-3.5" />
              {formatTime(timeLeftSec)}
            </div>

            <button
              onClick={() =>
                setSave((prev) => ({
                  ...prev,
                  profile: {
                    ...prev.profile,
                    language: prev.profile.language === 'zh-HK' ? 'en' : 'zh-HK',
                  },
                }))
              }
              className="px-2.5 py-1.5 rounded-full bg-white border-2 border-[#E6DFD1] text-xs font-extrabold hover:bg-[#FAF7F0]"
            >
              {lang === 'zh-HK' ? '粵 / EN' : 'EN / 粵'}
            </button>

            <button
              onClick={() =>
                setSave((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, soundEnabled: !prev.profile.soundEnabled },
                }))
              }
              className="p-2 rounded-full bg-white border-2 border-[#E6DFD1] hover:bg-[#FAF7F0] transition"
              aria-label="Toggle Sound"
            >
              {save.profile.soundEnabled ? (
                <Volume2 className="w-4 h-4 text-[#4E7A56]" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#B7A995]" />
              )}
            </button>

            <button
              onClick={() => {
                if (save.profile.soundEnabled) soundFX.playClick();
                setShowVoiceModal(true);
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white border-2 border-[#E6DFD1] font-bold text-xs hover:bg-[#FAF7F0] transition"
              title={t('揀選廣東話女聲', 'Choose Cantonese Voice')}
            >
              <Mic className="w-3.5 h-3.5 text-[#4E7A56]" />
              <span className="hidden md:inline">{t('揀聲線', 'Voice')}</span>
            </button>

            <button
              onClick={() => {
                setParentLockInput('');
                setParentLockError(false);
                setShowParentLock(true);
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border-2 border-[#E6DFD1] text-xs font-extrabold hover:bg-[#FAF7F0]"
            >
              <Settings className="w-3.5 h-3.5 text-[#4E7A56]" />
              <span>{t('家長專區', 'Parents')}</span>
            </button>
          </div>
        </div>

        <div className="sm:hidden flex items-center justify-center gap-1 mt-2 bg-white p-1 rounded-full border border-[#E6DFD1]">
          {AGE_TIERS.map((tier) => (
            <button
              key={tier.id}
              onClick={() => handleChangeAgeTier(tier.id)}
              className={`flex-1 py-1 rounded-full text-xs font-extrabold transition ${
                save.profile.ageTier === tier.id ? 'bg-[#4E7A56] text-white' : 'text-[#7C6A58]'
              }`}
            >
              {tier.shortZh}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-3 sm:px-5 pt-5">
        {view === 'home' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white rounded-3xl border-2 border-[#E6DFD1] p-5 shadow-xs flex flex-col items-center">
                <div className="w-full flex items-center justify-between mb-2">
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#FFF8E6] border border-[#F0DCA8] text-[#8A6216] flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-[#E88D72]" />
                    {t(`連續 ${save.economy.streakDays} 日`, `${save.economy.streakDays}d Streak`)}
                  </span>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#EBF5ED] text-[#4E7A56]">
                    {t(`已收集 ${save.wardrobe.ownedIds.length}/${WARDROBE_CATALOG.length}`, `${save.wardrobe.ownedIds.length}/${WARDROBE_CATALOG.length} Items`)}
                  </span>
                </div>

                <div className="w-full flex items-center justify-center gap-1.5 mb-3 bg-[#FAF7F0] p-1 rounded-full border border-[#E6DFD1]">
                  {[
                    { id: 'boy', labelZh: '👦 男仔', labelEn: '👦 Boy' },
                    { id: 'girl', labelZh: '👧 女仔', labelEn: '👧 Girl' },
                  ].map((g) => (
                    <button
                      key={g.id}
                      onClick={() => {
                        if (save.profile.soundEnabled) soundFX.playClick();
                        setSave((prev) => ({
                          ...prev,
                          profile: { ...prev.profile, gender: g.id },
                        }));
                      }}
                      className={`flex-1 py-1 rounded-full text-xs sm:text-sm font-extrabold transition ${
                        (save.profile.gender || 'boy') === g.id
                          ? 'bg-[#4E7A56] text-white shadow-xs'
                          : 'text-[#7C6A58] hover:bg-white'
                      }`}
                    >
                      {t(g.labelZh, g.labelEn)}
                    </button>
                  ))}
                </div>

                <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#F1F8EE] to-[#E5F1E0] border-2 border-[#D7E8D2] py-4 flex flex-col items-center">
                  <span className="absolute top-2.5 right-3 text-xs font-bold bg-white/80 px-2.5 py-0.5 rounded-full text-[#6E5D4D]">
                    {t('點我跳一跳！', 'Tap to jump!')}
                  </span>
                  <CharacterAvatar
                    equipped={save.wardrobe.equipped}
                    customImages={customImages}
                    gender={save.profile.gender || 'boy'}
                    size={210}
                    bounce={avatarBounce}
                    onClick={() => {
                      if (save.profile.soundEnabled) soundFX.playClick();
                      setAvatarBounce(true);
                      setTimeout(() => setAvatarBounce(false), 750);
                    }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 w-full mt-4">
                  <button
                    onClick={() => {
                      if (save.profile.soundEnabled) soundFX.playClick();
                      setView('wardrobe');
                    }}
                    className="py-3 rounded-2xl bg-[#FAF7F0] border-2 border-[#E6DFD1] hover:border-[#4E7A56] font-extrabold text-sm sm:text-base flex items-center justify-center gap-1.5 transition active:scale-95"
                  >
                    <Shirt className="w-4 h-4 text-[#4E7A56]" />
                    {t('衣櫃換裝', 'Wardrobe')}
                  </button>
                  <button
                    onClick={() => {
                      if (save.profile.soundEnabled) soundFX.playClick();
                      setGachaResult(null);
                      setView('gacha');
                    }}
                    className="py-3 rounded-2xl bg-[#F4B841] hover:bg-[#E5A72F] text-[#4A3B2C] font-black text-sm sm:text-base flex items-center justify-center gap-1.5 shadow-sm transition active:scale-95"
                  >
                    <Gift className="w-4 h-4" />
                    {t('扭蛋機', 'Gacha')}
                    <span className="px-1.5 py-0.5 rounded-full bg-white text-xs font-black">
                      {save.economy.gachaCoins}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="bg-gradient-to-r from-[#4E7A56] to-[#63946C] rounded-3xl p-5 sm:p-6 text-white shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/20 text-xs sm:text-sm font-extrabold">
                      <Sparkles className="w-3.5 h-3.5 text-[#F4B841]" />
                      {t('每日 10 題挑戰', 'Daily 10-Question Challenge')}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black">
                      {save.dailyChallenge.isCompleted
                        ? t('今日 10 題挑戰已完成，明天可再獲取扭蛋幣。', 'Daily Challenge Complete! See you tomorrow!')
                        : t(`完成餘下 ${10 - dailyDoneCount} 題即可獲得扭蛋幣。`, `${10 - dailyDoneCount} more to win a Gacha Coin!`)}
                    </h2>
                  </div>

                  <button
                    onClick={() => {
                      if (save.profile.soundEnabled) soundFX.playClick();
                      if (save.dailyChallenge.isCompleted) {
                        setView('gacha');
                      } else {
                        setFeedback(null);
                        setHintOpened(false);
                        setView('daily');
                      }
                    }}
                    className="px-6 py-3 rounded-2xl bg-[#F4B841] hover:bg-[#E8AA30] text-[#4A3B2C] font-black text-base sm:text-lg shadow-md active:scale-95 transition flex items-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    {save.dailyChallenge.isCompleted
                      ? t('前往扭蛋機', 'Go to Gacha!')
                      : dailyDoneCount > 0
                      ? t('繼續挑戰', 'Continue')
                      : t('開始每日挑戰', 'Start Daily')}
                  </button>
                </div>

                <div className="mt-4 flex items-center gap-1.5">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-2.5 flex-1 rounded-full transition-all ${
                        idx < dailyDoneCount ? 'bg-[#F4B841]' : 'bg-white/25'
                      }`}
                    />
                  ))}
                  <span className="ml-1 text-lg">🎁</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-black text-lg sm:text-xl text-[#4A3B2C]">
                    🏝️ {t('自由練習小島', 'Explore Math Islands')}
                  </h3>
                  <button
                    onClick={() => setShowAllIslands((p) => !p)}
                    className="text-xs sm:text-sm font-extrabold text-[#4E7A56] bg-[#EBF5ED] px-3.5 py-1.5 rounded-full hover:bg-[#DCF0E0]"
                  >
                    {showAllIslands
                      ? t('只顯示適合此年齡', 'Filter by Age')
                      : t(`顯示全部 ${GAME_ISLANDS.length} 款遊戲`, `Show All ${GAME_ISLANDS.length} Games`)}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                  {filteredIslands.map((island) => (
                    <button
                      key={island.id}
                      onClick={() => startPractice(island.id)}
                      className="text-left bg-white rounded-3xl border-2 border-[#E6DFD1] hover:border-[#4E7A56] p-4 shadow-xs hover:shadow-md active:scale-[0.98] transition flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="w-11 h-11 rounded-2xl bg-[#FAF7F0] border border-[#E6DFD1] flex items-center justify-center text-2xl">
                          {island.icon}
                        </span>
                        <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#EBF5ED] text-[#4E7A56]">
                          {island.badgeZh}
                        </span>
                      </div>
                      <div>
                        <div className="font-black text-base sm:text-lg text-[#4A3B2C]">
                          {t(island.titleZh, island.titleEn)}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-[#8E7F6F] mt-0.5">
                          {t(island.descZh, island.descEn)}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {(view === 'daily' || view === 'practice') && activeQuestion && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border-2 border-[#E6DFD1] p-4 sm:p-5 flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3.5 min-w-0">
                <CharacterAvatar
                  equipped={save.wardrobe.equipped}
                  customImages={customImages}
                  gender={save.profile.gender || 'boy'}
                  size={60}
                  headOnly
                  bounce={avatarBounce}
                />
                <p className="font-black text-lg sm:text-2xl text-[#4A3B2C] leading-snug">
                  {t(activeQuestion.promptZh, activeQuestion.promptEn)}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {activeQuestion.hintZh && !isHintVisible && (
                  <button
                    onClick={() => {
                      setHintOpened(true);
                      if (save.profile.soundEnabled) {
                        soundFX.playClick();
                        speak(lang === 'zh-HK' ? activeQuestion.hintZh : activeQuestion.hintEn, true);
                      }
                    }}
                    className="px-3.5 py-2.5 rounded-2xl bg-[#FFF8E6] border-2 border-[#F0DCA8] text-[#8A6216] hover:bg-[#FFEFBF] active:scale-95 transition font-extrabold text-sm sm:text-base flex items-center gap-1.5"
                    title={t('查看提示', 'Show Hint')}
                  >
                    <Bell className="w-4 h-4 text-[#D98829]" />
                    <span>{t('提示', 'Hint')}</span>
                  </button>
                )}
                <button
                  onClick={() => speak(getSpeechPrompt(activeQuestion), true)}
                  className="p-3 rounded-full bg-[#FFF8E6] border-2 border-[#F0DCA8] text-[#8A6216] hover:bg-[#FFEFBF] active:scale-95 transition"
                  title={t('朗讀題目', 'Read Aloud')}
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div
              className={`bg-white rounded-3xl border-2 p-5 sm:p-7 shadow-sm transition ${
                feedback === 'correct'
                  ? 'border-[#4E7A56] bg-[#F6FBF7]'
                  : feedback === 'wrong'
                  ? 'border-[#E88D72]'
                  : 'border-[#E6DFD1]'
              } ${shake ? 'animate-pulse' : ''}`}
            >
              <div className="flex items-center justify-between border-b border-dashed border-[#E6DFD1] pb-3 mb-5">
                <button
                  onClick={() => setView('home')}
                  className="px-3.5 py-1.5 rounded-full bg-[#FAF7F0] border-2 border-[#E6DFD1] font-extrabold text-sm sm:text-base flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t('返回主頁', 'Home')}
                </button>

                {view === 'daily' ? (
                  <div className="flex items-center gap-2 font-black text-base sm:text-lg text-[#4E7A56]">
                    <span>
                      {t(`每日挑戰第 ${save.dailyChallenge.currentIndex + 1} / 10 題`, `Daily ${save.dailyChallenge.currentIndex + 1} / 10`)}
                    </span>
                  </div>
                ) : (
                  <div className="px-3.5 py-1 rounded-full bg-[#FFF8E6] border border-[#F0DCA8] font-extrabold text-sm sm:text-base text-[#8A6216]">
                    ⭐ {t(`已答對：${practiceScore} 題`, `Score: ${practiceScore}`)}
                  </div>
                )}
              </div>

              <MathWidget
                question={activeQuestion}
                onAnswer={handleAnswer}
                feedback={feedback}
                showHint={isHintVisible}
                lang={lang}
                soundEnabled={save.profile.soundEnabled}
                onSpeak={speak}
              />

              {feedback === 'correct' && (
                <div className="mt-5 text-center font-black text-xl sm:text-2xl text-[#4E7A56]">
                  ✨ {t('回答正確，表現很棒！', 'Awesome! Correct!')}
                </div>
              )}
              {feedback === 'wrong' && (
                <div className="mt-5 text-center font-extrabold text-base sm:text-lg text-[#D96B52]">
                  💪 {t('答案未正確，請參考提示再試一次。', 'Almost there! Try again with the hint.')}
                </div>
              )}
            </div>
          </div>
        )}

        {view === 'creator' && (
          <CreatorTreehouse
            lang={lang}
            soundEnabled={save.profile.soundEnabled}
            creatorWins={save.economy.creatorWins || 0}
            onWin={() =>
              setSave((prev) => ({
                ...prev,
                economy: { ...prev.economy, creatorWins: (prev.economy.creatorWins || 0) + 1 },
              }))
            }
            onBack={() => setView('home')}
          />
        )}

        {view === 'gacha' && (
          <div className="bg-white rounded-3xl border-2 border-[#E6DFD1] p-5 sm:p-7 shadow-sm max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setView('home')}
                className="px-4 py-2 rounded-full bg-[#FAF7F0] border-2 border-[#E6DFD1] font-extrabold text-sm flex items-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" />
                {t('返回主頁', 'Home')}
              </button>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-full bg-[#FFF8E6] border-2 border-[#F0DCA8] font-black text-sm text-[#8A6216]">
                  🪙 {t(`扭蛋幣：${save.economy.gachaCoins}`, `Coins: ${save.economy.gachaCoins}`)}
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#F4F0FA] border-2 border-[#DCCCF2] font-black text-sm text-[#6B4C8A]">
                  ⭐ {t(`星星碎片：${save.economy.starFragments}/3`, `Stars: ${save.economy.starFragments}/3`)}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center text-center gap-5">
              <div
                className={`w-56 h-64 rounded-[44px] bg-gradient-to-b from-[#73A87D] to-[#4E7A56] border-4 border-[#3B6443] p-4 flex flex-col items-center justify-between shadow-lg ${
                  gachaSpinning ? 'animate-bounce' : ''
                }`}
              >
                <div className="w-44 h-36 rounded-[32px] bg-[#FAF7F0] border-4 border-[#C8DEC9] flex flex-wrap items-center justify-center gap-2 p-3">
                  {['🔴', '🟡', '🔵', '🟢', '🟣', '🟠'].map((ball, i) => (
                    <span
                      key={i}
                      className={`text-3xl ${gachaSpinning ? 'animate-spin' : ''}`}
                    >
                      {ball}
                    </span>
                  ))}
                </div>
                <div className="w-16 h-16 rounded-full bg-[#F4B841] border-4 border-[#B87D1B] flex items-center justify-center shadow-inner">
                  <div className={`w-10 h-3 rounded-full bg-[#FFF3D1] ${gachaSpinning ? 'animate-spin' : ''}`} />
                </div>
              </div>

              {gachaResult && (
                <div className="w-full max-w-sm rounded-3xl bg-[#FFFDF7] border-2 border-[#F4B841] p-5 shadow-md space-y-3">
                  <div className="text-xs font-extrabold text-[#B87D1B]">
                    {gachaResult.isDuplicate
                      ? t('✨ 重複服飾自動轉成 1 粒星星碎片！', '✨ Duplicate → +1 Star Fragment!')
                      : t('🎉 獲得全新服飾！', '🎉 NEW ITEM UNLOCKED!')}
                  </div>
                  <div className="text-xl font-black text-[#4A3B2C]">
                    {t(gachaResult.item.nameZh, gachaResult.item.nameEn)}
                  </div>
                  <button
                    onClick={() => {
                      handleEquip(gachaResult.item);
                      setView('wardrobe');
                    }}
                    className="w-full py-2.5 rounded-2xl bg-[#4E7A56] text-white font-extrabold text-sm hover:bg-[#3F6646]"
                  >
                    👕 {t('立即試穿！', 'Try On Now!')}
                  </button>
                </div>
              )}

              <button
                disabled={save.economy.gachaCoins < 1 || gachaSpinning}
                onClick={handleDrawGacha}
                className="px-10 py-4 rounded-3xl bg-[#F4B841] disabled:opacity-40 hover:bg-[#E5A72F] text-[#4A3B2C] font-black text-lg shadow-md active:scale-95 transition"
              >
                {gachaSpinning
                  ? t('扭緊蛋……', 'Spinning...')
                  : save.economy.gachaCoins > 0
                  ? t('🪙 投幣扭蛋！', '🪙 Spin Gacha!')
                  : t('完成每日 10 題拎扭蛋幣！', 'Finish Daily 10 to Get Coins!')}
              </button>
            </div>
          </div>
        )}

        {view === 'wardrobe' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 bg-white rounded-3xl border-2 border-[#E6DFD1] p-5 flex flex-col items-center gap-4">
              <div className="w-full flex items-center justify-between">
                <button
                  onClick={() => setView('home')}
                  className="px-3.5 py-1.5 rounded-full bg-[#FAF7F0] border-2 border-[#E6DFD1] font-extrabold text-xs flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t('返回主頁', 'Home')}
                </button>
                <button
                  onClick={() =>
                    setSave((prev) => ({
                      ...prev,
                      wardrobe: {
                        ...prev.wardrobe,
                        equipped: { hat: null, top: null, bottom: null, socks: null, shoes: null },
                      },
                    }))
                  }
                  className="text-xs font-extrabold text-[#8E7F6F] hover:text-[#4A3B2C]"
                >
                  {t('全部除低', 'Clear All')}
                </button>
              </div>

              <div className="w-full rounded-3xl bg-[#F1F8EE] border-2 border-[#D7E8D2] py-5">
                <CharacterAvatar
                  equipped={save.wardrobe.equipped}
                  customImages={customImages}
                  gender={save.profile.gender || 'boy'}
                  size={250}
                />
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-3xl border-2 border-[#E6DFD1] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-black text-lg">👕 {t('森林衣櫃', 'Forest Wardrobe')}</h2>
                <span className="px-3 py-1 rounded-full bg-[#F4F0FA] border border-[#DCCCF2] text-xs font-extrabold text-[#6B4C8A]">
                  ⭐ {t(`星星碎片：${save.economy.starFragments}/3（滿 3 粒可兌換）`, `Stars: ${save.economy.starFragments}/3`)}
                </span>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                {SLOTS.map((sl) => (
                  <button
                    key={sl.id}
                    onClick={() => setActiveSlot(sl.id)}
                    className={`px-4 py-2 rounded-2xl border-2 font-extrabold text-sm shrink-0 transition ${
                      activeSlot === sl.id
                        ? 'bg-[#4E7A56] border-[#4E7A56] text-white'
                        : 'bg-[#FAF7F0] border-[#E6DFD1] text-[#6E5D4D]'
                    }`}
                  >
                    {sl.icon} {t(sl.labelZh, sl.labelEn)}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WARDROBE_CATALOG.filter((it) => it.slot === activeSlot).map((item) => {
                  const isOwned = save.wardrobe.ownedIds.includes(item.id);
                  const isEquipped = save.wardrobe.equipped[item.slot] === item.id;
                  const setMeta = OUTFIT_SETS.find((s) => s.id === item.setId);
                  return (
                    <div
                      key={item.id}
                      className={`p-3.5 rounded-2xl border-2 flex items-center justify-between gap-3 ${
                        isEquipped
                          ? 'bg-[#EBF5ED] border-[#4E7A56]'
                          : isOwned
                          ? 'bg-[#FAF7F0] border-[#E6DFD1]'
                          : 'bg-[#F8F6F2] border-dashed border-[#DDD4C5] opacity-80'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-11 h-11 rounded-xl bg-white border border-[#E6DFD1] flex items-center justify-center text-2xl shrink-0">
                          {setMeta?.emoji}
                        </span>
                        <div className="min-w-0">
                          <div className="font-extrabold text-sm truncate">
                            {t(item.nameZh, item.nameEn)}
                          </div>
                          <div className="text-[11px] font-bold text-[#8E7F6F]">
                            {t(setMeta?.nameZh, setMeta?.nameEn)}
                          </div>
                        </div>
                      </div>

                      {isOwned ? (
                        <button
                          onClick={() => handleEquip(item)}
                          className={`px-3.5 py-1.5 rounded-xl font-extrabold text-xs shrink-0 ${
                            isEquipped
                              ? 'bg-[#4E7A56] text-white'
                              : 'bg-white border-2 border-[#E6DFD1] text-[#4A3B2C]'
                          }`}
                        >
                          {isEquipped ? t('著緊', 'On') : t('著上身', 'Wear')}
                        </button>
                      ) : save.economy.starFragments >= 3 ? (
                        <button
                          onClick={() => handleRedeemFragment(item)}
                          className="px-3 py-1.5 rounded-xl bg-[#8867A8] text-white font-extrabold text-xs shrink-0"
                        >
                          ⭐ {t('3碎片兌換', 'Redeem')}
                        </button>
                      ) : (
                        <span className="text-xs font-bold text-[#A59887] flex items-center gap-1 shrink-0">
                          <Lock className="w-3.5 h-3.5" /> {t('未解鎖', 'Locked')}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {view === 'parent' && (
          <div className="bg-white rounded-3xl border-2 border-[#E6DFD1] p-5 sm:p-7 space-y-6">
            <div className="flex items-center justify-between border-b border-[#E6DFD1] pb-4">
              <h2 className="font-black text-xl flex items-center gap-2">
                👨‍👩‍👧 {t('家長專區與素材測試台', 'Parent Zone & Asset Tester')}
              </h2>
              <button
                onClick={() => setView('home')}
                className="px-4 py-2 rounded-full bg-[#FAF7F0] border-2 border-[#E6DFD1] font-extrabold text-sm"
              >
                {t('返回主頁', 'Back')}
              </button>
            </div>

            {parentToast && (
              <div className="px-4 py-3 rounded-2xl bg-[#EBF5ED] border-2 border-[#4E7A56] text-[#3B6443] font-extrabold text-sm shadow-xs">
                {parentToast}
              </div>
            )}

            <div className="flex flex-wrap gap-2 text-xs font-extrabold">
              <span className="px-3 py-1.5 rounded-full bg-[#FFF8E6] border border-[#F0DCA8] text-[#8A6216]">
                🪙 {t(`目前扭蛋幣：${save.economy.gachaCoins}`, `Coins: ${save.economy.gachaCoins}`)}
              </span>
              <span className="px-3 py-1.5 rounded-full bg-[#EBF5ED] border border-[#C8DEC9] text-[#4E7A56]">
                👕 {t(`已解鎖服飾：${save.wardrobe.ownedIds.length} / ${WARDROBE_CATALOG.length}`, `Unlocked: ${save.wardrobe.ownedIds.length}/${WARDROBE_CATALOG.length}`)}
              </span>
              <span className="px-3 py-1.5 rounded-full bg-[#FAF7F0] border border-[#E6DFD1] text-[#6E5D4D]">
                🖼️ {t(`暫存試穿圖：${Object.keys(customImages).length} 張`, `Temp PNGs: ${Object.keys(customImages).length}`)}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-extrabold text-sm text-[#6E5D4D]">
                {t('四則運算開關', 'Math Operations')}
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'add', label: '➕ 加法 (+)' },
                  { id: 'sub', label: '➖ 減法 (−)' },
                  { id: 'mul', label: '✖️ 乘法 (×)' },
                  { id: 'div', label: '➗ 除法 (÷)' },
                ].map((op) => (
                  <button
                    key={op.id}
                    onClick={() =>
                      setSave((prev) => ({
                        ...prev,
                        profile: {
                          ...prev.profile,
                          enabledOps: {
                            ...prev.profile.enabledOps,
                            [op.id]: !prev.profile.enabledOps[op.id],
                          },
                        },
                      }))
                    }
                    className={`px-4 py-2 rounded-2xl border-2 font-extrabold text-sm ${
                      save.profile.enabledOps[op.id]
                        ? 'bg-[#EBF5ED] border-[#4E7A56] text-[#4E7A56]'
                        : 'bg-[#FAF7F0] border-[#E6DFD1] text-[#A59887]'
                    }`}
                  >
                    {op.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-extrabold text-sm text-[#6E5D4D]">
                {t('快速測試工具（方便試玩扭蛋與換裝）', 'Quick Demo Tools')}
              </h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    if (save.profile.soundEnabled) soundFX.playGachaPop();
                    const nextCoins = save.economy.gachaCoins + 5;
                    setSave((prev) => ({
                      ...prev,
                      economy: { ...prev.economy, gachaCoins: prev.economy.gachaCoins + 5 },
                    }));
                    triggerParentToast(
                      t(`✅ 已增加 5 個扭蛋幣！目前共有 ${nextCoins} 個！`, `✅ Added 5 Gacha Coins! Total: ${nextCoins}`)
                    );
                  }}
                  className="px-4 py-2 rounded-xl bg-[#F4B841] hover:bg-[#E5A72F] active:scale-95 transition text-[#4A3B2C] font-extrabold text-sm cursor-pointer"
                >
                  +5 扭蛋幣
                </button>
                <button
                  onClick={() => {
                    if (save.profile.soundEnabled) soundFX.playGachaPop();
                    setSave((prev) => ({
                      ...prev,
                      wardrobe: {
                        ...prev.wardrobe,
                        ownedIds: WARDROBE_CATALOG.map((c) => c.id),
                      },
                    }));
                    triggerParentToast(
                      t(`✅ 已解鎖全部 ${WARDROBE_CATALOG.length} 件服飾！而家可以返去「衣櫃換裝」試穿！`, `✅ All ${WARDROBE_CATALOG.length} outfits unlocked! Go to Wardrobe to try them on!`)
                    );
                  }}
                  className="px-4 py-2 rounded-xl bg-[#4E7A56] hover:bg-[#3F6646] active:scale-95 transition text-white font-extrabold text-sm cursor-pointer"
                >
                  一鍵解鎖全 {WARDROBE_CATALOG.length} 件服飾
                </button>
                <button
                  onClick={() => {
                    if (save.profile.soundEnabled) soundFX.playGachaPop();
                    setSave((prev) => ({
                      ...prev,
                      wardrobe: {
                        ...prev.wardrobe,
                        ownedIds: WARDROBE_CATALOG.map((c) => c.id),
                      },
                    }));
                    triggerParentToast(
                      t('✅ 已解鎖全部 25 件服飾！而家可以返去「衣櫃換裝」試穿！', '✅ All 25 outfits unlocked! Go to Wardrobe to try them on!')
                    );
                  }}
                  className="px-4 py-2 rounded-xl bg-[#4E7A56] hover:bg-[#3F6646] active:scale-95 transition text-white font-extrabold text-sm cursor-pointer"
                >
                  一鍵解鎖全 25 件服飾
                </button>
                <button
                  onClick={() => {
                    if (save.profile.soundEnabled) soundFX.playClick();
                    try {
                      localStorage.removeItem(SAVE_KEY);
                    } catch {}
                    setSave(createInitialSave());
                    setCustomImages({});
                    triggerParentToast(
                      t('🔄 已重置全部遊戲進度、扭蛋幣同暫存試穿圖！', '🔄 All progress, coins & uploaded test images reset!')
                    );
                  }}
                  className="px-4 py-2 rounded-xl bg-[#FCE8E6] hover:bg-[#F9D6D2] active:scale-95 transition text-[#B83B2E] font-extrabold text-sm cursor-pointer"
                >
                  重置全部進度
                </button>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-dashed border-[#E6DFD1]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-extrabold text-base text-[#4A3B2C] flex items-center gap-2">
                  <Upload className="w-4 h-4 text-[#4E7A56]" />
                  {t('Nano Banana 2 透明 PNG 疊圖試穿測試', 'Custom Transparent PNG Layer Tester')}
                </h3>
                {Object.keys(customImages).length > 0 && (
                  <button
                    onClick={() => {
                      setCustomImages({});
                      triggerParentToast(t('🧹 已清除所有暫存試穿圖片！', '🧹 Cleared all temporary test PNGs!'));
                    }}
                    className="px-3 py-1 rounded-xl bg-[#FAF7F0] border border-[#E6DFD1] text-xs font-extrabold text-[#B83B2E]"
                  >
                    {t('清除暫存試穿圖', 'Clear Temp PNGs')}
                  </button>
                )}
              </div>
              <p className="text-xs font-bold text-[#7C6A58]">
                {t(
                  '你可以直接上傳去背後嘅 char_base.png 同各套裝散件 PNG，畫面會即時 1:1 套落角色度檢查對位效果！',
                  'Upload transparent PNGs for char_base and outfit pieces to preview 1:1 layering live.'
                )}
              </p>

              <div className="flex justify-center py-2 rounded-2xl bg-[#F1F8EE] border border-[#D7E8D2]">
                <CharacterAvatar
                  equipped={save.wardrobe.equipped}
                  customImages={customImages}
                  gender={save.profile.gender || 'boy'}
                  size={150}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 max-h-64 overflow-y-auto pr-1">
                <label className="p-3 rounded-2xl bg-[#EBF5ED] border-2 border-[#C8DEC9] flex items-center justify-between cursor-pointer text-xs font-extrabold">
                  <span>👦 男仔素體 (char_base)</span>
                  <input
                    type="file"
                    accept="image/png,image/webp,image/jpeg"
                    className="hidden"
                    onChange={(e) => {
                      handlePngUpload('char_base', e.target.files?.[0]);
                      e.target.value = '';
                      triggerParentToast(t('✅ 已載入男仔素體預覽！', '✅ Boy base preview loaded!'));
                    }}
                  />
                  <span className="px-2 py-1 rounded-lg bg-white text-[#4E7A56]">
                    {customImages.char_base ? '已上傳 ✓' : '上傳'}
                  </span>
                </label>

                <label className="p-3 rounded-2xl bg-[#FDF0F3] border-2 border-[#F2C6D2] flex items-center justify-between cursor-pointer text-xs font-extrabold">
                  <span>👧 女仔素體 (char_base_girl)</span>
                  <input
                    type="file"
                    accept="image/png,image/webp,image/jpeg"
                    className="hidden"
                    onChange={(e) => {
                      handlePngUpload('char_base_girl', e.target.files?.[0]);
                      e.target.value = '';
                      triggerParentToast(t('✅ 已載入女仔素體預覽！', '✅ Girl base preview loaded!'));
                    }}
                  />
                  <span className="px-2 py-1 rounded-lg bg-white text-[#B84B6E]">
                    {customImages.char_base_girl ? '已上傳 ✓' : '上傳'}
                  </span>
                </label>

                {WARDROBE_CATALOG.map((item) => (
                  <label
                    key={item.id}
                    className="p-3 rounded-2xl bg-[#FAF7F0] border border-[#E6DFD1] flex items-center justify-between cursor-pointer text-xs font-bold"
                  >
                    <span className="truncate pr-2">{item.nameZh}</span>
                    <input
                      type="file"
                      accept="image/png,image/webp,image/jpeg"
                      className="hidden"
                      onChange={(e) => {
                        handlePngUpload(item.id, e.target.files?.[0]);
                        e.target.value = '';
                        triggerParentToast(t(`✅ 已載入「${item.nameZh}」預覽！`, `✅ Loaded ${item.nameEn}!`));
                      }}
                    />
                    <span className="px-2 py-1 rounded-lg bg-white border border-[#E6DFD1] text-[#4E7A56] shrink-0">
                      {customImages[item.id] ? '已上傳 ✓' : '上傳'}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {showParentLock && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border-2 border-[#E6DFD1] p-6 max-w-xs w-full text-center space-y-4 shadow-xl">
            <div className="flex justify-between items-center">
              <span className="font-extrabold text-base">🔒 {t('家長驗證', 'Parent Gate')}</span>
              <button onClick={() => setShowParentLock(false)} className="p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm font-bold text-[#7C6A58]">
              {t('請輸入正確答案進入家長專區：', 'Solve to enter Parent Zone:')}
            </p>
            <div className="text-2xl font-black text-[#4E7A56]">13 × 6 = ?</div>
            <input
              type="number"
              value={parentLockInput}
              onChange={(e) => {
                setParentLockInput(e.target.value);
                setParentLockError(false);
              }}
              placeholder="78"
              className="w-full text-center text-xl font-black py-2.5 rounded-2xl border-2 border-[#E6DFD1] focus:border-[#4E7A56] outline-none"
            />
            {parentLockError && (
              <div className="text-xs font-bold text-[#D95B5B]">
                {t('答案唔啱，再試下！（提示：78）', 'Incorrect! (Hint: 78)')}
              </div>
            )}
            <button
              onClick={() => {
                if (parentLockInput.trim() === '78') {
                  setShowParentLock(false);
                  setView('parent');
                } else {
                  setParentLockError(true);
                }
              }}
              className="w-full py-2.5 rounded-2xl bg-[#4E7A56] text-white font-extrabold"
            >
              {t('確認進入', 'Unlock')}
            </button>
          </div>
        </div>
      )}

      {showDailyComplete && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border-2 border-[#F4B841] p-7 max-w-sm w-full text-center space-y-4 shadow-xl">
            <div className="text-6xl">🎉🎁</div>
            <h3 className="text-2xl font-black text-[#4E7A56]">
              {t('完成今日 10 題挑戰！', 'Daily 10 Complete!')}
            </h3>
            <p className="text-sm font-bold text-[#7C6A58]">
              {t('你獲得咗 1 個森林扭蛋幣！快啲去抽新衫仔啦！', 'You won 1 Gacha Coin! Go spin for a new outfit!')}
            </p>
            <button
              onClick={() => {
                setShowDailyComplete(false);
                setGachaResult(null);
                setView('gacha');
              }}
              className="w-full py-3 rounded-2xl bg-[#F4B841] text-[#4A3B2C] font-black text-base shadow-md"
            >
              🪙 {t('即刻去扭蛋機！', 'Go to Gacha Machine!')}
            </button>
          </div>
        </div>
      )}

      {showPracticeMilestone && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border-2 border-[#4E7A56] p-7 max-w-sm w-full text-center space-y-4 shadow-xl">
            <div className="text-6xl">🌟🎉</div>
            <h3 className="text-2xl font-black text-[#4E7A56]">
              {t(`好叻呀！已經完成 ${practiceScore} 題！`, `Awesome! ${practiceScore} Questions Done!`)}
            </h3>
            <p className="text-sm font-bold text-[#7C6A58]">
              {t('你想繼續玩多 10 題，定係返去首頁揀其他遊戲？', 'Want to keep playing or go back to the home screen?')}
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                onClick={() => {
                  if (save.profile.soundEnabled) soundFX.playClick();
                  setShowPracticeMilestone(false);
                  const nextQ = generateSingleQuestion(
                    practiceScore + 1,
                    save.profile.ageTier,
                    save.profile.enabledOps,
                    practiceWidget
                  );
                  setPracticeQ(nextQ);
                  setHintOpened(false);
                  speak(getSpeechPrompt(nextQ));
                }}
                className="py-3 rounded-2xl bg-[#4E7A56] hover:bg-[#3F6646] text-white font-black text-sm shadow-md"
              >
                {t('繼續遊戲', 'Continue')}
              </button>
              <button
                onClick={() => {
                  if (save.profile.soundEnabled) soundFX.playClick();
                  setShowPracticeMilestone(false);
                  setView('home');
                }}
                className="py-3 rounded-2xl bg-[#FAF7F0] border-2 border-[#E6DFD1] hover:border-[#4E7A56] text-[#4A3B2C] font-black text-sm"
              >
                {t('回到首頁', 'Back Home')}
              </button>
            </div>
          </div>
        </div>
      )}

      {showRestModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border-2 border-[#C8DEC9] p-7 max-w-sm w-full text-center shadow-xl">
            <div className="text-5xl mb-3">🌿👀</div>
            <h3 className="text-xl font-extrabold text-[#4E7A56] mb-2">
              {t('護眼小休息時間到啦！', 'Time for an Eye Break!')}
            </h3>
            <p className="text-sm font-bold text-[#7C6A58] mb-5">
              {t('望吓遠處綠色植物休息 20 秒，保護精靈大眼睛！', 'Look far away for 20 seconds to rest your eyes!')}
            </p>
            <button
              onClick={() => {
                setShowRestModal(false);
                setTimeLeftSec((save.profile.dailyTimeLimitMin || 15) * 60);
              }}
              className="w-full py-3 rounded-2xl bg-[#4E7A56] text-white font-extrabold"
            >
              {t('休息完畢，繼續玩！', 'Refreshed! Continue')}
            </button>
          </div>
        </div>
      )}

      {showVoiceModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border-2 border-[#E6DFD1] p-6 max-w-md w-full shadow-xl">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-extrabold text-lg text-[#4A3B2C] flex items-center gap-2">
                <Mic className="w-5 h-5 text-[#4E7A56]" />
                {t('揀選廣東話聲線（女聲優先）', 'Choose Cantonese Voice')}
              </h3>
              <button
                onClick={() => setShowVoiceModal(false)}
                className="p-1 rounded-full hover:bg-[#FAF7F0]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {cantoneseVoices.length > 0 ? (
              <>
                <p className="text-xs font-bold text-[#7C6A58] mb-3">
                  {t(
                    '已偵測到你部機支援嘅廣東話聲線，撳一下即可揀選並試聽：',
                    'Detected Cantonese voices on this device. Tap to select & preview:'
                  )}
                </p>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1 mb-4">
                  {cantoneseVoices.map((v, idx) => {
                    const isSelected = activeCantoneseVoice?.voiceURI === v.voiceURI;
                    const isNaturalFemale =
                      /hiugaai|hiumaan|sin-?ji|google|natural|neural|tracy|曉佳|曉曼|善怡/i.test(
                        v.name
                      );
                    return (
                      <button
                        key={v.voiceURI}
                        onClick={() => {
                          setSave((prev) => ({
                            ...prev,
                            profile: { ...prev.profile, selectedVoiceURI: v.voiceURI },
                          }));
                          speak(
                            '哈囉！歡迎嚟到森林數數樂！今日我哋一齊玩數學抽扭蛋啦！',
                            true,
                            v.voiceURI
                          );
                        }}
                        className={`w-full text-left px-4 py-3 rounded-2xl border-2 flex items-center justify-between gap-2 transition ${
                          isSelected
                            ? 'bg-[#EBF5ED] border-[#4E7A56] text-[#4E7A56]'
                            : 'bg-[#FAF7F0] border-[#E6DFD1] hover:border-[#4E7A56]/50'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-extrabold text-sm truncate">{v.name}</div>
                          <div className="text-[11px] font-bold text-[#8E7F6F]">
                            {v.lang}
                            {isNaturalFemale ? ' • ✨ 推薦自然女聲' : idx === 0 ? ' • 預設' : ''}
                          </div>
                        </div>
                        <Volume2 className="w-4 h-4 shrink-0 text-[#4E7A56]" />
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="bg-[#FFF8E6] border-2 border-[#F0DCA8] rounded-2xl p-4 mb-4 text-xs font-bold text-[#8A6216] space-y-2 leading-relaxed">
                <p className="text-sm font-extrabold">
                  ⚠️ 呢個瀏覽器暫時未偵測到「廣東話（zh-HK）」語音包，所以系統先會自動跌落去講普通話！
                </p>
                <p>想即刻聽到超自然嘅廣東話女聲，有 2 個最簡單方法：</p>
                <ul className="list-disc pl-4 space-y-1">
                  <li>
                    <strong>電腦用 Microsoft Edge 瀏覽器</strong>：免費內建真人級廣東話女聲（<strong>HiuGaai 曉佳</strong> / <strong>HiuMaan 曉曼</strong>），唔使安裝任何嘢！
                  </li>
                  <li>
                    <strong>iPad / iPhone / Mac 用 Safari</strong>：內建香港廣東話女聲（<strong>Sinji 善怡</strong>）。
                  </li>
                </ul>
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={() =>
                  speak('哈囉！歡迎嚟到森林數數樂！好叻呀！答啱晒！', true)
                }
                className="flex-1 py-2.5 rounded-xl bg-[#4E7A56] text-white font-extrabold text-sm hover:bg-[#3F6646] flex items-center justify-center gap-1.5"
              >
                <Volume2 className="w-4 h-4" />
                {t('試聽目前聲線', 'Test Current Voice')}
              </button>
              <button
                onClick={() => setShowVoiceModal(false)}
                className="px-5 py-2.5 rounded-xl bg-[#FAF7F0] border-2 border-[#E6DFD1] font-extrabold text-sm"
              >
                {t('完成', 'Done')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}