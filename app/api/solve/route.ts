import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export async function POST(req: Request) {
  const { question, image } = await req.json();
  if ((!question || !String(question).trim()) && !image) return NextResponse.json({ error: '请先输入或上传题目。' }, { status: 400 });
  const key = process.env.LLM_API_KEY;
  if (!key) return NextResponse.json({ mode: 'mock', answer: demoAnswer(String(question || '图片中的题目（演示识别）')) });
  const base = (process.env.LLM_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
  const userContent: any[] = [{ type: 'text', text: `请按以下栏目用中文严谨分析题目，输出 Markdown：题目识别、考查知识点、解题思路、涉及公式及适用条件、详细解题步骤、最终答案、易错点总结、同类题训练。先核验条件，不清楚时明确标记待核验，禁止编造推导。\n题目：${question || '请识别图片题目'}` }];
  if (image) userContent.push({ type: 'image_url', image_url: { url: image } });
  const response = await fetch(`${base}/chat/completions`, { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: process.env.LLM_MODEL || 'gpt-4o-mini', messages: [{ role: 'user', content: userContent }], temperature: 0.2 }) });
  if (!response.ok) return NextResponse.json({ error: `模型服务返回 ${response.status}，请检查服务地址、模型名和密钥。` }, { status: 502 });
  const payload = await response.json();
  return NextResponse.json({ mode: 'ai', answer: payload.choices?.[0]?.message?.content || '模型没有返回解析，请重试。' });
}

function demoAnswer(question: string) {
  const recognized = question.includes('lim') || question.includes('极限') ? question : '演示题：求函数 f(x)=x² 在 x=2 处的导数。';
  return `> 演示模式：以下是固定示例解析，不代表系统已识别你输入的题目。配置服务端模型后可获得针对题目的分析。\n\n### 【题目识别】\n${recognized}\n\n### 【考查知识点】\n导数定义、幂函数求导。难度：基础。\n\n### 【解题思路】\n先判断目标是求某点导数，再用幂函数求导法则；可用导数定义作核验。\n\n### 【涉及公式及适用条件】\n若 f(x)=xⁿ（n 为常数），则 f'(x)=nxⁿ⁻¹，定义域内成立。\n\n### 【详细解题步骤】\n1. 对 f(x)=x² 求导，得到 f'(x)=2x。\n2. 代入 x=2，得到 f'(2)=4。\n3. 核验：差商 [((2+h)²−4)/h]=4+h，h→0 时为 4。\n\n### 【最终答案】\nf'(2)=4。\n\n### 【易错点总结】\n求导后再代入点；不要把函数值 f(2)=4 与导数 f'(2)=4 混为同一概念。\n\n### 【同类题训练】\n求 g(x)=x³ 在 x=1 处的导数，并用导数定义核验。`;
}
