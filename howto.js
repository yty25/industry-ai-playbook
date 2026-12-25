(() => {
  "use strict";
  const {$, escape:esc, prompt} = Lab;
  const notes = {
    "lesson-schedule":["教育排课","用教师 T01 在 1 月 4 日 09:30 再排一个 C03 班，检查是否正确提示时间冲突。"],
    "lesson-student":["学习成长分析","将 S01 的应用题得分从 6 改成 8，三项总分应从 23/30 变为 25/30。"],
    "lesson-data":["数据分析","抽查一条预算为零的记录，确认结果中单独列出，没有除以零。"],
    "lesson-mfg":["制造日报","1 月 4 日的日汇总用实际 3400 除以计划 3800，达成率约为 89.47%。不要把班次明细再加一遍。"],
    "lesson-ecom":["电商直播","给同一位主播安排两个时间重叠的场次，查看能否及时发现。"]
  };
  $("lessonList").innerHTML = window.LESSONS.map(l => {
    const [tag,note] = notes[l.id];
    return `<details class="lesson" id="${esc(l.id)}">
      <summary><span class="eyebrow">${tag}${l.materialFile?" · 练习包":""}</span><strong>${esc(l.title.split("｜").at(-1))}</strong></summary>
      <div class="lesson-body">
        ${l.id==="lesson-mfg"?'<p><a href="daily.html">从访谈到验收，进入完整日报实战</a></p>':""}
        <p><b>准备资料　</b>${esc(l.materials)}</p>
        ${l.id==="lesson-schedule"?"<p>练习包里有教师、学员、班级、课表、上课记录五张表。教室编号已写在班级表和课表里。</p>":""}
        ${l.materialFile?`<a class="download" download href="${esc(l.materialFile)}">下载练习包（CSV 压缩包）</a>`:""}
        <p><b>从哪里开始　</b>${esc(l.entry)}</p>
        <div class="checkline"><b>试着核对</b>${note}</div>
        <div class="lesson-note"><b>${esc(l.tag)}</b><p>${esc(l.limit)}</p><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">参考官方教程</a></div>
        ${l.steps.map((s,i) => `<section class="exercise"><div class="eyebrow">第 ${i+1} 步</div><h3>${esc(s.title)}</h3><p>${esc(s.do)}</p>
          ${s.prompt?prompt(s.prompt):""}${s.check?`<p><b>检查　</b>${esc(s.check)}</p>`:""}</section>`).join("")}
      </div>
    </details>`;
  }).join("");
  function route() {
    const target = $(location.hash.slice(1));
    if (!target) return;
    if (target.matches("details")) target.open = true;
    requestAnimationFrame(()=>target.scrollIntoView({behavior:"instant",block:"start"}));
  }
  window.addEventListener("hashchange",route);
  route();
})();
