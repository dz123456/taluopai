import dayjs from 'dayjs';
import { tarotCards } from '../data/tarotCards';

// 获取字符串的哈希值
const getStringHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash);
};

// 基于多因素生成种子
const generateSeed = (userProfile, category, mouseData) => {
  const now = dayjs();
  
  // 基础因素：日期
  const dateSeed = now.year() * 10000 + now.month() * 100 + now.date();
  
  // 用户因素：生日
  let userSeed = 0;
  if (userProfile?.birthday) {
    const birth = dayjs(userProfile.birthday);
    userSeed = birth.year() * 10000 + birth.month() * 100 + birth.date();
  }
  
  // 问题因素：类别
  const categorySeed = getStringHash(category || 'general');
  
  // 时间因素：精确到秒
  const timeSeed = now.hour() * 10000 + now.minute() * 100 + now.second();
  
  // 鼠标轨迹因素
  const mouseSeed = mouseData ? getStringHash(JSON.stringify(mouseData)) : 0;
  
  // 组合所有因素
  const combined = dateSeed + userSeed + categorySeed + timeSeed + mouseSeed;
  return Math.abs(combined);
};

// 伪随机数生成器（基于种子）
const seededRandom = (seed) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

// 抽取多张牌（不重复）
export const drawCards = (count, userProfile, category, mouseData) => {
  const seed = generateSeed(userProfile, category, mouseData);
  const cards = [];
  const usedIndices = new Set();
  
  for (let i = 0; i < count; i++) {
    // 基于种子和索引生成不同的随机数
    let cardIndex;
    do {
      const randomValue = seededRandom(seed + i * 1000 + i * i);
      cardIndex = Math.floor(randomValue * 78);
    } while (usedIndices.has(cardIndex));
    
    usedIndices.add(cardIndex);
    
    // 判断正逆位
    const isReversed = seededRandom(seed + i * 1000 + 500) > 0.5;
    
    cards.push({
      card: tarotCards[cardIndex],
      isReversed,
      index: cardIndex
    });
  }
  
  return cards;
};

// 获取单张牌
export const drawSingleCard = (userProfile, category, mouseData) => {
  const cards = drawCards(1, userProfile, category, mouseData);
  return cards[0];
};

// 记录鼠标轨迹
export const createMouseTracker = () => {
  const points = [];
  
  return {
    addPoint: (x, y) => {
      points.push({ x, y, time: Date.now() });
    },
    get轨迹: () => points,
    getHash: () => {
      if (points.length === 0) return 0;
      const summary = points.map(p => `${Math.round(p.x)},${Math.round(p.y)}`).join('|');
      return getStringHash(summary);
    }
  };
};
