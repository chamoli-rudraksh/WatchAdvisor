import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useQuizStore = create(
  persist(
    (set) => ({
      answers: {},
      currentStep: 0,
      isComplete: false,
      
      setAnswer: (questionId, answerId) => 
        set((state) => ({
          answers: { ...state.answers, [questionId]: answerId }
        })),
        
      nextStep: () => 
        set((state) => ({ currentStep: state.currentStep + 1 })),
        
      prevStep: () => 
        set((state) => ({ currentStep: Math.max(0, state.currentStep - 1) })),
        
      completeQuiz: () => 
        set({ isComplete: true }),
        
      resetQuiz: () => 
        set({ answers: {}, currentStep: 0, isComplete: false })
    }),
    {
      name: 'watch-advisor-storage',
    }
  )
);

export default useQuizStore;
