import React from 'react';

export const BackToTop: React.FC = () => {
  return (
    <>
    <div className="rt-back-to-top-button rt-tab-display-none">
        <a href="#navbar" className="rt-sticky-circle w-inline-block">
            <div className="w-layout-hflex rt-button-arrow-wrap"><img loading="lazy" src="/site-assets/6992c083633d63099355c743_Button%20Arrow.svg" alt="Arrow
" /></div>
            <div className="rt-outline-circle-block">
                <div id="w-node-_56a1e8c9-16f0-b0d7-f4a4-b99755e76aa0-55e76a9b" className="w-layout-hflex rt-outer-clip rt-top">
                    <div className="rt-outline-circle"></div>
                </div>
                <div id="w-node-_56a1e8c9-16f0-b0d7-f4a4-b99755e76aa2-55e76a9b" className="w-layout-hflex rt-outer-clip rt-bottom">
                    <div className="rt-outline-circle"></div>
                </div>
            </div>
        </a>
    </div>
    </>
  );
};
