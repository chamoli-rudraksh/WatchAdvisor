import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, RotateCcw, ShieldCheck, User } from 'lucide-react';
import useQuizStore from '../store/quizStore';
import { calculateScores } from '../engine/scorer';
import { getRecommendations } from '../engine/matcher';
import { useQuizPersistence } from '../hooks/useQuizPersistence';
import styles from './Results.module.css';

const Results = () => {
  const navigate = useNavigate();
  const { answers, isComplete } = useQuizStore();
  const { clearStorage } = useQuizPersistence();

  React.useEffect(() => {
    if (!isComplete) {
      navigate('/');
    }
  }, [isComplete, navigate]);

  const { readinessScore, risks, avoidedMistakes, profile } = useMemo(() => calculateScores(answers), [answers]);
  const recommendations = useMemo(() => getRecommendations(answers), [answers]);

  const handleRetake = () => {
    clearStorage();
    navigate('/');
  };

  if (!isComplete) return null;

  return (
    <div className={styles.mainContent}>
      <div className={styles.resultsContainer}>
        
        {/* Header & Score */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: 'center' }}
        >
          <div className={styles.scoreCircle}>
            <span className={styles.scoreNumber}>{readinessScore}</span>
            <span className={styles.scoreLabel}>Score</span>
          </div>
          <h1 className={styles.headingSerif} style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            {readinessScore >= 75 ? "Ready For Mechanical Watch Ownership" : "Proceed With Caution"}
          </h1>
          <p className={styles.textBody}>Based on your answers, here is your personal ownership profile.</p>
        </motion.div>

        <div className={styles.grid2}>
          {/* Profile */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <div className={styles.card} style={{ height: '100%' }}>
              <h2 className={styles.cardTitle}>
                <User size={24} className={styles.textGold} />
                Customer Profile
              </h2>
              <ul className={styles.cardList}>
                {profile.map((p, i) => (
                  <li key={i} className={styles.cardListItem}>
                    <span className={styles.bulletGold}>•</span> {p}
                  </li>
                ))}
                {profile.length === 0 && <li className={styles.cardListItem}>Standard ownership profile.</li>}
              </ul>
            </div>
          </motion.div>

          {/* Risks */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <div className={styles.card} style={{ height: '100%', borderColor: 'rgba(255,77,77,0.2)' }}>
              <h2 className={styles.cardTitle}>
                <AlertTriangle size={24} className={styles.bulletRed} />
                Potential Risks
              </h2>
              <ul className={styles.cardList}>
                {risks.map((r, i) => (
                  <li key={i} className={styles.cardListItem}>
                    <span className={styles.bulletRed}>⚠</span> {r}
                  </li>
                ))}
                {risks.length === 0 && <li className={styles.cardListItem}>No major risks identified.</li>}
              </ul>
            </div>
          </motion.div>

          {/* Avoided Mistakes */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ gridColumn: '1 / -1' }}>
            <div className={styles.card} style={{ borderColor: 'rgba(76,175,80,0.2)' }}>
              <h2 className={styles.cardTitle}>
                <ShieldCheck size={24} className={styles.bulletGreen} />
                Common Mistakes Avoided
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
                {avoidedMistakes.map((m, i) => (
                  <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', backgroundColor: '#fafafa', padding: '1rem', border: '1px solid rgba(0,0,0,0.05)' }}>
                    <CheckCircle2 size={20} className={styles.bulletGreen} />
                    <span style={{ color: '#333333', fontSize: '0.9rem' }}>{m}</span>
                  </div>
                ))}
                {avoidedMistakes.length === 0 && <span style={{ color: '#888' }}>You navigated the basics well.</span>}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recommendations */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ marginTop: '5rem' }}>
          <h2 className={styles.headingSerif} style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '3rem' }}>Top Recommendations</h2>
          <div className={styles.recommendationsGrid}>
            {recommendations.map((watch, index) => (
              <div key={watch.id} className={styles.watchCard}>
                <div className={styles.watchImageContainer}>
                  <img src={watch.image} alt={watch.name} className={styles.watchImage} />
                  <div className={styles.matchBadge}>
                    {watch.matchScore}% Match
                  </div>
                </div>
                <div className={styles.watchInfo}>
                  <h3 className={styles.watchName}>{watch.name}</h3>
                  <p className={styles.watchPrice}>₹{watch.price.toLocaleString('en-IN')}</p>
                  <p className={styles.watchDesc}>{watch.description}</p>
                  <div style={{ marginTop: 'auto' }}>
                    <p className={styles.watchReasonsTitle}>Why this fits:</p>
                    {watch.reasons.slice(0,2).map((reason, i) => (
                      <div key={i} className={styles.watchReason}>
                        <CheckCircle2 size={16} className={styles.textGold} style={{ flexShrink: 0 }} />
                        <span>{reason}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Footer Actions */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '5rem', paddingBottom: '3rem' }}>
          <button className={styles.btnGhost} onClick={handleRetake}>
            <RotateCcw size={16} style={{ marginRight: '0.5rem' }} />
            Retake Assessment
          </button>
        </div>

      </div>
    </div>
  );
};

export default Results;
