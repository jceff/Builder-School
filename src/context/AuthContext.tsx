import { useState, type ReactNode } from 'react';
import { AuthContext, type User } from './authTypes';

const mockUser: User = {
  id: 'user-001',
  name: 'Zhang Wei',
  email: 'zhang.wei@example.com',
  avatar: 'ZW',
  title: 'Product Manager',
  company: 'TechVenture Co.',
  enrolledCourses: [
    { courseId: 'ai-product-management', progress: 65, enrolledAt: '2026-03-01', completedLessons: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    { courseId: 'ai-marketing-101', progress: 100, enrolledAt: '2026-02-15', completedLessons: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
    { courseId: 'ai-leadership', progress: 20, enrolledAt: '2026-03-10', completedLessons: [1, 2, 3, 4] },
  ],
  registeredWorkshops: [
    { workshopId: 'ws-prompt-engineering-bj', registeredAt: '2026-03-20' },
    { workshopId: 'ws-ai-marketing-hybrid', registeredAt: '2026-03-22' },
  ],
  certificates: ['ai-marketing-101'],
  streak: 12,
  totalHours: 28,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, _password: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    if (email && _password) {
      setUser({ ...mockUser, email });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  const enrollCourse = (courseId: string) => {
    if (!user) return;
    const alreadyEnrolled = user.enrolledCourses.find(c => c.courseId === courseId);
    if (!alreadyEnrolled) {
      setUser({
        ...user,
        enrolledCourses: [
          ...user.enrolledCourses,
          { courseId, progress: 0, enrolledAt: new Date().toISOString().split('T')[0], completedLessons: [] },
        ],
      });
    }
  };

  const registerWorkshop = (workshopId: string) => {
    if (!user) return;
    const alreadyRegistered = user.registeredWorkshops.find(w => w.workshopId === workshopId);
    if (!alreadyRegistered) {
      setUser({
        ...user,
        registeredWorkshops: [
          ...user.registeredWorkshops,
          { workshopId, registeredAt: new Date().toISOString().split('T')[0] },
        ],
      });
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, enrollCourse, registerWorkshop }}>
      {children}
    </AuthContext.Provider>
  );
}
