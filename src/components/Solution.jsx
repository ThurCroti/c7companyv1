import { useEffect, useRef } from 'react';

const Solution = () => {
    const sectionRef = useRef(null);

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

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    return (
        <section ref={sectionRef} className="section-solution fade-in" style={{ padding: '8rem 0', background: 'transprent' }}>
            <div className="container">
                <div style={{
                    borderLeft: '4px solid var(--color-lime)',
                    paddingLeft: '2rem',
                    marginBottom: '4rem'
                }}>
                    <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: '1.1', marginBottom: '1.5rem' }}>
                        Estratégia. Estrutura.<br />
                        <span className="text-lime">Crescimento.</span>
                    </h2>
                    <p style={{ fontSize: '1.25rem', maxWidth: '600px', color: '#ccc' }}>
                        Na LID AI Growth, unimos branding, tráfego e automação para construir um ecossistema digital preparado para escalar.
                    </p>
                </div>

                <div
                    className="grid-services"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '2rem',
                        marginTop: '4rem'
                    }}
                >
                    <div className="service-card" style={cardStyle}>
                        <h3 className="text-lime">01. Branding</h3>
                        <p>Posicionamento estratégico para criar autoridade imediata.</p>
                    </div>
                    <div className="service-card" style={cardStyle}>
                        <h3 className="text-lime">02. Tráfego</h3>
                        <p>Aquisição de clientes qualificados com previsibilidade.</p>
                    </div>
                    <div className="service-card" style={cardStyle}>
                        <h3 className="text-lime">03. Automação</h3>
                        <p>Sistemas que vendem e atendem 24/7 sem falhas humanas.</p>
                    </div>
                </div>

                <div style={{ marginTop: '4rem', textAlign: 'center', opacity: 0.7 }}>
                    <p>Cada serviço pode atuar de forma independente. Mas quando trabalham juntos, o crescimento se torna previsível.</p>
                </div>
            </div>
        </section>
    );
};

const cardStyle = {
    background: 'linear-gradient(145deg, #1a1a1a, #111)',
    padding: '2.5rem',
    borderRadius: '12px',
    border: '1px solid rgba(255,255,255,0.05)',
    transition: 'all 0.3s ease'
};

export default Solution;
