/* ================================================
   main.js - منارة للتطوير العقاري
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ===== شريط التنقل - تأثير التمرير ===== */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* ===== القائمة المتنقلة ===== */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });

    // إغلاق القائمة عند النقر على رابط
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });

    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      }
    });
  }

  /* ===== تأثير الظهور عند التمرير ===== */
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // تطبيق التأثير على بطاقات المشاريع والخدمات والوحدات
  const animatedElements = document.querySelectorAll(
    '.project-card, .service-card, .unit-card, .why-card, .value-card, .contact-card, .feature-card, .vmv-card, .process-card, .timeline-item'
  );

  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.5s ease ${index * 0.08}s, transform 0.5s ease ${index * 0.08}s`;
    observer.observe(el);
  });

  /* ===== أزرار الفلترة (تأثير بصري فقط) ===== */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      // إزالة الحالة النشطة من جميع الأزرار
      btn.closest('div').querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  /* ===== أكورديون الأسئلة الشائعة ===== */
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    if (btn) {
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        // إغلاق الكل
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
        // فتح العنصر المنقور إن لم يكن مفتوحًا
        if (!isOpen) item.classList.add('open');
      });
    }
  });

  /* ===== نموذج التواصل ===== */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = document.getElementById('fullName')?.value.trim();
      const phone = document.getElementById('phone')?.value.trim();
      const message = document.getElementById('message')?.value.trim();

      if (!fullName || !phone || !message) {
        showToast('يرجى ملء جميع الحقول الإلزامية المميزة بـ *', 'error');
        return;
      }

      if (phone.length < 9) {
        showToast('يرجى إدخال رقم هاتف صحيح', 'error');
        return;
      }

      const submitBtn = contactForm.querySelector('.form-submit-btn');
      submitBtn.textContent = '⏳ جاري الإرسال...';
      submitBtn.disabled = true;

      // محاكاة الإرسال
      setTimeout(() => {
        contactForm.reset();
        submitBtn.textContent = '✅ تم الإرسال بنجاح!';
        showToast('✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريبًا.', 'success');

        setTimeout(() => {
          submitBtn.innerHTML = '<span>إرسال الرسالة</span><span>✉️</span>';
          submitBtn.disabled = false;
        }, 3000);
      }, 1500);
    });
  }

  /* ===== عرض إشعار التوست ===== */
  function showToast(msg, type = 'success') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success' ? 'success' : ''}`;
    toast.textContent = msg;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => toast.classList.add('show'));
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  /* ===== عداد الأرقام المتحركة ===== */
  function animateCount(el, target, suffix = '') {
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = '+' + Math.floor(current) + suffix;
    }, 20);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent;
        const match = text.match(/\+?(\d+)/);
        if (match) {
          animateCount(el, parseInt(match[1]));
          statsObserver.unobserve(el);
        }
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-item h3, .hero-stat h3').forEach(el => {
    statsObserver.observe(el);
  });

  /* ===== إغلاق القائمة عند تغيير حجم الشاشة ===== */
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      if (hamburger) hamburger.classList.remove('open');
      if (mobileMenu) mobileMenu.classList.remove('open');
    }
  });

});
