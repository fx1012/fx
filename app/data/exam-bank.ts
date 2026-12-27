export type ExamItem = { id: string; year: string; paper: string; chapter: string; topic: string; type: string; difficulty: string; prompt: string; answer: string; note: string; verified: boolean };

// Curated from text-readable answer papers in the supplied archive. Scanned-only
// PDFs are listed as unclassified until their questions can be read reliably.
export const archivePapers = [
  { year: '2017–2018', course: '微积分 1（经管）', readable: true },
  { year: '2018–2019', course: '微积分 1（经管）', readable: true },
  { year: '2018–2019', course: '微积分 2（经管）', readable: true },
  { year: '2019–2020', course: '微积分 1（经管）', readable: true },
  { year: '2020–2021', course: '微积分 1（经管）', readable: true },
  { year: '2020–2021', course: '微积分 2（经管）', readable: true },
  { year: '2020–2021', course: '春季试卷 A', readable: false },
  { year: '2022–2023', course: '微积分 1（经管）', readable: true },
  { year: '2023–2024', course: '微积分 1（经管）', readable: true },
  { year: '2023–2024', course: '微积分 2（经管）', readable: true },
  { year: '2023（文件名标注）', course: '微积分 3（经管）', readable: false },
  { year: '2024–2025', course: '微积分 1（经管）', readable: false },
  { year: '2024–2025', course: '微积分 3（经管）', readable: false },
  { year: '2025–2026', course: '高等数学 B（1）A 卷', readable: false },
  { year: '2025–2026', course: '高等数学 B（1）缓考/补考', readable: true },
];

export const examItems: ExamItem[] = [
 {id:'e1',year:'2025–2026',paper:'高等数学 B（1）缓考/补考',chapter:'微分方程',topic:'伯努利方程换元',type:'选择题',difficulty:'基础',prompt:'对伯努利方程 y′+py=q/y 作换元 u=y²，方程如何化为线性方程？',answer:'u′+2pu=2q',note:'两边乘 2y；由 u′=2yy′ 得 u′+2py²=2q，再用 u=y² 整理。',verified:true},
 {id:'e2',year:'2025–2026',paper:'高等数学 B（1）缓考/补考',chapter:'导数与微分',topic:'复合函数高阶导数',type:'填空题',difficulty:'基础',prompt:'设 f(x)=ln|2x|，求 f⁽⁴⁾(1)。',answer:'−6',note:'常数因子 2 不影响对数函数的高阶导数：f′=1/x，f″=−1/x²，f‴=2/x³，f⁽⁴⁾=−6/x⁴，因此 f⁽⁴⁾(1)=−6。',verified:true},
 {id:'e3',year:'2025–2026',paper:'高等数学 B（1）缓考/补考',chapter:'不定积分',topic:'由导数关系反求原函数',type:'填空题',difficulty:'基础',prompt:'已知 f′(2026x)=2x，求 f(x)。',answer:'2026x²+C',note:'令 t=2026x，则 f′(t)=t/1013；对 t 积分并代回 x 得 x²? 原卷 OCR 变量/系数可能丢失，原题和答案需对照 PDF 图片。此条暂列待核验。',verified:false},
 {id:'e4',year:'2025–2026',paper:'高等数学 B（1）缓考/补考',chapter:'函数、极限与连续',topic:'同阶无穷小',type:'填空题',difficulty:'中等',prompt:'当 x→0 时，tan x−sin x 与 e^{xᵃ}−1 是同阶无穷小，求 a。',answer:'3',note:'tan x−sin x=x³/2+o(x³)，而 e^{xᵃ}−1=xᵃ+o(xᵃ)，同阶要求 a=3。',verified:true},
 {id:'e5',year:'2019–2020',paper:'微积分 1（经管）A 卷',chapter:'导数与微分',topic:'参数方程切线与法线',type:'选择/计算',difficulty:'中等',prompt:'由参数方程确定曲线，求指定参数处切线或法线斜率。',answer:'按 dy/dx=(dy/dt)/(dx/dt) 计算；法线斜率为切线斜率的负倒数（斜率为 0 时单独判断）。',note:'先对 x(t)、y(t) 分别求导，再取比值。需核对题目指定参数点。',verified:true},
 {id:'e6',year:'2023–2024',paper:'微积分 1（经管）A 卷',chapter:'微分中值定理',topic:'隐函数与极限',type:'综合计算',difficulty:'提高',prompt:'隐函数由 cos(xy)+ln y−x=1 确定，结合指定点的函数值与导数条件求极限。',answer:'原卷具体极限表达式需看公式图像，暂不展示答案。',note:'先对隐式方程求导取得 f′，再使用已知点条件展开极限；原 PDF 公式文本提取不完整。',verified:false},
 {id:'e7',year:'2020–2021',paper:'微积分 2（经管类）A 卷',chapter:'多元函数微分学',topic:'梯度与方向导数',type:'选择/填空',difficulty:'基础',prompt:'求 z=x²+y² 在 (1,1) 处的最大方向导数。',answer:'|∇z(1,1)|=2√2',note:'梯度为 (2x,2y)，最大方向导数等于梯度模；方向为梯度方向。',verified:true},
 {id:'e8',year:'2020–2021',paper:'微积分 2（经管类）A 卷',chapter:'二重积分',topic:'区域对称性',type:'填空/计算',difficulty:'基础',prompt:'若 D 关于 x=y 对称，计算 ∬D (x−y) dxdy。',answer:'0',note:'交换 x 与 y 后区域不变、被积函数变号，所以积分等于其相反数，只能为 0。',verified:true},
 {id:'e9',year:'2023–2024',paper:'微积分 2 A 卷',chapter:'二重积分',topic:'交换积分次序',type:'选择/计算',difficulty:'中等',prompt:'将 ∫₀¹dx∫₀ˣf(x,y)dy + ∫₁²dx∫₀²⁻ˣf(x,y)dy 改写为先对 x 积分。',answer:'∫₀¹dy∫ᵧ²⁻ʸf(x,y)dx',note:'第一块区域为 0≤y≤x≤1；第二块为 1≤x≤2、0≤y≤2−x。固定 y∈[0,1] 后，x 从 y 到 2−y。',verified:true},
 {id:'e10',year:'2023–2024',paper:'微积分 2 A 卷',chapter:'多元函数微分学',topic:'曲面切平面',type:'计算题',difficulty:'中等',prompt:'求曲面 z=x+sin(xy) 在 (0,0,0) 处的切平面方程。',answer:'z=x',note:'f_x=1+y cos(xy)，f_y=x cos(xy)。在原点为 1、0；切平面 z=f(0,0)+f_x(0,0)x+f_y(0,0)y=x。',verified:true},
];

