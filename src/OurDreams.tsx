import React from 'react';
import { useNavigate } from 'react-router-dom';
import './OurDreams.css';

const OurDreams: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="journey-page">
      <div className="background-overlay"></div>
      
      <div className="card-container">
        <header className="meeting-header">
          <h1 className="main-title">رحلتنا</h1>
          <div className="underline"></div>
        </header>

        <section className="poetry-content">
          <p className="verse">أَمِن ذِكرِ سَلمى إِذ نَأَت بِيَ دارُها</p>
          <p className="verse">وَشَطَّت بِيَ الظَعنـاءُ فَاِنهَلَّ مَدمَعي</p>
          <p className="author-tag">امرؤ القيس</p>
        </section>

        <section className="text-content">
          <p className="highlight-text">
            كل خطوة مشيناها سوا ،<br />
            كانت حكاية حب بنكتبها<br />
            بأجمل إحساس في الدنيا...
          </p>
          
          <div className="divider">
            <span className="heart-icon">❤️</span>
          </div>

          <p className="sub-text">
            رحلتنا بدأت من زمان،<br />
            وهتكمل طول العمر وإحنا سوا
          </p>
        </section>

        <footer className="meeting-footer">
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

export default OurDreams;
