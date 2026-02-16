import { Routes, Route } from 'react-router-dom';
import { Layout } from '@/pages/Layout';

// Импортируем как default
import MainPage from '@/pages/MainPage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import ProfilePage from '@/pages/ProfilePage';
import SkillPage from '@/pages/SkillPage/SkillPage';
import FavoritesPage from '@/pages/FavoritesPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ServerErrorPage } from '@/pages/ServerErrorPage';
import { AboutPage } from '@/pages/AboutPage';

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<MainPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="skill/:id" element={<SkillPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="server-error" element={<ServerErrorPage />} />
      </Route>
    </Routes>
  );
};
