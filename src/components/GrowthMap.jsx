import React from 'react';

const steps = [
    { id: 1, title: 'Awakening', description: 'Understand what AI actually is beyond the hype.', status: 'current' },
    { id: 2, title: 'First Contact', description: 'Your first hands-on experience with a prompt.', status: 'pending' },
    { id: 3, title: 'The Assistant', description: 'Using AI to summarize emails and write drafts.', status: 'locked' },
    { id: 4, title: 'The Strategist', description: 'Planning projects and analyzing data.', status: 'locked' },
];

export function GrowthMap() {
    return (
        <section className="section" style={{ backgroundColor: 'var(--color-bg-tertiary)' }}>
            <div className="container">
                <h2 className="text-center" style={{ marginBottom: '40px' }}>Your Growth Path</h2>
                <div className="timeline" style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
                    {/* Vertical Line */}
                    <div style={{
                        position: 'absolute',
                        left: '24px',
                        top: '0',
                        bottom: '0',
                        width: '2px',
                        backgroundColor: '#e5e5e5',
                        zIndex: 0
                    }}></div>

                    {steps.map((step, index) => (
                        <div key={step.id} className="step" style={{
                            display: 'flex',
                            marginBottom: '40px',
                            position: 'relative',
                            opacity: step.status === 'locked' ? 0.5 : 1
                        }}>
                            {/* Node Circle */}
                            <div style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '50%',
                                backgroundColor: step.status === 'current' ? 'var(--color-accent)' : 'white',
                                border: step.status === 'current' ? 'none' : '2px solid #e5e5e5',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: step.status === 'current' ? 'white' : 'var(--color-text-secondary)',
                                fontWeight: 600,
                                zIndex: 1,
                                marginRight: '24px',
                                flexShrink: 0,
                                transition: 'all 0.3s ease'
                            }}>
                                {step.id}
                            </div>

                            {/* Content */}
                            <div style={{ paddingTop: '10px' }}>
                                <h3 style={{ fontSize: '20px', marginBottom: '4px' }}>{step.title}</h3>
                                <p style={{ color: 'var(--color-text-secondary)', fontSize: '16px' }}>{step.description}</p>
                                {step.status === 'current' && (
                                    <button style={{
                                        marginTop: '12px',
                                        color: 'var(--color-accent)',
                                        fontWeight: 500,
                                        display: 'flex',
                                        alignItems: 'center'
                                    }}>
                                        Continue Learning →
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
