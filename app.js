const STORAGE_KEY = "mytaxtrack-profile-v1";
const reliefItems = [
  ["personal", "个人及受供养亲属", "最高 RM 9,000", "LHDN 列示的个人及受供养亲属减免。"],
  ["parents", "父母及祖父母医疗、牙科、特别护理与照护费用", "最高 RM 8,000；完整体检及疫苗部分限 RM 1,000", "须符合 LHDN 的医疗及证明条件；包括符合条件的护理服务。"],
  ["supportEquipment", "残障人士基本辅助设备", "最高 RM 6,000", "适用于本人、配偶、子女或父母；按合资格设备费用填写。"],
  ["disabledSelf", "残障纳税人", "RM 7,000", "须符合官方残障身份认定条件。"],
  ["education", "本人教育费用", "最高 RM 7,000；技能提升课程子限额 RM 2,000", "课程类别及教育机构须符合 LHDN 规定。"],
  ["medicalTreatment", "本人、配偶或子女医疗费用（严重疾病、生育治疗、疫苗、牙科）", "最高 RM 10,000；疫苗及牙科各有 RM 1,000 子限额", "请填写该类别合资格支出的金额。"],
  ["medicalCheck", "本人、配偶或子女体检、疾病筛查及心理健康相关费用", "与指定检查合计子限额 RM 1,000；计入医疗减免总额 RM 10,000", "包括合资格的全面体检、COVID-19 检测、心理健康咨询、疾病检测及自测设备。"],
  ["childSpecialNeeds", "18 岁及以下子女学习障碍诊断、早期介入或康复", "最高 RM 10,000；与指定医疗项目合计受 RM 10,000 总限额约束", "YA 2026 起按 LHDN 指引最高 RM10,000，须符合列明的诊断、治疗及证明条件。"],
  ["lifestyle", "生活方式：书籍、电脑／手机／平板、网络及技能课程", "最高 RM 2,500", "设备不可用于商业用途；网络账单须符合姓名等条件。"],
  ["sports", "体育活动额外减免：器材、场地、赛事、健身或训练", "最高 RM 1,000", "对象可包括本人、配偶、子女及父母；费用须符合规定。"],
  ["breastfeeding", "哺乳设备", "最高 RM 1,000；每两个评税年度一次", "女性纳税人自用，子女须为 2 岁及以下。"],
  ["childcare", "注册托儿、日间照护／课后托管中心或幼儿园费用", "最高 RM 3,000", "YA 2026 适用于 12 岁及以下子女；中心须符合注册条件。"],
  ["sspn", "SSPN 净存款", "最高 RM 8,000", "以年度存款减提款后的净额填写。"],
  ["spouse", "配偶减免／支付给前妻的赡养费", "最高 RM 4,000", "按符合条件的实际金额填写。"],
  ["disabledSpouse", "残障配偶", "RM 6,000", "须符合官方残障身份认定条件。"],
  ["childUnder18", "未婚且未满 18 岁子女", "每名子女 RM 2,000", "请填写所有符合条件子女的合计金额。"],
  ["childPreU", "未婚、18 岁及以上并就读 A-Level／证书／预科等课程的子女（不包括大学）", "每名子女 RM 2,000", "须为全日制学习并符合 LHDN 条件。"],
  ["childHigherEd", "未婚、18 岁及以上并接受高等教育的子女（大学）", "每名子女最高 RM 8,000", "学历、学习地点及教育机构须符合规定。"],
  ["disabledChild", "残障子女", "每名子女 RM 8,000", "符合条件的高等教育另有额外减免项目。"],
  ["disabledChildStudy", "残障子女高等教育额外减免", "每名子女额外 RM 8,000", "18 岁及以上、未婚，并就读符合规定的课程及机构。"],
  ["epf", "EPF／获批退休计划／法定强制或自愿供款", "此子项最高 RM 4,000；与下项合计最高 RM 7,000", "不包括私人退休计划（PRS）。"],
  ["lifeInsurance", "人寿保险／家庭 Takaful／额外自愿 EPF", "此子项最高 RM 3,000；与上项合计最高 RM 7,000", "按符合条件的实际保费或供款填写。"],
  ["prs", "私人退休计划（PRS）及递延年金", "最高 RM 3,000", "按符合条件的实际供款填写。"],
  ["educationInsurance", "教育及医疗保险保费", "最高 RM 4,000", "适用于本人、配偶或子女的合资格保单。"],
  ["socso", "SOCSO／PERKESO 及 EIS 供款", "最高 RM 350", "按年度实际供款填写。"],
  ["evCompost", "电动车充电设施、厨余堆肥／研磨机及家用 CCTV", "合计最高 RM 2,500", "YA 2026 纳入家用厨余研磨机及 CCTV；须为个人／家用且非商业用途，并留意设备的跨年度申报限制。"],
  ["domesticTourism", "本地旅游景点及文化艺术活动门票", "最高 RM 1,000", "限符合规定的本地旅游景点或文化艺术项目入场费。"],
  ["firstHome", "首次购屋贷款利息", "房价不超过 RM 500,000：最高 RM 7,000；RM 500,001–750,000：最高 RM 5,000", "买卖协议须于 2025–2027 年签署，并符合首次住宅等条件。"]
];
const YA_RULES = window.MYTAX_RULES;
const dashboard = document.querySelector("#dashboard-view");
const calculator = document.querySelector("#calculator-view");
const form = document.querySelector("#tax-form");
const resultsView = document.querySelector("#results-view");
const summary = document.querySelector("#saved-summary");
const toast = document.querySelector("#toast");
let toastTimer;

