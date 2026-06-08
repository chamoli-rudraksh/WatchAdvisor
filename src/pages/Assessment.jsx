import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import useQuizStore from '../store/quizStore';
import questions from '../data/questions.json';
import { ChevronLeft } from 'lucide-react';
import styles from './Assessment.module.css';

const Assessment = () => {
  const navigate = useNavigate();
  const { currentStep, answers, setAnswer, nextStep, prevStep, completeQuiz } = useQuizStore();
  
  const question = questions[currentStep];
  const progress = ((currentStep) / questions.length) * 100;

  useEffect(() => {
    if (currentStep >= questions.length) {
      completeQuiz();
      navigate('/results');
    }
  }, [currentStep, navigate, completeQuiz]);

  if (!question) return null;

  const handleOptionSelect = (optionId) => {
    setAnswer(question.id, optionId);
    setTimeout(() => {
      nextStep();
    }, 400); // Small delay to show selection
  };

  return (
    <div className={styles.mainContent} style={{ padding: '2rem' }}>
      <div className={styles.assessmentContainer}>
        {/* Header */}
        <header className={styles.progressHeader}>
          <button 
            className={styles.btnGhost}
            onClick={() => currentStep === 0 ? navigate('/') : prevStep()}
          >
            <ChevronLeft size={24} />
          </button>
          <div className={styles.progressInfo}>
            <div className={styles.progressText}>
              <span>Question {currentStep + 1} of {questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className={styles.progressTrack}>
              <div 
                className={styles.progressFill} 
                style={{ width: `${progress}%` }} 
              />
            </div>
          </div>
        </header>

        {/* Question Area */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className={styles.headingSerif} style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                {question.title}
              </h2>
              {question.subtitle && (
                <p className={styles.textBody} style={{ marginBottom: '2rem' }}>
                  {question.subtitle}
                </p>
              )}
              
              <div className={styles.optionList}>
                {question.options.map((option, index) => {
                  const isSelected = answers[question.id] === option.id;
                  return (
                    <motion.div
                      key={option.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <button
                        onClick={() => handleOptionSelect(option.id)}
                        className={`${styles.optionBtn} ${isSelected ? styles.optionBtnSelected : ''}`}
                      >
                        <span className={styles.optionLabel}>{option.label}</span>
                        <div className={`${styles.radioIndicator} ${isSelected ? styles.radioIndicatorSelected : ''}`}>
                          {isSelected && <div className={styles.radioIndicatorInner} />}
                        </div>
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default Assessment;
