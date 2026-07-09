import React from 'react';

const animBgStyle: React.CSSProperties = {
  display: "none",
};

interface ProjectMeta {
  date: string;
  industry: string;
  days: string;
  solution: string;
}

interface Project {
  slug: string;
  title: string;
  description: string;
  image: string;
  meta: ProjectMeta;
  textFirst: boolean;
  wrapperNum?: string;
  blockClass: string;
  textId: string;
  imgTriggerId: string;
  imgParallaxId: string;
}

const projects: Project[] = [
  {
    slug: "layout-studio",
    title: "Layout studio",
    description: "Scalable creative layouts crafted to reduce costs while maintaining strong visual impact.",
    image: "/project-assets/694e7bdeb7a478691c9bdf84_brand.avif",
    meta: { date: "February 9, 2026", industry: "Creative studio", days: "25 days", solution: "Cost-efficient modular layout design solutions" },
    textFirst: true,
    wrapperNum: "1",
    blockClass: "rt-portfolio-one-main-one is-padding",
    textId: "acfdd8f3-c55d-6574-6389-4368a4c94294",
    imgTriggerId: "4b0ed18a-8023-bcbf-0351-c548cb5e925f",
    imgParallaxId: "4b0ed18a-8023-bcbf-0351-c548cb5e9260",
  },
  {
    slug: "brand-revival",
    title: "Brand revival",
    description: "Revamped a declining brand identity, increasing customer trust and achieving a 42% rise in engagement.",
    image: "/project-assets/693bfd8ec848c9bf506cf92e_project.avif",
    meta: { date: "February 1, 2026", industry: "Fashion retail", days: "28 days", solution: "Developed a fresh visual identity, refined tone of voice, and executed a uniform branding system across all channels." },
    textFirst: false,
    wrapperNum: "2",
    blockClass: "rt-portfolio-one-main-two is-padding",
    textId: "fd64c41c-369b-a083-29c6-696117b2c736",
    imgTriggerId: "4f725632-7f1f-6a9e-9d8e-bf8531915246",
    imgParallaxId: "4f725632-7f1f-6a9e-9d8e-bf8531915247",
  },
  {
    slug: "social-expansion",
    title: "Social expansion",
    description: "Revamped a declining brand identity, increasing customer trust and achieving a 42% rise in engagement.",
    image: "/project-assets/693bac36565d2870c6ed6fc1_projects.avif",
    meta: { date: "July 16, 2025", industry: "Health and wellness", days: "22 days", solution: "Created a structured content calendar, modern visual templates, and targeted media campaigns." },
    textFirst: true,
    wrapperNum: "3",
    blockClass: "rt-portfolio-one-main-three is-padding",
    textId: "4caee758-bc55-42cc-7ff8-789fe22a2797",
    imgTriggerId: "4caee758-bc55-42cc-7ff8-789fe22a2793",
    imgParallaxId: "4caee758-bc55-42cc-7ff8-789fe22a2794",
  },
  {
    slug: "experience-redesign",
    title: "Experience redesign",
    description: "Revamped a declining brand identity, increasing customer trust and achieving a 42% rise in engagement.",
    image: "/project-assets/693bab21e45aae846748adb3_projects.avif",
    meta: { date: "January 2, 2026", industry: "EdTech", days: "26 days", solution: "Redesigned user flows, improved UI clarity, and added simplified onboarding steps." },
    textFirst: false,
    wrapperNum: "4",
    blockClass: "rt-portfolio-one-main-four is-padding",
    textId: "310e0eba-f300-1bc5-735b-8829e0d48e7b",
    imgTriggerId: "310e0eba-f300-1bc5-735b-8829e0d48ebb",
    imgParallaxId: "310e0eba-f300-1bc5-735b-8829e0d48ebc",
  },
  {
    slug: "real-estate-campaign",
    title: "Real estate campaign",
    description: "Revamped a declining brand identity, increasing customer trust and achieving a 42% rise in engagement.",
    image: "/project-assets/693bab9f8a173c271a77e11e_projects.avif",
    meta: { date: "January 6, 2026", industry: "Real Estate", days: "45 days", solution: "Created a structured content calendar, modern visual templates, and targeted media campaigns." },
    textFirst: true,
    blockClass: "rt-portfolio-one-main-five is-padding",
    textId: "22c57695-4afd-42e1-c218-12f389d1b710",
    imgTriggerId: "22c57695-4afd-42e1-c218-12f389d1b70c",
    imgParallaxId: "22c57695-4afd-42e1-c218-12f389d1b70d",
  },
];

const MetaRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div>
    <div className="rt-home-case-studies-line rt-line-color"></div>
    <div className="rt-home-case-studies-list-text">
      <div className="rt-home-case-studies-text-wrapper">
        <div className="rt-text-color-charcoal-black">{label}</div>
        <div className="rt-text-color-charcoal-black">:</div>
      </div>
      <div className="rt-text-color-charcoal-black rt-align-right">{value}</div>
    </div>
  </div>
);

