import AsyncStorage from '@react-native-async-storage/async-storage';
import { Activity } from '../constants/activities';

const KEYS = {
  SELECTED_CITY: '@selectedCity',
  SAVED_ACTIVITIES: '@savedActivities',
  REJECTED_ACTIVITIES: '@rejectedActivities',
  FILTERS: '@filters'
};

export interface Filters {
  type: string;
  expense: string;
  effort: string;
}

// City
export const saveSelectedCity = async (cityId: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.SELECTED_CITY, cityId);
  } catch (error) {
    console.error('Error saving city:', error);
  }
};

export const getSelectedCity = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(KEYS.SELECTED_CITY);
  } catch (error) {
    console.error('Error getting city:', error);
    return null;
  }
};

// Saved Activities
export const saveSavedActivities = async (activities: Activity[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.SAVED_ACTIVITIES, JSON.stringify(activities));
  } catch (error) {
    console.error('Error saving activities:', error);
  }
};

export const getSavedActivities = async (): Promise<Activity[]> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.SAVED_ACTIVITIES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting saved activities:', error);
    return [];
  }
};

// Rejected Activities
export const saveRejectedActivities = async (activityIds: number[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.REJECTED_ACTIVITIES, JSON.stringify(activityIds));
  } catch (error) {
    console.error('Error saving rejected activities:', error);
  }
};

export const getRejectedActivities = async (): Promise<number[]> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.REJECTED_ACTIVITIES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting rejected activities:', error);
    return [];
  }
};

// Filters
export const saveFilters = async (filters: Filters): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.FILTERS, JSON.stringify(filters));
  } catch (error) {
    console.error('Error saving filters:', error);
  }
};

export const getFilters = async (): Promise<Filters> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.FILTERS);
    return data ? JSON.parse(data) : { type: 'All', expense: 'All', effort: 'All' };
  } catch (error) {
    console.error('Error getting filters:', error);
    return { type: 'All', expense: 'All', effort: 'All' };
  }
};

// Clear all data
export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([
      KEYS.SELECTED_CITY,
      KEYS.SAVED_ACTIVITIES,
      KEYS.REJECTED_ACTIVITIES,
      KEYS.FILTERS
    ]);
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};
