import React from 'react';
import { Link } from 'react-router-dom';
import { GrowthMap } from '../components/GrowthMap';

export function Home() {
    return (
        <div className="home">
            {/* Navigation */}
            <nav className="nav container">
                <div className="nav-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '44px', padding: '10px 0' }}>
                    <div className="logo" style={{ fontWeight: 600, fontSize: '18px' }}>AI Learn</div>
                    <div className="links">
                        <Link to="/" style={{ marginLeft: '20px', fontSize: '12px', color: 'var(--color-text-primary)' }}>Overview</Link>
                        <Link to="/curriculum" style={{ marginLeft: '20px', fontSize: '12px', color: 'var(--color-text-primary)' }}>Curriculum</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero section text-center">
                <div className="container">
                    <h1 className="hero-title" style={{ maxWidth: '600px', margin: '0 auto 16px' }}>
                        Master AI.<br />
                        <span style={{ color: 'var(--color-text-secondary)' }}>Future-proof your career.</span>
                    </h1>
                    <p className="hero-subtitle" style={{ fontSize: '21px', lineHeight: '1.38105', fontWeight: 400, color: 'var(--color-text-primary)', maxWidth: '600px', margin: '0 auto 32px' }}>
                        The foolproof guide specifically designed for professionals to understand, use, and deploy AI tools. No coding required.
                    </p>
                    <div className="cta-group">
                        <Link to="/lesson/1" style={{
                            backgroundColor: 'var(--color-accent)',
                            color: 'white',
                            padding: '12px 24px',
                            borderRadius: '980px',
                            fontSize: '17px',
                            fontWeight: 400,
                            display: 'inline-block',
                            textDecoration: 'none'
                        }}>
                            Start Learning Free
                        </Link>
                        <Link to="/about" style={{ marginLeft: '20px', fontSize: '17px', color: 'var(--color-text-link)' }}>Learn more &gt;</Link>
                    </div>
                </div>
            </section>

            {/* Value Props / Grid */}
            <section className="values section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
                <div className="container">
                    <h2 className="text-center" style={{ marginBottom: '60px' }}>Why this course?</h2>
                    <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                        <div className="card" style={{ background: 'white', padding: '40px', borderRadius: '18px', boxShadow: 'var(--shadow-sm)' }}>
                            <h3 style={{ fontSize: '24px' }}>Zero Jargon</h3>
                            <p style={{ marginTop: '12px', color: 'var(--color-text-secondary)' }}>We speak human, not tech. Every concept is explained with real-world office analogies.</p>
                        </div>
                        <div className="card" style={{ background: 'white', padding: '40px', borderRadius: '18px', boxShadow: 'var(--shadow-sm)' }}>
                            <h3 style={{ fontSize: '24px' }}>Instant Practice</h3>
                            <p style={{ marginTop: '12px', color: 'var(--color-text-secondary)' }}>Don't just watch. Do. Type prompts and see results immediately in our safe playground.</p>
                        </div>
                        <div className="card" style={{ background: 'white', padding: '40px', borderRadius: '18px', boxShadow: 'var(--shadow-sm)' }}>
                            <h3 style={{ fontSize: '24px' }}>Career Focused</h3>
                            <p style={{ marginTop: '12px', color: 'var(--color-text-secondary)' }}>Learn workflows that save time: automated emails, report summaries, and data analysis.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Growth Map Section */}
            <GrowthMap />
        </div>
    );
}
