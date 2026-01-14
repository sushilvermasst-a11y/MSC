
import { Reflection } from '../types';

const STORAGE_KEY = 'sel_harmony_reflections_v2';

/**
 * DataService simulates a cloud-synced database.
 * In production, this would be a direct interface for Firestore.
 */
export const dataService = {
  getReflections: (): Reflection[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  /**
   * Saves a reflection tagged with a Class Code. 
   * Dispatches a global event that allows other tabs/windows to react.
   */
  saveReflection: async (reflection: Reflection): Promise<void> => {
    // Network latency simulation
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const reflections = dataService.getReflections();
    reflections.push(reflection);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reflections));
    
    // Broadcast for cross-tab instant sync
    window.dispatchEvent(new StorageEvent('storage', {
      key: STORAGE_KEY,
      newValue: JSON.stringify(reflections)
    }));
    window.dispatchEvent(new Event('reflections_updated'));
  },

  updateReflection: async (updatedReflection: Reflection): Promise<void> => {
    const reflections = dataService.getReflections();
    const index = reflections.findIndex(r => r.id === updatedReflection.id);
    if (index !== -1) {
      reflections[index] = updatedReflection;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reflections));
      window.dispatchEvent(new Event('reflections_updated'));
    }
  },

  // Added getStudentReflections method to support individual student dashboard views
  getStudentReflections: (studentId: string): Reflection[] => {
    return dataService.getReflections().filter(r => r.studentId === studentId);
  },

  /**
   * Real-time Fetch: Simulates a cloud query filtered by Class Code.
   */
  getLiveReflections: (classCode: string): Reflection[] => {
    return dataService.getReflections().filter(r => r.classCode === classCode);
  }
};
