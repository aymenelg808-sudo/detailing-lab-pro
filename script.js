/**
 * إعدادات التواصل السريعة — قم بتعديل رقم الهاتف والواتساب هنا بسهولة
 */
const BUSINESS_CONFIG = {
  businessName: 'Detailing Lab Pro',
  whatsappNumber: '213542572636', // رقم الواتساب بصيغة دولية بدون + أو أصفار بادئة
  phoneDisplay: '0542 57 26 36',
  phoneHref: '+213542572636',
  instagramUrl: 'https://www.instagram.com/detailinglabpro',
  tiktokUrl: 'https://www.tiktok.com/@detailinglabpro',
  googleSheetWebhookUrl: '', // ضع رابط Google Apps Script Web App هنا لحفظ الطلبات في Google Sheets
  currency: 'دج',
};

const state = {
  carType: 'سيدان / صغيرة',
  multiplier: 1,
  packageName: 'تلميع احترافي + تنظيف داخلي',
  basePrice: 8500,
  duration: '4 - 6 ساعات',
  location: 'في الورشة (المركز)',
  extraFee: 0,
};

const elements = {
  carTypeGroup: document.getElementById('carTypeGroup'),
  packageGroup: document.getElementById('packageGroup'),
  locationGroup: document.getElementById('locationGroup'),
  summaryCar: document.getElementById('summaryCar'),
  summaryPkg: document.getElementById('summaryPkg'),
  summaryLoc: document.getElementById('summaryLoc'),
  summaryDuration: document.getElementById('summaryDuration'),
  summaryPrice: document.getElementById('summaryPrice'),
  bookingForm: document.getElementById('bookingForm'),
  sendWhatsappBtn: document.getElementById('sendWhatsappBtn'),
  bookingSuccess: document.getElementById('bookingSuccess'),
  bookingSuccessText: document.getElementById('bookingSuccessText'),
  clientName: document.getElementById('clientName'),
  clientPhone: document.getElementById('clientPhone'),
  carModel: document.getElementById('carModel'),
  preferredDate: document.getElementById('preferredDate'),
  clientNotes: document.getElementById('clientNotes'),
  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  navLinks: document.getElementById('navLinks'),
};

function formatPrice(amount) {
  const rounded = Math.round(amount / 100) * 100;
  return `${rounded.toLocaleString('en-US')} ${BUSINESS_CONFIG.currency}`;
}

function getEstimatedTotal() {
  return state.basePrice * state.multiplier + state.extraFee;
}

function updateSummary() {
  elements.summaryCar.textContent = state.carType;
  elements.summaryPkg.textContent = state.packageName;
  elements.summaryLoc.textContent = state.location;
  elements.summaryDuration.textContent = state.duration;
  elements.summaryPrice.textContent = formatPrice(getEstimatedTotal());
}

function bindChoiceGroup(container, onSelect) {
  if (!container) return;
  container.addEventListener('click', (event) => {
    const btn = event.target.closest('.choice-btn');
    if (!btn) return;

    container.querySelectorAll('.choice-btn').forEach((item) => {
      item.classList.remove('active');
    });
    btn.classList.add('active');
    onSelect(btn);
    updateSummary();
  });
}

bindChoiceGroup(elements.carTypeGroup, (btn) => {
  state.carType = btn.dataset.car;
  state.multiplier = parseFloat(btn.dataset.multiplier) || 1;
});

bindChoiceGroup(elements.packageGroup, (btn) => {
  state.packageName = btn.dataset.pkg;
  state.basePrice = parseFloat(btn.dataset.price) || 0;
  state.duration = btn.dataset.duration || '';
});

bindChoiceGroup(elements.locationGroup, (btn) => {
  state.location = btn.dataset.loc;
  state.extraFee = parseFloat(btn.dataset.extra) || 0;
});

