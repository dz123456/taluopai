import './TarotCard.css';

const TarotCard = ({ card, isReversed, isFlipped, onClick, showBack = false }) => {
  if (!card) return null;

  return (
    <div 
      className={`tarot-card ${isFlipped ? 'flipped' : ''} ${isReversed ? 'reversed' : ''}`}
      onClick={onClick}
    >
      <div className="tarot-card-inner">
        {/* 牌背 */}
        <div className="tarot-card-back">
          <div className="card-back-pattern">
            <div className="pattern-center">🔮</div>
            <div className="pattern-ornament"></div>
          </div>
        </div>
        
        {/* 牌面 */}
        <div className="tarot-card-face">
          <div className="card-header">
            <span className="card-number">{card.id}</span>
            <span className="card-element">{card.element}</span>
          </div>
          
          <div className="card-image">
            {card.image}
          </div>
          
          <div className="card-names">
            <div className="card-name-en">{card.name}</div>
            <div className="card-name-cn">{card.chineseName}</div>
          </div>
          
          {isReversed && (
            <div className="reversed-indicator">逆位</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TarotCard;
