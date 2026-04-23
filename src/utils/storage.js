const STORAGE_KEY = 'tarot_history';

// 获取历史记录
export const getHistory = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get history:', error);
    return [];
  }
};

// 保存历史记录
export const saveHistory = (history) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('Failed to save history:', error);
  }
};

// 添加新的占卜记录
export const addDrawRecord = (record) => {
  const history = getHistory();
  history.unshift(record);
  // 只保留最近 30 条记录
  if (history.length > 30) {
    history.pop();
  }
  saveHistory(history);
};

// 获取今日记录
export const getTodayRecord = () => {
  const history = getHistory();
  const today = new Date().toDateString();
  return history.find(record => {
    const recordDate = new Date(record.date).toDateString();
    return recordDate === today;
  });
};

// 清空历史记录
export const clearHistory = () => {
  saveHistory([]);
};
