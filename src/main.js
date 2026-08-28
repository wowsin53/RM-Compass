import './styles.css'

const groups = [
  { key:'algorithm', name:'算法组', short:'视觉与智能', desc:'让机器人看见、理解并自主行动。', detail:'负责机器人的视觉识别、自动瞄准、目标检测、定位导航、SLAM、自主决策以及相关上位机软件开发。', tags:['计算机视觉','ROS / SLAM','程序调试'], skills:['C / C++ 与 Python','Linux 与 ROS','图像处理与计算机视觉','SLAM 与自动导航','数学、算法与程序调试'], traits:['喜欢逻辑分析和解决抽象问题','愿意长时间阅读代码并定位程序错误','对自动驾驶、人工智能和视觉识别感兴趣','能接受短时间内看不到明显成果','喜欢通过数据、代码和实验寻找原因'], color:'#5b8cff', roadmap:['C/C++ 或 Python 基础','Linux 基础命令','数据结构与调试思维','OpenCV 入门','ROS 与视觉导航基础'] },
  { key:'control', name:'电控组', short:'控制与嵌入式', desc:'把代码、电路和真实机器连接起来。', detail:'负责为机器人编写嵌入式控制程序，控制底盘、云台、机械机构、发射机构和传感器，同时搭建、调试与维护整车电气系统。', tags:['STM32','电机控制','整车调试'], skills:['C 语言与 STM32','嵌入式开发与 PID 控制','CAN、UART、SPI 等通信','电机控制与电路设计','焊接、仪器和整车排障'], traits:['喜欢让真实设备按照自己的代码运行','对电路、传感器和电机控制感兴趣','愿意反复调试参数并检查线路','做事细致，重视接线和供电安全','喜欢软硬件结合的工作'], color:'#43e4ff', roadmap:['C 语言基础','基础电路知识','STM32 与常用外设','CAN 通信','电机控制与 PID','万用表、示波器使用'] },
  { key:'mechanical', name:'机械组', short:'结构与制造', desc:'把创意变成可靠、可装配的实体。', detail:'负责机器人的结构设计、零件加工、装配、维护和机构优化，是机器人实体结构的主要研发组别。', tags:['三维建模','加工装配','结构优化'], skills:['SolidWorks 等三维设计软件','机械结构设计与工程制图','材料与力学基础','3D 打印和基础加工工具','零件装配、测试与结构优化'], traits:['喜欢拆装、制作和研究物体结构','空间想象能力较强','愿意学习三维建模','喜欢把想法变成可触摸的实体','重视尺寸、强度和可靠性'], color:'#45d6a7', roadmap:['工程制图基础','SolidWorks 基础','常见机械结构','材料与力学基础','3D 打印与基础加工','装配和尺寸测量'] },
  { key:'operations', name:'运营组', short:'品牌与协作', desc:'让技术成果被看见，让团队稳定运转。', detail:'负责战队宣传、品牌建设、活动组织、物资与财务管理、商务合作以及实验室日常运营，是团队稳定运转的重要支撑。', tags:['内容创作','活动策划','团队运营'], skills:['摄影与视频剪辑','文案、海报与视觉设计','新媒体运营和招新宣传','活动策划与人员协调','物资、财务和商务合作'], traits:['喜欢与人交流并组织活动','对拍摄、剪辑、写作或设计感兴趣','做事有条理，善于管理信息','愿意承担不显眼但重要的工作','希望帮助技术成果被更多人了解'], color:'#f6b35c', roadmap:['文案写作','摄影与视频剪辑','海报设计','新媒体运营','活动策划','物资和财务管理'] },
  { key:'operator', name:'操作手组', short:'竞技与执行', desc:'今年新设的竞技执行方向，在赛场压力下把机器人能力发挥到极致。', detail:'负责赛场上的机器人操控、瞄准射击、机动走位、团队配合、战术执行和实战反馈，连接机器人研发成果与比赛胜负。', tags:['操控训练','战术配合','比赛复盘'], skills:['手柄与键鼠操控','机器人驾驶、瞄准和走位','战术配合与模拟对抗','比赛录像复盘','故障反馈与跨组沟通'], traits:['反应速度较快并喜欢竞技对抗','能够长时间重复训练','在压力环境下保持冷静','愿意接受复盘和纠正操作习惯','团队意识和执行力较强'], color:'#ef6e8a', isNew:true, roadmap:['基础操控训练','瞄准和走位训练','兵种规则学习','比赛录像复盘','团队战术配合','机器人故障反馈方法'] }
]

