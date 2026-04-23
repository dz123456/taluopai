import { useState, useEffect, useRef } from 'react';
import UserBanner from './components/UserBanner';
import QuestionSelector from './components/QuestionSelector';
import SpreadSelector from './components/SpreadSelector';
import MeditationGuide from './components/MeditationGuide';
import ShuffleAnimation from './components/ShuffleAnimation';
import CardSpread from './components/CardSpread';
import DivinationResult from './components/DivinationResult';
import HistoryList from './components/HistoryList';
import SharePoster from './components/SharePoster';
import Settings from './components/Settings';
import { soundManager } from './utils/soundManager';
import { getUserProfile, hasUserProfile } from './utils/userProfile';
import { addDrawRecord, getHistory, getTodayRecord } from './utils/storage';
import { drawCards, createMouseTracker } from './utils/divinationAlgo';
import './App.css';

function App() {
  // 用户相关
  const [userProfile, setUserProfile] = useState(null);
  const [showSettings, setShowSettings] = useState(false);

  // 占卜流程状态
  const [step, setStep] = useState(0); // 0=选择问题, 1=选择牌阵, 2=冥想, 3=洗牌, 4=抽牌, 5=结果
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState('');
  const [selectedSpread, setSelectedSpread] = useState(null);
  const [drawnCards, setDrawnCards] = useState([]);
  const [revealedCards, setRevealedCards] = useState([]);

  // 历史记录
  const [history, setHistory] = useState([]);

  // 分享
  const [showShare, setShowShare] = useState(false);

  // 鼠标轨迹追踪
  const mouseTrackerRef = useRef(null);

  useEffect(() => {
    const profile = getUserProfile();
    setUserProfile(profile);
    setHistory(getHistory());

    // 初始化鼠标追踪
    mouseTrackerRef.current = createMouseTracker();

    // 首次访问且没有用户信息时，打开设置
    if (!profile && !hasUserProfile()) {
      setShowSettings(true);
    }

    // 初始化音效（需要用户交互）
    const initSound = () => {
      soundManager.init();
      document.removeEventListener('click', initSound);
    };
    document.addEventListener('click', initSound);

    return () => {
      document.removeEventListener('click', initSound);
    };
  }, []);

  // 处理问题选择
  const handleQuestionSelect = ({ category, question }) => {
    setSelectedCategory(category);
    setSelectedQuestion(question);
    setStep(1);
  };

  // 处理牌阵选择
  const handleSpreadSelect = (spread) => {
    setSelectedSpread(spread);
    setStep(2);
  };

  // 处理冥想完成
  const handleMeditationComplete = () => {
    setStep(3);
  };

  // 处理洗牌完成
  const handleShuffleComplete = () => {
    // 抽牌
    const mouseHash = mouseTrackerRef.current?.getHash() || 0;
    const cards = drawCards(
      selectedSpread.cardCount,
      userProfile,
      selectedCategory,
      { mouseHash }
    );
    setDrawnCards(cards);
    setStep(4);
  };

  // 处理卡牌翻开
  const handleCardReveal = (card, index) => {
    setRevealedCards(prev => [...prev, { card, index }]);
  };

  // 处理所有牌翻开完成
  useEffect(() => {
    if (revealedCards.length === drawnCards.length && drawnCards.length > 0) {
      setTimeout(() => setStep(5), 1000);
    }
  }, [revealedCards.length, drawnCards.length]);

  // 保存记录
  const handleSave = () => {
    const record = {
      cards: drawnCards,
      spread: selectedSpread,
      category: selectedCategory,
      question: selectedQuestion,
      date: new Date().toISOString()
    };
    addDrawRecord(record);
    setHistory(getHistory());
  };

  // 开始新的占卜
  const handleNewDivination = () => {
    setStep(0);
    setSelectedCategory('');
    setSelectedQuestion('');
    setSelectedSpread(null);
    setDrawnCards([]);
    setRevealedCards([]);
    mouseTrackerRef.current = createMouseTracker();
  };

  return (
    <div className="app">
      <div className="decorative-corner corner-tl"></div>
      <div className="decorative-corner corner-tr"></div>
      <div className="decorative-corner corner-bl"></div>
      <div className="decorative-corner corner-br"></div>

      {/* 音效开关 */}
      <button
        className="sound-toggle"
        onClick={() => {
          soundManager.init();
          const enabled = soundManager.toggle();
          soundManager.play('click');
        }}
        title={soundManager.enabled ? '关闭音效' : '开启音效'}
      >
        {soundManager.enabled ? '🔊' : '🔇'}
      </button>

      <div className="container">
        {/* 用户横幅 */}
        <UserBanner
          userProfile={userProfile}
          onOpenSettings={() => setShowSettings(true)}
        />

        {/* 标题 */}
        <header className="app-header">
          <h1 className="app-title">🔮 塔罗牌占卜 🔮</h1>
          <p className="app-subtitle">探寻内心的指引，聆听命运的声音</p>
        </header>

        {/* 步骤导航 */}
        <div className="step-nav">
          {[0, 1, 2, 3, 4, 5].map(s => (
            <div
              key={s}
              className={`step-dot ${s === step ? 'active' : s < step ? 'done' : ''}`}
            ></div>
          ))}
        </div>

        {/* Step 1: 选择问题 */}
        {step === 0 && (
          <QuestionSelector
            onSelect={handleQuestionSelect}
            selectedCategory={selectedCategory}
            selectedQuestion={selectedQuestion}
          />
        )}

        {/* Step 2: 选择牌阵 */}
        {step === 1 && (
          <SpreadSelector
            onSelect={handleSpreadSelect}
            selectedSpread={selectedSpread?.id}
          />
        )}

        {/* Step 3: 冥想引导 */}
        {step === 2 && (
          <MeditationGuide onComplete={handleMeditationComplete} />
        )}

        {/* Step 4: 洗牌 */}
        {step === 3 && (
          <ShuffleAnimation onComplete={handleShuffleComplete} />
        )}

        {/* Step 5: 抽牌 */}
        {step === 4 && selectedSpread && drawnCards.length > 0 && (
          <CardSpread
            spread={selectedSpread}
            cards={drawnCards}
            onCardReveal={handleCardReveal}
          />
        )}

        {/* Step 6: 结果 */}
        {step === 5 && selectedSpread && drawnCards.length > 0 && (
          <DivinationResult
            cards={drawnCards}
            spread={selectedSpread}
            question={selectedQuestion}
            category={selectedCategory}
            userProfile={userProfile}
            onSave={handleSave}
            onShare={() => setShowShare(true)}
          />
        )}

        {/* 重新开始按钮 */}
        {step >= 4 && (
          <div className="new-divination-section">
            <button className="new-divination-btn" onClick={handleNewDivination}>
              🔮 开始新的占卜
            </button>
          </div>
        )}

        {/* 历史记录 */}
        {history.length > 0 && (
          <HistoryList
            history={history}
            onSelect={(record) => {
              // 可以查看历史记录
              console.log('查看历史记录:', record);
            }}
          />
        )}
      </div>

      {/* 分享海报 */}
      {showShare && drawnCards.length > 0 && (
        <SharePoster
          card={drawnCards[0]?.card}
          isReversed={drawnCards[0]?.isReversed}
          onClose={() => setShowShare(false)}
        />
      )}

      {/* 设置 */}
      {showSettings && (
        <Settings
          onClose={() => setShowSettings(false)}
          onSave={(profile) => {
            setUserProfile(profile);
            soundManager.init();
          }}
        />
      )}
    </div>
  );
}

export default App;
