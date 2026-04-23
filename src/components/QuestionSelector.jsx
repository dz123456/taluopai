import { useState } from 'react';
import { soundManager } from '../utils/soundManager';
import './QuestionSelector.css';

const categories = [
  { id: 'love', name: '爱情', icon: '💕', color: '#8b0000' },
  { id: 'career', name: '事业', icon: '💼', color: '#2d5016' },
  { id: 'health', name: '健康', icon: '🌿', color: '#1a6b6b' },
  { id: 'wealth', name: '财运', icon: '💰', color: '#8b7355' },
  { id: 'relationship', name: '人际关系', icon: '🤝', color: '#5c3a8b' },
  { id: 'general', name: '综合', icon: '🔮', color: '#6b5340' }
];

const QuestionSelector = ({ onSelect, selectedCategory, selectedQuestion }) => {
  const [localCategory, setLocalCategory] = useState(selectedCategory || '');
  const [localQuestion, setLocalQuestion] = useState(selectedQuestion || '');

  const handleCategoryClick = (categoryId) => {
    soundManager.play('click');
    setLocalCategory(categoryId);
  };

  const handleNext = () => {
    if (!localCategory) return;
    soundManager.play('magic');
    onSelect({
      category: localCategory,
      question: localQuestion
    });
  };

  const selectedCat = categories.find(c => c.id === localCategory);

  return (
    <div className="question-selector">
      <div className="step-label">Step 1 · 选择问题</div>
      <h3 className="step-title">📝 你的问题是？</h3>
      
      <div className="question-categories">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`category-btn ${localCategory === cat.id ? 'selected' : ''}`}
            onClick={() => handleCategoryClick(cat.id)}
            style={localCategory === cat.id ? { borderColor: cat.color } : {}}
          >
            <span className="category-icon">{cat.icon}</span>
            <span className="category-name">{cat.name}</span>
          </button>
        ))}
      </div>

      <input
        className="question-input"
        placeholder="或输入你的具体问题..."
        value={localQuestion}
        onChange={(e) => setLocalQuestion(e.target.value)}
        maxLength={100}
      />

      {localCategory && (
        <div className="selected-category-display">
          <span className="selected-icon">{selectedCat?.icon}</span>
          <span className="selected-text">已选择：{selectedCat?.name}</span>
        </div>
      )}

      <button
        className="action-btn"
        onClick={handleNext}
        disabled={!localCategory}
      >
        下一步：选择牌阵 →
      </button>
    </div>
  );
};

export default QuestionSelector;
