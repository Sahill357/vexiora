import React, { useEffect, useRef } from 'react';

export const Counter: React.FC<{ hideBottomLine?: boolean }> = ({ hideBottomLine = false }) => {
  const containerRef = useRef<HTMLElement>(null);
  
  // Refs for numbers
  const num1Ref = useRef<HTMLDivElement>(null);
  const num2Ref = useRef<HTMLDivElement>(null);
  const num3Ref = useRef<HTMLDivElement>(null);
  const num4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    let ctx: any;
    let timer: number;
    
    const initAnimation = () => {
      const gsap = (window as any).gsap;
      if (!gsap || !(window as any).ScrollTrigger) {
        timer = window.setTimeout(initAnimation, 50);
        return;
      }
      
      ctx = gsap.context(() => {
      // Fade in columns
      gsap.fromTo('.rt-counter-col-1',
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          stagger: 0.1, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%'
          }
        }
      );

      // Animate numbers
      const targets = [
        { ref: num1Ref, val: 1 },
        { ref: num2Ref, val: 5 },
        { ref: num3Ref, val: 9 },
        { ref: num4Ref, val: 99 }
      ];

      targets.forEach((target: any, index: number) => {
        if (!target.ref.current) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target.val,
          duration: 1.5,
          delay: index * 0.1,
          ease: 'power3.out',
          onUpdate: () => {
            if (target.ref.current) {
              target.ref.current.innerText = Math.floor(obj.val).toString();
            }
          },
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%'
          }
        });
      });
    }, containerRef);
    };
    
    initAnimation();

    return () => {
      window.clearTimeout(timer);
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <>
        <section ref={containerRef} className="rt-counter rt-counter-2">
            <div className="w-layout-blockcontainer rt-container w-container">
                <div className="rt-line-v2"></div>
                <div className="w-layout-grid rt-counter-grid-wrapper rt-desktop-text-center">
                    <div className="w-layout-vflex rt-counter-col-1">
                        <div className="w-layout-hflex rt-counter-box-v1 rt-overflow-hidden">
                            <div className="w-layout-vflex rt-counter-train-wrap">
                                <div className="rt-text-style-h3 rt-text-color-white" ref={num1Ref}>0</div>
                            </div>
                            <div className="rt-text-style-h3 rt-text-color-white">k</div>
                            <div className="rt-text-style-h3 rt-text-color-white rt-h3-margin-top">+</div>
                        </div>
                        <div className="rt-text-color-white">Successful projects completed</div>
                    </div>
                    <div className="w-layout-vflex rt-counter-col-1">
                        <div className="w-layout-hflex rt-counter-box-v1 rt-overflow-hidden">
                            <div className="w-layout-vflex rt-counter-train-wrap">
                                <div className="rt-text-style-h3 rt-text-color-white" ref={num2Ref}>0</div>
                            </div>
                            <div className="rt-text-style-h3 rt-text-color-white rt-h3-margin-top">+</div>
                        </div>
                        <div className="rt-text-color-white">Years of experience in creative industry</div>
                    </div>
                    <div className="w-layout-vflex rt-counter-col-1">
                        <div className="w-layout-hflex rt-counter-box-v1 rt-overflow-hidden">
                            <div className="w-layout-vflex rt-counter-train-wrap">
                                <div className="rt-text-style-h3 rt-text-color-white" ref={num3Ref}>0</div>
                            </div>
                            <div className="rt-text-style-h3 rt-text-color-white">k</div>
                            <div className="rt-text-style-h3 rt-text-color-white rt-h3-margin-top">+</div>
                        </div>
                        <div className="rt-text-color-white">In client revenue growth</div>
                    </div>
                    <div className="w-layout-vflex rt-counter-col-1">
                        <div className="w-layout-hflex rt-counter-box-v1 rt-overflow-hidden">
                            <div className="w-layout-vflex rt-counter-train-wrap">
                                <div className="rt-text-style-h3 rt-text-color-white" ref={num4Ref}>0</div>
                            </div>
                            <div className="rt-text-style-h3 rt-text-color-white rt-h3-margin-top">%</div>
                        </div>
                        <div className="rt-text-color-white">Customer satisfaction rate</div>
                    </div>
                </div>
            </div>
            <div className="rt-line-wrap rt-tab-display-none">
                <div className="w-layout-blockcontainer rt-line-main-wrap w-container">
                    <div style={{ height: "0%" }} className="w-layout-hflex rt-line-inner-wrapper rt-border-color">
                        <div className="rt-line rt-border-color"></div>
                        <div className="rt-line rt-border-color"></div>
                        <div className="rt-line rt-border-color"></div>
                        <div className="rt-line rt-border-color"></div>
                    </div>
                </div>
            </div>
            {!hideBottomLine && (
                <div className="w-layout-blockcontainer rt-container w-container">
                    <div className="rt-gradiant-overlay-v2"></div>
                </div>
            )}
        </section>
    </>
  );
};
