import axios from 'axios';
import { GOOGLE_DATA_API, GOOGLE_LOG_API } from './config';
import { StudentData } from '@/types/student';

console.log("DATA API =", import.meta.env.VITE_GOOGLE_DATA_API);
console.log("LOG API =", import.meta.env.VITE_GOOGLE_LOG_API);

export interface LogEventPayload {
  studentId: string;
  event: string;
  module?: string;
  class?: string;
  subject?: string;
  chapter?: string;
  section?: string;
}

export const fetchStudentData = async (
  studentId: string,
  rollNo: string
): Promise<StudentData> => {
  try {
    const response = await axios.get<StudentData>(
      `${GOOGLE_DATA_API}?student=${encodeURIComponent(studentId)}&roll=${encodeURIComponent(rollNo)}`
    );

    if ((response.data as any).error) {
      throw new Error((response.data as any).error);
    }

    return response.data;
  } catch (error: any) {
    console.error('Error fetching student data:', error);
    throw new Error(
      error?.message || 'Failed to fetch student data. Please try again.'
    );
  }
};

export const logEvent = async (payload: LogEventPayload): Promise<void> => {
  try {
    await axios.post(GOOGLE_LOG_API, payload);
  } catch (error) {
    console.error('Error logging event:', error);
  }
};
