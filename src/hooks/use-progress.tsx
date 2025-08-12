
"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

type ProgressContextType = {
  completedLessons: { [lessonId: string]: boolean };
  toggleLesson: (lessonId: string) => void;
  isLoaded: boolean;
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

const PROGRESS_STORAGE_KEY = 'lesson-progress';

export const ProgressProvider = ({ children }: { children: ReactNode }) => {
  const [completedLessons, setCompletedLessons] = useState<{ [lessonId: string]: boolean }>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        setCompletedLessons(JSON.parse(savedProgress));
      }
    } catch (error) {
      console.error("Failed to load progress from localStorage", error);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(completedLessons));
      } catch (error) {
        console.error("Failed to save progress to localStorage", error);
      }
    }
  }, [completedLessons, isLoaded]);

  const toggleLesson = useCallback((lessonId: string) => {
    setCompletedLessons(prev => ({
      ...prev,
      [lessonId]: !prev[lessonId],
    }));
  }, []);

  return (
    <ProgressContext.Provider value={{ completedLessons, toggleLesson, isLoaded }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
