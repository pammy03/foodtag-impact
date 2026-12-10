// sidebar.js
function injectSidebar() {
  const userData = JSON.parse(localStorage.getItem("userData"));

  if (!userData) {
    window.location.href = "index.html";
    return;
  }

  // 1. เมนูพื้นฐาน (เปลี่ยนชื่อเป็น Saved Tags ตามที่ต้องการ)
  let navItems = `
    <a href="dashboard.html" id="nav-dashboard" class="flex items-center gap-3 px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-800 rounded-lg font-semibold text-base transition-all">
      <span class="material-symbols-outlined text-[24px]">dashboard</span> Saved Tags
    </a>
  `;

  // 2. เมนูสำหรับ Admin และ Super Admin (สลับ Ingredients ขึ้นก่อน Menus)
  if (userData.role === "Admin" || userData.role === "Super Admin") {
    navItems += `
      <a href="ing-database.html" id="nav-ing-db" class="flex items-center gap-3 px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-800 rounded-lg font-semibold text-base transition-all">
        <span class="material-symbols-outlined text-[24px]">category</span> Ingredients Gallery
      </a>
      <a href="menu-database.html" id="nav-menu-db" class="flex items-center gap-3 px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-800 rounded-lg font-semibold text-base transition-all">
        <span class="material-symbols-outlined text-[24px]">database</span> Menus
      </a>
      <a href="bg-database.html" id="nav-bg-db" class="flex items-center gap-3 px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-800 rounded-lg font-semibold text-base transition-all">
        <span class="material-symbols-outlined text-[24px]">wallpaper</span> Backgrounds
      </a>
      <a href="divider-database.html" id="nav-divider-db" class="flex items-center gap-3 px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-800 rounded-lg font-semibold text-base transition-all">
        <span class="material-symbols-outlined text-[24px]">horizontal_rule</span> Divider Gallery
      </a>
      <a href="badge-database.html" id="nav-badge-db" class="flex items-center gap-3 px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-800 rounded-lg font-semibold text-base transition-all">
        <span class="material-symbols-outlined text-[24px]">verified</span> Badge Gallery
      </a>
      <button type="button" onclick="openSettingsModal()" id="nav-global-settings" class="flex items-center gap-3 px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-800 rounded-lg font-semibold text-base transition-all w-full text-left">
        <span class="material-symbols-outlined text-[24px]">settings</span> Global Settings
      </button>
    `;
  }

  // 3. เมนูพิเศษ สำหรับ Super Admin
  if (userData.role === "Super Admin") {
    navItems += `
      <hr class="my-3 border-slate-200">
      <a href="font-database.html" id="nav-font-db" class="flex items-center gap-3 px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-800 rounded-lg font-semibold text-base transition-all">
        <span class="material-symbols-outlined text-[24px]">font_download</span> Font Gallery
      </a>
      <a href="logs.html" id="nav-logs" class="flex items-center gap-3 px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-800 rounded-lg font-semibold text-base transition-all">
        <span class="material-symbols-outlined text-[24px]">history</span> Activity Logs
      </a>
      <a href="users-management.html" id="nav-users" class="flex items-center gap-3 px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-800 rounded-lg font-semibold text-base transition-all">
        <span class="material-symbols-outlined text-[24px]">manage_accounts</span> User Management
      </a>
      <a href="analytics.html" id="nav-analytics" class="flex items-center gap-3 px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-800 rounded-lg font-semibold text-base transition-all">
        <span class="material-symbols-outlined text-[24px]">insights</span> Analytics & Insights
      </a>
    `;
  }

  const sidebarHTML = `
    <aside class="w-72 bg-white border-r border-slate-200 flex flex-col p-6 shrink-0 z-10 h-full shadow-sm">
      <div class="text-center shrink-0 mb-8 mt-2">
        <img src="images/Impact_Logo.png" alt="IMPACT Logo" class="h-10 mx-auto object-contain" onerror="this.parentNode.style.display = 'none'" />
      </div>

      <div class="bg-slate-50 border border-slate-100 p-5 rounded-2xl mb-8 flex items-center gap-4 shrink-0">
        <div class="w-12 h-12 bg-[#003B71] rounded-full flex items-center justify-center text-white font-bold shrink-0 shadow-sm">
          <span class="material-symbols-outlined text-2xl">person</span>
        </div>
        <div class="overflow-hidden flex flex-col justify-center">
          <p id="sidebarProfileName" class="font-bold text-base text-slate-800 truncate text-left">${userData.name}</p>
          <div class="mt-1.5 flex">
            ${userData.role === 'Super Admin' 
              ? `<span class="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-200 shadow-sm">SUPER ADMIN</span>`
              : userData.role === 'Admin'
              ? `<span class="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 shadow-sm">ADMIN</span>`
              : `<span class="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200 shadow-sm">STAFF</span>`
            }
          </div>
        </div>
      </div>

      <nav class="space-y-1.5 flex-1 overflow-y-auto overflow-x-hidden min-h-0 pr-1" id="nav-wrapper">
        ${navItems}
      </nav>
      
      <div class="mt-auto flex flex-col gap-1 border-t border-slate-100 pt-3 shrink-0">
        <button type="button" onclick="showMyProfileModal()" class="flex items-center gap-3 text-slate-500 font-bold px-4 py-3 hover:bg-slate-50 hover:text-slate-800 rounded-xl transition-all w-full text-left text-base">
          <span class="material-symbols-outlined text-[#006d4b] text-[24px]">manage_accounts</span> My Account
        </button>

        <button type="button" onclick="showLogoutModal()" class="flex items-center gap-3 text-red-500 font-bold px-4 py-3 hover:bg-red-50 rounded-xl transition-all w-full text-left text-base">
          <span class="material-symbols-outlined text-[24px]">logout</span> Log out
        </button>
      </div>
    </aside>
  `;

  const container = document.getElementById("sidebar-container");
  if (container) {
    container.innerHTML = sidebarHTML;

    // --- 🎯 Logic สำหรับปุ่มเขียว (Active Menu) ---
    let currentPage = window.location.pathname.split("/").pop();
    currentPage = currentPage.replace('.html', '');

    const menuMapping = {
      "dashboard": "nav-dashboard",
      "analytics": "nav-analytics",
      "ing-database": "nav-ing-db",
      "menu-database": "nav-menu-db",
      "bg-database": "nav-bg-db",
      "font-database": "nav-font-db",
      "divider-database": "nav-divider-db",
      "badge-database": "nav-badge-db",
      "logs": "nav-logs",
      "users-management": "nav-users",
    };

    const activeId =
      menuMapping[currentPage] || (currentPage === "" ? "nav-dashboard" : null);

    if (activeId) {
      const activeEl = document.getElementById(activeId);
      if (activeEl) {
        activeEl.classList.remove("text-slate-500");
        activeEl.classList.add("bg-emerald-50", "text-[#006d4b]");
      }
    }
  }

  // --- 🎯 สร้าง Modal บัญชีของฉัน (My Profile) ---
  if (!document.getElementById("myProfileModal")) {
    const profileModalHTML = `
      <div id="myProfileModal" class="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[99999] hidden flex items-center justify-center opacity-0 transition-opacity duration-300">
        <div class="bg-white rounded-[40px] shadow-2xl w-[90%] max-w-[460px] p-8 transform scale-95 transition-transform duration-300 flex flex-col relative" id="myProfileModalContent">
          <button type="button" onclick="closeMyProfileModal()" class="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-600 rounded-full transition-all">
            <span class="material-symbols-outlined text-2xl">close</span>
          </button>
          
          <div class="flex items-center gap-5 mb-6 pb-6 border-b border-slate-100">
            <div class="w-16 h-16 bg-[#003B71] rounded-full flex items-center justify-center text-white font-bold text-3xl shadow-lg shadow-[#003B71]/20">
              <span class="material-symbols-outlined text-4xl">person</span>
            </div>
            <div>
              <h3 class="text-xl font-black text-slate-800 tracking-tight leading-tight">${userData.name}</h3>
              <p class="text-[12px] font-bold text-slate-400 mt-0.5">Employee ID: ${userData.emp_id}</p>
            </div>
          </div>

          <form id="profileForm" onsubmit="saveMyProfile(event)" class="space-y-6">
            <div class="bg-[#f8fafc] p-5 rounded-3xl border-2 border-slate-200 transition-all" id="currentPassWrapper">
              <label class="block text-[16px] font-black text-slate-800 mb-3 ml-1">Verify current password to edit</label>
              <div class="flex flex-col gap-3">
                <div class="relative flex-1">
                  <input id="prof_current_password" 
                    class="w-full px-5 py-3.5 bg-white border border-slate-300 rounded-2xl focus:ring-4 focus:ring-[#003B71]/10 outline-none text-base font-bold shadow-sm placeholder:font-medium placeholder:text-slate-300 pr-14" 
                    placeholder="Current Password..." type="password" />
                  <button type="button" onclick="togglePasswordVisibility('prof_current_password', 'eye_icon_curr')" class="absolute right-4 top-3 text-slate-400">
                    <span id="eye_icon_curr" class="material-symbols-outlined text-2xl">visibility_off</span>
                  </button>
                </div>
                <button type="button" id="btnVerifyPass" onclick="manualVerifyPassword()" class="w-full py-3.5 bg-[#003B71] text-white rounded-2xl font-black hover:bg-slate-800 transition-all text-sm shadow-md">
                  Verify Now
                </button>
              </div>
            </div>

            <div id="lockedSection" class="opacity-30 pointer-events-none transition-all duration-500 space-y-5">
                <div>
                  <label class="block text-[16px] font-black text-slate-800 mb-2 ml-1">New password</label>
                  <div class="relative">
                    <input id="prof_password" class="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl outline-none text-sm font-semibold pr-14" placeholder="Leave blank to keep current" type="password" />
                    <button type="button" onclick="togglePasswordVisibility('prof_password', 'eye_icon_new')" class="absolute right-4 top-3 text-slate-400">
                      <span id="eye_icon_new" class="material-symbols-outlined text-2xl">visibility_off</span>
                    </button>
                  </div>
                </div>
                
                <div>
                  <label class="block text-[16px] font-black text-[#006d4b] mb-2 ml-1">Set 4-digit PIN (for recovery)</label>
                  <input id="prof_pin" class="w-full px-5 py-3.5 bg-[#f0fdf4] border border-[#006d4b]/30 rounded-2xl outline-none text-xl tracking-[0.5em] font-black text-center shadow-inner" placeholder="0000" type="password" maxlength="4" />
                </div>
            </div>
            
            <p id="profMessage" class="text-sm text-center font-black hidden py-3 rounded-2xl mt-2"></p>
            
            <div class="pt-2">
              <button type="submit" id="profSaveBtn" disabled class="w-full bg-slate-300 text-white font-black py-4 rounded-2xl transition-all flex items-center justify-center space-x-2 cursor-not-allowed text-base">
                <span id="profBtnText" class="text-[16px] font-black">Save changes</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", profileModalHTML);
  }

  // --- 🎯 สร้าง Modal Logout ---
  if (!document.getElementById("customLogoutModal")) {
    const logoutModalHTML = `
      <div id="customLogoutModal" class="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[99999] hidden flex items-center justify-center opacity-0 transition-opacity duration-300">
        <div class="bg-white rounded-[40px] shadow-2xl w-[420px] p-10 transform scale-95 transition-transform duration-300 flex flex-col items-center text-center" id="logoutModalContent">
          <div class="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6 border-4 border-white shadow-inner">
            <span class="material-symbols-outlined text-4xl font-bold">logout</span>
          </div>
          <h3 class="text-2xl font-black text-slate-800 mb-3">Log out?</h3>
          <p class="text-base text-slate-500 mb-10 font-medium px-4 whitespace-nowrap">Are you sure you want to log out?</p>
          <div class="flex gap-4 w-full">
            <button type="button" onclick="closeLogoutModal()" class="flex-1 py-4 border-2 border-slate-100 text-slate-500 font-black rounded-2xl hover:bg-slate-50 transition-colors text-base">Cancel</button>
            <button type="button" onclick="confirmLogout()" class="flex-1 py-4 bg-red-500 text-white font-black rounded-2xl hover:bg-red-600 shadow-xl shadow-red-200 transition-all text-base">Log out</button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", logoutModalHTML);
  }

  // --- 🎯 สร้าง Modal Global Settings ---
  if (!document.getElementById("settingsModal")) {
    const settingsModalHTML = `
      <div id="settingsModal" class="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[99999] hidden flex items-center justify-center opacity-0 transition-opacity duration-300">
        <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-w-[95vw] max-h-[90vh] flex flex-col transform scale-95 transition-transform duration-300" id="settingsModalContent">
          
          <!-- Header (Sticky) -->
          <div class="flex items-center justify-between p-6 md:p-8 border-b border-slate-100 shrink-0">
            <h3 class="text-2xl font-bold text-slate-800 flex items-center gap-3">
              <span class="material-symbols-outlined text-[#006d4b] text-[28px]">settings</span>
              Global Settings
            </h3>
            <button type="button" onclick="closeSettingsModal()" class="text-slate-400 hover:text-slate-600 transition-colors bg-slate-100 hover:bg-slate-200 p-2 rounded-full flex items-center justify-center">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>
          
          <!-- Body (Scrollable) -->
          <div class="p-6 md:p-8 overflow-y-auto space-y-8 custom-scroll">
            
            <!-- Text Defaults -->
            <div class="space-y-4">
              <h4 class="text-base font-bold text-[#006d4b] uppercase tracking-wider flex items-center gap-2"><span class="material-symbols-outlined text-[20px]">match_case</span> Text Defaults</h4>
              <div class="grid grid-cols-3 gap-5 p-5 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <label class="block text-sm font-bold text-slate-600 mb-2">Thai Font</label>
                  <select id="defFontTh" class="w-full pl-3 pr-8 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] appearance-none" style="-webkit-appearance: none; -moz-appearance: none; appearance: none; background-image: url(&quot;data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'/%3e%3c/svg%3e&quot;); background-repeat: no-repeat; background-position: right 0.75rem center; background-size: 1.2em;">
                      <option value="">Loading fonts...</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-bold text-slate-600 mb-2">Size (px)</label>
                  <input type="number" id="defFontSizeTh" class="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b]" value="22">
                </div>
                <div>
                  <label class="block text-sm font-bold text-slate-600 mb-2">Font Color</label>
                  <div class="flex items-center gap-2">
                    <input type="color" id="defFontColorTh" class="w-10 h-10 p-0 border-0 rounded cursor-pointer shrink-0" value="#0f172a" oninput="document.getElementById('defFontColorThText').value = this.value.toUpperCase()">
                    <input type="text" id="defFontColorThText" class="w-full px-3 py-2.5 text-sm uppercase font-mono border border-slate-200 rounded-lg outline-none focus:border-[#006d4b]" value="#0F172A" oninput="document.getElementById('defFontColorTh').value = this.value">
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-bold text-slate-600 mb-2">English Font</label>
                  <select id="defFontEn" class="w-full pl-3 pr-8 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] appearance-none" style="-webkit-appearance: none; -moz-appearance: none; appearance: none; background-image: url(&quot;data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'/%3e%3c/svg%3e&quot;); background-repeat: no-repeat; background-position: right 0.75rem center; background-size: 1.2em;">
                      <option value="">Loading fonts...</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-bold text-slate-600 mb-2">Size (px)</label>
                  <input type="number" id="defFontSizeEn" class="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b]" value="22">
                </div>
                <div>
                  <label class="block text-sm font-bold text-slate-600 mb-2">Font Color</label>
                  <div class="flex items-center gap-2">
                    <input type="color" id="defFontColorEn" class="w-10 h-10 p-0 border-0 rounded cursor-pointer shrink-0" value="#0f172a" oninput="document.getElementById('defFontColorEnText').value = this.value.toUpperCase()">
                    <input type="text" id="defFontColorEnText" class="w-full px-3 py-2.5 text-sm uppercase font-mono border border-slate-200 rounded-lg outline-none focus:border-[#006d4b]" value="#0F172A" oninput="document.getElementById('defFontColorEn').value = this.value">
                  </div>
                </div>
              <div class="col-span-3 grid grid-cols-2 gap-5 border-t border-slate-200 pt-5"><div><label class="block text-sm font-bold text-slate-600 mb-2">Thai Format</label><div class="def-fmt-toolbar" id="defFmtToolbarTh"><button type="button" id="defFmt-bold-Th" data-fmt="bold" title="ตัวหนา / Bold" onclick="defFmtToggle('Th','bold')" class="def-fmt-btn"><span class="material-symbols-outlined">format_bold</span></button><button type="button" id="defFmt-italic-Th" data-fmt="italic" title="ตัวเอียง / Italic" onclick="defFmtToggle('Th','italic')" class="def-fmt-btn"><span class="material-symbols-outlined">format_italic</span></button><button type="button" id="defFmt-underline-Th" data-fmt="underline" title="ขีดเส้นใต้ / Underline" onclick="defFmtToggle('Th','underline')" class="def-fmt-btn"><span class="material-symbols-outlined">format_underlined</span></button><button type="button" id="defFmt-strike-Th" data-fmt="strike" title="ขีดฆ่า / Strikethrough" onclick="defFmtToggle('Th','strike')" class="def-fmt-btn"><span class="material-symbols-outlined">strikethrough_s</span></button><div class="def-fmt-sep"></div><button type="button" id="defFmt-spacing-Th" data-fmt="spacing" title="ระยะห่างระหว่างตัวอักษร" onclick="defFmtTogglePanel('Th')" class="def-fmt-btn"><span class="material-symbols-outlined">format_letter_spacing</span></button><button type="button" id="defFmt-stroke-Th" data-fmt="stroke" title="ความหนาตัวอักษร / Thickness" onclick="defFmtToggleStrokePanel('Th')" class="def-fmt-btn"><span class="material-symbols-outlined">line_weight</span></button></div><div id="defSpacingPanelTh" class="hidden mt-2 p-3 bg-white border border-slate-200 rounded-xl shadow-md"><label class="block text-sm font-bold text-slate-600 mb-2">ระยะห่างระหว่างตัวอักษร</label><div class="flex items-center gap-3"><input type="range" id="defSpacingRangeTh" min="-50" max="300" step="1" value="0" oninput="defFmtSetSpacing('Th', this.value)" class="flex-1 accent-[#006d4b] cursor-pointer" /><input type="number" id="defSpacingNumTh" min="-50" max="300" value="0" oninput="defFmtSetSpacing('Th', this.value)" class="w-20 px-2 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] text-sm text-slate-600 text-center" /></div></div><div id="defStrokePanelTh" class="hidden mt-2 p-3 bg-white border border-slate-200 rounded-xl shadow-md"><div class="flex items-center justify-between mb-2"><label class="block text-sm font-bold text-slate-600">ความหนาตัวอักษร</label><button type="button" onclick="defFmtSetStroke('Th', 0)" class="text-[11px] font-bold text-slate-400 hover:text-[#006d4b] uppercase">Reset</button></div><div class="flex items-center gap-3"><input type="range" id="defStrokeRangeTh" min="-5" max="5" step="0.1" value="0" oninput="defFmtSetStroke('Th', this.value)" class="flex-1 accent-[#006d4b] cursor-pointer" /><input type="number" id="defStrokeNumTh" step="0.1" value="0" oninput="defFmtSetStroke('Th', this.value)" class="w-20 px-2 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] text-sm text-slate-600 text-center" /></div></div></div><div><label class="block text-sm font-bold text-slate-600 mb-2">English Format</label><div class="def-fmt-toolbar" id="defFmtToolbarEn"><button type="button" id="defFmt-bold-En" data-fmt="bold" title="ตัวหนา / Bold" onclick="defFmtToggle('En','bold')" class="def-fmt-btn"><span class="material-symbols-outlined">format_bold</span></button><button type="button" id="defFmt-italic-En" data-fmt="italic" title="ตัวเอียง / Italic" onclick="defFmtToggle('En','italic')" class="def-fmt-btn"><span class="material-symbols-outlined">format_italic</span></button><button type="button" id="defFmt-underline-En" data-fmt="underline" title="ขีดเส้นใต้ / Underline" onclick="defFmtToggle('En','underline')" class="def-fmt-btn"><span class="material-symbols-outlined">format_underlined</span></button><button type="button" id="defFmt-strike-En" data-fmt="strike" title="ขีดฆ่า / Strikethrough" onclick="defFmtToggle('En','strike')" class="def-fmt-btn"><span class="material-symbols-outlined">strikethrough_s</span></button><button type="button" id="defFmt-caps-En" data-fmt="caps" title="ตัวพิมพ์ใหญ่ / Caps" onclick="defFmtToggle('En','caps')" class="def-fmt-btn"><span class="def-fmt-aa">aA</span></button><div class="def-fmt-sep"></div><button type="button" id="defFmt-spacing-En" data-fmt="spacing" title="ระยะห่างระหว่างตัวอักษร" onclick="defFmtTogglePanel('En')" class="def-fmt-btn"><span class="material-symbols-outlined">format_letter_spacing</span></button><button type="button" id="defFmt-stroke-En" data-fmt="stroke" title="ความหนาตัวอักษร / Thickness" onclick="defFmtToggleStrokePanel('En')" class="def-fmt-btn"><span class="material-symbols-outlined">line_weight</span></button></div><div id="defSpacingPanelEn" class="hidden mt-2 p-3 bg-white border border-slate-200 rounded-xl shadow-md"><label class="block text-sm font-bold text-slate-600 mb-2">ระยะห่างระหว่างตัวอักษร</label><div class="flex items-center gap-3"><input type="range" id="defSpacingRangeEn" min="-50" max="300" step="1" value="0" oninput="defFmtSetSpacing('En', this.value)" class="flex-1 accent-[#006d4b] cursor-pointer" /><input type="number" id="defSpacingNumEn" min="-50" max="300" value="0" oninput="defFmtSetSpacing('En', this.value)" class="w-20 px-2 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] text-sm text-slate-600 text-center" /></div></div><div id="defStrokePanelEn" class="hidden mt-2 p-3 bg-white border border-slate-200 rounded-xl shadow-md"><div class="flex items-center justify-between mb-2"><label class="block text-sm font-bold text-slate-600">ความหนาตัวอักษร</label><button type="button" onclick="defFmtSetStroke('En', 0)" class="text-[11px] font-bold text-slate-400 hover:text-[#006d4b] uppercase">Reset</button></div><div class="flex items-center gap-3"><input type="range" id="defStrokeRangeEn" min="-5" max="5" step="0.1" value="0" oninput="defFmtSetStroke('En', this.value)" class="flex-1 accent-[#006d4b] cursor-pointer" /><input type="number" id="defStrokeNumEn" step="0.1" value="0" oninput="defFmtSetStroke('En', this.value)" class="w-20 px-2 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] text-sm text-slate-600 text-center" /></div></div></div></div>
                </div>
            </div>
            
            <!-- Slot Badge Defaults -->
            <div class="space-y-4">
              <h4 class="text-base font-bold text-[#006d4b] uppercase tracking-wider flex items-center gap-2"><span class="material-symbols-outlined text-[20px]">sell</span> Slot Badge Defaults</h4>
              <div class="grid grid-cols-1 gap-5 p-5 bg-slate-50 rounded-xl border border-slate-200">
                <div class="flex items-center gap-3">
                  <label class="text-sm font-bold text-slate-600 whitespace-nowrap">Enable Badge</label>
                  <label class="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" id="defShowBadge" class="sr-only peer" checked>
                    <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#006d4b]"></div>
                  </label>
                </div>
                
                <div id="globalSettingsBadgeList">
                  <div class="flex items-center justify-center p-4 text-sm text-slate-500">
                     <span class="material-symbols-outlined animate-spin mr-2">progress_activity</span> Loading badges...
                  </div>
                </div>
              </div>
            </div>

            <!-- Slot Header Defaults -->
            <div class="space-y-4">
              <h4 class="text-base font-bold text-[#006d4b] uppercase tracking-wider flex items-center gap-2"><span class="material-symbols-outlined text-[20px]">title</span> Slot Header Defaults</h4>
              <div class="grid grid-cols-3 gap-5 p-5 bg-slate-50 rounded-xl border border-slate-200">
                <div class="col-span-3">
                  <div class="flex items-center gap-3 mb-2">
                    <label class="text-sm font-bold text-slate-600 whitespace-nowrap">Show Header</label>
                    <label class="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" id="defShowHeader" class="sr-only peer">
                      <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#006d4b]"></div>
                    </label>
                  </div>
                </div>
                <div class="col-span-3">
                  <label class="block text-sm font-bold text-slate-600 mb-2">Header Text</label>
                  <input type="text" id="defHeaderText" class="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b]" value="Menu">
                </div>
                <div>
                  <label class="block text-sm font-bold text-slate-600 mb-2">Font</label>
                  <select id="defHeaderFont" class="w-full pl-3 pr-8 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] appearance-none" style="-webkit-appearance: none; -moz-appearance: none; appearance: none; background-image: url(&quot;data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'/%3e%3c/svg%3e&quot;); background-repeat: no-repeat; background-position: right 0.75rem center; background-size: 1.2em;">
                      <option value="">Loading fonts...</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-bold text-slate-600 mb-2">Size (px)</label>
                  <input type="number" id="defHeaderFontSize" class="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b]" value="30">
                </div>
                <div>
                  <label class="block text-sm font-bold text-slate-600 mb-2">Font Color</label>
                  <div class="flex items-center gap-2">
                    <input type="color" id="defHeaderFontColor" class="w-10 h-10 p-0 border-0 rounded cursor-pointer shrink-0" value="#1e293b" oninput="document.getElementById('defHeaderFontColorText').value = this.value.toUpperCase()">
                    <input type="text" id="defHeaderFontColorText" class="w-full px-3 py-2.5 text-sm uppercase font-mono border border-slate-200 rounded-lg outline-none focus:border-[#006d4b]" value="#1E293B" oninput="document.getElementById('defHeaderFontColor').value = this.value">
                  </div>
                </div>
                <div class="col-span-3">
                  <label class="block text-sm font-bold text-slate-600 mb-2">Header Format</label>
                  <div class="def-fmt-toolbar" id="defFmtToolbarHeader"><button type="button" id="defFmt-bold-Header" data-fmt="bold" title="ตัวหนา / Bold" onclick="defFmtToggle('Header','bold')" class="def-fmt-btn"><span class="material-symbols-outlined">format_bold</span></button><button type="button" id="defFmt-italic-Header" data-fmt="italic" title="ตัวเอียง / Italic" onclick="defFmtToggle('Header','italic')" class="def-fmt-btn"><span class="material-symbols-outlined">format_italic</span></button><button type="button" id="defFmt-underline-Header" data-fmt="underline" title="ขีดเส้นใต้ / Underline" onclick="defFmtToggle('Header','underline')" class="def-fmt-btn"><span class="material-symbols-outlined">format_underlined</span></button><button type="button" id="defFmt-strike-Header" data-fmt="strike" title="ขีดฆ่า / Strikethrough" onclick="defFmtToggle('Header','strike')" class="def-fmt-btn"><span class="material-symbols-outlined">strikethrough_s</span></button><button type="button" id="defFmt-caps-Header" data-fmt="caps" title="ตัวพิมพ์ใหญ่ / Caps" onclick="defFmtToggle('Header','caps')" class="def-fmt-btn"><span class="def-fmt-aa">aA</span></button><div class="def-fmt-sep"></div><button type="button" id="defFmt-spacing-Header" data-fmt="spacing" title="ระยะห่างระหว่างตัวอักษร" onclick="defFmtTogglePanel('Header')" class="def-fmt-btn"><span class="material-symbols-outlined">format_letter_spacing</span></button><button type="button" id="defFmt-stroke-Header" data-fmt="stroke" title="ความหนาตัวอักษร / Thickness" onclick="defFmtToggleStrokePanel('Header')" class="def-fmt-btn"><span class="material-symbols-outlined">line_weight</span></button></div>
                  <div id="defSpacingPanelHeader" class="hidden mt-2 p-3 bg-white border border-slate-200 rounded-xl shadow-md"><label class="block text-sm font-bold text-slate-600 mb-2">ระยะห่างระหว่างตัวอักษร</label><div class="flex items-center gap-3"><input type="range" id="defSpacingRangeHeader" min="-50" max="300" step="1" value="0" oninput="defFmtSetSpacing('Header', this.value)" class="flex-1 accent-[#006d4b] cursor-pointer" /><input type="number" id="defSpacingNumHeader" min="-50" max="300" value="0" oninput="defFmtSetSpacing('Header', this.value)" class="w-20 px-2 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] text-sm text-slate-600 text-center" /></div></div>
                  <div id="defStrokePanelHeader" class="hidden mt-2 p-3 bg-white border border-slate-200 rounded-xl shadow-md"><div class="flex items-center justify-between mb-2"><label class="block text-sm font-bold text-slate-600">ความหนาตัวอักษร</label><button type="button" onclick="defFmtSetStroke('Header', 0)" class="text-[11px] font-bold text-slate-400 hover:text-[#006d4b] uppercase">Reset</button></div><div class="flex items-center gap-3"><input type="range" id="defStrokeRangeHeader" min="-5" max="5" step="0.1" value="0" oninput="defFmtSetStroke('Header', this.value)" class="flex-1 accent-[#006d4b] cursor-pointer" /><input type="number" id="defStrokeNumHeader" step="0.1" value="0" oninput="defFmtSetStroke('Header', this.value)" class="w-20 px-2 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] text-sm text-slate-600 text-center" /></div></div>
                </div>
                
                <div class="col-span-3 border-t border-slate-200 pt-5 mt-2">
                  <div class="font-bold text-sm text-[#006d4b] uppercase tracking-wider mb-4 flex items-center gap-2"><span class="material-symbols-outlined text-[18px]">margin</span> Safe Area Padding (mm)</div>
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-5">
                    <div>
                      <label class="block text-[11px] font-bold text-slate-600 mb-3 border-b border-slate-200 pb-1">Plate Service</label>
                      <div class="space-y-2">
                        <div class="flex items-center gap-2">
                          <span class="text-[10px] font-bold text-slate-400 w-8 uppercase">Top:</span>
                          <div class="relative w-full">
                            <input type="number" id="defSafePlateTop" class="w-full pl-2 pr-6 py-1.5 text-xs text-right bg-white border border-slate-200 rounded outline-none focus:border-[#006d4b]" value="22">
                            <span class="absolute right-2 top-1.5 text-[10px] text-slate-400 pointer-events-none">mm</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label class="block text-[11px] font-bold text-slate-600 mb-3 border-b border-slate-200 pb-1">Western Set</label>
                      <div class="space-y-2">
                        <div class="flex items-center gap-2">
                          <span class="text-[10px] font-bold text-slate-400 w-8 uppercase">Top:</span>
                          <div class="relative w-full">
                            <input type="number" id="defSafeWesternTop" class="w-full pl-2 pr-6 py-1.5 text-xs text-right bg-white border border-slate-200 rounded outline-none focus:border-[#006d4b]" value="30">
                            <span class="absolute right-2 top-1.5 text-[10px] text-slate-400 pointer-events-none">mm</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label class="block text-[11px] font-bold text-slate-600 mb-3 border-b border-slate-200 pb-1">Buffet / Break</label>
                      <div class="space-y-2">
                        <div class="flex items-center gap-2">
                          <span class="text-[10px] font-bold text-slate-400 w-8 uppercase">Top:</span>
                          <div class="relative w-full">
                            <input type="number" id="defSafeBuffetTop" class="w-full pl-2 pr-6 py-1.5 text-xs text-right bg-white border border-slate-200 rounded outline-none focus:border-[#006d4b]" value="22">
                            <span class="absolute right-2 top-1.5 text-[10px] text-slate-400 pointer-events-none">mm</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label class="block text-[11px] font-bold text-slate-600 mb-3 border-b border-slate-200 pb-1">Mini Tag</label>
                      <div class="space-y-2">
                        <div class="flex items-center gap-2">
                          <span class="text-[10px] font-bold text-slate-400 w-8 uppercase">Top:</span>
                          <div class="relative w-full">
                            <input type="number" id="defSafeMiniTop" class="w-full pl-2 pr-6 py-1.5 text-xs text-right bg-white border border-slate-200 rounded outline-none focus:border-[#006d4b]" value="18">
                            <span class="absolute right-2 top-1.5 text-[10px] text-slate-400 pointer-events-none">mm</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
            
            <!-- Custom Fonts section has been moved to Font Gallery -->

            <!-- Allergen Label Defaults -->
            <div class="space-y-4">
              <h4 class="text-base font-bold text-[#006d4b] uppercase tracking-wider flex items-center gap-2"><span class="material-symbols-outlined text-[20px]">health_and_safety</span> Allergens Defaults</h4>
              <div class="grid grid-cols-3 gap-5 p-5 bg-slate-50 rounded-xl border border-slate-200">
                <div class="col-span-3">
                  <div class="flex items-center justify-between mb-4">
                    <span class="font-bold text-sm text-[#006d4b] uppercase tracking-wider">ALLERGENS TITLE</span>
                    <div class="flex items-center gap-3 font-normal">
                      <label class="text-sm text-slate-600 whitespace-nowrap">Show Side Lines</label>
                      <label class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" id="defLabelTitleLines" class="sr-only peer" checked>
                        <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#006d4b]"></div>
                      </label>
                    </div>
                  </div>
                  <div class="grid grid-cols-4 gap-5">
                    <div class="col-span-2">
                      <label class="block text-sm font-bold text-slate-600 mb-2">Text</label>
                      <input type="text" id="defLabelTitleText" class="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b]" value="Allergens">
                    </div>
                    <div class="col-span-2">
                      <label class="block text-sm font-bold text-slate-600 mb-2">Font</label>
                      <select id="defLabelTitleFont" class="w-full pl-3 pr-8 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] appearance-none" style="-webkit-appearance: none; -moz-appearance: none; appearance: none; background-image: url(&quot;data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'/%3e%3c/svg%3e&quot;); background-repeat: no-repeat; background-position: right 0.75rem center; background-size: 1.2em;">
                          <option value="">Loading fonts...</option>
                      </select>
                    </div>
                    <div class="col-span-2">
                      <label class="block text-sm font-bold text-slate-600 mb-2">Size (px)</label>
                      <input type="number" id="defLabelTitleSize" class="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b]" value="12">
                    </div>
                    <div class="col-span-2">
                      <label class="block text-sm font-bold text-slate-600 mb-2">Color</label>
                      <div class="flex items-center gap-2">
                        <input type="color" id="defLabelTitleColor" class="w-10 h-10 p-0 border-0 rounded cursor-pointer shrink-0" value="#d32f2f" oninput="document.getElementById('defLabelTitleColorText').value = this.value.toUpperCase()">
                        <input type="text" id="defLabelTitleColorText" class="w-full px-3 py-2.5 text-sm uppercase font-mono border border-slate-200 rounded-lg outline-none focus:border-[#006d4b]" value="#D32F2F" oninput="document.getElementById('defLabelTitleColor').value = this.value">
                      </div>
                    </div>
                  <div class="col-span-4"><label class="block text-sm font-bold text-slate-600 mb-2">Format</label><div class="def-fmt-toolbar" id="defFmtToolbarTitle"><button type="button" id="defFmt-bold-Title" data-fmt="bold" title="ตัวหนา / Bold" onclick="defFmtToggle('Title','bold')" class="def-fmt-btn"><span class="material-symbols-outlined">format_bold</span></button><button type="button" id="defFmt-italic-Title" data-fmt="italic" title="ตัวเอียง / Italic" onclick="defFmtToggle('Title','italic')" class="def-fmt-btn"><span class="material-symbols-outlined">format_italic</span></button><button type="button" id="defFmt-underline-Title" data-fmt="underline" title="ขีดเส้นใต้ / Underline" onclick="defFmtToggle('Title','underline')" class="def-fmt-btn"><span class="material-symbols-outlined">format_underlined</span></button><button type="button" id="defFmt-strike-Title" data-fmt="strike" title="ขีดฆ่า / Strikethrough" onclick="defFmtToggle('Title','strike')" class="def-fmt-btn"><span class="material-symbols-outlined">strikethrough_s</span></button><button type="button" id="defFmt-caps-Title" data-fmt="caps" title="ตัวพิมพ์ใหญ่ / Caps" onclick="defFmtToggle('Title','caps')" class="def-fmt-btn"><span class="def-fmt-aa">aA</span></button><div class="def-fmt-sep"></div><button type="button" id="defFmt-spacing-Title" data-fmt="spacing" title="ระยะห่างระหว่างตัวอักษร" onclick="defFmtTogglePanel('Title')" class="def-fmt-btn"><span class="material-symbols-outlined">format_letter_spacing</span></button><button type="button" id="defFmt-stroke-Title" data-fmt="stroke" title="ความหนาตัวอักษร / Thickness" onclick="defFmtToggleStrokePanel('Title')" class="def-fmt-btn"><span class="material-symbols-outlined">line_weight</span></button></div><div id="defSpacingPanelTitle" class="hidden mt-2 p-3 bg-white border border-slate-200 rounded-xl shadow-md"><label class="block text-sm font-bold text-slate-600 mb-2">ระยะห่างระหว่างตัวอักษร</label><div class="flex items-center gap-3"><input type="range" id="defSpacingRangeTitle" min="-50" max="300" step="1" value="0" oninput="defFmtSetSpacing('Title', this.value)" class="flex-1 accent-[#006d4b] cursor-pointer" /><input type="number" id="defSpacingNumTitle" min="-50" max="300" value="0" oninput="defFmtSetSpacing('Title', this.value)" class="w-20 px-2 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] text-sm text-slate-600 text-center" /></div></div><div id="defStrokePanelTitle" class="hidden mt-2 p-3 bg-white border border-slate-200 rounded-xl shadow-md"><div class="flex items-center justify-between mb-2"><label class="block text-sm font-bold text-slate-600">ความหนาตัวอักษร</label><button type="button" onclick="defFmtSetStroke('Title', 0)" class="text-[11px] font-bold text-slate-400 hover:text-[#006d4b] uppercase">Reset</button></div><div class="flex items-center gap-3"><input type="range" id="defStrokeRangeTitle" min="-5" max="5" step="0.1" value="0" oninput="defFmtSetStroke('Title', this.value)" class="flex-1 accent-[#006d4b] cursor-pointer" /><input type="number" id="defStrokeNumTitle" step="0.1" value="0" oninput="defFmtSetStroke('Title', this.value)" class="w-20 px-2 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] text-sm text-slate-600 text-center" /></div></div></div>
                  </div>
                </div>
                
                <div class="col-span-3 border-t border-slate-200 pt-5 mt-2">
                  <div class="font-bold text-sm text-red-600 uppercase tracking-wider mb-4">CONTAIN</div>
                  <div class="grid grid-cols-4 gap-5">
                    <div class="col-span-2">
                      <label class="block text-sm font-bold text-slate-600 mb-2">Text</label>
                      <input type="text" id="defLabelContainText" class="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-red-500" value="CONTAIN">
                    </div>
                    <div class="col-span-2">
                      <label class="block text-sm font-bold text-slate-600 mb-2">Font</label>
                      <select id="defLabelContainFont" class="w-full pl-3 pr-8 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-red-500 appearance-none" style="-webkit-appearance: none; -moz-appearance: none; appearance: none; background-image: url(&quot;data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'/%3e%3c/svg%3e&quot;); background-repeat: no-repeat; background-position: right 0.75rem center; background-size: 1.2em;">
                          <option value="">Loading fonts...</option>
                      </select>
                    </div>
                    <div class="col-span-2">
                      <label class="block text-sm font-bold text-slate-600 mb-2">Size (px)</label>
                      <input type="number" id="defLabelContainSize" class="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-red-500" value="10">
                    </div>
                    <div class="col-span-2">
                      <label class="block text-sm font-bold text-slate-600 mb-2">Color</label>
                      <div class="flex items-center gap-2">
                        <input type="color" id="defLabelContainColor" class="w-10 h-10 p-0 border-0 rounded cursor-pointer shrink-0" value="#d32f2f" oninput="document.getElementById('defLabelContainColorText').value = this.value.toUpperCase()">
                        <input type="text" id="defLabelContainColorText" class="w-full px-3 py-2.5 text-sm uppercase font-mono border border-slate-200 rounded-lg outline-none focus:border-red-500" value="#D32F2F" oninput="document.getElementById('defLabelContainColor').value = this.value">
                      </div>
                    </div>
                  <div class="col-span-4"><label class="block text-sm font-bold text-slate-600 mb-2">Format</label><div class="def-fmt-toolbar" id="defFmtToolbarContain"><button type="button" id="defFmt-bold-Contain" data-fmt="bold" title="ตัวหนา / Bold" onclick="defFmtToggle('Contain','bold')" class="def-fmt-btn"><span class="material-symbols-outlined">format_bold</span></button><button type="button" id="defFmt-italic-Contain" data-fmt="italic" title="ตัวเอียง / Italic" onclick="defFmtToggle('Contain','italic')" class="def-fmt-btn"><span class="material-symbols-outlined">format_italic</span></button><button type="button" id="defFmt-underline-Contain" data-fmt="underline" title="ขีดเส้นใต้ / Underline" onclick="defFmtToggle('Contain','underline')" class="def-fmt-btn"><span class="material-symbols-outlined">format_underlined</span></button><button type="button" id="defFmt-strike-Contain" data-fmt="strike" title="ขีดฆ่า / Strikethrough" onclick="defFmtToggle('Contain','strike')" class="def-fmt-btn"><span class="material-symbols-outlined">strikethrough_s</span></button><button type="button" id="defFmt-caps-Contain" data-fmt="caps" title="ตัวพิมพ์ใหญ่ / Caps" onclick="defFmtToggle('Contain','caps')" class="def-fmt-btn"><span class="def-fmt-aa">aA</span></button><div class="def-fmt-sep"></div><button type="button" id="defFmt-spacing-Contain" data-fmt="spacing" title="ระยะห่างระหว่างตัวอักษร" onclick="defFmtTogglePanel('Contain')" class="def-fmt-btn"><span class="material-symbols-outlined">format_letter_spacing</span></button><button type="button" id="defFmt-stroke-Contain" data-fmt="stroke" title="ความหนาตัวอักษร / Thickness" onclick="defFmtToggleStrokePanel('Contain')" class="def-fmt-btn"><span class="material-symbols-outlined">line_weight</span></button></div><div id="defSpacingPanelContain" class="hidden mt-2 p-3 bg-white border border-slate-200 rounded-xl shadow-md"><label class="block text-sm font-bold text-slate-600 mb-2">ระยะห่างระหว่างตัวอักษร</label><div class="flex items-center gap-3"><input type="range" id="defSpacingRangeContain" min="-50" max="300" step="1" value="0" oninput="defFmtSetSpacing('Contain', this.value)" class="flex-1 accent-[#006d4b] cursor-pointer" /><input type="number" id="defSpacingNumContain" min="-50" max="300" value="0" oninput="defFmtSetSpacing('Contain', this.value)" class="w-20 px-2 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] text-sm text-slate-600 text-center" /></div></div><div id="defStrokePanelContain" class="hidden mt-2 p-3 bg-white border border-slate-200 rounded-xl shadow-md"><div class="flex items-center justify-between mb-2"><label class="block text-sm font-bold text-slate-600">ความหนาตัวอักษร</label><button type="button" onclick="defFmtSetStroke('Contain', 0)" class="text-[11px] font-bold text-slate-400 hover:text-[#006d4b] uppercase">Reset</button></div><div class="flex items-center gap-3"><input type="range" id="defStrokeRangeContain" min="-5" max="5" step="0.1" value="0" oninput="defFmtSetStroke('Contain', this.value)" class="flex-1 accent-[#006d4b] cursor-pointer" /><input type="number" id="defStrokeNumContain" step="0.1" value="0" oninput="defFmtSetStroke('Contain', this.value)" class="w-20 px-2 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] text-sm text-slate-600 text-center" /></div></div></div>
                  </div>
                </div>
                
                <div class="col-span-3 border-t border-slate-200 pt-5 mt-2">
                  <div class="font-bold text-sm text-emerald-600 uppercase tracking-wider mb-4">MAY CONTAIN</div>
                  <div class="grid grid-cols-4 gap-5">
                    <div class="col-span-2">
                      <label class="block text-sm font-bold text-slate-600 mb-2">Text</label>
                      <input type="text" id="defLabelMayContainText" class="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-emerald-500" value="MAY CONTAIN">
                    </div>
                    <div class="col-span-2">
                      <label class="block text-sm font-bold text-slate-600 mb-2">Font</label>
                      <select id="defLabelMayContainFont" class="w-full pl-3 pr-8 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-emerald-500 appearance-none" style="-webkit-appearance: none; -moz-appearance: none; appearance: none; background-image: url(&quot;data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'/%3e%3c/svg%3e&quot;); background-repeat: no-repeat; background-position: right 0.75rem center; background-size: 1.2em;">
                          <option value="">Loading fonts...</option>
                      </select>
                    </div>
                    <div class="col-span-2">
                      <label class="block text-sm font-bold text-slate-600 mb-2">Size (px)</label>
                      <input type="number" id="defLabelMayContainSize" class="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-emerald-500" value="10">
                    </div>
                    <div class="col-span-2">
                      <label class="block text-sm font-bold text-slate-600 mb-2">Color</label>
                      <div class="flex items-center gap-2">
                        <input type="color" id="defLabelMayContainColor" class="w-10 h-10 p-0 border-0 rounded cursor-pointer shrink-0" value="#d32f2f" oninput="document.getElementById('defLabelMayContainColorText').value = this.value.toUpperCase()">
                        <input type="text" id="defLabelMayContainColorText" class="w-full px-3 py-2.5 text-sm uppercase font-mono border border-slate-200 rounded-lg outline-none focus:border-emerald-500" value="#D32F2F" oninput="document.getElementById('defLabelMayContainColor').value = this.value">
                      </div>
                    </div>
                  <div class="col-span-4"><label class="block text-sm font-bold text-slate-600 mb-2">Format</label><div class="def-fmt-toolbar" id="defFmtToolbarMayContain"><button type="button" id="defFmt-bold-MayContain" data-fmt="bold" title="ตัวหนา / Bold" onclick="defFmtToggle('MayContain','bold')" class="def-fmt-btn"><span class="material-symbols-outlined">format_bold</span></button><button type="button" id="defFmt-italic-MayContain" data-fmt="italic" title="ตัวเอียง / Italic" onclick="defFmtToggle('MayContain','italic')" class="def-fmt-btn"><span class="material-symbols-outlined">format_italic</span></button><button type="button" id="defFmt-underline-MayContain" data-fmt="underline" title="ขีดเส้นใต้ / Underline" onclick="defFmtToggle('MayContain','underline')" class="def-fmt-btn"><span class="material-symbols-outlined">format_underlined</span></button><button type="button" id="defFmt-strike-MayContain" data-fmt="strike" title="ขีดฆ่า / Strikethrough" onclick="defFmtToggle('MayContain','strike')" class="def-fmt-btn"><span class="material-symbols-outlined">strikethrough_s</span></button><button type="button" id="defFmt-caps-MayContain" data-fmt="caps" title="ตัวพิมพ์ใหญ่ / Caps" onclick="defFmtToggle('MayContain','caps')" class="def-fmt-btn"><span class="def-fmt-aa">aA</span></button><div class="def-fmt-sep"></div><button type="button" id="defFmt-spacing-MayContain" data-fmt="spacing" title="ระยะห่างระหว่างตัวอักษร" onclick="defFmtTogglePanel('MayContain')" class="def-fmt-btn"><span class="material-symbols-outlined">format_letter_spacing</span></button><button type="button" id="defFmt-stroke-MayContain" data-fmt="stroke" title="ความหนาตัวอักษร / Thickness" onclick="defFmtToggleStrokePanel('MayContain')" class="def-fmt-btn"><span class="material-symbols-outlined">line_weight</span></button></div><div id="defSpacingPanelMayContain" class="hidden mt-2 p-3 bg-white border border-slate-200 rounded-xl shadow-md"><label class="block text-sm font-bold text-slate-600 mb-2">ระยะห่างระหว่างตัวอักษร</label><div class="flex items-center gap-3"><input type="range" id="defSpacingRangeMayContain" min="-50" max="300" step="1" value="0" oninput="defFmtSetSpacing('MayContain', this.value)" class="flex-1 accent-[#006d4b] cursor-pointer" /><input type="number" id="defSpacingNumMayContain" min="-50" max="300" value="0" oninput="defFmtSetSpacing('MayContain', this.value)" class="w-20 px-2 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] text-sm text-slate-600 text-center" /></div></div><div id="defStrokePanelMayContain" class="hidden mt-2 p-3 bg-white border border-slate-200 rounded-xl shadow-md"><div class="flex items-center justify-between mb-2"><label class="block text-sm font-bold text-slate-600">ความหนาตัวอักษร</label><button type="button" onclick="defFmtSetStroke('MayContain', 0)" class="text-[11px] font-bold text-slate-400 hover:text-[#006d4b] uppercase">Reset</button></div><div class="flex items-center gap-3"><input type="range" id="defStrokeRangeMayContain" min="-5" max="5" step="0.1" value="0" oninput="defFmtSetStroke('MayContain', this.value)" class="flex-1 accent-[#006d4b] cursor-pointer" /><input type="number" id="defStrokeNumMayContain" step="0.1" value="0" oninput="defFmtSetStroke('MayContain', this.value)" class="w-20 px-2 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] text-sm text-slate-600 text-center" /></div></div></div>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Image Defaults -->
            <div class="space-y-4">
              <h4 class="text-base font-bold text-[#006d4b] uppercase tracking-wider flex items-center gap-2"><span class="material-symbols-outlined text-[20px]">image</span> Ingredient Icon Size Defaults</h4>
              <div class="grid grid-cols-2 gap-5 p-5 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <label class="block text-sm font-bold text-slate-600 mb-2">Contain Size (px)</label>
                  <input type="number" id="defIconSizeMain" class="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b]" value="61">
                </div>
                <div>
                  <label class="block text-sm font-bold text-slate-600 mb-2">May Contain Size (px)</label>
                  <input type="number" id="defIconSizeContain" class="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b]" value="61">
                </div>
              </div>
            </div>
            <!-- Layout Style -->
            <div class="space-y-4">
              <h4 class="text-base font-bold text-[#006d4b] uppercase tracking-wider flex items-center gap-2"><span class="material-symbols-outlined text-[20px]">view_quilt</span> Layout Style Defaults</h4>
              <div class="grid grid-cols-2 gap-5 p-5 bg-slate-50 rounded-xl border border-slate-200 items-end">
                <div>
                  <label class="block text-sm font-bold text-slate-600 mb-2">Menu Divider</label>
                  <select id="defDividerStyle" class="w-full pl-3 pr-8 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] appearance-none" style="-webkit-appearance: none; -moz-appearance: none; appearance: none; background-image: url(&quot;data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'/%3e%3c/svg%3e&quot;); background-repeat: no-repeat; background-position: right 0.75rem center; background-size: 1.2em;">
                    <option value="line">Basic Line</option>
                    <option value="none">None</option>
                  </select>
                </div>
              </div>
            </div>
            

          </div>

          <!-- Footer (Sticky) -->
          <div class="p-6 md:p-8 border-t border-slate-100 flex justify-end gap-4 shrink-0 bg-white rounded-b-2xl">
            <button type="button" onclick="closeSettingsModal()" class="px-8 py-3 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-colors shadow-sm">Cancel</button>
            <button type="button" onclick="confirmSaveGlobalSettings()" class="px-8 py-3 bg-[#006d4b] text-white font-bold rounded-xl hover:bg-[#005a3d] transition-colors shadow-md flex items-center justify-center gap-2">
              <span class="material-symbols-outlined text-[20px]">save</span>
              Save Global Settings
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", settingsModalHTML);
  }
}

/* ===== 🎯 ฟังก์ชันช่วยเหลือต่างๆ ===== */
function togglePasswordVisibility(inputId, iconId) {
  const input = document.getElementById(inputId);
  const icon = document.getElementById(iconId);
  if (input.type === "password") {
    input.type = "text";
    icon.innerText = "visibility";
    icon.classList.replace("text-slate-400", "text-[#003B71]");
  } else {
    input.type = "password";
    icon.innerText = "visibility_off";
    icon.classList.replace("text-[#003B71]", "text-slate-400");
  }
}

function manualVerifyPassword() {
  const userData = JSON.parse(localStorage.getItem("userData"));
  const inputVal = document.getElementById("prof_current_password").value;
  const wrapper = document.getElementById("currentPassWrapper");
  const btnVerify = document.getElementById("btnVerifyPass");
  const lockedSection = document.getElementById("lockedSection");
  const saveBtn = document.getElementById("profSaveBtn");
  const msg = document.getElementById("profMessage");

  if (inputVal === userData.password) {
    wrapper.classList.replace("border-slate-200", "border-emerald-400");
    wrapper.classList.replace("bg-[#f8fafc]", "bg-emerald-50");
    btnVerify.innerText = "Verified ✅";
    btnVerify.classList.replace("bg-[#003B71]", "bg-emerald-500");
    btnVerify.disabled = true;
    document.getElementById("prof_current_password").disabled = true;
    lockedSection.classList.remove("opacity-30", "pointer-events-none");
    saveBtn.disabled = false;
    saveBtn.classList.replace("bg-slate-300", "bg-[#006d4b]");
    saveBtn.classList.add("shadow-lg", "hover:bg-[#005a3d]");
    saveBtn.classList.remove("cursor-not-allowed");
    msg.classList.add("hidden");
  } else {
    msg.innerText = "❌ รหัสผ่านปัจจุบันไม่ถูกต้อง!";
    msg.className =
      "text-sm text-center font-black py-3 rounded-2xl mt-2 bg-red-50 text-red-500";
    msg.classList.remove("hidden");
    wrapper.classList.add("animate-pulse");
    setTimeout(() => wrapper.classList.remove("animate-pulse"), 500);
  }
}

function showLogoutModal() {
  const modal = document.getElementById("customLogoutModal");
  const content = document.getElementById("logoutModalContent");
  modal.classList.remove("hidden");
  setTimeout(() => {
    modal.classList.remove("opacity-0");
    content.classList.remove("scale-95");
  }, 10);
}

function closeLogoutModal() {
  const modal = document.getElementById("customLogoutModal");
  const content = document.getElementById("logoutModalContent");
  modal.classList.add("opacity-0");
  content.classList.add("scale-95");
  setTimeout(() => {
    modal.classList.add("hidden");
  }, 300);
}

function confirmLogout() {
  localStorage.removeItem("userData");
  window.location.href = "index.html";
}

function showMyProfileModal() {
  document.getElementById("profileForm").reset();
  const btnVerify = document.getElementById("btnVerifyPass");
  btnVerify.innerText = "Verify Now";
  btnVerify.classList.replace("bg-emerald-500", "bg-[#003B71]");
  btnVerify.disabled = false;
  const currentPassField = document.getElementById("prof_current_password");
  currentPassField.disabled = false;
  currentPassField.type = "password";
  document.getElementById("eye_icon_curr").innerText = "visibility_off";

  const wrapper = document.getElementById("currentPassWrapper");
  wrapper.classList.add("border-slate-200", "bg-[#f8fafc]");
  wrapper.classList.remove("border-emerald-400", "bg-emerald-50");

  const lockedSection = document.getElementById("lockedSection");
  lockedSection.classList.add("opacity-30", "pointer-events-none");

  const saveBtn = document.getElementById("profSaveBtn");
  saveBtn.disabled = true;
  saveBtn.classList.replace("bg-[#006d4b]", "bg-slate-300");
  saveBtn.classList.add("cursor-not-allowed");

  document.getElementById("profMessage").classList.add("hidden");

  const modal = document.getElementById("myProfileModal");
  const content = document.getElementById("myProfileModalContent");
  modal.classList.remove("hidden");
  setTimeout(() => {
    modal.classList.remove("opacity-0");
    content.classList.remove("scale-95");
  }, 10);
}

function closeMyProfileModal() {
  const modal = document.getElementById("myProfileModal");
  const content = document.getElementById("myProfileModalContent");
  modal.classList.add("opacity-0");
  content.classList.add("scale-95");
  setTimeout(() => {
    modal.classList.add("hidden");
  }, 300);
}

async function saveMyProfile(e) {
  e.preventDefault();
  const userData = JSON.parse(localStorage.getItem("userData"));
  const newPassword = document.getElementById("prof_password").value;
  const newPin = document.getElementById("prof_pin").value.trim();
  const msg = document.getElementById("profMessage");
  const btnText = document.getElementById("profBtnText");
  msg.classList.add("hidden");
  btnText.innerText = "กำลังบันทึก...";

  try {
    if (newPin && newPin.length !== 4) throw new Error("PIN ต้องมี 4 หลัก");
    let updates = {};
    if (newPassword) updates.password = newPassword;
    if (newPin) updates.recovery_pin = newPin;

    if (Object.keys(updates).length === 0)
      throw new Error("ไม่มีการเปลี่ยนแปลงข้อมูล");

    const supabaseUrl = "https://nexvompdeubppbkvnwor.supabase.co";
    const supabaseKey = "sb_publishable_cMshOGrGdX829-KmtIxOWw_HeC04-aI";
    const dbClient = window.supabase
      ? window.supabase.createClient(supabaseUrl, supabaseKey)
      : null;

    const { error } = await dbClient
      .from("users")
      .update(updates)
      .eq("id", userData.id);
    if (error) throw new Error("เกิดข้อผิดพลาดในการบันทึก");

    const updatedUser = { ...userData, ...updates };
    localStorage.setItem("userData", JSON.stringify(updatedUser));
    msg.innerText = "✅ บันทึกข้อมูลสำเร็จ!";
    msg.className =
      "text-sm text-center font-black py-3 rounded-2xl mt-2 bg-emerald-50 text-[#006d4b]";
    msg.classList.remove("hidden");
    setTimeout(() => {
      closeMyProfileModal();
    }, 1500);
  } catch (err) {
    msg.innerText = "❌ " + err.message;
    msg.className =
      "text-sm text-center font-black py-3 rounded-2xl mt-2 bg-red-50 text-red-500";
    msg.classList.remove("hidden");
  } finally {
    btnText.innerText = "บันทึกข้อมูลส่วนตัว";
  }
}

function showConfirmModal(title, message, confirmText, cancelText, onConfirm) {
  const modalId = 'customConfirmModal_' + Date.now();
  const modalHTML = `
    <div id="${modalId}" class="fixed inset-0 bg-slate-900/50 flex items-center justify-center backdrop-blur-sm opacity-0 transition-opacity duration-300" style="z-index: 999999;">
      <div class="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden transform scale-95 transition-transform duration-300">
        <div class="p-6 text-center">
          <div class="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="material-symbols-outlined text-amber-500 text-3xl">error</span>
          </div>
          <h3 class="text-xl font-bold text-slate-800 mb-2">${title}</h3>
          <p class="text-slate-500 text-sm mb-6">${message}</p>
          <div class="flex gap-3">
            <button type="button" id="${modalId}_cancel" class="flex-1 py-2.5 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors">
              ${cancelText}
            </button>
            <button type="button" id="${modalId}_confirm" class="flex-1 py-2.5 bg-[#006d4b] text-white font-bold rounded-xl hover:bg-[#005a3d] transition-colors shadow-lg shadow-[#006d4b]/20">
              ${confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  const modalEl = document.getElementById(modalId);
  const modalInner = modalEl.querySelector('.bg-white');

  setTimeout(() => {
    modalEl.classList.remove('opacity-0');
    modalInner.classList.remove('scale-95');
  }, 10);

  const closeModal = () => {
    modalEl.classList.add('opacity-0');
    modalInner.classList.add('scale-95');
    setTimeout(() => {
      modalEl.remove();
    }, 300);
  };

  document.getElementById(`${modalId}_cancel`).addEventListener('click', closeModal);
  document.getElementById(`${modalId}_confirm`).addEventListener('click', () => {
    closeModal();
    if (onConfirm) onConfirm();
  });
}

function showSuccessModal(title, message) {
  const modalId = 'customSuccessModal_' + Date.now();
  const modalHTML = `
    <div id="${modalId}" class="fixed inset-0 bg-slate-900/50 flex items-center justify-center backdrop-blur-sm opacity-0 transition-opacity duration-300" style="z-index: 999999;">
      <div class="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden transform scale-95 transition-transform duration-300">
        <div class="p-6 text-center">
          <div class="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="material-symbols-outlined text-emerald-500 text-3xl">check_circle</span>
          </div>
          <h3 class="text-xl font-bold text-slate-800 mb-2">${title}</h3>
          <p class="text-slate-500 text-sm mb-6">${message}</p>
          <button type="button" id="${modalId}_ok" class="w-full py-2.5 bg-[#006d4b] text-white font-bold rounded-xl hover:bg-[#005a3d] transition-colors shadow-lg shadow-[#006d4b]/20">
            ตกลง
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  const modalEl = document.getElementById(modalId);
  const modalInner = modalEl.querySelector('.bg-white');

  setTimeout(() => {
    modalEl.classList.remove('opacity-0');
    modalInner.classList.remove('scale-95');
  }, 10);

  const closeModal = () => {
    modalEl.classList.add('opacity-0');
    modalInner.classList.add('scale-95');
    setTimeout(() => {
      modalEl.remove();
    }, 300);
  };

  document.getElementById(`${modalId}_ok`).addEventListener('click', closeModal);
}

// Global Settings Functions
async function syncGlobalSettings() {
  if (typeof window.supabase !== 'undefined') {
    let client = window.dbClient;
    if (!client) client = window.supabase.createClient("https://nexvompdeubppbkvnwor.supabase.co", "sb_publishable_cMshOGrGdX829-KmtIxOWw_HeC04-aI");
    
    try {
      const { data, error } = await client.from('global_settings').select('settings_data').eq('id', 1).single();
      if (!error && data && data.settings_data) {
        if (Object.keys(data.settings_data).length > 0) {
          localStorage.setItem("globalDefaultSettings", JSON.stringify(data.settings_data));
          window.dispatchEvent(new CustomEvent('globalSettingsUpdated'));
        }
      }
    } catch (e) { console.error("Error syncing global settings:", e); }
  }
}

// ===== Text formatting toolbar (shared) =====
const TAG_FMT_BASE = { boldTh: true, boldTitle: true, boldContain: true, boldMayContain: true, boldHeader: true, capsContain: true, capsMayContain: true };
const TAG_FMT_LANGS = ["Th", "En", "Title", "Contain", "MayContain", "Header"];
function tagFmtKey(prop, lang) {
  if (prop === "caps") return lang === "En" ? "uppercaseEn" : "caps" + lang;
  return prop + lang;
}
function tagFmtKeys() {
  const keys = [];
  TAG_FMT_LANGS.forEach((L) => {
    ["bold", "italic", "underline", "strike", "spacing", "stroke"].forEach((p) => keys.push(tagFmtKey(p, L)));
    if (L !== "Th") keys.push(tagFmtKey("caps", L));
  });
  return keys;
}
// Effective format = built-in base < Global Settings < per-slot override
function tagFmtEff(m) {
  let g = {};
  try { g = getGlobalSettings() || {}; } catch (e) {}
  const out = { ...TAG_FMT_BASE };
  tagFmtKeys().forEach((k) => {
    if (g[k] !== undefined && g[k] !== null) out[k] = g[k];
    if (m && m[k] !== undefined && m[k] !== null) out[k] = m[k];
  });
  if (m) { out.alignTh = m.alignTh; out.alignEn = m.alignEn; }
  return out;
}
function tagEffStroke(slot, lang, menuItem, layoutKey) {
  const k = "stroke" + lang;
  if (slot && slot[k] !== undefined && slot[k] !== null) return parseFloat(slot[k]) || 0;
  if (menuItem && menuItem.display_layouts && layoutKey && menuItem.display_layouts[layoutKey]) {
    const mv = menuItem.display_layouts[layoutKey][k];
    if (mv !== undefined && mv !== null) return parseFloat(mv) || 0;
  }
  const e = tagFmtEff(slot);
  return parseFloat(e[k]) || 0;
}
function tagGetErodeFilterId(absVal) {
  const r = Math.round(absVal * 0.3 * 100) / 100;
  const id = "tag-erode-" + String(r).replace(".", "_");
  if (typeof document !== "undefined" && document.body) {
    let svg = document.getElementById("tagStrokeFiltersSvg");
    if (!svg) {
      svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.id = "tagStrokeFiltersSvg";
      svg.setAttribute("style", "position:absolute;width:0;height:0;pointer-events:none;overflow:hidden;");
      const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
      svg.appendChild(defs);
      document.body.appendChild(svg);
    }
    if (!document.getElementById(id)) {
      const f = document.createElementNS("http://www.w3.org/2000/svg", "filter");
      f.id = id;
      const m = document.createElementNS("http://www.w3.org/2000/svg", "feMorphology");
      m.setAttribute("operator", "erode");
      m.setAttribute("radius", String(r));
      f.appendChild(m);
      svg.querySelector("defs").appendChild(f);
    }
  }
  return id;
}
function tagFmtStyle(m, lang, menuItem, layoutKey) {
  const e = tagFmtEff(m);
  const deco = [];
  if (e["underline" + lang]) deco.push("underline");
  if (e["strike" + lang]) deco.push("line-through");
  let s = "";
  if (e["italic" + lang]) s += "font-style:italic;";
  if (deco.length) s += "text-decoration:" + deco.join(" ") + ";";
  if (e["align" + lang]) s += "text-align:" + e["align" + lang] + ";";
  if (e["spacing" + lang]) s += "letter-spacing:" + (e["spacing" + lang] / 1000) + "em;";
  const sw = tagEffStroke(m, lang, menuItem, layoutKey);
  if (sw > 0) {
    s += "-webkit-text-stroke:" + sw + "px currentColor;paint-order:stroke fill;";
  } else if (sw < 0) {
    const isBold = !!e["bold" + lang];
    let w = 300;
    if (isBold) {
      if (sw >= -0.5) w = 600;
      else if (sw >= -1.0) w = 500;
      else if (sw >= -1.6) w = 400;
      else if (sw >= -2.2) w = 300;
      else if (sw >= -2.6) w = 200;
      else w = 100;
    } else {
      if (sw >= -1.0) w = 300;
      else if (sw >= -2.0) w = 200;
      else w = 100;
    }
    const fid = tagGetErodeFilterId(Math.abs(sw));
    s += "font-weight:" + w + " !important;filter:url(#" + fid + ");";
  }
  return s;
}

// Pick a real lighter/bolder font file from the same family when bold is toggled
// (many uploaded fonts such as "aptos-bold" have the weight baked into the font itself).
function tagFontExists(name) {
  try {
    const n = name.toLowerCase();
    return Array.from(document.fonts).some((f) => f.family.replace(/["']/g, "").trim().toLowerCase() === n);
  } catch (e) { return false; }
}
function tagFontSplit(fontStr) {
  const m = String(fontStr || "").match(/^\s*['"]?([^'",]+?)['"]?\s*(,.*)?$/);
  return m ? { name: m[1].trim(), rest: m[2] || "" } : { name: "", rest: "" };
}
function tagFontResolve(fontStr, bold) {
  const { name, rest } = tagFontSplit(fontStr);
  if (!name) return { font: fontStr, swapped: false };
  const m = name.match(/^(.*?)[-_ ]?(extrabold|semibold|black|bold|light)(?:[-_ ]?italic)?$/i);
  if (!bold && m && m[1] && tagFontExists(m[1])) return { font: "'" + m[1] + "'" + rest, swapped: true };
  if (bold && !m) {
    for (const suffix of ["-bold", " Bold", "-Bold", "_bold"]) {
      if (tagFontExists(name + suffix)) return { font: "'" + name + suffix + "'" + rest, swapped: true };
    }
  }
  return { font: fontStr, swapped: false };
}
function tagFontPick(fontStr, bold) { return tagFontResolve(fontStr, bold).font; }
function tagBoldCls(fontStr, bold, onCls, offCls) {
  if (!bold) return offCls;
  return tagFontResolve(fontStr, true).swapped ? "font-normal" : onCls;
}
(function () {
  let t = null, lastLen = 0;
  const check = () => {
    const el = document.getElementById("custom-uploaded-fonts");
    if (!el || el.textContent.length === lastLen || !el.textContent.includes("@font-face")) return;
    lastLen = el.textContent.length;
    clearTimeout(t);
    t = setTimeout(() => window.dispatchEvent(new CustomEvent("globalSettingsUpdated")), 300);
  };
  new MutationObserver(check).observe(document.head, { childList: true, subtree: true, characterData: true });
})();

// ===== Global Settings: formatting toolbar =====
(function () {
  if (document.getElementById("defFmtStyle")) return;
  const st = document.createElement("style");
  st.id = "defFmtStyle";
  st.textContent = ".def-fmt-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:4px;padding:4px;background:#fff;border:1px solid #e2e8f0;border-radius:12px}" +
    ".def-fmt-btn{min-width:38px;height:38px;display:inline-flex;align-items:center;justify-content:center;border-radius:8px;color:#64748b;transition:all .15s;cursor:pointer;border:1px solid transparent}" +
    ".def-fmt-btn:hover{background:#eef2f6;color:#1e293b}.def-fmt-btn .material-symbols-outlined{font-size:20px}" +
    ".def-fmt-aa{font-size:14px;font-weight:700}.def-fmt-btn.fmt-on{background:#e6f4ec;color:#006d4b;border-color:#006d4b}" +
    ".def-fmt-sep{width:1px;height:20px;background:#cbd5e1;margin:0 4px}";
  document.head.appendChild(st);
})();
let defFmtState = {};
function defFmtLoad(settings) {
  defFmtState = {};
  tagFmtKeys().forEach((k) => {
    defFmtState[k] = settings[k] !== undefined && settings[k] !== null ? settings[k] : (TAG_FMT_BASE[k] !== undefined ? TAG_FMT_BASE[k] : (k.startsWith("spacing") || k.startsWith("stroke") ? 0 : false));
  });
  defFmtRefresh();
}
function defFmtRefresh() {
  TAG_FMT_LANGS.forEach((L) => {
    document.querySelectorAll("#defFmtToolbar" + L + " .def-fmt-btn").forEach((b) => {
      const p = b.dataset.fmt;
      if (p === "spacing") b.classList.toggle("fmt-on", !document.getElementById("defSpacingPanel" + L).classList.contains("hidden"));
      else if (p === "stroke") b.classList.toggle("fmt-on", !document.getElementById("defStrokePanel" + L).classList.contains("hidden"));
      else b.classList.toggle("fmt-on", !!defFmtState[tagFmtKey(p, L)]);
    });
    const v = defFmtState["spacing" + L] || 0;
    const r = document.getElementById("defSpacingRange" + L), n = document.getElementById("defSpacingNum" + L);
    if (r) r.value = v;
    if (n && document.activeElement !== n) n.value = v;
    const sv = defFmtState["stroke" + L] || 0;
    const sr = document.getElementById("defStrokeRange" + L), sn = document.getElementById("defStrokeNum" + L);
    if (sr) sr.value = sv;
    if (sn && document.activeElement !== sn) sn.value = sv;
  });
}
function defFmtToggle(L, prop) {
  const k = tagFmtKey(prop, L);
  defFmtState[k] = !defFmtState[k];
  defFmtRefresh();
}
function defFmtTogglePanel(L) {
  const sp = document.getElementById("defSpacingPanel" + L);
  const st = document.getElementById("defStrokePanel" + L);
  const willOpen = sp.classList.contains("hidden");
  sp.classList.toggle("hidden");
  if (willOpen && st) st.classList.add("hidden");
  defFmtRefresh();
}
function defFmtToggleStrokePanel(L) {
  const st = document.getElementById("defStrokePanel" + L);
  const sp = document.getElementById("defSpacingPanel" + L);
  const willOpen = st.classList.contains("hidden");
  st.classList.toggle("hidden");
  if (willOpen && sp) sp.classList.add("hidden");
  defFmtRefresh();
}
function defFmtSetSpacing(L, v) {
  v = parseFloat(v); if (isNaN(v)) v = 0;
  defFmtState["spacing" + L] = Math.max(-50, Math.min(300, v));
  defFmtRefresh();
}
function defFmtSetStroke(L, v) {
  v = parseFloat(v); if (isNaN(v)) v = 0;
  defFmtState["stroke" + L] = Math.round(v * 100) / 100;
  defFmtRefresh();
}
function defFmtCollect() { return { ...defFmtState }; }

function getGlobalSettings() {
  const stored = localStorage.getItem("globalDefaultSettings");
  let settings = stored ? JSON.parse(stored) : {};
  
  // Migrate legacy px values to mm
  const legacyMap = {
      safePlateTop: 'safePlateTopMm', safePlateBot: 'safePlateBotMm',
      safeWesternTop: 'safeWesternTopMm', safeWesternBot: 'safeWesternBotMm',
      safeBuffetTop: 'safeBuffetTopMm', safeBuffetBot: 'safeBuffetBotMm',
      safeMiniTop: 'safeMiniTopMm', safeMiniBot: 'safeMiniBotMm'
  };
  for (const [oldKey, newKey] of Object.entries(legacyMap)) {
      if (settings[oldKey] !== undefined && settings[newKey] === undefined) {
          settings[newKey] = Math.round(parseFloat(settings[oldKey]) * 0.264583 * 10) / 10 + "";
      }
  }
  
  const defaults = {
    fontTh: "'Prompt', sans-serif",
    fontSizeTh: "22px",
    fontEn: "'Aptos', sans-serif",
    fontSizeEn: "22px",
    iconSizeMain: "61px",
    iconSizeContain: "61px",
    dividerStyle: "line",
    safePlateTopMm: "22", safePlateBotMm: "22",
    safeWesternTopMm: "30", safeWesternBotMm: "22",
    safeBuffetTopMm: "22", safeBuffetBotMm: "22",
    safeMiniTopMm: "18", safeMiniBotMm: "18",
    headerText: "Menu",
    headerFont: "'Aptos', sans-serif",
    headerFontSize: "30px",
    headerFontColor: "#1E293B",
    showHeader: false,
    showBadge: true,
    labelTitleText: "ALLERGENS",
    labelTitleColor: "#d32f2f",
    labelTitleSize: "12",
    labelTitleLines: true,
    labelTitleFont: "'Aptos', sans-serif",
    labelContainText: "CONTAINS",
    labelContainColor: "#d32f2f",
    labelContainSize: "10",
    labelContainFont: "'Aptos', sans-serif",
    labelMayContainText: "MAY CONTAIN",
    labelMayContainColor: "#d32f2f",
    labelMayContainSize: "10",
    labelMayContainFont: "'Aptos', sans-serif"
  };

  // Use default if key is completely missing
  const ensureDefault = (key) => {
    if (settings[key] === undefined || settings[key] === null || settings[key] === "") {
      settings[key] = defaults[key];
    }
  };

  ensureDefault('safePlateTopMm'); ensureDefault('safePlateBotMm');
  ensureDefault('safeWesternTopMm'); ensureDefault('safeWesternBotMm');
  ensureDefault('safeBuffetTopMm'); ensureDefault('safeBuffetBotMm');
  ensureDefault('safeMiniTopMm'); ensureDefault('safeMiniBotMm');
  
  ensureDefault('headerText');
  ensureDefault('headerFont');
  ensureDefault('headerFontSize');
  ensureDefault('headerFontColor');

  const finalSettings = { ...defaults, ...settings };

  // Pull default badges if available
  const storedBadges = localStorage.getItem("defaultBadges");
  if (storedBadges) {
    try {
      const bgs = JSON.parse(storedBadges);
      if (bgs["Plate / Food Stall"]) finalSettings.badgePlateId = bgs["Plate / Food Stall"];
      if (bgs["Western Set"]) finalSettings.badgeWesternId = bgs["Western Set"];
      if (bgs["Buffet / Coffee Break"]) finalSettings.badgeBuffetId = bgs["Buffet / Coffee Break"];
      if (bgs["Mini Tag"]) finalSettings.badgeMiniId = bgs["Mini Tag"];
    } catch (e) {
      console.error("Error parsing defaultBadges:", e);
    }
  }

  return finalSettings;
}

function openSettingsModal() {
  const settings = getGlobalSettings();
  
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) {
      if (el.tagName === 'SELECT') {
        // Check if option exists, add if not so el.value works
        let optionExists = false;
        Array.from(el.options || []).forEach(opt => {
          if (opt.value === val) optionExists = true;
        });
        if (!optionExists) {
          const newOpt = document.createElement('option');
          newOpt.value = val;
          newOpt.textContent = val.replace(/'/g, '').split(',')[0];
          el.appendChild(newOpt);
        }
      }
      
      el.value = val;
      
      const textSpan = document.getElementById(`selected_text_${id}`);
      if (textSpan) {
        textSpan.style.fontFamily = val;
        textSpan.textContent = val.replace(/'/g, '').split(',')[0];
      }
    }
  };
  const setCheck = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.checked = val;
  };

  setVal("defFontTh", settings.fontTh);
  setVal("defFontSizeTh", settings.fontSizeTh ? parseInt(settings.fontSizeTh) : undefined);
  setVal("defFontEn", settings.fontEn);
  setVal("defFontSizeEn", settings.fontSizeEn ? parseInt(settings.fontSizeEn) : undefined);
  setVal("defIconSizeMain", settings.iconSizeMain ? parseInt(settings.iconSizeMain) : undefined);
  setVal("defIconSizeContain", settings.iconSizeContain ? parseInt(settings.iconSizeContain) : undefined);

  const defDivider = document.getElementById("defDividerStyle");
  const mainDivider = document.getElementById("dividerStyle");
  if (defDivider && mainDivider) {
      defDivider.innerHTML = "";
      Array.from(mainDivider.options).forEach(opt => {
          if (opt.value !== "custom") {
              const newOpt = opt.cloneNode(true);
              defDivider.appendChild(newOpt);
          }
      });
  }
  setVal("defDividerStyle", settings.dividerStyle || "line");

  if (settings.fontColorTh) {
    setVal("defFontColorTh", settings.fontColorTh);
    setVal("defFontColorThText", settings.fontColorTh.toUpperCase());
  }
  if (settings.fontColorEn) {
    setVal("defFontColorEn", settings.fontColorEn);
    setVal("defFontColorEnText", settings.fontColorEn.toUpperCase());
  }

  setVal("defLabelTitleText", settings.labelTitleText);
  if (settings.labelTitleColor) {
    setVal("defLabelTitleColor", settings.labelTitleColor);
    setVal("defLabelTitleColorText", settings.labelTitleColor.toUpperCase());
  }
  setVal("defLabelTitleSize", settings.labelTitleSize);
  setCheck("defLabelTitleLines", settings.labelTitleLines);
  setVal("defLabelTitleFont", settings.labelTitleFont);

  setVal("defLabelContainText", settings.labelContainText);
  if (settings.labelContainColor) {
    setVal("defLabelContainColor", settings.labelContainColor);
    setVal("defLabelContainColorText", settings.labelContainColor.toUpperCase());
  }
  setVal("defLabelContainSize", settings.labelContainSize);
  setVal("defLabelContainFont", settings.labelContainFont);

  setVal("defLabelMayContainText", settings.labelMayContainText);
  if (settings.labelMayContainColor) {
    setVal("defLabelMayContainColor", settings.labelMayContainColor);
    setVal("defLabelMayContainColorText", settings.labelMayContainColor.toUpperCase());
  }
  setVal("defLabelMayContainSize", settings.labelMayContainSize);
  setVal("defLabelMayContainFont", settings.labelMayContainFont);

  defFmtLoad(settings);
  setCheck("defShowHeader", settings.showHeader);
  setCheck("defShowBadge", settings.showBadge !== false);
  setVal("defHeaderText", settings.headerText);
  setVal("defHeaderFont", settings.headerFont);
  setVal("defHeaderFontSize", settings.headerFontSize ? parseInt(settings.headerFontSize) : undefined);
  if (settings.headerFontColor) {
    setVal("defHeaderFontColor", settings.headerFontColor);
    setVal("defHeaderFontColorText", settings.headerFontColor.toUpperCase());
  }

  setVal("defSafePlateTop", settings.safePlateTopMm);
  setVal("defSafeWesternTop", settings.safeWesternTopMm);
  setVal("defSafeBuffetTop", settings.safeBuffetTopMm);
  setVal("defSafeMiniTop", settings.safeMiniTopMm);

  const modal = document.getElementById("settingsModal");
  if (modal) {
    modal.classList.remove("hidden");
    setTimeout(() => {
      modal.classList.remove("opacity-0");
      const content = document.getElementById("settingsModalContent");
      if (content) content.classList.remove("scale-95");
    }, 10);
  }
  
  if(typeof window.syncGenericDropdowns === 'function') window.syncGenericDropdowns();

  // Load Default Badges dropdowns
  (async () => {
    const listDiv = document.getElementById("globalSettingsBadgeList");
    if (!listDiv) return;
    try {
      const sizes = [
        "Plate / Food Stall",
        "Western Set",
        "Buffet / Coffee Break",
        "Mini Tag"
      ];
      
      const storedDefaults = localStorage.getItem("defaultBadges");
      let defaultBgData = {};
      if (storedDefaults) {
         try { defaultBgData = JSON.parse(storedDefaults); } catch(e) {}
      }
      
      let bgs = [];
      if (typeof window.supabase !== 'undefined') {
        const client = window.supabase.createClient("https://nexvompdeubppbkvnwor.supabase.co", "sb_publishable_cMshOGrGdX829-KmtIxOWw_HeC04-aI");
        const { data, error } = await client.from("badges").select("*");
        if (!error && data) bgs = data;
      }
      
      let html = '<div class="grid grid-cols-2 gap-5">';
      sizes.forEach(size => {
         const selectedUrl = defaultBgData[size] || "";
         html += `
            <div>
               <label class="block text-sm font-bold text-slate-600 mb-2">${size}</label>
               <select id="defBadge_${size.replace(/\s+/g, '_').replace(/[/]/g, '')}" 
                  class="w-full pl-3 pr-8 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-[#006d4b] appearance-none"
                  style="
                    -webkit-appearance: none;
                    -moz-appearance: none;
                    appearance: none;
                    background-image: url(&quot;data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'/%3e%3c/svg%3e&quot;);
                    background-repeat: no-repeat;
                    background-position: right 0.75rem center;
                    background-size: 1.2em;
                  "
               >
                  <option value="">Default (Auto-pull latest)</option>
                  ${bgs.map(bg => `<option value="${bg.id}" ${bg.id == selectedUrl ? 'selected' : ''}>${bg.name || 'Untitled'}</option>`).join('')}
               </select>
            </div>
         `;
      });
      html += '</div>';
      listDiv.innerHTML = html;
    } catch(err) {
      listDiv.innerHTML = '<div class="text-red-500 text-sm text-center py-2">Error loading badges</div>';
    }
  })();
}

document.addEventListener("DOMContentLoaded", () => {
  
  // Unhide the gear icon in create.html for super admins
  const userData = JSON.parse(localStorage.getItem("userData"));
  if (userData && userData.role === "Super Admin") {
    const createBtn = document.getElementById("create-page-settings-btn");
    if (createBtn) {
      createBtn.classList.remove("hidden");
      createBtn.classList.add("flex");
    }
  }
});

function closeSettingsModal() {
  const modal = document.getElementById("settingsModal");
  const content = document.getElementById("settingsModalContent");
  modal.classList.add("opacity-0");
  content.classList.add("scale-95");
  setTimeout(() => {
    modal.classList.add("hidden");
  }, 300);
}

function confirmSaveGlobalSettings() {
  showConfirmModal(
    "Confirm Save",
    "Are you sure you want to save changes to Global Settings?",
    "Save",
    "Cancel",
    () => {
      saveGlobalSettings();
    }
  );
}

async function saveGlobalSettings() {
  const oldSettings = typeof getGlobalSettings === "function" ? getGlobalSettings() : {};
  const settings = {
    fontTh: document.getElementById("defFontTh").value,
    fontSizeTh: document.getElementById("defFontSizeTh").value + "px",
    fontColorTh: document.getElementById("defFontColorTh").value,
    fontEn: document.getElementById("defFontEn").value,
    fontSizeEn: document.getElementById("defFontSizeEn").value + "px",
    fontColorEn: document.getElementById("defFontColorEn").value,
    iconSizeMain: document.getElementById("defIconSizeMain").value + "px",
    iconSizeContain: document.getElementById("defIconSizeContain").value + "px",
    labelTitleText: document.getElementById("defLabelTitleText").value,
    labelTitleColor: document.getElementById("defLabelTitleColor").value,
    labelTitleSize: document.getElementById("defLabelTitleSize").value,
    labelTitleLines: document.getElementById("defLabelTitleLines").checked,
    labelTitleFont: document.getElementById("defLabelTitleFont").value,
    labelContainText: document.getElementById("defLabelContainText").value,
    labelContainColor: document.getElementById("defLabelContainColor").value,
    labelContainSize: document.getElementById("defLabelContainSize").value,
    labelContainFont: document.getElementById("defLabelContainFont").value,
    labelMayContainText: document.getElementById("defLabelMayContainText").value,
    labelMayContainColor: document.getElementById("defLabelMayContainColor").value,
    labelMayContainSize: document.getElementById("defLabelMayContainSize").value,
    labelMayContainFont: document.getElementById("defLabelMayContainFont").value,
    ...defFmtCollect(),
    showHeader: document.getElementById("defShowHeader").checked,
    showBadge: document.getElementById("defShowBadge").checked,
    headerText: document.getElementById("defHeaderText").value,
    headerFont: document.getElementById("defHeaderFont").value,
    headerFontSize: document.getElementById("defHeaderFontSize").value + "px",
    headerFontColor: document.getElementById("defHeaderFontColor").value,
    dividerStyle: document.getElementById("defDividerStyle").value,
    safePlateTopMm: document.getElementById("defSafePlateTop").value,
    safePlateBotMm: oldSettings.safePlateBotMm || "22",
    safeWesternTopMm: document.getElementById("defSafeWesternTop").value,
    safeWesternBotMm: oldSettings.safeWesternBotMm || "22",
    safeBuffetTopMm: document.getElementById("defSafeBuffetTop").value,
    safeBuffetBotMm: oldSettings.safeBuffetBotMm || "22",
    safeMiniTopMm: document.getElementById("defSafeMiniTop").value,
    safeMiniBotMm: oldSettings.safeMiniBotMm || "18",
    dividerStyle: document.getElementById("defDividerStyle").value
  };

  localStorage.setItem("globalDefaultSettings", JSON.stringify(settings));

  // Save Default Badges
  const sizes = [
    "Plate / Food Stall",
    "Western Set",
    "Buffet / Coffee Break",
    "Mini Tag"
  ];
  let defaultBgData = {};
  sizes.forEach(size => {
     const selectId = "defBadge_" + size.replace(/\s+/g, '_').replace(/[/]/g, '');
     const select = document.getElementById(selectId);
     if (select && select.value) {
        defaultBgData[size] = select.value;
     }
  });
  localStorage.setItem("defaultBadges", JSON.stringify(defaultBgData));
  
  if (typeof window.supabase !== 'undefined') {
    let client = window.dbClient;
    if (!client) client = window.supabase.createClient("https://nexvompdeubppbkvnwor.supabase.co", "sb_publishable_cMshOGrGdX829-KmtIxOWw_HeC04-aI");
    try {
      await client.from('global_settings').upsert({ id: 1, settings_data: settings });
    } catch (e) {
      console.error("Failed to save global settings to DB:", e);
    }
  }

  showSuccessModal("Success", "Global Settings saved successfully");
  closeSettingsModal();
  window.dispatchEvent(new CustomEvent('globalSettingsUpdated'));
}

// เริ่มต้นการทำงาน
if (document.getElementById("sidebar-container")) {
  injectSidebar();
  syncGlobalSettings();
} else {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      injectSidebar();
      syncGlobalSettings();
    });
  } else {
    injectSidebar();
    syncGlobalSettings();
  }
}
