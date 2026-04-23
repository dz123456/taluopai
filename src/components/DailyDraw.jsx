import { useState } from 'react';
import TarotCard from './TarotCard';
import './DailyDraw.css';

const DailyDraw = ({ onDraw, drawnCard, hasDrawn, userProfile }) => {
  const [isDrawing, setIsDrawing] = useState(false);

  const handleDraw = () => {
    if (hasDrawn || isDrawing) return;
    
    setIsDrawing(true);
    setTimeout(() => {
      onDraw();
      setIsDrawing(false);
    }, 1500);
  };

  const getPersonalizedMessage = () => {
    if (!userProfile || !userProfile.name) {
      return '这张牌为你揭示今日的指引...';
    }
    return `${userProfile.name}，这张牌为你揭示今日的指引...`;
  };

  return (
    <div className="daily-draw">
      <div className="draw-area">
        {!drawnCard ? (
          <>
            <div className="card-placeholder">
              <TarotCard 
                card={{
                  id: '?',
                  name: '???',
                  chineseName: '？？？',
                  element: '?',
                  image: '🃏'
                }}
                isFlipped={false}
              />
            </div>
            <button 
              className={`draw-button ${isDrawing ? 'drawing' : ''}`}
              onClick={handleDraw}
              disabled={hasDrawn || isDrawing}
            >
              {isDrawing ? '🔮 占卜中...' : '✨ 抽取今日塔罗牌 ✨'}
            </button>
          </>
        ) : (
          <div className="result-container">
            <TarotCard 
              card={drawnCard.card}
              isReversed={drawnCard.isReversed}
              isFlipped={true}
            />
            <div className="card-interpretation">
              <div className="personalized-message">
                {getPersonalizedMessage()}
              </div>
              
              <h3 className="interpretation-title">
                {drawnCard.card.chineseName} {drawnCard.card.name}
                <span className={`position-badge ${drawnCard.isReversed ? 'reversed' : 'upright'}`}>
                  {drawnCard.isReversed ? '逆位' : '正位'}
                </span>
              </h3>
              
              <div className="element-badge">
                {drawnCard.card.element}元素
              </div>
              
              <div className="keywords-section">
                <strong>关键词：</strong>
                {drawnCard.isReversed 
                  ? drawnCard.card.reversed.keywords
                  : drawnCard.card.upright.keywords
                }
              </div>
              
              <div className="meaning-section">
                {drawnCard.isReversed 
                  ? drawnCard.card.reversed.meaning
                  : drawnCard.card.upright.meaning
                }
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DailyDraw;
