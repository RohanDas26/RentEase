/* =====================================================
   RentEase – Application Logic v3
   Premium dark glass + Rent Increase Tracker
   ===================================================== */
'use strict';

// ─── i18n Translations ────────────────────────────
const TRANSLATIONS = {
  en: {
    // Sidebar
    'nav.overview': 'Overview', 'nav.dashboard': 'Dashboard', 'nav.tenants': 'Tenants',
    'nav.transactions': 'Transactions', 'nav.payments': 'Record Payment', 'nav.history': 'Payment History',
    'nav.management': 'Management', 'nav.hike': 'Rent Increase', 'nav.reports': 'Reports',
    'nav.settings': 'Settings', 'sidebar.search': 'Search tenants…', 'sidebar.property': 'Property',
    'sidebar.floors': '2-Floor · 4 Rooms',
    // Pages
    'page.dashboard': 'Dashboard', 'page.tenants': 'Tenants', 'page.payments': 'Record Payment',
    'page.history': 'Payment History', 'page.hike': 'Rent Increase Tracker', 'page.reports': 'Reports',
    'page.settings': 'Settings',
    // Buttons
    'btn.addTenant': 'Add Tenant', 'btn.exportPdf': 'Export PDF', 'btn.saveSettings': 'Save Settings',
    'btn.save': 'Save', 'btn.clearData': 'Clear All Data', 'btn.recordPayment': 'Record Payment',
    'btn.clear': 'Clear', 'btn.saveTenant': 'Save Tenant', 'btn.cancel': 'Cancel',
    'btn.applyIncrease': 'Apply Increase', 'btn.confirm': 'Confirm',
    // Settings labels
    'settings.general': 'General', 'settings.rentDueDay': 'Rent Due Day of Month',
    'settings.rentDueDayHint': 'Payments recorded after this day are marked late',
    'settings.propertyName': 'Property Name', 'settings.hikeTitle': 'Rent Increase Settings',
    'settings.hikeMonths': 'Suggest Review After (Months)', 'settings.hikeMonthsHint': 'e.g. 12 = suggest increase every year',
    'settings.hikePct': 'Default Increase Percentage (%)', 'settings.hikePctHint': 'Pre-filled suggestion when raising rent',
    'settings.dataTitle': 'Data Management', 'settings.dataDesc': 'All data is stored locally in this browser. Clearing is permanent.',
    // Payment form
    'pay.details': 'Payment Details', 'pay.selectRoom': 'Select Room', 'pay.selectRoomOpt': '— Select Room —',
    'pay.amount': 'Amount Paid (Rs.)', 'pay.amountPlaceholder': 'Enter amount',
    'pay.date': 'Date of Payment', 'pay.month': 'Rent For Month', 'pay.monthOpt': '— Select Month —',
    'pay.notes': 'Notes (Optional)', 'pay.notesPlaceholder': 'Any remarks…',
    'pay.tenantInfo': 'Tenant Information', 'pay.liveCalc': 'Live Calculation Preview',
    // History filters
    'filter.room': 'Room', 'filter.allRooms': 'All Rooms', 'filter.year': 'Year',
    'filter.allYears': 'All Years', 'filter.month': 'Month', 'filter.allMonths': 'All Months',
    // Tenant modal
    'modal.addTenant': 'Add Tenant', 'modal.editTenant': 'Edit Tenant',
    'tenant.name': 'Full Name *', 'tenant.namePlaceholder': 'Tenant full name',
    'tenant.phone': 'Phone Number *', 'tenant.phonePlaceholder': 'Mobile number',
    'tenant.room': 'Room *', 'tenant.moveIn': 'Move-in Date *',
    'tenant.rent': 'Monthly Rent (Rs.) *', 'tenant.rentPlaceholder': 'e.g. 10000',
    'tenant.advance': 'Advance Paid (Rs.) *', 'tenant.advancePlaceholder': 'e.g. 20000',
    'tenant.notes': 'ID / Notes (Optional)', 'tenant.notesPlaceholder': 'Aadhaar no., any notes…',
    // Hike modal
    'hike.applyTitle': 'Apply Rent Increase', 'hike.tenant': 'Tenant',
    'hike.currentRent': 'Current Rent (Rs.)', 'hike.newRent': 'New Monthly Rent (Rs.) *',
    'hike.newRentPlaceholder': 'Enter new amount', 'hike.effectiveFrom': 'Effective From *',
    'hike.reason': 'Reason / Note', 'hike.reasonPlaceholder': 'e.g. Annual revision',
    // Confirm modal
    'confirm.title': 'Confirm Action', 'confirm.default': 'Are you sure?',
    // Dashboard stat cards
    'stat.totalRooms': 'Total Rooms', 'stat.overdueRent': 'Overdue Rent',
    'stat.lowAdvance': 'Low Advance', 'stat.monthCollected': 'This Month Collected',
    'stat.occupied': 'occupied', 'stat.vacant': 'vacant',
    'stat.tenantsPastDue': 'tenants past due', 'stat.below05': 'below 0.5 months', 'stat.expected': 'expected',
    // Room card
    'room.currentlyVacant': 'Currently Vacant', 'room.advRemaining': 'Advance Remaining',
    'room.last': 'Last:', 'room.pay': 'Pay', 'room.view': 'View', 'room.vacant': 'Vacant',
    // Tenant table headers
    'th.tenantName': 'Tenant Name', 'th.room': 'Room', 'th.type': 'Type',
    'th.monthlyRent': 'Monthly Rent', 'th.advRemaining': 'Advance Remaining',
    'th.moveIn': 'Move-in', 'th.tenure': 'Tenure', 'th.status': 'Status', 'th.actions': 'Actions',
    // History table headers
    'th.datePaid': 'Date Paid', 'th.tenant': 'Tenant', 'th.forMonth': 'For Month',
    'th.amount': 'Amount', 'th.daysLate': 'Days Late', 'th.advUsed': 'Advance Used',
    'th.advRemaining2': 'Advance Remaining', 'th.notes': 'Notes',
    // Info panel labels
    'ir.tenant': 'Tenant', 'ir.room': 'Room', 'ir.monthlyRent': 'Monthly Rent',
    'ir.advRemaining': 'Advance Remaining', 'ir.lastPayment': 'Last Payment',
    'ir.paymentDue': 'Payment Due Date', 'ir.datePaid': 'Date Paid',
    'ir.daysLate': 'Days Late', 'ir.advDeduction': 'Advance Deduction',
    'ir.advAfter': 'Advance After', 'ir.newStatus': 'New Status',
    // Misc
    'misc.propertyOverview': 'Property Overview', 'misc.alerts': 'Alerts',
    'misc.quickAdd': 'Quick Add Vacant Rooms', 'misc.noTenants': 'No tenants added yet. Click "Add Tenant" to get started.',
    'misc.noRecords': 'No records match the selected filters.',
    'misc.onTime': 'On Time', 'misc.never': 'Never', 'misc.allTime': 'All Time',
    'misc.edit': 'Edit', 'misc.remove': 'Remove', 'misc.applyIncrease': 'Apply Increase',
    'misc.reviewDue': 'Review due now!', 'misc.nextReview': 'Next review in',
    'misc.months': 'months', 'misc.increases': 'increase', 'misc.increasesPlural': 'increases',
    'misc.noRentIncreases': 'No rent increases recorded yet.',
    'misc.recentPayments': 'Payment History (Recent 15)',
    'misc.hikeDue': 'HIKE DUE',
    // Section overview
    'section.overview': 'Property Overview',
  },
  bn: {
    // Sidebar
    'nav.overview': 'সংক্ষিপ্ত', 'nav.dashboard': 'ড্যাশবোর্ড', 'nav.tenants': 'ভাড়াটে',
    'nav.transactions': 'লেনদেন', 'nav.payments': 'পেমেন্ট রেকর্ড', 'nav.history': 'পেমেন্ট ইতিহাস',
    'nav.management': 'ব্যবস্থাপনা', 'nav.hike': 'ভাড়া বৃদ্ধি', 'nav.reports': 'রিপোর্ট',
    'nav.settings': 'সেটিংস', 'sidebar.search': 'ভাড়াটে খুঁজুন…', 'sidebar.property': 'সম্পত্তি',
    'sidebar.floors': '২-তলা · ৪ কক্ষ',
    // Pages
    'page.dashboard': 'ড্যাশবোর্ড', 'page.tenants': 'ভাড়াটে', 'page.payments': 'পেমেন্ট রেকর্ড',
    'page.history': 'পেমেন্ট ইতিহাস', 'page.hike': 'ভাড়া বৃদ্ধি ট্র্যাকার', 'page.reports': 'রিপোর্ট',
    'page.settings': 'সেটিংস',
    // Buttons
    'btn.addTenant': 'ভাড়াটে যোগ করুন', 'btn.exportPdf': 'PDF রপ্তানি', 'btn.saveSettings': 'সেটিংস সংরক্ষণ',
    'btn.save': 'সংরক্ষণ', 'btn.clearData': 'সব ডেটা মুছুন', 'btn.recordPayment': 'পেমেন্ট রেকর্ড করুন',
    'btn.clear': 'পরিষ্কার', 'btn.saveTenant': 'ভাড়াটে সংরক্ষণ', 'btn.cancel': 'বাতিল',
    'btn.applyIncrease': 'বৃদ্ধি প্রয়োগ', 'btn.confirm': 'নিশ্চিত করুন',
    // Settings labels
    'settings.general': 'সাধারণ', 'settings.rentDueDay': 'ভাড়া পরিশোধের দিন',
    'settings.rentDueDayHint': 'এই দিনের পরে রেকর্ড করা পেমেন্ট দেরি হিসেবে চিহ্নিত হবে',
    'settings.propertyName': 'সম্পত্তির নাম', 'settings.hikeTitle': 'ভাড়া বৃদ্ধির সেটিংস',
    'settings.hikeMonths': 'পর্যালোচনার পরামর্শ (মাসে)', 'settings.hikeMonthsHint': 'যেমন ১২ = প্রতি বছর বৃদ্ধির পরামর্শ',
    'settings.hikePct': 'ডিফল্ট বৃদ্ধির শতাংশ (%)', 'settings.hikePctHint': 'ভাড়া বৃদ্ধিতে পূর্বনির্ধারিত পরামর্শ',
    'settings.dataTitle': 'ডেটা ব্যবস্থাপনা', 'settings.dataDesc': 'সমস্ত ডেটা এই ব্রাউজারে স্থানীয়ভাবে সংরক্ষিত। মুছে ফেলা স্থায়ী।',
    // Payment form
    'pay.details': 'পেমেন্টের বিবরণ', 'pay.selectRoom': 'কক্ষ নির্বাচন করুন', 'pay.selectRoomOpt': '— কক্ষ নির্বাচন করুন —',
    'pay.amount': 'প্রদত্ত পরিমাণ (টাকা)', 'pay.amountPlaceholder': 'পরিমাণ লিখুন',
    'pay.date': 'পেমেন্টের তারিখ', 'pay.month': 'যে মাসের ভাড়া', 'pay.monthOpt': '— মাস নির্বাচন করুন —',
    'pay.notes': 'মন্তব্য (ঐচ্ছিক)', 'pay.notesPlaceholder': 'যেকোনো মন্তব্য…',
    'pay.tenantInfo': 'ভাড়াটের তথ্য', 'pay.liveCalc': 'লাইভ হিসাব পূর্বরূপ',
    // History filters
    'filter.room': 'কক্ষ', 'filter.allRooms': 'সব কক্ষ', 'filter.year': 'বছর',
    'filter.allYears': 'সব বছর', 'filter.month': 'মাস', 'filter.allMonths': 'সব মাস',
    // Tenant modal
    'modal.addTenant': 'ভাড়াটে যোগ করুন', 'modal.editTenant': 'ভাড়াটে সম্পাদনা',
    'tenant.name': 'পুরো নাম *', 'tenant.namePlaceholder': 'ভাড়াটের পুরো নাম',
    'tenant.phone': 'ফোন নম্বর *', 'tenant.phonePlaceholder': 'মোবাইল নম্বর',
    'tenant.room': 'কক্ষ *', 'tenant.moveIn': 'প্রবেশের তারিখ *',
    'tenant.rent': 'মাসিক ভাড়া (টাকা) *', 'tenant.rentPlaceholder': 'যেমন ১০০০০',
    'tenant.advance': 'অগ্রিম প্রদত্ত (টাকা) *', 'tenant.advancePlaceholder': 'যেমন ২০০০০',
    'tenant.notes': 'পরিচয়পত্র / মন্তব্য (ঐচ্ছিক)', 'tenant.notesPlaceholder': 'আধার নম্বর, যেকোনো নোট…',
    // Hike modal
    'hike.applyTitle': 'ভাড়া বৃদ্ধি প্রয়োগ', 'hike.tenant': 'ভাড়াটে',
    'hike.currentRent': 'বর্তমান ভাড়া (টাকা)', 'hike.newRent': 'নতুন মাসিক ভাড়া (টাকা) *',
    'hike.newRentPlaceholder': 'নতুন পরিমাণ লিখুন', 'hike.effectiveFrom': 'কার্যকর তারিখ *',
    'hike.reason': 'কারণ / নোট', 'hike.reasonPlaceholder': 'যেমন বার্ষিক পর্যালোচনা',
    // Confirm modal
    'confirm.title': 'নিশ্চিত করুন', 'confirm.default': 'আপনি কি নিশ্চিত?',
    // Dashboard stat cards
    'stat.totalRooms': 'মোট কক্ষ', 'stat.overdueRent': 'বকেয়া ভাড়া',
    'stat.lowAdvance': 'কম অগ্রিম', 'stat.monthCollected': 'এই মাসে সংগ্রহ',
    'stat.occupied': 'দখলকৃত', 'stat.vacant': 'খালি',
    'stat.tenantsPastDue': 'ভাড়াটে বকেয়া আছেন', 'stat.below05': '০.৫ মাসের নিচে', 'stat.expected': 'প্রত্যাশিত',
    // Room card
    'room.currentlyVacant': 'বর্তমানে খালি', 'room.advRemaining': 'অগ্রিম অবশিষ্ট',
    'room.last': 'শেষ:', 'room.pay': 'পেমেন্ট', 'room.view': 'দেখুন', 'room.vacant': 'খালি',
    // Tenant table headers
    'th.tenantName': 'ভাড়াটের নাম', 'th.room': 'কক্ষ', 'th.type': 'ধরন',
    'th.monthlyRent': 'মাসিক ভাড়া', 'th.advRemaining': 'অগ্রিম অবশিষ্ট',
    'th.moveIn': 'প্রবেশের তারিখ', 'th.tenure': 'মেয়াদ', 'th.status': 'অবস্থা', 'th.actions': 'কার্যক্রম',
    // History table headers
    'th.datePaid': 'পেমেন্টের তারিখ', 'th.tenant': 'ভাড়াটে', 'th.forMonth': 'যে মাসের জন্য',
    'th.amount': 'পরিমাণ', 'th.daysLate': 'দেরির দিন', 'th.advUsed': 'অগ্রিম ব্যবহৃত',
    'th.advRemaining2': 'অগ্রিম অবশিষ্ট', 'th.notes': 'মন্তব্য',
    // Info panel labels
    'ir.tenant': 'ভাড়াটে', 'ir.room': 'কক্ষ', 'ir.monthlyRent': 'মাসিক ভাড়া',
    'ir.advRemaining': 'অগ্রিম অবশিষ্ট', 'ir.lastPayment': 'শেষ পেমেন্ট',
    'ir.paymentDue': 'পেমেন্টের নির্ধারিত তারিখ', 'ir.datePaid': 'পেমেন্টের তারিখ',
    'ir.daysLate': 'দেরির দিন', 'ir.advDeduction': 'অগ্রিম কর্তন',
    'ir.advAfter': 'পরবর্তী অগ্রিম', 'ir.newStatus': 'নতুন অবস্থা',
    // Misc
    'misc.propertyOverview': 'সম্পত্তির সংক্ষিপ্ত বিবরণ', 'misc.alerts': 'সতর্কতা',
    'misc.quickAdd': 'খালি কক্ষে দ্রুত যোগ করুন', 'misc.noTenants': 'কোনো ভাড়াটে যোগ করা হয়নি। "ভাড়াটে যোগ করুন" ক্লিক করুন।',
    'misc.noRecords': 'নির্বাচিত ফিল্টারের সাথে কোনো রেকর্ড মেলে না।',
    'misc.onTime': 'সময়মতো', 'misc.never': 'কখনো না', 'misc.allTime': 'সর্বকালীন',
    'misc.edit': 'সম্পাদনা', 'misc.remove': 'সরান', 'misc.applyIncrease': 'বৃদ্ধি প্রয়োগ',
    'misc.reviewDue': 'পর্যালোচনা এখনই দরকার!', 'misc.nextReview': 'পরবর্তী পর্যালোচনা',
    'misc.months': 'মাসে', 'misc.increases': 'বৃদ্ধি', 'misc.increasesPlural': 'বৃদ্ধি',
    'misc.noRentIncreases': 'এখনো কোনো ভাড়া বৃদ্ধি রেকর্ড নেই।',
    'misc.recentPayments': 'পেমেন্ট ইতিহাস (সাম্প্রতিক ১৫)',
    'misc.hikeDue': 'বৃদ্ধি বাকি',
    // Section overview
    'section.overview': 'সম্পত্তির সংক্ষিপ্ত বিবরণ',
  }
};

