import { useState, useCallback } from 'react';
import { Header } from './components/Header';import { Hero } from './components/Hero';
import { Advantages } from './components/Advantages';
import { Panels } from './components/Panels';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Projects } from './components/Projects';
import { Calculator } from './components/Calculator';
import { Reviews } from './components/Reviews';
import { Blog } from './components/Blog';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { StickyBar } from './components/StickyBar';
import { BlogPage } from './components/BlogPage';
import { UserDashboard } from './components/UserDashboard';
import { AdvancedCalculator } from './components/AdvancedCalculator';
import { ServicesPage } from './components/ServicesPage';
import { ThemeToggle } from './components/ThemeToggle';
import { MarketplacePage } from './components/MarketplacePage';
import { createDemoUserProfile, type UserProfile } from './data/users';

type Page = 'home' | 'blog' | 'dashboard' | 'calculator' | 'services' | 'marketplace';

export function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isDark, setIsDark] = useState(false);

  const navigateTo = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }, []);

  const handleAppLogin = useCallback((name: string) => {
    setUserProfile(createDemoUserProfile(name));
  }, []);

  const handleLogout = useCallback(() => {
    setUserProfile(null);
    navigateTo('blog');
  }, [navigateTo]);

  const toggleTheme = useCallback(() => {
    setIsDark(prev => !prev);
  }, []);

  // Theme Toggle visible on all pages
  const themeToggle = <ThemeToggle isDark={isDark} onToggle={toggleTheme} />;

  if (currentPage === 'services') {
    return (
      <>
        {themeToggle}
        <ServicesPage
          onBack={() => navigateTo('home')}
          onOpenCalculator={() => navigateTo('calculator')}
        />
      </>
    );
  }

  if (currentPage === 'calculator') {
    return (
      <>
        {themeToggle}
        <AdvancedCalculator
          onBack={() => navigateTo('home')}
          isDark={isDark}
        />
      </>
    );
  }

  if (currentPage === 'marketplace') {
    return (
      <>
        {themeToggle}
        <MarketplacePage
          onBack={() => navigateTo('home')}
          onOpenDashboard={() => {
            if (userProfile) {
              navigateTo('dashboard');
            } else {
              navigateTo('blog');
            }
          }}
          user={userProfile}
        />
      </>
    );
  }

  if (currentPage === 'dashboard' && userProfile) {
    return (
      <>
        {themeToggle}
        <UserDashboard
          user={userProfile}
          onBack={() => navigateTo('home')}
          onLogout={handleLogout}
          onWriteArticle={() => navigateTo('blog')}
          onOpenListings={() => navigateTo('marketplace')}
        />
      </>
    );
  }

  if (currentPage === 'blog') {
    return (
      <>
        {themeToggle}
        <BlogPage
          onBack={() => navigateTo('home')}
          onOpenDashboard={() => {
            if (userProfile) {
              navigateTo('dashboard');
            }
          }}
          onAppLogin={handleAppLogin}
          appUser={userProfile}
        />
      </>
    );
  }

  // HOME — when isDark=true, apply dark Arena-like theme to entire site
  if (isDark) {
    return (
      <div className="min-h-screen antialiased bg-[#0a0a0a] text-white transition-colors duration-500">
        {themeToggle}
        {/* Dark mode forces user to calculator - the "arena" experience */}
        <AdvancedCalculator
          onBack={() => { setIsDark(false); }}
          isDark={true}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen antialiased bg-white text-[#1d1d1f] transition-colors duration-500">
      {themeToggle}
      <Header onOpenBlog={() => navigateTo('blog')} onOpenServices={() => navigateTo('services')} onOpenMarketplace={() => navigateTo('marketplace')} onOpenDashboard={() => {
        if (userProfile) {
          navigateTo('dashboard');
        } else {
          navigateTo('blog');
        }
      }} userAvatar={userProfile?.avatar ?? null} />
      <main>
        <Hero />
        <Advantages />
        <Panels />
        <Services onOpenServices={() => navigateTo('services')} />
        <Process />
        <Projects />
        <Calculator onOpenAdvanced={() => navigateTo('calculator')} />
        <Reviews />
        <Blog onOpenBlog={() => navigateTo('blog')} />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <StickyBar />
    </div>
  );
}
