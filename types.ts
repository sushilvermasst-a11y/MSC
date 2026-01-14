
export enum MSCStrand {
  MORAL = 'Moral',
  SOCIAL = 'Social',
  CULTURAL = 'Cultural'
}

export enum UserRole {
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER'
}

export interface SELRatings {
  selfAwareness?: number;
  selfManagement?: number;
  socialAwareness?: number;
  relationshipSkills?: number;
  responsibleDecisionMaking?: number;
  empathy?: number;
}

export interface Reflection {
  id: string;
  studentId: string;
  studentName: string;
  yearGroup: string;
  teacherId: string;
  term: string;
  week: number;
  topicTitle: string;
  mscStrand: MSCStrand;
  reflectionText: string;
  selRatings: SELRatings;
  submissionTimestamp: number;
  teacherFeedback?: string;
  aiFeedback?: string;
  interventionFlag: boolean;
  classCode: string; // The sync bridge
}

export interface Topic {
  id: string;
  yearGroup: string;
  term: string;
  week: number;
  title: string;
  description: string;
  strand: MSCStrand;
}

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  yearGroup?: string;
  activeClassCode?: string;
}
