import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from './components/common/Header';
import Home from './pages/Home/Home';
import Footer from './components/common/Footer';
import Cursor from './components/common/Cursor';

// Page Imports
import './pages/About/About.css';
import About from './pages/About/About';
import Services from './pages/Services/Services';
import Solutions from './pages/Solutions/Solutions';
import Industries from './pages/Industries/Industries';
import Portfolio from './pages/Portfolio/Portfolio';
import Collaboration from './pages/Collaboration/Collaboration';
import Menu from './pages/Menu/Menu';
import Contact from './pages/Contact/Contact';
import SupportPage from './pages/Menu/Support/SupportPage';
import Careers from './pages/Menu/Career/careers';
import JobDetails from './pages/Menu/Career/JobDetails';

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const currentHash = location.hash;

  useEffect(() => {
    window.scrollTo(0, 0);

    let pageName = 'Home';
    if (currentPath === '/' || currentPath === '/home') {
      pageName = 'Home';
    } else if (currentPath === '/about') {
      pageName = 'About Us';
    } else if (currentPath === '/discover') {
      pageName = 'Discover';
    } else if (currentPath === '/portfolio' || currentPath.startsWith('/case-study/') || currentPath === '/products' || currentPath.startsWith('/case-studies') || currentPath === '/testimonials' || currentPath === '/technologies') {
      pageName = 'Portfolio';
    } else if (currentPath === '/collaboration') {
      pageName = 'Collaboration';
    } else if (currentPath === '/explore') {
      pageName = 'Explore';
    } else if (currentPath === '/contact') {
      pageName = 'Contact Us';
    } else if (currentPath.length > 1) {
      const pathPart = currentPath.substring(1).split('/')[0];
      pageName = pathPart.charAt(0).toUpperCase() + pathPart.slice(1).toLowerCase();
    }
    
    document.title = `${pageName} | Tanvox Technologies`;
  }, [currentPath]);

  useEffect(() => {
    // Handle initial load with legacy hash
    if (window.location.hash && window.location.pathname === '/') {
      const hash = window.location.hash;
      const path = hash.replace('#', '/');
      if (path.startsWith('/portfolio-') || path.startsWith('/portfolio/')) {
        navigate('/portfolio' + hash, { replace: true });
      } else if (path.startsWith('/collab-')) {
        navigate('/collaboration' + hash, { replace: true });
      } else if (path.startsWith('/menu-')) {
        navigate('/' + path.substring(6), { replace: true });
      } else if (path === '/home') {
        navigate('/', { replace: true });
      } else if (path.startsWith('/services-')) {
        navigate('/services' + hash, { replace: true });
      } else {
        navigate(path, { replace: true });
      }
    }
  }, [navigate]);

  useEffect(() => {
    // Global click interceptor for legacy hash links
    const handleGlobalClick = (e) => {
      const anchor = e.target.closest('a');
      if (anchor && anchor.hasAttribute('href')) {
        const href = anchor.getAttribute('href');

        if (href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel') || anchor.hasAttribute('target')) return;

        if (href.startsWith('#')) {
          e.preventDefault();
          const path = href.replace('#', '/');

          if (path.startsWith('/portfolio-') || path.startsWith('/portfolio/')) {
            navigate('/portfolio' + href);
          } else if (path.startsWith('/collab-')) {
            navigate('/collaboration' + href);
          } else if (path.startsWith('/menu-')) {
            navigate('/' + path.substring(6));
          } else if (path === '/home' || path === '/') {
            navigate('/');
          } else if (path.startsWith('/services-')) {
            navigate('/services' + href);
          } else {
            navigate(path);
          }
        }
      }
    };
    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, [navigate]);

  const renderContent = () => {
    if (currentPath && currentPath.startsWith('/case-study/')) {
      return <Portfolio currentHash={currentHash || '#case-study/'} />;
    }
    switch (currentPath) {
      case '/about':
        return <About />;
      case '/services':
        return <Services />;
      case '/solutions':
        return <Solutions />;
      case '/industries':
        return <Industries />;
      case '/portfolio':
        return <Portfolio currentHash={currentHash || '#portfolio'} />;
      case '/products':
      case '/Products':
        return <Portfolio currentHash="#portfolio-projects" />;
      case '/case-studies':
      case '/CasesStudies':
      case '/CaseStudies':
        return <Portfolio currentHash="#portfolio-cases" />;
      case '/testimonials':
      case '/Testimonials':
        return <Portfolio currentHash="#portfolio-testimonials" />;
      case '/technologies':
      case '/Technologies':
      case '/terminal':
      case '/Terminal':
        return <Portfolio currentHash="#portfolio-tech" />;
      case '/collaboration':
        return <Collaboration />;
      case '/menu':
        return <Menu />;
      case '/careers':
        return <Careers />;
      case '/support':
        return <SupportPage />;
      case '/contact':
        return <Contact />;
      case '/home':
      case '/':
      default:
        if (currentPath.startsWith('/careers/')) {
          return <JobDetails currentHash={currentHash || '#careers/'} />;
        }
        return <Home currentHash={currentHash} />;
    }
  };

  return (
    <div className="app-wrapper">
      {/* Custom Cursor */}
      {window.innerWidth > 768 && <Cursor />}

      {/* Premium Navigation Header */}
      <Header />

      {/* Dynamic Content Routing */}
      {renderContent()}

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

export default App;
