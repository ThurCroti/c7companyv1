import { useRef } from 'react';

const VideoCarousel = () => {
    const scrollContainerRef = useRef(null);

    const scroll = (direction) => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const scrollAmount = container.clientWidth * 0.8; // Scroll 80% of width
            container.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const videos = [1, 2, 3, 4, 5, 6, 7, 8];

    return (
        <section className="section-video" style={{ padding: '8rem 0', background: '#050505' }}>
            <div className="container">
                <h2 style={{ marginBottom: '3rem' }}>Edição e Conteúdo em Vídeo</h2>

                <div style={{ position: 'relative' }}>
                    {/* Navigation Buttons */}
                    <button
                        onClick={() => scroll('left')}
                        style={{
                            ...navButtonStyle,
                            left: '-20px'
                        }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                    </button>

                    <button
                        onClick={() => scroll('right')}
                        style={{
                            ...navButtonStyle,
                            right: '-20px'
                        }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                    </button>

                    {/* Carousel Container */}
                    <div
                        ref={scrollContainerRef}
                        className="video-carousel"
                        style={{
                            display: 'flex',
                            gap: '1.5rem',
                            overflowX: 'auto',
                            scrollSnapType: 'x mandatory',
                            paddingBottom: '2rem',
                            scrollbarWidth: 'none', // Firefox
                            msOverflowStyle: 'none' // IE/Edge
                        }}
                    >
                        {videos.map((_, i) => (
                            <div key={i} className="video-card" style={videoCardStyle}>
                                <div className="thumbnail" style={{
                                    width: '100%',
                                    height: '100%',
                                    background: `linear-gradient(to bottom, #222, #111)`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    position: 'relative'
                                }}>
                                    <span style={{ fontSize: '3rem', opacity: 0.1, fontWeight: 'bold' }}>{i + 1}</span>
                                    <div className="play-button" style={playButtonStyle}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <style>{`
                .video-carousel::-webkit-scrollbar {
                    display: none;
                }
                .video-card:hover {
                    transform: scale(1.05);
                    z-index: 2;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                }
            `}</style>
        </section>
    );
};

const navButtonStyle = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 10,
    background: 'rgba(0,0,0,0.7)',
    border: '1px solid #333',
    color: '#fff',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'background 0.3s'
};

const videoCardStyle = {
    flex: '0 0 300px', // Fixed width for cards
    height: '500px', // Portrait video style (9:16) often used in social
    borderRadius: '8px',
    overflow: 'hidden',
    scrollSnapAlign: 'start',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
    position: 'relative',
    background: '#1a1a1a'
};

const playButtonStyle = {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(5px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(255,255,255,0.2)',
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
};

export default VideoCarousel;