let currentLang = localStorage.getItem('rentease_lang') || 'en';

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS['en'][key] || key;
}

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'bn' : 'en';
  localStorage.setItem('rentease_lang', currentLang);
  applyTranslations();
  renderPage(document.querySelector('.nav-item.active')?.dataset.page || 'dashboard');
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const attr = el.getAttribute('data-i18n-attr');
    if (attr) { el.setAttribute(attr, t(key)); }
    else { el.textContent = t(key); }
  });
  // Sidebar footer sub
  const sbiSub = document.querySelector('.sbi-sub');
  if (sbiSub) sbiSub.textContent = t('sidebar.floors');
  // Lang indicator badge
  const ind = document.getElementById('langIndicator');
  if (ind) ind.textContent = currentLang === 'en' ? 'EN' : 'বাং';
}


// ─── Room Config (CORRECTED) ──────────────────────
const ROOM_CONFIG = [
  { id: '101', label: 'Room 101', floor: 'Ground Floor', type: 'Single Bedroom' },
  { id: '102', label: 'Room 102', floor: 'Ground Floor', type: 'Single Bedroom'  },
  { id: '201', label: 'Room 201', floor: 'First Floor',  type: 'Double Bedroom' },
  { id: '202', label: 'Room 202', floor: 'First Floor',  type: 'Single Bedroom'  },
];

