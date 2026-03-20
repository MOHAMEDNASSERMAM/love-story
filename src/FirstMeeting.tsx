import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FirstMeeting.css';

const FirstMeeting: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="meeting-page">
      <div className="background-overlay"></div>
      
      <div className="card-container">
        <header className="meeting-header">
          <h1 className="main-title">أول لقاء</h1>
          <div className="underline"></div>
        </header>

        <section className="poetry-content">
          <p className="verse">أَغَرَّكِ مِنِّي أَنَّ حُبَّكِ قَاتِلي</p>
          <p className="verse">وَأَنَّكِ مَهمَا تَأمُرِي القَلبَ يَفعَلِ</p>
          <p className="verse">وَمَا ذَرَفَت عَينَاكِ إِلا لِتَضرِبِي</p>
          <p className="verse">بِسَهمَيكِ فِي أَعشَارِ قَلبٍ مُقَتَّلِ</p>
          <p className="author-tag">امرؤ القيس</p>
        </section>

        <section className="text-content">
          <p className="highlight-text">
            أول مرة مرة شوفتك فيها ،<br />
            مكنتش أعرف اللحظة دي<br />
            هتغير حياتي كلها...
          </p>
          
          <div className="divider">
            <span className="heart-icon">❤️</span>
          </div>

          <p className="sub-text">
            كان مجرد لقاء عادي بالنسبة لأي حد،<br />
            بالنسبة ليا كان بداية كل حاجة حلوة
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

export default FirstMeeting;