document.querySelector("#relief-fields").innerHTML = reliefItems.map(([key, label, cap, hint]) => `
  <div class="relief-field">
    <label class="field-label" for="relief-${key}">${label}</label>
    <div class="relief-cap">${cap}</div>
    ${key === "firstHome" ? `<label class="field-label" for="first-home-price-band">房屋购买价格范围</label><select id="first-home-price-band" name="firstHomePriceBand"><option value="">请选择</option><option value="7000">不超过 RM 500,000</option><option value="5000">RM 500,001 至 RM 750,000</option></select>` : ""}
    <div class="money-input"><span>RM</span><input id="relief-${key}" name="relief_${key}" type="number" min="0" step="0.01" inputmode="decimal" placeholder="没有的话可以放空"></div>
    <div class="field-hint">${hint}</div>
  </div>`).join("");
document.querySelector("#relief-personal").value = "9000";

const wizardPages = document.querySelector("#wizard-pages");
const sourceSections = [...document.querySelector("#form-sections-source").children];
const reliefSection = sourceSections.find((section) => section.classList.contains("relief-section"));
let wizardSteps = [];
for (const section of sourceSections) {
  if (section === reliefSection) {
    const fields = [...section.querySelector("#relief-fields").children];
    fields.forEach((field, index) => {
      const page = document.createElement("section");
      page.className = "form-section wizard-page";
      const heading = document.createElement("h2");
      heading.className = "wizard-relief-title";
      heading.textContent = `税务减免项目 ${index + 1} / ${fields.length}`;
      page.append(heading, field);
      wizardPages.append(page);
      wizardSteps.push({ page, title: field.querySelector("label").textContent });
    });
  } else {
    const page = document.createElement("section");
    page.className = "form-section wizard-page";
    while (section.firstChild) page.append(section.firstChild);
    wizardPages.append(page);
    wizardSteps.push({ page, title: page.querySelector("h2").textContent });
  }
}
document.querySelector("#form-sections-source").remove();
let currentStep = 0;
let hasSavedForecast = false;

function showWizardStep(index) {
  currentStep = Math.max(0, Math.min(index, wizardSteps.length - 1));
  wizardSteps.forEach(({ page }, i) => { page.hidden = i !== currentStep; });
  document.querySelector("#step-caption").textContent = wizardSteps[currentStep].title;
  document.querySelector("#step-count").textContent = `第 ${currentStep + 1} / ${wizardSteps.length} 步`;
  document.querySelector("#wizard-progress-fill").style.width = `${((currentStep + 1) / wizardSteps.length) * 100}%`;
  document.querySelector("#previous-button").disabled = currentStep === 0;
  document.querySelector("#next-button").hidden = currentStep === wizardSteps.length - 1;
  document.querySelector("#finish-button").hidden = currentStep !== wizardSteps.length - 1;
}

showWizardStep(0);

