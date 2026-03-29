// Separate file for context object + types to satisfy react-refresh/only-export-components rule.
// AuthContext.tsx exports only the AuthProvider component.
// useAuth.ts exports only the useAuth hook.

import { createContext } from 'react';

export interface EnrolledCourse {
  courseId: string;
  progress: number;
  enrolledAt: string;
  completedLessons: number[];
}

export interface RegisteredWorkshop {
  workshopId: string;
  registeredAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  title: string;
  company: string;
  enrolledCourses: EnrolledCourse[];
  registeredWorkshops: RegisteredWorkshop[];
  certificates: string[];
  streak: number;
  totalHours: number;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  enrollCourse: (courseId: string) => void;
  registerWorkshop: (workshopId: string) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
