import React, { useState } from 'react';

export function PromptPlayground({ initialPrompt, targetOutput, onSuccess }) {
    const [input, setInput] = useState(initialPrompt || '');
    const [output, setOutput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [promptAnalysis, setPromptAnalysis] = useState(null);
    const [dailyUsage, setDailyUsage] = useState(() => {
        const today = new Date().toDateString();
        const usage = JSON.parse(localStorage.getItem('ai_usage') || '{}');
        if (usage.date !== today) return 0;
        return usage.count || 0;
    });

    const MAX_CHARS = 1000;
    const MAX_DAILY_CALLS = 10;

    const analyzePrompt = (prompt) => {
        // 1. Role: Identity & Persona
        const roleRegex = /扮演|作为|你是|专家|大师|顾问|助理|角色|identity|act as/i;
        // 2. Task: Action verbs
        const taskRegex = /帮我|请你|生成|整理|撰写|分析|翻译|总结|润色|解释|设计|规划|代码|写一个|create|write/i;
        // 3. Context: Background info & Materials
        const contextRegex = /[原始素材]|以下|记录|背景|参考|数据|语境|例子|示例|context|background/i;
        // 4. Format: Output requirements
        const formatRegex = /要求|格式|分为|表格|风格|语气|字数|列表|代码块|JSON|markdown|style|format/i;

        const analysis = {
            hasRole: roleRegex.test(prompt),
            hasTask: taskRegex.test(prompt),
            hasMaterial: contextRegex.test(prompt),
            hasFormat: formatRegex.test(prompt)
        };

        // Calculate Score
        let score = 0;
        if (analysis.hasRole) score += 1;
        if (analysis.hasTask) score += 1;
        if (analysis.hasMaterial) score += 1;
        if (analysis.hasFormat) score += 1;

        // Length Penalty: If too short (< 20 chars), cap output quality even if keywords exist
        // This prevents gaming the system with just "扮演帮我以下要求"
        if (prompt.length < 20) {
            score = Math.min(score, 2);
        }

        const quality = score === 4 ? 'excellent' : score === 3 ? 'good' : score === 2 ? 'fair' : 'poor';

        return { ...analysis, score, quality };
    };

    const handleRun = () => {
        // Just analyze
        const analysis = analyzePrompt(input);
        setPromptAnalysis(analysis);
        setIsSuccess(true);
        if (onSuccess) onSuccess();
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(input);
        alert('✅ 指令已复制！请前往 ChatGPT/Claude/文心一言 等工具中使用');
        handleRun(); // Analyze when copied
    };

    const getQualityColor = (quality) => {
        const colors = {
            excellent: '#10b981',
            good: '#3b82f6',
            fair: '#f59e0b',
            poor: '#ef4444'
        };
        return colors[quality] || colors.poor;
    };

    const getQualityText = (quality) => {
        const texts = {
            excellent: '优秀',
            good: '良好',
            fair: '一般',
            poor: '需改进'
        };
        return texts[quality] || texts.poor;
    };

    return (
        <div className="playground" style={{
            border: '1px solid var(--color-bg-tertiary)',
            borderRadius: '18px',
            overflow: 'hidden',
            background: 'var(--color-bg-secondary)',
            boxShadow: 'var(--shadow-lg)'
        }}>
            <div className="playground-header" style={{
                padding: '12px 20px',
                borderBottom: '1px solid var(--color-bg-tertiary)',
                background: 'var(--color-bg-tertiary)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <span style={{ fontWeight: 600, fontSize: '14px', color: 'var(--color-text-secondary)' }}>AI 练兵场 (Prompt Studio)</span>
                <div className="dots" style={{ display: 'flex', gap: '6px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f57' }}></div>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#febc2e' }}></div>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#28c840' }}></div>
                </div>
            </div>

            <div className="playground-body" style={{ display: 'flex', flexDirection: 'column' }}>
                {/* Input Area */}
                {/* Password-strength style Quality Meter */}
                <div style={{ marginBottom: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', alignItems: 'center' }}>
                        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                            指令强度: <span style={{ color: getQualityColor(promptAnalysis?.quality || 'poor') }}>
                                {promptAnalysis ? getQualityText(promptAnalysis.quality) : '未检测'}
                            </span>
                        </span>
                        <span style={{ fontSize: '12px', color: 'var(--color-text-tertiary)' }}>
                            {input.length} 字
                        </span>
                    </div>

                    {/* Progress Bar Container */}
                    <div style={{
                        height: '8px',
                        background: 'var(--color-bg-tertiary)',
                        borderRadius: '4px',
                        overflow: 'hidden',
                        display: 'flex',
                        gap: '2px'
                    }}>
                        {/* Segment 1: Role */}
                        <div style={{
                            flex: 1,
                            background: promptAnalysis && promptAnalysis.score >= 1 ? getQualityColor(promptAnalysis.score >= 1 ? (promptAnalysis.score >= 4 ? 'excellent' : promptAnalysis.score >= 3 ? 'good' : promptAnalysis.score >= 2 ? 'fair' : 'poor') : 'poor') : 'transparent',
                            opacity: promptAnalysis && promptAnalysis.score >= 1 ? 1 : 0
                        }} />
                        {/* Segment 2: Context */}
                        <div style={{
                            flex: 1,
                            background: promptAnalysis && promptAnalysis.score >= 2 ? getQualityColor(promptAnalysis.score >= 4 ? 'excellent' : promptAnalysis.score >= 3 ? 'good' : 'fair') : 'transparent',
                            opacity: promptAnalysis && promptAnalysis.score >= 2 ? 1 : 0,
                            transition: 'all 0.3s ease'
                        }} />
                        {/* Segment 3: Task */}
                        <div style={{
                            flex: 1,
                            background: promptAnalysis && promptAnalysis.score >= 3 ? getQualityColor(promptAnalysis.score >= 4 ? 'excellent' : 'good') : 'transparent',
                            opacity: promptAnalysis && promptAnalysis.score >= 3 ? 1 : 0,
                            transition: 'all 0.3s ease'
                        }} />
                        {/* Segment 4: Format */}
                        <div style={{
                            flex: 1,
                            background: promptAnalysis && promptAnalysis.score >= 4 ? getQualityColor('excellent') : 'transparent',
                            opacity: promptAnalysis && promptAnalysis.score >= 4 ? 1 : 0,
                            transition: 'all 0.3s ease'
                        }} />
                    </div>

                    {/* Feedback Text */}
                    {promptAnalysis && (
                        <p style={{
                            fontSize: '12px',
                            marginTop: '8px',
                            color: 'var(--color-text-secondary)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                        }}>
                            {promptAnalysis.score < 2 ? '⚠️ 指令太简单了，AI 可能会困惑。' :
                                promptAnalysis.score < 3 ? '🤔 还可以，但缺少一些关键信息。' :
                                    promptAnalysis.score < 4 ? '👍 很棒！再加一点细节就完美了。' :
                                        '🚀 完美！这是一条高质量的指令。'}
                        </p>
                    )}
                </div>

                <textarea
                    value={input}
                    onChange={(e) => {
                        const newValue = e.target.value;
                        setInput(newValue);
                        // Real-time analysis on type
                        if (newValue.trim()) {
                            setPromptAnalysis(analyzePrompt(newValue));
                        } else {
                            setPromptAnalysis(null);
                        }
                    }}
                    placeholder="在这里编写或修改您的指令..."
                    style={{
                        width: '100%',
                        minHeight: '150px',
                        border: '1px solid var(--color-bg-tertiary)',
                        borderRadius: '12px',
                        padding: '16px',
                        fontSize: '15px',
                        fontFamily: 'inherit',
                        resize: 'vertical',
                        outline: 'none',
                        color: 'var(--color-text-primary)',
                        background: 'var(--color-bg-primary)',
                        lineHeight: '1.6',
                        marginBottom: '16px',
                        transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--color-accent)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--color-bg-tertiary)'}
                />

                {promptAnalysis && (
                    <div style={{ marginBottom: '16px', padding: '12px', background: 'var(--color-bg-primary)', border: '1px solid var(--color-bg-tertiary)', borderRadius: '8px', fontSize: '13px' }}>
                        <div style={{ fontWeight: 600, marginBottom: '8px', color: 'var(--color-text-primary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>检测项 Checklist</div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                            <div style={{
                                color: promptAnalysis.hasRole ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
                                display: 'flex', alignItems: 'center', gap: '6px',
                                opacity: promptAnalysis.hasRole ? 1 : 0.5
                            }}>
                                <span style={{ color: promptAnalysis.hasRole ? '#10b981' : 'var(--color-text-tertiary)' }}>{promptAnalysis.hasRole ? '●' : '○'}</span> 角色身份
                            </div>
                            <div style={{
                                color: promptAnalysis.hasTask ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
                                display: 'flex', alignItems: 'center', gap: '6px',
                                opacity: promptAnalysis.hasTask ? 1 : 0.5
                            }}>
                                <span style={{ color: promptAnalysis.hasTask ? '#10b981' : 'var(--color-text-tertiary)' }}>{promptAnalysis.hasTask ? '●' : '○'}</span> 任务目标
                            </div>
                            <div style={{
                                color: promptAnalysis.hasMaterial ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
                                display: 'flex', alignItems: 'center', gap: '6px',
                                opacity: promptAnalysis.hasMaterial ? 1 : 0.5
                            }}>
                                <span style={{ color: promptAnalysis.hasMaterial ? '#10b981' : 'var(--color-text-tertiary)' }}>{promptAnalysis.hasMaterial ? '●' : '○'}</span> 上下文/素材
                            </div>
                            <div style={{
                                color: promptAnalysis.hasFormat ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
                                display: 'flex', alignItems: 'center', gap: '6px',
                                opacity: promptAnalysis.hasFormat ? 1 : 0.5
                            }}>
                                <span style={{ color: promptAnalysis.hasFormat ? '#10b981' : 'var(--color-text-tertiary)' }}>{promptAnalysis.hasFormat ? '●' : '○'}</span> 输出要求
                            </div>
                        </div>
                    </div>
                )}

                <div style={{
                    background: 'var(--color-bg-tertiary)',
                    borderRadius: '12px',
                    padding: '16px',
                    marginBottom: '20px'
                }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                        <span style={{ fontSize: '20px' }}>💡</span>
                        <div>
                            <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>如何使用？</h4>
                            <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>
                                1. 在上方编辑您的指令，直到质量评分变高。<br />
                                2. 点击下方按钮复制指令。<br />
                                3. 粘贴到 <strong>ChatGPT</strong>、<strong>Claude</strong>、<strong>文心一言</strong> 或 <strong>Kimi</strong> 中运行。
                            </p>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <button
                        onClick={handleCopy}
                        disabled={!input.trim()}
                        style={{
                            backgroundColor: 'var(--color-accent)',
                            color: 'white',
                            padding: '12px 32px',
                            borderRadius: '12px',
                            fontSize: '16px',
                            fontWeight: 600,
                            opacity: !input.trim() ? 0.6 : 1,
                            cursor: !input.trim() ? 'default' : 'pointer',
                            border: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                        }}
                    >
                        <span>📋</span> 复制指令去提问
                    </button>
                </div>
            </div>
        </div>
    );
}
