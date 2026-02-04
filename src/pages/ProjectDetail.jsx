import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import { PromptPlayground } from '../components/PromptPlayground';

export function ProjectDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const project = projectsData.find(p => p.id === parseInt(id));

    const [currentStep, setCurrentStep] = useState(0);
    const [showFinalTask, setShowFinalTask] = useState(false);
    const [completedSteps, setCompletedSteps] = useState([]);
    const [isProjectCompleted, setIsProjectCompleted] = useState(() => {
        const completed = JSON.parse(localStorage.getItem('completedProjects') || '[]');
        return completed.includes(parseInt(id));
    });

    if (!project) {
        return (
            <div className="container" style={{ padding: '40px', textAlign: 'center' }}>
                <h2>项目不存在</h2>
                <Link to="/projects">返回项目列表</Link>
            </div>
        );
    }

    const handleStepComplete = (stepIndex) => {
        if (!completedSteps.includes(stepIndex)) {
            setCompletedSteps([...completedSteps, stepIndex]);
        }
    };

    const handleProjectComplete = () => {
        const completed = JSON.parse(localStorage.getItem('completedProjects') || '[]');
        if (!completed.includes(parseInt(id))) {
            completed.push(parseInt(id));
            localStorage.setItem('completedProjects', JSON.stringify(completed));
            setIsProjectCompleted(true);
            alert(`🎉 恭喜完成实战项目：${project.title}！`);
            setTimeout(() => navigate('/projects'), 500);
        }
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        alert('✓ 已复制到剪贴板');
    };

    return (
        <div className="project-detail page" style={{ minHeight: '100vh', paddingBottom: '60px' }}>
            {/* Header */}
            <header className="container" style={{ padding: '20px 20px', borderBottom: '1px solid var(--color-bg-tertiary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Link to="/projects" style={{ color: 'var(--color-text-secondary)', fontSize: '14px' }}>← 返回项目列表</Link>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '12px', padding: '4px 12px', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', borderRadius: '12px' }}>
                            {project.difficulty}
                        </span>
                        <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>⏱ {project.estimatedTime}</span>
                    </div>
                </div>
            </header>

            {/* Project Hero */}
            <section className="container" style={{ padding: '40px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                    <div style={{ fontSize: '48px' }}>{project.icon}</div>
                    <div>
                        <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>{project.title}</h1>
                        <p style={{ fontSize: '16px', color: 'var(--color-text-secondary)' }}>{project.subtitle}</p>
                    </div>
                </div>

                <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '24px', color: 'var(--color-text-secondary)' }}>
                    {project.desc}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
                    {project.tags.map(tag => (
                        <span key={tag} style={{
                            fontSize: '12px',
                            padding: '6px 12px',
                            background: 'var(--color-bg-tertiary)',
                            borderRadius: '16px',
                            color: 'var(--color-text-secondary)'
                        }}>
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Learning Goals */}
                <div className="card" style={{ padding: '24px', marginBottom: '32px', background: `${project.color}15`, border: `1px solid ${project.color}30` }}>
                    <h3 style={{ fontSize: '18px', marginBottom: '16px', color: project.color }}>🎯 学习目标</h3>
                    <ul style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
                        {project.goals.map((goal, index) => (
                            <li key={index} style={{ color: 'var(--color-text)' }}>{goal}</li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Learning Steps */}
            <section className="container" style={{ padding: '0 20px 40px' }}>
                <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>📝 学习步骤</h2>

                <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', overflowX: 'auto', paddingBottom: '8px' }}>
                    {project.steps.map((step, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                setCurrentStep(index);
                                setShowFinalTask(false);
                            }}
                            style={{
                                padding: '12px 24px',
                                background: currentStep === index && !showFinalTask ? project.color : 'var(--color-bg-secondary)',
                                color: currentStep === index && !showFinalTask ? 'white' : 'var(--color-text)',
                                border: completedSteps.includes(index) ? `2px solid ${project.color}` : '1px solid var(--color-bg-tertiary)',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                                fontSize: '14px',
                                fontWeight: 500,
                                position: 'relative'
                            }}
                        >
                            {completedSteps.includes(index) && <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#10b981', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>✓</span>}
                            步骤 {step.stepNumber}
                        </button>
                    ))}
                    <button
                        onClick={() => setShowFinalTask(true)}
                        style={{
                            padding: '12px 24px',
                            background: showFinalTask ? '#10b981' : 'var(--color-bg-secondary)',
                            color: showFinalTask ? 'white' : 'var(--color-text)',
                            border: '1px solid var(--color-bg-tertiary)',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            fontSize: '14px',
                            fontWeight: 500
                        }}
                    >
                        🎯 综合实战
                    </button>
                </div>

                {/* Step Content */}
                {!showFinalTask && project.steps[currentStep] && (
                    <div className="card" style={{ padding: '32px' }}>
                        <h3 style={{ fontSize: '22px', marginBottom: '12px', color: project.color }}>
                            {project.steps[currentStep].title}
                        </h3>
                        <p style={{ fontSize: '16px', color: 'var(--color-text-secondary)', marginBottom: '24px', lineHeight: '1.6' }}>
                            {project.steps[currentStep].description}
                        </p>

                        {/* Prompt Template */}
                        <div style={{ marginBottom: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                <h4 style={{ fontSize: '16px', fontWeight: 600 }}>💡 引导词模板</h4>
                                <button
                                    onClick={() => copyToClipboard(project.steps[currentStep].promptTemplate)}
                                    style={{
                                        padding: '8px 16px',
                                        background: project.color,
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: 'var(--radius-sm)',
                                        cursor: 'pointer',
                                        fontSize: '13px'
                                    }}
                                >
                                    📋 复制模板
                                </button>
                            </div>
                            <pre style={{
                                background: 'var(--color-bg-tertiary)',
                                padding: '20px',
                                borderRadius: 'var(--radius-md)',
                                overflow: 'auto',
                                fontSize: '14px',
                                lineHeight: '1.6',
                                whiteSpace: 'pre-wrap',
                                color: 'var(--color-text)'
                            }}>
                                {project.steps[currentStep].promptTemplate}
                            </pre>
                        </div>

                        {/* Tips */}
                        {project.steps[currentStep].tips && (
                            <div style={{ marginBottom: '24px', padding: '16px', background: 'rgba(251, 191, 36, 0.1)', borderLeft: '4px solid #fbbf24', borderRadius: 'var(--radius-sm)' }}>
                                <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px', color: '#fbbf24' }}>💡 小贴士</h4>
                                <ul style={{ paddingLeft: '20px', fontSize: '14px', lineHeight: '1.6' }}>
                                    {project.steps[currentStep].tips.map((tip, index) => (
                                        <li key={index} style={{ marginBottom: '4px' }}>{tip}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Example */}
                        {project.steps[currentStep].example && (
                            <div style={{ marginBottom: '24px' }}>
                                <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>📚 示例</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                    <div>
                                        <p style={{ fontSize: '12px', fontWeight: 600, marginBottom: '8px', color: 'var(--color-text-secondary)' }}>输入</p>
                                        <div style={{ background: 'var(--color-bg-tertiary)', padding: '12px', borderRadius: 'var(--radius-sm)', fontSize: '13px', lineHeight: '1.5' }}>
                                            {project.steps[currentStep].example.input}
                                        </div>
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '12px', fontWeight: 600, marginBottom: '8px', color: 'var(--color-text-secondary)' }}>输出</p>
                                        <div style={{ background: 'var(--color-bg-tertiary)', padding: '12px', borderRadius: 'var(--radius-sm)', fontSize: '13px', lineHeight: '1.5', whiteSpace: 'pre-wrap' }}>
                                            {project.steps[currentStep].example.output}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Complete Step Button */}
                        <div style={{ textAlign: 'center', marginTop: '32px' }}>
                            <button
                                onClick={() => handleStepComplete(currentStep)}
                                disabled={completedSteps.includes(currentStep)}
                                style={{
                                    padding: '14px 32px',
                                    background: completedSteps.includes(currentStep) ? '#10b981' : project.color,
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: 'var(--radius-md)',
                                    cursor: completedSteps.includes(currentStep) ? 'not-allowed' : 'pointer',
                                    fontSize: '16px',
                                    fontWeight: 600,
                                    opacity: completedSteps.includes(currentStep) ? 0.7 : 1
                                }}
                            >
                                {completedSteps.includes(currentStep) ? '✓ 已完成此步骤' : '标记为已完成'}
                            </button>
                            {currentStep < project.steps.length - 1 && completedSteps.includes(currentStep) && (
                                <p style={{ marginTop: '12px', fontSize: '14px', color: 'var(--color-text-secondary)' }}>
                                    继续下一步 →
                                </p>
                            )}
                        </div>
                    </div>
                )}

                {/* Final Task */}
                {showFinalTask && project.finalTask && (
                    <div className="card" style={{ padding: '32px' }}>
                        <h3 style={{ fontSize: '24px', marginBottom: '12px', color: '#10b981' }}>
                            🎯 {project.finalTask.title}
                        </h3>
                        <p style={{ fontSize: '16px', color: 'var(--color-text-secondary)', marginBottom: '24px', lineHeight: '1.6' }}>
                            {project.finalTask.description}
                        </p>

                        {/* Final Prompt Template */}
                        <div style={{ marginBottom: '32px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                <h4 style={{ fontSize: '16px', fontWeight: 600 }}>💡 完整引导词</h4>
                                <button
                                    onClick={() => copyToClipboard(project.finalTask.promptTemplate)}
                                    style={{
                                        padding: '8px 16px',
                                        background: '#10b981',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: 'var(--radius-sm)',
                                        cursor: 'pointer',
                                        fontSize: '13px'
                                    }}
                                >
                                    📋 复制模板
                                </button>
                            </div>
                            <pre style={{
                                background: 'var(--color-bg-tertiary)',
                                padding: '20px',
                                borderRadius: 'var(--radius-md)',
                                overflow: 'auto',
                                fontSize: '14px',
                                lineHeight: '1.6',
                                whiteSpace: 'pre-wrap',
                                color: 'var(--color-text)'
                            }}>
                                {project.finalTask.promptTemplate}
                            </pre>
                        </div>

                        {/* Practice Area */}
                        <div style={{ marginBottom: '32px' }}>
                            <h4 style={{ fontSize: '18px', marginBottom: '16px' }}>🚀 实战演练区</h4>
                            <PromptPlayground
                                initialPrompt={project.finalTask.promptTemplate}
                                targetOutput=""
                            />
                        </div>

                        {/* Checklist */}
                        {project.finalTask.checklist && (
                            <div style={{ padding: '20px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-md)', marginBottom: '32px' }}>
                                <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px', color: '#10b981' }}>✅ 质量检查清单</h4>
                                <ul style={{ paddingLeft: '20px', fontSize: '14px', lineHeight: '1.8' }}>
                                    {project.finalTask.checklist.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Complete Project Button */}
                        <div style={{ textAlign: 'center' }}>
                            <button
                                onClick={handleProjectComplete}
                                disabled={isProjectCompleted}
                                style={{
                                    padding: '16px 48px',
                                    background: isProjectCompleted ? 'rgba(16, 185, 129, 0.3)' : '#10b981',
                                    color: isProjectCompleted ? '#10b981' : 'white',
                                    border: isProjectCompleted ? '2px solid #10b981' : 'none',
                                    borderRadius: 'var(--radius-md)',
                                    cursor: isProjectCompleted ? 'not-allowed' : 'pointer',
                                    fontSize: '18px',
                                    fontWeight: 600
                                }}
                            >
                                {isProjectCompleted ? '✓ 已完成项目' : '🎉 完成实战项目'}
                            </button>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}
