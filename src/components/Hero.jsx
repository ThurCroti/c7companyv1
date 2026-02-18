import { useEffect, useRef } from 'react';
/* import { ArrowRight, MessageCircle } from 'lucide-react'; */
/* Since lucide-react might not be installed yet, I'll use SVG or text for now, or just assume it will be there. 
   Actually, the user will install it later. I will add the imports but comment them out or use fallback if missing? 
   No, React will crash if import is missing. 
   I will use standard SVGs for icons to avoid dependency issues until user installs packages. 
*/

const Hero = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (heroRef.current) {
            observer.observe(heroRef.current);
        }

        return () => {
            if (heroRef.current) observer.unobserve(heroRef.current);
        };
    }, []);

    return (
        <section
            ref={heroRef}
            className="hero fade-in"
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                background: 'radial-gradient(circle at 50% 50%, #1a1a1a 0%, #0a0a0a 100%)',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Background Geometric Elements */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
                backgroundSize: '50px 50px',
                opacity: 0.2,
                pointerEvents: 'none'
            }}></div>

            <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
                <div style={{
                    display: 'inline-block',
                    padding: '0.5rem 1rem',
                    borderRadius: '50px',
                    background: 'rgba(204, 255, 0, 0.1)',
                    color: 'var(--color-lime)',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    marginBottom: '1.5rem',
                    border: '1px solid rgba(204, 255, 0, 0.2)'
                }}>
                    LID AI GROWTH
                </div>

                <h1 style={{ marginBottom: '1.5rem' }}>
                    Construímos marcas estruturadas para <span className="text-lime">crescer no digital</span>.
                </h1>

                <p style={{ fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto 2.5rem', color: '#a1a1a1' }}>
                    Branding, performance e sistemas inteligentes trabalhando juntos para transformar sua presença digital em aquisição real de clientes.
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button className="btn btn-primary" onClick={() => window.fbq && window.fbq('track', 'Lead')}>
                        Agendar Reunião
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '0.5rem' }}>
                            <path d="M5 12h14"></path>
                            <path d="m12 5 7 7-7 7"></path>
                        </svg>
                    </button>

                    <button className="btn btn-secondary" onClick={() => window.fbq && window.fbq('track', 'Lead')}>
                        Falar no WhatsApp
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '0.5rem' }}>
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
