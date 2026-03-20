import React from 'react';
import { useNavigate } from 'react-router-dom';
import './YourSmile.css';

const YourSmile: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="smile-page">
      <div className="background-overlay"></div>
      
      <div className="card-container">
        <header className="meeting-header">
          <h1 className="main-title">ابتسامتك</h1>
          <div className="underline"></div>
        </header>

        <section className="poetry-content">
          <p className="verse-1">تَضْحَكُ عَنْ أَثْلَاءٍ كَلُؤْلُؤَةٍ نَاعِمَةٍ</p>
          <p className="verse-2">تَضُمُّ حَبَّاتِ الثَّلْجِ الظُّلْمِ أَنْفَاسَا</p>
          <p className="author-tag">امرؤ القيس</p>
        </section>

        <section className="description-content">
          <p className="desc-text">
            ابتسامتك هي أجمل أنعم في حياتي ،<br />
            بحب أشوفها وهي مبتسمة تضىء الدنيا<br />
            الدنيا كلها من حواليا
          </p>
          
          <div className="divider">
            <span className="heart-icon">❤️</span>
          </div>
        </section>

        <footer className="footer-nav">
          <button onClick={() => navigate('/home')} className="back-link-btn">
            العودة للذكريات
          </button>
        </footer>
      </div>

      <div className="falling-petals">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="petal"></div>
        ))}
      </div>
    </div>
  );
};

export default YourSmile;
