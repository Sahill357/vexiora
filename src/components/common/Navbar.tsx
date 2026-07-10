import React from 'react';

export const Navbar: React.FC = () => {
  const isLightPage = window.location.pathname.startsWith('/about') || window.location.pathname.startsWith('/service') || window.location.pathname.startsWith('/blog') || window.location.pathname.startsWith('/portfolio') || window.location.pathname.startsWith('/team') || window.location.pathname.startsWith('/pricing') || window.location.pathname.startsWith('/career') || window.location.pathname.startsWith('/contact');

  if (isLightPage) {
    return (
      <>
      <nav id="navbar" data-wf--rt-navbar-v1--variant="base" className="rt-navbar">
          <div className="rt-menu-overlay"></div>
          <div className="w-layout-hflex rt-navbar-main-wrapper">
              <a href="/" className="rt-nav-link rt-nav-desktop w-inline-block">
                  <div className="logo-metallic-container" style={{ fontSize: "28px" }}>
                      <span className="logo-metallic-base" style={{ textTransform: 'capitalize' }}>vexiora</span>
                  </div>
              </a>
              <div className="w-layout-vflex rt-mega-menu rt-overflow-hidden">
                  <div className="rt-overlay-v1"></div>
                  <div className="w-layout-hflex rt-menu-top-wrapper-2">
                      <a href="/" className="rt-mobile-logo w-inline-block">
                          <div className="logo-metallic-container" style={{ fontSize: "28px" }}>
                              <span className="logo-metallic-base" style={{ textTransform: 'capitalize' }}>vexiora</span>
                          </div>
                      </a>
                      <div className="rt-hamburger-menu-wrap">
                          <div data-w-id="e69bf17d-2a29-5065-731b-caa33c886b4e" className="w-layout-vflex rt-hamburger-wrapper">
                              <div className="rt-hamburger-top-bar"></div>
                              <div className="rt-hamburger-bottom-bar"></div>
                          </div>
                          <div data-w-id="8f6f82cb-f603-689d-7fc9-f13db074b136" className="w-layout-vflex rt-hamburger-wrapper rt-hamburger-wrapper-2">
                              <div className="rt-hamburger-top-bar rt-hamburger-top-bar-1"></div>
                              <div className="rt-hamburger-bottom-bar rt-hamburger-bottom-bar-1"></div>
                          </div>
                      </div>
                  </div>
                  <div className="w-layout-hflex rt-menu-top-wrapper">
                      <div className="rt-nav-text">More </div>
                      <div data-w-id="53bacc9e-32fa-095c-b97b-97e0c8565ff4" className="w-layout-vflex rt-plus-wrap">
                          <img width="8" height="8" alt="Black plus" src="/site-assets/695cd91e6a88e84bb27034a5_+.svg" loading="lazy" className="rt-plus-icon" />
                      </div>
                      <div data-w-id="53bacc9e-32fa-095c-b97b-97e0c8565ff6" className="w-layout-vflex rt-cross-wrap">
                          <div className="rt-menu-icon-overlay"></div>
                          <img loading="lazy" src="/site-assets/6989a6e8a26bddc8670d56c5_+.svg" alt="" className="rt-plus-icon rt-cross-icon" />
                      </div>
                  </div>
                  <div className="w-layout-hflex rt-menu-bottom-wrapper">
                      <div className="w-layout-vflex rt-nav-left-wrap">
                          <a data-w-id="53bacc9e-32fa-095c-b97b-97e0c8565ffc" href="/" className="rt-menu-link rt-overflow-hidden w-inline-block">
                              <div className="rt-text-style-h5 rt-nav-text-1">Home</div>
                              <div className="rt-text-style-h5 rt-nav-text-2">Home</div>
                          </a>
                          <a data-w-id="53bacc9e-32fa-095c-b97b-97e0c8566001" href="/about" aria-current="page" className="rt-menu-link rt-overflow-hidden w-inline-block w--current">
                              <div className="rt-text-style-h5 rt-nav-text-1">About</div>
                              <div className="rt-text-style-h5 rt-nav-text-2">About</div>
                          </a>
                          <a data-w-id="53bacc9e-32fa-095c-b97b-97e0c8566006" href="/service" className="rt-menu-link rt-overflow-hidden w-inline-block">
                              <div className="rt-text-style-h5 rt-nav-text-1">Service</div>
                              <div className="rt-text-style-h5 rt-nav-text-2">Service</div>
                          </a>
                          <a data-w-id="53bacc9e-32fa-095c-b97b-97e0c856600b" href="/blog" className="rt-menu-link rt-overflow-hidden w-inline-block">
                              <div className="rt-text-style-h5 rt-nav-text-1">Blog</div>
                              <div className="rt-text-style-h5 rt-nav-text-2">Blog</div>
                          </a>
                          <a data-w-id="53bacc9e-32fa-095c-b97b-97e0c8566010" href="/portfolio" className="rt-menu-link rt-overflow-hidden w-inline-block">
                              <div className="rt-text-style-h5 rt-nav-text-1">Portfolio</div>
                              <div className="rt-text-style-h5 rt-nav-text-2">Portfolio</div>
                          </a>
                          <a data-w-id="53bacc9e-32fa-095c-b97b-97e0c8566015" href="/team" className="rt-menu-link rt-overflow-hidden w-inline-block">
                              <div className="rt-text-style-h5 rt-nav-text-1">Team</div>
                              <div className="rt-text-style-h5 rt-nav-text-2">Team</div>
                          </a>
                          <a data-w-id="79a7b1c2-91b2-698b-dffc-bed8e59f8dda" href="/pricing" className="rt-menu-link rt-overflow-hidden w-inline-block">
                              <div className="rt-text-style-h5 rt-nav-text-1">Pricing</div>
                              <div className="rt-text-style-h5 rt-nav-text-2">Pricing</div>
                          </a>
                          <a data-w-id="f1f399a9-f7c3-c982-df67-ebbc8973c392" href="/career" className="rt-menu-link rt-overflow-hidden w-inline-block">
                              <div className="rt-text-style-h5 rt-nav-text-1">Career</div>
                              <div className="rt-text-style-h5 rt-nav-text-2">Career</div>
                          </a>
                      </div>
                      <div className="w-layout-vflex rt-nav-right-wrap rt-radius-small rt-overflow-hidden">
                          <div data-poster-url="/site-assets/698c27f08c1bdc3fa51585c2_7429488-hd_2048_1080_25fps_poster.0000000.jpg" data-video-urls="/site-assets/698c27f08c1bdc3fa51585c2_7429488-hd_2048_1080_25fps_mp4.mp4,/site-assets/698c27f08c1bdc3fa51585c2_7429488-hd_2048_1080_25fps_webm.webm"
                              data-autoplay="true" data-loop="true" data-wf-ignore="true" className="rt-background-video w-background-video w-background-video-atom">
                              <video id="53bacc9e-32fa-095c-b97b-97e0c8566020-video" autoPlay={true} loop={true} style={{ backgroundImage: "url('/site-assets/698c27f08c1bdc3fa51585c2_7429488-hd_2048_1080_25fps_poster.0000000.jpg')" }}
                                  muted={true} playsInline={true} data-wf-ignore="true" data-object-fit="cover">
                                  <source src="/site-assets/698c27f08c1bdc3fa51585c2_7429488-hd_2048_1080_25fps_mp4.mp4" data-wf-ignore="true"/>
                                  <source src="/site-assets/698c27f08c1bdc3fa51585c2_7429488-hd_2048_1080_25fps_webm.webm" data-wf-ignore="true"/>
                              </video>
                              <noscript dangerouslySetInnerHTML={{ __html: `<style>
  [data-wf-bgvideo-fallback-img] {
    display: none;
  }
  @media (prefers-reduced-motion: reduce) {
    [data-wf-bgvideo-fallback-img] {
      position: absolute;
      z-index: -100;
      display: inline-block;
      height: 100%;
      width: 100%;
      object-fit: cover;
    }
  }</style><img data-wf-bgvideo-fallback-img="true" src="/site-assets/698c27f08c1bdc3fa51585c2_7429488-hd_2048_1080_25fps_poster.0000000.jpg" alt=""/>` }} />
                              <div aria-live="polite">
                                  <button type="button" data-w-bg-video-control="true" aria-controls="53bacc9e-32fa-095c-b97b-97e0c8566020-video" className="w-backgroundvideo-backgroundvideoplaypausebutton rt-video-button rt-radius-large w-background-video--control">
                                      <span className="rt-play-state rt-radius-large">
                                          <div className="w-layout-hflex rt-video-icon">
                                              <img width="60" loading="lazy" alt="Pause video" src="/site-assets/6992a131a8d946d6ff9136b6_Group%201597884885.svg" className="rt-invert"/>
                                          </div>
                                      </span>
                                      <span hidden={true} className="rt-play-state rt-radius-large">
                                          <div className="w-layout-hflex rt-video-icon">
                                              <img width="60" loading="lazy" alt="Play video" src="/site-assets/6992a1312d916dd2c884fd6a_Polygon%203%20(2).svg" className="rt-invert"/>
                                          </div>
                                      </span>
                                  </button>
                              </div>
                          </div>
                      </div>
                  </div>
                  <div className="w-layout-hflex rt-mega-menu-cta rt-overflow-hidden rt-radius-small">
                      <img src="/site-assets/698b892a7ed6cd9381c7fc1a_Ellipse%2047.svg" loading="lazy" alt="" className="rt-gradiant-overlay-v3" />
                      <div className="rt-nav-menu-cta-text rt-text-color-charcoal-black">Tell us what you need and we’ll handle the rest.</div>
                      <div>
                          <a data-wf--rt-button--variant="button-two" data-w-id="67565007-139a-31de-ca74-436e46a24075" href="/contact" className="rt-button-main-wrap w-variant-74064c0b-b8ca-8e67-86cd-5cc14f24a1e0 rt-radius-large rt-overflow-hidden w-inline-block">
                              <div className="rt-button-text">Get In Touch</div>
                              <div className="rt-button-circle"></div>
                          </a>
                      </div>
                  </div>
              </div>
              <div className="w-layout-vflex rt-header-text-right">
                  <div className="rt-align-right rt-text-color-black">Strategic Advisory</div>
                  <div className="rt-align-right">Complimentary 15-Minute Strategy Session</div>
              </div>
          </div>
      </nav>
      </>
    );
  }

  return (
    <>
    <nav id="navbar" data-wf--rt-navbar-v2--variant="base" className="rt-navbar">
        <div className="rt-menu-overlay"></div>
        <div className="w-layout-hflex rt-navbar-main-wrapper"><a href="/" aria-current="page" className="rt-nav-link rt-nav-desktop w-inline-block w--current">
            <div className="logo-metallic-container" style={{ fontSize: "28px" }}>
                <span className="logo-metallic-base" style={{ textTransform: 'capitalize' }}>vexiora</span>
            </div>
        </a>
            <div
                className="w-layout-vflex rt-mega-menu rt-overflow-hidden rt-mega-menu-2">
                <div className="rt-overlay-v1"></div>
                <div className="w-layout-hflex rt-menu-top-wrapper-2">
                    <a href="/" aria-current="page" className="rt-mobile-logo w-inline-block w--current">
                        <div className="rt-logo logo-metallic-container" style={{ fontSize: "28px" }}>
                            <span className="logo-metallic-base" style={{ textTransform: 'capitalize' }}>vexiora</span>
                        </div>
                    </a>
                    <div
                        className="rt-hamburger-menu-wrap">
                        <div data-w-id="a08445d8-997b-cc73-c9f7-3c221c665865" className="w-layout-vflex rt-hamburger-wrapper">
                            <div className="rt-hamburger-top-bar"></div>
                            <div className="rt-hamburger-bottom-bar"></div>
                        </div>
                        <div data-w-id="167ada52-4340-1266-6234-73699cfe7a6a" className="w-layout-vflex rt-hamburger-wrapper rt-hamburger-wrapper-2">
                            <div className="rt-hamburger-top-bar rt-hamburger-top-bar-1"></div>
                            <div className="rt-hamburger-bottom-bar rt-hamburger-bottom-bar-1"></div>
                        </div>
                </div>
        </div>
        <div className="w-layout-hflex rt-menu-top-wrapper">
            <div className="rt-nav-text rt-nav-text-2">More </div>
            <div data-w-id="a08445d8-997b-cc73-c9f7-3c221c66586b" className="w-layout-vflex rt-plus-wrap"><img width="8" height="8" alt="Black plus" src="/site-assets/695cd91e6a88e84bb27034a5_plus.svg" loading="lazy" className="rt-plus-icon rt-plus-icon-invert" /></div>
            <div data-w-id="a08445d8-997b-cc73-c9f7-3c221c66586d"
                className="w-layout-vflex rt-cross-wrap"><img loading="lazy" src="/site-assets/6989a6e8a26bddc8670d56c5_cross.svg" alt="" className="rt-plus-icon rt-cross-icon" />
                <div className="rt-menu-icon-overlay"></div>
            </div>
        </div>
        <div className="w-layout-hflex rt-menu-bottom-wrapper">
            <div className="w-layout-vflex rt-nav-left-wrap">
                <a data-w-id="a08445d8-997b-cc73-c9f7-3c221c665871" href="/" aria-current="page" className="rt-menu-link rt-overflow-hidden w-inline-block w--current">
                    <div className="rt-text-style-h5 rt-nav-text-1">Home</div>
                    <div className="rt-text-style-h5 rt-nav-text-2">Home</div>
                </a>
                <a data-w-id="a08445d8-997b-cc73-c9f7-3c221c665876" href="/about" className="rt-menu-link rt-overflow-hidden w-inline-block">
                    <div className="rt-text-style-h5 rt-nav-text-1">About</div>
                    <div className="rt-text-style-h5 rt-nav-text-2">About</div>
                </a>
                <a data-w-id="a08445d8-997b-cc73-c9f7-3c221c66587b" href="/service" className="rt-menu-link rt-overflow-hidden w-inline-block">
                    <div className="rt-text-style-h5 rt-nav-text-1">Service</div>
                    <div className="rt-text-style-h5 rt-nav-text-2">Service</div>
                </a>
                <a data-w-id="a08445d8-997b-cc73-c9f7-3c221c665880" href="/blog" className="rt-menu-link rt-overflow-hidden w-inline-block">
                    <div className="rt-text-style-h5 rt-nav-text-1">Blog</div>
                    <div className="rt-text-style-h5 rt-nav-text-2">Blog</div>
                </a>
                <a data-w-id="a08445d8-997b-cc73-c9f7-3c221c665885" href="/portfolio" className="rt-menu-link rt-overflow-hidden w-inline-block">
                    <div className="rt-text-style-h5 rt-nav-text-1">Portfolio</div>
                    <div className="rt-text-style-h5 rt-nav-text-2">Portfolio</div>
                </a>
                <a data-w-id="a08445d8-997b-cc73-c9f7-3c221c66588a" href="/team" className="rt-menu-link rt-overflow-hidden w-inline-block">
                    <div className="rt-text-style-h5 rt-nav-text-1">Team</div>
                    <div className="rt-text-style-h5 rt-nav-text-2">Team</div>
                </a>
                <a data-w-id="a08445d8-997b-cc73-c9f7-3c221c66588f" href="/pricing" className="rt-menu-link rt-overflow-hidden w-inline-block">
                    <div className="rt-text-style-h5 rt-nav-text-1">Pricing</div>
                    <div className="rt-text-style-h5 rt-nav-text-2">Pricing</div>
                </a>
                <a data-w-id="d0c4b161-5f6f-fc71-8b4f-4b9a92e87f75" href="/career" className="rt-menu-link rt-overflow-hidden w-inline-block">
                    <div className="rt-text-style-h5 rt-nav-text-1">Career</div>
                    <div className="rt-text-style-h5 rt-nav-text-2">Career</div>
                </a>
            </div>
            <div className="w-layout-vflex rt-nav-right-wrap rt-radius-small rt-overflow-hidden">
                <div data-poster-url="/site-assets/698c27f08c1bdc3fa51585c2_7429488-hd_2048_1080_25fps_poster.0000000.jpg" data-video-urls="/site-assets/698c27f08c1bdc3fa51585c2_7429488-hd_2048_1080_25fps_mp4.mp4,/site-assets/698c27f08c1bdc3fa51585c2_7429488-hd_2048_1080_25fps_webm.webm"
                    data-autoplay="true" data-loop="true" data-wf-ignore="true" className="rt-background-video w-background-video w-background-video-atom"><video id="a08445d8-997b-cc73-c9f7-3c221c665895-video" autoPlay={true} loop={true} style={{ backgroundImage: "url('/site-assets/698c27f08c1bdc3fa51585c2_7429488-hd_2048_1080_25fps_poster.0000000.jpg')" }}
                        muted={true} playsInline={true} data-wf-ignore="true" data-object-fit="cover"><source src="/site-assets/698c27f08c1bdc3fa51585c2_7429488-hd_2048_1080_25fps_mp4.mp4" data-wf-ignore="true"/><source src="/site-assets/698c27f08c1bdc3fa51585c2_7429488-hd_2048_1080_25fps_webm.webm" data-wf-ignore="true"/></video><noscript dangerouslySetInnerHTML={{ __html: `<style>
  [data-wf-bgvideo-fallback-img] {
    display: none;
  }
  @media (prefers-reduced-motion: reduce) {
    [data-wf-bgvideo-fallback-img] {
      position: absolute;
      z-index: -100;
      display: inline-block;
      height: 100%;
      width: 100%;
      object-fit: cover;
    }
  }</style><img data-wf-bgvideo-fallback-img="true" src="/site-assets/698c27f08c1bdc3fa51585c2_7429488-hd_2048_1080_25fps_poster.0000000.jpg" alt=""/>` }} />
                    <div aria-live="polite"><button type="button" data-w-bg-video-control="true" aria-controls="a08445d8-997b-cc73-c9f7-3c221c665895-video" className="w-backgroundvideo-backgroundvideoplaypausebutton rt-video-button rt-radius-large w-background-video--control"><span className="rt-play-state rt-radius-large"><img width="60" loading="lazy" alt="Pause video" src="/site-assets/6960e7d862f2f843cc303e00_Group%201597884883.svg"/></span><span hidden={true} className="rt-play-state rt-radius-large"><img width="60" loading="lazy" alt="Play video" src="/site-assets/6960e67ddb9dcc0a483af99d_Group%201597884882.svg"/></span></button></div>
                </div>
            </div>
        </div>
        <div className="w-layout-hflex rt-mega-menu-cta rt-overflow-hidden rt-radius-small"><img loading="lazy" src="/site-assets/698b892a7ed6cd9381c7fc1a_Ellipse%2047.svg" alt="" className="rt-gradiant-overlay-v3" />
            <div className="rt-nav-menu-cta-text rt-text-color-charcoal-black">Tell us what you need and we’ll handle the rest.</div>
            <div>
                <a data-wf--rt-button--variant="button-two" data-w-id="67565007-139a-31de-ca74-436e46a24075" href="/contact" className="rt-button-main-wrap w-variant-74064c0b-b8ca-8e67-86cd-5cc14f24a1e0 rt-radius-large rt-overflow-hidden w-inline-block">
                    <div className="rt-button-text">Get In Touch</div>
                    <div className="rt-button-circle"></div>
                </a>
            </div>
        </div>
        </div>
        <div className="w-layout-vflex rt-header-text-right">
            <div className="rt-align-right rt-text-color-white">Strategic Advisory</div>
            <div className="rt-align-right rt-text-color-soft-gray">Complimentary 15-Minute Strategy Session</div>
        </div>
        </div>
    </nav>
    </>
  );
};
