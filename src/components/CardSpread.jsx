import { useState } from 'react';
import { soundManager } from '../utils/soundManager';
import TarotCard from './TarotCard';
import './CardSpread.css';

const CardSpread = ({ spread, cards, onCardReveal }) => {
  const [revealedCards, setRevealedCards] = useState([]);
  const [currentRevealIndex, setCurrentRevealIndex] = useState(0);

  const handleCardClick = (index) => {
    if (revealedCards.includes(index)) return;

    soundManager.play('flip');
    
    const newRevealed = [...revealedCards, index];
    setRevealedCards(newRevealed);
    setCurrentRevealIndex(newRevealed.length);

    if (onCardReveal) {
      onCardReveal(cards[index], index);
    }

    // 所有牌都翻开后播放揭示音效
    if (newRevealed.length === cards.length) {
      setTimeout(() => soundManager.play('reveal'), 500);
    }
  };

  // 根据牌阵类型渲染不同的布局
  const renderSpread = () => {
    switch (spread.id) {
      case 'single':
        return renderSingleSpread();
      case 'three':
      case 'timeline':
        return renderLinearSpread();
      case 'celtic':
        return renderCelticCross();
      default:
        return renderLinearSpread();
    }
  };

  const renderSingleSpread = () => (
    <div className="spread-single">
      <div className="spread-position-label">指引</div>
      <div
        className={`spread-card-slot ${revealedCards.includes(0) ? 'revealed' : ''}`}
        onClick={() => handleCardClick(0)}
      >
        {revealedCards.includes(0) ? (
          <TarotCard
            card={cards[0].card}
            isReversed={cards[0].isReversed}
            isFlipped={true}
            small
          />
        ) : (
          <div className="card-back-mini">
            <span>🔮</span>
          </div>
        )}
      </div>
    </div>
  );

  const renderLinearSpread = () => (
    <div className="spread-linear">
      {cards.map((card, index) => (
        <div key={index} className="spread-card-wrapper">
          <div className="spread-position-label">{spread.positions[index]}</div>
          <div
            className={`spread-card-slot ${revealedCards.includes(index) ? 'revealed' : ''}`}
            onClick={() => handleCardClick(index)}
          >
            {revealedCards.includes(index) ? (
              <TarotCard
                card={card.card}
                isReversed={card.isReversed}
                isFlipped={true}
                small
              />
            ) : (
              <div className="card-back-mini">
                <span>🔮</span>
                <span className="card-number">{index + 1}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  const renderCelticCross = () => (
    <div className="spread-celtic">
      <div className="celtic-grid">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`celtic-card ${revealedCards.includes(index) ? 'revealed' : ''}`}
            style={{
              gridColumn: getCelticGridPosition(index).col,
              gridRow: getCelticGridPosition(index).row
            }}
            onClick={() => handleCardClick(index)}
          >
            <div className="celtic-position-label">{spread.positions[index]}</div>
            {revealedCards.includes(index) ? (
              <TarotCard
                card={card.card}
                isReversed={card.isReversed}
                isFlipped={true}
                tiny
              />
            ) : (
              <div className="card-back-tiny">
                <span>{index + 1}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const getCelticGridPosition = (index) => {
    const positions = [
      { col: 2, row: 2 }, // 现状
      { col: 2, row: 2 }, // 阻碍（交叉）
      { col: 1, row: 2 }, // 潜意识
      { col: 3, row: 2 }, // 过去
      { col: 2, row: 1 }, // 可能
      { col: 2, row: 3 }, // 未来
      { col: 4, row: 2 }, // 自我
      { col: 5, row: 2 }, // 环境
      { col: 4, row: 1 }, // 希望
      { col: 5, row: 1 }  // 结果
    ];
    return positions[index] || { col: 1, row: 1 };
  };

  return (
    <div className="card-spread">
      <div className="step-label">Step 4 · 抽牌</div>
      <h3 className="step-title">✨ 点击翻开你的牌</h3>
      
      <div className="spread-progress">
        <span>已翻开 {currentRevealIndex} / {cards.length}</span>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(currentRevealIndex / cards.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {renderSpread()}

      {revealedCards.length === cards.length && (
        <div className="all-revealed">
          ✨ 所有牌已翻开，查看下方解读 ✨
        </div>
      )}
    </div>
  );
};

export default CardSpread;
