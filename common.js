(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const escape = v => String(v ?? "").replace(/[&<>"']/g, x => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
  const prompt = (text, title = "试试这条指令") => `<div class="promptstrip internal"><div><b>${escape(title)}</b><button type="button" class="copy" aria-live="polite">复制指令</button></div><pre>${escape(text)}</pre></div>`;
  const savedKey = "industry-ai-playbook-public-saved-v1";
  function readSaved() {
    try {
      const ids = JSON.parse(localStorage.getItem(savedKey));
      if (Array.isArray(ids)) return new Set(ids.filter(id => typeof id === "string"));
    } catch {}
    return new Set();
  }
  if ($("savedCount")) $("savedCount").textContent = readSaved().size;
  window.Lab = {$, escape, prompt, savedKey, readSaved};
  const menu = $("menu"), toggle = $("menuToggle");
  function openMenu(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  }
  toggle.onclick = () => openMenu(!menu.classList.contains("open"));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("open")) {openMenu(false); toggle.focus()}
  });
  document.addEventListener("focusin", e => {if (!e.target.closest(".mast")) openMenu(false)});
  document.addEventListener("click", async e => {
    if (!e.target.closest("#menuToggle")) openMenu(false);
    const btn = e.target.closest(".copy");
    if (!btn) return;
    const pre = btn.closest(".promptstrip").querySelector("pre"), text = pre.textContent;
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true }
    catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      (btn.closest("dialog") || document.body).append(area);
      area.select();
      try {ok = document.execCommand("copy")} catch {}
      area.remove();
      btn.focus({preventScroll:true});
    }
    clearTimeout(btn.reset);
    btn.textContent = ok ? "已复制" : "请选择文字手动复制";
    if (!ok) { const range = document.createRange(); range.selectNodeContents(pre); window.getSelection().removeAllRanges(); window.getSelection().addRange(range) }
    btn.reset = setTimeout(() => btn.textContent = btn.dataset.label || "复制指令", 2300);
  });
  // Provide standalone, offline copies of the text on the page. Static hrefs still work without JS.
  function fileLink(link,body){
    if(!link || !URL.createObjectURL)return;
    link.href=URL.createObjectURL(new Blob([body],{type:'application/octet-stream'}));
  }
  for (const template of document.querySelectorAll('.blank')) {
    const heading=template.querySelector('summary').textContent.replace(/模板$/,'');
    fileLink(template.querySelector('a[download]'),heading+'\n──────────────────\n'+template.querySelector('pre').textContent+'\n');
  }
  if($('offlinePages'))fileLink(document.querySelector('a[download="read-only.json"]'),$('offlinePages').textContent);
  const links = [...menu.children];
  function updateNav() {
    const page = location.pathname.split("/").pop() || "index.html";
    const group = {
      "path.html":"index.html", "howto.html":"index.html", "field.html":"capabilities.html",
      "delivery.html":"capabilities.html","education.html":"capabilities.html",
      "daily.html":"cases.html","advanced.html":"cases.html"
    }[page] || page;
    for (const link of links) {
      if (link.getAttribute("href") === group) link.setAttribute("aria-current",group===page?"page":"location");
      else link.removeAttribute("aria-current");
    }
  }
  const anchors = [...document.querySelectorAll(".contents a")];
  function trackSection() {
    const active = anchors.filter(a=>$(a.hash.slice(1))?.getBoundingClientRect().top<=155).at(-1);
    for (const a of anchors) {
      if(a===active)a.setAttribute("aria-current","location");
      else a.removeAttribute("aria-current");
    }
  }
  function openDeepLink() {
    const target=$(location.hash.slice(1));
    if(target?.matches("details")) {
      target.open=true;
      for(let p=target.parentElement;p;p=p.parentElement) if (p.matches("details")) p.open=true;
      requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));
    }
  }
  openDeepLink();
  addEventListener("hashchange",openDeepLink);
  addEventListener("scroll",trackSection,{passive:true});
  trackSection();
  addEventListener("resize",updateNav);
  updateNav();
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if(e.isIntersecting) { e.target.classList.add("arrived"); observer.unobserve(e.target) }
    }),{rootMargin:"0px 0px -6% 0px"});
    document.querySelectorAll(".band > .wrap > .split,.band > .split,.capabilities article,.lab-story,.roadmap > section:not(.brief)").forEach(el => observer.observe(el));
  }
})();
