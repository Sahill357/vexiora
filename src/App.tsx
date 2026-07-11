import React, { useEffect } from 'react';
import { Navbar } from './components/common/Navbar';
import { Hero } from './components/sections/Hero';
import { AboutV1 } from './components/sections/AboutV1';
import { AboutV2 } from './components/sections/AboutV2';
import { Counter } from './components/sections/Counter';
import { ServiceV3 } from './components/sections/ServiceV3';
import { Overview } from './components/sections/Overview';
import { ServiceV1 } from './components/sections/ServiceV1';
import { HomeProjects } from './components/sections/HomeProjects';
import { Team } from './components/sections/Team';
import { Pricing } from './components/sections/Pricing';
import { Career } from './components/sections/Career';
import { CtaV1 } from './components/sections/CtaV1';
import { Testimonials } from './components/sections/Testimonials';
import { Faq } from './components/sections/Faq';
import { LatestBlogs } from './components/sections/LatestBlogs';
import { CtaV2 } from './components/sections/CtaV2';
import { Footer } from './components/common/Footer';
import { BackToTop } from './components/common/BackToTop';

// New About Page components
import { AboutHero } from './components/sections/AboutHero';
import { AboutAwards } from './components/sections/AboutAwards';
import { AboutClients } from './components/sections/AboutClients';
import { AboutTeam } from './components/sections/AboutTeam';
import { Contact } from './components/sections/Contact';

// New Service Page components
import { ServiceHero } from './components/sections/ServiceHero';
import { ServiceSupport } from './components/sections/ServiceSupport';
import { ServiceSupportContent } from './components/sections/ServiceSupportContent';
import { ServiceV2 } from './components/sections/ServiceV2';
import { BlogList } from './components/sections/BlogList';
import { PortfolioOne } from './components/sections/PortfolioOne';