const questionBank = [
  ['面对一个复杂装置，我会先弄清它背后的运行规律。',[3,1,0,0,0],'兴趣倾向'],
  ['看到机器人稳定完成动作，会让我很想知道它是如何被控制的。',[1,3,0,0,0],'兴趣倾向'],
  ['我享受把零散零件组合成一个能工作的实体。',[0,1,3,0,0],'兴趣倾向'],
  ['我愿意把团队成果整理成别人容易理解的故事。',[0,0,0,3,0],'兴趣倾向'],
  ['我对竞技、走位和临场策略有天然兴趣。',[0,0,0,0,3],'兴趣倾向'],
  ['比起很快看到结果，我能接受先投入很久再迎来突破。',[3,2,1,0,1],'行为倾向'],
  ['设备没有按预期工作时，我愿意一项项排除可能原因。',[2,3,2,0,1],'行为倾向'],
  ['动手制作时，我会自然关注尺寸、连接是否牢固。',[0,2,3,0,0],'行为倾向'],
  ['多人任务中，我常会主动梳理信息和安排节奏。',[0,0,0,3,1],'行为倾向'],
  ['出现突发情况时，我通常能保持冷静并快速执行。',[0,1,0,1,3],'行为倾向'],
  ['我喜欢从数据、记录或现象中寻找隐藏规律。',[3,2,0,0,0],'工作方式'],
  ['让我反复调整一个参数直到效果稳定，我不会觉得无聊。',[2,3,1,0,1],'工作方式'],
  ['比起只讨论想法，我更想做出能拿在手里的东西。',[0,1,3,0,0],'工作方式'],
  ['我在意一场活动是否让每个人都清楚目标和分工。',[0,0,0,3,1],'工作方式'],
  ['我愿意为了形成肌肉记忆，重复练习相同动作。',[0,1,1,0,3],'工作方式'],
  ['阅读较长的说明、代码或资料时，我能持续专注。',[3,2,0,1,0],'耐心与抗压'],
  ['线路很多且问题交织时，我仍愿意从供电和连接逐步检查。',[1,3,1,0,0],'耐心与抗压'],
  ['第一次做出的结构不合适，我愿意返工并重新装配。',[0,1,3,0,0],'耐心与抗压'],
  ['活动临时出现人员或物资变化时，我能迅速重新协调。',[0,0,0,3,1],'耐心与抗压'],
  ['比赛失误后，我能尽快稳定情绪并投入下一轮。',[0,0,0,1,3],'耐心与抗压'],
  ['我愿意从零开始学习编程，即使初期只能做很小的练习。',[3,2,0,0,0],'学习意愿'],
  ['我愿意学习使用万用表、电烙铁并遵守用电安全。',[0,3,1,0,0],'学习意愿'],
  ['我愿意学习三维建模和基础加工工具。',[0,0,3,0,0],'学习意愿'],
  ['我愿意练习摄影、剪辑、文案或视觉设计。',[0,0,0,3,0],'学习意愿'],
  ['我愿意接受录像复盘，让队友指出我的操作问题。',[0,0,0,1,3],'学习意愿'],
  ['我更享受解决抽象问题，而不是立即操作实物。',[3,1,-1,0,0],'工作方式'],
  ['软硬件需要配合时，我愿意在代码和设备之间来回验证。',[1,3,1,0,0],'工作方式'],
  ['看到一个机械结构，我常会想象它内部如何运动。',[0,1,3,0,0],'兴趣倾向'],
  ['我愿意承担物资统计、报名登记等不显眼但重要的工作。',[0,0,0,3,0],'团队协作'],
  ['团队已确定战术后，我能严格执行并及时反馈异常。',[0,0,0,1,3],'团队协作'],
  ['只要短时间没有明显成果，我通常就会失去兴趣。',[3,2,2,0,1],'一致性检查',true],
  ['我不太愿意把自己的进展和问题讲给队友听。',[1,1,1,3,2],'一致性检查',true],
  ['遇到陌生工具时，我会先了解规范，再动手尝试。',[1,2,3,1,0],'行为倾向'],
  ['我喜欢观察他人如何使用产品，并整理可以改进的体验。',[1,1,1,2,3],'行为倾向'],
  ['我愿意在大赛临近时投入额外时间完成团队目标。',[1,2,2,2,3],'投入意愿'],
  ['如果任务需要，我愿意在主要方向之外学习相邻知识。',[2,2,2,2,2],'学习意愿'],
  ['我做过的小项目，即使失败也会想知道失败的具体原因。',[3,3,2,0,1],'行为倾向'],
  ['我更愿意通过组织沟通，让不同专长的人顺利合作。',[0,0,0,3,1],'团队协作'],
  ['高压环境会让我完全无法接收队友的指令。',[0,0,0,1,3],'一致性检查',true],
  ['过去没有接触过某个领域，并不会阻止我认真尝试。',[2,2,2,2,2],'基础与成长']
]

