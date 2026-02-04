import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';

export function Projects() {
    const [completedProjects] = useState(() => {
        const completed = localStorage.getItem('completedProjects');
        return completed ? JSON.parse(completed) : [];
    });

    return (
        <div className="projects page" style={{ minHeight: '100vh', paddingBottom: '60px' }}>
            {/* Header */}
            <header className="container" style={{ padding: '20px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Link to="/dashboard" style={{ color: 'var(--color-text-secondary)', fontSize: '14px' }}>← 返回首页</Link>
                <h1 style={{ fontSize: '18px', fontWeight: 600 }}>实战项目训练</h1>
                <div style={{ width: '60px' }}></div>
            </header>

            <main className="container" style={{ marginTop: '40px' }}>
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '28px', marginBottom: '12px' }}>🚀 职场AI应用实战</h2>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '16px' }}>
                        {projectsData.length}个真实场景，系统化学习AI引导词设计
                    </p>
                    <p style={{ color: 'var(--color-accent)', fontSize: '14px', marginTop: '8px' }}>
                        已完成 {completedProjects.length}/{projectsData.length} 个项目
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                    {projectsData.map(project => {
                        const isCompleted = completedProjects.includes(project.id);
                        return (
                            <Link
                                key={project.id}
                                to={`/projects/${project.id}`}
                                className="card"
                                style={{
                                    cursor: 'pointer',
                                    transition: 'all 0.3s',
                                    borderTop: `4px solid ${project.color}`,
                                    display: 'block',
                                    textDecoration: 'none',
                                    color: 'inherit',
                                    position: 'relative',
                                    opacity: isCompleted ? 0.85 : 1
                                }}
                            >
                                {isCompleted && (
                                    <div style={{
                                        position: 'absolute',
                                        top: '16px',
                                        right: '16px',
                                        background: '#10b981',
                                        color: 'white',
                                        padding: '4px 12px',
                                        borderRadius: '12px',
                                        fontSize: '12px',
                                        fontWeight: 600
                                    }}>
                                        ✓ 已完成
                                    </div>
                                )}

                                <div style={{ fontSize: '40px', marginBottom: '16px' }}>{project.icon}</div>
                                <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: 600 }}>{project.title}</h3>
                                <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>
                                    {project.subtitle}
                                </p>
                                <p style={{ color: 'var(--color-text-secondary)', fontSize: '13px', lineHeight: '1.5', marginBottom: '16px' }}>
                                    {project.desc}
                                </p>

                                {/* Tags */}
                                <div style={{ display: 'flex', gap: '6px', marginBottom: '16px', flexWrap: 'wrap' }}>
                                    {project.tags.map(tag => (
                                        <span key={tag} style={{
                                            fontSize: '11px',
                                            padding: '4px 8px',
                                            background: 'var(--color-bg-tertiary)',
                                            borderRadius: '10px',
                                            color: 'var(--color-text-secondary)'
                                        }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Metadata */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid var(--color-bg-tertiary)' }}>
                                    <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                                        <span>📊 {project.difficulty}</span>
                                        <span>⏱ {project.estimatedTime}</span>
                                    </div>
                                    <span style={{ color: project.color, fontSize: '14px', fontWeight: 600 }}>
                                        {isCompleted ? '复习 →' : '开始实战 →'}
                                    </span>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* Learning Tips */}
                <div className="card" style={{ marginTop: '48px', padding: '24px', background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                    <h3 style={{ fontSize: '18px', marginBottom: '12px', color: '#3b82f6' }}>💡 学习建议</h3>
                    <ul style={{ paddingLeft: '20px', fontSize: '14px', lineHeight: '1.8', color: 'var(--color-text-secondary)' }}>
                        <li>每个项目都提供<strong>分步引导</strong>和<strong>成熟的引导词模板</strong>，可直接复制使用</li>
                        <li>建议按顺序学习，从入门到高级逐步提升</li>
                        <li>每个项目的引导词都经过实战验证，可直接用于真实工作场景</li>
                        <li>完成综合实战后记得标记完成，解锁成就系统</li>
                    </ul>
                </div>
            </main>
        </div>
    );
}
