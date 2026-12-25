(() => {
  const form=document.getElementById('numbers');
  const controls=[...form.querySelectorAll('input')];
  const status=document.getElementById('mathStatus');
  const targets=[3400,3400/3800*100,3324/3400*100,884/960*100].map(n=>Math.round(n*100)/100);
  const suggestions=['只加四行班次明细，不要再加日汇总。','用实际除以计划。','用良品除以检验数。','用运行分钟除以计划分钟。'];
  form.addEventListener('input',e=>{
    status.textContent='';
    e.target.removeAttribute('aria-invalid');
  });
  form.addEventListener('submit',e=>{
    e.preventDefault();
    let bad=[];
    controls.forEach((input,i)=>{
      let raw=input.value.trim();
      if(i)raw=raw.replace(/[％%]$/,'').trim();
      if(!i && /^\d{1,3}(,\d{3})+$/.test(raw))raw=raw.replaceAll(',','');
      const valid=/^\d+(\.\d+)?$/.test(raw)&&Math.abs(Number(raw)-targets[i])<=(i?0.010000001:0);
      input.setAttribute('aria-invalid',!valid);
      if(!valid)bad.push(i);
    });
    status.textContent=bad.length?'请复核'+bad.map(i=>['实际产量','达成率','良率','稼动率'][i]).join('、')+'。'+suggestions[bad[0]]:'四项复算通过。下一步测试缺明细和重复导入。';
    if(bad.length)controls[bad[0]].focus();
  });
})();
