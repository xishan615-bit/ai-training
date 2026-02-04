import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PromptPlayground } from '../components/PromptPlayground';

const lessons = {
    1: {
        title: "第 1 关：让AI成为你的周报小助手",
        subtitle: "告别加班写周报的痛苦",
        content: (
            <>
                <h3 style={{ fontSize: '22px', marginBottom: '16px', color: 'var(--color-accent)' }}>💡 现实场景</h3>
                <p className="mb-lg">
                    这是很多职场人痛苦的周五下午：面对着散落在聊天记录、笔记本和邮件里的零碎工作内容，不知道如何拼凑成一份体面的周报。花2小时整理，还是写得像流水账。
                </p>

                <div style={{ background: 'rgba(236, 72, 153, 0.1)', padding: '20px', borderRadius: '12px', marginBottom: '24px', borderLeft: '4px solid #ec4899' }}>
                    <p style={{ fontSize: '16px', lineHeight: '1.8' }}>
                        <strong>关键洞察：</strong>AI 最擅长的就是<strong>"结构化整理"</strong>和<strong>"信息提炼"</strong>。
                        它就像一个永远不会疲倦的助理，能把杂乱无章的原始素材，瞬间转化为逻辑清晰的专业文档。
                    </p>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>📐 好指令的黄金公式</h3>
                <p className="mb-lg">
                    与AI对话不是玩猜谜游戏。一个高效的指令（Prompt）包含4个核心要素：
                </p>

                <div style={{ background: 'rgba(59, 130, 246, 0.08)', padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
                    <div style={{ marginBottom: '16px' }}>
                        <div style={{ display: 'inline-block', background: 'var(--color-accent)', color: 'white', padding: '4px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>1. 角色身份</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)' }}>
                            让AI扮演专业角色，例如："你是一位资深项目经理"、"你是一名HR专家"
                        </p>
                    </div>
                    <div style={{ marginBottom: '16px' }}>
                        <div style={{ display: 'inline-block', background: 'var(--color-accent)', color: 'white', padding: '4px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>2. 任务目标</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)' }}>
                            明确你想要什么："整理一份周报"、"撰写一封商务邮件"
                        </p>
                    </div>
                    <div style={{ marginBottom: '16px' }}>
                        <div style={{ display: 'inline-block', background: 'var(--color-accent)', color: 'white', padding: '4px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>3. 原始素材</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)' }}>
                            提供具体内容：会议记录、聊天截图、工作笔记等
                        </p>
                    </div>
                    <div>
                        <div style={{ display: 'inline-block', background: 'var(--color-accent)', color: 'white', padding: '4px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>4. 输出要求</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)' }}>
                            规定格式和风格："分为3个部分"、"500字以内"、"正式语气"
                        </p>
                    </div>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>❌ 新手常犯的3个错误</h3>
                <div style={{ marginBottom: '24px' }}>
                    <div style={{ background: 'rgba(239, 68, 68, 0.08)', padding: '16px', borderRadius: '8px', marginBottom: '12px' }}>
                        <strong>错误1：指令太模糊</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            ❌ "帮我写周报"<br />
                            ✅ "根据我这周的工作笔记，生成一份包含'完成事项''进行中''下周计划'的周报"
                        </p>
                    </div>
                    <div style={{ background: 'rgba(239, 68, 68, 0.08)', padding: '16px', borderRadius: '8px', marginBottom: '12px' }}>
                        <strong>错误2：缺少背景信息</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            ❌ 直接丢一堆杂乱笔记<br />
                            ✅ 说明"这是我本周的工作记录"，让AI理解上下文
                        </p>
                    </div>
                    <div style={{ background: 'rgba(239, 68, 68, 0.08)', padding: '16px', borderRadius: '8px' }}>
                        <strong>错误3：期待AI读心术</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            ❌ "你应该知道我想要什么格式"<br />
                            ✅ 明确说"用markdown格式"或"分段落，每段不超过100字"
                        </p>
                    </div>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>🎯 进阶技巧</h3>
                <p className="mb-lg">
                    当你熟悉基础公式后，可以尝试：
                </p>
                <ul style={{ marginLeft: '24px', lineHeight: '1.8', color: 'var(--color-text-secondary)' }}>
                    <li><strong>设定语气</strong>：要求"正式但不死板"、"友好且专业"</li>
                    <li><strong>提供范例</strong>：给AI一个你理想中的输出样本</li>
                    <li><strong>迭代优化</strong>：AI的第一次输出不完美时，说"再简洁一点"或"增加数据支撑"</li>
                </ul>
            </>
        ),
        task: "现在轮到你了！下方是一份典型的混乱工作笔记。点击'立即运行'，看看AI如何将它变成一份专业周报。",
        initialPrompt: "请你扮演一位高级项目经理。根据以下零碎的会议记录，帮我整理一份逻辑清晰的《本周工作汇报》。\n要求：分为'已完成'、'进行中'、'下周计划'三个部分，每项用一句话概括。\n\n[原始素材]\n- 那个客服系统的bug修好了，周三上线的\n- 跟张总聊了下新的合作，他挺感兴趣，下周二再细聊\n- 招聘这块，面试了3个前端，感觉都不太行，还得继续招\n- 销售额这周差不多有50万吧，比上周涨了点\n- 这周主要就是忙这些，累死了",
        targetOutput: "【本周工作汇报】\n\n一、已完成工作 ✓\n1. 客服系统修复：已修复关键Bug，并于周三成功上线\n2. 销售业绩：本周实现销售额约50万元，实现环比增长\n\n二、进行中工作 ⚙️\n1. 商务拓展：已与张总进行初步洽谈，意向良好\n2. 团队招聘：完成了3位前端工程师的面试（目前尚未匹配合适人选）\n\n三、下周计划 📋\n1. 商务跟进：定于下周二与张总深入沟通合作细节\n2. 持续招聘：继续筛选和面试前端开发人员\n"
    },
    2: {
        title: "第 2 关：体验你的第一次对话",
        subtitle: "从零开始，与AI建立连接",
        content: (
            <>
                <h3 style={{ fontSize: '22px', marginBottom: '16px', color: 'var(--color-accent)' }}>💡 现实场景</h3>
                <p className="mb-lg">
                    你可能已经听说过ChatGPT、文心一言、豆包这些名字，但一直没敢尝试。也许是担心"不会用"，或者觉得"这东西太高深，不适合我"。
                </p>

                <div style={{ background: 'rgba(236, 72, 153, 0.1)', padding: '20px', borderRadius: '12px', marginBottom: '24px', borderLeft: '4px solid #ec4899' }}>
                    <p style={{ fontSize: '16px', lineHeight: '1.8' }}>
                        <strong>打破迷思：</strong>与AI对话就像跟一个<strong>非常聪明但有点"木讷"的助理</strong>说话。
                        它不会读心术，但只要你说得清楚，它就能帮你做很多事。
                    </p>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>🎯 第一次对话的3个原则</h3>
                <div style={{ background: 'rgba(59, 130, 246, 0.08)', padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
                    <div style={{ marginBottom: '16px' }}>
                        <div style={{ display: 'inline-block', background: 'var(--color-accent)', color: 'white', padding: '4px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>1. 说人话</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)' }}>
                            不需要专业术语，用日常语言描述你的需求即可。例如："帮我想3个周末活动的点子"
                        </p>
                    </div>
                    <div style={{ marginBottom: '16px' }}>
                        <div style={{ display: 'inline-block', background: 'var(--color-accent)', color: 'white', padding: '4px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>2. 具体一点</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)' }}>
                            越具体AI越好理解。"帮我写一段话" → "写一段150字的产品介绍，突出性价比"
                        </p>
                    </div>
                    <div>
                        <div style={{ display: 'inline-block', background: 'var(--color-accent)', color: 'white', padding: '4px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>3. 别怕试错</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)' }}>
                            回答不理想？没关系，告诉它"再简洁一点"或"换个角度"。对话是可以调整的！
                        </p>
                    </div>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>❌ 新手最容易踩的坑</h3>
                <div style={{ marginBottom: '24px' }}>
                    <div style={{ background: 'rgba(239, 68, 68, 0.08)', padding: '16px', borderRadius: '8px', marginBottom: '12px' }}>
                        <strong>错误1：问题太宽泛</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            ❌ "给我一些建议"<br />
                            ✅ "给我3个提升工作效率的建议，适合每天加班的上班族"
                        </p>
                    </div>
                    <div style={{ background: 'rgba(239, 68, 68, 0.08)', padding: '16px', borderRadius: '8px', marginBottom: '12px' }}>
                        <strong>错误2：期待一次完美</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            AI不是算命先生，第一次回答不满意很正常。学会"追问"才是关键！
                        </p>
                    </div>
                    <div style={{ background: 'rgba(239, 68, 68, 0.08)', padding: '16px', borderRadius: '8px' }}>
                        <strong>错误3：把AI当搜索引擎</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            搜索引擎找资料，AI是帮你"做事"的：整理、总结、创作、翻译...
                        </p>
                    </div>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>🚀 你的第一个任务</h3>
                <p className="mb-lg">
                    Start simple（从简单开始）！下方的例子会让AI帮你生成一个"周末计划"。
                    运行后，试着追问："能不能加上具体时间安排？" 体验多轮对话的威力。
                </p>
            </>
        ),
        task: "点击运行，让AI为你生成一个充实的周末计划。看看它会给你什么惊喜！",
        initialPrompt: "帮我规划一个充实的周末计划。我住在市区，喜欢户外活动和美食，预算500元以内。请给我3个活动建议，每个包含：活动内容、推荐地点、预计花费。",
        targetOutput: "🌟 您的周末计划（预算500元）\n\n活动一：城市公园骑行 🚴\n- 内容：租共享单车，环绕城市绿道骑行2小时\n- 地点：人民公园 → 滨江绿道\n- 花费：约30元（单车+运动饮料）\n\n活动二：网红美食探店 🍜\n- 内容：打卡2家本地特色小吃店\n- 地点：老街区（建议：手工面馆 + 传统糕点铺）\n- 花费：约120元\n\n活动三：图书馆阅读 + 咖啡时光 ☕\n- 内容：在图书馆选几本好书，下午去附近咖啡馆阅读\n- 地点：市图书馆 + 独立咖啡馆\n- 花费：约80元（咖啡+轻食）\n\n总计：约230元，还剩270元机动预算！"
    },
    3: {
        title: "第 3 关：Prompt万能公式深度解析",
        subtitle: "掌握AI沟通的底层逻辑",
        content: (
            <>
                <h3 style={{ fontSize: '22px', marginBottom: '16px', color: 'var(--color-accent)' }}>💡 现实场景</h3>
                <p className="mb-lg">
                    你已经尝试过几次AI对话了，有时效果不错，有时却不尽人意。问题出在哪？
                    <strong>90%的情况下，是Prompt（指令）的结构不完整。</strong>
                </p>

                <div style={{ background: 'rgba(236, 72, 153, 0.1)', padding: '20px', borderRadius: '12px', marginBottom: '24px', borderLeft: '4px solid #ec4899' }}>
                    <p style={{ fontSize: '16px', lineHeight: '1.8' }}>
                        <strong>核心认知：</strong>Prompt不是随便说几句话，而是一个<strong>结构化的指令系统</strong>。
                        就像建房子需要"地基-框架-装修"，好的Prompt也有固定套路。
                    </p>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>🏗️ 万能公式拆解</h3>
                <div style={{ background: 'rgba(59, 130, 246, 0.08)', padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
                    <div style={{ marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>
                        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px', color: '#3b82f6' }}>🎭 角色定位（Who）</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)', fontSize: '14px', marginBottom: '8px' }}>
                            让AI扮演专业角色，输出质量会提升30%以上！
                        </p>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '6px', fontSize: '13px' }}>
                            ✅ "你是一位资深HR"<br />
                            ✅ "作为一名营养师"<br />
                            ✅ "请以法律顾问的身份"
                        </div>
                    </div>
                    <div style={{ marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>
                        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px', color: '#10b981' }}>🎯 任务目标（What）</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)', fontSize: '14px', marginBottom: '8px' }}>
                            明确说出你要什么成果：总结、生成、翻译、优化...
                        </p>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '6px', fontSize: '13px' }}>
                            ✅ "帮我撰写一封道歉信"<br />
                            ✅ "将这段文字改写成小红书风格"<br />
                            ✅ "提炼这次会议的3个核心要点"
                        </div>
                    </div>
                    <div style={{ marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>
                        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px', color: '#f59e0b' }}>📦 背景素材（Context）</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)', fontSize: '14px', marginBottom: '8px' }}>
                            提供具体的原始材料，让AI理解上下文
                        </p>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '6px', fontSize: '13px' }}>
                            ✅ "基于以下客户反馈：[粘贴内容]"<br />
                            ✅ "这是我的产品介绍：[具体信息]"
                        </div>
                    </div>
                    <div>
                        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px', color: '#ec4899' }}>📐 输出要求（How）</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)', fontSize: '14px', marginBottom: '8px' }}>
                            规定格式、长度、语气、风格
                        </p>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '6px', fontSize: '13px' }}>
                            ✅ "分为3段，每段100字"<br />
                            ✅ "用表格形式呈现"<br />
                            ✅ "语气要正式但不生硬"
                        </div>
                    </div>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>🎓 进阶技巧</h3>
                <ul style={{ marginLeft: '24px', lineHeight: '1.8', color: 'var(--color-text-secondary)' }}>
                    <li><strong>链式思考</strong>：要求AI"先分析，再给建议"，会让答案更靠谱</li>
                    <li><strong>负面约束</strong>：说清楚"不要什么"，比如"不要用专业术语"</li>
                    <li><strong>范例参考</strong>：给AI一个你理想的输出样本作参考</li>
                </ul>
            </>
        ),
        task: "下面是一个完整应用万能公式的例子。运行后，观察AI的输出是否符合你的4项要求。",
        initialPrompt: "【角色】你是一位擅长职场沟通的培训师\n【任务】帮我改写这封邮件，让它更专业且有说服力\n【素材】\n'老板，上次说的那个项目，我觉得预算不够，能不能再加点钱？不然真做不下去了。'\n【要求】\n1. 语气要委婉但坚定\n2. 用数据支撑观点\n3. 提供解决方案\n4. 控制在150字以内",
        targetOutput: "【改写后邮件】\n\n尊敬的领导：\n\n关于XX项目的预算问题，我想向您汇报。经过详细测算，目前预算与实际需求存在约20%的缺口，主要体现在人力成本和第三方服务采购两方面。\n\n为确保项目如期交付，我建议：\n1. 申请追加预算15万元，或\n2. 调整部分功能优先级，分两期实施\n\n期待您的指导意见。\n\n敬礼\n[您的名字]"
    },
    4: {
        title: "第 4 关：让AI扮演不同角色",
        subtitle: "一个AI，千种身份",
        content: (
            <>
                <h3 style={{ fontSize: '22px', marginBottom: '16px', color: 'var(--color-accent)' }}>💡 现实场景</h3>
                <p className="mb-lg">
                    同样是ChatGPT，为什么别人用得那么溜？秘密就在于<strong>角色设定</strong>。
                    让AI扮演"翻译"和让它扮演"资深法律翻译"，输出质量天差地别！
                </p>

                <div style={{ background: 'rgba(236, 72, 153, 0.1)', padding: '20px', borderRadius: '12px', marginBottom: '24px', borderLeft: '4px solid #ec4899' }}>
                    <p style={{ fontSize: '16px', lineHeight: '1.8' }}>
                        <strong>底层原理：</strong>AI的"角色预设"就像给它<strong>装载了专业知识包</strong>。
                        它会自动调用该角色的术语、思维方式和表达习惯。
                    </p>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>🎭 高频实用角色库</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                    <div style={{ background: 'rgba(59, 130, 246, 0.08)', padding: '16px', borderRadius: '10px' }}>
                        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>💼 职场类</div>
                        <ul style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: '1.8', marginLeft: '16px' }}>
                            <li>商务谈判专家</li>
                            <li>人力资源顾问</li>
                            <li>项目管理教练</li>
                        </ul>
                    </div>
                    <div style={{ background: 'rgba(16, 185, 129, 0.08)', padding: '16px', borderRadius: '10px' }}>
                        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>✍️ 创作类</div>
                        <ul style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: '1.8', marginLeft: '16px' }}>
                            <li>小红书文案高手</li>
                            <li>新闻编辑</li>
                            <li>故事创作者</li>
                        </ul>
                    </div>
                    <div style={{ background: 'rgba(245, 158, 11, 0.08)', padding: '16px', borderRadius: '10px' }}>
                        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>📚 知识类</div>
                        <ul style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: '1.8', marginLeft: '16px' }}>
                            <li>5岁小孩都能懂的讲解员</li>
                            <li>知识科普博主</li>
                            <li>学习方法教练</li>
                        </ul>
                    </div>
                    <div style={{ background: 'rgba(236, 72, 153, 0.08)', padding: '16px', borderRadius: '10px' }}>
                        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>💬 沟通类</div>
                        <ul style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: '1.8', marginLeft: '16px' }}>
                            <li>同理心倾听者</li>
                            <li>客服话术专家</li>
                            <li>情绪管理咨询师</li>
                        </ul>
                    </div>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>⚡ 角色设定的3个黄金法则</h3>
                <div style={{ marginBottom: '24px' }}>
                    <div style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '16px', borderRadius: '8px', marginBottom: '12px', borderLeft: '3px solid #3b82f6' }}>
                        <strong>1. 越具体越好</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            ❌ "你是一名老师"<br />
                            ✅ "你是一位有20年经验的高中数学特级教师，擅长用生活案例讲解抽象概念"
                        </p>
                    </div>
                    <div style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '16px', borderRadius: '8px', marginBottom: '12px', borderLeft: '3px solid #10b981' }}>
                        <strong>2. 加上行为指令</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            不只说"是谁"，还要说"怎么做"<br />
                            "你是律师，<strong>请用通俗语言解释法律条文，避免使用拉丁文术语</strong>"
                        </p>
                    </div>
                    <div style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '16px', borderRadius: '8px', borderLeft: '3px solid #f59e0b' }}>
                        <strong>3. 设定输出风格</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            "以资深财务总监的身份，<strong>用Excel表格形式呈现，语气要专业严谨</strong>"
                        </p>
                    </div>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>💎 实战秘籍</h3>
                <p className="mb-lg">
                    同一个问题，让不同角色回答会有惊喜。例如让"产品经理"和"用户体验设计师"分别分析同一个APP，你会看到完全不同的视角！
                </p>
            </>
        ),
        task: "下方的练习会让AI扮演一位'资深营养师'。运行后，尝试修改角色为'健身教练'，对比两种回答的差异！",
        initialPrompt: "【角色】你是一位注册营养师，有15年临床经验\n【任务】为一位久坐办公室、经常加班的30岁职场人设计一日三餐\n【要求】\n1. 考虑工作强度和作息（早7点起，晚8点到家）\n2. 食材要容易买到和准备\n3. 标注大致卡路里\n4. 给出具体菜品建议",
        targetOutput: "【一日健康饮食方案】（针对久坐职场人士）\n\n🌅 早餐（7:30 | 约450卡）\n- 全麦吐司2片 + 水煮蛋1个 + 牛奶250ml\n- 或：燕麦粥 + 坚果10g + 香蕉半根\n💡 重点：补充优质蛋白，为上午提供持续能量\n\n🍱 午餐（12:30 | 约600卡）\n- 糙米饭1碗 + 清蒸鱼/鸡胸肉100g + 时令蔬菜2份\n- 饭后一个苹果\n💡 重点：低脂高蛋白，避免下午困倦\n\n🌙 晚餐（20:30 | 约500卡）\n- 杂粮粥 + 凉拌木耳豆腐 + 少量瘦肉\n- 建议：晚餐清淡，7分饱即可\n💡 重点：晚到家别吃太饱，影响睡眠\n\n📌 加餐建议：下午4点一小把坚果或酸奶，缓解加班饥饿感\n总摄入：约1550卡（适合轻度活动量）"
    },
    6: {
        title: "第 6 关：一键整理会议纪要",
        subtitle: "把杂乱语音变成清晰文档",
        content: (
            <>
                <h3 style={{ fontSize: '22px', marginBottom: '16px', color: 'var(--color-accent)' }}>💡 现实场景</h3>
                <p className="mb-lg">
                    开完会回到工位，老板说："刚才的会议记录整理一下发给大家。"你翻开笔记本，看到一堆潦草的关键词和半句话，头大了。
                    更要命的是，你还得按"讨论事项-决策结果-行动计划"的格式整理...
                </p>

                <div style={{ background: 'rgba(236, 72, 153, 0.1)', padding: '20px', borderRadius: '12px', marginBottom: '24px', borderLeft: '4px solid #ec4899' }}>
                    <p style={{ fontSize: '16px', lineHeight: '1.8' }}>
                        <strong>AI的超能力：</strong>把<strong>非结构化的语音/速记内容</strong>，转化为<strong>结构化的专业文档</strong>。
                        哪怕你的原始记录是"张总说下周要...李经理觉得..."这种流水账，AI也能整理得有条有理！
                    </p>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>📝 会议纪要的3个核心要素</h3>
                <div style={{ background: 'rgba(59, 130, 246, 0.08)', padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
                    <div style={{ marginBottom: '16px' }}>
                        <div style={{ display: 'inline-block', background: 'var(--color-accent)', color: 'white', padding: '4px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>1. 会议背景</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)' }}>
                            时间、地点、参会人员、会议主题 - 这些是纪要的"元信息"
                        </p>
                    </div>
                    <div style={{ marginBottom: '16px' }}>
                        <div style={{ display: 'inline-block', background: 'var(--color-accent)', color: 'white', padding: '4px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>2. 讨论要点</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)' }}>
                            各方观点、分歧点、达成的共识 - 按议题分类，不是按发言顺序！
                        </p>
                    </div>
                    <div>
                        <div style={{ display: 'inline-block', background: 'var(--color-accent)', color: 'white', padding: '4px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>3. 行动计划</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)' }}>
                            谁、什么时候、做什么 - 这是纪要的核心价值，一定要明确！
                        </p>
                    </div>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>⚡ Pro技巧：让AI做"信息萃取"</h3>
                <div style={{ marginBottom: '24px' }}>
                    <div style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '16px', borderRadius: '8px', marginBottom: '12px', borderLeft: '3px solid #3b82f6' }}>
                        <strong>技巧1：指定提取维度</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            告诉AI："从原始记录中提取：讨论的3个核心议题、每个议题的决策结果、后续行动的负责人"
                        </p>
                    </div>
                    <div style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '16px', borderRadius: '8px', marginBottom: '12px', borderLeft: '3px solid #10b981' }}>
                        <strong>技巧2：要求去除冗余</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            "去掉寒暄和题外话，只保留业务相关内容"
                        </p>
                    </div>
                    <div style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '16px', borderRadius: '8px', borderLeft: '3px solid #f59e0b' }}>
                        <strong>技巧3：标准化格式</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            "用markdown的表格格式输出行动计划：任务 | 负责部门 | 截止日期"
                        </p>
                    </div>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>💎 实战建议</h3>
                <p className="mb-lg">
                    会议现场可以用录音转文字工具（如飞书妙记、讯飞听见），会后把文字稿直接丢给AI整理。
                    这比你边听录音边记录要快10倍！
                </p>
            </>
        ),
        task: "下方是一段典型的混乱会议速记。点击运行，看AI如何将它变成结构清晰的会议纪要。",
        initialPrompt: "【角色】你是一位专业的行政助理\n【任务】将以下混乱的会议速记整理成正式的会议纪要\n【原始记录】\n'今天主要讨论Q2的产品规划，张总说要加快进度，不然赶不上618大促。李经理觉得UI还需要优化，现在的设计太丑了。王总监提出能不能先上MVP版本，完整版7月再发。大家讨论了半小时，最后决定：5月20日上线简化版，保证核心功能可用。具体分工是：产品部本周给出需求文档，技术部下周开始开发，预计两周完成。UI这块李经理说找外包公司做。'\n【输出要求】\n1. 包含：会议主题、讨论要点、决策结论、行动计划\n2. 行动计划用表格呈现：任务-负责部门-截止时间\n3. 语气正式专业",
        targetOutput: "【会议纪要】\n\n📅 会议主题：Q2产品规划讨论会\n参会人员：张总、李经理、王总监及相关团队\n\n一、讨论要点\n1. 产品发布时间紧迫，需赶在618大促前上线\n2. 当前UI设计质量不达标，需优化\n3. 完整版功能开发周期与大促时间冲突\n\n二、决策结论\n采用分阶段发布策略：\n- 5月20日上线MVP简化版，保证核心功能可用\n- 7月发布完整版，补充优化功能\n\n三、行动计划\n\n| 任务内容 | 负责部门 | 截止时间 |\n|---------|---------|----------|\n| 输出需求文档 | 产品部 | 本周内 |\n| 技术开发 | 技术部 | 两周内（约5月15日） |\n| UI设计优化 | 外包公司（李经理对接） | 待定 |\n\n四、备注\nUI工作将委托外包公司执行，李经理负责对接沟通。"
    },
    7: {
        title: "第 7 关：建立个人知识库",
        subtitle: "让AI成为你的第二大脑",
        content: (
            <>
                <h3 style={{ fontSize: '22px', marginBottom: '16px', color: 'var(--color-accent)' }}>💡 现实场景</h3>
                <p className="mb-lg">
                    你的工作资料散落在各处：公司文档库、个人笔记、聊天记录、收藏的文章...每次需要找某个信息时，都要翻半天。
                    更糟糕的是，很多知识只在你脑子里，没法分享给同事或接班人。
                </p>

                <div style={{ background: 'rgba(236, 72, 153, 0.1)', padding: '20px', borderRadius: '12px', marginBottom: '24px', borderLeft: '4px solid #ec4899' }}>
                    <p style={{ fontSize: '16px', lineHeight: '1.8' }}>
                        <strong>个人知识库的价值：</strong>把散落的信息<strong>系统化归档</strong>，用AI<strong>智能检索和提炼</strong>。
                        这不是简单的文件夹分类，而是让知识"活"起来，随时为你所用！
                    </p>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>🏗️ 知识库的4个层级</h3>
                <div style={{ background: 'rgba(59, 130, 246, 0.08)', padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
                    <div style={{ marginBottom: '16px' }}>
                        <div style={{ display: 'inline-block', background: '#3b82f6', color: 'white', padding: '4px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>层级1：原始素材</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)', fontSize: '14px' }}>
                            会议记录、项目文档、学习笔记、邮件往来...一切信息的源头
                        </p>
                    </div>
                    <div style={{ marginBottom: '16px' }}>
                        <div style={{ display: 'inline-block', background: '#10b981', color: 'white', padding: '4px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>层级2：结构化整理</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)', fontSize: '14px' }}>
                            用AI提炼关键信息，按"主题-时间-相关人"分类归档
                        </p>
                    </div>
                    <div style={{ marginBottom: '16px' }}>
                        <div style={{ display: 'inline-block', background: '#f59e0b', color: 'white', padding: '4px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>层级3：知识提炼</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)', fontSize: '14px' }}>
                            从多个文档中总结经验、方法论、最佳实践
                        </p>
                    </div>
                    <div>
                        <div style={{ display: 'inline-block', background: '#ec4899', color: 'white', padding: '4px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>层级4：智能应用</div>
                        <p style={{ marginLeft: '8px', color: 'var(--color-text-secondary)', fontSize: '14px' }}>
                            基于知识库，让AI回答问题、生成文档、做决策支持
                        </p>
                    </div>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>⚡ 构建知识库的3步法</h3>
                <div style={{ marginBottom: '24px' }}>
                    <div style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '16px', borderRadius: '8px', marginBottom: '12px', borderLeft: '3px solid #3b82f6' }}>
                        <strong>第1步：建立目录体系</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            按职能分类：客户管理 / 项目经验 / 技术文档 / 行业洞察<br />
                            每个大类下再细分子类别
                        </p>
                    </div>
                    <div style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '16px', borderRadius: '8px', marginBottom: '12px', borderLeft: '3px solid #10b981' }}>
                        <strong>第2步：批量整理存量</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            用AI帮你处理历史文档：<br />
                            "总结这20份项目复盘的共同经验和教训，生成一份方法论文档"
                        </p>
                    </div>
                    <div style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '16px', borderRadius: '8px', borderLeft: '3px solid #f59e0b' }}>
                        <strong>第3步：持续增量更新</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            每周花30分钟，把新学到的东西用AI整理成知识卡片，归档到知识库
                        </p>
                    </div>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>💎 工具推荐</h3>
                <ul style={{ marginLeft: '24px', lineHeight: '1.8', color: 'var(--color-text-secondary)' }}>
                    <li><strong>Notion AI</strong>：适合个人知识管理，AI原生支持</li>
                    <li><strong>飞书多维表格</strong>：适合团队协作和结构化数据</li>
                    <li><strong>Obsidian + AI插件</strong>：适合重度笔记用户，支持本地存储</li>
                </ul>
            </>
        ),
        task: "下方是3份零散的项目经验。让AI帮你提炼成一份通用方法论文档。",
        initialPrompt: "【角色】你是一位项目管理专家\n【任务】基于以下3个项目的经验，提炼一份《项目风险预判清单》\n【素材】\n项目A：因需求频繁变更导致延期2个月\n项目B：测试环境与生产环境差异大，上线后出现严重bug\n项目C：关键人员离职，知识没交接，后续开发困难\n【要求】\n1. 总结出5-8条风险预判要点\n2. 每条包含：风险描述 + 预防措施\n3. 用checklist格式输出",
        targetOutput: "【项目风险预判清单】\n\n✅ **需求管理风险**\n□ 在项目启动前，是否已冻结核心需求？\n□ 是否建立了需求变更评审流程？\n预防措施：设置需求冻结期，变更需走正式流程并评估影响\n\n✅ **环境一致性风险**\n□ 测试环境配置是否与生产环境一致？\n□ 是否进行了生产环境模拟测试？\n预防措施：使用容器化技术保证环境一致，部署前做压力测试\n\n✅ **人员流失风险**\n□ 关键岗位是否有AB角备份？\n□ 核心代码/文档是否有完整注释和wiki？\n预防措施：强制代码review和文档化，关键知识点做视频录屏\n\n✅ **进度把控风险**\n□ 是否设置了里程碑节点和缓冲时间？\n□ 是否有每日/周进度同步机制？\n预防措施：采用敏捷开发，每周review进度并调整优先级\n\n✅ **沟通协作风险**\n□ 各方对项目目标的理解是否一致？\n□ 是否建立了问题升级机制？\n预防措施：项目启动会明确目标，设立项目群快速响应问题"
    },
    8: {
        title: "第 8 关：微调你的数字分身",
        subtitle: "训练一个懂你的专属AI助手",
        content: (
            <>
                <h3 style={{ fontSize: '22px', marginBottom: '16px', color: 'var(--color-accent)' }}>💡 现实场景</h3>
                <p className="mb-lg">
                    你发现通用的ChatGPT虽然强大，但总是需要重复说明背景："我是做XX行业的，公司规模XX，目标用户是..."。
                    能不能有一个AI，<strong>天然就懂你的业务、你的风格、你的需求</strong>？
                </p>

                <div style={{ background: 'rgba(236, 72, 153, 0.1)', padding: '20px', borderRadius: '12px', marginBottom: '24px', borderLeft: '4px solid #ec4899' }}>
                    <p style={{ fontSize: '16px', lineHeight: '1.8' }}>
                        <strong>数字分身的概念：</strong>这是一个<strong>预装了你的知识和风格</strong>的AI。
                        它了解你的工作内容、写作习惯、决策偏好。就像一个随身携带的"迷你版自己"！
                    </p>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>🎯 "数字分身"能做什么？</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                    <div style={{ background: 'rgba(59, 130, 246, 0.08)', padding: '16px', borderRadius: '10px' }}>
                        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>📝 延续你的写作风格</div>
                        <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>
                            学习你过往的邮件、报告，生成"你会写出来"的内容
                        </p>
                    </div>
                    <div style={{ background: 'rgba(16, 185, 129, 0.08)', padding: '16px', borderRadius: '10px' }}>
                        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>💼 替你参加初筛会议</div>
                        <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>
                            基于你的判断标准，初步筛选方案或候选人
                        </p>
                    </div>
                    <div style={{ background: 'rgba(245, 158, 11, 0.08)', padding: '16px', borderRadius: '10px' }}>
                        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>🧠 成为你的思考助手</div>
                        <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>
                            基于你的知识库，快速检索答案或生成见解
                        </p>
                    </div>
                    <div style={{ background: 'rgba(236, 72, 153, 0.08)', padding: '16px', borderRadius: '10px' }}>
                        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>📚 当你的培训导师</div>
                        <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>
                            用你的经验教新人，永久保留你的知识</p>
                    </div>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>⚡ 训练"分身"的4步走</h3>
                <div style={{ marginBottom: '24px' }}>
                    <div style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '16px', borderRadius: '8px', marginBottom: '12px', borderLeft: '3px solid #3b82f6' }}>
                        <strong>Step1：定义身份</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            写一段"自我介绍"：你的职位、专业领域、工作方式、性格特点<br />
                            例："我是一名B2B SaaS产品经理，擅长从用户痛点出发设计功能，注重数据验证，沟通风格直接务实"
                        </p>
                    </div>
                    <div style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '16px', borderRadius: '8px', marginBottom: '12px', borderLeft: '3px solid #10b981' }}>
                        <strong>Step2：喂养知识</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            上传你的历史作品：过往报告、邮件、演讲稿、决策记录...<br />
                            GPTs、Coze这类工具支持直接上传文档作为知识库
                        </p>
                    </div>
                    <div style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '16px', borderRadius: '8px', marginBottom: '12px', borderLeft: '3px solid #f59e0b' }}>
                        <strong>Step3：调教风格</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            设定规则："输出时避免冗长，每段不超过3行" "多用数据，少用形容词"<br />
                            通过多次对话，纠正它的输出直到符合你的习惯
                        </p>
                    </div>
                    <div style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '16px', borderRadius: '8px', borderLeft: '3px solid #ec4899' }}>
                        <strong>Step4：实战优化</strong>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                            用真实任务测试：让它写一封你会写的邮件，做一次你会做的分析<br />
                            不断反馈调整，直到90%的输出你可以直接使用
                        </p>
                    </div>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '16px', marginTop: '32px', color: 'var(--color-accent)' }}>💎 注意事项</h3>
                <div style={{ background: 'rgba(239, 68, 68, 0.08)', padding: '16px', borderRadius: '8px', marginBottom: '12px' }}>
                    <strong>⚠️ 数据安全</strong>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                        不要上传机密文档！使用企业内部的AI工具，或者脱敏后再上传
                    </p>
                </div>
                <div style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '16px', borderRadius: '8px', marginBottom: '12px' }}>
                    <strong>💡 分身不是替代，是增强</strong>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                        AI的输出依然需要你审核和调整，它是你的助手而非全权代理
                    </p>
                </div>
            </>
        ),
        task: "下方示例展示了如何定义一个'数字分身'的身份。点击运行，看看AI如何理解并应用这些设定。",
        initialPrompt: "【我的身份设定】\n我是一名企业培训师，主要服务对象是50人以上的中型企业。我的专业领域是职场沟通和团队协作。\n\n【我的风格特点】\n- 讲解时喜欢用生活化的比喻，避免枯燥的理论\n- 重视实操性，每个观点都配具体案例\n- 语言风格：简洁直接，多用短句，避免长篇大论\n\n【任务】\n现在有个客户咨询：如何处理团队成员之间的沟通障碍？\n请以我的身份和风格回复他们。要求：\n1. 给出3个具体可执行的建议\n2. 每个建议附上一个真实场景案例\n3. 控制在300字以内",
        targetOutput: "【关于团队沟通障碍的3个建议】\n\n**1. 建立'复述确认'机制**\n很多误解源于'我以为你懂了'。\n案例：某公司规定，布置任务后，执行人必须用自己的话复述一遍'我的理解是...'，确认无误再动手。误解率下降70%。\n\n**2. 用'我信息'代替'你指责'**\n别说'你总是拖延'，改成'我担心进度受影响，咱们能商量个计划吗？'\n案例：某团队推行后，冲突型对话减少一半，问题解决效率提升。\n\n**3. 设置定期1对1沟通时间**\n别等问题爆发才谈。每周15分钟闲聊式沟通，很多小隔阂在萌芽期就化解了。\n案例：某销售团队经理坚持每周五下午茶时间，员工满意度从60分升到85分。\n\n核心：沟通不是天赋，是可训练的技能。从制度入手，比讲大道理管用！"
    }
};

