(function () {
  "use strict";

  const API_BASE = window.SANDOQ_RESIDENT_API_BASE || "https://us-central1-sandooq-504815.cloudfunctions.net";
  const STORAGE_SAVED_UNITS = "sandooq_resident_web_units_v1";
  const STORAGE_ACTIVE_CODE = "sandooq_resident_web_active_code_v1";
  const STORAGE_LANG = "sandooq_resident_web_lang_v1";
  const STORAGE_THEME = "sandooq_resident_web_theme_v1";

  const I18N = {
    ar: {
      brandTitle: "صندوق العمارة",
      brandSubtitle: "بوابة الساكن المباشرة",
      entryBadge: "يعمل على آيفون وأندرويد والكمبيوتر بدون تثبيت",
      entryTitle: "تابع حساب شقتك بكود الشقة",
      entryDesc: "أدخل كود الشقة السري الذي استلمته من أمين الصندوق، أو الصق رسالة الدعوة كاملة من الواتساب وسيتم استخراج الكود تلقائياً.",
      codeLabel: "كود الشقة السري",
      pasteBtn: "لصق 📋",
      rememberLabel: "تذكر هذه الشقة على هذا الجهاز للدخول السريع",
      enterBtn: "دخول إلى حساب شقتي",
      savedUnitsTitle: "الشقق المحفوظة على هذا الجهاز",
      privacyNote: "🔒 خصوصيتك محمية: يرى كل ساكن بيانات شقته فقط ولا تظهر أرصدة أو أسماء الجيران.",
      androidAppLink: "هل تستخدم أندرويد؟ حمّل التطبيق الرسمي للإشعارات الفورية ↗",
      supervisorBadge: "لجنة المراجعة 🛡️",
      totalDueLabel: "إجمالي المتبقي المستحق",
      monthlyFeeLabel: "الاشتراك الشهري",
      projectDueLabel: "متبقي المشاريع",
      dueDayLabel: "يوم الاستحقاق",
      refreshBtn: "تحديث ↻",
      printBtn: "طباعة / PDF 🖨️",
      switchCodeBtn: "تغيير الكود",
      tabOverview: "شقتي 🏠",
      tabReceipts: "الإيصالات 🧾",
      tabCommunity: "المجتمع 👥",
      tabSupervisor: "ملخص الصندوق 📊",
      managerCardTitle: "إدارة العمارة والتواصل",
      accountSummaryTitle: "ملخص الحساب",
      projectsTitle: "المشاريع الخاصة والتحسينات",
      latestPaymentsTitle: "أحدث الإيصالات المسجلة",
      viewAll: "عرض الكل ←",
      allReceiptsTitle: "سجل مدفوعات وإيصالات الشقة",
      printStatementBtn: "حفظ كشف حساب PDF",
      pollsTitle: "استطلاعات الرأي والتصويت الحي",
      noticesTitle: "لوحة إعلانات العمارة",
      techsTitle: "دليل الفنيين المعتمدين",
      supervisorTitle: "ملخص الصندوق العام (قراءة فقط)",
      installTip: "💡 نصيحة: اضغط زر المشاركة في المتصفح ثم «إضافة إلى الشاشة الرئيسية» لتفتح شقتك بلمسة واحدة مثل التطبيق!",
      switcherTitle: "شققك المحفوظة",
      addAnotherUnit: "+ إضافة شقة أخرى",
      paidAll: "خالص السداد ✅",
      hasDue: "توجد مستحقات",
      unitPrefix: "شقة",
      floorPrefix: "الدور",
      updatedPrefix: "آخر تحديث:",
      callBtn: "اتصال 📞",
      whatsappBtn: "واتساب 💬",
      noPayments: "لا توجد إيصالات سداد مسجلة بعد.",
      noProjects: "لا توجد مشاريع خاصة مضافة لشقتك حالياً.",
      noPolls: "لا توجد استطلاعات رأي حالياً.",
      noNotices: "لا توجد إعلانات منشورة حالياً.",
      noTechs: "لم يتم نشر دليل الفنيين بعد.",
      exemptLabel: "معفى",
      votesSuffix: "صوت",
      pollOpen: "متاح للتصويت",
      pollClosed: "مغلق",
      voteSaved: "تم تسجيل صوتك بنجاح ✅",
      voteSame: "صوتك مسجل بالفعل على هذا الاختيار.",
      refreshedOk: "تم تحديث البيانات بنجاح ✅",
      pastedNoCode: "لم يتم العثور على كود شقة يبدأ بـ SDQ في النص الملصوق.",
      invalidCode: "من فضلك أدخل كود شقة صحيح بصيغة SDQ-XXXX-XXXX-XXXX.",
      networkError: "تعذر الاتصال بالسيرفر الآن. تأكد من الإنترنت وحاول مرة أخرى.",
      removeLabel: "حذف",
      shareLabel: "الحصة",
      paidLabel: "المسدد",
      remainingLabel: "المتبقي",
      urgentTag: "عاجل 🚨",
      startMonthLabel: "بداية الاشتراك",
      arrearsMonthLabel: "بداية المتأخرات",
      totalPaidLabel: "إجمالي المسدد المسجل",
      codeCardLabel: "كود الشقة",
      supNoSummary: "لم تتم مزامنة ملخص التقارير من حساب أمين الصندوق بعد."
    },
    en: {
      brandTitle: "Sandooq El-Amara",
      brandSubtitle: "Resident Web Portal",
      entryBadge: "Works on iPhone, Android & PC — no app install needed",
      entryTitle: "Track your apartment with your unit code",
      entryDesc: "Enter the secret unit code from your building treasurer, or paste the full WhatsApp invite message to auto-extract it.",
      codeLabel: "Secret Unit Code",
      pasteBtn: "Paste 📋",
      rememberLabel: "Remember this apartment on this device",
      enterBtn: "Open My Apartment",
      savedUnitsTitle: "Saved apartments on this device",
      privacyNote: "🔒 Private: each resident sees only their own apartment data.",
      androidAppLink: "Using Android? Download the official app for push alerts ↗",
      supervisorBadge: "Audit Committee 🛡️",
      totalDueLabel: "Total Remaining Due",
      monthlyFeeLabel: "Monthly Fee",
      projectDueLabel: "Projects Due",
      dueDayLabel: "Due Day",
      refreshBtn: "Refresh ↻",
      printBtn: "Print / PDF 🖨️",
      switchCodeBtn: "Change Code",
      tabOverview: "My Unit 🏠",
      tabReceipts: "Receipts 🧾",
      tabCommunity: "Community 👥",
      tabSupervisor: "Fund Summary 📊",
      managerCardTitle: "Building Management",
      accountSummaryTitle: "Account Summary",
      projectsTitle: "Special Building Projects",
      latestPaymentsTitle: "Latest Receipts",
      viewAll: "View all →",
      allReceiptsTitle: "Unit Payments & Receipts History",
      printStatementBtn: "Save Statement PDF",
      pollsTitle: "Live Community Polls",
      noticesTitle: "Building Notices",
      techsTitle: "Approved Technicians",
      supervisorTitle: "Building Fund Summary (Read-only)",
      installTip: "💡 Tip: Use your browser's Share menu → 'Add to Home Screen' to open your apartment in one tap!",
      switcherTitle: "Saved Apartments",
      addAnotherUnit: "+ Add another apartment",
      paidAll: "All Paid ✅",
      hasDue: "Balance Due",
      unitPrefix: "Unit",
      floorPrefix: "Floor",
      updatedPrefix: "Last updated:",
      callBtn: "Call 📞",
      whatsappBtn: "WhatsApp 💬",
      noPayments: "No payment receipts recorded yet.",
      noProjects: "No special projects assigned to your unit.",
      noPolls: "No community polls available right now.",
      noNotices: "No notices published right now.",
      noTechs: "No approved technicians published yet.",
      exemptLabel: "Exempt",
      votesSuffix: "votes",
      pollOpen: "Open",
      pollClosed: "Closed",
      voteSaved: "Your vote has been recorded ✅",
      voteSame: "You already voted for this option.",
      refreshedOk: "Data refreshed successfully ✅",
      pastedNoCode: "No SDQ unit code was found in the pasted text.",
      invalidCode: "Please enter a valid unit code (SDQ-XXXX-XXXX-XXXX).",
      networkError: "Could not reach the server. Please check your connection.",
      removeLabel: "Remove",
      shareLabel: "Share",
      paidLabel: "Paid",
      remainingLabel: "Remaining",
      urgentTag: "Urgent 🚨",
      startMonthLabel: "Subscription Start",
      arrearsMonthLabel: "Arrears Start",
      totalPaidLabel: "Total Recorded Paid",
      codeCardLabel: "Unit Code",
      supNoSummary: "The treasurer has not synced the fund summary yet."
    }
  };

  let currentLang = localStorage.getItem(STORAGE_LANG) || "ar";
  let currentPortal = null;
  let activeTab = "overview";
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ar[key] || key;
  }

  function applyTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("light-theme", isLight);
    $("themeToggleBtn").textContent = isLight ? "🌙" : "☀️";
    localStorage.setItem(STORAGE_THEME, isLight ? "light" : "dark");
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "ar";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    $("langToggleBtn").textContent = currentLang === "ar" ? "EN" : "ع";
    localStorage.setItem(STORAGE_LANG, currentLang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    renderSavedUnits();
    if (currentPortal) {
      renderPortal(currentPortal);
    }
  }

  function showToast(message, isError = false) {
    const el = $("toastBanner");
    el.textContent = message;
    el.classList.toggle("error", isError);
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 3800);
  }

  function normalizeUnitCode(raw) {
    if (typeof raw !== "string") return "";
    const upper = raw.trim().toUpperCase();
    if (!upper) return "";

    const embedded = upper.match(/SDQ[\s\-_]*([A-Z0-9]{4})[\s\-_]*([A-Z0-9]{4})[\s\-_]*([A-Z0-9]{4})/);
    if (embedded) {
      return `SDQ-${embedded[1]}-${embedded[2]}-${embedded[3]}`;
    }

    const cleaned = upper.replace(/[\s\-_]+/g, "");
    if (cleaned.startsWith("SDQ") && cleaned.length === 15 && /^[A-Z0-9]{15}$/.test(cleaned)) {
      return `SDQ-${cleaned.slice(3, 7)}-${cleaned.slice(7, 11)}-${cleaned.slice(11, 15)}`;
    }
    if (cleaned.length === 12 && /^[A-Z0-9]{12}$/.test(cleaned)) {
      return `SDQ-${cleaned.slice(0, 4)}-${cleaned.slice(4, 8)}-${cleaned.slice(8, 12)}`;
    }
    return "";
  }

  function getSavedUnits() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_SAVED_UNITS) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (_) {
      return [];
    }
  }

  function saveUnitLocally(portal) {
    const list = getSavedUnits().filter((u) => u.unitCode !== portal.unitCode);
    list.unshift({
      unitCode: portal.unitCode,
      unitNumber: portal.unitNumber,
      buildingTitle: portal.buildingTitle,
      residentName: portal.residentName
    });
    localStorage.setItem(STORAGE_SAVED_UNITS, JSON.stringify(list.slice(0, 10)));
    localStorage.setItem(STORAGE_ACTIVE_CODE, portal.unitCode);
  }

  function removeSavedUnit(code) {
    const list = getSavedUnits().filter((u) => u.unitCode !== code);
    localStorage.setItem(STORAGE_SAVED_UNITS, JSON.stringify(list));
    if (localStorage.getItem(STORAGE_ACTIVE_CODE) === code) {
      localStorage.removeItem(STORAGE_ACTIVE_CODE);
    }
    renderSavedUnits();
    updateSwitcherButton();
  }

  function formatMoney(amount, currency) {
    const num = Number(amount || 0);
    const cur = currency || "EGP";
    const formatted = num.toLocaleString(currentLang === "ar" ? "ar-EG" : "en-US", {
      maximumFractionDigits: 2
    });
    return `${formatted} ${cur === "EGP" && currentLang === "ar" ? "ج.م" : cur}`;
  }

  function formatDateMillis(ms) {
    if (!ms) return "";
    try {
      return new Date(Number(ms)).toLocaleString(currentLang === "ar" ? "ar-EG" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (_) {
      return "";
    }
  }

  function sanitizePhone(phone) {
    return String(phone || "").replace(/[^\d+]/g, "");
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function clearNode(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function setLoading(isLoading) {
    const btn = $("enterPortalBtn");
    btn.disabled = isLoading;
    btn.querySelector(".spinner").hidden = !isLoading;
  }

  async function fetchPortal(rawCode, remember = true) {
    const code = normalizeUnitCode(rawCode);
    const errorEl = $("entryError");
    errorEl.hidden = true;

    if (!code) {
      errorEl.textContent = t("invalidCode");
      errorEl.hidden = false;
      return false;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/residentPortalLookup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });
      const data = await res.json().catch(() => null);

      if (!res.ok || !data || !data.ok || !data.portal) {
        const msg = (data && data.error) || t("networkError");
        errorEl.textContent = msg;
        errorEl.hidden = false;
        showToast(msg, true);
        return false;
      }

      currentPortal = data.portal;
      if (remember) {
        saveUnitLocally(currentPortal);
      }

      $("entryView").hidden = true;
      $("portalView").hidden = false;
      renderPortal(currentPortal);
      renderSavedUnits();
      updateSwitcherButton();
      // Keep URL hash clean of secrets once loaded if user didn't want to remember
      if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname);
      }
      return true;
    } catch (_) {
      errorEl.textContent = t("networkError");
      errorEl.hidden = false;
      showToast(t("networkError"), true);
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function submitVote(pollId, optionId, buttonEl) {
    if (!currentPortal) return;
    const allBtns = document.querySelectorAll(`[data-poll-id="${pollId}"]`);
    allBtns.forEach((b) => { b.disabled = true; });

    try {
      const res = await fetch(`${API_BASE}/residentPortalVote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: currentPortal.unitCode,
          pollId,
          optionId
        })
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || !data.ok || !data.portal) {
        showToast((data && data.error) || t("networkError"), true);
        return;
      }
      currentPortal = data.portal;
      renderPortal(currentPortal);
      showToast(data.unchanged ? t("voteSame") : t("voteSaved"));
    } catch (_) {
      showToast(t("networkError"), true);
    } finally {
      allBtns.forEach((b) => { b.disabled = false; });
    }
  }

  function updateSwitcherButton() {
    const saved = getSavedUnits();
    const btn = $("unitSwitcherBtn");
    if (currentPortal && saved.length > 0) {
      btn.hidden = false;
      $("unitSwitcherLabel").textContent = `${t("unitPrefix")} ${currentPortal.unitNumber}`;
    } else {
      btn.hidden = true;
    }
  }

  function renderSavedUnits() {
    const saved = getSavedUnits();
    const box = $("savedUnitsBox");
    const list = $("savedUnitsList");
    const switcherList = $("switcherList");

    clearNode(list);
    clearNode(switcherList);

    if (!saved.length) {
      box.hidden = true;
      return;
    }

    box.hidden = false;
    saved.forEach((u) => {
      [list, switcherList].forEach((container) => {
        const row = el("div", "saved-unit-item");
        const info = el("div");
        info.appendChild(el("strong", "", `${t("unitPrefix")} ${u.unitNumber} — ${u.buildingTitle || ""}`));
        info.appendChild(el("small", "", u.residentName || u.unitCode));
        row.appendChild(info);

        const removeBtn = el("button", "btn secondary compact", t("removeLabel"));
        removeBtn.type = "button";
        removeBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          removeSavedUnit(u.unitCode);
        });
        row.appendChild(removeBtn);

        row.addEventListener("click", () => {
          $("switcherModal").hidden = true;
          $("unitCodeInput").value = u.unitCode;
          fetchPortal(u.unitCode, true);
        });
        container.appendChild(row);
      });
    });
  }

  function renderPaymentList(container, payments, currency) {
    clearNode(container);
    if (!payments.length) {
      container.appendChild(el("div", "empty-state", t("noPayments")));
      return;
    }
    payments.forEach((p) => {
      const row = el("div", "item-row");
      const top = el("div", "item-top");
      const title = p.isExemption
        ? `${p.month || ""} (${t("exemptLabel")})`
        : `${p.month || p.paymentDate || ""}`;
      top.appendChild(el("div", "item-title", title));
      top.appendChild(el("div", `item-amount${p.isExemption ? " exempt" : ""}`, p.isExemption ? t("exemptLabel") : formatMoney(p.amount, currency)));
      row.appendChild(top);

      const meta = el("div", "item-meta");
      if (p.paymentDate) meta.appendChild(el("span", "", `📅 ${p.paymentDate}`));
      if (p.paymentType) meta.appendChild(el("span", "", `💳 ${p.paymentType}`));
      if (p.receiptNumber) meta.appendChild(el("span", "", `#${p.receiptNumber}`));
      row.appendChild(meta);

      if (p.notes) {
        row.appendChild(el("div", "item-body", p.notes));
      }
      container.appendChild(row);
    });
  }

  function renderPortal(portal) {
    const cur = portal.currency || "EGP";
    const totalArrearsVal = Number(portal.totalArrears || 0);
    const projectArrearsVal = Number(portal.projectArrears || 0);
    // totalArrears from the app already includes matured projectArrears; avoid double-counting.
    const totalDue = Math.max(totalArrearsVal, projectArrearsVal);
    const hasDue = totalDue > 0.01;

    $("portalBuildingTitle").textContent = portal.buildingTitle || t("brandTitle");
    $("portalUnitNumber").textContent = `${t("unitPrefix")} ${portal.unitNumber}`;
    $("portalResidentName").textContent = portal.residentName || "";
    $("printBuildingTitle").textContent = portal.buildingTitle || t("brandTitle");
    $("printUnitMeta").textContent = `${t("unitPrefix")} ${portal.unitNumber} — ${portal.residentName || ""}`;
    $("printDate").textContent = new Date().toLocaleDateString(currentLang === "ar" ? "ar-EG" : "en-US");

    const floorChip = $("portalFloorChip");
    if (portal.floorNumber) {
      const rawFloor = String(portal.floorNumber).trim();
      const floorPrefix = t("floorPrefix");
      const hasPrefix =
        rawFloor.startsWith("الدور") ||
        /^floor\b/i.test(rawFloor) ||
        rawFloor.startsWith(floorPrefix);
      floorChip.textContent = hasPrefix ? rawFloor : `${floorPrefix} ${rawFloor}`;
      floorChip.hidden = false;
    } else {
      floorChip.hidden = true;
    }

    const badge = $("portalStatusBadge");
    badge.textContent = hasDue ? t("hasDue") : t("paidAll");
    badge.className = `status-badge ${hasDue ? "due" : "paid"}`;

    $("portalSupervisorBadge").hidden = !portal.isSupervisor;
    $("supervisorTabBtn").hidden = !portal.isSupervisor;

    $("metricTotalDue").textContent = formatMoney(totalDue, cur);
    $("metricMonthlyFee").textContent = formatMoney(portal.monthlyFee, cur);
    $("metricProjectDue").textContent = formatMoney(portal.projectArrears, cur);
    $("metricDueDay").textContent = String(portal.billingDueDay || 1);
    $("portalUpdatedAt").textContent = `${t("updatedPrefix")} ${formatDateMillis(portal.updatedAtMillis)}`;

    // Manager Contact
    $("portalManagerName").textContent = portal.managerName || "";
    $("portalManagerPhone").textContent = portal.managerPhone || "";
    const actions = $("managerActions");
    clearNode(actions);
    const cleanPhone = sanitizePhone(portal.managerPhone);
    if (cleanPhone) {
      const callA = el("a", "btn secondary compact", t("callBtn"));
      callA.href = `tel:${cleanPhone}`;
      actions.appendChild(callA);

      const waDigits = cleanPhone.replace(/\D/g, "");
      const waTarget = waDigits.startsWith("01") && waDigits.length === 11 ? `2${waDigits}` : waDigits;
      const waMsg = encodeURIComponent(`${t("unitPrefix")} ${portal.unitNumber} (${portal.buildingTitle})`);
      const waA = el("a", "btn whatsapp compact", t("whatsappBtn"));
      waA.href = `https://wa.me/${waTarget}?text=${waMsg}`;
      waA.target = "_blank";
      waA.rel = "noopener";
      actions.appendChild(waA);
    }

    // Account summary list
    const payments = Array.isArray(portal.payments) ? portal.payments : [];
    const totalPaid = payments.filter((p) => !p.isExemption).reduce((sum, p) => sum + Number(p.amount || 0), 0);
    const summaryList = $("accountSummaryList");
    clearNode(summaryList);
    [
      [t("codeCardLabel"), portal.unitCode],
      [t("startMonthLabel"), portal.subscriptionStartMonth || "—"],
      [t("arrearsMonthLabel"), portal.arrearsStartMonth || "—"],
      [t("totalPaidLabel"), formatMoney(totalPaid, cur)]
    ].forEach(([k, v]) => {
      const li = el("li");
      li.appendChild(el("span", "", k));
      li.appendChild(el("strong", "", v));
      summaryList.appendChild(li);
    });

    // Projects
    const projects = Array.isArray(portal.projects) ? portal.projects : [];
    $("projectsCountPill").textContent = String(projects.length);
    const prjContainer = $("projectsList");
    clearNode(prjContainer);
    if (!projects.length) {
      prjContainer.appendChild(el("div", "empty-state", t("noProjects")));
    } else {
      projects.forEach((prj) => {
        const row = el("div", "item-row");
        const top = el("div", "item-top");
        top.appendChild(el("div", "item-title", prj.title));
        const pct = prj.unitShare > 0 ? Math.min(100, Math.round((prj.paidAmount / prj.unitShare) * 100)) : 100;
        top.appendChild(el("span", `tag${prj.remainingDue <= 0 ? " done" : ""}`, `${pct}%`));
        row.appendChild(top);

        const meta = el("div", "item-meta");
        meta.appendChild(el("span", "", `${t("shareLabel")}: ${formatMoney(prj.unitShare, cur)}`));
        meta.appendChild(el("span", "", `${t("paidLabel")}: ${formatMoney(prj.paidAmount, cur)}`));
        meta.appendChild(el("span", "", `${t("remainingLabel")}: ${formatMoney(prj.remainingDue, cur)}`));
        row.appendChild(meta);

        const bar = el("div", "progress-bar");
        const fill = el("div", "progress-fill");
        fill.style.width = `${pct}%`;
        bar.appendChild(fill);
        row.appendChild(bar);
        prjContainer.appendChild(row);
      });
    }

    // Payments (latest & all)
    renderPaymentList($("latestPaymentsList"), payments.slice(0, 5), cur);
    renderPaymentList($("allPaymentsList"), payments, cur);
    $("receiptsTotalLine").textContent = `${t("totalPaidLabel")}: ${formatMoney(totalPaid, cur)}`;

    // Polls
    const polls = Array.isArray(portal.polls) ? portal.polls : [];
    $("pollsCountPill").textContent = String(polls.length);
    const pollsList = $("pollsList");
    clearNode(pollsList);
    if (!polls.length) {
      pollsList.appendChild(el("div", "empty-state", t("noPolls")));
    } else {
      polls.forEach((poll) => {
        const row = el("div", "item-row");
        const top = el("div", "item-top");
        top.appendChild(el("div", "item-title", poll.question));
        top.appendChild(el("span", `tag${poll.isOpen ? " done" : ""}`, poll.isOpen ? t("pollOpen") : t("pollClosed")));
        row.appendChild(top);

        const totalVotes = Number(poll.totalVotes || 0);
        const optsWrap = el("div", "poll-options");
        (poll.options || []).forEach((opt) => {
          const pct = totalVotes > 0 ? Math.round((Number(opt.voteCount || 0) / totalVotes) * 100) : 0;
          const isSelected = poll.myVoteOptionId && poll.myVoteOptionId === opt.id;
          const btn = el("button", `poll-opt${isSelected ? " selected" : ""}`);
          btn.type = "button";
          btn.disabled = !poll.isOpen;
          btn.setAttribute("data-poll-id", poll.id);

          const optTop = el("div", "poll-opt-top");
          optTop.appendChild(el("span", "", `${isSelected ? "✅ " : ""}${opt.text}`));
          optTop.appendChild(el("span", "", `${pct}% (${opt.voteCount})`));
          btn.appendChild(optTop);

          const bar = el("div", "progress-bar");
          const fill = el("div", "progress-fill");
          fill.style.width = `${pct}%`;
          bar.appendChild(fill);
          btn.appendChild(bar);

          btn.addEventListener("click", () => submitVote(poll.id, opt.id, btn));
          optsWrap.appendChild(btn);
        });
        row.appendChild(optsWrap);

        const meta = el("div", "item-meta");
        meta.appendChild(el("span", "", `${totalVotes} ${t("votesSuffix")}`));
        if (poll.createdAt) meta.appendChild(el("span", "", poll.createdAt));
        row.appendChild(meta);

        pollsList.appendChild(row);
      });
    }

    // Notices
    const notices = Array.isArray(portal.notices) ? portal.notices : [];
    $("noticesCountPill").textContent = String(notices.length);
    $("urgentNoticeDot").hidden = !notices.some((n) => n.isUrgent);
    const noticesList = $("noticesList");
    clearNode(noticesList);
    if (!notices.length) {
      noticesList.appendChild(el("div", "empty-state", t("noNotices")));
    } else {
      notices.forEach((n) => {
        const row = el("div", `item-row${n.isUrgent ? " urgent" : ""}`);
        const top = el("div", "item-top");
        top.appendChild(el("div", "item-title", n.title));
        if (n.isUrgent) top.appendChild(el("span", "tag urgent", t("urgentTag")));
        row.appendChild(top);
        if (n.message) row.appendChild(el("div", "item-body", n.message));
        const meta = el("div", "item-meta");
        if (n.publisherName) meta.appendChild(el("span", "", n.publisherName));
        if (n.dateText) meta.appendChild(el("span", "", n.dateText));
        row.appendChild(meta);
        noticesList.appendChild(row);
      });
    }

    // Technicians
    const techs = Array.isArray(portal.technicians) ? portal.technicians : [];
    $("techsCountPill").textContent = String(techs.length);
    const techsList = $("techsList");
    clearNode(techsList);
    if (!techs.length) {
      techsList.appendChild(el("div", "empty-state", t("noTechs")));
    } else {
      techs.forEach((tech) => {
        const row = el("div", "item-row");
        row.appendChild(el("div", "item-title", tech.name));
        row.appendChild(el("div", "item-meta", tech.profession || ""));
        if (tech.notes) row.appendChild(el("div", "item-body", tech.notes));

        const cleanTechPhone = sanitizePhone(tech.phoneNumber);
        if (cleanTechPhone) {
          const actionsRow = el("div", "card-actions");
          const callA = el("a", "btn secondary compact", t("callBtn"));
          callA.href = `tel:${cleanTechPhone}`;
          actionsRow.appendChild(callA);

          const digits = cleanTechPhone.replace(/\D/g, "");
          const target = digits.startsWith("01") && digits.length === 11 ? `2${digits}` : digits;
          const waA = el("a", "btn whatsapp compact", t("whatsappBtn"));
          waA.href = `https://wa.me/${target}`;
          waA.target = "_blank";
          waA.rel = "noopener";
          actionsRow.appendChild(waA);
          row.appendChild(actionsRow);
        }
        techsList.appendChild(row);
      });
    }

    // Supervisor Read-Only Summary
    const supContainer = $("supervisorSummaryContainer");
    clearNode(supContainer);
    if (portal.isSupervisor) {
      const sum = portal.reportsSummary && portal.reportsSummary.fundSummary
        ? portal.reportsSummary.fundSummary
        : portal.reportsSummary;
      if (!sum || typeof sum !== "object") {
        supContainer.appendChild(el("div", "empty-state", t("supNoSummary")));
      } else {
        const grid = el("div", "sup-grid");
        const labels = currentLang === "ar"
          ? {
              totalBalance: "إجمالي رصيد الصندوق",
              cashBalance: "رصيد الكاش",
              bankBalance: "رصيد البنك / إنستاباي",
              walletBalance: "رصيد المحفظة",
              totalIncome: "إجمالي المقبوضات",
              totalExpenses: "إجمالي المصروفات",
              monthlyCollected: "تحصيل الشهر",
              monthlyExpenses: "مصروفات الشهر",
              totalArrears: "إجمالي المتأخرات"
            }
          : {
              totalBalance: "Total Balance",
              cashBalance: "Cash Balance",
              bankBalance: "Bank / InstaPay",
              walletBalance: "Wallet Balance",
              totalIncome: "Total Income",
              totalExpenses: "Total Expenses",
              monthlyCollected: "Monthly Collected",
              monthlyExpenses: "Monthly Expenses",
              totalArrears: "Total Arrears"
            };
        Object.keys(labels).forEach((key) => {
          if (sum[key] !== undefined && Number.isFinite(Number(sum[key]))) {
            const box = el("div", "sup-box");
            box.appendChild(el("span", "", labels[key]));
            box.appendChild(el("strong", "", formatMoney(sum[key], cur)));
            grid.appendChild(box);
          }
        });
        supContainer.appendChild(grid.childNodes.length ? grid : el("div", "empty-state", t("supNoSummary")));
      }
    }

    switchTab(activeTab);
  }

  function switchTab(tabName) {
    if (tabName === "supervisor" && (!currentPortal || !currentPortal.isSupervisor)) {
      tabName = "overview";
    }
    activeTab = tabName;
    document.querySelectorAll(".tab").forEach((btn) => {
      const active = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const active = panel.id === `panel-${tabName}`;
      panel.classList.toggle("active", active);
      panel.hidden = !active;
    });
  }

  // Event Wiring
  $("codeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    fetchPortal($("unitCodeInput").value, $("rememberUnitCheck").checked);
  });

  $("pasteBtn").addEventListener("click", async () => {
    try {
      const text = await navigator.clipboard.readText();
      const extracted = normalizeUnitCode(text);
      if (extracted) {
        $("unitCodeInput").value = extracted;
        $("entryError").hidden = true;
      } else {
        showToast(t("pastedNoCode"), true);
      }
    } catch (_) {
      $("unitCodeInput").focus();
      showToast(t("pastedNoCode"), true);
    }
  });

  $("langToggleBtn").addEventListener("click", () => {
    applyLanguage(currentLang === "ar" ? "en" : "ar");
  });

  $("themeToggleBtn").addEventListener("click", () => {
    applyTheme(document.body.classList.contains("light-theme") ? "dark" : "light");
  });

  $("refreshBtn").addEventListener("click", async () => {
    if (!currentPortal) return;
    const ok = await fetchPortal(currentPortal.unitCode, false);
    if (ok) showToast(t("refreshedOk"));
  });

  $("printBtn").addEventListener("click", () => window.print());
  $("printReceiptsBtn").addEventListener("click", () => window.print());

  $("viewAllReceiptsBtn").addEventListener("click", () => switchTab("receipts"));

  $("logoutUnitBtn").addEventListener("click", () => {
    currentPortal = null;
    $("portalView").hidden = true;
    $("entryView").hidden = false;
    $("unitSwitcherBtn").hidden = true;
    $("entryError").hidden = true;
    renderSavedUnits();
  });

  $("unitSwitcherBtn").addEventListener("click", () => {
    renderSavedUnits();
    $("switcherModal").hidden = false;
  });

  $("closeSwitcherBtn").addEventListener("click", () => {
    $("switcherModal").hidden = true;
  });

  $("switcherModal").addEventListener("click", (e) => {
    if (e.target === $("switcherModal")) $("switcherModal").hidden = true;
  });

  $("addAnotherUnitBtn").addEventListener("click", () => {
    $("switcherModal").hidden = true;
    currentPortal = null;
    $("portalView").hidden = true;
    $("entryView").hidden = false;
    $("unitCodeInput").value = "";
    $("unitCodeInput").focus();
  });

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
  });

  // Boot
  const savedTheme = localStorage.getItem(STORAGE_THEME) || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  applyTheme(savedTheme);
  applyLanguage(currentLang);

  const hashCode = normalizeUnitCode(window.location.hash.replace(/^#/, ""));
  const storedCode = normalizeUnitCode(localStorage.getItem(STORAGE_ACTIVE_CODE) || "");
  if (hashCode) {
    $("unitCodeInput").value = hashCode;
    fetchPortal(hashCode, true);
  } else if (storedCode) {
    $("unitCodeInput").value = storedCode;
    fetchPortal(storedCode, true);
  }
})();
