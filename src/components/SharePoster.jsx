import { useRef } from 'react';
import html2canvas from 'html2canvas';
import './SharePoster.css';

const SharePoster = ({ card, isReversed, onClose }) => {
  const posterRef = useRef(null);

  const handleShare = async () => {
    if (!posterRef.current || !card) return;

    try {
      const canvas = await html2canvas(posterRef.current, {
        backgroundColor: '#2c1810',
        scale: 2,
        useCORS: true,
      });

      canvas.toBlob((blob) => {
        if (!blob) return;
        
        const file = new File([blob], 'tarot-card.png', { type: 'image/png' });
        
        if (navigator.share && navigator.canShare({ files: [file] })) {
          navigator.share({
            title: '我的每日塔罗牌',
            text: `今日塔罗牌：${card.chineseName} ${isReversed ? '(逆位)' : '(正位)'}`,
            files: [file]
          }).catch(console.error);
        } else {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `tarot-${card.name}-${new Date().toISOString().split('T')[0]}.png`;
          link.click();
          URL.revokeObjectURL(url);
        }
      }, 'image/png');
    } catch (error) {
      console.error('生成海报失败:', error);
      alert('生成海报失败，请重试');
    }
  };

  if (!card) return null;

  return (
    <div className="share-modal">
      <div className="share-modal-content">
        <button className="share-close-btn" onClick={onClose}>×</button>
        
        <h3 className="share-title">生成分享海报</h3>
        
        <div className="share-poster" ref={posterRef}>
          <div className="poster-header">
            🔮 每日塔罗占卜
          </div>
          
          <div className="poster-card-display">
            <div className="poster-card-image">
              {card.image}
            </div>
            <div className="poster-card-name">
              {card.chineseName}
            </div>
            <div className="poster-card-name-en">
              {card.name}
            </div>
            <div className={`poster-position ${isReversed ? 'reversed' : 'upright'}`}>
              {isReversed ? '逆位' : '正位'}
            </div>
          </div>
          
          <div className="poster-info">
            <div className="poster-element">
              {card.element}元素
            </div>
            
            <div className="poster-keywords">
              <strong>关键词：</strong>
              {isReversed ? card.reversed.keywords : card.upright.keywords}
            </div>
            
            <div className="poster-meaning">
              {isReversed ? card.reversed.meaning : card.upright.meaning}
            </div>
          </div>
          
          <div className="poster-footer">
            <div className="poster-date">
              {new Date().toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
            <div className="poster-quote">
              ✨ 塔罗指引你的方向 ✨
            </div>
          </div>
        </div>
        
        <button className="share-action-btn" onClick={handleShare}>
          📤 保存/分享海报
        </button>
      </div>
    </div>
  );
};

export default SharePoster;
