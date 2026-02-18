import { useRef } from 'react';

const FinalCTA = () => {
    return (
        <section className="section-cta" style={{
            padding: '10rem 0',
            background: 'radial-gradient(circle at 50% 50%, #1a1a1a 0%, #050505 100%)',
            position: 'relative',
            overflow: 'hidden',
            textAlign: 'center'
        }}>
            {/* Glow Effect */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(204, 255, 0, 0.05) 0%, transparent 70%)',
                pointerEvents: 'none'
            }}></div>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '1.5rem' }}>
                    Seu negócio precisa de <br className="mobile-break" />
                    mais esforço ou de <span className="text-lime">mais estrutura?</span>
                </h2>

                <p style={{ fontSize: '1.25rem', color: '#ccc', marginBottom: '3rem', maxWidth: '700px', margin: '0 auto 3rem' }}>
                    Agende uma reunião estratégica e descubra o que está travando o crescimento da sua empresa.
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button
                        className="btn btn-primary"
                        style={{ fontSize: '1.1rem', padding: '1.2rem 2.5rem' }}
                        onClick={() => window.fbq && window.fbq('track', 'Lead')}
                    >
                        Agendar Reunião
                    </button>

                    <button
                        className="btn btn-secondary"
                        style={{ fontSize: '1.1rem', padding: '1.2rem 2.5rem' }}
                        onClick={() => window.fbq && window.fbq('track', 'Lead')}
                    >
                        Falar no WhatsApp
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