const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

// ─── State ────────────────────────────────────────
let state = {
  tenants:  [],
  payments: [],
  rentHikes: [],   // { tenantId, from, to, effectiveDate, reason }
  settings: {
    rentDueDay:   1,
    propertyName: 'My Property',
    hikeMonths:   12,   // review after X months tenure
    hikePct:      10,   // default % suggestion
  }
};

// ─── Storage ──────────────────────────────────────
function saveState() { localStorage.setItem('rentease_v3', JSON.stringify(state)); }
function loadState() {
  const raw = localStorage.getItem('rentease_v3');
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      // Merge defaults for new keys
      state.tenants   = parsed.tenants   || [];
      state.payments  = parsed.payments  || [];
      state.rentHikes = parsed.rentHikes || [];
      state.settings  = Object.assign({
        rentDueDay: 1, propertyName: 'My Property',
        hikeMonths: 12, hikePct: 10
      }, parsed.settings || {});
    } catch(e) {}
  }
}

// ─── Utils ────────────────────────────────────────
function uid()    { return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }
function fmtRs(n) { return 'Rs.\u00a0' + Number(n).toLocaleString('en-IN'); }
function fmtDate(s) {
  if (!s) return '—';
  const d = new Date(s);
  return d.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
}
function getRoomConfig(id)      { return ROOM_CONFIG.find(r => r.id === id); }
function getTenantByRoom(roomId){ return state.tenants.find(t => t.room === roomId) || null; }

