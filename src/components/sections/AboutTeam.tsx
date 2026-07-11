import React from 'react';

const featuredMembers = [
  { role: 'Software Engineer', name: 'Sahil Husen', boxClass: 'rt-first-wrapper', imgClass: 'rt-image-v2', imgUrl: '/user_custom_portrait_slim.png', customStyle: {}, wId: 'about-341d92c2', triggerId: 'about-a0bcc495', parallaxId: 'about-a0bcc495-2', hoverLineId: 'about-67d5ea7f' },
  { role: 'DevOps Engineer', name: 'Amer Nasir', boxClass: 'rt-middle-wrapper', imgClass: 'rt-image-v3', imgUrl: '/file_00000000562471fdb74ea46c8186649b.png', customStyle: { filter: 'grayscale(100%)' }, wId: 'about-b40f4f9c', triggerId: 'about-b40f4f9c-2', parallaxId: 'about-b40f4f9c-3', hoverLineId: 'about-b40f4f9c-4' },
  { role: 'UI/UX Designer', name: 'Janice Kertzmann', boxClass: 'rt-last-wrapper', imgClass: 'rt-image-v4', imgUrl: '/site-assets/6982dda5701ef80cbd193616_team-image-three.webp', customStyle: { filter: 'grayscale(100%) contrast(1.5) brightness(1.2)' }, wId: 'about-ef452234', triggerId: 'about-ef452234-2', parallaxId: 'about-ef452234-3', hoverLineId: 'about-ef452234-4' },
];

export const AboutTeam: React.FC = () => {
  return (
    <>
      <section data-w-id="2a45da9e-3c50-be36-abe5-55054e0b927a" className="rt-team-block">
          <div className="w-layout-blockcontainer rt-container-large w-container">
              <div className="w-layout-hflex rt-about-team-wrapper rt-about-team-wrapper-2">
                  <div className="rt-about-team-text rt-mobile-text-center">
                      <div className="rt-overflow-hidden rt-gap-medium">
                          <div sub-heading="1" data-w-id="2a45da9e-3c50-be36-abe5-55054e0b927f" style={{ opacity: 0 }} className="w-layout-hflex rt-short-header-main">
                              <div className="w-layout-vflex rt-short-header-plus rt-radius-large">
                                  <div className="rt-minus"></div>
                                  <div className="rt-minus rt-plus"></div>
                              </div>
                              <div className="rt-sub-text">Our others members</div>
                          </div>
                      </div>
                      <div data-w-id="2a45da9e-3c50-be36-abe5-55054e0b9285" style={{ opacity: 0 }} className="rt-text-style-h3">A passionate team of digital experts dedicated to building <span className="rt-text-color-slate-gray">innovative solutions that accelerate business growth</span></div>
                      
                      <div className="w-layout-hflex rt-team-right-wrapper rt-mobile-text-center" style={{ marginTop: '40px' }}>
                        {featuredMembers.map((m) => (
                          <div key={m.wId} data-w-id={m.wId} className={`w-layout-vflex rt-team-member-box ${m.boxClass}`}>
                            <div className={`rt-content-grid-box rt-desktop-full-width ${m.imgClass}`}>
                              <div className="rt-while-scrolling-effect">
                                <div data-w-id={m.triggerId} className="w-layout-hflex rt-image-animation-trigger rt-desktop-full-width rt-overflow-hidden">
                                  <div data-w-id={m.parallaxId} className="w-layout-vflex rt-parallax-animation">
                                    <div style={{ display: 'none' }} className="rt-animation-color-bg"></div>
                                    <div className={`rt-cover-image rt-parallax ${m.imgClass}`} style={m.imgUrl ? { backgroundImage: `url('${m.imgUrl}')`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', ...m.customStyle } : { ...m.customStyle }}></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="w-layout-vflex rt-team-member-information">
                              <div className="rt-sub-text">{m.role}</div>
                              <div className="rt-text-style-h4">{m.name}</div>
                              <div data-w-id={m.hoverLineId} className="w-layout-vflex rt-team-wrapper-hover-line rt-overflow-hidden">
                                <div className="rt-faq-main-category-line rt-bottom-border"></div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                  </div>
                  <div data-w-id="2a45da9e-3c50-be36-abe5-55054e0b92ea" className="rt-about-right-wrap rt-tab-full-width">
                      <div data-w-id="decdfa7a-7965-11ff-70b9-38a3eb094f6e" className="rt-gradiant-overlay-v1 rt-tab-display-none"></div>
                      <div className="rt-content-grid-box rt-desktop-full-width rt-image-v9">
                          <div className="rt-while-scrolling-effect">
                              <div data-w-id="2a45da9e-3c50-be36-abe5-55054e0b92ed" className="w-layout-hflex rt-image-animation-trigger rt-desktop-full-width rt-overflow-hidden">
                                  <div data-w-id="2a45da9e-3c50-be36-abe5-55054e0b92ee" className="w-layout-vflex rt-parallax-animation">
                                      <div style={{ WebkitTransform: "translate3d(0%, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", MozTransform: "translate3d(0%, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", msTransform: "translate3d(0%, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", transform: "translate3d(0%, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", display: "block" }}
                                          className="rt-animation-color-bg"></div>
                                      <div className="rt-cover-image rt-parallax rt-image-v9"></div>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
          <div className="rt-line-wrap rt-tab-display-none">
              <div className="w-layout-blockcontainer rt-line-main-wrap w-container">
                  <div style={{ height: "0%" }} className="w-layout-hflex rt-line-inner-wrapper">
                      <div className="rt-line"></div>
                      <div className="rt-line"></div>
                      <div className="rt-line"></div>
                      <div className="rt-line rt-last-line"></div>
                  </div>
              </div>
          </div>
      </section>
    </>
  );
};
