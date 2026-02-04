import React from 'react';
import { Link } from 'react-router-dom';

const stages = [
    {
        id: 1,
        title: '第一阶段：打破认知恐惧',
        desc: '了解AI的真实能力，消除对未知的恐惧，建立正确的心态。',
        status: 'unlocked',
        lessons: [
            { id: 1, title: 'AI 是什么？它不是魔法', type: 'video' },
            { id: 2, title: '体验你的第一次对话', type: 'practice' }
        ]
    },
    {
        id: 2,
        title: '第二阶段：掌握沟通魔法',
        desc: '学习如何与AI高效对话，掌握提示词（Prompt）的核心技巧。',
        status: 'unlocked',
        lessons: [
            { id: 3, title: 'Prompt 万能公式', type: 'article' },
            { id: 4, title: '实战：让AI扮演不同角色', type: 'practice' }
        ]
    },
    {
        id: 3,
        title: '第三阶段：办公效率倍增',
        desc: '将AI应用到日常工作中，处理文档、邮件、会议记录，从繁杂事务中解脱。',
        status: 'unlocked',
        lessons: [
            { id: 5, title: '周报生成器', type: 'practice' },
            { id: 6, title: '一键整理会议纪要', type: 'practice' }
        ]
    },
    {
        id: 4,
        title: '第四阶段：打造你的数字分身',
        desc: '训练属于你的专属AI助手，复制你的知识和经验，让它为你工作。',
        status: 'unlocked',
        lessons: [
            { id: 7, title: '建立个人知识库', type: 'project' },
            { id: 8, title: '微调你的数字分身', type: 'advanced' }
        ]
    }
];

export function Curriculum() {
    return (
        <div className="curriculum page" style={{ minHeight: '100vh', paddingBottom: '60px' }}>

            {/* Header */}
            <header className="container" style={{ padding: '20px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Link to="/dashboard" style={{ color: 'var(--color-text-secondary)', fontSize: '14px' }}>← 返回首页</Link>
                <h1 style={{ fontSize: '18px', fontWeight: 600 }}>学习路径图</h1>
                <div style={{ width: '60px' }}></div>
            </header>

            <main className="container" style={{ maxWidth: '800px', marginTop: '40px' }}>
                <div className="timeline" style={{ position: 'relative', paddingLeft: '40px' }}>
                    {/* Vertical Line */}
                    <div style={{
                        position: 'absolute',
                        left: '15px',
                        top: '20px',
                        bottom: '20px',
                        width: '2px',
                        background: 'var(--color-bg-tertiary)'
                    }}></div>

                    {stages.map((stage, index) => (
                        <div key={stage.id} style={{ marginBottom: '60px', position: 'relative', opacity: stage.status === 'locked' ? 0.5 : 1 }}>
                            {/* Node */}
                            <div style={{
                                position: 'absolute',
                                left: '-40px',
                                top: '0',
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                background: stage.status === 'unlocked' ? 'var(--color-accent)' : 'var(--color-bg-tertiary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                fontWeight: 'bold',
                                zIndex: 2,
                                border: '4px solid var(--color-bg-primary)'
                            }}>
                                {stage.id}
                            </div>

                            {/* Content */}
                            <div className="card" style={{ marginLeft: '10px' }}>
                                <h2 style={{ fontSize: '20px', marginBottom: '8px', color: stage.status === 'unlocked' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)' }}>
                                    {stage.title}
                                </h2>
                                <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginBottom: '20px' }}>
                                    {stage.desc}
                                </p>

                                {/* Lessons */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {stage.lessons.map(lesson => (
                                        <div key={lesson.id} style={{
                                            padding: '12px',
                                            background: 'rgba(255,255,255,0.03)',
                                            borderRadius: '8px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            cursor: stage.status === 'unlocked' ? 'pointer' : 'default'
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <span style={{ fontSize: '16px' }}>
                                                    {lesson.type === 'video' ? '📺' : lesson.type === 'practice' ? '⚡️' : '📄'}
                                                </span>
                                                <span style={{ fontSize: '14px' }}>{lesson.title}</span>
                                            </div>
                                            {stage.status === 'unlocked' && (
                                                <Link to={`/lesson/${lesson.id}`} style={{ fontSize: '12px', color: 'var(--color-accent)' }}>开始 ›</Link>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
