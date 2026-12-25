(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const nav = byId('industries');
  const tabs = [...nav.querySelectorAll('a')];
  const sectors = [...document.querySelectorAll('.sector')];
  const fields = [...byId('audit').querySelectorAll('select')];
  const records = new Map();
  let current;
  function count() {
    byId('count').textContent = '已记录 ' + fields.filter(el => el.selectedIndex > 0).length + ' / ' + fields.length + ' 项';
  }
  // State lives in this page only. A blank worksheet is also useful before an on-site visit.
  function switchTo(next) {
    if (current === next) return;
    if (current) records.set(current.id, fields.map(field => field.selectedIndex));
    current = next;
    sectors.forEach(el => {el.hidden = el !== current});
    tabs.forEach(a => {
      if (a.hash === '#' + current.id) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
    fields.forEach((field,i) => field.selectedIndex = records.get(current.id)?.[i] || 0);
    byId('context').textContent = '当前场景 · ' + current.dataset.title;
    count();
  }
  function route() {
    const next = sectors.find(el => '#' + el.id === location.hash);
    const previous = sectors.find(el => el.id === history.state?.sector);
    switchTo(next || previous || (location.hash ? current : null) || sectors[0]);
    history.replaceState({sector:current.id}, '');
    if (next) nav.scrollIntoView({block:'start', behavior:'instant'});
  }
  nav.addEventListener('click',event => {
    const a = event.target.closest('a');
    if (!a || event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (location.hash !== a.hash) history.pushState({sector:a.hash.slice(1)}, '', a.hash);
    switchTo(byId(a.hash.slice(1)));
    if (nav.getBoundingClientRect().top < document.querySelector('.mast').offsetHeight) nav.scrollIntoView();
  });
  route();
  addEventListener('hashchange', route);
  byId('audit').addEventListener('change', count);
  byId('savecheck').hidden = false;
  byId('export').onclick = () => {
    const title = current.dataset.title;
    const rows = ['产品能力与交付边界 · ' + title, '实机核验单  /  用户自查记录', '',
      '核验日期 __________   测试环境与版本 __________   复核人 __________',
      '请勿填写账号密码、令牌或客户个人信息。仅在授权环境使用虚构数据。', ''];
    fields.forEach((field,i) => {
      rows.push((i+1) + '. ' + field.labels[0].textContent + '  [' + field.value + ']',
        byId('hint'+i).textContent, '实际结果 __________   脱敏证据编号 __________   后续动作 __________','');
    });
    rows.push('试点参考（虚构，未交付）', ...[...current.querySelectorAll('details:last-child .explain > p:not(.origin8,.next8)')].map(p => p.textContent.replace(p.firstChild.textContent, p.firstChild.textContent + '  ')));
    rows.push('', '相关来源', ...[...new Set([...current.querySelectorAll('a[href^="https://"]')].map(a => a.textContent + '  ' + a.href))]);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(['\ufeff',rows.join('\r\n')],{type:'application/octet-stream'}));
    link.download = 'verification-' + current.id + '.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href),30000);
  };
})();
