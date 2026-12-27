# fx
Calculus Mate：面向经管类学生的高数复习工具，整理历年真题、知识点与公式，并支持练习和错题复习。


## Calculus Mate

经管类高等数学复习网站，提供历年题分类、公式与知识点复习、图片/文字拍题、练习、错题本和冲刺记录。

## 本地运行

需要 Node.js 18.17 或更新版本。

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。生产构建可运行 `npm run build`，然后 `npm run start`。

## 配置 AI

复制 `.env.example` 为 `.env.local`，填写 OpenAI 兼容的服务端配置：

```env
LLM_API_KEY=你的密钥
LLM_BASE_URL=https://api.openai.com/v1
LLM_MODEL=gpt-4o-mini
```

密钥只在 `app/api/solve/route.ts` 服务端读取。未设置密钥时，网站使用带有“演示模式”标记的固定示例解析，不会冒充识别或解答用户输入。图片在浏览器缩小后发送给所配置的模型服务。

## 历年试卷整理

页面“历年真题分类”基于用户提供的 15 份 PDF 压缩包建立。当前可提取 10 份 PDF 的文本并整理出章节、知识点、题型及部分例题；另外 5 份为扫描图或公式内容未能可靠提取。原卷 OCR 不完整的题目在页面标为“待核验”，不会给出确定答案。归档数据位于 `app/data/exam-bank.ts`，可继续逐题补充、校对。

## 数据存储

练习次数、知识点掌握标记、错题、模拟轮次和练习状态保存在浏览器 localStorage。清理浏览器站点数据会删除这些记录。

## GitHub Pages 静态发布

仓库包含 `.github/workflows/pages.yml`。将项目推送到 GitHub 的 `main` 分支后，Actions 会构建并发布静态站点；静态版保留复习交互，拍题在没有后端时会显示有标记的演示解析。`scripts/build-static.sh` 会在构建期间暂时移开 API route，完成后恢复。真实 AI 需要独立的 HTTPS 后端。