function buildWhatsappUrl(includeFormDetails = false) {
  const lines = [
    `السلام عليكم ${BUSINESS_CONFIG.businessName}، أرغب في الاستفسار / حجز موعد:`,
    `• حجم السيارة: ${state.carType}`,
    `• الباقة: ${state.packageName}`,
    `• مكان الخدمة: ${state.location}`,
    `• السعر التقديري: ${formatPrice(getEstimatedTotal())}`,
  ];

  if (includeFormDetails) {
    const name = elements.clientName.value.trim();
    const phone = elements.clientPhone.value.trim();
    const model = elements.carModel.value.trim();
    const date = elements.preferredDate.value.trim();
    const notes = elements.clientNotes.value.trim();

    if (name) lines.push(`• الاسم: ${name}`);
    if (phone) lines.push(`• الهاتف: ${phone}`);
    if (model) lines.push(`• نوع السيارة: ${model}`);
    if (date) lines.push(`• الموعد المفضل: ${date}`);
    if (notes) lines.push(`• ملاحظات: ${notes}`);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encoded}`;
}

function syncDirectContactLinks() {
  const generalWaUrl = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `السلام عليكم ${BUSINESS_CONFIG.businessName}، أود الاستفسار عن خدمات تلميع وتنظيف السيارات.`
  )}`;

  ['heroWhatsappBtn', 'footerWaLink', 'floatingWaBtn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.href = generalWaUrl;
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    }
  });

  const directCallBtn = document.getElementById('directCallBtn');
  if (directCallBtn) {
    directCallBtn.href = `tel:${BUSINESS_CONFIG.phoneHref}`;
    directCallBtn.textContent = `اتصال هاتفي: ${BUSINESS_CONFIG.phoneDisplay}`;
  }

  const headerPhoneBtn = document.getElementById('headerPhoneBtn');
  if (headerPhoneBtn) headerPhoneBtn.href = `tel:${BUSINESS_CONFIG.phoneHref}`;

  const footerPhoneLink = document.getElementById('footerPhoneLink');
  if (footerPhoneLink) {
    footerPhoneLink.href = `tel:${BUSINESS_CONFIG.phoneHref}`;
    footerPhoneLink.textContent = BUSINESS_CONFIG.phoneDisplay;
  }

  ['sidebarIgLink', 'footerIgLink'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && BUSINESS_CONFIG.instagramUrl) el.href = BUSINESS_CONFIG.instagramUrl;
  });

  ['sidebarTtLink', 'footerTtLink'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && BUSINESS_CONFIG.tiktokUrl) el.href = BUSINESS_CONFIG.tiktokUrl;
  });
}