function showMessage(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function openCalculator() {
  dashboard.hidden = true;
  calculator.hidden = false;
  if (hasSavedForecast) showResults();
  else {
    form.hidden = false;
    resultsView.hidden = true;
    showWizardStep(0);
  }
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
  document.querySelector("#calculator-nav").classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openDashboard() {
  calculator.hidden = true;
  dashboard.hidden = false;
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
  document.querySelector("[data-home-link]").classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function readForm() {
  const data = Object.fromEntries(new FormData(form).entries());
  for (const key of ["monthlySalary", "annualBonus", "otherEmploymentIncome", "monthlyPcb", "zakatRebate", "firstHomePriceBand"]) {
    data[key] = Number(data[key] || 0);
  }
  data.spouseRebateEligible = form.elements.spouseRebateEligible.checked;
  data.reliefs = {};
  for (const [key, value] of Object.entries(data)) {
    if (key.startsWith("relief_")) data.reliefs[key] = Number(value || 0);
  }
  return data;
}

function money(value) {
  return new Intl.NumberFormat("zh-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

function calculateEligibleReliefs(data) {
  const rulesCaps = YA_RULES[data.assessmentYear].reliefCaps;
  const enteredValues = {};
  const values = {};
  for (const [key] of reliefItems) {
    const entered = Math.max(0, Number(data.reliefs?.[`relief_${key}`] || 0));
    enteredValues[key] = entered;
    const itemCap = key === "firstHome" ? (data.firstHomePriceBand || 0) : (rulesCaps[key] ?? Infinity);
    values[key] = Math.min(entered, itemCap);
  }
  const medicalTotal = Math.min((values.medicalTreatment || 0) + (values.medicalCheck || 0) + (values.childSpecialNeeds || 0), rulesCaps.medicalCombined ?? Infinity);
  const epfAndLife = Math.min((values.epf || 0) + (values.lifeInsurance || 0), rulesCaps.epfAndLifeCombined);
  const groupedKeys = new Set(["medicalTreatment", "medicalCheck", "childSpecialNeeds", "epf", "lifeInsurance"]);
  const rows = reliefItems.filter(([key]) => !groupedKeys.has(key) && enteredValues[key] > 0)
    .map(([key, label]) => ({ label, entered: enteredValues[key], allowed: values[key] }));
  const medicalEntered = enteredValues.medicalTreatment + enteredValues.medicalCheck + enteredValues.childSpecialNeeds;
  if (medicalEntered > 0) rows.push({ label: "医疗、检查及学习障碍子女相关减免合计", entered: medicalEntered, allowed: medicalTotal });
  const epfEntered = enteredValues.epf + enteredValues.lifeInsurance;
  if (epfEntered > 0) rows.push({ label: "EPF、寿险及 Takaful 供款合计", entered: epfEntered, allowed: epfAndLife });
  const total = rows.reduce((sum, row) => sum + row.allowed, 0);
  return { total, values, rows, enteredValues };
}

function getTaxBreakdown(chargeableIncome, rules) {
  let total = 0;
  let previousLimit = 0;
  const rows = [];
  for (const [limit, rate] of rules.brackets) {
    const taxableInBracket = Math.max(0, Math.min(chargeableIncome, limit) - previousLimit);
    const tax = taxableInBracket * rate;
    total += tax;
    if (taxableInBracket > 0) rows.push({ lower: previousLimit, upper: limit, amount: taxableInBracket, rate, tax });
    if (chargeableIncome <= limit) break;
    previousLimit = limit;
  }
  return { total, rows };
}

function calculateTax(chargeableIncome, rules) { return getTaxBreakdown(chargeableIncome, rules).total; }

function calculateForecast(data) {
  const rules = YA_RULES[data.assessmentYear];
  const annualIncome = data.monthlySalary * 12 + data.annualBonus + data.otherEmploymentIncome;
  const { total: reliefTotal, values: eligibleReliefs, rows: reliefRows } = calculateEligibleReliefs(data);
  const chargeableIncome = Math.max(0, annualIncome - reliefTotal);
  const taxDetails = getTaxBreakdown(chargeableIncome, rules);
  const taxCharged = taxDetails.total;
  const personalRebate = chargeableIncome <= rules.personalRebateThreshold && eligibleReliefs.personal > 0
    ? rules.personalRebate : 0;
  const spouseRebate = chargeableIncome <= rules.personalRebateThreshold && data.spouseRebateEligible
    ? rules.spouseRebate : 0;
  const potentialRebate = personalRebate + spouseRebate + data.zakatRebate;
  const totalRebate = Math.min(taxCharged, potentialRebate);
  const finalTax = Math.max(0, taxCharged - totalRebate);
  const annualPcb = data.monthlyPcb * 12;

  let targetRelief = 0;
  if (finalTax > 0) {
    let low = 0;
    let high = chargeableIncome;
    for (let i = 0; i < 50 && high - low > 0.005; i++) {
      const added = (low + high) / 2;
      const targetChargeable = Math.max(0, chargeableIncome - added);
      const targetTax = calculateTax(targetChargeable, rules);
      const targetPersonalRebate = targetChargeable <= rules.personalRebateThreshold && eligibleReliefs.personal > 0
        ? rules.personalRebate : 0;
      const targetSpouseRebate = targetChargeable <= rules.personalRebateThreshold && data.spouseRebateEligible
        ? rules.spouseRebate : 0;
      const targetRebate = Math.min(targetTax, targetPersonalRebate + targetSpouseRebate + data.zakatRebate);
      if (targetTax - targetRebate > 0.001) low = added;
      else high = added;
    }
    targetRelief = Math.ceil(high * 100) / 100;
  }
  return { annualIncome, reliefTotal, reliefRows, chargeableIncome, taxCharged, taxDetails,
    personalRebate, spouseRebate, zakatRebate: data.zakatRebate, potentialRebate, totalRebate,
    finalTax, annualPcb, balance: finalTax - annualPcb, targetRelief };
}

function renderSummary(data) {
  const result = calculateForecast(data);
  const balanceText = result.balance > 0.005
    ? `预计尚需缴纳 RM ${money(result.balance)}`
    : result.balance < -0.005 ? `PCB 超出税额 RM ${money(Math.abs(result.balance))}` : "预计无需补缴";
  const reliefRows = result.reliefRows.length
    ? result.reliefRows.map((row) => `<div class="calculation-row"><span>${row.label}<small>输入 RM ${money(row.entered)} → 计入 RM ${money(row.allowed)}</small></span><strong>RM ${money(row.allowed)}</strong></div>`).join("")
    : `<p class="empty-calculation">没有填写可计入的减免项目。</p>`;
  const taxRows = result.taxDetails.rows.length
    ? result.taxDetails.rows.map((row, index) => {
        const bracket = index === 0 ? `首 RM ${money(row.upper)}` : row.upper === Infinity ? `超过 RM ${money(row.lower)}` : `RM ${money(row.lower)} 以上至 RM ${money(row.upper)}`;
        return `<div class="calculation-row"><span>${bracket}（${row.rate * 100}%）<small>RM ${money(row.amount)} × ${row.rate * 100}% = RM ${money(row.tax)}</small></span><strong>RM ${money(row.tax)}</strong></div>`;
      }).join("")
    : `<p class="empty-calculation">应税收入为 RM 0.00，没有产生税额。</p>`;
  const rebateRows = [
    ["个人回扣", result.personalRebate],
    ["配偶回扣", result.spouseRebate],
    ["Zakat / Fitrah", result.zakatRebate]
  ].filter(([, amount]) => amount > 0).map(([label, amount]) => `<div class="calculation-row"><span>${label}<small>符合条件金额</small></span><strong>RM ${money(amount)}</strong></div>`).join("");
  summary.innerHTML = `
    <section class="result-hero"><span>预估最终税额</span><strong>RM ${money(result.finalTax)}</strong><small>YA ${data.assessmentYear} · 马来西亚税务居民受雇收入</small></section>
    <div class="summary-grid">
      <div class="summary-item"><span>预估年度收入</span><strong>RM ${money(result.annualIncome)}</strong></div>
      <div class="summary-item"><span>已应用主要上限的减免</span><strong>RM ${money(result.reliefTotal)}</strong></div>
      <div class="summary-item"><span>应税收入</span><strong>RM ${money(result.chargeableIncome)}</strong></div>
      <div class="summary-item"><span>税额（回扣前）</span><strong>RM ${money(result.taxCharged)}</strong></div>
      <div class="summary-item"><span>税务回扣</span><strong>RM ${money(result.totalRebate)}</strong></div>
      <div class="summary-item"><span>全年 PCB / MTD</span><strong>RM ${money(result.annualPcb)}</strong></div>
      <div class="summary-item"><span>扣除 PCB 后</span><strong>${balanceText}</strong></div>
      <div class="summary-item target-result"><span>达到 RM0 最终税额的理论额外减免</span><strong>RM ${money(result.targetRelief)}</strong></div>
    </div>
    <section class="algorithm-card"><h2>计算步骤</h2>
      <article class="algorithm-step"><h3>1. 计算年度受雇收入</h3><p>每月薪资 × 12 + 全年花红 + 其他受雇收入</p><div class="formula">RM ${money(data.monthlySalary)} × 12 + RM ${money(data.annualBonus)} + RM ${money(data.otherEmploymentIncome)} = <strong>RM ${money(result.annualIncome)}</strong></div></article>
      <article class="algorithm-step"><h3>2. 汇总可计入的税务减免</h3><p>逐项依限额计算；医疗相关项目及 EPF／寿险供款另受合并上限约束。</p>${reliefRows}<div class="formula">计入减免合计 = <strong>RM ${money(result.reliefTotal)}</strong></div></article>
      <article class="algorithm-step"><h3>3. 计算应税收入</h3><p>年度受雇收入 − 可计入的税务减免，最低按 RM 0 计算。</p><div class="formula">max（0，RM ${money(result.annualIncome)} − RM ${money(result.reliefTotal)}）= <strong>RM ${money(result.chargeableIncome)}</strong></div></article>
      <article class="algorithm-step"><h3>4. 按累进税阶计算税额</h3><p>每一段应税收入分别乘以该档税率，再将各档税额相加。</p>${taxRows}<div class="formula">回扣前税额 = <strong>RM ${money(result.taxCharged)}</strong></div></article>
      <article class="algorithm-step"><h3>5. 扣除适用回扣</h3><p>个人／配偶回扣和 Zakat 等合资格回扣总额，最多抵至回扣前税额。</p>${rebateRows || `<p class="empty-calculation">当前资料没有符合条件的税务回扣。</p>`}<div class="formula">min（回扣前税额 RM ${money(result.taxCharged)}，符合条件回扣 RM ${money(result.potentialRebate)}）= <strong>RM ${money(result.totalRebate)}</strong></div><div class="formula">最终税额 = max（0，RM ${money(result.taxCharged)} − RM ${money(result.totalRebate)}）= <strong>RM ${money(result.finalTax)}</strong></div></article>
      <article class="algorithm-step"><h3>6. 扣除 PCB / MTD</h3><p>每月 PCB × 12，再与最终税额比较。</p><div class="formula">RM ${money(data.monthlyPcb)} × 12 = RM ${money(result.annualPcb)}</div><div class="formula">最终税额 RM ${money(result.finalTax)} − 全年 PCB RM ${money(result.annualPcb)} = <strong>${balanceText}</strong></div></article>
      <article class="algorithm-step"><h3>7. 计算 RM0 税额目标</h3><p>逐步试算新增减免金额，找出可令“税额扣除适用回扣后等于 RM 0”的最低数值。</p><div class="formula">目标：税额（应税收入 RM ${money(result.chargeableIncome)} − 新增合资格减免）− 适用回扣 ≤ RM 0<br>理论额外减免目标 = <strong>RM ${money(result.targetRelief)}</strong></div></article>
    </section>
    <p class="summary-foot">已保存到此浏览器。只包含本工具支持的受雇收入及减免；额外减免目标是理论估算，未检查你是否有资格或尚余限额，复合项目的子限额仍需自行遵守。请在申报前核对 LHDN 规则及凭证。</p>`;
  hasSavedForecast = true;
}

function showResults() {
  form.hidden = true;
  resultsView.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showForecastForm() {
  resultsView.hidden = true;
  form.hidden = false;
  showWizardStep(0);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function loadSavedData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;
  try {
    const data = JSON.parse(saved);
    data.assessmentYear = "2026";
    if (!data.relief_personal) data.relief_personal = "9000";
    for (const [key, value] of Object.entries(data)) {
      if (key === "spouseRebateEligible") form.elements[key].checked = Boolean(value);
      else if (form.elements[key]) form.elements[key].value = value;
    }
    renderSummary(readForm());
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

document.querySelector("#start-button").addEventListener("click", openCalculator);
document.querySelector("#calculator-nav").addEventListener("click", openCalculator);
document.querySelector("#back-button").addEventListener("click", openDashboard);
document.querySelector("#edit-forecast-button").addEventListener("click", showForecastForm);
document.querySelector("#previous-button").addEventListener("click", () => showWizardStep(currentStep - 1));
document.querySelector("#next-button").addEventListener("click", () => {
  showWizardStep(currentStep + 1);
  window.scrollTo({ top: 0, behavior: "smooth" });
});
document.querySelector("[data-home-link]").addEventListener("click", (event) => {
  event.preventDefault();
  openDashboard();
});

document.querySelectorAll("[data-message]").forEach((button) => {
  button.addEventListener("click", () => showMessage(button.dataset.message));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = readForm();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  renderSummary(data);
  showResults();
  showMessage("已完成计算，资料保存在此浏览器。");
});

document.querySelector("#clear-button").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  form.reset();
  document.querySelector("#relief-personal").value = "9000";
  hasSavedForecast = false;
  resultsView.hidden = true;
  form.hidden = false;
  showWizardStep(0);
  showMessage("已清除本机保存的资料。");
});

loadSavedData();
