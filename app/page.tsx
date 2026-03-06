'use client';

import CoffeeCanvas from '../components/CoffeeCanvas';

export default function Home() {
    return (
        <main style={{ background: '#000', color: '#fff', minHeight: '100vh', fontFamily: 'sans-serif', margin: 0, padding: 0 }}>
            {/* Navigation */}
            <nav style={{ position: 'fixed', top: 0, width: '100%', padding: '2rem 3rem', display: 'flex', justifyContent: 'space-between', zIndex: 100, mixBlendMode: 'difference', boxSizing: 'border-box' }}>
                <div style={{ fontWeight: 'bold', letterSpacing: '4px', fontSize: '0.9rem' }}>MATCHA KINETIC</div>
                <div style={{ display: 'flex', gap: '3rem', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '2px' }}>
                    <a href="#story" style={{ color: 'white', textDecoration: 'none', transition: 'opacity 0.3s' }}>Story</a>
                    <a href="#menu" style={{ color: 'white', textDecoration: 'none', transition: 'opacity 0.3s' }}>Menu</a>
                    <a href="#order" style={{ color: 'white', textDecoration: 'none', transition: 'opacity 0.3s' }}>Order</a>
                </div>
            </nav>

            {/* Hero Scrollytelling Section */}
            <section style={{ position: 'relative' }}>
                <CoffeeCanvas />

                {/* Scroll storytelling text overlays */}
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '400vh', pointerEvents: 'none', boxSizing: 'border-box' }}>

                    <div style={{ position: 'absolute', top: '50vh', width: '100%', display: 'flex', justifyContent: 'center' }}>
                        <h1 style={{ fontSize: '7vw', fontWeight: 300, textAlign: 'center', margin: 0, textShadow: '0 4px 40px rgba(0,0,0,0.9)', letterSpacing: '-2px' }}>
                            Pure Energy.
                        </h1>
                    </div>

                    <div style={{ position: 'absolute', top: '150vh', width: '100%', display: 'flex', justifyContent: 'center' }}>
                        <h2 className="premium-text" style={{ fontSize: '6vw', fontWeight: 300, textAlign: 'center', margin: 0, textShadow: '0 4px 40px rgba(0,0,0,0.9)', letterSpacing: '-2px' }}>
                            Finely Milled.
                        </h2>
                    </div>

                    <div style={{ position: 'absolute', top: '250vh', width: '100%', display: 'flex', justifyContent: 'center' }}>
                        <p style={{ fontSize: '2vw', maxWidth: '800px', textAlign: 'center', lineHeight: '1.6', color: '#eaeaea', textShadow: '0 4px 30px rgba(0,0,0,0.9)', padding: '0 2rem', fontWeight: 300 }}>
                            Experience the perfect orbit of flavor and motion.<br />Hand-whisked to geometric perfection.
                        </p>
                    </div>

                    <div style={{ position: 'absolute', top: '380vh', width: '100%', display: 'flex', justifyContent: 'center' }}>
                        <p style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '4px', color: '#888', paddingBottom: '2rem' }}>
                            Scroll to discover
                        </p>
                    </div>
                </div>
            </section>

            {/* The Story */}
            <section id="story" style={{ padding: '16rem 2rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                <h3 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '4px', color: '#666', marginBottom: '3rem' }}>The Story</h3>
                <p style={{ fontSize: '2.2vw', lineHeight: '1.8', color: '#ddd', fontWeight: 300, fontFamily: 'serif', fontStyle: 'italic' }}>
                    "Our matcha is sourced from the shaded hills of Uji, Japan. We approach preparation
                    not just as a traditional ceremony, but as a kinetic art form. Every cup is a dynamic
                    expression of temperature, motion, and botanical purity."
                </p>
            </section>

            {/* The Menu */}
            <section id="menu" style={{ padding: '12rem 2rem', background: '#0a0a0a', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h3 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '4px', color: '#666', marginBottom: '5rem', textAlign: 'center' }}>Curated Selections</h3>

                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #222', paddingBottom: '2rem', marginBottom: '3rem', alignItems: 'flex-start' }}>
                        <div>
                            <div style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 300, letterSpacing: '1px' }}>Kinetic Splash</div>
                            <div style={{ color: '#888', fontSize: '1rem', fontWeight: 300 }}>Vibrant, energetic, high-velocity whisking.</div>
                        </div>
                        <span style={{ color: '#aaa', fontSize: '1.5rem', fontWeight: 300 }}>$8</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #222', paddingBottom: '2rem', marginBottom: '3rem', alignItems: 'flex-start' }}>
                        <div>
                            <div style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 300, letterSpacing: '1px' }}>Orbiting Ice Matcha</div>
                            <div style={{ color: '#888', fontSize: '1rem', fontWeight: 300 }}>Suspended animation. Crystalline clarity.</div>
                        </div>
                        <span style={{ color: '#aaa', fontSize: '1.5rem', fontWeight: 300 }}>$9</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '2rem', marginBottom: '2rem', alignItems: 'flex-start' }}>
                        <div>
                            <div className="premium-text" style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 300, letterSpacing: '1px' }}>Ceremonial Reserve</div>
                            <div style={{ color: '#888', fontSize: '1rem', fontWeight: 300 }}>First harvest purity. Time stands still.</div>
                        </div>
                        <span style={{ color: '#aaa', fontSize: '1.5rem', fontWeight: 300 }}>$12</span>
                    </div>
                </div>
            </section>

            {/* Order */}
            <section id="order" style={{ padding: '16rem 2rem', textAlign: 'center', background: '#000' }}>
                <h2 style={{ fontSize: '4.5vw', fontWeight: 300, marginBottom: '4rem', letterSpacing: '-1px' }}>Ready to Experience?</h2>
                <button style={{
                    background: 'white',
                    color: 'black',
                    padding: '1.5rem 5rem',
                    fontSize: '1rem',
                    textTransform: 'uppercase',
                    letterSpacing: '3px',
                    border: 'none',
                    cursor: 'pointer',
                    borderRadius: '2px',
                    transition: 'background 0.3s ease, transform 0.3s ease',
                }}
                    onMouseOver={(e) => { e.currentTarget.style.background = '#e0e0e0'; e.currentTarget.style.transform = 'scale(1.02)'; }}
                    onMouseOut={(e) => { e.currentTarget.style.background = 'white'; e.currentTarget.style.transform = 'scale(1)'; }}
                >
                    Order Now
                </button>
            </section>

            {/* Footer */}
            <footer style={{ padding: '4rem 2rem', textAlign: 'center', borderTop: '1px solid #111', color: '#444', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
                &copy; 2026 MATCHA KINETIC EXPERIENCE. ALL RIGHTS RESERVED.
            </footer>
        </main>
    );
}
