import dayjs from 'dayjs';

// 星座日期范围
const zodiacSigns = [
  { name: '摩羯座', start: '01-01', end: '01-19', symbol: '♑' },
  { name: '水瓶座', start: '01-20', end: '02-18', symbol: '♒' },
  { name: '双鱼座', start: '02-19', end: '03-20', symbol: '♓' },
  { name: '白羊座', start: '03-21', end: '04-19', symbol: '♈' },
  { name: '金牛座', start: '04-20', end: '05-20', symbol: '♉' },
  { name: '双子座', start: '05-21', end: '06-21', symbol: '♊' },
  { name: '巨蟹座', start: '06-22', end: '07-22', symbol: '♋' },
  { name: '狮子座', start: '07-23', end: '08-22', symbol: '♌' },
  { name: '处女座', start: '08-23', end: '09-22', symbol: '♍' },
  { name: '天秤座', start: '09-23', end: '10-23', symbol: '♎' },
  { name: '天蝎座', start: '10-24', end: '11-22', symbol: '♏' },
  { name: '射手座', start: '11-23', end: '12-21', symbol: '♐' },
  { name: '摩羯座', start: '12-22', end: '12-31', symbol: '♑' }
];

// 根据生日计算星座
export const getZodiacSign = (birthday) => {
  if (!birthday) return { name: '未知', symbol: '' };
  
  const birthDate = dayjs(birthday);
  const month = birthDate.format('MM');
  const day = birthDate.format('DD');
  const dateStr = `${month}-${day}`;
  
  const sign = zodiacSigns.find(s => {
    return dateStr >= s.start && dateStr <= s.end;
  });
  
  return sign || { name: '未知', symbol: '' };
};

// 计算今日幸运指数（0-100）
export const getFortuneIndex = (birthday) => {
  if (!birthday) return 50;
  
  const birthDate = dayjs(birthday);
  const today = dayjs();
  
  // 基于生日和日期的哈希算法，确保同一天结果相同
  const birthSeed = birthDate.year() + birthDate.month() + birthDate.date();
  const todaySeed = today.year() + today.month() + today.date();
  
  const combined = (birthSeed * todaySeed) % 100;
  const fortune = Math.abs(combined) % 100;
  
  // 让结果分布在 40-95 之间，避免极端值
  return Math.floor(40 + (fortune * 0.55));
};

// 获取幸运指数对应的评语
export const getFortuneComment = (fortuneIndex) => {
  if (fortuneIndex >= 80) return { text: '运势极佳', color: '#2d5016' };
  if (fortuneIndex >= 60) return { text: '运势不错', color: '#5c7c3a' };
  if (fortuneIndex >= 40) return { text: '运势平稳', color: '#8b7355' };
  return { text: '需谨慎', color: '#8b0000' };
};

// 获取今日幸运方位
export const getLuckyDirection = (birthday) => {
  if (!birthday) return '北方';
  
  const directions = ['东方', '南方', '西方', '北方', '东南', '西南', '东北', '西北'];
  const birthDate = dayjs(birthday);
  const today = dayjs();
  
  const index = (birthDate.date() + today.date()) % directions.length;
  return directions[index];
};