if (elements.sendWhatsappBtn) {
  elements.sendWhatsappBtn.addEventListener('click', () => {
    const url = buildWhatsappUrl(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

if (elements.bookingForm) {
  elements.bookingForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = elements.clientName.value.trim();
    const phone = elements.clientPhone.value.trim();

    if (!name || !phone) {
      elements.bookingSuccess.classList.remove('visible');
      alert('يرجى إدخال الاسم الكامل ورقم الهاتف للتواصل معك.');
      if (!name) elements.clientName.focus();
      else elements.clientPhone.focus();
      return;
    }

    const submitBtn = elements.bookingForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'جاري الإرسال...';
    }

    const orderCode = `DLP-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = {
      code: orderCode,
      name,
      phone,
      carModel: elements.carModel.value.trim(),
      preferredDate: elements.preferredDate.value.trim(),
      notes: elements.clientNotes.value.trim(),
      ...state,
      estimatedPrice: formatPrice(getEstimatedTotal()),
      createdAt: new Date().toLocaleString('ar-DZ'),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('lamapro_bookings') || '[]');
      existing.unshift(record);
      localStorage.setItem('lamapro_bookings', JSON.stringify(existing.slice(0, 20)));
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }

    if (BUSINESS_CONFIG.googleSheetWebhookUrl) {
      try {
        await fetch(BUSINESS_CONFIG.googleSheetWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(record),
        });
      } catch (err) {
        console.error('Google Sheets sync error:', err);
      }
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }

    elements.bookingSuccessText.textContent =
      `شكراً لك يا ${name}. تم تسجيل طلبك برقم (${orderCode}) لباقة "${state.packageName}" بتكلفة تقديرية ${formatPrice(
        getEstimatedTotal()
      )}. سنتصل بك على الرقم ${phone} لتأكيد الموعد.`;
    elements.bookingSuccess.classList.add('visible');
  });
}

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item').forEach((other) => {
      other.classList.remove('open');
      other.querySelector('.faq-answer').style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
});

// Mobile Nav
if (elements.mobileMenuBtn && elements.navLinks) {
  elements.mobileMenuBtn.addEventListener('click', () => {
    const isOpen = elements.navLinks.classList.toggle('open');
    elements.mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  elements.navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      elements.navLinks.classList.remove('open');
      elements.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

updateSummary();
syncDirectContactLinks();

/* =========================================================
   Interactive Animated Car Studio Controller
   ========================================================= */
const studioStage = document.getElementById('studioStage');
const studioStatusText = document.getElementById('studioStatusText');
const studioModeButtons = document.getElementById('studioModeButtons');
const replayAnimBtn = document.getElementById('replayAnimBtn');

let currentStudioMode = 'interior';

function triggerStudioAnimation(mode, statusMessage) {
  if (!studioStage) return;
  currentStudioMode = mode;

  studioStage.classList.remove(
    'mode-interior',
    'mode-ceramic',
    'mode-ppf',
    'mode-wash',
    'mode-polish',
    'animating'
  );

  // Force reflow so keyframe animations restart cleanly on replay or switch
  void studioStage.offsetWidth;

  studioStage.classList.add(`mode-${mode}`, 'animating');
  if (studioStatusText && statusMessage) {
    studioStatusText.textContent = statusMessage;
  }
}

function selectPackageByName(pkgName) {
  if (!elements.packageGroup || !pkgName) return;
  const targetBtn = Array.from(elements.packageGroup.querySelectorAll('.choice-btn')).find(
    (btn) => btn.dataset.pkg === pkgName
  );
  if (targetBtn) {
    elements.packageGroup.querySelectorAll('.choice-btn').forEach((b) => b.classList.remove('active'));
    targetBtn.classList.add('active');
    state.packageName = targetBtn.dataset.pkg;
    state.basePrice = parseFloat(targetBtn.dataset.price) || 0;
    state.duration = targetBtn.dataset.duration || '';
    updateSummary();
  }
}

if (studioModeButtons) {
  studioModeButtons.addEventListener('click', (event) => {
    const btn = event.target.closest('.mode-btn');
    if (!btn) return;

    studioModeButtons.querySelectorAll('.mode-btn').forEach((item) => item.classList.remove('active'));
    btn.classList.add('active');

    const mode = btn.dataset.mode;
    const statusMsg = btn.dataset.status;
    const pkgTarget = btn.dataset.pkgTarget;

    triggerStudioAnimation(mode, statusMsg);
    if (pkgTarget) selectPackageByName(pkgTarget);
  });
}

if (replayAnimBtn) {
  replayAnimBtn.addEventListener('click', () => {
    const activeBtn = studioModeButtons?.querySelector('.mode-btn.active');
    triggerStudioAnimation(
      currentStudioMode,
      activeBtn ? activeBtn.dataset.status : studioStatusText?.textContent
    );
  });
}

// Sync booking package selection back to the studio animation if user clicks in booking section
if (elements.packageGroup && studioModeButtons) {
  elements.packageGroup.addEventListener('click', (event) => {
    const pkgBtn = event.target.closest('.choice-btn');
    if (!pkgBtn) return;
    const pkgName = pkgBtn.dataset.pkg;
    const matchingModeBtn = Array.from(studioModeButtons.querySelectorAll('.mode-btn')).find(
      (b) => b.dataset.pkgTarget === pkgName
    );
    if (matchingModeBtn) {
      studioModeButtons.querySelectorAll('.mode-btn').forEach((item) => item.classList.remove('active'));
      matchingModeBtn.classList.add('active');
      triggerStudioAnimation(matchingModeBtn.dataset.mode, matchingModeBtn.dataset.status);
    }
  });
}

