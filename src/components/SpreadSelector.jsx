import { useState } from 'react';
import { soundManager } from '../utils/soundManager';
import './SpreadSelector.css';

const spreads = [
  {
    id: 'single',
    name: '单牌占卜',
    icon: '🃏',
    desc: '快速指引，适合简单问题',
    cardCount: 1,
    positions: ['指引']
  },
  {
    id: 'three',
    name: '三牌阵',
    icon: '🃏🃏🃏',
    desc: '过去 → 现在 → 未来，全面分析',
    cardCount: 3,
    positions: ['过去', '现在', '未来']
  },
  {
    id: 'celtic',
    name: '凯尔特十字',
    icon: '✚',
    desc: '经典十牌阵，深度解读',
    cardCount: 10,
    positions: ['现状', '阻碍', '潜意识', '过去', '可能', '未来', '自我', '环境', '希望', '结果']
  },
  {
    id: 'timeline',
    name: '时间之流',
    icon: '⏳',
    desc: '过去、现在、未来、阻碍、建议',
    cardCount: 5,
    positions: ['过去', '现在', '未来', '阻碍', '建议']
  }
];

const SpreadSelector = ({ onSelect, selectedSpread }) => {
  const [localSpread, setLocalSpread] = useState(selectedSpread || '');

  const handleSpreadClick = (spreadId) => {
    soundManager.play('click');
    setLocalSpread(spreadId);
  };

  const handleNext = () => {
    if (!localSpread) return;
    soundManager.play('magic');
    const spread = spreads.find(s => s.id === localSpread);
    onSelect(spread);
  };

  return (
    <div className="spread-selector">
      <div className="step-label">Step 2 · 选择牌阵</div>
      <h3 className="step-title">🎴 选择牌阵</h3>
      
      <div className="spread-options">
        {spreads.map(spread => (
          <div
            key={spread.id}
            className={`spread-option ${localSpread === spread.id ? 'selected' : ''}`}
            onClick={() => handleSpreadClick(spread.id)}
          >
            <div className="spread-icon">{spread.icon}</div>
            <div className="spread-info">
              <div className="spread-name">{spread.name}</div>
              <div className="spread-desc">{spread.desc}</div>
              <div className="spread-cards">
                {Array.from({ length: spread.cardCount }, (_, i) => (
                  <span key={i} className="spread-card-dot"></span>
                ))}
                <span className="spread-count">{spread.cardCount} 张牌</span>
              </div>
            </div>
            <div className="spread-radio"></div>
          </div>
        ))}
      </div>
      
      <button
        className="action-btn"
        onClick={handleNext}
        disabled={!localSpread}
      >
        下一步：冥想静心 →
      </button>
    </div>
  );
};

export default SpreadSelector;
