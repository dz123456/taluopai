import { getZodiacSign, getFortuneIndex, getFortuneComment, getLuckyDirection } from '../utils/fortuneCalc';
import './UserBanner.css';

const UserBanner = ({ userProfile, onOpenSettings }) => {
  if (!userProfile || !userProfile.name) {
    return (
      <div className="user-banner">
        <div className="user-info">
          <span className="user-greeting">🔮 欢迎来到塔罗世界</span>
        </div>
        <button className="settings-btn" onClick={onOpenSettings}>
          ⚙️ 设置
        </button>
      </div>
    );
  }

  const zodiac = getZodiacSign(userProfile.birthday);
  const fortuneIndex = getFortuneIndex(userProfile.birthday);
  const fortuneComment = getFortuneComment(fortuneIndex);
  const luckyDirection = getLuckyDirection(userProfile.birthday);

  return (
    <div className="user-banner">
      <div className="user-info">
        <div className="user-greeting">
          ✨ 欢迎回来，<span className="user-name">{userProfile.name}</span>
        </div>
        <div className="user-details">
          <span className="zodiac-sign">{zodiac.symbol} {zodiac.name}</span>
          <span className="divider">•</span>
          <span className="fortune-index" style={{ color: fortuneComment.color }}>
            🍀 幸运 {fortuneIndex}%
          </span>
          <span className="divider">•</span>
          <span className="lucky-direction">
            🧭 {luckyDirection}
          </span>
        </div>
      </div>
      <button className="settings-btn" onClick={onOpenSettings}>
        ⚙️
      </button>
    </div>
  );
};

export default UserBanner;
