import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Mock login logic
        if (username.trim()) {
            localStorage.setItem('user', JSON.stringify({ name: username }));
            navigate('/dashboard');
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--color-bg-primary)'
        }}>
            <div className="card" style={{ width: '400px', padding: '40px', boxShadow: 'var(--shadow-lg)' }}>
                <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <div style={{
                        width: '48px',
                        height: '48px',
                        background: 'var(--color-accent)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 16px'
                    }}>
                        <span style={{ color: 'white', fontWeight: 'bold', fontSize: '20px' }}>AI</span>
                    </div>
                    <h1 style={{ fontSize: '24px', marginBottom: '8px' }}>欢迎回来</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>登录以保存您的学习进度</p>
                </div>

                <form onSubmit={handleLogin}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>用户名</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="请输入您的名字"
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '8px',
                                border: '1px solid var(--color-bg-tertiary)',
                                background: 'var(--color-bg-tertiary)',
                                color: 'white',
                                outline: 'none'
                            }}
                        />
                    </div>
                    <button type="submit" style={{
                        width: '100%',
                        padding: '14px',
                        background: 'var(--color-accent)',
                        color: 'white',
                        borderRadius: '8px',
                        fontWeight: 600,
                        marginTop: '10px',
                        cursor: 'pointer'
                    }}>
                        进入学习空间
                    </button>
                </form>

                <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                    提示：这是一个演示版本，输入任意用户名即可登录。
                </p>
            </div>
        </div>
    );
}
