export interface Section {
  id: string;
  name: string;
  type: 'youtube' | 'pdf' | 'slides';
  url: string;
}

export interface Chapter {
  id: string;
  name: string;
  sections: Section[];
}

export interface Subject {
  id: string;
  name: string;
  chapters: Chapter[];
}

export interface Class {
  id: string;
  name: string;
  subjects: Subject[];
}

export interface Module {
  id: string;
  name: string;
  classes: Class[];
}

export interface StudentProfile {
  id: string;
  name?: string;
  rollNo: string;
}

export interface StudentSelection {
  module: string;
  class: string;
  subject: string;
  chapter: string;
  section: string;
}

export interface StudentData {
  modules: Module[];
}

export interface StudentContextType {
  profile: StudentProfile | null;
  data: StudentData | null;
  selection: StudentSelection;
  setProfile: (profile: StudentProfile) => void;
  setData: (data: StudentData) => void;
  updateSelection: (selection: Partial<StudentSelection>) => void;
  logout: () => void;
}
