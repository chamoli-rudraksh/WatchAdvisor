import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import useQuizStore from '../store/quizStore';
import styles from './Welcome.module.css';

const Welcome = () => {
  const navigate = useNavigate();
  const resetQuiz = useQuizStore(state => state.resetQuiz);

  const handleStart = () => {
    resetQuiz();
    navigate('/assessment');
  };

  return (
    <div className={styles.mainContent}>
      <motion.div 
        className={styles.centerHero}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className={styles.headingMain}>
          <span style={{ display: 'block' }}>Find Your</span>
          <span className={styles.textGold}>Perfect Timepiece</span>
        </h1>
        
        <p className={styles.textBody} style={{ maxWidth: '600px' }}>
          Let's find the right watch for you. We'll assess your lifestyle, budget, and readiness to ensure you make a confident decision.
        </p>
        
        <button 
          className={styles.btnPrimary} 
          onClick={handleStart}
          style={{ marginTop: '2rem' }}
        >
          Start Assessment
          <ArrowRight size={16} />
        </button>
      </motion.div>
    </div>
  );
};

export default Welcome;
