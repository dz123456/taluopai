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
        {history.map((record, index) => (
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
                {record.card.chineseName} {record.card.name}
              </div>
              <div className="history-position">
                {record.isReversed ? '逆位' : '正位'} · {record.card.element}元素
              </div>
            </div>
            <div className="history-card-icon">
              {record.card.image}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryList;
