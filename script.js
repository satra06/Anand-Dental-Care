/**
 * ANAND DENTAL CARE - INTERACTIVE JAVASCRIPT
 * Includes navigation scroll effects, accordion, image lightbox, service details modal,
 * appointment booking validation, and viewport scroll-triggered animations.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Sticky Header & Active Navigation Links
    // ==========================================
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    const handleActiveLinkHighlight = () => {
        let currentSectionId = '';
        sections.forEach(sec => {
            const sectionTop = sec.offsetTop - 120;
            const sectionHeight = sec.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', () => {
        handleHeaderScroll();
        handleActiveLinkHighlight();
    });

    // Run once on load to establish initial state
    handleHeaderScroll();
    handleActiveLinkHighlight();


    // ==========================================
    // 2. Mobile Menu Toggle
    // ==========================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isExpanded);
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when a nav link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }


    // ==========================================
    // 3. FAQ Accordion
    // ==========================================
    const accordionTriggers = document.querySelectorAll('.accordion-trigger');

    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const content = document.getElementById(trigger.getAttribute('aria-controls'));
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

            // Close other accordion items
            accordionTriggers.forEach(otherTrigger => {
                if (otherTrigger !== trigger) {
                    otherTrigger.setAttribute('aria-expanded', 'false');
                    const otherContent = document.getElementById(otherTrigger.getAttribute('aria-controls'));
                    otherContent.setAttribute('hidden', 'true');
                    otherContent.style.maxHeight = null;
                }
            });

            // Toggle current item
            if (isExpanded) {
                trigger.setAttribute('aria-expanded', 'false');
                content.setAttribute('hidden', 'true');
            } else {
                trigger.setAttribute('aria-expanded', 'true');
                content.removeAttribute('hidden');
            }
        });
    });


    // ==========================================
    // 4. Smile Transformation Gallery Lightbox
    // ==========================================
    const galleryCards = document.querySelectorAll('.gallery-card');
    const lightbox = document.getElementById('galleryLightbox');
    const lightboxImg = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeLightboxBtn = document.querySelector('.lightbox-close');
    const prevLightboxBtn = document.querySelector('.lightbox-prev');
    const nextLightboxBtn = document.querySelector('.lightbox-next');

    // Sample database mapping images to captions
    const galleryItems = [
        {
            src: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
            title: 'Cosmetic Veneers Smile Makeover',
            desc: 'Before & After smile restoration with custom composite veneers'
        },
        {
            src: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80',
            title: 'Professional Deep Scaling',
            desc: 'Complete removal of tobacco and coffee tartar deposits'
        },
        {
            src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
            title: 'Permanent Dental Implant Placement',
            desc: 'Surgical implant replacement matching natural chewing strength'
        }
    ];

    let currentGalleryIndex = 0;

    const openLightbox = (index) => {
        currentGalleryIndex = index;
        const item = galleryItems[currentGalleryIndex];
        lightboxImg.src = item.src;
        lightboxCaption.innerHTML = `<strong>${item.title}</strong><p>${item.desc}</p>`;
        lightbox.setAttribute('aria-hidden', 'false');
    };

    const closeLightbox = () => {
        lightbox.setAttribute('aria-hidden', 'true');
    };

    const showNextImage = () => {
        let nextIndex = currentGalleryIndex + 1;
        if (nextIndex >= galleryItems.length) nextIndex = 0;
        openLightbox(nextIndex);
    };

    const showPrevImage = () => {
        let prevIndex = currentGalleryIndex - 1;
        if (prevIndex < 0) prevIndex = galleryItems.length - 1;
        openLightbox(prevIndex);
    };

    galleryCards.forEach(card => {
        card.addEventListener('click', () => {
            const index = parseInt(card.getAttribute('data-gallery-index'), 10);
            openLightbox(index);
        });
    });

    if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', closeLightbox);
    if (nextLightboxBtn) nextLightboxBtn.addEventListener('click', showNextImage);
    if (prevLightboxBtn) prevLightboxBtn.addEventListener('click', showPrevImage);

    // Close on click outside content area
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Keyboard controls for Lightbox accessibility
    document.addEventListener('keydown', (e) => {
        if (lightbox && lightbox.getAttribute('aria-hidden') === 'false') {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showNextImage();
            if (e.key === 'ArrowLeft') showPrevImage();
        }
    });


    // ==========================================
    // 5. Dynamic Service Detail Modals
    // ==========================================
    const serviceDetails = {
        rct: {
            title: 'Root Canal Treatment (RCT)',
            desc: 'Our Root Canal Treatment (RCT) is a highly reliable procedure focused on saving a severely infected, tooth-ached, or decaying tooth rather than extracting it. Dr. Charu Anand utilizes micro-endodontic rotary files and advanced anesthetics to ensure a completely pain-free clinic experience. Typically finished in 1 to 2 sessions, we remove the infected nerve pulp, sterilize the root canals, fill them with biocompatible sealer, and protect the structure with a durable crown.'
        },
        extraction: {
            title: 'Surgical & Simple Tooth Extraction',
            desc: 'When a tooth is deeply broken, heavily decayed, or a wisdom tooth is impacted causing painful swelling, extraction becomes necessary. We prioritize patient comfort by using soft-injection local anesthetics to ensure pain-free surgery. Post-extraction, our staff provides customized healing scripts, disposable ice pack guidance, and regular follow-up logs so you recover rapidly without complications.'
        },
        implants: {
            title: 'Premium Dental Implants',
            desc: 'Dental Implants are the gold standard for replacing missing teeth. An implant consists of a titanium screw integrated surgically into your jawbone, acting as a synthetic tooth root. Over this root, we affix a customized porcelain/zirconia crown. Implants look, feel, and function exactly like natural teeth, restoring your natural bite force, speech clarity, and self-confidence permanently.'
        },
        cleaning: {
            title: 'Teeth Cleaning & Scaling',
            desc: 'Regular teeth cleaning and scaling removes sticky plaque and hard tartar deposits that regular brushing cannot reach. Left untreated, tartar causes bleeding gums, bad breath, and periodontitis. We use specialized ultrasonic scalers to gently clean stain build-up and finish with a professional fluoridated polishing treatment for bright teeth and strong gums.'
        },
        cosmetic: {
            title: 'Cosmetic Dentistry & Smile Makeovers',
            desc: 'Enhance your teeth structure, shade, and alignment with our cosmetic smile design options. Services include composite teeth bonding, custom ceramic veneers, diastema gap closure, and high-performance clinic teeth whitening. Walk out with a beautifully symmetric and radiant smile you can confidently share with the world.'
        },
        pediatric: {
            title: 'Gentle Pediatric Dentistry (Kids Care)',
            desc: 'We are committed to making a visit to the dentist a positive, fun memory for children. Dr. Charu Anand is soft-spoken and excels at soothing dental anxiety in kids. We provide specialized cavity protection sealants, decay-preventing fluoride varnishes, primary teeth extractions, and guidance on correct brushing habits to secure a lifetime of healthy smiles.'
        },
        fillings: {
            title: 'Composite Dental Fillings',
            desc: 'Restore minor cavities and chipped front teeth using high-grade, biocompatible composite fillings. Unlike grey silver fillings, composite materials are color-matched precisely to your teeth shades, blending invisibly. They bond directly to the tooth structure, preventing future micro-leakage and decay.'
        },
        emergency: {
            title: 'Emergency Dental Care',
            desc: 'Dental crises wait for no one. We reserve specific daily same-day slots for clinical dental emergencies, including acute toothaches, severe dental abscess swellings, knocked-out teeth from sports accidents, or broken dental caps. Call our clinic hotline at 085279 35777 immediately for expert diagnostic priority.'
        }
    };

    const serviceModal = document.getElementById('serviceModal');
    const modalTitle = document.getElementById('modalServiceTitle');
    const modalDesc = document.getElementById('modalServiceDesc');
    const closeServiceModalBtn = document.getElementById('closeServiceModal');
    const modalBookBtn = document.getElementById('modalBookBtn');

    const openServiceModal = (serviceKey) => {
        const data = serviceDetails[serviceKey];
        if (data && serviceModal) {
            modalTitle.textContent = data.title;
            modalDesc.textContent = data.desc;
            serviceModal.setAttribute('aria-hidden', 'false');
        }
    };

    const closeServiceModal = () => {
        if (serviceModal) serviceModal.setAttribute('aria-hidden', 'true');
    };

    document.querySelectorAll('.btn-text[data-service]').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-service');
            openServiceModal(key);
        });
    });

    if (closeServiceModalBtn) closeServiceModalBtn.addEventListener('click', closeServiceModal);
    if (modalBookBtn) {
        modalBookBtn.addEventListener('click', () => {
            closeServiceModal();
        });
    }

    if (serviceModal) {
        serviceModal.addEventListener('click', (e) => {
            if (e.target === serviceModal) {
                closeServiceModal();
            }
        });
    }


    // ==========================================
    // 6. Appointment Booking Form Validation
    // ==========================================
    const form = document.getElementById('appointmentForm');
    const successBox = document.getElementById('bookingSuccess');

    const fullNameInput = document.getElementById('fullName');
    const phoneInput = document.getElementById('phoneNumber');
    const emailInput = document.getElementById('emailAddress');
    const serviceSelect = document.getElementById('serviceRequired');
    const dateInput = document.getElementById('preferredDate');

    const nameError = document.getElementById('fullNameError');
    const phoneError = document.getElementById('phoneNumberError');
    const emailError = document.getElementById('emailAddressError');
    const serviceError = document.getElementById('serviceError');
    const dateError = document.getElementById('dateError');

    // Prevent past dates selection in input
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email.toLowerCase());
    };

    const validateForm = () => {
        let isValid = true;

        // Name Validation (at least 3 characters)
        if (fullNameInput.value.trim().length < 3) {
            fullNameInput.classList.add('invalid');
            nameError.classList.add('visible');
            isValid = false;
        } else {
            fullNameInput.classList.remove('invalid');
            nameError.classList.remove('visible');
        }

        // Phone Validation (exactly 10 digits)
        const phoneVal = phoneInput.value.replace(/\D/g, '');
        if (phoneVal.length !== 10) {
            phoneInput.classList.add('invalid');
            phoneError.classList.add('visible');
            isValid = false;
        } else {
            phoneInput.classList.remove('invalid');
            phoneError.classList.remove('visible');
        }

        // Email Validation (optional, but must be valid if entered)
        if (emailInput.value.trim() !== '' && !validateEmail(emailInput.value)) {
            emailInput.classList.add('invalid');
            emailError.classList.add('visible');
            isValid = false;
        } else {
            emailInput.classList.remove('invalid');
            emailError.classList.remove('visible');
        }

        // Service Select Validation
        if (serviceSelect.value === '') {
            serviceSelect.classList.add('invalid');
            serviceError.classList.add('visible');
            isValid = false;
        } else {
            serviceSelect.classList.remove('invalid');
            serviceError.classList.remove('visible');
        }

        // Date Validation (must not be empty & must be future/today)
        if (dateInput.value === '') {
            dateInput.classList.add('invalid');
            dateError.classList.add('visible');
            isValid = false;
        } else {
            dateInput.classList.remove('invalid');
            dateError.classList.remove('visible');
        }

        return isValid;
    };

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            if (validateForm()) {
                // Populate success info
                document.getElementById('successName').textContent = fullNameInput.value.trim();
                document.getElementById('successService').textContent = serviceSelect.value;
                document.getElementById('successPhone').textContent = phoneInput.value.trim();
                
                // Format Date for nice display
                const selectedDateObj = new Date(dateInput.value);
                const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
                document.getElementById('successDate').textContent = selectedDateObj.toLocaleDateString('en-US', options);

                // Switch UI states
                form.style.display = 'none';
                successBox.removeAttribute('hidden');
            }
        });
    }

    const closeSuccessBtn = document.getElementById('closeSuccessBtn');
    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', () => {
            successBox.setAttribute('hidden', 'true');
            form.reset();
            form.style.display = 'flex';
        });
    }


    // ==========================================
    // 7. Scroll-Triggered Animations & Counters
    // ==========================================
    const animationElements = document.querySelectorAll('.animate-on-scroll');

    const triggerAnimation = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    };

    const animObserver = new IntersectionObserver(triggerAnimation, {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    animationElements.forEach(el => animObserver.observe(el));

    // Stats Number Increments (Counter Animation)
    const statNums = document.querySelectorAll('.stat-num');
    let countersStarted = false;

    const startCounters = () => {
        statNums.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const speed = 100; // lower is slower, higher is faster
                const increment = Math.ceil(target / speed);

                if (count < target) {
                    counter.innerText = count + increment;
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    const statsSection = document.querySelector('.stats-counter-grid');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersStarted) {
                    startCounters();
                    countersStarted = true;
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
    }


    // ==========================================
    // 8. Sticky Emergency Call Banner
    // ==========================================
    const emergencyBanner = document.getElementById('emergencyBanner');
    const heroSection = document.getElementById('home');

    window.addEventListener('scroll', () => {
        if (!emergencyBanner || !heroSection) return;

        // Show banner on mobile/tablet (width <= 768px) after scrolling past Hero section
        const isMobile = window.innerWidth <= 768;
        const heroHeight = heroSection.offsetHeight;

        if (isMobile && window.scrollY > heroHeight - 100) {
            emergencyBanner.classList.add('visible');
        } else {
            emergencyBanner.classList.remove('visible');
        }
    });


    // ==========================================
    // 9. Scroll to Top Button
    // ==========================================
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    window.addEventListener('scroll', () => {
        if (!scrollTopBtn) return;
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
