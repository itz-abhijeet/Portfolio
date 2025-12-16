document.addEventListener('DOMContentLoaded', () => {
    // 1. Animation Observer for scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Special handling for horizontal timeline
                if (entry.target.classList.contains('horizontal-timeline')) {
                    const timelineCards = entry.target.querySelectorAll('.timeline-card');
                    timelineCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('animate');
                        }, index * 200);
                    });
                }
                
                // Special handling for project cards
                if (entry.target.classList.contains('projects')) {
                    const projectCards = entry.target.querySelectorAll('.project');
                    projectCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('animate');
                        }, index * 150);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.about-content, .about-skills, .section-header, .horizontal-timeline, .timeline-card, .project-title, .projects, .contact-title, .social');
    animateElements.forEach(el => observer.observe(el));

    // 2. Mobile Menu Toggle Logic
    const menuIcon = document.querySelector('.menu_icon');
    const navbar = document.querySelector('.navbar');
    const body = document.body;

    if (menuIcon && navbar) {
        // Function to toggle the mobile navigation menu
        menuIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            navbar.classList.toggle('active');
            menuIcon.classList.toggle('active');
            
            menuIcon.innerHTML = navbar.classList.contains('active') 
                ? '<i class="fa fa-times"></i>' 
                : '<i class="fa fa-bars"></i>';
            
            // Prevent body scroll when menu is open
            if (navbar.classList.contains('active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = 'auto';
            }
        });

        // Function to close the menu when a link is clicked
        document.querySelectorAll('.navbar a').forEach(link => {
            link.addEventListener('click', () => {
                if (navbar.classList.contains('active')) {
                    navbar.classList.remove('active');
                    menuIcon.classList.remove('active');
                    menuIcon.innerHTML = '<i class="fa fa-bars"></i>';
                    body.style.overflow = 'auto';
                }
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navbar.classList.contains('active') && 
                !navbar.contains(e.target) && 
                !menuIcon.contains(e.target)) {
                navbar.classList.remove('active');
                menuIcon.classList.remove('active');
                menuIcon.innerHTML = '<i class="fa fa-bars"></i>';
                body.style.overflow = 'auto';
            }
        });

        // Close menu on window resize if it's open
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && navbar.classList.contains('active')) {
                navbar.classList.remove('active');
                menuIcon.classList.remove('active');
                menuIcon.innerHTML = '<i class="fa fa-bars"></i>';
                body.style.overflow = 'auto';
            }
        });
    }

    // 2. Add 'sticky' class logic to header (Optional but good practice)
    const headerArea = document.querySelector('.header-area');
    
    // Check if ScrollReveal is loaded before trying to use it (optional, 
    // but ensures the script doesn't break if a CDN fails)
    if (headerArea) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 0) {
                headerArea.classList.add('sticky');
            } else {
                headerArea.classList.remove('sticky');
            }
        });
    }

    // 3. Highlight active link based on scroll position (Optional, but adds polish)
    const sections = document.querySelectorAll('section, .FirstElement'); // Use .FirstElement for Home
    const navLinks = document.querySelectorAll('.navbar a');

    function highlightActiveLink() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;

            // Use a scroll offset (e.g., -150px) to activate the link slightly earlier
            if (scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', highlightActiveLink);
    highlightActiveLink(); // Call on load to set the initial active link

    // 4. Typing animation for the main heading
    const mainHeading = document.querySelector('.profile-text h1');
    if (mainHeading) {
        const text = mainHeading.textContent;
        mainHeading.textContent = '';
        mainHeading.style.borderRight = '2px solid #64c8ff';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                mainHeading.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // Remove cursor after typing is complete
                setTimeout(() => {
                    mainHeading.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        // Start typing animation after initial delay
        setTimeout(typeWriter, 1000);
    }

    // 5. Parallax effect for background elements
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.about-area::before, .education-content::before, .project-content::before');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // 6. Profile photo - static animation (no bouncing)
    const profilePhoto = document.querySelector('.profile-photo');
    if (profilePhoto) {
        // Keep only the initial fade-in animation, no bouncing
        profilePhoto.style.animation = 'fadeInRight 1s ease-out 0.3s both';
    }

    // 7. Add smooth reveal animation for navigation links
    const navigationLinks = document.querySelectorAll('.navbar li');
    navigationLinks.forEach((link, index) => {
        link.style.opacity = '0';
        link.style.transform = 'translateY(-20px)';
        link.style.transition = 'all 0.5s ease';
        
        setTimeout(() => {
            link.style.opacity = '1';
            link.style.transform = 'translateY(0)';
        }, 200 + (index * 100));
    });

    // 8. Floating tech icons interactions
    const techIcons = document.querySelectorAll('.tech-icon');
    
    // Add random movement to icons
    techIcons.forEach((icon, index) => {
        // Random initial delay
        icon.style.animationDelay = `${Math.random() * 5}s`;
        
        // Add hover effect that makes nearby icons glow
        icon.addEventListener('mouseenter', () => {
            techIcons.forEach((otherIcon, otherIndex) => {
                if (Math.abs(index - otherIndex) <= 2) {
                    otherIcon.style.opacity = '0.4';
                    otherIcon.style.transform = 'scale(1.3)';
                }
            });
        });
        
        icon.addEventListener('mouseleave', () => {
            techIcons.forEach(otherIcon => {
                otherIcon.style.opacity = '0.1';
                otherIcon.style.transform = 'scale(1)';
            });
        });
    });

    // 9. Dynamic tech icon movement based on scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        techIcons.forEach((icon, index) => {
            const speed = (index % 3 + 1) * 0.3;
            icon.style.transform = `translateY(${rate * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    });

    // 10. Periodic tech icon highlight
    setInterval(() => {
        const randomIcon = techIcons[Math.floor(Math.random() * techIcons.length)];
        randomIcon.style.opacity = '0.6';
        randomIcon.style.transform = 'scale(1.5)';
        
        setTimeout(() => {
            randomIcon.style.opacity = '0.1';
            randomIcon.style.transform = 'scale(1)';
        }, 2000);
    }, 3000);
});