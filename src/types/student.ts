export interface Section {
  name: string;
  type: 'youtube' | 'pdf' | 'slides';
  url: string;
}

export interface Chapter {
  module: string;
  class: string;
  subject: string;
  chapter: string;
  sections: Section[];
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
  modules: string[];
  classes: string[];
  subjects: string[];
  chapters: Chapter[];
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
