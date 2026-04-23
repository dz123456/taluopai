import { soundManager } from '../utils/soundManager';
import TarotCard from './TarotCard';
import './DivinationResult.css';

const DivinationResult = ({ cards, spread, question, category, userProfile, onSave, onShare }) => {
  const getCategoryIcon = () => {
    const icons = {
      love: '💕',
      career: '💼',
      health: '🌿',
      wealth: '💰',
      relationship: '🤝',
      general: '🔮'
    };
    return icons[category] || '🔮';
  };

  const getCategoryName = () => {
    const names = {
      love: '爱情',
      career: '事业',
      health: '健康',
      wealth: '财运',
      relationship: '人际关系',
      general: '综合'
    };
    return names[category] || '综合';
  };

  const getPersonalizedMessage = (card, position) => {
    const name = userProfile?.name || '你';
    const catName = getCategoryName();
    
    return `${name}，针对你的${catName}问题，${position}位置的「${card.chineseName}」告诉你...`;
  };

  const handleSave = () => {
    soundManager.play('save');
    if (onSave) onSave();
  };

  const handleShare = () => {
    soundManager.play('click');
    if (onShare) onShare();
  };

  return (
    <div className="divination-result">
      <div className="step-label">Step 5 · 牌阵解读</div>
      <h3 className="step-title">📖 {spread.name}解读</h3>

      {/* 问题显示 */}
      <div className="result-question">
        <span className="question-icon">{getCategoryIcon()}</span>
        <span className="question-text">
          {question || getCategoryName()}
        </span>
      </div>

      {/* 牌阵展示 */}
      <div className="result-spread">
        {cards.map((cardData, index) => (
          <div key={index} className="result-card-item">
            <div className="result-position-label">{spread.positions[index]}</div>
            <TarotCard
              card={cardData.card}
              isReversed={cardData.isReversed}
              isFlipped={true}
              small
            />
          </div>
        ))}
      </div>

      {/* 详细解读 */}
      <div className="result-interpretations">
        {cards.map((cardData, index) => (
          <div key={index} className="interpretation-card">
            <div className="interp-header">
              <h4 className="interp-title">
                {cardData.card.image} {cardData.card.chineseName} {cardData.card.name}
                <span className={`position-badge ${cardData.isReversed ? 'reversed' : 'upright'}`}>
                  {cardData.isReversed ? '逆位' : '正位'}
                </span>
              </h4>
              <div className="interp-position">位置：{spread.positions[index]}</div>
            </div>

            <div className="interp-message">
              {getPersonalizedMessage(cardData.card, spread.positions[index])}
            </div>

            <div className="interp-keywords">
              <strong>关键词：</strong>
              {cardData.isReversed
                ? cardData.card.reversed.keywords
                : cardData.card.upright.keywords
              }
            </div>

            <div className="interp-meaning">
              {cardData.isReversed
                ? cardData.card.reversed.meaning
                : cardData.card.upright.meaning
              }
            </div>

            <div className="interp-element">
              {cardData.card.element}元素
            </div>
          </div>
        ))}
      </div>

      {/* 操作按钮 */}
      <div className="result-actions">
        <button className="result-btn secondary" onClick={handleSave}>
          📜 保存记录
        </button>
        <button className="result-btn primary" onClick={handleShare}>
          📤 分享海报
        </button>
      </div>
    </div>
  );
};

export default DivinationResult;
