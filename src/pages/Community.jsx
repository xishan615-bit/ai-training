import React from 'react';
import { Link } from 'react-router-dom';

export function Community() {
    return (
        <div className="community page" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="card" style={{ textAlign: 'center', padding: '60px 40px', maxWidth: '400px' }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>💬</div>
                <h1 style={{ fontSize: '24px', marginBottom: '10px' }}>加入学习社群</h1>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '30px' }}>
                    扫描下方二维码，加入飞书群组。<br />与 5000+ 同学一起交流 AI 学习心得。
                </p>

                {/* Mock QR Code */}
                <div style={{
                    width: '200px',
                    height: '200px',
                    background: 'white',
                    margin: '0 auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '12px'
                }}>
                    <span style={{ color: 'black', fontWeight: bold }}>[飞书二维码位]</span>
                </div>

                <Link to="/dashboard" style={{ display: 'block', marginTop: '40px', color: 'var(--color-text-secondary)', fontSize: '14px' }}>
                    ← 稍后再加，返回首页
                </Link>
            </div>
        </div>
    );
}
