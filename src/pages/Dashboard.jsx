import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export function Dashboard() {
    // Get user data from localStorage
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    const userName = userData.name || '同学';
    const userInitial = userName.charAt(0);

    // Get learning progress from localStorage
    const [completedLessons, setCompletedLessons] = useState(() => {
        const saved = localStorage.getItem('completedLessons');
        return saved ? JSON.parse(saved) : [];
    });

    // Calculate statistics
    const totalLessons = 8;
    const completedCount = completedLessons.length;
    const completionRate = Math.round((completedCount / totalLessons) * 100);

    // Estimate learning time (假设每课约1.5小时)
    const totalHours = (completedCount * 1.5).toFixed(1);

    // 模拟本周每天学习时长（基于完成的课程）
    const weeklyData = [
        completedCount >= 1 ? 1.5 : 0,
        completedCount >= 2 ? 2.0 : 0,
        completedCount >= 3 ? 1.0 : 0,
        completedCount >= 4 ? 2.5 : 0,
        completedCount >= 5 ? 1.5 : 0,
        completedCount >= 6 ? 2.0 : 0,
        completedCount >= 7 ? 1.8 : 0,
    ];

    // Calculate achievements
    const achievements = [
        {
            id: 'first_lesson',
            icon: '🥳',
            title: '入门新手',
            desc: '完成第一门AI基础课程',
            unlocked: completedCount >= 1
        },
        {
            id: 'stage1_complete',
            icon: '🎯',
            title: '认知突破',
            desc: '完成第一阶段学习',
            unlocked: completedCount >= 2
        },
        {
            id: 'prompt_master',
            icon: '🧠',
            title: 'Prompt专家',
            desc: '掌握Prompt万能公式',
            unlocked: completedCount >= 4
        },
        {
            id: 'efficiency_expert',
            icon: '⚡',
            title: '效率达人',
            desc: '完成办公自动化学习',
            unlocked: completedCount >= 6
        },
        {
            id: 'all_complete',
            icon: '🏆',
            title: 'AI大师',
            desc: '完成所有课程学习',
            unlocked: completedCount >= 8
        }
    ];

    const unlockedAchievements = achievements.filter(a => a.unlocked);
    const nextAchievement = achievements.find(a => !a.unlocked);

    return (
        <div className="dashboard container" style={{ paddingBottom: '60px' }}>

            {/* Header / Nav */}
            <header className="flex-between" style={{ padding: '20px 0', marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '32px', height: '32px', background: 'var(--color-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ color: 'white', fontWeight: 'bold' }}>AI</span>
                    </div>
                    <span style={{ fontWeight: 600, fontSize: '18px' }}>AI 学习助手</span>
                </div>
                <div className="nav-links" style={{ display: 'flex', gap: '30px' }}>
                    <Link to="/dashboard" style={{ color: 'var(--color-accent)', fontWeight: 500 }}>首页</Link>
                    <Link to="/curriculum" style={{ color: 'var(--color-text-secondary)' }}>学习路径</Link>
                    <Link to="/projects" style={{ color: 'var(--color-text-secondary)' }}>实战项目</Link>
                    <Link to="/community" style={{ color: 'var(--color-text-secondary)' }}>社区讨论</Link>
                </div>
                <div className="user-profile" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', background: '#ec4899', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600 }}>
                        {userInitial}
                    </div>
                    <span style={{ fontSize: '14px' }}>{userName}</span>
                </div>
            </header>

            {/* Welcome Banner */}
            <section className="card" style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>欢迎回来，{userName}!</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>
                        已完成 {completedCount}/{totalLessons} 个课程 ({completionRate}%)
                        {nextAchievement && ` · 距离"${nextAchievement.title}"还差${achievements.find(a => a.id === nextAchievement.id)?.unlocked ? 0 : (achievements.findIndex(a => a.id === nextAchievement.id) * 2 - completedCount)}个课程`}
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '16px' }}>
                    <Link to="/curriculum" style={{
                        background: 'var(--color-accent)',
                        color: 'white',
                        padding: '12px 24px',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: 600,
                        textDecoration: 'none'
                    }}>
                        📘 继续学习
                    </Link>
                </div>
            </section>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>

                {/* Stats Chart */}
                <section className="card">
                    <div className="flex-between" style={{ marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '18px' }}>本周学习数据</h3>
                        <span style={{ color: 'var(--color-text-secondary)', fontSize: '14px' }}>总学习时长: {totalHours}小时</span>
                    </div>
                    <div style={{ height: '250px', position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 10px' }}>
                        {/* Simple Bar Chart */}
                        <div style={{ position: 'absolute', bottom: '30px', left: '0', width: '100%', height: '80%', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', gap: '8px' }}>
                            {weeklyData.map((hours, index) => {
                                const maxHours = Math.max(...weeklyData, 2.5);
                                const heightPercent = (hours / maxHours) * 100;
                                return (
                                    <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                                        <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>{hours > 0 ? hours + 'h' : ''}</span>
                                        <div style={{
                                            width: '100%',
                                            height: `${heightPercent}%`,
                                            background: hours > 0 ? 'var(--color-accent)' : 'rgba(255,255,255,0.05)',
                                            borderRadius: '4px 4px 0 0',
                                            minHeight: '4px',
                                            transition: 'height 0.3s'
                                        }}></div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* X-Axis Labels */}
                        {['周一', '周二', '周三', '周四', '周五', '周六', '周日'].map(day => (
                            <span key={day} style={{ color: 'var(--color-text-secondary)', fontSize: '12px', zIndex: 1 }}>{day}</span>
                        ))}
                    </div>
                </section>

                {/* Achievements */}
                <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div className="flex-between" style={{ marginBottom: '8px' }}>
                        <h3 style={{ fontSize: '16px', color: '#fbbf24' }}>🎗️ 成就 ({unlockedAchievements.length}/{achievements.length})</h3>
                    </div>

                    {/* Show unlocked achievements */}
                    {unlockedAchievements.slice(-3).reverse().map(achievement => (
                        <div key={achievement.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px', border: '1px solid rgba(251, 191, 36, 0.2)', background: 'rgba(251, 191, 36, 0.05)' }}>
                            <div style={{ fontSize: '24px' }}>{achievement.icon}</div>
                            <div>
                                <h4 style={{ fontSize: '14px', marginBottom: '4px' }}>{achievement.title}</h4>
                                <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{achievement.desc}</p>
                            </div>
                        </div>
                    ))}

                    {/* Show next achievement to unlock */}
                    {nextAchievement && (
                        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px', border: '1px solid rgba(255,255,255,0.05)', opacity: 0.5 }}>
                            <div style={{ fontSize: '24px', filter: 'grayscale(100%)' }}>{nextAchievement.icon}</div>
                            <div>
                                <h4 style={{ fontSize: '14px', marginBottom: '4px' }}>🔒 {nextAchievement.title}</h4>
                                <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{nextAchievement.desc}</p>
                            </div>
                        </div>
                    )}

                    {/* If all unlocked, show completion message */}
                    {unlockedAchievements.length === achievements.length && (
                        <div className="card" style={{ padding: '16px', textAlign: 'center', background: 'rgba(251, 191, 36, 0.1)', border: '1px solid rgba(251, 191, 36, 0.3)' }}>
                            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🎉</div>
                            <p style={{ fontSize: '14px', fontWeight: 600, color: '#fbbf24' }}>恭喜！已解锁所有成就</p>
                        </div>
                    )}
                </section>
            </div>

            {/* AI Knowledge Base */}
            <div className="flex-between" style={{ marginTop: '40px', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '20px' }}>📚 AI 基础知识</h3>
                <a href="https://pcn102zvfi77.feishu.cn/wiki/Jw28wyU6oiNkCwkvCIqcThqdnwC?from=from_copylink" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-link)', fontSize: '14px', cursor: 'pointer' }}>在飞书中查看 ↗</a>
            </div>

            <div className="card" style={{ padding: 0, overflow: 'hidden', minHeight: '600px' }}>
                <iframe
                    src="https://pcn102zvfi77.feishu.cn/wiki/Jw28wyU6oiNkCwkvCIqcThqdnwC?from=from_copylink"
                    style={{
                        width: '100%',
                        height: '600px',
                        border: 'none',
                        borderRadius: 'var(--radius-lg)'
                    }}
                    title="AI基础知识文档"
                />
                <div style={{ padding: '16px', background: 'var(--color-bg-secondary)', borderTop: '1px solid var(--color-bg-tertiary)' }}>
                    <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
                        💡 提示：如需更换文档，请修改 Dashboard.jsx 中的 iframe src 地址
                    </p>
                </div>
            </div>
        </div>
    );
}
