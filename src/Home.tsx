import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="home-container">
      <div className="confetti">
        🎉✨💖
      </div>
      <div className="home-box">
        <h1 className="welcome-title">أهلاً بك في عالمنا</h1>
        <p className="welcome-message">
          حبيبي الغالي، لقد دخلت إلى مساحتنا الخاصة. هنا حيث تُحفظ كل ذكرياتنا الجميلة وأحلامنا. أنا أحبك جداً!
        </p>
        
        <div className="memories-grid">
          <div className="memory-card" onClick={() => navigate('/first-meeting')}>
            <h3>أول لقاء</h3>
            <p>يوم غير حياتي للأبد</p>
          </div>
          <div className="memory-card" onClick={() => navigate('/your-smile')}>
            <h3>ابتسامتك</h3>
            <p>سري الصغير للسعادة</p>
          </div>
          <div className="memory-card" onClick={() => navigate('/our-dreams')}>
            <h3>رحلتنا</h3>
            <p>نكتبها معاً كل يوم</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
