import React from 'react';

const cdnBase = '/site-assets';

const featuredMembers = [
  { role: 'Software Engineer', name: 'Sahil Husen', boxClass: 'rt-first-wrapper', imgClass: 'rt-image-v2', imgUrl: '/user_custom_portrait_slim.png', customStyle: {}, wId: '341d92c2-3d31-69eb-4359-63cfa73db1ec', triggerId: 'a0bcc495-bc4d-a23e-4099-50ec7ebb1702', parallaxId: 'a0bcc495-bc4d-a23e-4099-50ec7ebb1703', hoverLineId: '67d5ea7f-e78b-7431-bd01-aecc219a4d3f' },
  { role: 'DevOps Engineer', name: 'Amer Nasir', boxClass: 'rt-middle-wrapper', imgClass: 'rt-image-v3', imgUrl: '/file_00000000562471fdb74ea46c8186649b.png', customStyle: { filter: 'grayscale(100%)' }, wId: 'b40f4f9c-ed7d-9755-cc70-c1874159320c', triggerId: 'b40f4f9c-ed7d-9755-cc70-c1874159320f', parallaxId: 'b40f4f9c-ed7d-9755-cc70-c18741593210', hoverLineId: 'b40f4f9c-ed7d-9755-cc70-c18741593218' },
  { role: 'UI/UX Designer', name: 'Janice Kertzmann', boxClass: 'rt-last-wrapper', imgClass: 'rt-image-v4', imgUrl: '/site-assets/69818c038d24aebf20996594_team-member-image-three.webp', customStyle: {}, wId: 'ef452234-46fe-0d9a-965c-218c1d414dc3', triggerId: 'ef452234-46fe-0d9a-965c-218c1d414dc6', parallaxId: 'ef452234-46fe-0d9a-965c-218c1d414dc7', hoverLineId: 'ef452234-46fe-0d9a-965c-218c1d414dcf' },
];

const otherMembers = [
  { role: 'Graphic designer', name: 'Robin Tremblay', img: `${cdnBase}/6943fe0a9569f83a885b9322_Mask group (24).avif`, cardId: '46875d00-0cc4-9877-eca0-5d5d6da48ef5', lineId: '46875d00-0cc4-9877-eca0-5d5d6da48f03' },
  { role: 'Web developer', name: 'Olga Hegmann', img: `${cdnBase}/6943fe0a7583dfda9868fd33_Mask group (26).avif`, cardId: '51064698-67cf-0fb7-76ed-2fd725e8bf23', lineId: '7dd90c3d-b0bd-d41c-5ee5-e67914e971de' },
  { role: 'UI/UX Designer', name: 'Melanie Schinner', img: `${cdnBase}/6943fe0a06e3937b6cfd9c4b_Mask group (27).avif`, cardId: 'f7829673-6c06-1b27-f305-72261fa00186', lineId: '33584855-fb93-fc63-3632-425884725d97' },
  { role: 'Graphic designer', name: 'Jordan Nitzsche', img: `${cdnBase}/6943fe0a511723c35826ec6e_Mask group (28).avif`, cardId: '2df67bd6-710a-547e-7215-a88a6ce12846', lineId: '7e24fd8f-3621-e69d-1775-96160156d4d2' },
  { role: 'Web developer', name: 'Stuart Wintheiser', img: `${cdnBase}/6943fe0aadbf8dfec603fd66_Mask group (29).avif`, cardId: 'b62bfa8e-78c3-5512-bf5e-f769259b8936', lineId: 'd24f74ce-8960-2870-cf53-09764b79a0a0' },
  { role: 'UI/UX Designer', name: 'Myrtle Spencer', img: `${cdnBase}/6943fe0a0aafded2c006b1d8_Mask group (25).avif`, cardId: '1c469f57-669f-3b2b-fbeb-4d0fff7d7f7d', lineId: 'ed58a92a-5c58-1c59-a719-a903d17bef68', lineClass: 'rt-margin-off' },
];

interface TeamProps {
  showFullTeam?: boolean;
}