export const topicGroups = [
 { chapter:'函数、极限与连续', topics:['数列与函数极限','等价无穷小与极限计算','连续、间断点分类','渐近线'], types:['选择题','填空题','极限计算'] },
 { chapter:'导数与微分', topics:['导数定义与可导性','复合/隐函数/参数方程求导','高阶导数','微分与近似'], types:['选择题','填空题','计算题'] },
 { chapter:'微分中值定理', topics:['罗尔定理与拉格朗日中值定理','单调性、极值与凹凸性','函数零点与证明'], types:['选择题','证明题','综合题'] },
 { chapter:'不定积分', topics:['基本积分与换元','分部积分','由导数反求函数'], types:['选择题','计算题'] },
 { chapter:'定积分及其应用', topics:['定积分计算','面积与旋转体体积','经济应用：成本与平均成本'], types:['计算题','应用题'] },
 { chapter:'微分方程', topics:['一阶线性方程','伯努利方程','可分离变量方程'], types:['选择题','求通解'] },
 { chapter:'多元函数微分学', topics:['偏导数与全微分','复合函数求导','梯度与方向导数','曲面切平面'], types:['选择题','计算题'] },
 { chapter:'二重/三重积分', topics:['交换积分次序','区域对称性','极坐标换元','三重积分与柱坐标'], types:['选择题','计算题'] },
 { chapter:'曲线曲面积分与空间几何', topics:['曲线积分','曲面积分','向量与平面/直线','曲面面积'], types:['选择题','计算题'] },
 { chapter:'无穷级数', topics:['数项级数敛散性','幂级数','泰勒展开'], types:['选择题','填空题','判敛题'] },
];
