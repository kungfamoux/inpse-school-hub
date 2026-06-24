import { useEffect, useState } from 'react';

interface BehaviorEvent {
  page: string;
  action: string;
  timestamp: number;
  data?: any;
}

interface UserInterests {
  admissions: number;
  fees: number;
  curriculum: number;
  facilities: number;
  activities: number;
  contact: number;
}

const STORAGE_KEY = 'inpse_user_behavior';
const INTERESTS_KEY = 'inpse_user_interests';

export const useUserBehavior = () => {
  const [behavior, setBehavior] = useState<BehaviorEvent[]>([]);
  const [interests, setInterests] = useState<UserInterests>({
    admissions: 0,
    fees: 0,
    curriculum: 0,
    facilities: 0,
    activities: 0,
    contact: 0
  });

  // Load behavior from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const storedInterests = localStorage.getItem(INTERESTS_KEY);
    
    if (stored) {
      setBehavior(JSON.parse(stored));
    }
    if (storedInterests) {
      setInterests(JSON.parse(storedInterests));
    }
  }, []);

  // Track user behavior
  const trackEvent = (page: string, action: string, data?: any) => {
    const newEvent: BehaviorEvent = {
      page,
      action,
      timestamp: Date.now(),
      data
    };

    const updatedBehavior = [...behavior, newEvent];
    setBehavior(updatedBehavior);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBehavior));

    // Update interests based on page
    updateInterests(page);
  };

  // Update user interests based on page visits
  const updateInterests = (page: string) => {
    const categoryMap: Record<string, keyof UserInterests> = {
      '/contact': 'contact',
      '/about': 'curriculum',
      '/gallery': 'facilities',
      '/news': 'activities',
      '/portal': 'admissions'
    };

    const category = categoryMap[page];
    if (category) {
      const updatedInterests = {
        ...interests,
        [category]: interests[category] + 1
      };
      setInterests(updatedInterests);
      localStorage.setItem(INTERESTS_KEY, JSON.stringify(updatedInterests));
    }
  };

  // Get personalized recommendations based on interests
  const getRecommendations = (): string[] => {
    const sortedInterests = Object.entries(interests)
      .sort(([, a], [, b]) => b - a)
      .filter(([, count]) => count > 0);

    if (sortedInterests.length === 0) {
      return ['/about', '/contact', '/gallery']; // Default recommendations
    }

    const topInterest = sortedInterests[0][0];
    
    const recommendationsMap: Record<keyof UserInterests, string[]> = {
      admissions: ['/portal', '/contact'],
      fees: ['/contact'],
      curriculum: ['/about', '/news'],
      facilities: ['/gallery', '/about'],
      activities: ['/news', '/gallery'],
      contact: ['/about', '/portal']
    };

    return recommendationsMap[topInterest] || ['/about', '/contact'];
  };

  // Check if user is returning visitor
  const isReturningVisitor = (): boolean => {
    return behavior.length > 3;
  };

  // Get visit count
  const getVisitCount = (): number => {
    const visits = behavior.filter(b => b.action === 'page_view');
    return visits.length;
  };

  // Clear all tracking data
  const clearTracking = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(INTERESTS_KEY);
    setBehavior([]);
    setInterests({
      admissions: 0,
      fees: 0,
      curriculum: 0,
      facilities: 0,
      activities: 0,
      contact: 0
    });
  };

  return {
    behavior,
    interests,
    trackEvent,
    getRecommendations,
    isReturningVisitor,
    getVisitCount,
    clearTracking
  };
};
