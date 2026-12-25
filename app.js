(() => {
  "use strict";
  const {$,escape:esc,prompt,savedKey,readSaved} = Lab;
  const cases = [...window.CASE_DATA].sort((a,b)=>rank(a)-rank(b)), index = cases;
  function rank(item) {return ({"mfg-daily":0,"edu-schedule":1,"med-stock":2})[item.id]??3}
  const teach = c => window.TRAINING[c.id];
  const title = c => teach(c).title || c.title;
  const industries = [...new Set(cases.map(c=>c.industry))];
  const lessons = {"edu-schedule":"schedule","edu-growth":"student","mfg-daily":"mfg","mfg-cockpit":"mfg","ec-live":"ecom","ec-insights":"data","common-budget":"data"};
  const levels = {L0:"原生配置",L1:"轻量应用",L2:"系统集成",L3:"定制系统"};
  const validIds = new Set(cases.map(c=>c.id));
  let view = "all", industry = "", expanded = false, customer = false;
  let saved = readSaved();
  const bookmark = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4.5Z"/></svg>';
  const list = xs => '<ul>'+xs.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ul>';
  const urls = (url,label) => /^https?:\/\//.test(url)? `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)}</a>` : "";
  function toast(msg) {
    $("toast").textContent = msg;
    $("toast").classList.add("show");
    clearTimeout(toast.timer);
    toast.timer=setTimeout(()=>$("toast").classList.remove("show"),2000);
  }
  function save(id) {
    if (saved.has(id)) saved.delete(id); else saved.add(id);
    try {
      localStorage.setItem(savedKey,JSON.stringify([...saved]));
      toast(saved.has(id)?"已加入演示清单":"已移出演示清单");
    } catch {toast("浏览器未允许保存，清单仅在本页有效")}
    const y = window.scrollY;
    const open = [...document.querySelectorAll("details[data-case][open]")].map(el => el.dataset.case);
    render();
    for (const panel of document.querySelectorAll("details[data-case]")) if(open.includes(panel.dataset.case))panel.open=true;
    const next = document.querySelector('[data-save="'+id+'"]') || document.querySelector('[data-nav="saved"]');
    next.focus({preventScroll:true});
    if (window.scrollY!==y) window.scrollTo({top:y,behavior:"instant"});
  }
  const sketches = {
  "mfg-daily": [
    "生产数据",
    "确认取数范围",
    "生成日报",
    "按日期和产线复算日报。文件导入只显示快照，另标更新时间。"
  ],
  "mfg-supply": [
    "供应链线索",
    "定期监测",
    "风险报告",
    "把新增线索、证据和待核实事项整理成一份风险简报。"
  ],
  "mfg-cockpit": [
    "产值表",
    "比较完成率",
    "追问低值",
    "对比各厂完成率，列出低于目标的产线和待查原因。"
  ],
  "mfg-reconcile": [
    "采购单据",
    "逐项比对",
    "列差异",
    "按订单和物料找出数量、价格差异，交采购逐项确认。"
  ],
  "mfg-pricing": [
    "核价样本",
    "对照来源",
    "公式预览",
    "核对单价、用量和加工费，每一项都能回查价表版本。"
  ],
  "fin-report": [
    "财报 PDF",
    "提取指标",
    "可视化",
    "把收入、利润和现金流按报告期对齐，标出原文页码。"
  ],
  "fin-compliance": [
    "多份合同",
    "逐份预审",
    "汇总风险",
    "把待核条款、适用规则和原文位置交给法务复审。"
  ],
  "fin-bp": [
    "项目资料",
    "提炼要素",
    "审核入库",
    "整理待审项目卡，人工确认后才允许入库。"
  ],
  "fin-brief": [
    "市场资讯",
    "筛选热点",
    "整理简报",
    "按来源整理市场消息与分歧，交指定人员审阅。"
  ],
  "med-schedule": [
    "班次要求",
    "生成排班",
    "检查冲突",
    "在排班草案里标注缺岗与时段冲突，交科室负责人调整。"
  ],
  "med-qc": [
    "质控数据",
    "生成报表",
    "跟踪异常",
    "定位质控异常，保留统计口径、复核人和整改状态。"
  ],
  "med-literature": [
    "研究资料",
    "汇总文献",
    "靶点报告",
    "按研究问题整理文献依据、局限与待查原文。"
  ],
  "med-stock": [
    "库存销量",
    "补货测算",
    "人工复核",
    "采访披露，试点门店约两千种商品的补货测算用时约十分钟，另需约二十分钟人工核对。"
  ],
  "ec-insights": [
    "经营报表",
    "对照趋势",
    "分析建议",
    "把各月经营数据按相同口径对比，标出异动月份。"
  ],
  "ec-live": [
    "直播团队",
    "组织协作",
    "核验排期",
    "把场次、排期和销售串联起来，找出同一主播的时段冲突。"
  ],
  "ec-selection": [
    "商品评论",
    "聚类主题",
    "改良示意",
    "整理评论主题、样本和商品改良建议，由运营筛选。"
  ],
  "ec-liveqc": [
    "视频样本",
    "检查内容",
    "质检评分",
    "给出待复核的片段位置、风险依据和建议话术。"
  ],
  "edu-workbench": [
    "班级资料",
    "整理成绩",
    "分模块呈现",
    "教师可以按班级整理备课资料、教研待办和匿名成绩。"
  ],
  "edu-schedule": [
    "应用生成",
    "新增学员",
    "查看排课",
    "用虚构课表检查教师撞课、教室冲突和重复扣课。"
  ],
  "edu-growth": [
    "个人记录",
    "归纳表现",
    "网页报告",
    "依据虚构练习记录整理学习趋势，留给教师审核。"
  ],
  "edu-courseware": [
    "教学材料",
    "组织知识",
    "互动课件",
    "把章节整理成可讲解的时间轴，并保留材料出处。"
  ],
  "edu-comments": [
    "表现统计",
    "草拟评语",
    "教师确认",
    "先对照具体课堂记录，再逐条审核评语草稿。"
  ],
  "common-meeting": [
    "会议妙记",
    "提炼决策",
    "整理待办",
    "从会议记录提取行动项，确认负责人和期限后再建任务。"
  ],
  "common-hrfaq": [
    "企业制度",
    "整理问答",
    "标记例外",
    "从有效制度查答案，遇到例外转交人事复核。"
  ],
  "common-budget": [
    "预算表",
    "核对支出",
    "偏差图",
    "按部门列出预算差额，把零预算和缺失数据单独标出。"
  ],
  "common-invoice": [
    "发票附件",
    "识别字段",
    "汇总入表",
    "汇总票据字段，重复项和低置信结果交人工确认。"
  ],
  "ec-autoreport": [
    "渠道数据",
    "定时汇总",
    "推送看板",
    "按渠道汇总日报，标出迟报来源，过期时暂停推送。"
  ],
  "sales-training": [
    "模拟客户",
    "多轮对话",
    "训练评分",
    "用虚构顾客情境对练，给出有依据的反馈供主管抽查。"
  ],
  "med-graph": [
    "查询药材",
    "关联品种",
    "反向检索",
    "采访披露，门店试点中复杂查询从十分钟以上缩短到一分钟以内。"
  ]
};
  function card(c) {
    const t=teach(c), active=saved.has(c.id);
    const [a,b,d,outcome] = sketches[c.id];
    return `<article class="example9">
      <div class="brief9"><div><h3>${esc(title(c))}</h3><p>${esc(t.what)}</p></div>
      <button type="button" class="bookmark" aria-label="${active?"移出演示清单":"加入演示清单"} · ${esc(title(c))}" aria-pressed="${active}" data-save="${c.id}">${bookmark}</button></div>
      <p class="micro9"><span>流程示意</span>${esc(a)} <i aria-hidden="true">→</i> ${esc(b)} <i aria-hidden="true">→</i> ${esc(d)}</p>
      <p class="reported9">${esc(outcome)}</p>
      <details data-case="${c.id}"><summary aria-label="查看案例详情 · ${esc(title(c))}">${esc(c.sourceType)} · 过程与依据<span class="internal">、复现指令</span></summary>
      <div class="caseBody9">${caseDetails(c)}</div></details>
    </article>`;
  }
  function indexRow(c) {
    return `<article class="indexrow"><div><h3>${esc(c.title)}</h3><p>${esc(c.category||c.industry)}</p></div><button type="button" class="link" data-jump="${esc(c.id)}" aria-label="查看${esc(c.title)}详情">查看详情</button></article>`;
  }
  function clearFilters() {
    industry="";
    for (const key of ["search","sourceFilter","levelFilter"]) $(key).value="";
    expanded=false;
  }
  function nav(next) {
    view=next;
    clearFilters();
    render();
  }
  const tabs = [...document.querySelectorAll("[data-nav]")];
  $("industryPills").innerHTML=["", ...industries].map(i=>`<button data-industry="${esc(i)}">${esc(i||"全部行业")}</button>`).join("");
  const pills = [...$("industryPills").children];
  function render() {
    const isIndex=view==="index", isSaved=view==="saved";
    const q=$("search").value.trim().toLowerCase(), source=$("sourceFilter").value, level=$("levelFilter").value;
    $("sectionTitle").textContent=isIndex?"案例索引":isSaved?"我的演示清单":"更多行业案例";
    $("sectionDesc").textContent=isIndex?"按标题或行业查找，选择一项查看操作和验收。":isSaved?"清单保存在当前浏览器，适合挑选要讲解的案例。":"27 个教学方案与 2 个公开采访案例。教学方案均为练习设计，未在客户系统运行。";
    $("savedCount").textContent=[...saved].filter(id=>validIds.has(id)).length;
    $("filters").hidden=$("industryPills").hidden=isIndex;
    $("search").placeholder=isIndex?"搜索案例标题或分类":"搜索行业、任务或关键词";
    for(const tab of tabs)tab.setAttribute("aria-pressed",tab.dataset.nav===view);
    for(const pill of pills)pill.setAttribute("aria-pressed",pill.dataset.industry===industry);
    const hits=isIndex
      ? index.filter(c=>[c.title,title(c),c.industry,c.problem].join(" ").toLowerCase().includes(q))
      : cases.filter(c=>{
          const t=teach(c);
          const text=[c.title,c.industry,c.sourceTitle,c.problem,c.outcome,t.title,t.what,t.result,...c.data,...c.workflow,...c.components,...c.demo,...t.steps.flat(),...delivery[c.id].slice(1),...(customer?[]:[c.prompt])].join(" ").toLowerCase();
          return (!isSaved||saved.has(c.id))&&(!industry||industry===c.industry)&&(!level||level===c.level)&&(!source||source===c.sourceType)&&text.includes(q);
        });
    const n=hits.length, pageSize=isIndex?15:6;
    $("cards").className=isIndex?"index":"rows9";
    $("cards").innerHTML=(expanded?hits:hits.slice(0,pageSize)).map(isIndex?indexRow:card).join("");
    $("more").hidden=n<=pageSize;
    $("more").textContent=expanded?"收起列表":"展开其余 "+(n-pageSize)+" "+(isIndex?"条索引":"个案例");
    $("resultCount").textContent=isIndex?"匹配 "+n+" 条索引":"共 "+n+" 个案例";
    $("empty").hidden=n!==0;
    const blank=isSaved&&Number($("savedCount").textContent)===0;
    $("empty").querySelector("p").textContent=blank?"尚未收藏案例。点击案例右侧的书签，即可加入演示清单。":"没有匹配结果。试试其他关键词，或重置当前筛选。";
    $("reset").textContent=blank?"浏览全部案例":"重置筛选";
    $("dataNote").textContent=isIndex?"索引仅包含本站的 29 个教学方案与公开案例。":"练习指令和交付建议为独立整理，未在客户系统中执行。";
  }
  function casePrompts(c) {
    return {
      collect:"读取{已授权的输入资料}。先列出文件或表名、字段、数据范围、单位、关联关系、缺失与重复项。只使用已授权数据，先整理方案给我确认，暂不生成应用。",
      build:c.prompt+(c.level==="L0"?"\n按上述要求生成本次成果，不宣称已搭建多人生产系统。":"\n先列数据表、业务规则、需要的页面、角色权限和执行计划。确认后用当前可用的应用或工作流能力构建。如只是原型，请说明存储、权限与发布未验证。"),
      test:"请在预览或测试范围验证以下项目："+c.acceptance.join("、")+"。分别给出操作、预期结果、实际结果、来源和未测试项。发现错误仅修改对应部分，保留其他内容。不得未经批准连接真实业务系统或公开发布。"
    };
  }
  const delivery={
  "mfg-daily": [
    "miaoda",
    "先用豆包核对两张表。只需手工汇总可用 Base，若需按批次回退和专门导入页，再选妙搭。",
    "主管签署日指标口径，数据员给两份固定导出。",
    "每日 08:15 检查批次和日期。错报退回原表，每次改字段重跑八项用例。"
  ],
  "mfg-supply": [
    "base",
    "Base 登记供应商物料，定时规则产出待核清单。",
    "采购确认物料编码、交期和可用公开源。",
    "按周抽查过期来源和误报。高风险由采购复核，不自动发单。"
  ],
  "mfg-cockpit": [
    "doubao",
    "先用豆包在固定快照上回答问题，每条结果附筛选范围。",
    "厂长确认各工厂统计期间和单位，限定可查询厂区。",
    "每次换表重跑五条标准问题，错误时保留原报表查询入口。"
  ],
  "mfg-reconcile": [
    "base",
    "用多维表格关联三类凭证，固定公式算差异，财务审批。",
    "采购确认订单行号、分批收货和退货口径。",
    "对账周期末检查重单与未配对项，人工签字前禁止触发付款。"
  ],
  "mfg-pricing": [
    "base",
    "材料价表保留生效日期和版本，用固定公式算成本。",
    "工程师确认物料清单版本、损耗和计量单位。",
    "材料变价后重算一个标准品，差异由成本负责人签字后才可报价。"
  ],
  "fin-report": [
    "doubao",
    "豆包提取公开财报并标注页码，计算列独立核对。",
    "财务指定披露版本、币种和合并口径。",
    "更正公告后作废旧摘要，重新核对引用页和三张报表。"
  ],
  "fin-compliance": [
    "agent",
    "规则知识库提供条款依据，AI 同事起草缺项，人工审查。",
    "法务确认适用合同种类、规则版本和访问范围。",
    "更新模板后回测缺页和替换条款，疑难项交法务，不自动批准。"
  ],
  "fin-bp": [
    "api",
    "先用 Base 暂存资料草案，正式投资系统需获准的专用接口。",
    "项目方提供测试空间和项目唯一编号，管理员核准资料访问范围。",
    "对照来源和入库记录排查重单。写入失败交管理员处理，不在生产重放。"
  ],
  "fin-brief": [
    "agent",
    "定时收集获准资讯，AI 整理摘要，研究员确认后分发。",
    "研究员确认信息源许可、截稿时间与接收名单。",
    "逐日检查来源时效与引用，源站停更时明示缺失，暂停发送。"
  ],
  "med-schedule": [
    "base",
    "表格管理班次与请假，排班规则标记冲突，负责人签发。",
    "科室确认岗位资质和人员可用时段，样本使用虚构编号。",
    "每次交换班次重新检查冲突与覆盖缺口，保留上个批准版本。"
  ],
  "med-qc": [
    "base",
    "Base 汇总质控指标和整改状态，人工追踪复核。",
    "质控负责人确定分母和上报周期，仅用虚构汇总数据。",
    "月末复查异常项的复核证据，口径变更时标明历史不可比。"
  ],
  "med-literature": [
    "doubao",
    "让豆包梳理获准文献的研究对象和原文出处。",
    "研究人员确定纳入范围、检索日期和全文许可。",
    "补查撤稿与更正，按原文检查引用和结论，交专业人员判断。"
  ],
  "med-stock": [
    "base",
    "库存表与销售导出按品种关联，公式产出补货草案。",
    "药师核准单位、批次、效期和采购提前期。",
    "每天检查异常销量和临期批次，采购必须由负责人确认。"
  ],
  "ec-insights": [
    "base",
    "按订单和退款记录汇总到经营表，问答只读已确认结果。",
    "店主说明退款归属月、运费和币种口径。",
    "月结抽查净销售，平台字段变化后暂停自动汇总并重新映射。"
  ],
  "ec-live": [
    "miaoda",
    "妙搭实现跨表排期与冲突校验，简单登记先用 Base。",
    "团队给出场次编号、五表关系和可编辑人员。",
    "开播前检查重叠和临时调班，结束后复核退款与净额。"
  ],
  "ec-selection": [
    "doubao",
    "在合法导出的评论上聚类，每条建议保留样本出处。",
    "商品经理限定品类和时间窗口，去掉账号信息。",
    "新品上线后复看抽样偏差，归类错误回填人工标签。"
  ],
  "ec-liveqc": [
    "base",
    "在抽样转写中标记可疑片段，Base 留存时间点和复核结论。",
    "运营确认片段使用许可、规则版本和复核员。",
    "每周复核误报和漏报，争议片段回看原文，不自动处罚。"
  ],
  "edu-workbench": [
    "native",
    "先用飞书工作台组织已有入口，再按需补轻量页面。",
    "校方确认岗位、班级范围和已有系统入口。",
    "学期切换时重测转班和离职权限，教务记录仍在原校务系统。"
  ],
  "edu-schedule": [
    "base",
    "表格做教师与班级关联，复杂排课和扣课事务另评定制开发。",
    "教务确认跨时段、取消、补课与课时退还规则。",
    "每周核对冲突和课消异常。发现重复扣课先暂停，人工核账。"
  ],
  "edu-growth": [
    "base",
    "用知识点关联练习，系统只生成教师待审草稿。",
    "教师确认评分规则、缺考处理与反馈对象。",
    "改分后重新计算并撤回旧审核状态，发布前核对监护人范围。"
  ],
  "edu-courseware": [
    "doubao",
    "豆包生成教案和互动材料，教师在目标设备上试讲。",
    "授课教师提供获准教材和学习目标。",
    "每次调整章节重新走一遍题目和答案，保留可离线使用的讲义。"
  ],
  "edu-comments": [
    "doubao",
    "根据教师确认的事实分人起草评语，先核对再导出。",
    "教师确认事实来源、学期与模板措辞。",
    "抽查跨人串写和虚构描述，出现错误整批暂停并人工复审。"
  ],
  "common-meeting": [
    "agent",
    "AI 同事提取待办草案，主持人确认后用飞书任务跟进。",
    "主持人确认会议记录使用许可、参会范围和负责人。",
    "下次例会前抽查未结项和重复任务，取消时同步人工台账。"
  ],
  "common-hrfaq": [
    "agent",
    "用已审核知识库做问答，找不到适用制度就转人事。",
    "人事确认适用地区、有效日期与员工分组。",
    "制度改版后重跑常见问题和越权样例，撤销过期文档引用。"
  ],
  "common-budget": [
    "doubao",
    "豆包核对导出明细，用可视化展示预算偏差。",
    "财务确认月份、科目映射与零预算处理。",
    "每月核对跨期调整和未匹配发票，差异由财务确认。"
  ],
  "common-invoice": [
    "base",
    "票据识别后写入测试台账草案，按关键字段查重。",
    "财务提供虚构票样和人工复核规则。",
    "抽查低清票面与重复凭证。模糊项留空，不自动付款。"
  ],
  "ec-autoreport": [
    "base",
    "多维表格汇总平台导出，按渠道生成缺报列表。",
    "运营确认渠道清单、截数时点和去重条件。",
    "每日查漏报和迟到数据，补报必须留原批次及复核人。"
  ],
  "sales-training": [
    "miaoda",
    "按固定题库设计对练界面，评分要能追到公开标准。",
    "培训负责人提供虚构客户画像、题库和评分依据。",
    "每周由教练抽样校准反馈，争议分数允许更正，不用于直接考核。"
  ],
  "med-graph": [
    "base",
    "先用多维表格做成分和药品关联，查询页只展示核准资料。",
    "药师确定标准名称、来源版本与同名异物例外。",
    "资料变更须重新核准关联。歧义结果标待核，不输出用药建议。"
  ]
};
  function plan(c) {
    const [route, choice, needs, support] = delivery[c.id];
    const limits={
      "教育":"只用虚构学员资料，按班级隔离，由教师复核。不自动分班、处分、对外发布或分析人格。",
      "医疗":"仅用虚构数据或获准的公开资料。不上传病历和可识别信息，由专业人员复核，不作诊疗决策。",
      "金融":"只在获准的测试范围内复核，不自动审批、投资或付款。"
    };
    return `<section class="case-plan"><h4>交付建议与估算</h4>
      <dl class="pairs"><div><dt>工具选择</dt><dd>${esc(choice)} <a href="field.html#${route}">查看选型依据</a></dd></div>
      <div><dt>所需条件</dt><dd>${esc(needs)}</dd></div>
      <div class="internal"><dt>估工依据</dt><dd>${esc(c.level)} ${esc(levels[c.level])} · ${esc(c.effort)}<br>教学初估，另核许可、人审和维护成本。</dd></div>
      <div><dt>验收记录</dt><dd>按下方验收要求记录实际结果，附上版本、执行人和证据。未测项保留为空。<a href="delivery.html#form-acceptance">取用验收模板</a></dd></div>
      <div><dt>售后交接</dt><dd>${esc(support)}</dd></div></dl>
      </section>
      ${limits[c.industry]?`<p class="fine">${limits[c.industry]}</p>`:""}`;
  }
  function caseDetails(c) {
    const t=teach(c), p=casePrompts(c), l=lessons[c.id];
    const source=c.sourceUrl ? urls(c.sourceUrl,c.sourceTitle) : "本站根据通用业务流程设计，使用虚构资料。";
    return `
      <p class="eyebrow">${esc(c.industry)} · ${esc(c.sourceType)}</p>
      <p>${esc(c.outcome)}</p><p>依据　${source}</p>
      <p class="internal fine">以下操作、指令及估工均为教学建议，不代表实际交付或报价。</p>
      <p class="checkline"><b>练习目标　</b>${esc(t.result)}</p>
      <a href="howto.html${l?'#lesson-'+l:'#start'}">${l?"进入对应跟做课":"查看产品操作指南"}</a>
      ${c.id==="mfg-daily"?'<p><a href="daily.html">从访谈到验收，完整跟做生产日报</a></p>':""}
      ${plan(c)}
      <section><h3>准备资料</h3><p>用虚构样本打开新工作任务，点「＋」上传文件或引用已授权资料。</p>
        ${list(c.data)}${prompt(p.collect,"第一轮 · 读取和整理")}</section>
      <section><h3>${c.level==="L0"?"核对规则，生成结果":"确认规则，再搭建应用"}</h3>
        <p>${c.level==="L0"?"根据任务选择可用的文档、可视化或分析技能，生成一次性结果。":"核对数据和业务规则，按需选择豆包工作应用生成、飞书 Base 或工作流。需要独立保存数据和定制交互时，另行确认妙搭完整应用的权限与费用。"}</p>
        ${prompt(p.build,"第二轮 · 核心任务")}</section>
      <section><h3>预览与修正</h3><p>依次完成下面的动作，再试一次异常输入，检查能否发现问题。</p>
        <ol>${t.steps.map(([k,v])=>`<li><b>${esc(k)}　</b>${esc(v)}</li>`).join("")}</ol>
        ${prompt(p.test,"第三轮 · 验收与修正")}</section>
      <section><h3>交付前要确认什么？</h3><p>逐项复核后再保存。多人应用还要检查数据留存、角色权限、停用和恢复，得到授权后再发布。</p>
        ${list(c.acceptance)}<p class="fine">${esc(c.caveat)}</p></section>
      <section class="internal"><h4>技术参考 · 实施步骤与组件</h4>${list(c.components)}${list(c.workflow)}</section>`;
  }
  document.addEventListener("click",e=>{
    const b=e.target.closest("button");
    if(!b)return;
    const d=b.dataset;
    if(d.jump && validIds.has(d.jump)){
      nav("all");
      expanded=true;
      render();
      history.replaceState(null,"","#library");
      const detail = [...document.querySelectorAll("details[data-case]")].find(dtl=>dtl.dataset.case===d.jump);
      detail.open=true;
      detail.querySelector("summary").focus({preventScroll:true});
      detail.closest("article").scrollIntoView({block:"start"});
      return;
    }
    if(d.save)save(d.save);
    if(d.industry!==undefined){industry=d.industry;expanded=false;render()}
    if(d.nav){
      nav(d.nav);
      history.replaceState(null,"",d.nav==="saved"?"#saved":d.nav==="index"?"#index":"#library");
    }
  });
  for(const k of ["search","sourceFilter","levelFilter"])$(k).addEventListener(k==="search"?"input":"change",()=>{expanded=false;render()});
  $("more").onclick=()=>{
    const prev=expanded, count=$("cards").childElementCount;
    expanded=!expanded;
    render();
    if(prev) $("library").scrollIntoView();
    else $("cards").children[count]?.querySelector("a,.bookmark")?.focus({preventScroll:true});
  };
  $("reset").onclick=()=>{
    const blank=view==="saved"&&Number($("savedCount").textContent)===0;
    if(blank)history.replaceState(null,"","#library");
    nav(blank?"all":view);
    $("search").focus();
  };
  $("modeBtn").onclick=()=>{
    customer=!customer;
    document.body.classList.toggle("customer",customer);
    $("modeBtn").setAttribute("aria-pressed",customer);
    $("modeBtn").lastChild.textContent=customer?"退出客户演示":"客户演示模式";
    $("levelFilter").value="";
    render();
    toast(customer?"已隐藏本页的指令与估工":"已恢复培训模式");
  };
  function route() {
    if(location.hash==="#saved"||location.hash==="#index"){
      nav(location.hash.slice(1));
      $("catalogTools").open=true;
      $("library").scrollIntoView();
    } else if(location.hash==="#library" && view!=="all")nav("all");
  }
  window.addEventListener("hashchange",route);
  window.addEventListener("storage",e=>{if(e.key===savedKey){saved=readSaved();render()}});
  render();
  route();
})();