export const Team: React.FC<TeamProps> = ({ showFullTeam = false }) => {
  return (
    <>
      {/* Hero section */}
      <section data-w-id="1b7d9f83-d4dc-4733-a9b8-da58f7026cee" className="rt-team rt-overflow-hidden">
        <div className="rt-gradiant-wrapper-v1">
          <img
            src={`${cdnBase}/698f1b39f6e9a370b6cc0080_Ellipse 37 (7).svg`}
            loading="lazy"
            alt="gradient image"
          />
        </div>
        <div className="w-layout-blockcontainer rt-container-large w-container">
          <div className="rt-main-team-wrapper">
            <div className="w-layout-hflex rt-main-team-text rt-mobile-text-center">
              <div className="rt-overflow-hidden rt-gap-medium">
                <div sub-heading="1" data-w-id="328d4956-2d93-2c84-093c-0a6ec3b67de9" className="w-layout-hflex rt-short-header-main">
                  <div className="w-layout-vflex rt-short-header-plus rt-radius-large">
                    <div className="rt-minus"></div>
                    <div className="rt-minus rt-plus"></div>
                  </div>
                  <div className="rt-sub-text">Our experts</div>
                </div>
              </div>
              <div className="rt-team-right-wrap">
                <div big-text-reveal="1" data-w-id="9e0c98ab-f74b-744f-2fd5-c151a2a43cf8" className="rt-big-text-v2 rt-increase-line-height">Expert team</div>
              </div>
            </div>
            <div className="w-layout-hflex rt-home-team-block">
              <div data-w-id="21c4fd62-9bd5-eae2-04e1-4adb2e9777f3" className="rt-team-left-wrapper rt-mobile-text-center">
                <h4 className="rt-gap-off rt-text-color-slate-gray">An elite collective of visionaries architecting transformative digital solutions with unparalleled precision and strategic foresight</h4>
              </div>
              <div className="w-layout-hflex rt-team-right-wrapper rt-mobile-text-center">
                {featuredMembers.map((m) => (
                  <div key={m.wId} data-w-id={m.wId} className={`w-layout-vflex rt-team-member-box ${m.boxClass}`}>
                    <div className={`rt-content-grid-box rt-desktop-full-width ${m.imgClass}`}>
                      <div className="rt-while-scrolling-effect">
                        <div data-w-id={m.triggerId} className="w-layout-hflex rt-image-animation-trigger rt-desktop-full-width rt-overflow-hidden">
                          <div data-w-id={m.parallaxId} className="w-layout-vflex rt-parallax-animation">
                            <div style={{ display: 'none' }} className="rt-animation-color-bg"></div>
                            <div className={`rt-cover-image rt-parallax ${m.imgClass}`} style={m.imgUrl ? { backgroundImage: `url('${m.imgUrl}')`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', filter: 'grayscale(100%)', ...m.customStyle } : { ...m.customStyle }}></div>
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
          </div>
        </div>
        <div className="rt-line-wrap rt-tab-display-none">
          <div className="w-layout-blockcontainer rt-line-main-wrap w-container">
            <div style={{ height: '0%' }} className="w-layout-hflex rt-line-inner-wrapper">
              <div className="rt-line"></div>
              <div className="rt-line"></div>
              <div className="rt-line"></div>
              <div className="rt-line rt-last-line"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Team members grid + hiring section */}
      {showFullTeam && (
      <section data-w-id="d0d0db32-c86e-fbdd-f512-bef4ebd6be3f" className="rt-team-block">
        <div className="w-layout-blockcontainer rt-container-large w-container">
          <div className="w-layout-hflex rt-about-team-wrapper">
            <div className="rt-about-team-text rt-mobile-text-center">
              <div className="rt-overflow-hidden rt-gap-medium">
                <div sub-heading="1" data-w-id="e01a5028-bf84-363a-d59a-8ab2ad68afd3" className="w-layout-hflex rt-short-header-main">
                  <div className="w-layout-vflex rt-short-header-plus rt-radius-large">
                    <div className="rt-minus"></div>
                    <div className="rt-minus rt-plus"></div>
                  </div>
                  <div className="rt-sub-text">Our others members</div>
                </div>
              </div>
              <h3 heading-text="1">A passionate team of digital experts dedicated to building <span className="rt-text-color-slate-gray">innovative solutions that accelerate business growth</span></h3>
              <div className="rt-about-team-cards">
                {otherMembers.map((m) => (
                  <React.Fragment key={m.cardId}>
                    <div data-w-id={m.cardId} className="w-layout-hflex rt-about-team-card">
                      <div className="w-layout-hflex rt-about-team-author">
                        <div className="rt-team-member-profile rt-radius-small rt-overflow-hidden">
                          <img src={m.img} loading="lazy" width={130} alt="Member" />
                        </div>
                        <div>
                          <div className="rt-sub-text rt-top-gap-off">{m.role}</div>
                          <div className="rt-about-team-name">
                            <h4 className="rt-gap-off">{m.name}</h4>
                          </div>
                        </div>
                      </div>
                      <div className="w-layout-vflex rt-about-team-link">
                        <a href="tel:8881234567" className="rt-text-color-slate-gray rt-link-hover-1">(888)123 4567</a>
                        <a href="mailto:info@example.com" className="rt-text-color-slate-gray rt-link-hover-2">info@example.com</a>
                      </div>
                    </div>
                    <div data-w-id={m.lineId} className={`rt-about-team-line${m.lineClass ? ' ' + m.lineClass : ''}`}></div>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="rt-about-right-wrap rt-tab-full-width">
              <div className="rt-content-grid-box rt-desktop-full-width rt-image-v5">
                <div className="rt-while-scrolling-effect">
                  <div data-w-id="46a3d7d2-d42e-9c09-29bf-e27d4781f8f9" className="w-layout-hflex rt-image-animation-trigger rt-desktop-full-width rt-overflow-hidden">
                    <div data-w-id="46a3d7d2-d42e-9c09-29bf-e27d4781f8fa" className="w-layout-vflex rt-parallax-animation">
                      <div style={{ display: 'none' }} className="rt-animation-color-bg"></div>
                      <div className="rt-cover-image rt-parallax rt-image-v5"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hiring CTA */}
        <div className="w-layout-blockcontainer rt-container w-container">
          <div className="w-layout-hflex rt-expert-team rt-radius-small rt-landscape-text-center">
            <div className="w-layout-vflex rt-expert-team-text">
              <div className="rt-overflow-hidden rt-gap-medium">
                <div sub-heading="1" data-w-id="51ce011c-3bcb-1933-eaa1-12305abea123" className="w-layout-hflex rt-short-header-main">
                  <div className="w-layout-vflex rt-short-header-plus rt-radius-large">
                    <div className="rt-minus"></div>
                    <div className="rt-minus rt-plus"></div>
                  </div>
                  <div className="rt-sub-text">Job hiring</div>
                </div>
              </div>
              <div className="rt-expert-team-heading rt-gap-large rt-overflow-hidden">
                <h3 heading-text="1" data-w-id="443da110-96f5-520c-72af-5e8887752cc2" className="rt-gap-off">Join a team shaping the future of digital experiences</h3>
              </div>
              <div className="rt-button-outer-wrapper rt-desktop-full-width rt-overflow-hidden">
                <div data-w-id="c4293a3c-bfc2-6715-9d6c-964951f2674b">
                  <a data-wf--rt-button--variant="base" data-w-id="67565007-139a-31de-ca74-436e46a24075" href="/contact" className="rt-button-main-wrap rt-radius-large rt-overflow-hidden w-inline-block">
                    <div className="rt-button-text">Discover more</div>
                    <div className="rt-button-circle"></div>
                  </a>
                </div>
              </div>
            </div>
            <div className="rt-expert-team-main">
              <div className="rt-expert-team-image rt-gap-small rt-overflow-hidden">
                <img
                  src={`${cdnBase}/6981a1fc4538bf8c736d7e9c_team-pofile-images.webp`}
                  loading="lazy"
                  data-w-id="2320d57a-0a86-bf35-0674-273abc46d957"
                  alt="team-pofile-images"
                />
              </div>
              <div className="rt-overflow-hidden">
                <p data-w-id="ee92f0d2-15b0-13de-9c99-d7824d2a864f" className="rt-gap-off">We're hiring passionate talent ready to build innovative work, challenge norms, and grow in a fast-paced creative environment.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rt-line-wrap rt-tab-display-none">
          <div className="w-layout-blockcontainer rt-line-main-wrap w-container">
            <div style={{ height: '0%' }} className="w-layout-hflex rt-line-inner-wrapper">
              <div className="rt-line"></div>
              <div className="rt-line"></div>
              <div className="rt-line"></div>
              <div className="rt-line rt-last-line"></div>
            </div>
          </div>
        </div>
      </section>
      )}
    </>
  );
};
