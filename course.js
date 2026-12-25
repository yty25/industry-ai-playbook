(() => {
  "use strict";
  const {$, prompt} = Lab;
  const ext = (url,label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const doubao = "https://www.feishu.cn/content/article/7677519271848610746";
  const miaoda = "https://www.feishu.cn/content/article/7592171136612306139";
  const figures = {
 "doubao-login": [
  "确认企业与资料 · 账号登录、新建任务、授权资料",
  400,
  960
 ],
 "doubao-upload": [
  "核对附件后再发送 · 选择文件、核对表名、确认行数",
  400,
  960
 ],
 "doubao-data": [
  "预算与支出的差额 · 核对预算、核对支出、确认差额",
  400,
  960
 ],
 "miaoda-mode": [
  "根据用途选构建方式 · 确认用途、确认存储、核实能力",
  400,
  960
 ],
 "miaoda-plan": [
  "把业务需求写进计划 · 页面清单、字段关系、权限边界",
  400,
  960
 ],
 "miaoda-edit": [
  "用一条记录完成一次迭代 · 测试身份、检查结果、复测修正",
  400,
  960
 ],
 "miaoda-logs": [
  "从操作追到原因 · 记录时间、筛选日志、重新测试",
  400,
  960
 ],
 "miaoda-automation": [
  "先建规则，暂不启用 · 创建任务、指定触发、保持停用",
  400,
  960
 ],
 "miaoda-schedule": [
  "先核数据时间，再安排运行 · 数据就绪、触发时间、核对产物",
  400,
  960
 ],
 "miaoda-debug": [
  "隔离环境下验证任务 · 准备输入、手动调试、对照输出",
  400,
  960
 ],
 "miaoda-history": [
  "查看一条任务记录 · 开始时间、执行详情、业务结果",
  400,
  960
 ],
 "miaoda-publish": [
  "先限定范围，再验证访问 · 测试小组、角色隔离、复测访问",
  400,
  960
 ]
};
  function figure(key) {
    const [caption,height,width=1000] = figures[key], pc = key.startsWith("doubao");
    const product = pc ? "豆包工作 PC 端" : "飞书妙搭";
    const src = "illustrations/" + key + ".svg";
    return `<figure class="shot">
      <a href="${src}" class="zoom" target="_blank" rel="noopener" aria-label="放大示意图 · ${caption}">
        <img loading="lazy" width="${width}" height="${height}" alt="${product} · ${caption}" src="${src}">
        <span><svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg>放大</span>
      </a>
      <figcaption>本站示意 · ${product} · 参考资料 ${pc?"2026.08":"2026.01"}　${ext(pc?doubao:miaoda,"官方教程")}</figcaption>
    </figure>`;
  }

  const steps = [
    {
      id:"start", nav:"新建任务", title:"打开豆包工作", image:"doubao-login", tool:"豆包工作 · PC 端",
      text:`在电脑上打开豆包工作（${ext(doubao,"官方说明")}），选择飞书账号登录。先看一眼当前企业，再点左上角的「新工作任务」。`,
      detail:"如果看到的是「工作台」或「新任务」，按当前版本进入输入框。先用虚构样本，别把学生名单、客户聊天或生产数据传进去。",
      check:"输入框已打开，账号和企业都选对了。"
    },
    {
      id:"materials", nav:"添加资料", title:"上传文件或引用文档", image:"doubao-upload", tool:"豆包工作 · PC 端",
      text:"点输入框左下的「＋」上传 Excel、CSV 或文档。已有飞书资料时，选「企业知识」，指定已授权的文档或表格。",
      detail:"核对输入框里的文件名和数量。也可以明确写出文档名或链接。外部系统需要先确认连接器权限。第一轮只请它列出读到了什么。",
      prompt:"先读取我上传的文件。逐张列出文件名、表名、行数、字段、日期范围、缺失值和重复行，指出表间关联字段。不要生成应用，先把数据清洗和口径方案给我确认。",
      check:"文件都读到了，行数、日期和单位与原表一致。"
    },
    {
      id:"rules", nav:"确认规则", title:"先算对，再决定做什么", image:"doubao-data", tool:"豆包工作 · PC 端",
      text:"先选一行自己算，再和豆包的结果核对。比如做预算对比，要先说清按月还是按年、单位是元还是万元，空白金额怎么处理。",
      detail:"图中为虚构预算练习。只需要这一次报告，可以让它做可视化，核对公式、图表和出处后保存。若每天都有人录入，就要说清哪些人能看、能改、能审核。",
      prompt:"基于确认后的数据，先列我需要的页面、各张表之间的关系和业务规则。区分只读看板与必须可录入、保存、编辑的功能。先输出搭建方案并等待确认。",
      check:"每个数字都能找到来源，缺失值没有被当作零。"
    },
    {
      id:"build", nav:"生成应用", title:"选对入口，再开始构建", image:"miaoda-mode", tool:"飞书妙搭 · 完整应用",
      text:`若豆包工作提供「/应用生成」，可以先试做原型。需要保存记录和多人使用时，可把确认好的样表、规则和需求带到 ${ext("https://miaoda.feishu.cn","飞书妙搭")}，选择「完整应用」。`,
      detail:"在妙搭查看「生成开发计划」。只看页面可以选「仅前端页面」。需要长期保存数据时，先检查计划里的页面、数据表、关系、权限和接口，再确认构建。不要假定已有代码或数据会自动迁移，先核实账号权益和费用。",
      check:"开发计划说明了记录存在哪里，谁能看、谁能改。"
    },
    {
      id:"modify", nav:"预览修改", title:"在预览里动手试一次", image:"miaoda-edit", tool:"飞书妙搭 · 应用预览",
      text:"先在右侧预览里新增、查询、修改和取消一条虚构记录，再故意填错一次。把出错的步骤写进左侧对话，只请它修改这一处。",
      detail:"例如同一位老师同一时段重复排课，应该看到冲突原因。修好后重试原来的操作，再检查正常排课还能不能保存。",
      prompt:"保留已有界面和数据结构。修复我指出的{具体错误}。添加一个正常案例和一个异常案例进行验证，列实际操作、预期结果和观察到的结果，未测试的项目标未验证。",
      check:"原来的错误已修复，正常操作仍能完成。"
    },
    {
      id:"publish", nav:"验收发布", title:"用实际角色逐项验收", image:"miaoda-publish", tool:"飞书妙搭 · 分享与发布",
      text:"请普通使用者用测试账号重新打开应用，验证保存、访问范围和审核流程。确认谁能看到数据，得到授权后再使用右上角的「发布」。",
      detail:"豆包工作的一次性文档或网页成果，按工作区提供的功能保存或分享即可。妙搭应用的预览、分享和正式发布分别检查。练习只限获准的测试范围，禁止公开客户资料。",
      check:"管理员能独立使用、审核、停用和恢复。没有验收或授权就先停在预览。"
    }
  ];

  function baseGuide() {
    return `<section id="base" class="base-section">
      <p class="eyebrow">可选路线 · 飞书多维表格 Base</p>
      <h2>只想搭表单和流程？试试侧栏。</h2>
      <div class="base-grid"><div>
        <ol><li>打开空白或已授权的测试多维表格。</li><li>点右上角「问问豆包」，展开侧栏。也可以从多维表格首页找「应用搭建」。</li><li>用 @ 引用资料或上传文件，说明要建哪些表、页面、流程，谁能查看和修改。</li><li>检查侧栏里的操作记录，逐张表核对字段、关联和权限。</li></ol>
        <p class="fine">原手册标注该侧栏为内测，先核对当前账号是否开放。Base 和妙搭是两条独立路线。</p>
        <p>${ext("https://www.feishu.cn/hc/zh-CN/articles/467386341615","查看侧栏官方图解")}　${ext("https://www.feishu.cn/hc/zh-CN/articles/319264811343","多维表格应用教程")}</p>
      </div>${prompt("基于当前空白测试表，创建学员、练习记录、知识点和教师审核四张数据表。用虚构学员 ID 关联练习，正确率按得分除以满分计算，缺失不当作零。创建教师录入表单、成长概览、待审核视图。先展示字段及关系设计，待我确认后再生成。老师仅访问负责学员，不直接发布给家长。","在测试表里试做")}</div>
    </section>`;
  }
  function step(s,i,full) {
    const note = s.id==="build" ? "轻量表单与流程也可在飞书 Base 侧栏完成。" : "";
    return `<section class="chapter" ${full?'id="'+s.id+'"':""}>
      <div class="instruction">
        <div class="eyebrow">第 ${i+1} 步　${s.tool}</div>
        <${full?"h2":"h3"}>${s.title}</${full?"h2":"h3"}>
        <p>${s.text}</p>${full?`<p>${s.detail}</p>`:""}
        <div class="checkline"><b>检查</b>${s.check}</div>
        ${full?"":`<div class="actions"><a class="link" href="howto.html#${s.id}">查看详细操作</a>${i===5?'<a class="next" href="#practice">开始练习</a>':'<button class="next" type="button" id="nextStep">下一步</button>'}</div>`}
        ${note?`<p class="fine">${note} <a href="${full?'':'howto.html'}#base">查看 Base 步骤</a></p>`:""}
      </div>
      ${figure(s.image)}
      ${full && s.prompt ? prompt(s.prompt) : ""}
      ${full && i===3 ? '<details><summary>核对开发计划里的页面与需求</summary>'+figure("miaoda-plan")+'</details>' : ""}
      ${full && i===4 ? '<details><summary>技术排查 · 查看妙搭调试日志</summary>'+figure("miaoda-logs")+'</details>' : ""}
      ${full && i===5 ? '<details><summary>上线前的技术核对清单</summary><p>用授权测试账号验证不同角色的数据隔离、持久保存、操作日志、备份恢复和回退方案。先核实生产数据来源与接口权限，按明确授权决定上线范围，避免使用开发者权限代替员工验证。</p></details>' : ""}
    </section>`;
  }
  document.querySelectorAll("[data-figure]").forEach(box=>box.innerHTML=figure(box.dataset.figure));
  if ($("chapters")) {
    $("chapters").innerHTML = steps.map((s,i)=>step(s,i,true)+(i===2?baseGuide():"")).join("");
  } else if ($("stepNav")) {
    const nav = $("stepNav");
    nav.innerHTML = steps.map((s,i)=>`<button aria-controls="walk" type="button"><span>${i+1}</span>${s.nav}</button>`).join("");
    const buttons = Array.from(nav.children);
    function show(i, fromNext=false) {
      buttons.forEach((b,j)=>b.setAttribute("aria-pressed",i===j));
      $("walk").innerHTML = step(steps[i],i,false);
      if ($("nextStep")) $("nextStep").onclick = ()=>show(i+1,true);
      if (fromNext) {
        buttons[i].focus({preventScroll:true});
        if (nav.getBoundingClientRect().top<70) nav.scrollIntoView({block:"start"});
      }
    }
    buttons.forEach((b,i)=>b.onclick=()=>show(i));
    show(0);
  }

  const dialog = document.createElement("dialog");
  dialog.className = "zoom-view";
  dialog.setAttribute("aria-labelledby","zoomTitle");
  dialog.innerHTML = `<div class="dialog-bar"><strong id="zoomTitle"></strong>
    <div><button type="button" id="actual">放大查看</button><a id="fullImage" target="_blank" rel="noopener">打开示意图</a><button class="close" aria-label="关闭图片">×</button></div></div>
    <div class="canvas"><img alt=""></div>`;
  document.body.append(dialog);
  const container=dialog.querySelector(".canvas"), image=container.querySelector("img");
  function scale(on) {
    container.classList.toggle("large",on);
    $("actual").textContent = on?"适应窗口":"放大查看";
    container.scrollTo(0,0);
  }
  $("actual").onclick = () => scale(!container.classList.contains("large"));
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.onclick = e=>{if(e.target===dialog)dialog.close()};
  document.addEventListener("click", e => {
    const link=e.target.closest(".zoom");
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    image.src = $("fullImage").href = link.href;
    image.alt = $("zoomTitle").textContent = link.querySelector("img").alt;
    dialog.showModal();
    scale(false);
  });
})();
