import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import {
  StudentProfile,
  StudentData,
  StudentSelection,
  StudentContextType,
} from '@/types/student';

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export const useStudent = () => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudent must be used within StudentProvider');
  }
  return context;
};

interface StudentProviderProps {
  children: ReactNode;
}

const STORAGE_KEYS = {
  PROFILE: 'ajus_student_profile',
  DATA: 'ajus_student_data',
  SELECTION: 'ajus_student_selection',
};

export const StudentProvider: React.FC<StudentProviderProps> = ({ children }) => {
  const [profile, setProfileState] = useState<StudentProfile | null>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.PROFILE);
    return stored ? JSON.parse(stored) : null;
  });

  const [data, setDataState] = useState<StudentData | null>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.DATA);
    return stored ? JSON.parse(stored) : null;
  });

  const [selection, setSelection] = useState<StudentSelection>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.SELECTION);
    return stored
      ? JSON.parse(stored)
      : {
          module: '',
          class: '',
          subject: '',
          chapter: '',
          section: '',
        };
  });

  useEffect(() => {
    if (profile) {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } else {
      localStorage.removeItem(STORAGE_KEYS.PROFILE);
    }
  }, [profile]);

  useEffect(() => {
    if (data) {
      localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(data));
    } else {
      localStorage.removeItem(STORAGE_KEYS.DATA);
    }
  }, [data]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SELECTION, JSON.stringify(selection));
  }, [selection]);

  const setProfile = (newProfile: StudentProfile) => {
    setProfileState(newProfile);
  };

  const setData = (newData: StudentData) => {
    setDataState(newData);
  };

  const updateSelection = (newSelection: Partial<StudentSelection>) => {
    setSelection((prev) => ({ ...prev, ...newSelection }));
  };

  const logout = () => {
    setProfileState(null);
    setDataState(null);
    setSelection({
      module: '',
      class: '',
      subject: '',
      chapter: '',
      section: '',
    });
    localStorage.removeItem(STORAGE_KEYS.PROFILE);
    localStorage.removeItem(STORAGE_KEYS.DATA);
    localStorage.removeItem(STORAGE_KEYS.SELECTION);
  };

  return (
    <StudentContext.Provider
      value={{
        profile,
        data,
        selection,
        setProfile,
        setData,
        updateSelection,
        logout,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};
