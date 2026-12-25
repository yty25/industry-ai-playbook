(() => {
  const panel=document.getElementById('picker');
  const tree={
    start:['这次最重要的需求是什么？',[
      ['查资料、分析数据或整理文档','analysis'],
      ['团队要反复录入、流转或查看','team'],
      ['从现有业务系统持续更新','sync'],
      ['定时跟进或让多人向 AI 提问','agent']]],
    analysis:['需要持续跟进吗？',[['这次给我一份可核对的报告','doubao'],['多人长期咨询同一套规则','agent'],['只要共享文档或现成审批','native']]],
    team:['标准流程和表格能满足吗？',[['现有审批和云文档已经够用','native'],['表单、状态、筛选和提醒即可','base'],['需要独立页面、保存和自定义操作','app']]],
    app:['客户是否有专有部署或复杂事务要求？',[['常规托管与独立应用足够','miaoda'],['必须专有部署或需要复杂事务','custom']]],
    sync:['系统方能提供什么？',[['有文档、已批准的只读接口和沙箱','api'],['只能定期提供固定格式的文件','team'],['没有接口，也没有获准的导出','legacy']]]
  };
  const stack=['start'];
  function render(move) {
    const key=stack.at(-1);
    const q=tree[key];
    panel.replaceChildren();
    if(q){
      let h=document.createElement('h3');
      h.textContent=q[0];h.tabIndex=-1;
      panel.append(h);
      for(const [label,value] of q[1]){
        const button=document.createElement('button');
        button.className='choice';
        button.textContent=label;
        button.onclick=()=>{stack.push(value);render(true)};
        panel.append(button);
      }
    } else {
      const source=document.getElementById(key);
      const heading=document.createElement('h3');
      heading.tabIndex=-1;
      heading.textContent=key==='legacy'?'暂停接入，先确认合法来源':'建议先看「'+source.querySelector('summary').textContent+'」';
      panel.append(heading,source.querySelector('.fold').cloneNode(true));
    }
    if(stack.length>1){
      const more=document.createElement('div');more.className='actions';
      for(const [label,action] of [['上一步',()=>stack.pop()],['重新选择',()=>stack.splice(1)]]){
        const b=document.createElement('button');b.textContent=label;b.className='link';
        b.onclick=()=>{action();render(true)};more.append(b);
      }
      panel.append(more);
    }
    if(move) {
      panel.firstElementChild.focus({preventScroll:true});
      if(panel.getBoundingClientRect().top<85)panel.scrollIntoView({block:'start'});
    }
  }
  render(false);
})();