function getTenure(moveIn) {
  if (!moveIn) return '—';
  const d = new Date(moveIn), now = new Date();
  let months = (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
  const y = Math.floor(months / 12); months %= 12;
  return y > 0 ? `${y}y ${months}m` : `${months}m`;
}

function getTenureMonths(moveIn) {
  if (!moveIn) return 0;
  const d = new Date(moveIn), now = new Date();
  return (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
}

function calcDaysLate(paymentDate, forMonth, forYear) {
  const dueDay = state.settings.rentDueDay || 1;
  const due  = new Date(forYear, forMonth - 1, dueDay);
  const paid = new Date(paymentDate);
  return Math.max(0, Math.floor((paid - due) / 86400000));
}

function calcAdvConsumed(daysLate, monthlyRent) {
  return daysLate <= 0 ? 0 : Math.round((daysLate / 30) * monthlyRent);
}

function getAdvStatus(tenant) {
  const mo = tenant.advance / tenant.rent;
  if (mo > 1)   return 'safe';
  if (mo > 0.5) return 'warning';
  return 'critical';
}

function getPayStatus(tenant) {
  const pays = state.payments
    .filter(p => p.tenantId === tenant.id)
    .sort((a,b) => new Date(b.date) - new Date(a.date));
  const today = new Date();
  const dueDay = state.settings.rentDueDay || 1;
  const thisMonthDue = new Date(today.getFullYear(), today.getMonth(), dueDay);
  const daysPast = Math.floor((today - thisMonthDue) / 86400000);
  if (!pays.length) return daysPast > 0 ? 'overdue' : 'paid';
  const last = pays[0];
  const isPaidThisMonth = last.forMonth === (today.getMonth()+1) && last.forYear === today.getFullYear();
  if (isPaidThisMonth) return 'paid';
  if (daysPast > 0 && daysPast <= 20) return 'late';
  if (daysPast > 20) return 'overdue';
  return 'paid';
}

function getTenantPayments(tenantId) {
  return state.payments
    .filter(p => p.tenantId === tenantId)
    .sort((a,b) => new Date(b.date) - new Date(a.date));
}

function recalcAdvance(tenant) {
  let rem = tenant.advancePaid;
  state.payments
    .filter(p => p.tenantId === tenant.id)
    .sort((a,b) => new Date(a.date) - new Date(b.date))
    .forEach(p => { rem -= p.advanceUsed; p.advanceAfter = Math.max(0, rem); });
  tenant.advance = Math.max(0, rem);
}

// Rent hike logic ─────────────────────────────────
function getHikeStatus(tenant) {
  const tenureMonths = getTenureMonths(tenant.moveIn);
  const reviewEvery  = state.settings.hikeMonths || 12;
  const hikePct      = state.settings.hikePct || 10;
  const allHikes     = state.rentHikes.filter(h => h.tenantId === tenant.id)
    .sort((a,b) => new Date(b.effectiveDate) - new Date(a.effectiveDate));
  const lastHikeDate = allHikes.length ? new Date(allHikes[0].effectiveDate) : new Date(tenant.moveIn);
  const monthsSinceLastHike = Math.floor((new Date() - lastHikeDate) / (30.44 * 86400000));
  const isDue    = monthsSinceLastHike >= reviewEvery;
  const isSoon   = !isDue && monthsSinceLastHike >= (reviewEvery - 2);
  const suggested = Math.round(tenant.rent * (1 + hikePct / 100));
  const increase  = suggested - tenant.rent;
  return {
    isDue, isSoon, tenureMonths,
    monthsSinceLastHike,
    dueIn: Math.max(0, reviewEvery - monthsSinceLastHike),
    reviewEvery,
    suggested, increase, hikePct,
    hikeCount: allHikes.length,
    lastHikeDate
  };
}

// ─── Toast ────────────────────────────────────────
function updateSidebarMeta() {
  const el = document.getElementById('sidebarPropName');
  if (el) el.textContent = state.settings.propertyName || 'My Property';
  // Hike badge
  const dueCnt = state.tenants.filter(t => getHikeStatus(t).isDue).length;
  const badge  = document.getElementById('hikeBadge');
  if (badge) { badge.textContent = dueCnt; badge.style.display = dueCnt > 0 ? 'inline-flex' : 'none'; }
}

function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type} show`;
  setTimeout(() => { t.className = 'toast'; }, 3600);
}

// ─── Modals ───────────────────────────────────────
function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// ─── Navigation ───────────────────────────────────
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const pg  = document.getElementById(`page-${page}`);
  const nav = document.getElementById(`nav-${page}`);
  if (pg)  pg.classList.add('active');
  if (nav) nav.classList.add('active');
  document.getElementById('sidebar').classList.remove('open');
  const overlay = document.getElementById('sidebarOverlay');
  if (overlay) overlay.classList.remove('open');
  renderPage(page);
  window.scrollTo(0,0);
}

function renderPage(page) {
  switch(page) {
    case 'dashboard': renderDashboard(); break;
    case 'tenants':   renderTenants();   break;
    case 'payments':  renderPaymentForm(); break;
    case 'history':   renderHistory();   break;
    case 'hike':      renderHikePage();  break;
    case 'reports':   renderReports();   break;
    case 'settings':  renderSettings();  break;
  }
}

// ════════════════════════════════════════════════════
// DASHBOARD
// ════════════════════════════════════════════════════
function renderDashboard() {
  const today    = new Date();
  const dateStr  = today.toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
  document.getElementById('dashHeaderDate').textContent = dateStr;

  const occupied  = state.tenants.length;
  const overdueN  = state.tenants.filter(t => getPayStatus(t) === 'overdue').length;
  const lowAdv    = state.tenants.filter(t => (t.advance / t.rent) < 0.5).length;
  const thisMonth = today.getMonth() + 1;
  const thisYear  = today.getFullYear();
  const collected = state.payments
    .filter(p => p.forMonth === thisMonth && p.forYear === thisYear)
    .reduce((s,p) => s + p.amount, 0);
  const totalExp  = state.tenants.reduce((s,t) => s + t.rent, 0);

  // Pending rent hikes
  const hikeDue = state.tenants.filter(t => getHikeStatus(t).isDue).length;

  document.getElementById('summaryStrip').innerHTML = `
    <div class="stat-card">
      <div class="stat-card-top">
        <div class="stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></div>
      </div>
      <div class="stat-label">${t('stat.totalRooms')}</div>
      <div class="stat-num">4</div>
      <div class="stat-sub">${occupied} ${t('stat.occupied')} &bull; ${4 - occupied} ${t('stat.vacant')}</div>
    </div>
    <div class="stat-card ${overdueN > 0 ? 'c-red' : ''}">
      <div class="stat-card-top">
        <div class="stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div>
      </div>
      <div class="stat-label">${t('stat.overdueRent')}</div>
      <div class="stat-num">${overdueN}</div>
      <div class="stat-sub">${t('stat.tenantsPastDue')}</div>
    </div>
    <div class="stat-card ${lowAdv > 0 ? 'c-amber' : ''}">
      <div class="stat-card-top">
        <div class="stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
      </div>
      <div class="stat-label">${t('stat.lowAdvance')}</div>
      <div class="stat-num">${lowAdv}</div>
      <div class="stat-sub">${t('stat.below05')}</div>
    </div>
    <div class="stat-card c-green">
      <div class="stat-card-top">
        <div class="stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div>
      </div>
      <div class="stat-label">${t('stat.monthCollected')}</div>
      <div class="stat-num" style="font-size:1.55rem">${fmtRs(collected)}</div>
      <div class="stat-sub">${t('stat.expected')}: ${fmtRs(totalExp)}</div>
    </div>`;

  // Room cards
  document.getElementById('roomsGrid').innerHTML = ROOM_CONFIG.map(room => {
    const tenant = getTenantByRoom(room.id);
    if (!tenant) {
      return `<div class="room-card">
        <div class="room-strip vacant"></div>
        <div class="room-body">
          <div class="room-header">
            <div><div class="room-id">${room.label}</div><div class="room-floor">${room.floor}</div></div>
            <span class="type-pill">${room.type}</span>
          </div>
          <div class="room-vacant">${t('room.currentlyVacant')}</div>
          <div class="room-footer" style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border);">
            <span class="badge vacant"><span class="dot"></span>${t('room.vacant')}</span>
            <button class="link-btn" onclick="openAddTenantForRoom('${room.id}')">${t('btn.addTenant')}</button>
          </div>
        </div>
      </div>`;
    }
    const status   = getPayStatus(tenant);
    const advMo    = (tenant.advance / tenant.rent).toFixed(2);
    const advPct   = Math.min(100, tenant.advancePaid > 0 ? (tenant.advance / tenant.advancePaid) * 100 : 0).toFixed(0);
    const advSt    = getAdvStatus(tenant);
    const barCls   = advSt === 'safe' ? 'ok' : advSt === 'warning' ? 'warn' : 'low';
    const lastPay  = getTenantPayments(tenant.id)[0];
    const hikeInfo = getHikeStatus(tenant);

    return `<div class="room-card">
      <div class="room-strip ${status}"></div>
      <div class="room-body">
        <div class="room-header">
          <div><div class="room-id">${room.label}</div><div class="room-floor">${room.floor}</div></div>
          <span class="type-pill">${room.type}</span>
        </div>
        <div class="room-tenant">${tenant.name}</div>
        <div class="room-meta">${fmtRs(tenant.rent)} / month &bull; Since ${fmtDate(tenant.moveIn)} &bull; ${getTenure(tenant.moveIn)}</div>
        <div class="room-sep"></div>
        <div class="adv-header">
          <span class="adv-label">${t('room.advRemaining')}</span>
          <span class="adv-value">${fmtRs(tenant.advance)} &bull; ${advMo} mo.</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${barCls}" style="width:${advPct}%"></div>
        </div>
        ${hikeInfo.isDue ? `<div class="hike-note">Rent review due &mdash; ${hikeInfo.monthsSinceLastHike} months since last review</div>` : ''}
        <div class="room-footer">
          <span class="badge ${status}"><span class="dot"></span>${status.charAt(0).toUpperCase()+status.slice(1)}</span>
          <div class="room-actions">
            <span class="pay-note">Last: ${lastPay ? fmtDate(lastPay.date) : 'Never'}</span>
            <button class="link-btn" onclick="navigate('payments');setPayRoom('${room.id}')">Pay</button>
            <button class="link-btn" onclick="openProfile('${tenant.id}')">View</button>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');

  // Alerts + Hike alerts
  const alerts = [];
  state.tenants.forEach(tenant => {
    const advMo  = tenant.advance / tenant.rent;
    const status = getPayStatus(tenant);
    if (tenant.advance <= 0)
      alerts.push({ type:'crit', msg:`<strong>${tenant.name} (Room ${tenant.room})</strong> — Advance fully exhausted. Collect new advance immediately.` });
    else if (advMo < 0.5)
      alerts.push({ type:'crit', msg:`<strong>${tenant.name} (Room ${tenant.room})</strong> — Advance critically low: ${fmtRs(tenant.advance)} (${advMo.toFixed(2)} months).` });
    else if (advMo < 1)
      alerts.push({ type:'warn', msg:`<strong>${tenant.name} (Room ${tenant.room})</strong> — Advance below 1 month: ${fmtRs(tenant.advance)}.` });
    if (status === 'overdue')
      alerts.push({ type:'crit', msg:`<strong>${tenant.name} (Room ${tenant.room})</strong> — Rent is overdue for this month.` });
    else if (status === 'late')
      alerts.push({ type:'warn', msg:`<strong>${tenant.name} (Room ${tenant.room})</strong> — Rent not yet received for this month.` });
    const hikeInfo = getHikeStatus(tenant);
    if (hikeInfo.isDue)
      alerts.push({ type:'hike', msg:`<strong>${tenant.name} (Room ${tenant.room})</strong> — Rent increase review is due. Suggested: ${fmtRs(hikeInfo.suggested)} (+${hikeInfo.hikePct}%).`, tenantId: tenant.id });
  });

  const alertsArea = document.getElementById('alertsArea');
  alertsArea.innerHTML = alerts.length ? `
    <div class="section-label">${t('misc.alerts')}</div>
    ${alerts.map(a => {
      if (a.type === 'hike') {
        return `<div class="hike-alert">${a.msg}<span class="ha-btn"><button class="link-btn" onclick="openHikeModal('${a.tenantId}')">${t('misc.applyIncrease')}</button></span></div>`;
      }
      return `<div class="alert ${a.type}">${a.msg}</div>`;
    }).join('')}` : '';
}

// ════════════════════════════════════════════════════
// TENANTS
// ════════════════════════════════════════════════════
function renderTenants() {
  const tbody = document.getElementById('tenantsBody');
  if (state.tenants.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="9">${t('misc.noTenants')}</td></tr>`;
    document.getElementById('vacantNotice').style.display = 'none';
    return;
  }

  tbody.innerHTML = state.tenants.map(tenant => {
    const rc     = getRoomConfig(tenant.room);
    const status = getPayStatus(tenant);
    const advMo  = (tenant.advance / tenant.rent).toFixed(2);
    const advPct = Math.min(100, tenant.advancePaid > 0 ? (tenant.advance / tenant.advancePaid)*100 : 0).toFixed(0);
    const advSt  = getAdvStatus(tenant);
    const tenure = getTenure(tenant.moveIn);
    const hikeInfo = getHikeStatus(tenant);

    return `<tr>
      <td class="pc">${tenant.name}</td>
      <td>${rc ? rc.label + ' – ' + rc.floor : 'Room ' + tenant.room}</td>
      <td>${rc ? rc.type : '—'}</td>
      <td style="font-weight:600">${fmtRs(tenant.rent)}</td>
      <td>
        ${fmtRs(tenant.advance)} (${advMo} mo.)
        <div class="mini-bar-track"><div class="mini-bar-fill ${advSt}" style="width:${advPct}%"></div></div>
      </td>
      <td>${fmtDate(tenant.moveIn)}</td>
      <td>${tenure}</td>
      <td>
        <div style="display:flex; flex-direction:column; gap:6px; align-items:flex-start;">
          <span class="badge ${status}"><span class="dot"></span>${status.charAt(0).toUpperCase()+status.slice(1)}</span>
          ${hikeInfo.isDue ? `<span class="badge" style="background:#EEF2FF; color:var(--primary);"><span class="dot"></span>${t('misc.hikeDue')}</span>` : ''}
        </div>
      </td>
      <td>
        <div class="actions-cell">
          <button class="btn btn-secondary btn-sm" style="padding:6px 10px; font-size:0.75rem;" onclick="openProfile('${tenant.id}')">${t('room.view')}</button>
          <button class="btn btn-secondary btn-sm" style="padding:6px 10px; font-size:0.75rem;" onclick="editTenant('${tenant.id}')">${t('misc.edit')}</button>
          <button class="btn btn-danger btn-sm" style="padding:6px 10px; font-size:0.75rem;" onclick="confirmRemoveTenant('${tenant.id}')">${t('misc.remove')}</button>
        </div>
      </td>
    </tr>`;
  }).join('');

  const vacantRooms = ROOM_CONFIG.filter(r => !getTenantByRoom(r.id));
  const vn = document.getElementById('vacantNotice');
  if (vacantRooms.length > 0) {
    vn.style.display = 'flex';
    vn.className = 'vacant-bar';
    vn.innerHTML = `<span style="font-weight:600;color:var(--text);font-size:0.9rem;">${t('misc.quickAdd')}</span>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">${vacantRooms.map(r => `<button class="btn btn-primary btn-sm" onclick="openAddTenantForRoom('${r.id}')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> ${r.label} (${r.type})</button>`).join('')}</div>`;
  } else {
    vn.style.display = 'none';
  }
}