const App: React.FC = () => {
  const pathname = window.location.pathname;
  const isAboutPage = pathname.startsWith('/about');
  const isServicePage = pathname.startsWith('/service');
  const isBlogPage = pathname.startsWith('/blog');
  const isPortfolioPage = pathname === '/portfolio';
  const isTeamPage = pathname.startsWith('/team');
  const isPricingPage = pathname.startsWith('/pricing');
  const isCareerPage = pathname.startsWith('/career');
  const isContactPage = pathname.startsWith('/contact');

  useEffect(() => {
    // Reset scroll position on route change so animations can trigger correctly
    window.scrollTo(0, 0);

    // Dynamically set page ID attribute for Webflow interactions
    if (isServicePage) {
      document.documentElement.setAttribute('data-wf-page', '692fc59f2a04f820ed67e339');
    } else if (isAboutPage) {
      document.documentElement.setAttribute('data-wf-page', '692fc589ebfdee5a825c7bd1');
    } else if (isBlogPage) {
      document.documentElement.setAttribute('data-wf-page', '692fc5ec03ebc8fc74005978');
    } else if (isPortfolioPage) {
      document.documentElement.setAttribute('data-wf-page', '692fc5b81b4d60b1b2603001');
    } else if (isTeamPage) {
      document.documentElement.setAttribute('data-wf-page', '692fc624e5a6d1bc9e8508e7');
    } else if (isPricingPage) {
      document.documentElement.setAttribute('data-wf-page', '692fc6179747eb39fc6c613c');
    } else if (isCareerPage) {
      document.documentElement.setAttribute('data-wf-page', '692fc632570f01684d279a6e');
    } else if (isContactPage) {
      document.documentElement.setAttribute('data-wf-page', '692fc5f94d94ace8f86db211');
    } else {
      document.documentElement.setAttribute('data-wf-page', '692fc404e8a7b1253676f408');
    }

    let pageScript = "/site-assets/js/webflow.82340e66.1e1d14d9c0be94ee.js?v=2";
    if (isAboutPage) {
      pageScript = "/site-assets/js/webflow.dd54652d.308046cb6227ce3b.js?v=2";
    } else if (isServicePage) {
      pageScript = "/site-assets/js/webflow.6d19f0c6.2f75134b52308756.js?v=2";
    } else if (isBlogPage) {
      pageScript = "/site-assets/js/webflow.66836e44.0a65a2c4f3ef23b2.js?v=2";
    } else if (isPortfolioPage) {
      pageScript = "/site-assets/js/webflow.b1cdaf5f.a7f99702e172a722.js?v=2";
    } else if (isTeamPage) {
      pageScript = "/site-assets/js/webflow.6fb500b9.6373c83444dca532.js?v=2";
    } else if (isPricingPage) {
      pageScript = "/site-assets/js/webflow.a3030db0.e5d9838bdf2c5543.js?v=2";
    } else if (isCareerPage) {
      pageScript = "/site-assets/js/webflow.159864d7.2f48d122f95bdc1b.js?v=2";
    } else if (isContactPage) {
      pageScript = "/site-assets/js/webflow.99d4066a.e385c0813b5912a2.js?v=2";
    }

    const scriptUrls = [
      "/vendor-cloudfront/js/jquery-3.5.1.min.dc5e7f18c8.js?site=site-assets&v=2",
      "/gsap/3.15.0/gsap.min.js?v=2",
      "/gsap/3.15.0/SplitText.min.js?v=2",
      "/gsap/3.15.0/ScrollTrigger.min.js?v=2",
      "/site-assets/js/webflow.schunk.36b8fb49256177c8.js?v=2",
      "/site-assets/js/webflow.schunk.bfdf7626b7d7ceca.js?v=2",
      pageScript
    ];

    const loadedScripts: HTMLScriptElement[] = [];

    const loadScriptSequentially = (urls: string[], index = 0) => {
      if (index < urls.length) {
        const existing = document.querySelector(`script[src="${urls[index]}"]`);
        if (existing) {
          loadScriptSequentially(urls, index + 1);
          return;
        }

        const script = document.createElement('script');
        script.src = urls[index];
        script.async = true;
        script.onload = () => {
          loadScriptSequentially(urls, index + 1);
        };
        script.onerror = () => {
          console.error(`Failed to load script: ${urls[index]}`);
          loadScriptSequentially(urls, index + 1);
        };
        document.body.appendChild(script);
        loadedScripts.push(script);
      } else {
        // Scripts loaded, bind Webflow and GSAP ScrollTrigger
        const Webflow = (window as any).Webflow;
        if (Webflow) {
          try {
            Webflow.destroy();
            Webflow.ready();
            if (Webflow.require) {
              const ix2 = Webflow.require('ix2');
              if (ix2) {
                ix2.destroy();
                ix2.init();
              }
              const ix3 = Webflow.require('ix3');
              if (ix3) {
                if (typeof ix3.destroy === 'function') ix3.destroy();
                if (typeof ix3.ready === 'function') ix3.ready();
              }
            }
            // Trigger a resize and scroll event to force Webflow ix2 to recalculate elements in the viewport
            document.documentElement.classList.add('w-mod-ix');
            setTimeout(() => {
              window.dispatchEvent(new Event('resize'));
              window.dispatchEvent(new Event('scroll'));
            }, 100);
            setTimeout(() => {
              window.dispatchEvent(new Event('resize'));
              window.dispatchEvent(new Event('scroll'));
              if ((window as any).ScrollTrigger) {
                (window as any).ScrollTrigger.refresh();
              }
            }, 1000);
          } catch (e) {
            console.warn("Failed to initialize Webflow:", e);
          }
        }

        const ScrollTrigger = (window as any).ScrollTrigger;
        if (ScrollTrigger) {
          try {
            ScrollTrigger.refresh();
          } catch (e) {
            console.warn("Failed to refresh GSAP ScrollTrigger:", e);
          }
        }
      }
    };

    const timer = setTimeout(() => {
      loadScriptSequentially(scriptUrls);
    }, 100);

    return () => {
      clearTimeout(timer);
      loadedScripts.forEach(script => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      });
    };
  }, [pathname, isAboutPage, isServicePage, isBlogPage, isPortfolioPage, isTeamPage, isPricingPage, isCareerPage]);

  return (
    <>
      <Navbar />
      <main>
        {isServicePage ? (
          <>
            <ServiceHero />
            <ServiceSupport />
            <ServiceSupportContent />
            <ServiceV1 showPortfolio={false} />
            <ServiceV2 />
            <Team />
            <CtaV2 />
          </>
        ) : isAboutPage ? (
          <>
            <AboutHero />
            <Counter hideBottomLine={true} />
            <AboutAwards />
            <AboutClients />
            <AboutTeam />
            <LatestBlogs />
            <Faq />
          </>
        ) : isBlogPage ? (
          <>
            <BlogList />
            <CtaV2 />
          </>
        ) : isPortfolioPage ? (
          <>
            <PortfolioOne />
            <CtaV2 />
          </>
        ) : isTeamPage ? (
          <>
            <Team showFullTeam={true} />
            <CtaV2 />
          </>
        ) : isPricingPage ? (
          <>
            <Pricing />
            <CtaV2 />
          </>
        ) : isCareerPage ? (
          <>
            <Career />
            <CtaV2 />
          </>
        ) : isContactPage ? (
          <>
            <Contact />
            <Faq />
            <CtaV2 />
          </>
        ) : (
          <>
            <Hero />
            <AboutV1 />
            <AboutV2 />
            <Counter />
            <ServiceV3 />
            <Overview />
            <ServiceV1 />
            <HomeProjects />
            <Team />
            <CtaV1 />
            <Testimonials />
            <Faq />
            <LatestBlogs />
            <CtaV2 />
          </>
        )}
      </main>
      <Footer />
      <BackToTop />
    </>
  );
};

export default App;