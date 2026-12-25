(() => {
  "use strict";
  const layout = document.querySelector(".ext-layout");
  const index = layout.querySelector(".ext-index");
  const links = [...index.querySelectorAll("a")];
  const picker = index.querySelector("select");
  const articles = [...layout.querySelectorAll(".ext-lesson")];
  layout.classList.add("enhanced");

  function showLesson(id, scroll, focus) {
    const current = articles.find(article => article.id === id) || articles[0];
    for (const article of articles) article.hidden = article !== current;
    for (const link of links) {
      if (link.hash.slice(1) === current.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    picker.value = current.id;
    if (focus) current.querySelector("h2").focus({preventScroll: true});
    if (scroll) current.scrollIntoView({block:"start",behavior:"instant"});
  }

  function choose(id, focus) {
    if (location.hash !== "#" + id) history.pushState(null, "", "#" + id);
    showLesson(id, true, focus);
  }
  index.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
    event.preventDefault();
    choose(link.hash.slice(1), true);
  });
  picker.addEventListener("change", () => choose(picker.value, false));
  window.addEventListener("hashchange", () => {
    if (location.hash === "#main" || location.hash === "#topics") return;
    showLesson(location.hash.slice(1), !!location.hash, false);
  });
  showLesson(location.hash.slice(1), false, false);
})();
