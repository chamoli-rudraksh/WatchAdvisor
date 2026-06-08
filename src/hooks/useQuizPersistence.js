// Currently using zustand persist middleware directly in the store.
// This hook is kept for structural compliance with PRD.
import useQuizStore from '../store/quizStore';

export const useQuizPersistence = () => {
  const resetQuiz = useQuizStore(state => state.resetQuiz);
  
  const clearStorage = () => {
    localStorage.removeItem('watch-advisor-storage');
    resetQuiz();
  };

  return { clearStorage };
};
