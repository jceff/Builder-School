import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import WorkshopsPage from './pages/WorkshopsPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import AdminPage from './pages/AdminPage';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AuthProvider>
        <Routes>
          {/* Login page has its own full-screen layout */}
          <Route path="/login" element={<LoginPage />} />

          {/* All other pages use Layout */}
          <Route path="/" element={<Layout><HomePage /></Layout>} />
          <Route path="/courses" element={<Layout><CoursesPage /></Layout>} />
          <Route path="/courses/:id" element={<Layout><CourseDetailPage /></Layout>} />
          <Route path="/workshops" element={<Layout><WorkshopsPage /></Layout>} />
          <Route path="/dashboard" element={<Layout><DashboardPage /></Layout>} />
          <Route path="/admin" element={<Layout><AdminPage /></Layout>} />

          {/* Fallback */}
          <Route path="*" element={<Layout><HomePage /></Layout>} />
        </Routes>
      </AuthProvider>
    </HashRouter>
  );
}
