import axios from 'axios';
import { GOOGLE_DATA_API, GOOGLE_LOG_API } from './config';
import { StudentData } from '@/types/student';

export interface ApiResponse {
  success?: boolean;
  error?: string;
  data?: StudentData;
}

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
): Promise<ApiResponse> => {
  try {
    const response = await axios.get<ApiResponse>(
      `${GOOGLE_DATA_API}?student=${encodeURIComponent(studentId)}&roll=${encodeURIComponent(rollNo)}`
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching student data:', error);
    return {
      error: 'Failed to fetch student data. Please try again.',
    };
  }
};

export const logEvent = async (payload: LogEventPayload): Promise<void> => {
  try {
    await axios.post(GOOGLE_LOG_API, payload);
  } catch (error) {
    console.error('Error logging event:', error);
  }
};
