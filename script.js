    const chapters = {
      2027: { phase: "Discovery", title: "Finding My Own Voice.", subtitle: "나만의 색과 정체성을 견고히 하는 해." },
      2028: { phase: "Discovery", title: "Beyond the Familiar.", subtitle: "나의 표현 방식을 넓히고 실제 작업으로 연결한다.", items: [["Creative Practice", "그림과 디지털 창작을 아우르는 다양한 형식을 실험하고 작품을 꾸준히 공개한다."], ["Outside Perspective", "외부 피드백과 실제 반응에서 나의 강점과 발전 가능성을 확인한다."], ["Life & Love", "개인의 시간과 관계를 함께 지켜 가는 생활 방식을 발전시킨다."]] },
      2029: { phase: "Discovery", title: "Evidence of Growth.", subtitle: "축적된 결과로 다음 단계의 가능성을 검증한다.", items: [["Talent", "작품과 성장 과정을 비교해 남다르게 발전한 영역을 찾아낸다."], ["Direction", "가장 가능성 높은 표현 방식과 창작 프로젝트를 선별한다."], ["Foundation", "직업과 경제, 관계의 실제 조건을 점검해 다음 시기의 기반을 마련한다."]] },
      2030: { phase: "Focus", title: "Choose What Matters.", subtitle: "나의 강점이 가장 잘 드러나는 방향을 선택한다.", items: [["Creative Focus", "검증된 영역에 더 많은 시간을 쓰고 불필요한 목표는 줄인다."], ["Career", "전문성과 창작 활동이 서로 도움이 되는 일의 구조를 설계한다."], ["Life Design", "관계와 개인의 성장에 필요한 생활 조건을 현실적으로 조율한다."]] },
      2031: { phase: "Focus", title: "Go Deeper.", subtitle: "선택한 영역의 전문성과 표현의 깊이를 더한다.", items: [["Craft", "한 단계 높은 기술과 완성도를 목표로 집중해서 작업한다."], ["Publication", "축적해 온 작품을 시리즈, 출판 또는 디지털 프로젝트로 발전시킨다."], ["Rhythm", "몰입과 휴식, 소중한 사람과 함께하는 시간의 균형을 지킨다."]] },
      2032: { phase: "Focus", title: "Build the Ground.", subtitle: "창작과 일상이 안정적으로 공존하는 기반을 만든다.", items: [["Practice", "중장기적으로 지속 가능한 작업 환경과 창작 루틴을 정착시킨다."], ["Independence", "실제 수입과 자산, 시간 여건을 검토해 다음 단계의 선택지를 마련한다."], ["Relationship", "서로의 미래와 개인의 정체성을 함께 존중하는 관계를 발전시킨다."]] },
      2033: { phase: "Identity", title: "A World of My Own.", subtitle: "나만의 관점과 색이 담긴 독자적인 작품 세계를 구축한다.", items: [["Own Work", "디자인·기술·표현을 결합한 대표 프로젝트를 발전시킨다."], ["Voice", "작품 전반에서 드러나는 나만의 미적 기준과 관점을 다듬는다."], ["Life", "창작이 일시적인 프로젝트가 아닌 일상의 일부가 되도록 한다."]] },
      2034: { phase: "Identity", title: "Connect With the World.", subtitle: "나만의 창작을 외부와 연결한다.", items: [["Audience", "작품을 공개하고 함께할 사람, 독자와 관객을 만난다."], ["Opportunity", "협업과 출판, 전시 등 실제로 가능한 기회를 탐색한다."], ["Sustainability", "가치와 수익의 가능성을 검증해 지속 가능한 방식으로 이어 간다."]] },
      2035: { phase: "Identity", title: "More Room to Choose.", subtitle: "축적된 전문성과 창작을 바탕으로 삶의 선택권을 넓힌다.", items: [["Independence", "경제적 여건과 실제 성과를 바탕으로 일의 형태를 선택한다."], ["Creation", "타인의 기대보다 스스로 가치 있다고 판단하는 작업에 집중한다."], ["Freedom", "건강과 관계, 자신만의 시간을 충분히 누릴 수 있는 삶을 준비한다."]] },
      2036: { phase: "Freedom", title: "Life on My Own Terms.", subtitle: "나의 방식으로 살아가고, 사랑하며, 계속 창작한다.", items: [["Meaning", "내 삶에 의미 있는 일과 사람에게 시간을 사용한다."], ["Creative Life", "지난 10년의 작업과 기록을 돌아보고 나의 작품 세계를 이어 간다."], ["The Next Chapter", "50세 이후의 새로운 10년을 지금의 경험과 가능성으로 설계한다."]] }
    };
    const q = selector => document.querySelector(selector);
    const pages = [...document.querySelectorAll("[data-page]")];
    const years = [...document.querySelectorAll("[data-year]")];
    const next = q("#next"), prev = q("#prev"), nav = q("#nav"), pageNo = q("#page-no");
    const future = q("#future");
    const nextLabels = ["2027년 계획 보기", "창작 계획", "관계 계획", "직업·경제 계획", "일상·공간 계획", "취향·자기다움", "10년 로드맵으로"];
    let currentPage = 0, futureMode = false;
    const now = new Date(), actualYear = now.getFullYear(), marker = Math.min(2036, Math.max(2027, actualYear));
    years.forEach(btn => {
      const active = Number(btn.dataset.year) === marker;
      btn.classList.toggle("current", active);
      if (active) btn.setAttribute("aria-current", "date"); else btn.removeAttribute("aria-current");
    });
    q("#position").textContent = actualYear < 2027 ? `${actualYear}년 ${now.getMonth() + 1}월 · 2027년을 준비하는 시간` : actualYear <= 2036 ? `현재 ${actualYear}년 · ${chapters[actualYear].phase} 단계` : "10년의 기록을 돌아보는 시간";
    function moveToTop(target, focus) {
      window.scrollTo(0, 0);
      if (focus && target) target.focus({ preventScroll: true });
    }
    function showPage(index, { focus = true } = {}) {
      if (index < 0 || index >= pages.length) return;
      currentPage = index;
      futureMode = false;
      future.hidden = true;
      pages.forEach((el, i) => el.hidden = i !== index);
      pageNo.textContent = String(index + 1).padStart(2, "0") + " / " + String(pages.length).padStart(2, "0");
      prev.hidden = index === 0;
      nav.classList.toggle("single", index === 0);
      prev.textContent = "이전";
      next.textContent = nextLabels[index];
      moveToTop(pages[index].querySelector("h1,h2"), focus);
    }
    function showYear(year) {
      if (year === 2027) { showPage(1); return }
      const data = chapters[year];
      if (!data) return;
      futureMode = true;
      pages.forEach(el => el.hidden = true);
      future.hidden = false;
      pageNo.textContent = String(year);
      q("#future-phase").textContent = data.phase + " · " + (year - 1986) + "세";
      q("#future-year").textContent = year;
      q("#future-title").textContent = data.title;
      q("#future-subtitle").textContent = data.subtitle;
      const list = q("#future-list"); list.replaceChildren();
      data.items.forEach(([title, desc]) => {
        const li = document.createElement("li"), div = document.createElement("div"), b = document.createElement("b"), p = document.createElement("p");
        b.textContent = title; p.textContent = desc; div.append(b, p); li.append(div); list.append(li);
      });
      prev.hidden = false; prev.textContent = "10년 로드맵"; nav.classList.remove("single");
      next.textContent = "2027년 계획";
      moveToTop(q("#future-title"), true);
    }
    prev.addEventListener("click", () => futureMode ? showPage(0) : showPage(currentPage - 1));
    next.addEventListener("click", () => futureMode ? showPage(1) : showPage(currentPage === pages.length - 1 ? 0 : currentPage + 1));
    q("#home-btn").addEventListener("click", () => showPage(0));
    years.forEach(btn => btn.addEventListener("click", () => showYear(Number(btn.dataset.year))));
    document.querySelectorAll("[data-jump]").forEach(btn => btn.addEventListener("click", () => showPage(Number(btn.dataset.jump))));
    showPage(0, { focus: false });