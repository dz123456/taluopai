import './HistoryList.css';

const HistoryList = ({ history, onSelect }) => {
  if (!history || history.length === 0) {
    return (
      <div className="history-section">
        <h2 className="history-title">📜 占卜历史</h2>
        <div className="history-empty">
          暂无历史记录，开始你的第一次占卜吧！
        </div>
      </div>
    );
  }

  return (
    <div className="history-section">
      <h2 className="history-title">📜 占卜历史</h2>
      <div className="history-list">
        {history.map((record, index) => {
          // 支持新旧两种数据格式
          const cards = record.cards || (record.card ? [record] : []);
          const firstCard = cards[0];
          const spreadName = record.spread?.name || '单牌';
          const categoryName = record.category ? getCategoryName(record.category) : '';
          
          if (!firstCard) return null;

          return (
            <div 
              key={index}
              className="history-item"
              onClick={() => onSelect(record)}
            >
              <div className="history-info">
                <div className="history-date">
                  {new Date(record.date).toLocaleDateString('zh-CN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                <div className="history-card-name">
                  {firstCard.card.chineseName} {firstCard.card.name}
                  {cards.length > 1 && ` 等 ${cards.length} 张`}
                </div>
                <div className="history-position">
                  {firstCard.isReversed ? '逆位' : '正位'} · {spreadName}
                  {categoryName && ` · ${categoryName}`}
                </div>
              </div>
              <div className="history-card-icon">
                {firstCard.card.image}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const getCategoryName = (category) => {
  const names = {
    love: '爱情',
    career: '事业',
    health: '健康',
    wealth: '财运',
    relationship: '人际关系',
    general: '综合'
  };
  return names[category] || '';
};

export default HistoryList;