export function Lesson() {
    const { id } = useParams();
    const navigate = useNavigate();
    // Map lesson 5 to lesson 1 (they are the same content)
    const lessonId = id === '5' ? '1' : id;
    const lesson = lessons[lessonId] || lessons[1];

    // Track completion
    const [isCompleted, setIsCompleted] = useState(() => {
        const completed = JSON.parse(localStorage.getItem('completedLessons') || '[]');
        return completed.includes(parseInt(id));
    });

    const handleComplete = () => {
        const completed = JSON.parse(localStorage.getItem('completedLessons') || '[]');
        if (!completed.includes(parseInt(id))) {
            completed.push(parseInt(id));
            localStorage.setItem('completedLessons', JSON.stringify(completed));
            setIsCompleted(true);

            // Show success message
            alert(`🎉 恭喜完成课程${id}：${lesson.title}！`);

            // Navigate to curriculum after a short delay
            setTimeout(() => navigate('/curriculum'), 500);
        }
    };

    return (
        <div className="lesson page" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <header style={{ borderBottom: '1px solid var(--color-bg-secondary)', padding: '20px', background: 'var(--color-bg-secondary)' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Link to="/curriculum" style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>← 返回学习路径</Link>
                    <span style={{ fontWeight: 600 }}>{lesson.title}</span>
                    <div style={{ width: '80px' }}></div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container" style={{ padding: '40px 20px', maxWidth: '900px' }}>
                <div className="text-content" style={{ marginBottom: '60px' }}>
                    <h1 style={{ fontSize: '36px', marginBottom: '16px', fontWeight: 700 }}>{lesson.subtitle}</h1>
                    <div style={{ fontSize: '17px', lineHeight: '1.8', color: 'var(--color-text-secondary)' }}>
                        {lesson.content}
                    </div>
                </div>

                <div className="practice-section" style={{
                    background: 'var(--color-bg-secondary)',
                    padding: '40px',
                    borderRadius: '24px',
                    border: '1px solid var(--color-bg-tertiary)',
                    boxShadow: 'var(--shadow-md)'
                }}>
                    <h2 style={{ fontSize: '26px', marginBottom: '12px', fontWeight: 600 }}>💪 实战演练</h2>
                    <p style={{ marginBottom: '28px', color: 'var(--color-text-secondary)', fontSize: '16px' }}>{lesson.task}</p>

                    <PromptPlayground
                        initialPrompt={lesson.initialPrompt}
                        targetOutput={lesson.targetOutput}
                    />

                    {/* Complete Button */}
                    <div style={{ marginTop: '32px', textAlign: 'center' }}>
                        <button
                            onClick={handleComplete}
                            disabled={isCompleted}
                            style={{
                                background: isCompleted ? 'rgba(16, 185, 129, 0.2)' : 'var(--color-accent)',
                                color: isCompleted ? '#10b981' : 'white',
                                padding: '16px 48px',
                                borderRadius: 'var(--radius-md)',
                                fontWeight: 600,
                                fontSize: '16px',
                                cursor: isCompleted ? 'not-allowed' : 'pointer',
                                border: isCompleted ? '2px solid #10b981' : 'none',
                                transition: 'all 0.3s',
                                opacity: isCompleted ? 0.8 : 1
                            }}
                        >
                            {isCompleted ? '✓ 已完成' : '标记为已完成'}
                        </button>
                        {isCompleted && (
                            <p style={{ marginTop: '12px', color: 'var(--color-text-secondary)', fontSize: '14px' }}>
                                太棒了！继续前往下一课 →
                            </p>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