// ════════════════════════════════════════════════════
// TENANT MODAL
// ════════════════════════════════════════════════════
function openAddTenantForRoom(roomId) { openTenantModal(null, roomId); }
function editTenant(id)               { openTenantModal(id); }

function openTenantModal(tenantId = null, presetRoom = null) {
  const form = document.getElementById('tenantForm');
  form.reset();
  document.getElementById('tenantId').value = '';
  if (tenantId) {
    const t = state.tenants.find(x => x.id === tenantId);
    if (!t) return;
    document.getElementById('tenantModalTitle').textContent = t('modal.editTenant');
    document.getElementById('tenantId').value   = t.id;
    document.getElementById('tName').value      = t.name;
    document.getElementById('tPhone').value     = t.phone;
    document.getElementById('tRoom').value      = t.room;
    document.getElementById('tMoveIn').value    = t.moveIn;
    document.getElementById('tRent').value      = t.rent;
    document.getElementById('tAdvance').value   = t.advancePaid;
    document.getElementById('tNotes').value     = t.notes || '';
  } else {
    document.getElementById('tenantModalTitle').textContent = t('modal.addTenant');
    if (presetRoom) document.getElementById('tRoom').value = presetRoom;
  }
  openModal('tenantModal');
}

function saveTenant(e) {
  e.preventDefault();
  const id     = document.getElementById('tenantId').value;
  const name   = document.getElementById('tName').value.trim();
  const phone  = document.getElementById('tPhone').value.trim();
  const room   = document.getElementById('tRoom').value;
  const moveIn = document.getElementById('tMoveIn').value;
  const rent   = parseFloat(document.getElementById('tRent').value);
  const advP   = parseFloat(document.getElementById('tAdvance').value);
  const notes  = document.getElementById('tNotes').value.trim();

  const conflict = state.tenants.find(t => t.room === room && t.id !== id);
  if (conflict) { showToast(`Room ${room} is already occupied by ${conflict.name}`, 'error'); return; }

  if (id) {
    const t = state.tenants.find(x => x.id === id);
    if (t) { Object.assign(t, { name, phone, room, moveIn, rent, advancePaid: advP, notes }); recalcAdvance(t); }
  } else {
    state.tenants.push({ id: uid(), name, phone, room, moveIn, rent, advancePaid: advP, advance: advP, notes });
  }

  saveState();
  closeModal('tenantModal');
  showToast(id ? 'Tenant updated.' : `${name} added to Room ${room}.`, 'success');
  renderTenants();
}

function confirmRemoveTenant(id) {
  const t = state.tenants.find(x => x.id === id);
  if (!t) return;
  document.getElementById('confirmMessage').textContent =
    `Remove ${t.name} from Room ${t.room}? All payment history and rent hike records will also be deleted.`;
  document.getElementById('confirmYes').onclick = () => {
    state.tenants   = state.tenants.filter(x => x.id !== id);
    state.payments  = state.payments.filter(p => p.tenantId !== id);
    state.rentHikes = state.rentHikes.filter(h => h.tenantId !== id);
    saveState();
    closeModal('confirmModal');
    showToast('Tenant removed.', 'warning');
    renderTenants();
  };
  openModal('confirmModal');
}

// ════════════════════════════════════════════════════
// TENANT PROFILE
// ════════════════════════════════════════════════════
function openProfile(tenantId) {
  const t = state.tenants.find(x => x.id === tenantId);
  if (!t) return;
  const rc    = getRoomConfig(t.room);
  const status= getPayStatus(t);
  const advSt = getAdvStatus(t);
  const advMo = (t.advance / t.rent).toFixed(2);
  const advPct= Math.min(100, t.advancePaid > 0 ? (t.advance/t.advancePaid)*100 : 0).toFixed(0);
  const consumed = t.advancePaid - t.advance;
  const pays  = getTenantPayments(t.id);
  const hikes = state.rentHikes.filter(h => h.tenantId === t.id).sort((a,b) => new Date(b.effectiveDate)-new Date(a.effectiveDate));
  const totalLate = pays.reduce((s,p) => s + p.daysLate, 0);
  const hikeInfo  = getHikeStatus(t);

  const payRows = pays.slice(0, 15).map(p => {
    const lc = p.daysLate === 0 ? 'ok' : p.daysLate <= 15 ? 'warn' : 'crit';
    const ll = p.daysLate === 0 ? t('misc.onTime') : p.daysLate + ' days';
    return `<tr>
      <td>${fmtDate(p.date)}</td>
      <td>${MONTH_NAMES[p.forMonth-1]} ${p.forYear}</td>
      <td style="font-weight:600">${fmtRs(p.amount)}</td>
      <td class="days-cell ${lc}">${ll}</td>
      <td style="${p.advanceUsed>0?'color:#fb7185;':''}">${fmtRs(p.advanceUsed)}</td>
      <td>${fmtRs(p.advanceAfter)}</td>
      <td style="color:var(--text-muted);font-size:0.74rem">${p.notes||'—'}</td>
    </tr>`;
  }).join('');

  const hikeRows = hikes.map(h => `<tr>
    <td>${fmtDate(h.effectiveDate)}</td>
    <td>${fmtRs(h.from)}</td>
    <td style="font-weight:700;color:#34d399">${fmtRs(h.to)}</td>
    <td style="color:#34d399;">+${fmtRs(h.to - h.from)} (+${((h.to-h.from)/h.from*100).toFixed(1)}%)</td>
    <td style="color:var(--text-muted);font-size:0.74rem">${h.reason||'—'}</td>
  </tr>`).join('');

  const stClass = advSt === 'safe' ? 'success' : advSt === 'warning' ? 'warning' : 'danger';
  document.getElementById('profileTitle').textContent = t.name;
  document.getElementById('profileBody').innerHTML = `
    <div class="profile-section">
      <div class="profile-title">Tenant Details</div>
      <div class="info-row"><span class="ir-label">Room</span><span class="ir-value">${rc ? rc.label + ' – ' + rc.type : 'Room '+t.room}</span></div>
      <div class="info-row"><span class="ir-label">Phone</span><span class="ir-value">${t.phone}</span></div>
      <div class="info-row"><span class="ir-label">Move-in</span><span class="ir-value">${fmtDate(t.moveIn)}</span></div>
      <div class="info-row"><span class="ir-label">Tenure</span><span class="ir-value">${getTenure(t.moveIn)}</span></div>
      <div class="info-row"><span class="ir-label">Current Rent</span><span class="ir-value" style="font-weight:800">${fmtRs(t.rent)}</span></div>
      <div class="info-row"><span class="ir-label">Status</span><span class="ir-value"><span class="badge ${status}"><span class="badge-dot"></span>${status.charAt(0).toUpperCase()+status.slice(1)}</span></span></div>
      ${t.notes ? `<div class="info-row"><span class="ir-label">Notes</span><span class="ir-value">${t.notes}</span></div>` : ''}
    </div>
    <div class="profile-section">
      <div class="profile-title">Advance Deposit</div>
      <div class="info-row"><span class="ir-label">Initial Advance</span><span class="ir-value">${fmtRs(t.advancePaid)}</span></div>
      <div class="info-row"><span class="ir-label">Consumed by Delays</span><span class="ir-value danger">${fmtRs(consumed)}</span></div>
      <div class="info-row"><span class="ir-label">Remaining</span><span class="ir-value ${stClass}">${fmtRs(t.advance)} (${advMo} months)</span></div>
      <div style="padding:10px 0 4px">
        <div class="adv-bar-track" style="height:5px">
          <div class="adv-bar-fill ${advSt}" style="width:${advPct}%"></div>
        </div>
      </div>
    </div>
    <div class="profile-section">
      <div class="profile-title">Rent Increase History</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <span style="font-size:0.8rem;color:var(--text-muted)">
          ${hikeInfo.isDue ? `<span style="color:#a5b4fc;font-weight:700">Review due now!</span>` : `Next review in ${hikeInfo.dueIn} months`} &bull; 
          ${hikes.length} increase${hikes.length!==1?'s':''} on record
        </span>
        <button class="link-btn" onclick="openHikeModal('${t.id}')">Apply Increase</button>
      </div>
      ${hikes.length > 0 ? `
      <div class="tbl-wrap">
        <table class="data-table">
          <thead><tr><th>Effective Date</th><th>From</th><th>To</th><th>Change</th><th>Reason</th></tr></thead>
          <tbody>${hikeRows}</tbody>
        </table>
      </div>` : '<p style="color:var(--text-muted);font-size:0.8rem;margin:0">No rent increases recorded yet.</p>'}
    </div>
    ${pays.length > 0 ? `
    <div class="profile-section">
      <div class="profile-title">Payment History (Recent 15)</div>
      <div class="profile-section" style="display:flex;gap:20px;margin-bottom:10px">
        <span style="font-size:0.8rem;color:var(--text-muted)">${pays.length} total payments</span>
        <span style="font-size:0.8rem;color:${totalLate>30?'#fb7185':totalLate>0?'#fbbf24':'#34d399'};font-weight:600">${totalLate} total days late</span>
        <span style="font-size:0.8rem;color:#fb7185;font-weight:600">${fmtRs(consumed)} advance consumed</span>
      </div>
      <div class="tbl-wrap">
        <table class="data-table">
          <thead><tr><th>Date Paid</th><th>For Month</th><th>Amount</th><th>Days Late</th><th>Adv Used</th><th>Adv After</th><th>Notes</th></tr></thead>
          <tbody>${payRows}</tbody>
        </table>
      </div>
    </div>` : ''}`;
  openModal('profileModal');
}