// 20 题精简版：兴趣 5、行为与工作方式 8、学习意愿 5、一致性检查 2。
const selectedQuestionIndexes=[0,1,2,3,4,5,6,8,9,10,12,14,17,20,21,22,23,24,30,38]
const questions = selectedQuestionIndexes.map(index=>questionBank[index]).map((q,i)=>({ id:i+1, text:q[0], weights:q[1], category:q[2], reverse:!!q[3] }))
const scale = ['非常不符合','比较不符合','不确定','比较符合','非常符合']
const saved = JSON.parse(localStorage.getItem('rm-compass-progress') || '{}')
const savedAnswers=Object.fromEntries(Object.entries(saved.answers||{}).filter(([id])=>Number(id)<=questions.length))
const routeMap={'#/directions':'directions','#/method':'method','#/about':'about'}
function routeFromHash(hash){
  const key=hash.match(/^#\/directions\/([a-z]+)$/)?.[1]
  if(key&&groups.some(group=>group.key===key))return `group:${key}`
  return routeMap[hash] || (hash==='#home'?'home':'home')
}
const state = { view:routeFromHash(location.hash), index:Math.min(Number(saved.index)||0,questions.length-1), answers:savedAnswers, scores:null }
let questionEntryDirection='right',carouselCleanup=()=>{}

function save(){ localStorage.setItem('rm-compass-progress', JSON.stringify({index:state.index,answers:state.answers})) }
function go(view){ state.view=view; if(['home','directions','method','about'].includes(view)) history.pushState(null,'',view==='home'?'#home':`#/${view}`); window.scrollTo({top:0}); render() }
function start(){ state.index=Object.keys(state.answers).length === questions.length ? 0 : (saved.index || 0); go('test') }

function calculate(){
  const totals = [0,0,0,0,0], limits=[0,0,0,0,0]
  questions.forEach(q=>{
    let v=(state.answers[q.id] ?? 3)-3
    if(q.reverse) v=-v
    q.weights.forEach((w,i)=>{ totals[i]+=v*w; limits[i]+=Math.abs(w)*2 })
  })
  const scores=totals.map((v,i)=>Math.max(18,Math.min(98,Math.round(50+(v/limits[i])*48))))
  const consistency=questions.filter(q=>q.reverse).map(q=>state.answers[q.id] ?? 3)
  const reliability=consistency.filter(v=>v>=4).length>=2?'一般':'良好'
  const result={scores,reliability,ranking:scores.map((s,i)=>({s,i})).sort((a,b)=>b.s-a.s),completedAt:new Date().toISOString()}
  localStorage.setItem('rm-compass-latest-result',JSON.stringify(result))
  return result
}

function resultText(r){
  const first=r.ranking[0], second=r.ranking[1]
  const analysis=fitAnalysis(first.i)
  return [
    'RM Compass · RoboMaster 方向评估报告',
    `完成时间：${new Date(r.completedAt || Date.now()).toLocaleString('zh-CN')}`,
    '',
    `最推荐：${groups[first.i].name}（${first.s} 分）`,
    `第二推荐：${groups[second.i].name}（${second.s} 分）`,
    '',
    '五组适配度：',
    ...r.ranking.map(x=>`- ${groups[x.i].name}：${x.s} 分`),
    '',
    `推荐依据：${reasonFor(first.i)}`,
    `为什么适合：${analysis.lead}`,
    ...analysis.points.map(point=>`- ${point}`),
    `成长建议：${challengeFor(first.i)}`,
    '',
    `${groups[first.i].name}介绍：${groups[first.i].detail}`,
    `${groups[second.i].name}介绍：${groups[second.i].detail}`,
    '',
    '本结果只用于了解兴趣和可能的发展方向，不代表最终分组。零基础不是限制，热爱、投入和持续学习才是起点。'
  ].join('\n')
}

function radarSvg(){
  const pts='160,28 286,120 238,270 82,270 34,120'
  return `<svg viewBox="0 0 320 310" aria-hidden="true">
    <polygon points="${pts}" fill="rgba(67,228,255,.035)" stroke="rgba(67,228,255,.32)" />
    <polygon points="160,66 246,129 213,232 107,232 74,129" fill="none" stroke="rgba(67,228,255,.14)" />
    <polygon points="160,105 207,139 189,195 131,195 113,139" fill="none" stroke="rgba(67,228,255,.11)" />
    <path d="M160 28V270M34 120l204 150M286 120L82 270M34 120l252 0M82 270l204-150" stroke="rgba(67,228,255,.1)" />
    <polygon points="160,67 239,132 205,226 109,215 77,133" fill="rgba(67,228,255,.13)" stroke="#43e4ff" stroke-width="2" />
  </svg>`
}

function siteHeader(active='',hideNav=false){
  return `<header class="shell nav ${hideNav?'brand-only':''}">
    <a class="brand" href="#home"><span class="brand-mark"></span> RM COMPASS</a>
    ${hideNav?'':`<nav class="nav-links"><a class="${active==='directions'?'active':''}" href="#/directions">方向图谱</a><a class="${active==='method'?'active':''}" href="#/method">如何评估</a><a class="${active==='about'?'active':''}" href="#/about">关于 GIRT</a></nav>
    <button class="mobile-menu" data-action="menu" aria-label="打开导航">导航</button>`}
  </header>`
}

const siteFooter=()=>`<footer class="shell footer"><span>© 2026 GIRT · RM Compass</span><span>结果仅作方向探索参考，不代表最终分组</span></footer>`

function home(){ return `<div class="home-entry">
  ${siteHeader('',true)}
  <main>
    <section class="shell home-video" aria-labelledby="home-video-title">
      <div class="video-heading">
        <div>
          <span class="kicker">GIRT · Match Highlight</span>
          <h2 id="home-video-title">GIRT · 不熄灭的野火</h2>
        </div>
        <a class="video-source" href="https://www.bilibili.com/video/BV1rV41137HV/" target="_blank" rel="noopener noreferrer">前往 Bilibili 观看 ↗</a>
      </div>
      <div class="video-frame">
        <iframe src="https://player.bilibili.com/player.html?bvid=BV1rV41137HV&p=1&qn=64&quality=64&danmaku=0&autoplay=1&muted=0&volume=0.5" title="赛场混剪 GIRT 不熄灭的野火，点亮天地四合" loading="eager" scrolling="no" frameborder="0" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </section>
    <section class="shell hero">
      <div>
        <div class="eyebrow">GIRT · RoboMaster Direction Assessment</div>
        <h1>从兴趣出发，找到属于你的 <span>RoboMaster</span> 方向。</h1>
        <p class="hero-copy"><strong>零基础不是限制，热爱、投入和持续学习才是起点。</strong><br>用约 5–7 分钟认识自己的兴趣与工作方式，探索算法、电控、机械、运营和操作手五个方向。</p>
        <div class="hero-actions"><button class="primary" data-action="start">开始方向评估 →</button></div>
        <div class="privacy-note"><span>✓</span> 无需登录 · 本地计算 · 答题数据不会上传</div>
        <div class="facts"><div class="fact"><strong>20</strong><span>多维度题目</span></div><div class="fact"><strong>5</strong><span>成长方向</span></div><div class="fact"><strong>≈6 min</strong><span>完成评估</span></div></div>
      </div>
      <div class="radar-wrap"><div class="orbit one"></div><div class="orbit two"></div><div class="radar-card">${radarSvg()}<span class="radar-label rl1">算法</span><span class="radar-label rl2">电控</span><span class="radar-label rl3">机械</span><span class="radar-label rl4">运营</span><span class="radar-label rl5">操作手</span></div></div>
    </section>
    <section class="shell home-shortcuts" aria-label="RM Compass 功能导航">
      <a class="home-shortcut" href="#/directions"><span>01</span><div><strong>方向图谱</strong><small>认识五个组别与成长路径</small></div><i>→</i></a>
      <a class="home-shortcut" href="#/method"><span>02</span><div><strong>如何评估</strong><small>了解题目维度与评分方式</small></div><i>→</i></a>
      <a class="home-shortcut" href="#/about"><span>03</span><div><strong>关于 GIRT</strong><small>走近机器人创新实验室</small></div><i>→</i></a>
    </section>
  </main>
  ${siteFooter()}</div>` }

function directionsPage(){ return `${siteHeader('directions')}<main class="subpage"><section class="shell page-hero"><span class="kicker">Five Directions</span><h1>五条路径，<span>同一个赛场</span></h1><p>没有“更高级”的组别。每个方向都用不同方式，把机器人的能力变成比赛中的胜利。</p></section><section class="shell section compact"><div class="team-grid detail">${groups.map((g,i)=>`<a class="team-card team-card-link" href="#/directions/${g.key}" aria-label="查看${g.name}详细介绍"><div class="team-top"><span class="team-num">0${i+1}</span>${g.isNew?'<span class="new-badge">今年新设</span>':''}</div><h3>${g.name}</h3><strong>${g.short}</strong><p>${g.desc}</p><div class="team-tags">${g.tags.map(t=>`<span>${t}</span>`).join('')}</div><span class="card-more">查看详细介绍 →</span></a>`).join('')}</div><div class="sub-cta"><p>不确定哪条路径更适合你？让兴趣和行为倾向给你一个参考。</p><button class="primary" data-action="start">开始方向评估 →</button></div></section></main>${siteFooter()}` }

function groupPage(key){
  const group=groups.find(item=>item.key===key) || groups[0]
  const index=groups.indexOf(group)+1
  return `${siteHeader('directions')}<main class="subpage group-page"><section class="shell group-hero"><a class="back-link" href="#/directions">← 返回方向图谱</a><div class="group-index">0${index}</div><div><div class="group-label">${group.isNew?'<span class="new-badge">今年新设</span>':''}<span>${group.short}</span></div><h1>${group.name}</h1><p>${group.detail}</p></div></section><section class="shell group-detail-grid"><article class="group-panel"><span class="kicker">What You Will Learn</span><h2>你可能会接触</h2><ul>${group.skills.map(item=>`<li>${item}</li>`).join('')}</ul></article><article class="group-panel"><span class="kicker">Who Fits Here</span><h2>适合的特征</h2><ul>${group.traits.map(item=>`<li>${item}</li>`).join('')}</ul></article><article class="group-panel roadmap-panel"><span class="kicker">Starter Roadmap</span><h2>零基础学习路线</h2><ol>${group.roadmap.map((item,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span>${item}</li>`).join('')}</ol></article></section><section class="shell sub-cta group-cta"><p>不需要提前掌握这些内容。测试关注的是你是否愿意投入和持续学习。</p><button class="primary" data-action="start">测试我的适配方向 →</button></section></main>${siteFooter()}`
}

function methodPage(){ return `${siteHeader('method')}<main class="subpage"><section class="shell page-hero"><span class="kicker">How It Works</span><h1>不考术语，<span>只看真实的你</span></h1><p>已有基础只占很小部分。评估更重视兴趣、学习意愿、耐心和自然行为倾向。</p></section><section class="shell section compact"><div class="process"><div class="process-item"><span class="process-icon">01</span><h3>回答生活化场景</h3><p>20 道多维度题目没有专业知识门槛，也没有标准答案，按照第一感觉选择即可。</p></div><div class="process-item"><span class="process-icon">02</span><h3>五方向独立评分</h3><p>五个组别分别计算 0–100 适配度，允许你同时适合多个方向。</p></div><div class="process-item"><span class="process-icon">03</span><h3>获得成长建议</h3><p>查看推荐依据、可能挑战和从零开始的学习路线。</p></div></div><div class="method-notes"><article><span>30%</span><h3>兴趣匹配</h3><p>你真正愿意投入的内容。</p></article><article><span>25%</span><h3>行为倾向</h3><p>面对问题时的自然选择。</p></article><article><span>20%</span><h3>学习意愿</h3><p>对陌生领域的投入意愿。</p></article><article><span>15%</span><h3>工作方式</h3><p>更舒适的协作与反馈节奏。</p></article><article><span>10%</span><h3>已有基础</h3><p>只作低权重参考，不限制方向。</p></article></div><div class="sub-cta"><p>答题数据只保存在当前浏览器，不上传、不收集身份信息。</p><button class="primary" data-action="start">开始方向评估 →</button></div></section></main>${siteFooter()}` }

const carouselPhotos=[
  ['images/girt-award-stage.jpeg','GIRT 战队登上 RoboMaster 领奖台'],
  ['images/girt-pit-work.jpg','队员在赛场检修机器人'],
  ['images/girt-team-robots.jpg','GIRT 队员与参赛机器人合影'],
  ['images/girt-motto.jpeg','破茧而出，志在千里'],
  ['images/girt-teamwork.jpg','队员协作调试机器人'],
  ['images/girt-2024-runner-up.png','GIRT 获得 RoboMaster 中部赛区亚军']
]
function carousel(){
  return `<section class="shell team-carousel reveal fade-up" aria-label="GIRT 战队照片轮播"><div class="carousel-viewport">${carouselPhotos.map(([src,alt],i)=>`<figure class="carousel-slide ${i===0?'active':''}" data-index="${i}"><img src="${src}" alt="${alt}" draggable="false" ${i>0?'loading="lazy"':''}><figcaption>${alt}</figcaption></figure>`).join('')}</div><button class="carousel-arrow prev" type="button" aria-label="上一张">←</button><button class="carousel-arrow next" type="button" aria-label="下一张">→</button><div class="carousel-dots" role="tablist" aria-label="选择轮播图片">${carouselPhotos.map((_,i)=>`<button class="carousel-dot ${i===0?'active':''}" type="button" data-slide="${i}" aria-label="第 ${i+1} 张图片"></button>`).join('')}</div></section>`
}

function aboutPage(){ return `${siteHeader('about')}<main class="subpage"><section class="shell page-hero about-hero"><span class="kicker">GIRT · Since 2019</span><h1>破茧而出，<span>志在千里</span></h1><p>桂林信息科技学院重点打造的机器人技术创新平台与应用型人才培养基地。</p></section>${carousel()}<section class="shell section compact"><div class="about-grid"><article class="about-lead"><span class="kicker">About The Team</span><h2>让学生成为真正的工程创造者</h2><p>GIRT 机器人创新实验基地隶属于创新创业学院，自 2019 年 10 月成立以来，已成为学校创新创业的重要阵地。队名源自学校英文名 Guilin Institute of Information Technology 与 Robot Team 的组合。</p><p>团队以全国大学生机器人大赛 RoboMaster 为核心战场，同时参与机械创新设计大赛、电子设计竞赛、“互联网+”创新创业大赛等赛事。</p></article><div class="honor-grid"><article><strong>20+</strong><span>近三年国家级奖项</span></article><article><strong>30+</strong><span>近三年省部级奖项</span></article><article><strong>全国一等奖</strong><span>2022 RoboMaster</span></article><article><strong>赛区亚军</strong><span>2024 中部赛区</span></article></div></div><div class="about-points"><article><span>01</span><h3>学生自主管理</h3><p>指导老师把关大方向，技术发展、进度规划、培训与考核由学生团队自主推进。</p></article><article><span>02</span><h3>完整研发链条</h3><p>从设计、加工、装配到调试协同推进，哨兵、英雄、步兵等机器人均由学生自主研发制造。</p></article><article><span>03</span><h3>以赛促学</h3><p>在真实工程目标、时间压力和跨组协作中，把兴趣转化为解决问题的能力。</p></article></div></section></main>${siteFooter()}` }

function test(){
  const q=questions[state.index], selected=state.answers[q.id]
  return `<main class="assessment"><div class="shell">
    <div class="assessment-top"><a class="brand" data-action="home"><span class="brand-mark"></span> RM COMPASS</a><span class="progress-label">${state.index+1} / ${questions.length}</span></div>
    <div class="progress"><span style="--progress:${(state.index+1)/questions.length}"></span></div>
    <section class="question-card page-transition enter-${questionEntryDirection}"><div class="question-meta">${q.category} · Question ${String(q.id).padStart(2,'0')}</div><h2>${q.text}</h2>
      <div class="choices">${scale.map((s,i)=>`<button class="choice ${selected===i+1?'selected':''}" data-value="${i+1}"><i></i><span>${s}</span></button>`).join('')}</div>
      <div class="question-nav"><button class="ghost" data-action="prev" ${state.index===0?'disabled':''}>← 上一题</button><button class="primary" data-action="next" ${selected?'':'disabled'}>${state.index===questions.length-1?'查看报告':'下一题 →'}</button></div>
    </section>
  </div></main>`
}

function traitWords(top){
  const words={algorithm:['逻辑分析','长期专注','喜欢寻找规律'],control:['软硬件结合','排障耐心','真实设备反馈'],mechanical:['空间想象','动手制作','重视可靠性'],operations:['组织协调','内容表达','团队责任感'],operator:['临场冷静','重复训练','战术执行']}
  return [...words[groups[top].key],'持续学习意愿']
}
function reasonFor(i){
  return {
    algorithm:'你对规律分析、长期专注和从记录中定位问题表现出较强兴趣，愿意接受成果需要时间积累的工作方式。',
    control:'你更享受让真实设备按照想法运行，也愿意在线路、参数与代码之间反复验证问题。',
    mechanical:'你偏好把想法变成看得见、摸得着的实体，并能接受加工、装配与结构返工。',
    operations:'你重视信息表达、协作节奏和团队日常运行，愿意承担让成果被看见的重要工作。',
    operator:'你对竞技执行和即时反馈更敏感，能接受重复训练、赛后复盘与高压下的团队配合。'
  }[groups[i].key]
}
function challengeFor(i){
  return {
    algorithm:'需要逐步建立编程、数学和 Linux 基础，并习惯较长的调试反馈周期。',control:'需要重视用电安全，从 C 语言、电路基础和仪器使用开始积累。',mechanical:'需要耐心学习制图、建模和规范操作加工工具，接受结构多次迭代。',operations:'需要持续提升内容表达、数据整理与跨组沟通能力，并对细节负责。',operator:'需要保持稳定训练，通过录像复盘修正习惯，并准确反馈机器人问题。'
  }[groups[i].key]
}
function resultGroupDetail(group,rank,score){
  return `<article class="result-group-detail"><header><div><span class="kicker">${rank==='第一推荐'?'Primary Match':'Secondary Match'}</span><h2>${rank} · ${group.name}</h2></div><strong>${score}<small>/100</small></strong></header><p class="group-detail-summary">${group.detail}</p><div class="result-detail-columns"><section><h3>你会接触</h3><ul>${group.skills.slice(0,4).map(item=>`<li>${item}</li>`).join('')}</ul></section><section><h3>适合特征</h3><ul>${group.traits.slice(0,4).map(item=>`<li>${item}</li>`).join('')}</ul></section><section><h3>入门路线</h3><ol>${group.roadmap.slice(0,4).map(item=>`<li>${item}</li>`).join('')}</ol></section></div><a class="detail-link" href="#/directions/${group.key}">查看 ${group.name} 完整介绍 →</a></article>`
}
function fitAnalysis(i){
  return {
    algorithm:{lead:'你在规律分析和抽象问题上表现出明显倾向。',points:['你愿意从数据、代码和现象中寻找原因，说明逻辑拆解能力较强。','你能接受较长的调试周期，适合持续验证算法和视觉效果。','你对数学、编程、Linux 或机器人自主行为的学习意愿，为算法方向提供了良好起点。']},
    control:{lead:'你更在意让真实设备按照自己的想法运行。',points:['你愿意反复检查线路、参数和供电，体现出较强的排障耐心。','你对电路、电机、传感器与软硬件配合有兴趣，适合控制系统的交叉工作。','你能接受细致调试和安全规范，说明你具备电控方向需要的责任感。']},
    mechanical:{lead:'你擅长把想法想象成结构，并愿意亲手把它做出来。',points:['你喜欢拆装、制作和研究物体结构，空间想象与动手倾向较强。','你能接受加工、装配和结构返工，说明你重视可靠性而不是只追求一次成功。','你愿意学习建模、材料和尺寸测量，为机械设计与制造打下了合适的行为基础。']},
    operations:{lead:'你对人与信息的连接比较敏感，愿意让团队成果被看见。',points:['你重视沟通、组织和活动节奏，具备运营方向需要的协作意识。','你愿意处理文案、设计、物资或对外沟通等具体事务，责任边界清晰。','你能从使用者和团队成员角度整理信息，适合品牌、宣传和日常运营工作。']},
    operator:{lead:'你对竞技执行和即时反馈更敏感，具备赛场成长的潜力。',points:['你喜欢竞争、策略和临场配合，能在目标明确时快速进入状态。','你愿意重复训练并接受复盘，说明你能把一次操作转化为稳定的肌肉记忆。','你在压力环境下仍重视冷静、沟通和执行，这正是操作手与团队协作的核心。']}
  }[groups[i].key]
}
function result(){
  const r=state.scores || calculate(), top=r.ranking[0], second=r.ranking[1], g=groups[top.i]
  const analysis=fitAnalysis(top.i)
  return `<main class="assessment"><div class="shell">
    <div class="assessment-top"><a class="brand" data-action="home"><span class="brand-mark"></span> RM COMPASS</a><div class="result-actions"><button class="secondary" data-action="copy">复制结果</button><button class="secondary" data-action="download">下载分享图</button><button class="secondary" data-action="restart">重新评估</button></div></div>
    <div class="result-complete">✓ 测试完成</div><section class="result-hero"><div class="result-main"><span class="result-badge">YOUR PRIMARY DIRECTION</span><h1>${g.name}</h1><div class="score">${top.s}<small> / 100</small></div><p class="result-reason">${reasonFor(top.i)}</p><div class="pill-row">${traitWords(top.i).map((x,i)=>`<span class="pill" style="--pill-delay:${i*90}ms">${x}</span>`).join('')}</div></div><div class="result-chart"><canvas id="resultRadar" width="360" height="360"></canvas></div></section>
    <section class="report-grid">
      <article class="report-card"><h3>第二推荐 · ${groups[second.i].name}</h3><p class="result-reason">适配度 ${second.s} 分。${reasonFor(second.i)}</p></article>
      <article class="report-card"><h3>可能面临的挑战</h3><p class="result-reason">${challengeFor(top.i)} 目前的基础不会阻止你加入，持续投入比起点更重要。</p></article>
      <article class="report-card full"><h3>五组适配度</h3><div class="rank-list">${r.ranking.map((x,i)=>`<div class="rank" style="--rank-delay:${i*110}ms"><span>${groups[x.i].name}</span><div class="rank-bar"><i style="--score-width:${x.s}%"></i></div><strong>${x.s}</strong></div>`).join('')}</div></article>
      <article class="report-card full"><h3>${g.name} · 零基础学习路线</h3><ol class="learning-list">${g.roadmap.map(x=>`<li>${x}</li>`).join('')}</ol><div class="notice">答题一致性：${r.reliability}。本测试用于帮助你了解兴趣和可能的发展方向，不代表最终分组结果。零基础不代表不适合某个组别，兴趣、投入和持续学习能力更加重要。最终分组还需结合个人意愿、面试表现、训练情况和战队实际需求。答题及结果仅保存在当前浏览器，不会上传到服务器。</div></article>
    </section>
    <section class="fit-analysis result-recommendations"><div class="recommendations-head"><span class="kicker">Why This Direction Fits</span><h2>为什么你适合${g.name}？</h2><p>${analysis.lead}以下分析来自你的答题倾向，是帮助你理解结果的线索，不是绝对结论。</p></div><div class="fit-points">${analysis.points.map((point,i)=>`<article class="fit-point" style="--fit-delay:${i*120}ms"><span>0${i+1}</span><p>${point}</p></article>`).join('')}</div></section><section class="result-recommendations"><div class="recommendations-head"><span class="kicker">Your Recommended Directions</span><h2>继续了解与你最匹配的方向</h2><p>推荐分数只是起点，下面是第一、第二推荐组别的具体工作内容和入门路径。</p></div>${resultGroupDetail(g,'第一推荐',top.s)}${resultGroupDetail(groups[second.i],'第二推荐',second.s)}</section>
    <div class="toast" role="status" aria-live="polite"></div>
  </div></main>`
}

function showToast(text){ const el=document.querySelector('.toast');if(!el)return;el.textContent=text;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1800) }

function wrapCanvasText(ctx,text,maxWidth){
  const lines=[]
  String(text).split('\n').forEach(paragraph=>{
    let line=''
    for(const char of paragraph){
      const next=line+char
      if(line&&ctx.measureText(next).width>maxWidth){lines.push(line);line=char}else line=next
    }
    lines.push(line)
  })
  return lines
}
function drawCanvasText(ctx,text,x,y,maxWidth,lineHeight,color){
  ctx.fillStyle=color
  wrapCanvasText(ctx,text,maxWidth).forEach(line=>{ctx.fillText(line,x,y);y+=lineHeight})
  return y
}
function roundedRect(ctx,x,y,w,h,r,fill,stroke){
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.stroke()}
}
async function downloadResultImage(r){
  const first=r.ranking[0],second=r.ranking[1],group=groups[first.i],secondGroup=groups[second.i],analysis=fitAnalysis(first.i)
  const width=900,pad=48,content=width-pad*2,line=28
  const canvas=document.createElement('canvas');canvas.width=width;canvas.height=3600
  const ctx=canvas.getContext('2d');ctx.textBaseline='top';ctx.fillStyle='#061018';ctx.fillRect(0,0,width,canvas.height)
  ctx.strokeStyle='rgba(67,228,255,.06)';ctx.lineWidth=1
  for(let x=0;x<width;x+=48){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,canvas.height);ctx.stroke()}
  for(let y=0;y<canvas.height;y+=48){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(width,y);ctx.stroke()}
  ctx.font='700 22px "Microsoft YaHei", "Noto Sans SC", sans-serif';ctx.fillStyle='#eafaff';ctx.fillText('RM COMPASS',pad,54)
  ctx.font='600 16px "Microsoft YaHei", "Noto Sans SC", sans-serif';ctx.fillStyle='#43e4ff';ctx.fillText('ROBO MASTER DIRECTION ASSESSMENT',pad,92)
  ctx.textAlign='right';ctx.fillStyle='#7895a1';ctx.fillText(new Date(r.completedAt||Date.now()).toLocaleDateString('zh-CN'),width-pad,58);ctx.textAlign='left'
  let y=142
  roundedRect(ctx,pad,y,content,248,18,'rgba(11,35,47,.96)','rgba(67,228,255,.25)')
  ctx.font='600 15px "Microsoft YaHei", "Noto Sans SC", sans-serif';ctx.fillStyle='#43e4ff';ctx.fillText('YOUR PRIMARY DIRECTION',pad+32,y+32)
  ctx.font='700 54px "Microsoft YaHei", "Noto Sans SC", sans-serif';ctx.fillStyle='#f0fbff';ctx.fillText(group.name,pad+32,y+65)
  ctx.font='700 54px "Barlow Condensed", "Microsoft YaHei", sans-serif';ctx.fillStyle='#43e4ff';ctx.fillText(String(first.s),pad+32,y+132)
  ctx.font='400 20px "Microsoft YaHei", "Noto Sans SC", sans-serif';ctx.fillStyle='#7f9da8';ctx.fillText('/ 100',pad+125,y+151)
  ctx.font='400 18px "Microsoft YaHei", "Noto Sans SC", sans-serif';drawCanvasText(ctx,reasonFor(first.i),pad+270,y+80,content-310,28,'#a9bdc5')
  let tagX=pad+32;ctx.font='400 14px "Microsoft YaHei", "Noto Sans SC", sans-serif';traitWords(first.i).forEach(tag=>{const w=ctx.measureText(tag).width+24;roundedRect(ctx,tagX,y+204,w,28,14,'rgba(67,228,255,.08)','rgba(67,228,255,.24)');ctx.fillStyle='#a6e4ef';ctx.fillText(tag,tagX+12,y+211);tagX+=w+8})
  y+=278
  const section=(title)=>{ctx.font='700 25px "Microsoft YaHei", "Noto Sans SC", sans-serif';ctx.fillStyle='#eafaff';ctx.fillText(title,pad,y);y+=44}
  const panel=(title,intro,items=[])=>{section(title);ctx.font='400 17px "Microsoft YaHei", "Noto Sans SC", sans-serif';const introLines=wrapCanvasText(ctx,intro,content-48);ctx.font='400 16px "Microsoft YaHei", "Noto Sans SC", sans-serif';const itemLines=items.flatMap(item=>wrapCanvasText(ctx,item,content-100));const h=34+introLines.length*27+items.reduce((sum,item)=>sum+wrapCanvasText(ctx,item,content-100).length*25+10,0);roundedRect(ctx,pad,y,content,h,14,'rgba(11,35,47,.88)','rgba(67,228,255,.18)');let py=y+20;ctx.font='400 17px "Microsoft YaHei", "Noto Sans SC", sans-serif';py=drawCanvasText(ctx,intro,pad+24,py,content-48,27,'#d4e9ef')+12;items.forEach((item,i)=>{ctx.font='700 16px "Barlow Condensed", sans-serif';ctx.fillStyle='#43e4ff';ctx.fillText(String(i+1).padStart(2,'0'),pad+24,py);ctx.font='400 16px "Microsoft YaHei", "Noto Sans SC", sans-serif';py=drawCanvasText(ctx,item,pad+68,py,content-92,25,'#93acb5')+10});y+=h+24}
  panel(`为什么你适合${group.name}？`,analysis.lead,analysis.points)
  section('五组适配度');roundedRect(ctx,pad,y,content,240,14,'rgba(11,35,47,.88)','rgba(67,228,255,.18)');y+=28;r.ranking.forEach(item=>{ctx.font='400 17px "Microsoft YaHei", "Noto Sans SC", sans-serif';ctx.fillStyle='#b8cbd1';ctx.fillText(groups[item.i].name,pad+24,y);roundedRect(ctx,pad+145,y+3,content-230,12,6,'#142b36');roundedRect(ctx,pad+145,y+3,(content-230)*item.s/100,12,6,'#43d9f2');ctx.textAlign='right';ctx.fillStyle='#eafaff';ctx.fillText(String(item.s),width-pad-24,y);ctx.textAlign='left';y+=38});y+=30
  const groupPanel=(rank,subject,score)=>panel(`${rank} · ${subject.name}（${score} 分）`,subject.detail,[...subject.skills.map(item=>`你会接触：${item}`),...subject.traits.map(item=>`适合特征：${item}`),...subject.roadmap.map((item,i)=>`入门路线 ${i+1}：${item}`)])
  groupPanel('第一推荐',group,first.s);groupPanel('第二推荐',secondGroup,second.s)
  ctx.font='400 15px "Microsoft YaHei", "Noto Sans SC", sans-serif';drawCanvasText(ctx,'本图片仅用于兴趣方向探索，不代表最终分组。零基础不是限制，热爱、投入和持续学习才是起点。',pad,y,content,24,'#6e8994');y+=48
  const finalCanvas=document.createElement('canvas');finalCanvas.width=width;finalCanvas.height=y;finalCanvas.getContext('2d').drawImage(canvas,0,0)
  const blob=await new Promise(resolve=>finalCanvas.toBlob(resolve,'image/png'))
  if(!blob)throw new Error('PNG 生成失败')
  const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=`RM-Compass-${group.name}-评估分享图.png`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);showToast('分享图片已生成')
}

function drawRadarFrame(scores,progress=1){
  const c=document.querySelector('#resultRadar'); if(!c)return
  const x=c.getContext('2d'), mid=180, radius=125, angles=groups.map((_,i)=>-Math.PI/2+i*Math.PI*2/5)
  x.clearRect(0,0,360,360); x.textAlign='center'; x.font='13px "Noto Sans SC"'
  for(let level=1;level<=4;level++){
    x.beginPath(); angles.forEach((a,i)=>{const r=radius*level/4,px=mid+Math.cos(a)*r,py=mid+Math.sin(a)*r;i?x.lineTo(px,py):x.moveTo(px,py)});x.closePath();x.strokeStyle='rgba(91,206,230,.15)';x.stroke()
  }
  angles.forEach((a,i)=>{x.beginPath();x.moveTo(mid,mid);x.lineTo(mid+Math.cos(a)*radius,mid+Math.sin(a)*radius);x.strokeStyle='rgba(91,206,230,.12)';x.stroke();x.fillStyle='#93acb5';x.fillText(groups[i].name,mid+Math.cos(a)*(radius+25),mid+Math.sin(a)*(radius+25)+5)})
  x.beginPath();angles.forEach((a,i)=>{const r=radius*scores[i]/100*progress,px=mid+Math.cos(a)*r,py=mid+Math.sin(a)*r;i?x.lineTo(px,py):x.moveTo(px,py)});x.closePath();x.fillStyle='rgba(67,228,255,.17)';x.fill();x.strokeStyle='#43e4ff';x.lineWidth=2;x.stroke()
  angles.forEach((a,i)=>{const r=radius*scores[i]/100*progress;x.beginPath();x.arc(mid+Math.cos(a)*r,mid+Math.sin(a)*r,4,0,Math.PI*2);x.fillStyle='#43e4ff';x.fill()})
}

function drawRadar(scores){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){drawRadarFrame(scores);return}
  const start=performance.now(),duration=950
  const frame=now=>{const p=Math.min(1,(now-start)/duration),eased=1-Math.pow(1-p,3);drawRadarFrame(scores,eased);if(p<1)requestAnimationFrame(frame)}
  requestAnimationFrame(frame)
}

function initRevealAnimations(){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
  const modules=[...document.querySelectorAll('.process-item,.method-notes article,.about-lead,.honor-grid article,.about-points article,.group-panel,.sub-cta')]
  modules.forEach((el,i)=>{el.classList.add('reveal',i%2?'slide-in-right':'slide-in-left')})
  document.querySelectorAll('.team-card-link').forEach((el,i)=>{el.classList.add('reveal','stagger-card');el.style.setProperty('--stagger-delay',`${i*100}ms`)})
  const items=[...document.querySelectorAll('.reveal:not(.revealed)')]
  if(reduce||!('IntersectionObserver'in window)){items.forEach(el=>el.classList.add('revealed'));return}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target)}}),{threshold:.14,rootMargin:'0px 0px -30px'})
  items.forEach(el=>observer.observe(el))
}

function initCarousel(){
  carouselCleanup()
  const root=document.querySelector('.team-carousel');if(!root)return
  const slides=[...root.querySelectorAll('.carousel-slide')],dots=[...root.querySelectorAll('.carousel-dot')]
  let index=0,timer,touchX=0,busy=false,hovered=false,pressed=false
  const preload=i=>{const img=slides[(i+slides.length)%slides.length]?.querySelector('img');if(img)img.loading='eager'}
  const show=(next,direction='next')=>{
    if(busy)return;next=(next+slides.length)%slides.length;if(next===index)return
    busy=true;const current=slides[index],incoming=slides[next],forward=direction==='next'
    preload(next);incoming.classList.add('active',forward?'enter-from-right':'enter-from-left');current.classList.add(forward?'exit-to-left':'exit-to-right')
    dots[index]?.classList.remove('active');dots[next]?.classList.add('active')
    setTimeout(()=>{current.className='carousel-slide';incoming.className='carousel-slide active';index=next;busy=false;preload(index+1)},620)
  }
  const pause=()=>clearTimeout(timer)
  const schedule=()=>{
    pause()
    if(hovered||pressed||document.hidden)return
    timer=setTimeout(()=>{show(index+1,'next');schedule()},1500)
  }
  root.querySelector('.next').addEventListener('click',()=>{show(index+1,'next');schedule()})
  root.querySelector('.prev').addEventListener('click',()=>{show(index-1,'prev');schedule()})
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>{show(i,i>index?'next':'prev');schedule()}))
  if(matchMedia('(hover: hover) and (pointer: fine)').matches){
    root.addEventListener('mouseenter',()=>{hovered=true;pause()})
    root.addEventListener('mouseleave',()=>{hovered=false;schedule()})
  }
  root.addEventListener('pointerdown',e=>{pressed=true;touchX=e.clientX;pause()})
  root.addEventListener('pointerup',e=>{
    const dx=e.clientX-touchX
    if(e.pointerType!=='mouse'&&Math.abs(dx)>45)show(index+(dx<0?1:-1),dx<0?'next':'prev')
    pressed=false;schedule()
  })
  root.addEventListener('pointercancel',()=>{pressed=false;schedule()})
  const onVisibility=()=>document.hidden?pause():schedule()
  document.addEventListener('visibilitychange',onVisibility)
  preload(1);schedule();carouselCleanup=()=>{pause();document.removeEventListener('visibilitychange',onVisibility)}
}

function changeQuestion(direction,update){
  const card=document.querySelector('.question-card');questionEntryDirection=direction==='next'?'right':'left'
  if(!card||matchMedia('(prefers-reduced-motion: reduce)').matches){update();return}
  card.classList.remove('enter-left','enter-right');card.classList.add(direction==='next'?'exit-left':'exit-right');setTimeout(update,320)
}

function bind(){
  document.querySelectorAll('[data-action]').forEach(el=>el.addEventListener('click',()=>{
    const a=el.dataset.action
    if(a==='start')start(); if(a==='home')go('home')
    if(a==='prev'&&state.index>0)changeQuestion('prev',()=>{state.index--;save();render()})
    if(a==='next'&&state.answers[questions[state.index].id])changeQuestion('next',()=>{if(state.index<questions.length-1){state.index++;save();render()}else{state.scores=calculate();localStorage.removeItem('rm-compass-progress');go('result')}})
    if(a==='restart'){state.answers={};state.index=0;state.scores=null;save();go('test')}
    if(a==='menu')el.closest('.nav')?.classList.toggle('menu-open')
    if(a==='copy'){
      const text=resultText(state.scores)
      navigator.clipboard?.writeText(text).then(()=>showToast('结果已复制')).catch(()=>showToast('复制失败，请下载报告'))
    }
    if(a==='download'){
      downloadResultImage(state.scores).catch(error=>{console.error('RM Compass image report',error);showToast('图片生成失败，请重试')})
    }
  }))
  document.querySelectorAll('[data-value]').forEach(el=>el.addEventListener('click',()=>{state.answers[questions[state.index].id]=Number(el.dataset.value);save();document.querySelectorAll('[data-value]').forEach(choice=>choice.classList.toggle('selected',choice===el));const next=document.querySelector('[data-action="next"]');if(next)next.disabled=false}))
}
function render(){
  const pages={home,directions:directionsPage,method:methodPage,about:aboutPage,test,result}
  const content=state.view.startsWith('group:')?groupPage(state.view.split(':')[1]):(pages[state.view] || home)()
  document.querySelector('#app').innerHTML=content
  bind();initRevealAnimations();initCarousel();if(state.view==='result')drawRadar(state.scores.scores)
}
window.addEventListener('hashchange',()=>{const view=routeFromHash(location.hash);if(view!==state.view){state.view=view;window.scrollTo({top:0});render()}})
render()
