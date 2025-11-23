import { LearningActivity, Technician } from '../types';

const API_URL = 'http://localhost:3000/api';

export const api = {
  // Activities
  getActivities: async (): Promise<LearningActivity[]> => {
    try {
      const response = await fetch(`${API_URL}/activities`);
      if (!response.ok) throw new Error('Failed to fetch activities');
      return await response.json();
    } catch (error) {
      console.error('Error fetching activities:', error);
      return [];
    }
  },

  createActivity: async (formData: FormData): Promise<LearningActivity | null> => {
    try {
      const response = await fetch(`${API_URL}/activities`, {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) throw new Error('Failed to create activity');
      const result = await response.json();

      // Construct the return object since the API might not return the full object
      // We rely on re-fetching or constructing it here
      // But ideally we just need to know success
      return result;
    } catch (error) {
      console.error('Error creating activity:', error);
      return null;
    }
  },

  // Artisans
  getTechnicians: async (): Promise<Technician[]> => {
    try {
      const response = await fetch(`${API_URL}/artisans`);
      if (!response.ok) throw new Error('Failed to fetch technicians');
      return await response.json();
    } catch (error) {
      console.error('Error fetching technicians:', error);
      return [];
    }
  },

  createTechnician: async (formData: FormData): Promise<Technician | null> => {
    try {
      const response = await fetch(`${API_URL}/artisans`, {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) throw new Error('Failed to create technician');
      return await response.json();
    } catch (error) {
      console.error('Error creating technician:', error);
      return null;
    }
  }
};
