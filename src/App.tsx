import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { BadgeSide, EmployeeProfile } from './types/badge';
import { PRESET_PROFILES } from './data/presets';
import { getArticleBySlug } from './data/articles';
import { deserializeBadgeFromUrl } from './utils/urlState';
import { soundFx } from './utils/audio';
import { RouterProvider, useRouter } from './utils/router';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { EmployeeEditor } from './components/EmployeeEditor';
import { BadgePreview } from './components/BadgePreview';
import { HomeGuideSection } from './components/HomeGuideSection';
import { BlogIndexPage } from './components/BlogIndexPage';
import { BlogArticlePage } from './components/BlogArticlePage';
import { NotFoundPage } from './components/NotFoundPage';

interface AppProps {
  initialPath?: string;
  enableAnalytics?: boolean;
}

const AppShell: React.FC<{ enableAnalytics: boolean }> = ({ enableAnalytics }) => {
  const { pathname } = useRouter();
  const [isMuted, setIsMuted] = useState<boolean>(() =>
    typeof window !== 'undefined' ? soundFx.getMuted() : false
  );
  const [currentSide, setCurrentSide] = useState<BadgeSide>('front');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('tony-stark');

  const defaultPreset = PRESET_PROFILES[0];
  const [profile, setProfile] = useState<EmployeeProfile>({
    name: defaultPreset.name,
    role: defaultPreset.role,
    clearance: defaultPreset.clearance,
    badgeNumber: defaultPreset.badgeNumber,
    photoUrl: defaultPreset.photoUrl,
    photoZoom: 1.0,
    photoPositionX: 0,
    photoPositionY: 0,
    orientation: 'vertical',
    showHolderClip: false,
  });

  // Restore badge from URL if present
  useEffect(() => {
    const shared = deserializeBadgeFromUrl();
    if (shared) {
      if (shared.side) setCurrentSide(shared.side);
      setProfile((prev) => ({
        ...prev,
        name: shared.name ?? prev.name,
        role: shared.role ?? prev.role,
        clearance: shared.clearance ?? prev.clearance,
        badgeNumber: shared.badgeNumber ?? prev.badgeNumber,
        orientation: shared.orientation ?? prev.orientation,
      }));
    }
  }, []);

  // Keep document title synchronized on client-side SPA navigation
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (pathname === '/') {
      document.title = 'Stark Industries ID Card Generator & Template (Free PNG)';
    } else if (pathname === '/blog') {
      document.title = 'Stark Industries ID Card Guides & Printing Resources';
    } else if (pathname.startsWith('/blog/')) {
      const slug = pathname.slice('/blog/'.length);
      const art = getArticleBySlug(slug);
      document.title = art ? art.metaTitle : 'Page Not Found — Stark Industries ID Card Generator';
    } else {
      document.title = 'Page Not Found — Stark Industries ID Card Generator';
    }
  }, [pathname]);

  const handleToggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundFx.setMuted(nextMuted);
  };

  const handleSelectPreset = (presetId: string) => {
    setSelectedPresetId(presetId);
    const target = PRESET_PROFILES.find((p) => p.id === presetId);
    if (!target) return;

    setProfile((prev) => ({
      ...prev,
      name: target.name,
      role: target.role,
      clearance: target.clearance,
      badgeNumber: target.badgeNumber,
      photoUrl: target.photoUrl,
      photoZoom: 1.0,
      photoPositionX: 0,
      photoPositionY: 0,
    }));
  };

  const handleChangeField = <K extends keyof EmployeeProfile>(
    field: K,
    value: EmployeeProfile[K]
  ) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleResetPosition = () => {
    setProfile((prev) => ({
      ...prev,
      photoZoom: 1.0,
      photoPositionX: 0,
      photoPositionY: 0,
    }));
  };

  const handleToggleSide = () => {
    setCurrentSide((prev) => (prev === 'front' ? 'back' : 'front'));
  };

  const renderPage = () => {
    if (pathname === '/') {
      return (
        <>
          {/* Compact Semantic Page Intro (Single H1) */}
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Stark Industries Security ID Card Generator
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Free MCU-inspired prop badge &amp; ID card template maker — customize locally and
                export 3× print-ready PNGs.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Minimalist Editor */}
            <section className="lg:col-span-6 flex flex-col gap-6" aria-label="ID Configuration">
              <EmployeeEditor
                profile={profile}
                selectedPresetId={selectedPresetId}
                onSelectPreset={handleSelectPreset}
                onChangeField={handleChangeField}
                onResetPosition={handleResetPosition}
              />
            </section>

            {/* Right Column: Live Badge Inspection Stage */}
            <section
              className="lg:col-span-6 lg:sticky lg:top-20 flex flex-col gap-4"
              aria-label="Live Badge Inspection"
            >
              <BadgePreview
                side={currentSide}
                profile={profile}
                onToggleSide={handleToggleSide}
              />
            </section>
          </div>

          {/* Below-the-fold Guide, Specs, Related Articles & Visible FAQ */}
          <HomeGuideSection />
        </>
      );
    }

    if (pathname === '/blog') {
      return <BlogIndexPage />;
    }

    if (pathname.startsWith('/blog/')) {
      const slug = pathname.slice('/blog/'.length);
      const article = getArticleBySlug(slug);
      if (article) {
        return <BlogArticlePage article={article} />;
      }
    }

    return <NotFoundPage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100 selection:text-[#0077B6]">
      <Header isMuted={isMuted} onToggleSound={handleToggleSound} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {renderPage()}
      </main>

      <Footer />

      {enableAnalytics && <Analytics />}
    </div>
  );
};

export const App: React.FC<AppProps> = ({ initialPath, enableAnalytics = true }) => {
  return (
    <RouterProvider initialPath={initialPath}>
      <AppShell enableAnalytics={enableAnalytics} />
    </RouterProvider>
  );
};

export default App;
