document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Resilient Preloader Fade-out
    try {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            // Fade out preloader after DOM is ready + delay
            const hidePreloader = () => {
                preloader.classList.add('loaded');
            };
            
            // Hide after a brief delay so the loader bar animation looks good
            setTimeout(hidePreloader, 1500);
            
            // Fallback in case loading is delayed
            window.addEventListener('load', hidePreloader);
            setTimeout(hidePreloader, 3000);
        }
    } catch (err) {
        console.warn("Preloader error:", err);
    }

    // 2. Page Exit Transitions (Cinematic Curtain)
    try {
        const transitionOverlay = document.querySelector('.page-transition-overlay');
        if (transitionOverlay) {
            // Fade out overlay on load
            setTimeout(() => {
                transitionOverlay.classList.add('loaded');
            }, 500);
        }

        // Intercept clicks on links for smooth page exit transitions
        document.querySelectorAll('a').forEach(link => {
            const href = link.getAttribute('href');
            const target = link.getAttribute('target');
            
            if (href && !href.startsWith('#') && target !== '_blank' && !href.startsWith('tel:') && !href.startsWith('mailto:') && !href.startsWith('https://wa.me')) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (transitionOverlay) {
                        transitionOverlay.classList.remove('loaded');
                        setTimeout(() => {
                            window.location.href = href;
                        }, 700);
                    } else {
                        window.location.href = href;
                    }
                });
            }
        });
    } catch (err) {
        console.warn("Transitions error:", err);
    }

    // 3. Custom Cursor (Desktop Only)
    try {
        const cursor = document.querySelector('.custom-cursor');
        const cursorFollower = document.querySelector('.custom-cursor-follower');
        
        if (cursor && cursorFollower) {
            let mouseX = 0, mouseY = 0;
            let followerX = 0, followerY = 0;
            
            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                
                cursor.style.left = mouseX + 'px';
                cursor.style.top = mouseY + 'px';
            });
            
            const updateFollower = () => {
                const ease = 0.15;
                followerX += (mouseX - followerX) * ease;
                followerY += (mouseY - followerY) * ease;
                
                cursorFollower.style.left = followerX + 'px';
                cursorFollower.style.top = followerY + 'px';
                
                requestAnimationFrame(updateFollower);
            };
            updateFollower();

            // Hover states for cursor
            const hoverTargets = 'a, button, .filter-btn, .faq-question, input, select, textarea, .film-video-card, .mosaic-item';
            document.querySelectorAll(hoverTargets).forEach(target => {
                target.addEventListener('mouseenter', () => {
                    cursor.classList.add('hovered');
                    cursorFollower.classList.add('hovered');
                });
                target.addEventListener('mouseleave', () => {
                    cursor.classList.remove('hovered');
                    cursorFollower.classList.remove('hovered');
                });
            });
        }
    } catch (err) {
        console.warn("Cursor error:", err);
    }

    // 4. Navbar Scrolled Classes
    try {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            const handleScroll = () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            };
            window.addEventListener('scroll', handleScroll);
            handleScroll(); // Run initially
        }
    } catch (err) {
        console.warn("Navbar scroll error:", err);
    }

    // 5. Mobile Menu Hamburger toggle
    try {
        const toggleBtn = document.querySelector('.nav-toggle');
        const mobileNav = document.querySelector('.mobile-nav');
        
        if (toggleBtn && mobileNav) {
            toggleBtn.addEventListener('click', () => {
                const isActive = mobileNav.classList.toggle('active');
                toggleBtn.innerHTML = isActive ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
            });

            mobileNav.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    mobileNav.classList.remove('active');
                    toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
                });
            });
        }
    } catch (err) {
        console.warn("Mobile menu error:", err);
    }

    // 6. Ken Burns Hero Slider Loop
    try {
        const slides = document.querySelectorAll('.hero-slide');
        const dots = document.querySelectorAll('.indicator-dot');
        if (slides.length > 0) {
            let currentSlide = 0;
            const slideInterval = 5000;
            let slideTimer;

            const updateSlides = (index) => {
                slides[currentSlide].classList.remove('active');
                if (dots.length > 0 && dots[currentSlide]) {
                    dots[currentSlide].classList.remove('active');
                }
                
                currentSlide = index;
                
                slides[currentSlide].classList.add('active');
                if (dots.length > 0 && dots[currentSlide]) {
                    dots[currentSlide].classList.add('active');
                }
            };
            
            const nextSlide = () => {
                const nextIndex = (currentSlide + 1) % slides.length;
                updateSlides(nextIndex);
            };
            
            const startSlider = () => {
                slideTimer = setInterval(nextSlide, slideInterval);
            };
            
            const resetSliderTimer = () => {
                clearInterval(slideTimer);
                startSlider();
            };

            startSlider();

            // Click events on dots
            if (dots.length > 0) {
                dots.forEach((dot, index) => {
                    dot.addEventListener('click', () => {
                        updateSlides(index);
                        resetSliderTimer();
                    });
                });
            }
        }
    } catch (err) {
        console.warn("Hero slider error:", err);
    }

    // 7. Text Ticker Loop Animation
    try {
        const ticker = document.querySelector('.ticker');
        if (ticker) {
            const tickerContent = ticker.innerHTML;
            ticker.innerHTML = tickerContent + tickerContent + tickerContent;
            
            let tickerPos = 0;
            const animateTicker = () => {
                tickerPos -= 1;
                if (tickerPos <= -ticker.firstElementChild.offsetWidth * 3) {
                    tickerPos = 0;
                }
                ticker.style.transform = `translateX(${tickerPos}px)`;
                requestAnimationFrame(animateTicker);
            };
            animateTicker();
        }
    } catch (err) {
        console.warn("Ticker error:", err);
    }

    // 8. Portfolio Categories Filter
    try {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const portfolioItems = document.querySelectorAll('.portfolio-page-grid .portfolio-item');
        
        if (filterButtons.length > 0 && portfolioItems.length > 0) {
            filterButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterButtons.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    
                    const filterValue = btn.getAttribute('data-filter');
                    
                    portfolioItems.forEach(item => {
                        const itemCat = item.getAttribute('data-category');
                        if (filterValue === 'all' || itemCat === filterValue) {
                            item.classList.remove('hidden');
                        } else {
                            item.classList.add('hidden');
                        }
                    });
                });
            });
        }
    } catch (err) {
        console.warn("Categories filter error:", err);
    }

    // 9. Testimonials Swiper Init
    try {
        if (typeof Swiper !== 'undefined' && document.querySelector('.testimonial-container')) {
            const testimonialSwiper = new Swiper('.testimonial-container', {
                slidesPerView: 1,
                spaceBetween: 50,
                loop: true,
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                },
                navigation: {
                    nextEl: '.swiper-next',
                    prevEl: '.swiper-prev',
                },
            });
        }
    } catch (err) {
        console.warn("Swiper testimonials error:", err);
    }

    // 10. FAQ Accordion
    try {
        const faqItems = document.querySelectorAll('.faq-item');
        if (faqItems.length > 0) {
            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question');
                if (question) {
                    question.addEventListener('click', () => {
                        faqItems.forEach(i => {
                            if (i !== item) {
                                i.classList.remove('active');
                            }
                        });
                        item.classList.toggle('active');
                    });
                }
            });
        }
    } catch (err) {
        console.warn("FAQ error:", err);
    }

    // 11. Video Modals for Cinematic Reels
    try {
        const playButtons = document.querySelectorAll('.film-play-btn');
        const videoModal = document.querySelector('.video-modal');
        const videoModalClose = document.querySelector('.video-modal-close');
        const videoIframe = document.querySelector('.video-iframe');

        if (playButtons.length > 0 && videoModal && videoIframe && videoModalClose) {
            playButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const videoUrl = btn.getAttribute('data-video');
                    let embedUrl = videoUrl;
                    if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) {
                        const videoId = videoUrl.split('/').pop().split('?')[0];
                        embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
                    } else if (videoUrl.includes('vimeo.com')) {
                        const videoId = videoUrl.split('/').pop();
                        embedUrl = `https://player.vimeo.com/video/${videoId}?autoplay=1`;
                    }
                    
                    videoIframe.src = embedUrl;
                    videoModal.classList.add('active');
                });
            });

            const closeModal = () => {
                videoModal.classList.remove('active');
                videoIframe.src = '';
            };

            videoModalClose.addEventListener('click', closeModal);
            videoModal.addEventListener('click', (e) => {
                if (e.target === videoModal) {
                    closeModal();
                }
            });
        }
    } catch (err) {
        console.warn("Video modal error:", err);
    }

    // 12. Intersection Observer for Scroll Reveals
    try {
        const reveals = document.querySelectorAll('.reveal');
        
        // Auto-assign stagger indexes in grids
        document.querySelectorAll('.portfolio-grid, .services-grid, .pricing-grid, .instagram-grid').forEach(grid => {
            Array.from(grid.children).forEach((child, index) => {
                child.classList.add('reveal');
                child.style.setProperty('--stagger-index', index);
            });
        });

        if (reveals.length > 0 || document.querySelectorAll('.reveal').length > 0) {
            const revealOptions = {
                threshold: 0.05,
                rootMargin: "0px 0px -20px 0px"
            };

            const revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        observer.unobserve(entry.target);
                    }
                });
            }, revealOptions);

            document.querySelectorAll('.reveal').forEach(el => {
                revealObserver.observe(el);
            });
        }
    } catch (err) {
        console.warn("Scroll reveal error:", err);
    }

    // 13. Lead Booking Form Submission
    try {
        const bookingForm = document.getElementById('bookingForm');
        const formSuccess = document.getElementById('formSuccess');
        
        if (bookingForm) {
            bookingForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const submitBtn = bookingForm.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparing...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    const name = document.getElementById('name').value;
                    const email = document.getElementById('email').value;
                    const phone = document.getElementById('phone').value;
                    const service = document.getElementById('service').value;
                    const date = document.getElementById('date').value;
                    const details = document.getElementById('details').value;
                    
                    // Fallback check for location input if present (on contact page)
                    const locationEl = document.getElementById('location');
                    const location = locationEl ? locationEl.value : 'Bangalore';

                    const waPhone = '919620638589';
                    const messageText = `Hi Daivnnagruha Studio, I would like to make a booking inquiry:\n\n` + 
                                        `*Name:* ${name}\n` +
                                        `*Email:* ${email}\n` +
                                        `*Phone:* ${phone}\n` +
                                        `*Service:* ${service}\n` +
                                        `*Date:* ${date}\n` +
                                        `*Location:* ${location}\n` +
                                        `*Additional Details:* ${details || 'None'}`;
                    
                    if (formSuccess) {
                        formSuccess.classList.remove('hidden');
                        formSuccess.style.opacity = '0';
                        setTimeout(() => {
                            formSuccess.style.opacity = '1';
                        }, 50);
                    }

                    const waUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(messageText)}`;
                    window.open(waUrl, '_blank');

                    bookingForm.reset();
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;

                    setTimeout(() => {
                        if (formSuccess) {
                            formSuccess.style.opacity = '0';
                            setTimeout(() => {
                                formSuccess.classList.add('hidden');
                            }, 500);
                        }
                    }, 6000);

                }, 800);
            });
        }
    } catch (err) {
        console.warn("Booking form error:", err);
    }

    // 14. Lightbox Modal handler with Slider support
    try {
        const lightboxModal = document.getElementById('lightboxModal');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxCaption = document.getElementById('lightboxCaption');
        const lightboxClose = document.querySelector('.lightbox-close');
        const lightboxPrev = document.getElementById('lightboxPrev');
        const lightboxNext = document.getElementById('lightboxNext');

        if (lightboxModal && lightboxImg && lightboxClose) {
            let activeImages = [];
            let currentIndex = 0;

            const updateLightbox = () => {
                if (activeImages.length > 0) {
                    const currentItem = activeImages[currentIndex];
                    lightboxImg.src = currentItem.src;
                    lightboxCaption.textContent = currentItem.alt || "";
                }
            };

            const openLightbox = (itemsList, clickedItem) => {
                activeImages = [];
                itemsList.forEach((item, index) => {
                    const img = item.querySelector('img');
                    if (img) {
                        activeImages.push({
                            src: img.src,
                            alt: img.getAttribute('alt') || ""
                        });
                        if (item === clickedItem) {
                            currentIndex = index;
                        }
                    }
                });
                updateLightbox();
                lightboxModal.classList.add('active');
            };

            // Attach click handlers to signature mosaic gallery (Home page)
            const mosaicItems = document.querySelectorAll('.signature-mosaic .mosaic-item');
            if (mosaicItems.length > 0) {
                mosaicItems.forEach(item => {
                    item.addEventListener('click', () => {
                        openLightbox(Array.from(mosaicItems), item);
                    });
                });
            }

            // Attach click handlers to portfolio items (Portfolio page)
            const portfolioItems = document.querySelectorAll('.portfolio-page-grid .portfolio-item');
            if (portfolioItems.length > 0) {
                portfolioItems.forEach(item => {
                    item.addEventListener('click', () => {
                        const visibleItems = Array.from(portfolioItems).filter(el => !el.classList.contains('hidden'));
                        openLightbox(visibleItems, item);
                    });
                });
            }

            const nextImage = (e) => {
                if (e) e.stopPropagation();
                if (activeImages.length > 0) {
                    currentIndex = (currentIndex + 1) % activeImages.length;
                    updateLightbox();
                }
            };

            const prevImage = (e) => {
                if (e) e.stopPropagation();
                if (activeImages.length > 0) {
                    currentIndex = (currentIndex - 1 + activeImages.length) % activeImages.length;
                    updateLightbox();
                }
            };

            if (lightboxNext) lightboxNext.addEventListener('click', nextImage);
            if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);

            const closeLightbox = () => {
                lightboxModal.classList.remove('active');
            };

            lightboxClose.addEventListener('click', closeLightbox);
            lightboxModal.addEventListener('click', (e) => {
                if (e.target === lightboxModal || e.target === lightboxImg || e.target.id === "lightboxImg") {
                    closeLightbox();
                }
            });

            // Keyboard navigation support
            document.addEventListener('keydown', (e) => {
                if (lightboxModal.classList.contains('active')) {
                    if (e.key === 'Escape') closeLightbox();
                    if (e.key === 'ArrowRight') nextImage();
                    if (e.key === 'ArrowLeft') prevImage();
                }
            });
        }
    } catch (err) {
        console.warn("Lightbox error:", err);
    }

    // 15. Set Current Year in Footer
    try {
        const currentYearSpan = document.getElementById('currentYear');
        if (currentYearSpan) {
            currentYearSpan.textContent = new Date().getFullYear();
        }
    } catch (err) {
        console.warn("Footer year error:", err);
    }

    // 16. Dynamic Film Grain Overlay Injection
    try {
        const grain = document.createElement('div');
        grain.className = 'grain-overlay';
        document.body.appendChild(grain);
    } catch (err) {
        console.warn("Grain overlay error:", err);
    }

    // 17. Hero Parallax Scroll
    try {
        const heroSlider = document.querySelector('.hero-slider');
        if (heroSlider) {
            window.addEventListener('scroll', () => {
                const scrolled = window.scrollY;
                heroSlider.style.transform = 'translate3d(0, ' + (scrolled * 0.4) + 'px, 0)';
            });
        }
    } catch (err) {
        console.warn("Hero parallax error:", err);
    }
});
