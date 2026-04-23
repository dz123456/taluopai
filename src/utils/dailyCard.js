import dayjs from 'dayjs';
import { tarotCards } from '../data/tarotCards';

// 基于日期生成固定的随机种子
const getDailySeed = (date) => {
  const dateStr = dayjs(date).format('YYYYMMDD');
  let seed = 0;
  for (let i = 0; i < dateStr.length; i++) {
    seed = ((seed << 5) - seed) + dateStr.charCodeAt(i);
    seed |= 0;
  }
  return Math.abs(seed);
};

// 伪随机数生成器
const seededRandom = (seed) => {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
};

// 获取每日塔罗牌
export const getDailyCard = (date = new Date()) => {
  const seed = getDailySeed(date);
  const cardIndex = Math.floor(seededRandom(seed) * 78);
  const isReversed = seededRandom(seed + 1) > 0.5;
  
  return {
    card: tarotCards[cardIndex],
    isReversed,
    date: dayjs(date).format('YYYY-MM-DD')
  };
};

// 随机抽取一张牌（用于手动抽牌）
export const drawRandomCard = () => {
  const cardIndex = Math.floor(Math.random() * 78);
  const isReversed = Math.random() > 0.5;
  
  return {
    card: tarotCards[cardIndex],
    isReversed,
    date: dayjs().format('YYYY-MM-DD HH:mm:ss')
  };
};

// 获取今日日期字符串
export const getTodayString = () => {
  return dayjs().format('YYYY-MM-DD');
};

// 检查是否已经抽过今日牌
export const hasDrawnToday = (lastDrawDate) => {
  return lastDrawDate === getTodayString();
};