const ProjectBlock: React.FC<{ project: Project }> = ({ project }) => {
  const textContent = (
    <div data-w-id={project.textId} className="rt-home-project-text">
      <div className="rt-overflow-hidden rt-gap-medium">
        <div sub-heading="1" className="w-layout-hflex rt-short-header-main">
          <div className="w-layout-vflex rt-short-header-plus rt-radius-large">
            <div className="rt-minus"></div>
            <div className="rt-minus rt-plus"></div>
          </div>
          <div className="rt-sub-text">Case studies</div>
        </div>
      </div>
      <a href={`/project/${project.slug}`} className="rt-overflow-hidden w-inline-block">
        <h3 className="rt-text-color-charcoal-black rt-gap-off">{project.title}</h3>
      </a>
      <div className="rt-home-project-paragraph rt-overflow-hidden">
        <p className="rt-gap-off">{project.description}</p>
      </div>
      <div className="rt-home-project-list">
        <MetaRow label="Date" value={project.meta.date} />
        <MetaRow label="Industry" value={project.meta.industry} />
        <MetaRow label="Days to solve" value={project.meta.days} />
        <MetaRow label="Solution" value={project.meta.solution} />
        <div className="rt-home-case-studies-line rt-line-color"></div>
      </div>
      <div className="rt-home-service-box-button">
        <a
          data-wf--rt-button--variant="base"
          data-w-id="67565007-139a-31de-ca74-436e46a24075"
          href={`/project/${project.slug}`}
          className="rt-button-main-wrap rt-radius-large rt-overflow-hidden w-inline-block"
        >
          <div className="rt-button-text">See how we deliver results</div>
          <div className="rt-button-circle"></div>
        </a>
      </div>
    </div>
  );

  const imageContent = (
    <a href={`/project/${project.slug}`} className="rt-home-case-studies-images w-inline-block">
      <div className="rt-content-grid-box rt-desktop-full-width rt-image-v12">
        <div className="rt-while-scrolling-effect">
          <div data-w-id={project.imgTriggerId} className="w-layout-hflex rt-image-animation-trigger rt-desktop-full-width rt-overflow-hidden">
            <div data-w-id={project.imgParallaxId} className="w-layout-vflex rt-parallax-animation">
              <div style={animBgStyle} className="rt-animation-color-bg"></div>
              <div style={{ backgroundImage: `url('${project.image}')` }} className="rt-cover-image rt-parallax rt-image-v12"></div>
            </div>
          </div>
        </div>
      </div>
    </a>
  );

  return (
    <div className="rt-main-portfolio-one-block-one">
      <div className="rt-home-project-block rt-overflow-hidden">
        <div className={project.blockClass}>
          <div className="w-layout-blockcontainer rt-container-large w-container">
            <div className="w-dyn-list">
              <div role="list" className="w-dyn-items">
                <div role="listitem" className="w-dyn-item">
                  <div {...(project.wrapperNum ? { wrapper: project.wrapperNum } : {})} className="rt-home-project-wrapper">
                    {project.textFirst ? (
                      <>{textContent}{imageContent}</>
                    ) : (
                      <>{imageContent}{textContent}</>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PortfolioOne: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section data-w-id="dd0be99f-f714-0ebd-b447-6244ec2729d3" className="rt-portfolio-one">
        <div className="w-layout-blockcontainer rt-container-large w-container">
          <div className="w-layout-hflex rt-portfolio-one-wrapper">
            <div className="w-layout-hflex rt-portfolio-one-header">
              <div className="rt-portfolio-one-header-main">
                <div className="rt-overflow-hidden">
                  <div data-w-id="841507dd-37ef-5a33-8677-44fa1e2720d3" className="rt-big-text-v2">Selected</div>
                </div>
                <div className="rt-overflow-hidden">
                  <div data-w-id="68f9b9c9-0355-df83-d2d8-494129fa8cd3" className="rt-big-text-v2">work</div>
                </div>
              </div>
              <div className="rt-portoflio-main-work">
                <div className="rt-overflow-hidden">
                  <div data-w-id="82e4ff17-94ef-38a2-97dd-9582c61cfa62" className="rt-sub-text rt-text-color-slate-gray">upto</div>
                </div>
                <div className="rt-overflow-hidden">
                  <div data-w-id="360f74d4-322f-0866-5b74-64cd0ced2bd8" className="rt-text-style-h3 rt-text-color-slate-gray">2026</div>
                </div>
              </div>
            </div>
            <div className="rt-portfolio-one-paragraph">
              <div className="rt-overflow-hidden rt-gap-medium">
                <div sub-heading="1" data-w-id="4269dcf5-e0fe-140f-287c-1f6483761489" className="w-layout-hflex rt-short-header-main">
                  <div className="w-layout-vflex rt-short-header-plus rt-radius-large">
                    <div className="rt-minus"></div>
                    <div className="rt-minus rt-plus"></div>
                  </div>
                  <div className="rt-sub-text">Our projects and works</div>
                </div>
              </div>
              <p data-w-id="14087469-dd54-3148-7ea0-b5e02485124f">
                We deliver innovative, results-driven projects across digital, branding, and marketing. Our work blends creativity, strategy, and technology to help brands grow.{' '}
                <span className="rt-text-color-black">Explore client success stories that demonstrate measurable impact, thoughtful design, and seamless execution across every platform.</span>
              </p>
            </div>
          </div>
        </div>
        <div className="rt-line-wrap rt-tab-display-none">
          <div className="w-layout-blockcontainer rt-line-main-wrap w-container">
            <div style={{ height: "0%" }} className="w-layout-hflex rt-line-inner-wrapper">
              <div className="rt-line"></div>
              <div className="rt-line"></div>
              <div className="rt-line"></div>
              <div className="rt-line"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <div data-w-id="c0de5225-c19d-d0a0-d666-eefaa771328b" className="rt-main-portfolio-one">
        {projects.map((project) => (
          <ProjectBlock key={project.slug} project={project} />
        ))}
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
      </div>
    </>
  );
};
