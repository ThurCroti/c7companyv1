import { useEffect, useRef } from 'react';

const Process = () => {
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

    const steps = [
        {
            number: "01",
            title: "Diagnóstico Estratégico",
            description: "Análise profunda do seu negócio e identificação dos gargalos de crescimento."
        },
        {
            number: "02",
            title: "Estrutura Digital",
            description: "Planejamento e construção do ecossistema necessário (LPs, automações, criativos)."
        },
        {
            number: "03",
            title: "Implementação",
            description: "Execução das campanhas de tráfego e ativação dos funis de vendas."
        },
        {
            number: "04",
            title: "Otimização Contínua",
            description: "Análise de dados e ajustes constantes para maximizar o ROI e escalar."
        }
    ];

    return (
        <section ref={sectionRef} className="section-process fade-in" style={{ padding: '8rem 0', background: '#0a0a0a' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                    <h2 style={{ fontSize: '2.5rem' }}>Como Funciona</h2>
                </div>

                <div className="process-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem',
                    position: 'relative'
                }}>
                    {/* Connecting line (desktop only, implementation challenging with responsive grid, skipping for visual cleanliness) */}

                    {steps.map((step, index) => (
                        <div key={index} className="process-step" style={{ position: 'relative', padding: '1rem' }}>
                            <div style={{
                                fontSize: '4rem',
                                fontWeight: '700',
                                color: 'rgba(255,255,255,0.05)',
                                position: 'absolute',
                                top: '-30px',
                                left: '0',
                                zIndex: 0
                            }}>
                                {step.number}
                            </div>
                            <div style={{ position: 'relative', zIndex: 1 }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-lime)' }}>
                                    {step.title}
                                </h3>
                                <p style={{ color: '#888', lineHeight: '1.6' }}>
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
