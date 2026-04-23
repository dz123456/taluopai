import { useState, useEffect } from 'react';
import DailyDraw from './components/DailyDraw';
import HistoryList from './components/HistoryList';
import SharePoster from './components/SharePoster';
import UserBanner from './components/UserBanner';
import Settings from './components/Settings';
import { drawRandomCard } from './utils/dailyCard';
import { addDrawRecord, getHistory, getTodayRecord } from './utils/storage';
import { getUserProfile, hasUserProfile } from './utils/userProfile';
import './App.css';

function App() {
  const [drawnCard, setDrawnCard] = useState(null);
  const [history, setHistory] = useState([]);
  const [showShare, setShowShare] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const profile = getUserProfile();
    setUserProfile(profile);
    
    const todayRecord = getTodayRecord();
    const allHistory = getHistory();
    
    setHistory(allHistory);
    
    if (todayRecord) {
      setDrawnCard(todayRecord);
      setHasDrawn(true);
    }

    // 首次访问且没有用户信息时，自动打开设置
    if (!profile && !hasUserProfile()) {
      setShowSettings(true);
    }
  }, []);

  const handleDraw = () => {
    const result = drawRandomCard();
    const record = {
      card: result.card,
      isReversed: result.isReversed,
      date: result.date
    };
    
    setDrawnCard(record);
    setHasDrawn(true);
    addDrawRecord(record);
    setHistory(getHistory());
  };

  const handleSelectHistory = (record) => {
    setDrawnCard(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveProfile = (profile) => {
    setUserProfile(profile);
  };

  return (
    <div className="app">
      <div className="decorative-corner corner-tl"></div>
      <div className="decorative-corner corner-tr"></div>
      <div className="decorative-corner corner-bl"></div>
      <div className="decorative-corner corner-br"></div>

      <div className="container">
        <UserBanner 
          userProfile={userProfile}
          onOpenSettings={() => setShowSettings(true)}
        />

        <header className="app-header">
          <h1 className="app-title">🔮 塔罗牌每日占卜 🔮</h1>
          <p className="app-subtitle">每日一张牌，指引你的方向</p>
        </header>

        <DailyDraw 
          onDraw={handleDraw}
          drawnCard={drawnCard}
          hasDrawn={hasDrawn}
          userProfile={userProfile}
        />

        {drawnCard && (
          <div className="share-section">
            <button 
              className="share-button"
              onClick={() => setShowShare(true)}
            >
              📤 生成分享海报
            </button>
          </div>
        )}

        <HistoryList 
          history={history}
          onSelect={handleSelectHistory}
        />
      </div>

      {showShare && drawnCard && (
        <SharePoster 
          card={drawnCard.card}
          isReversed={drawnCard.isReversed}
          onClose={() => setShowShare(false)}
        />
      )}

      {showSettings && (
        <Settings 
          onClose={() => setShowSettings(false)}
          onSave={handleSaveProfile}
        />
      )}
    </div>
  );
}

export default App;
