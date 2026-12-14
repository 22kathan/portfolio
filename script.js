document.addEventListener('DOMContentLoaded', () => {

    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    const allNavLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    const navOverlay = document.getElementById('navOverlay');
    if (mobileToggle && navLinks) {
        const toggleMenu = () => {
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('open');
            if (navOverlay) navOverlay.classList.toggle('active');
        };

        mobileToggle.addEventListener('click', toggleMenu);

        if (navOverlay) {
            navOverlay.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks.classList.remove('open');
                navOverlay.classList.remove('active');
            });
        }

        // Close on link click
        allNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks.classList.remove('open');
                if (navOverlay) navOverlay.classList.remove('active');
            });
        });
    }

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        }

        // Active link tracking
        let current = '';
        document.querySelectorAll('.section').forEach(section => {
            if (window.scrollY >= section.offsetTop - 200) {
                current = section.getAttribute('id');
            }
        });

        allNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Hero text rotator
    const heroTitle = document.getElementById('heroTitle');
    if (heroTitle) {
        const titles = [
            "Engineering the <span class='highlight'>Future</span><br>of AI & Data.",
            "Building <span class='highlight'>Intelligent</span><br>Machine Learning Systems.",
            "Architecting <span class='highlight'>Scalable</span><br>Data Solutions.",
            "Designing <span class='highlight'>Premium</span><br>Web Experiences."
        ];
        let i = 0;
        heroTitle.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        setInterval(() => {
            i = (i + 1) % titles.length;
            heroTitle.style.opacity = '0';
            heroTitle.style.transform = 'translateY(15px)';
            setTimeout(() => {
                heroTitle.innerHTML = titles[i];
                heroTitle.style.opacity = '1';
                heroTitle.style.transform = 'translateY(0)';
            }, 400);
        }, 2000);
    }

    // Scroll animations
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
    } else {
        document.querySelectorAll('[data-animate]').forEach(el => el.classList.add('visible'));
    }

    // Particle canvas
    const canvas = document.getElementById('bgCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let w = canvas.width = window.innerWidth, h = canvas.height = window.innerHeight;
        const isMobile = window.innerWidth <= 768;
        const count = isMobile ? 30 : 80;
        let mouse = { x: null, y: null };

        window.addEventListener('resize', () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; });
        window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
        window.addEventListener('mouseout', () => { mouse.x = mouse.y = null; });

        class P {
            constructor() { this.x = Math.random()*w; this.y = Math.random()*h; this.vx = (Math.random()-0.5); this.vy = (Math.random()-0.5); this.s = Math.random()*2+1; }
            update() {
                this.x += this.vx; this.y += this.vy;
                if (this.x < 0 || this.x > w) this.vx *= -1;
                if (this.y < 0 || this.y > h) this.vy *= -1;
                if (mouse.x && mouse.y) { let dx=mouse.x-this.x, dy=mouse.y-this.y; if (Math.sqrt(dx*dx+dy*dy)<150) { this.x-=dx*0.02; this.y-=dy*0.02; }}
            }
            draw() { ctx.beginPath(); ctx.arc(this.x,this.y,this.s,0,Math.PI*2); ctx.fillStyle='rgba(0,255,204,0.4)'; ctx.fill(); }
        }

        const ps = Array.from({length:count}, () => new P());
        (function loop() {
            ctx.clearRect(0,0,w,h);
            ps.forEach((p,i) => { p.update(); p.draw(); for (let j=i+1;j<ps.length;j++) { let dx=p.x-ps[j].x, dy=p.y-ps[j].y, d=Math.sqrt(dx*dx+dy*dy); if(d<150){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(ps[j].x,ps[j].y);ctx.strokeStyle=`rgba(0,255,204,${(1-d/150)*0.25})`;ctx.lineWidth=1;ctx.stroke();}}});
            requestAnimationFrame(loop);
        })();
    }

    // Contact form
    const form = document.getElementById('contactForm');
    const btn = document.getElementById('formSubmit');
    if (form && btn) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const orig = btn.innerHTML;
            btn.innerHTML = 'Sending...'; btn.disabled = true;
            fetch('https://api.web3forms.com/submit', {
                method: 'POST', headers: {'Content-Type':'application/json',Accept:'application/json'},
                body: JSON.stringify(Object.fromEntries(new FormData(form)))
            })
            .then(r => { btn.innerHTML = r.status===200 ? (form.reset(),'Message Sent!') : 'Error'; })
            .catch(() => { btn.innerHTML = 'Error'; })
            .finally(() => { setTimeout(() => { btn.innerHTML = orig; btn.disabled = false; }, 3000); });
        });
    }

    // Tech Stack Filter Logic
    const filterButtons = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-category-card');

    if (filterButtons.length > 0 && skillCards.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                skillCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    }

    // 3D skill card hover
    document.querySelectorAll('.skill-category-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect(), x = e.clientX-r.left, y = e.clientY-r.top;
            card.style.setProperty('--mouse-x', x+'px');
            card.style.setProperty('--mouse-y', y+'px');
            card.style.setProperty('--rotate-x', ((y-r.height/2)/r.height*-10)+'deg');
            card.style.setProperty('--rotate-y', ((x-r.width/2)/r.width*10)+'deg');
        });
        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--rotate-x','0deg');
            card.style.setProperty('--rotate-y','0deg');
        });
    });

    // ══════════════════════════════════════
    // VAJRA-CORE SIH 2026 MODAL & PPT DECK
    // ══════════════════════════════════════
    const vajraModal = document.getElementById('vajraModal');
    const closeVajraBtn = document.getElementById('closeVajraModal');
    const vajraTabButtons = document.querySelectorAll('[data-vajra-tab]');
    const vajraTabPanels = document.querySelectorAll('.modal-tab-panel');
    const openVajraTriggers = document.querySelectorAll('[data-open-vajra]');

    const activateVajraTab = (tabName) => {
        vajraTabButtons.forEach(b => b.classList.toggle('active', b.getAttribute('data-vajra-tab') === tabName));
        vajraTabPanels.forEach(p => p.classList.toggle('active', p.id === `vajra-panel-${tabName}`));
    };

    const openVajraModal = (initialTab = 'working') => {
        if (!vajraModal) return;
        activateVajraTab(initialTab);
        vajraModal.classList.add('open');
        vajraModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeVajraModal = () => {
        if (!vajraModal) return;
        vajraModal.classList.remove('open');
        vajraModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    openVajraTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            openVajraModal(trigger.getAttribute('data-open-vajra') || 'working');
        });
    });

    if (closeVajraBtn) closeVajraBtn.addEventListener('click', closeVajraModal);

    if (vajraModal) {
        vajraModal.addEventListener('click', (e) => {
            if (e.target === vajraModal) closeVajraModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && vajraModal && vajraModal.classList.contains('open')) {
            closeVajraModal();
        }
    });

    vajraTabButtons.forEach(tabBtn => {
        tabBtn.addEventListener('click', () => {
            activateVajraTab(tabBtn.getAttribute('data-vajra-tab'));
        });
    });

    // Interactive 6-Slide PPT Viewer
    const pptSlides = [
        {
            tag: 'Slide 1 • Smart India Hackathon 2026',
            title: 'VAJRA-CORE — Problem Statement Overview',
            points: [
                '<strong>Problem Statement ID:</strong> 26149 (Software)',
                '<strong>Title:</strong> Design and Development of an Integrated Secure Data Erasure and Advanced File Recovery Tool for Digital Forensics and Data Sanitization',
                '<strong>Theme:</strong> Blockchain & Cybersecurity / Defense & National Security'
            ],
            image: 'vajra-core/vajra_dashboard_mockup.png',
            alt: 'VAJRA-CORE Tactical Dashboard Overview'
        },
        {
            tag: 'Slide 2 • Problem Statement',
            title: 'Critical Forensic & Sanitization Gaps',
            points: [
                '<strong>Classified Data Spillage:</strong> Decommissioned government/defense drives leak data after superficial OS-level quick formatting.',
                '<strong>Residual Sector Retention:</strong> Standard formatters clear index pointers, leaving 100% of raw bitstreams extractable.',
                '<strong>Cluster Slack & NTFS ADS:</strong> Hidden slack space and Alternate Data Streams harbor intact evidence bypassing traditional wiping.',
                '<strong>No Dual-Carve Validation:</strong> Legacy wipers lack integrated carving to prove non-recoverability on the same media.',
                '<strong>Court Admissibility Gap:</strong> Plaintext text logs fail Section 65B Indian Evidence Act standards.'
            ],
            image: null
        },
        {
            tag: 'Slide 3 • Proposed Solution & Architecture',
            title: '3-Layer Defense Architecture',
            points: [
                '<strong>Multi-Threaded DMA Pipeline:</strong> Streams physical sectors into a 128MB RAM ring buffer at hardware line rate.',
                '<strong>Standards-Compliant Sanitizer:</strong> NIST SP 800-88 Rev. 1 (Clear/Purge), DoD 5220.22-M (3/7-Pass), and Gutmann (35-Pass).',
                '<strong>Deleted-Only Residual Carving:</strong> Live file tree diffing isolates unallocated deleted artifacts (JPEG state-machine, SQLite page math, PDF xref).',
                '<strong>Cryptographic Merkle Blockchain:</strong> Mines tamper-evident SHA-256 blocks for Section 65B court certification.'
            ],
            image: 'vajra-core/vajra_architecture_diagram.png',
            alt: 'VAJRA-CORE System Architecture Diagram'
        },
        {
            tag: 'Slide 4 • How Our Solution Works',
            title: '5-Stage End-to-End Execution Flow',
            points: [
                '<strong>1. Hardware Target Discovery:</strong> Detects physical disks, USBs, and raw images while locking out host boot partition C:\\.',
                '<strong>2. DMA In-Memory Processing:</strong> Streams raw sectors into a 128MB circular RAM ring buffer (32MB prefetch).',
                '<strong>3. Dual-Mode Sanitization & Carving:</strong> Wipes via NIST SP 800-88 or performs structure-aware deep carving.',
                '<strong>4. Real-Time Telemetry:</strong> Live 500-cluster heatmap, 16-byte hex inspector, and Shannon entropy meter.',
                '<strong>5. Cryptographic Minting:</strong> Computes post-wipe SHA-256 hashes and mints a Section 65B blockchain certificate.'
            ],
            image: 'vajra-core/vajra_ui_screenshot.png',
            alt: 'VAJRA-CORE Live Drive Sanitizer Interface'
        },
        {
            tag: 'Slide 5 • Performance Benchmarks & Comparison',
            title: 'The Self-Validating Zero-Residue Loop',
            points: [
                '<strong>1. Pre-Carve → 2. NIST Purge → 3. Entropy H(X)=0.0000 → 4. Cross-Carve (0 bytes found) → 5. Merkle Block.</strong>',
                '<strong>Speed:</strong> 32MB DMA RAM Prefetch vs slow random disk seeks in legacy tools.',
                '<strong>Validation:</strong> Attacks its own wipe with its own military carver to prove zero residual bytes.',
                '<strong>Coverage:</strong> Eradicates 4KB cluster slack and NTFS ADS streams while filtering live vs deleted files.'
            ],
            image: 'vajra-core/vajra_cross_verification_diagram.png',
            alt: 'VAJRA-CORE Self-Validating Loop'
        },
        {
            tag: 'Slide 6 • Future Scope & Defense Impact',
            title: 'National Security & Field Deployment Roadmap',
            points: [
                '<strong>Hardware Dongle Appliance:</strong> Portable FPGA / Raspberry Pi appliance for air-gapped field deployment.',
                '<strong>AI-Driven Heuristic Analysis:</strong> Neural models for predictive carving of fragmented/encrypted residual clusters.',
                '<strong>Inter-Agency Blockchain Federation:</strong> Cross-verifying sanitization certificates across defense & intelligence.',
                '<strong>Sovereign Defense Cloud:</strong> Automated sync with national forensic repositories (CBI, NIA, NTRO).',
                '<strong>E-Waste Reduction:</strong> Safe redeployment of enterprise storage media without physical shredding.'
            ],
            image: 'vajra-core/vajra_certificate_mockup.png',
            alt: 'Section 65B Court-Admissible Sanitization Certificate'
        }
    ];

    const pptStage = document.getElementById('pptStage');
    const pptCounter = document.getElementById('pptSlideCounter');
    const pptPrevBtn = document.getElementById('pptPrevBtn');
    const pptNextBtn = document.getElementById('pptNextBtn');
    let currentSlideIdx = 0;

    const renderSlide = (idx) => {
        if (!pptStage || !pptCounter) return;
        currentSlideIdx = Math.max(0, Math.min(idx, pptSlides.length - 1));
        const slide = pptSlides[currentSlideIdx];
        const pointsHtml = slide.points.map(pt => `<li>${pt}</li>`).join('');
        const mediaHtml = slide.image
            ? `<div class="ppt-slide-media"><img src="${slide.image}" alt="${slide.alt || slide.title}"></div>`
            : '';

        pptStage.innerHTML = `
            <div class="ppt-slide-card ${slide.image ? '' : 'single-col'}">
                <div>
                    <div class="ppt-slide-tag">${slide.tag}</div>
                    <h3 class="ppt-slide-title">${slide.title}</h3>
                    <ul class="ppt-slide-points">${pointsHtml}</ul>
                </div>
                ${mediaHtml}
            </div>
        `;
        pptCounter.textContent = `Slide ${currentSlideIdx + 1} / ${pptSlides.length}`;
        if (pptPrevBtn) pptPrevBtn.disabled = currentSlideIdx === 0;
        if (pptNextBtn) pptNextBtn.disabled = currentSlideIdx === pptSlides.length - 1;
    };

    if (pptPrevBtn) pptPrevBtn.addEventListener('click', () => renderSlide(currentSlideIdx - 1));
    if (pptNextBtn) pptNextBtn.addEventListener('click', () => renderSlide(currentSlideIdx + 1));
    renderSlide(0);
});
