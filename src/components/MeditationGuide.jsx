import { useState, useEffect } from 'react';
import { soundManager } from '../utils/soundManager';
import './MeditationGuide.css';

const MeditationGuide = ({ onComplete }) => {
  const [phase, setPhase] = useState('intro'); // intro, breathing, done
  const [breathText, setBreathText] = useState('准备开始');
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (phase === 'intro') {
      const timer = setTimeout(() => {
        setPhase('breathing');
        soundManager.play('bell');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  useEffect(() => {
    if (phase !== 'breathing') return;

    let breathCount = 0;
    const maxBreaths = 3;

    const breathCycle = () => {
      if (breathCount >= maxBreaths) {
        setPhase('done');
        soundManager.play('bell');
        return;
      }

      // 吸气
      setBreathText('吸气...');
      let timer1 = setTimeout(() => {
        // 屏息
        setBreathText('屏息...');
        let timer2 = setTimeout(() => {
          // 呼气
          setBreathText('呼气...');
          breathCount++;
          setCount(maxBreaths - breathCount);
          
          if (breathCount < maxBreaths) {
            let timer3 = setTimeout(breathCycle, 2000);
            return () => clearTimeout(timer3);
          } else {
            let timer3 = setTimeout(() => {
              setPhase('done');
              soundManager.play('bell');
            }, 2000);
            return () => clearTimeout(timer3);
          }
        }, 2000);
        return () => clearTimeout(timer2);
      }, 3000);
      return () => clearTimeout(timer1);
    };

    breathCycle();
  }, [phase]);

  const handleContinue = () => {
    soundManager.play('click');
    onComplete();
  };

  return (
    <div className="meditation-guide">
      <div className="meditation-content">
        {phase === 'intro' && (
          <div className="meditation-intro">
            <div className="meditation-icon">🧘</div>
            <h3 className="meditation-title">静心凝神</h3>
            <p className="meditation-desc">
              请在心中默念你的问题
            </p>
            <div className="meditation-spinner"></div>
          </div>
        )}

        {phase === 'breathing' && (
          <div className="meditation-breathing">
            <div className={`breath-circle ${breathText.includes('吸') ? 'inhale' : breathText.includes('屏') ? 'hold' : 'exhale'}`}>
              <div className="breath-inner">
                <span className="breath-emoji">🔮</span>
              </div>
            </div>
            <div className="breath-text">{breathText}</div>
            <div className="breath-count">剩余 {count} 次</div>
            <p className="meditation-hint">在心中默念你的问题...</p>
          </div>
        )}

        {phase === 'done' && (
          <div className="meditation-done">
            <div className="meditation-icon">✨</div>
            <h3 className="meditation-title">准备好了吗？</h3>
            <p className="meditation-desc">
              现在你将开始洗牌抽牌
            </p>
            <button className="meditation-continue-btn" onClick={handleContinue}>
              开始洗牌 →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MeditationGuide;