// ════════════════════════════════════════════════════
// RECORD PAYMENT
// ════════════════════════════════════════════════════
function renderPaymentForm() {
  const sel = document.getElementById('payRoom');
  const cur = sel.value;
  sel.innerHTML = `<option value="">${t('pay.selectRoomOpt')}</option>` +
    ROOM_CONFIG.map(r => {
      const t = getTenantByRoom(r.id);
      const label = t ? `${r.label} – ${t.name}` : `${r.label} (Vacant)`;
      return `<option value="${r.id}" ${!t ? 'disabled style="color:var(--text-muted)"' : ''}>${label}</option>`;
    }).join('');
  if (cur) sel.value = cur;

  const today = new Date();
  const ms = document.getElementById('payMonth');
  ms.innerHTML = `<option value="">${t('pay.monthOpt')}</option>`;
  for (let i = 3; i >= 0; i--) {
    const d   = new Date(today.getFullYear(), today.getMonth() - i, 1);
    const val = `${d.getMonth()+1}_${d.getFullYear()}`;
    const lbl = `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
    ms.innerHTML += `<option value="${val}">${lbl}</option>`;
  }

  document.getElementById('payDate').value = today.toISOString().split('T')[0];
  updatePayPreview();
}

function setPayRoom(roomId) {
  setTimeout(() => {
    document.getElementById('payRoom').value = roomId;
    updatePayPreview();
  }, 100);
}

function updatePayPreview() {
  const roomId = document.getElementById('payRoom').value;
  const t = roomId ? getTenantByRoom(roomId) : null;
  const block = document.getElementById('payTenantBlock');
  const infoP = document.getElementById('tenantInfoPanel');
  const calcP = document.getElementById('calcPanel');

  if (!t) {
    block.style.display = 'none'; infoP.style.display = 'none'; calcP.style.display = 'none';
    return;
  }

  block.style.display = 'block'; infoP.style.display = 'block';
  const rc    = getRoomConfig(t.room);
  const pays  = getTenantPayments(t.id);
  const advSt = getAdvStatus(t);
  const advPct= Math.min(100, t.advancePaid > 0 ? (t.advance/t.advancePaid)*100 : 0);

  document.getElementById('pi-name').textContent    = t.name;
  document.getElementById('pi-room').textContent    = rc ? rc.label + ' – ' + rc.type : 'Room ' + t.room;
  document.getElementById('pi-rent').textContent    = fmtRs(t.rent);
  document.getElementById('pi-advance').textContent = `${fmtRs(t.advance)} (${(t.advance/t.rent).toFixed(2)} months)`;
  document.getElementById('pi-lastpay').textContent = pays[0] ? fmtDate(pays[0].date) : t('misc.never');

  const bar = document.getElementById('pi-advbar');
  bar.className = `adv-bar-fill ${advSt}`;
  bar.style.width = advPct + '%';

  const payDate  = document.getElementById('payDate').value;
  const monthVal = document.getElementById('payMonth').value;
  const amount   = parseFloat(document.getElementById('payAmount').value) || 0;

  if (payDate && monthVal && amount > 0) {
    const [forMonth, forYear] = monthVal.split('_').map(Number);
    const dueDay   = state.settings.rentDueDay || 1;
    const dueDate  = new Date(forYear, forMonth-1, dueDay);
    const daysLate = calcDaysLate(payDate, forMonth, forYear);
    const consumed = calcAdvConsumed(daysLate, t.rent);
    const after    = Math.max(0, t.advance - consumed);
    const newMo    = (after/t.rent).toFixed(2);
    const newSt    = after > t.rent ? 'success' : after > t.rent*0.5 ? 'warning' : 'danger';
    const stLabel  = newSt === 'success' ? 'Safe' : newSt === 'warning' ? 'Warning – below 1 month' : 'Critical – below 0.5 months';

    calcP.style.display = 'block';
    document.getElementById('calc-due').textContent  = fmtDate(dueDate.toISOString().split('T')[0]);
    document.getElementById('calc-paid').textContent = fmtDate(payDate);
    document.getElementById('calc-late').innerHTML   = daysLate===0
      ? `<span class="ir-value success">${t('misc.onTime')}</span>`
      : `<span class="ir-value warning">${daysLate} ${t('misc.months')} ${t('th.daysLate').toLowerCase()}</span>`;
    document.getElementById('calc-deduction').innerHTML = `<span class="ir-value ${consumed>0?'danger':''}">${fmtRs(consumed)}${daysLate>0?` (${daysLate}/30 × ${fmtRs(t.rent)})`:''}</span>`;
    document.getElementById('calc-after').innerHTML  = `<span class="ir-value ${newSt}">${fmtRs(after)} (${newMo} months)</span>`;
    document.getElementById('calc-status').innerHTML = `<span class="badge ${newSt==='success'?'paid':newSt==='warning'?'late':'overdue'}">${stLabel}</span>`;
  } else {
    calcP.style.display = 'none';
  }
}

function submitPayment(e) {
  e.preventDefault();
  const roomId   = document.getElementById('payRoom').value;
  const payDate  = document.getElementById('payDate').value;
  const amount   = parseFloat(document.getElementById('payAmount').value);
  const monthVal = document.getElementById('payMonth').value;
  const notes    = document.getElementById('payNotes').value.trim();
  const t        = getTenantByRoom(roomId);

  if (!t)        { showToast('No tenant in this room.', 'error'); return; }
  if (!monthVal) { showToast('Please select the rent month.', 'error'); return; }

  const [forMonth, forYear] = monthVal.split('_').map(Number);
  const daysLate = calcDaysLate(payDate, forMonth, forYear);
  const advUsed  = calcAdvConsumed(daysLate, t.rent);
  const advAfter = Math.max(0, t.advance - advUsed);

  state.payments.push({ id: uid(), tenantId: t.id, room: roomId, date: payDate, amount, forMonth, forYear, daysLate, advanceUsed: advUsed, advanceAfter: advAfter, notes });
  t.advance = advAfter;
  saveState();

  document.getElementById('paymentForm').reset();
  document.getElementById('payTenantBlock').style.display = 'none';
  document.getElementById('tenantInfoPanel').style.display = 'none';
  document.getElementById('calcPanel').style.display = 'none';

  const msg = daysLate > 0
    ? `Payment recorded! ${daysLate} days late — ${fmtRs(advUsed)} deducted from advance.`
    : 'Payment recorded on time. No advance deducted.';
  showToast(msg, daysLate > 0 ? 'warning' : 'success');
  renderPaymentForm();
}

// ════════════════════════════════════════════════════
// PAYMENT HISTORY
// ════════════════════════════════════════════════════
function renderHistory() {
  const years = [...new Set(state.payments.map(p => p.forYear))].sort((a,b) => b-a);
  const ySel  = document.getElementById('filterYear');
  const curY  = ySel.value;
  ySel.innerHTML = '<option value="">All Years</option>' + years.map(y => `<option value="${y}">${y}</option>`).join('');
  ySel.value = curY;
  applyHistoryFilter();
}

function applyHistoryFilter() {
  const room  = document.getElementById('filterRoom').value;
  const year  = document.getElementById('filterYear').value;
  const month = document.getElementById('filterMonth').value;
  let pays    = [...state.payments].sort((a,b) => new Date(b.date)-new Date(a.date));
  if (room)  pays = pays.filter(p => p.room === room);
  if (year)  pays = pays.filter(p => p.forYear  === parseInt(year));
  if (month) pays = pays.filter(p => p.forMonth === parseInt(month));

  const tbody  = document.getElementById('historyBody');
  const empty  = document.getElementById('historyEmptyRow');
  const footer = document.getElementById('historyFooter');

  if (pays.length === 0) {
    tbody.innerHTML = '';
    empty.style.display  = 'block';
    footer.style.display = 'none';
    return;
  }

  empty.style.display  = 'none';
  footer.style.display = 'flex';
  const total = pays.reduce((s,p) => s+p.amount, 0);
  document.getElementById('historyCount').textContent = `Showing ${pays.length} record${pays.length!==1?'s':''}`;
  document.getElementById('historyTotal').textContent = fmtRs(total) + ' total';

  tbody.innerHTML = pays.map(p => {
    const t    = state.tenants.find(x => x.id === p.tenantId);
    const name = t ? t.name : 'Removed Tenant';
    const rc   = getRoomConfig(p.room);
    const lc   = p.daysLate === 0 ? 'ok' : p.daysLate <= 15 ? 'warn' : 'crit';
    const ll   = p.daysLate === 0 ? t('misc.onTime') : `${p.daysLate} days`;
    const advMo= t && t.rent ? (p.advanceAfter/t.rent).toFixed(2) : '—';
    const dotC = p.advanceAfter > (t?.rent||1) ? '#34d399' : p.advanceAfter > (t?.rent||1)*0.5 ? '#fbbf24' : '#fb7185';
    return `<tr>
      <td>${fmtDate(p.date)}</td>
      <td>${rc ? rc.label : 'Room '+p.room}</td>
      <td class="pc">${name}</td>
      <td>${MONTH_NAMES[p.forMonth-1]} ${p.forYear}</td>
      <td style="font-weight:700">${fmtRs(p.amount)}</td>
      <td class="dc ${lc}">${ll}</td>
      <td style="${p.advanceUsed>0?'color:var(--red-text);font-weight:600':'color:var(--muted)'}">${fmtRs(p.advanceUsed)}</td>
      <td>
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${dotC};margin-right:5px;box-shadow:0 0 6px ${dotC}"></span>
        ${fmtRs(p.advanceAfter)} (${advMo} mo.)
      </td>
      <td style="color:var(--text-muted);font-size:0.74rem">${p.notes||'—'}</td>
    </tr>`;
  }).join('');
}

// ════════════════════════════════════════════════════
// RENT HIKE PAGE
// ════════════════════════════════════════════════════
function renderHikePage() {
  const hikeMonths = state.settings.hikeMonths || 12;
  const hikePct    = state.settings.hikePct    || 10;
  document.getElementById('hikeHeaderSub').textContent =
    `Review every ${hikeMonths} months · Default increase: ${hikePct}%`;

  if (state.tenants.length === 0) {
    document.getElementById('hikeGrid').innerHTML =
      `<div class="settings-card"><p style="color:var(--text-muted)">No tenants added yet.</p></div>`;
    return;
  }

  document.getElementById('hikeGrid').innerHTML = state.tenants.map(t => {
    const rc = getRoomConfig(t.room);
    const h  = getHikeStatus(t);
    const hikes = state.rentHikes.filter(x => x.tenantId === t.id)
      .sort((a,b) => new Date(b.effectiveDate)-new Date(a.effectiveDate));
    const statusColor = h.isDue ? '#a5b4fc' : h.isSoon ? '#fbbf24' : '#34d399';
    const statusLabel = h.isDue ? 'REVIEW DUE' : h.isSoon ? `DUE IN ${h.dueIn} MONTHS` : `DUE IN ${h.dueIn} MONTHS`;

    return `<div class="hike-card">
      <div class="hike-card-top-bar"></div>
      <div class="hike-card-body">
        <div class="hike-card-hd">
          <div>
            <div class="hike-name">${t.name}</div>
            <div class="hike-room">${rc ? rc.label + ' – ' + rc.type : 'Room '+t.room} &bull; ${getTenure(t.moveIn)}</div>
          </div>
          <span style="font-size:0.62rem;font-weight:700;letter-spacing:0.08em;color:${statusColor};background:${statusColor}22;border:1px solid ${statusColor}44;padding:3px 10px;border-radius:99px">${statusLabel}</span>
        </div>
        <div class="hike-row">
          <span class="hk-label">Current Rent</span>
          <span class="hk-val" style="font-size:1.05rem;font-weight:800">${fmtRs(t.rent)}/mo</span>
        </div>
        <div class="hike-row">
          <span class="hk-label">Suggested New Rent</span>
          <span class="hk-val ${h.isDue?'ready':''}">
            ${fmtRs(h.suggested)} 
            <span style="font-size:0.75rem;font-weight:500;color:var(--muted)">(+${hikePct}%)</span>
          </span>
        </div>
        <div class="hike-row">
          <span class="hk-label">Months Since Last Review</span>
          <span class="hk-val ${h.monthsSinceLastHike>=hikeMonths?'ready':h.monthsSinceLastHike>=hikeMonths-2?'soon':''}">${h.monthsSinceLastHike} months</span>
        </div>
        <div class="hike-row">
          <span class="hk-label">Review Every</span>
          <span class="hk-val">${hikeMonths} months</span>
        </div>
        <div class="hike-row">
          <span class="hk-label">Total Increases Applied</span>
          <span class="hk-val">${hikes.length}</span>
        </div>
        ${hikes.length > 0 ? `<div class="hike-row">
          <span class="hk-label">Last Increase</span>
          <span class="hk-val">${fmtRs(hikes[0].from)} → ${fmtRs(hikes[0].to)}<br><span style="font-size:0.75rem;color:var(--muted)">${fmtDate(hikes[0].effectiveDate)}</span></span>
        </div>` : ''}
        <div style="margin-top:20px">
          <button class="btn btn-primary btn-sm" onclick="openHikeModal('${t.id}')" style="width:100%">
            Apply Rent Increase
          </button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function openHikeModal(tenantId) {
  const t = state.tenants.find(x => x.id === tenantId);
  if (!t) return;
  const hikePct   = state.settings.hikePct || 10;
  const suggested = Math.round(t.rent * (1 + hikePct/100));

  document.getElementById('hikeTenantId').value  = tenantId;
  document.getElementById('hikeTenantName').value = t.name;
  document.getElementById('hikeCurrentRent').value= t.rent;
  document.getElementById('hikeNewRent').value    = suggested;
  document.getElementById('hikeEffectiveDate').value = new Date().toISOString().split('T')[0];
  document.getElementById('hikeReason').value     = '';
  document.getElementById('hikeSuggestedHint').textContent =
    `Suggested: ${fmtRs(suggested)} (+${hikePct}% = +${fmtRs(suggested-t.rent)}/month)`;

  openModal('hikeModal');
}

function applyRentHike(e) {
  e.preventDefault();
  const tenantId  = document.getElementById('hikeTenantId').value;
  const newRent   = parseFloat(document.getElementById('hikeNewRent').value);
  const effDate   = document.getElementById('hikeEffectiveDate').value;
  const reason    = document.getElementById('hikeReason').value.trim();
  const t         = state.tenants.find(x => x.id === tenantId);
  if (!t) return;

  const oldRent = t.rent;
  state.rentHikes.push({ id: uid(), tenantId, from: oldRent, to: newRent, effectiveDate: effDate, reason });
  t.rent = newRent;
  saveState();
  closeModal('hikeModal');
  showToast(`Rent for ${t.name} updated: ${fmtRs(oldRent)} → ${fmtRs(newRent)}.`, 'success');
  renderHikePage();
}

// ════════════════════════════════════════════════════
// REPORTS
// ════════════════════════════════════════════════════
function renderReports() {
  const today    = new Date();
  const thisMonth= today.getMonth() + 1;
  const thisYear = today.getFullYear();
  const monthPays= state.payments.filter(p => p.forMonth === thisMonth && p.forYear === thisYear);
  const collected= monthPays.reduce((s,p) => s+p.amount, 0);
  const expected = state.tenants.reduce((s,t) => s+t.rent, 0);

  const monthRows = ROOM_CONFIG.map(r => {
    const t   = getTenantByRoom(r.id);
    if (!t) return `<div class="report-row"><span class="rr-label">${r.label}</span><span class="rr-val" style="color:var(--text-muted)">Vacant</span></div>`;
    const pay = monthPays.find(p => p.tenantId === t.id);
    return `<div class="report-row">
      <span class="rr-label">${r.label} – ${t.name}</span>
      <span class="rr-val ${pay?'ok':'bad'}">${pay ? fmtRs(pay.amount) : 'Not Paid'}</span>
    </div>`;
  }).join('');

  const lateRows = state.tenants.length ? state.tenants.map(t => {
    const pays      = getTenantPayments(t.id);
    const totalLate = pays.reduce((s,p) => s+p.daysLate, 0);
    const latePays  = pays.filter(p => p.daysLate>0).length;
    const cl = totalLate > 60 ? 'bad' : totalLate > 20 ? 'warn' : '';
    return `<div class="report-row">
      <span class="rr-label">${t.name} (Room ${t.room})</span>
      <span class="rr-val ${cl}">${latePays} late / ${totalLate} days total</span>
    </div>`;
  }).join('') : '<div class="report-row"><span class="rr-label" style="color:var(--text-muted)">No tenants.</span></div>';

  const advRows = state.tenants.length ? state.tenants.map(t => {
    const advSt = getAdvStatus(t);
    const colors = {safe:'ok',warning:'warn',critical:'bad'};
    return `<div class="report-row">
      <span class="rr-label">${t.name} (Room ${t.room})</span>
      <span class="rr-val ${colors[advSt]}">${fmtRs(t.advance)} (${(t.advance/t.rent).toFixed(2)} mo.)</span>
    </div>`;
  }).join('') : '<div class="report-row"><span class="rr-label" style="color:var(--text-muted)">No tenants.</span></div>';

  const tenureRows = state.tenants.length ? state.tenants.map(t => {
    const h = getHikeStatus(t);
    return `<div class="report-row">
      <span class="rr-label">${t.name} (Room ${t.room}) &bull; ${getTenure(t.moveIn)}</span>
      <span class="rr-val ${h.isDue?'ok':''}">${h.isDue?'Hike Due':'In '+h.dueIn+' months'}</span>
    </div>`;
  }).join('') : '<div class="report-row"><span class="rr-label" style="color:var(--text-muted)">No tenants.</span></div>';

  document.getElementById('reportsGrid').innerHTML = `
    <div class="report-card">
      <div class="report-hd">Monthly Collection – ${MONTH_NAMES[thisMonth-1]} ${thisYear}</div>
      ${monthRows}
      <div class="report-total"><span class="rt-label">Total Collected</span><span class="rt-val">${fmtRs(collected)} of ${fmtRs(expected)}</span></div>
    </div>
    <div class="report-card">
      <div class="report-hd">Late Payment Summary (All Time)</div>
      ${lateRows}
    </div>
    <div class="report-card">
      <div class="report-hd">Advance Balance Status</div>
      ${advRows}
    </div>
    <div class="report-card">
      <div class="report-hd">Rent Increase Status</div>
      ${tenureRows}
    </div>`;
}

// ════════════════════════════════════════════════════
// SETTINGS
// ════════════════════════════════════════════════════
function renderSettings() {
  document.getElementById('rentDueDay').value    = state.settings.rentDueDay   || 1;
  document.getElementById('propertyName').value  = state.settings.propertyName || '';
  document.getElementById('hikeMonths').value    = state.settings.hikeMonths   || 12;
  document.getElementById('hikePct').value       = state.settings.hikePct      || 10;
}

function saveSettings() {
  const day  = parseInt(document.getElementById('rentDueDay').value);
  const name = document.getElementById('propertyName').value.trim();
  state.settings.rentDueDay   = isNaN(day) ? 1 : Math.max(1, Math.min(28, day));
  state.settings.propertyName = name;
  saveState();
  showToast('Settings saved.', 'success');
}

function saveHikeSettings() {
  const mo  = parseInt(document.getElementById('hikeMonths').value);
  const pct = parseInt(document.getElementById('hikePct').value);
  state.settings.hikeMonths = isNaN(mo)  ? 12 : Math.max(1, Math.min(60, mo));
  state.settings.hikePct    = isNaN(pct) ? 10 : Math.max(1, Math.min(50, pct));
  saveState();
  showToast('Rent increase settings saved.', 'success');
}

// ════════════════════════════════════════════════════
// INIT
// ════════════════════════════════════════════════════
function init() {
  loadState();

  // Nav
  document.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); navigate(el.dataset.page); });
  });

  // Mobile menu
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');

  document.getElementById('menuBtn').addEventListener('click', () => {
    sidebar.classList.add('open');
    if (sidebarOverlay) sidebarOverlay.classList.add('open');
  });

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      sidebarOverlay.classList.remove('open');
    });
  }

  // Add Tenant
  document.getElementById('addTenantBtn').addEventListener('click', () => openTenantModal());
  document.getElementById('tenantForm').addEventListener('submit', saveTenant);
  document.getElementById('closeTenantModal').addEventListener('click',  () => closeModal('tenantModal'));
  document.getElementById('cancelTenantModal').addEventListener('click', () => closeModal('tenantModal'));

  // Profile
  document.getElementById('closeProfileModal').addEventListener('click', () => closeModal('profileModal'));

  // Rent Hike
  document.getElementById('hikeForm').addEventListener('submit', applyRentHike);
  document.getElementById('closeHikeModal').addEventListener('click',   () => closeModal('hikeModal'));
  document.getElementById('cancelHikeModal').addEventListener('click',  () => closeModal('hikeModal'));

  // Confirm
  document.getElementById('closeConfirmModal').addEventListener('click', () => closeModal('confirmModal'));
  document.getElementById('confirmNo').addEventListener('click',         () => closeModal('confirmModal'));

  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(el => {
    el.addEventListener('click', e => { if (e.target === el) el.classList.remove('open'); });
  });

  // Payment form
  document.getElementById('payRoom').addEventListener('change',  updatePayPreview);
  document.getElementById('payDate').addEventListener('change',  updatePayPreview);
  document.getElementById('payAmount').addEventListener('input', updatePayPreview);
  document.getElementById('payMonth').addEventListener('change', updatePayPreview);
  document.getElementById('paymentForm').addEventListener('submit', submitPayment);

  // History filters
  document.getElementById('filterRoom').addEventListener('change',  applyHistoryFilter);
  document.getElementById('filterYear').addEventListener('change',  applyHistoryFilter);
  document.getElementById('filterMonth').addEventListener('change', applyHistoryFilter);
  document.getElementById('exportBtn').addEventListener('click', () => window.print());

  // Settings
  document.getElementById('saveSettings').addEventListener('click', saveSettings);
  document.getElementById('saveHikeSettings').addEventListener('click', saveHikeSettings);

  // Sidebar search
  document.getElementById('sidebarSearch').addEventListener('input', e => {
    const q = e.target.value.toLowerCase().trim();
    document.querySelectorAll('.nav-item').forEach(el => {
      el.style.display = (!q || el.textContent.toLowerCase().includes(q)) ? '' : 'none';
    });
  });

  // Clear data
  document.getElementById('clearDataBtn').addEventListener('click', () => {
    document.getElementById('confirmMessage').textContent =
      'This will permanently delete ALL tenants, payments, rent hike records, and settings. This cannot be undone.';
    document.getElementById('confirmYes').onclick = () => {
      localStorage.removeItem('rentease_v3');
      state = { tenants: [], payments: [], rentHikes: [], settings: { rentDueDay: 1, propertyName: 'My Property', hikeMonths: 12, hikePct: 10 } };
      closeModal('confirmModal');
      showToast('All data cleared.', 'warning');
      updateSidebarMeta();
      renderDashboard();
    };
    openModal('confirmModal');
  });

  // Export / Import Data
  document.getElementById('exportDataBtn').addEventListener('click', () => {
    const dataStr = JSON.stringify(state, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RentEase_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup downloaded successfully.', 'success');
  });

  document.getElementById('importDataBtn').addEventListener('click', () => {
    document.getElementById('importFile').click();
  });

  document.getElementById('importFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (imported && imported.tenants !== undefined) {
          state = Object.assign(state, imported);
          saveState();
          showToast('Data imported successfully!', 'success');
          updateSidebarMeta();
          renderDashboard();
          e.target.value = ''; // Reset input
        } else {
          showToast('Invalid backup file format.', 'error');
        }
      } catch (err) {
        showToast('Error reading backup file.', 'error');
      }
    };
    reader.readAsText(file);
  });

  // Language toggle
  document.getElementById('langToggleBtn').addEventListener('click', toggleLanguage);

  applyTranslations();
  updateSidebarMeta();
  renderDashboard();
}

document.addEventListener('DOMContentLoaded', init);
