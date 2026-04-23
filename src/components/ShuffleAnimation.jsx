import { useState, useRef } from 'react';
import { soundManager } from '../utils/soundManager';
import './ShuffleAnimation.css';

const ShuffleAnimation = ({ onComplete }) => {
  const [shuffleCount, setShuffleCount] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);
  const [cards, setCards] = useState([
    { id: 1, x: -120, rotation: -10 },
    { id: 2, x: -60, rotation: -5 },
    { id: 3, x: 0, rotation: 0 },
    { id: 4, x: 60, rotation: 5 },
    { id: 5, x: 120, rotation: 10 }
  ]);
  const containerRef = useRef(null);

  const handleShuffle = () => {
    soundManager.play('shuffle');
    setIsShuffling(true);

    // 随机打乱卡牌位置
    const newCards = cards.map(card => ({
      ...card,
      x: (Math.random() - 0.5) * 240,
      rotation: (Math.random() - 0.5) * 30
    }));

    setCards(newCards);
    setShuffleCount(prev => prev + 1);
    setIsShuffling(false);
  };

  const handleComplete = () => {
    soundManager.play('magic');
    onComplete();
  };

  return (
    <div className="shuffle-animation">
      <div className="step-label">Step 3 · 洗牌</div>
      <h3 className="step-title">🃏 请洗牌</h3>
      
      <div className="shuffle-area" ref={containerRef}>
        <div className="shuffle-cards">
          {cards.map((card) => (
            <div
              key={card.id}
              className={`shuffle-card ${isShuffling ? 'shuffling' : ''}`}
              style={{
                transform: `translateX(${card.x}px) rotate(${card.rotation}deg)`
              }}
              onClick={handleShuffle}
            >
              <div className="card-back-pattern">🔮</div>
            </div>
          ))}
        </div>
        
        <div className="shuffle-info">
          <div className="shuffle-count">已洗牌 {shuffleCount} 次</div>
          <div className="shuffle-hint">👆 点击卡牌进行洗牌</div>
        </div>
      </div>
      
      {shuffleCount >= 3 && (
        <button className="action-btn" onClick={handleComplete}>
          下一步：抽牌 →
        </button>
      )}
      
      {shuffleCount < 3 && (
        <div className="shuffle-reminder">
          请至少洗牌 3 次以建立能量连接
        </div>
      )}
    </div>
  );
};

export default ShuffleAnimation;
