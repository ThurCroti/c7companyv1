import { useRef } from 'react';

const Portfolio = () => {
    return (
        <section className="section-portfolio" style={{ backgroundColor: '#0a0a0a', overflow: 'hidden' }}>
            <div className="container" style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>
                    Criativos e Estruturas que <span className="text-lime">Geram Resultado</span>
                </h2>
                <p style={{ maxWidth: '600px', margin: '0 auto', color: '#888' }}>
                    Não criamos apenas estética. Criamos peças pensadas para posicionar, engajar e converter.
                </p>
            </div>

            {/* First Strip - Creatives - Scroll Left */}
            <div className="marquee-wrapper" style={{ marginBottom: '2rem' }}>
                <Marquee direction="left" speed="30s">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="portfolio-item creative" style={itemStyle}>
                            <div style={{ ...placeholderContent, background: `linear-gradient(45deg, #222, #333)` }}>
                                Creative {i + 1}
                            </div>
                        </div>
                    ))}
                </Marquee>
            </div>

            {/* Second Strip - Landing Pages - Scroll Right */}
            <div className="marquee-wrapper">
                <Marquee direction="right" speed="40s">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="portfolio-item lp" style={{ ...itemStyle, width: '400px' }}>
                            <div style={{ ...placeholderContent, background: `linear-gradient(to bottom, #1a1a1a, #000)` }}>
                                Landing Page {i + 1}
                            </div>
                        </div>
                    ))}
                </Marquee>
            </div>
        </section>
    );
};

const Marquee = ({ children, direction = 'left', speed = '20s' }) => {
    const animationName = direction === 'left' ? 'scroll-left' : 'scroll-right';

    return (
        <div className="scroll-loop-container" style={{ display: 'flex', overflow: 'hidden', userSelect: 'none' }}>
            <div
                className="scroll-loop-inner"
                style={{
                    display: 'flex',
                    gap: '2rem',
                    animation: `${animationName} ${speed} linear infinite`,
                    paddingLeft: '2rem'
                }}
                onMouseEnter={(e) => e.currentTarget.style.animationPlayState = 'paused'}
                onMouseLeave={(e) => e.currentTarget.style.animationPlayState = 'running'}
            >
                {children}
                {children}
                {children}
            </div>
        </div>
    );
};

const itemStyle = {
    flexShrink: 0,
    width: '300px',
    height: '400px', // Creative height
    borderRadius: '12px',
    overflow: 'hidden',
    position: 'relative',
    border: '1px solid #333',
    transition: 'transform 0.3s ease'
};

const placeholderContent = {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#555',
    fontWeight: 'bold',
    fontSize: '1.5rem'
};

export default Portfolio;
