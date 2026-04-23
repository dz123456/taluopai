import { useState, useEffect } from 'react';
import { hasUserProfile, getUserProfile, saveUserProfile } from '../utils/userProfile';
import './Settings.css';

const Settings = ({ onClose, onSave }) => {
  const [name, setName] = useState('');
  const [birthday, setBirthday] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const profile = getUserProfile();
    if (profile) {
      setName(profile.name || '');
      setBirthday(profile.birthday || '');
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name.trim()) {
      setError('请输入姓名');
      return;
    }
    
    if (!birthday) {
      setError('请选择生日');
      return;
    }

    saveUserProfile({ name: name.trim(), birthday });
    onSave({ name: name.trim(), birthday });
    onClose();
  };

  return (
    <div className="settings-modal">
      <div className="settings-content">
        <button className="settings-close" onClick={onClose}>×</button>
        
        <h2 className="settings-title">⚙️ 设置个人信息</h2>
        <p className="settings-desc">填写信息后，塔罗牌将为你提供更专属的解读</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">✨ 你的名字</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="请输入你的名字"
              maxLength={20}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="birthday">📅 出生日期</label>
            <input
              type="date"
              id="birthday"
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
            />
          </div>
          
          {error && <div className="form-error">{error}</div>}
          
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="btn-save">
              ✨ 保存设置
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Settings;
