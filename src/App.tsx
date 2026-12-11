import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { HomeScreen } from './features/Home/Screens/HomeScreen/HomeScreen';
import { AboutScreen } from './features/AboutMe/Screens/AboutScreen/AboutScreen';
import { ContactScreen } from './features/Contact/Screens/ContactScreen/ContactScreen';
import { MyAppsScreen } from './features/MyApps/Screens/MyAppsScreen/MyAppsScreen';
import { AppLandingScreen } from './features/MyApps/Screens/AppLandingScreen/AppLandingScreen';
import { AppShowcaseScreen } from './features/MyApps/Screens/AppShowcaseScreen/AppShowcaseScreen';
import { ChangelogScreen } from './features/MyApps/Screens/ChangelogScreen/ChangelogScreen';
import { LegalDocScreen } from './features/MyApps/Screens/LegalDocScreen/LegalDocScreen';
import { PostListScreen } from './features/Writing/Screens/PostListScreen/PostListScreen';
import { PostDetailScreen } from './features/Writing/Screens/PostDetailScreen/PostDetailScreen';
import './styles/main.scss';

// Keeps legacy /apps/:slug[...] links alive (store legal links, old shares)
// by forwarding them to the new /app/:slug[...] canonical routes.
const LegacyAppRedirect: React.FC<{ suffix?: string }> = ({ suffix = '' }) => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={`/app/${slug}${suffix}`} replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Canonical routes */}
        <Route path="/" element={<HomeScreen />} />
        <Route path="/apps" element={<MyAppsScreen />} />
        <Route path="/app/:slug" element={<AppLandingScreen />} />
        <Route path="/app/:slug/landing" element={<AppShowcaseScreen />} />
        <Route path="/app/:slug/changelog" element={<ChangelogScreen />} />
        <Route path="/app/:slug/terms" element={<LegalDocScreen kind="terms" />} />
        <Route path="/app/:slug/privacy" element={<LegalDocScreen kind="privacy" />} />
        <Route path="/app/:slug/delete-account" element={<LegalDocScreen kind="deleteAccount" />} />
        <Route path="/about-me" element={<AboutScreen />} />
        <Route path="/contact" element={<ContactScreen />} />

        {/* Blog y build-in-public comparten pantalla: solo cambia `kind`. */}
        <Route path="/blog" element={<PostListScreen kind="BLOG" />} />
        <Route path="/blog/:slug" element={<PostDetailScreen kind="BLOG" />} />
        <Route path="/build-in-public" element={<PostListScreen kind="LOG" />} />
        <Route path="/build-in-public/:slug" element={<PostDetailScreen kind="LOG" />} />

        {/* Legacy → canonical redirects (keep old URLs working) */}
        <Route path="/about" element={<Navigate to="/about-me" replace />} />
        <Route path="/apps/:slug" element={<LegacyAppRedirect />} />
        <Route path="/apps/:slug/changelog" element={<LegacyAppRedirect suffix="/changelog" />} />
        <Route path="/apps/:slug/terms" element={<LegacyAppRedirect suffix="/terms" />} />
        <Route path="/apps/:slug/privacy" element={<LegacyAppRedirect suffix="/privacy" />} />
        <Route
          path="/apps/:slug/delete-account"
          element={<LegacyAppRedirect suffix="/delete-account" />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
