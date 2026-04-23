import './TarotCard.css';

const TarotCard = ({ card, isReversed, isFlipped, onClick, showBack = false, small = false, tiny = false }) => {
  if (!card) return null;

  const sizeClass = tiny ? 'tiny' : small ? 'small' : '';

  return (
    <div 
      className={`tarot-card ${sizeClass} ${isFlipped ? 'flipped' : ''} ${isReversed ? 'reversed' : ''}`}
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
          {!tiny && (
            <div className="card-header">
              <span className="card-number">{card.id}</span>
              <span className="card-element">{card.element}</span>
            </div>
          )}
          
          <div className="card-image">
            {card.image}
          </div>
          
          {!tiny && (
            <div className="card-names">
              <div className="card-name-en">{card.name}</div>
              <div className="card-name-cn">{card.chineseName}</div>
            </div>
          )}

          {tiny && (
            <div className="card-name-tiny">{card.chineseName}</div>
          )}
          
          {isReversed && !tiny && (
            <div className="reversed-indicator">逆位</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TarotCard;
