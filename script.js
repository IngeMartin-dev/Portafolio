/* ===============================================
   Portafolio — Martín Oviedo
   JavaScript: menú, animaciones, validación, modal
   =============================================== */

(() => {
  'use strict';

  /* ---------- Datos: proyectos (para modal) ---------- */
  const projectsData = {
    notas: {
      eyebrow: 'Proyecto web',
      title: 'Notas Trinitario',
      description: 'Sistema web full stack para administrar notas escolares. Permite gestionar estudiantes, asignaturas, registrar calificaciones y mantener un historial académico completo.',
      features: [
        'Gestión completa de estudiantes y materias',
        'Registro de notas con validaciones',
        'Cálculo automático de promedios',
        'Generación de reportes por periodo',
        'Roles: docente / administrador'
      ],
      stack: ['Java', 'Spring Boot', 'Angular', 'MySQL']
    },
    pdf: {
      eyebrow: 'Proyecto Python',
      title: 'Conversor PDF → HTML',
      description: 'Aplicación en Python que convierte documentos PDF a HTML manteniendo gran parte de la estructura original. Útil para digitalizar documentos y hacerlos accesibles en la web.',
      features: [
        'OCR para extraer texto de imágenes',
        'Conversión automática por lotes',
        'Extracción de imágenes incrustadas',
        'CSS generado automáticamente',
        'Preserva encabezados, listas y tablas'
      ],
      stack: ['Python', 'OCR', 'HTML', 'CSS']
    },
    automatizador: {
      eyebrow: 'Automatización',
      title: 'Automatizador de notas',
      description: 'Programa en Python que llena automáticamente plataformas de notas mediante automatización del teclado, ahorrando tiempo en tareas repetitivas del proceso académico.',
      features: [
        'Automatización con teclado y mouse',
        'Configuración por archivo JSON',
        'Registro de actividad (logs)',
        'Pausas y manejo de errores',
        'Pensado para plataformas web'
      ],
      stack: ['Python', 'PyAutoGUI', 'Automatización']
    },
    techfix: {
      eyebrow: 'Emprendimiento',
      title: 'TechFix Cartagena',
      description: 'Idea de emprendimiento enfocada en soporte técnico y reparación de computadores para hogares y pequeñas empresas en Cartagena de Indias.',
      features: [
        'Mantenimiento preventivo y correctivo',
        'Diagnóstico de hardware y software',
        'Servicio a domicilio en Cartagena',
        'Atención a pequeñas empresas',
        'Asesoría tecnológica personalizada'
      ],
      stack: ['Hardware', 'Soporte', 'Diagnóstico', 'Servicio']
    },
    edunova: {
      eyebrow: 'Proyecto educativo',
      title: 'EduNova',
      description: 'Proyecto educativo enfocado en crear herramientas digitales para estudiantes, con el objetivo de mejorar el aprendizaje en instituciones educativas mediante tecnología.',
      features: [
        'Enfocado en instituciones educativas',
        'Recursos digitales para el aula',
        'Apoyo al aprendizaje autónomo',
        'Diseño centrado en el estudiante',
        'Visión: llevar tecnología a más colegios'
      ],
      stack: ['Web', 'EdTech', 'UX/UI', 'Educación']
    }
  };

  /* ---------- Utilidades DOM ---------- */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /* ============== HEADER: scroll state ============== */
  const header = $('#header');
  const setHeaderState = () => {
    if (window.scrollY > 12) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  /* ============== MENÚ HAMBURGUESA ============== */
  const navToggle = $('#nav-toggle');
  const navMenu = $('#nav-menu');
  const navLinks = $$('.nav__link');

  const closeMenu = () => {
    navMenu.classList.remove('is-open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú');
    document.body.style.overflow = '';
  };

  const toggleMenu = () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  navToggle.addEventListener('click', toggleMenu);

  // Cerrar al hacer click en un link (móvil)
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.matchMedia('(max-width: 720px)').matches) {
        closeMenu();
      }
    });
  });

  // Cerrar al hacer click fuera
  document.addEventListener('click', (e) => {
    if (!navMenu.classList.contains('is-open')) return;
    if (e.target.closest('.nav__menu') || e.target.closest('.nav__toggle')) return;
    closeMenu();
  });

  // Cerrar con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
      closeMenu();
    }
  });

  // Cerrar al resize a desktop
  window.addEventListener('resize', () => {
    if (!window.matchMedia('(max-width: 720px)').matches && navMenu.classList.contains('is-open')) {
      closeMenu();
    }
  });

  /* ============== ACTIVE LINK EN SCROLL ============== */
  const sections = $$('section[id]');
  const setActiveLink = () => {
    const scrollPos = window.scrollY + 120;
    let currentId = sections[0]?.id;
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    });
    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('active', isActive);
    });
  };
  setActiveLink();
  window.addEventListener('scroll', setActiveLink, { passive: true });

  /* ============== TYPING EFFECT EN HERO ============== */
  const roleEl = $('#hero-role');
  if (roleEl) {
    const roles = [
      'Desarrollador en formación',
      'Estudiante de 11°',
      'Apasionado por la tecnología',
      'Backend con Java & Spring',
      'Python lover',
      'Futuro Ingeniero de Sistemas'
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    const type = () => {
      const current = roles[roleIdx];
      if (isDeleting) {
        roleEl.textContent = current.substring(0, charIdx - 1);
        charIdx--;
      } else {
        roleEl.textContent = current.substring(0, charIdx + 1);
        charIdx++;
      }

      let delay = isDeleting ? 40 : 90;
      if (!isDeleting && charIdx === current.length) {
        delay = 1800;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 400;
      }
      setTimeout(type, delay);
    };
    type();
  }

  /* ============== AÑO AUTOMÁTICO EN FOOTER ============== */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ============== FOTO DE PERFIL INTERACTIVA ============== */
  const avatarButton = $('#avatar-button');
  const avatarPhoto = $('#avatar-photo');
  let currentProfileImage = 0;
  const profileImages = ['assets/yo.jpg', 'assets/perrito.jpg'];
  const profileAltTexts = ['Foto de perfil de Martín', 'Foto de un perrito'];

  if (avatarButton && avatarPhoto) {
    const switchProfileImage = () => {
      avatarButton.classList.remove('is-animating');
      void avatarButton.offsetWidth;
      avatarButton.classList.add('is-animating');

      currentProfileImage = currentProfileImage === 0 ? 1 : 0;

      setTimeout(() => {
        avatarPhoto.src = profileImages[currentProfileImage];
        avatarPhoto.alt = profileAltTexts[currentProfileImage];
      }, 180);

      setTimeout(() => avatarButton.classList.remove('is-animating'), 700);
    };

    avatarButton.addEventListener('click', switchProfileImage);
    avatarButton.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        switchProfileImage();
      }
    });
  }

  /* ============== BARRAS DE PROGRESO ANIMADAS ============== */
  const skills = $$('.skill');
  const animateSkill = (skill) => {
    if (skill.dataset.animated === 'true') return;
    const value = Number(skill.dataset.skill || 0);
    const fill = $('.skill__fill', skill);
    if (!fill) return;
    // Forzar reflow para reiniciar la animación si ya estaba
    fill.style.width = '0%';
    requestAnimationFrame(() => {
      fill.style.width = `${value}%`;
    });
    skill.dataset.animated = 'true';
  };

  /* ============== OBSERVER: REVEAL + SKILLS ============== */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');

        // Si la sección es de habilidades, animar sus barras
        if (entry.target.id === 'habilidades') {
          skills.forEach(animateSkill);
        }
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.18, rootMargin: '0px 0px -60px 0px' }
  );

  // Revelar secciones
  $$('.section').forEach((sec) => {
    sec.classList.add('reveal');
    observer.observe(sec);
  });

  /* ============== MODAL DE PROYECTOS ============== */
  const modal = $('#project-modal');
  const modalTitle = $('#modal-title');
  const modalEyebrow = $('#modal-eyebrow');
  const modalDescription = $('#modal-description');
  const modalFeatures = $('#modal-features');
  const modalStack = $('#modal-stack');
  let lastFocused = null;

  const openModal = (key) => {
    const data = projectsData[key];
    if (!data) return;
    lastFocused = document.activeElement;

    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;

    modalFeatures.innerHTML = '';
    data.features.forEach((feat) => {
      const li = document.createElement('li');
      li.textContent = feat;
      modalFeatures.appendChild(li);
    });

    modalStack.innerHTML = '';
    data.stack.forEach((tech) => {
      const li = document.createElement('li');
      li.textContent = tech;
      modalStack.appendChild(li);
    });

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('.modal__close', modal)?.focus(), 50);
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  };

  // Event listeners para abrir modal
  $$('[data-action="details"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projectEl = btn.closest('[data-project]');
      if (projectEl) openModal(projectEl.dataset.project);
    });
  });

  // Click en la card también abre el modal
  $$('.project').forEach((project) => {
    project.addEventListener('click', (e) => {
      if (e.target.closest('a')) return; // dejar pasar links
      openModal(project.dataset.project);
    });
    project.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(project.dataset.project);
      }
    });
  });

  // Cerrar modal
  modal.addEventListener('click', (e) => {
    if (e.target.dataset.close !== undefined) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  /* ============== FORMULARIO: VALIDACIÓN EN TIEMPO REAL ============== */
  const form = $('#contact-form');
  const formStatus = $('#form-status');
  const messageInput = $('#message');
  const messageCounter = $('#message-counter');

  const validators = {
    name: (v) => {
      if (!v.trim()) return 'Por favor escribe tu nombre.';
      if (v.trim().length < 3) return 'El nombre debe tener al menos 3 caracteres.';
      if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/.test(v.trim())) return 'Solo se permiten letras y espacios.';
      return '';
    },
    email: (v) => {
      if (!v.trim()) return 'El correo es obligatorio.';
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!re.test(v.trim())) return 'Ingresa un correo válido (ej: nombre@dominio.com).';
      return '';
    },
    subject: (v) => {
      if (!v.trim()) return 'El asunto es obligatorio.';
      if (v.trim().length < 4) return 'El asunto debe tener al menos 4 caracteres.';
      return '';
    },
    message: (v) => {
      if (!v.trim()) return 'Por favor escribe un mensaje.';
      if (v.trim().length < 10) return 'El mensaje debe tener al menos 10 caracteres.';
      if (v.length > 500) return 'Máximo 500 caracteres.';
      return '';
    }
  };

  const setFieldState = (input, errorMsg) => {
    const errorEl = $(`[data-error-for="${input.id}"]`);
    if (errorMsg) {
      input.classList.add('is-invalid');
      input.classList.remove('is-valid');
      if (errorEl) errorEl.textContent = errorMsg;
    } else if (input.value.trim().length > 0) {
      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
      if (errorEl) errorEl.textContent = '';
    } else {
      input.classList.remove('is-invalid', 'is-valid');
      if (errorEl) errorEl.textContent = '';
    }
  };

  const validateField = (input) => {
    const validator = validators[input.id];
    if (!validator) return true;
    const error = validator(input.value);
    setFieldState(input, error);
    return !error;
  };

  // Validación en tiempo real (input + blur)
  Object.keys(validators).forEach((id) => {
    const input = $(`#${id}`);
    if (!input) return;
    input.addEventListener('input', () => validateField(input));
    input.addEventListener('blur', () => validateField(input));
  });

  // Contador de caracteres
  if (messageInput && messageCounter) {
    const updateCounter = () => {
      const len = messageInput.value.length;
      messageCounter.textContent = `${len} / 500`;
      messageCounter.style.color = len > 500 ? 'var(--color-danger)' :
                                   len > 400 ? 'var(--color-warning)' : 'var(--color-text-dim)';
    };
    messageInput.addEventListener('input', updateCounter);
    updateCounter();
  }

  /* ============== TOAST ============== */
  const toast = $('#toast');
  let toastTimer = null;
  const showToast = (message, isError = false) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.toggle('is-error', isError);
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3500);
  };

  /* ============== ENVÍO DEL FORMULARIO ============== */
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Validar todos los campos
      const fields = $$('input, textarea', form).filter((el) => validators[el.id]);
      const results = fields.map(validateField);
      const isValid = results.every(Boolean);

      if (!isValid) {
        formStatus.textContent = 'Por favor revisa los campos marcados en rojo.';
        formStatus.classList.add('is-error', 'is-visible');
        // Focus en el primer campo inválido
        const firstInvalid = fields.find((f) => f.classList.contains('is-invalid'));
        if (firstInvalid) firstInvalid.focus();
        showToast('Hay errores en el formulario ❌', true);
        return;
      }

      // Simulación de envío
      const submitBtn = $('button[type="submit"]', form);
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Enviando...';
      submitBtn.disabled = true;

      setTimeout(() => {
        form.reset();
        fields.forEach((f) => {
          f.classList.remove('is-valid', 'is-invalid');
          const errorEl = $(`[data-error-for="${f.id}"]`);
          if (errorEl) errorEl.textContent = '';
        });
        if (messageCounter) messageCounter.textContent = '0 / 500';

        formStatus.textContent = '✓ ¡Mensaje enviado con éxito! Te responderé pronto.';
        formStatus.classList.remove('is-error');
        formStatus.classList.add('is-visible');

        showToast('¡Mensaje enviado correctamente! 🎉');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;

        setTimeout(() => formStatus.classList.remove('is-visible'), 4500);
      }, 1200);
    });
  }

  /* ============== EFECTO PARALAKE SUTIL EN HERO ============== */
  const heroVisual = $('.hero__card');
  if (heroVisual && window.matchMedia('(min-width: 981px)').matches) {
    let raf = null;
    const onMove = (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        heroVisual.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
      });
    };
    const onLeave = () => {
      heroVisual.style.transform = '';
    };
    heroVisual.addEventListener('mousemove', onMove);
    heroVisual.addEventListener('mouseleave', onLeave);
  }

  /* ============== CONSOLE EASTER EGG ============== */
  console.log(
    '%c¡Hola, wenas noches! 👋',
    'color:#7c3aed;font-size:18px;font-weight:bold;'
  );
  console.log(
    '%cSi llegaste hasta aquí, te invito a conocer el código de Mi.',
    'color:#2563eb;font-size:13px;'
  );
})();
