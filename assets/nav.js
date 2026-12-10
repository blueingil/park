function renderHeaderAndNav(activeKey) {
  const menus = [
    { key: "info", label: "공원 안내", href: "./index.html" },
    { key: "guide", label: "단계별 안내", href: "./guide.html" },
    { key: "map", label: "지도그림", href: "./map.html" },
    { key: "notice", label: "공지사항", href: "./notice.html" }
  ];

  const mount = document.getElementById("site-header-nav");
  if (!mount) return;

  mount.innerHTML = `
    <header class="bg-gradient-to-r from-[#d9f2e1] via-[#eaf7ee] to-[#d6efe0] border-b border-emerald-200">
      <div class="max-w-[1380px] mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3.5">
          <div class="w-12 h-12 rounded-2xl bg-white/85 border border-emerald-200 flex items-center justify-center shadow-sm">
            <svg viewBox="0 0 64 64" class="w-9 h-9">
              <polygon points="22,10 10,34 34,34" fill="#15803d"/>
              <polygon points="22,22 8,46 36,46" fill="#16a34a"/>
              <rect x="19" y="46" width="6" height="10" rx="2" fill="#78350f"/>
              <circle cx="44" cy="28" r="13" fill="#4ade80"/>
              <rect x="41.5" y="40" width="5" height="16" rx="2" fill="#78350f"/>
            </svg>
          </div>
          <div>
            <h1 class="text-2xl font-black text-[#0f5132] tracking-tight">공원관리팀</h1>
            <p class="text-xs sm:text-sm font-bold text-slate-700">공원 및 이용시설 안내</p>
          </div>
        </div>
        <p class="text-sm sm:text-base font-bold text-[#14532d]">
          시민과 함께하는 쾌적한 공원, 행복한 도시
        </p>
      </div>
    </header>

    <nav aria-label="주요 메뉴" class="bg-white border-b border-emerald-200 sticky top-0 z-40 shadow-xs">
      <div class="max-w-[1380px] mx-auto px-6 py-2.5 flex flex-wrap items-center gap-2">
        ${menus.map(m => {
          const active = m.key === activeKey;
          const style = active
            ? "bg-[#0d6e3f] text-white shadow-sm"
            : "text-slate-700 hover:bg-emerald-50 hover:text-[#0f5132]";
          return `<a href="${m.href}" class="px-4 py-1.5 rounded-full text-sm font-bold transition ${style}">${m.label}</a>`;
        }).join("")}
      </div>
    </nav>
  `;
}

function getFallbackImage(label) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="280" viewBox="0 0 480 280">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#dcfce7"/>
          <stop offset="100%" stop-color="#bbf7d0"/>
        </linearGradient>
      </defs>
      <rect width="480" height="280" fill="url(#bg)"/>
      <path d="M0 215 Q120 175 240 210 T480 195 L480 280 L0 280 Z" fill="#4ade80"/>
      <path d="M0 232 Q160 205 320 230 T480 220 L480 280 L0 280 Z" fill="#22c55e"/>
      <circle cx="240" cy="115" r="38" fill="#15803d"/>
      <rect x="228" y="125" width="24" height="58" rx="4" fill="#166534"/>
      <text x="240" y="258" font-family="sans-serif" font-size="15" font-weight="bold" fill="#064e3b" text-anchor="middle">${label}</text>
    </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}
