document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. DYNAMIC DATA CONFIGURATION ---
    
    // Services Data
    const servicesData = [
        {
            icon: 'fa-code',
            title: 'Desarrollo Web',
            desc: 'Sitios web responsivos, rápidos y modernos utilizando las últimas tecnologías del mercado.'
        },
        {
            icon: 'fa-mobile-alt',
            title: 'Apps Móviles',
            desc: 'Aplicaciones nativas e híbridas para iOS y Android con una experiencia de usuario fluida.'
        },
        {
            icon: 'fa-cogs',
            title: 'Consultoría Técnica',
            desc: 'Auditoría de código, optimización de servidores y arquitectura de software escalable.'
        }
    ];

    // Developer Skills Data
    const skillsData = ['.NET', 'Blazor', 'Laravel','Python', 'Github', 'Docker', 'SQL'];
const skillsData2 = ['React', 'Node.js', 'Angular', 'PostgreSQL', 'AWS', 'Express', 'TypeScript'];

    // Portfolio/Projects Data
    // Portfolio/Projects Data
    const projectsData = [
        {
            title: 'WhatsApp Medical Bot',
            desc: 'Bot inteligente para agendamiento de citas médicas utilizando la API oficial de Meta Cloud y Webhooks.',
            tags: ['Meta Cloud API', 'Python', 'Webhooks'],
            image: '/img/1.png'
        },
        {
            title: 'Fintech Microservices',
            desc: 'Arquitectura orientada a microservicios en .NET para banca, integrando pasarela Niubiz y SOAP Experian.',
            tags: ['.NET Core', 'Angular', 'Microservices'],
            image: '/img/2.png'
        },
        {
            title: 'Clinical Data Suite',
            desc: 'Ecosistema de APIs para consultas SUNAT (FastAPI) y migración automática de registros a Oracle.',
            tags: ['FastAPI', 'Oracle', 'Python'],
            image: '/img/3.png'
        },
        {
            title: 'Smart Patient Calling',
            desc: 'Sistema de llamado de pacientes para televisores en sala de espera con API Text-to-Speech.',
            tags: ['Django', 'Python', 'Multimedia'],
            image: '/img/4.png'
        },
        {
            title: 'Legacy Modernization',
            desc: 'Migración y optimización de sistemas financieros legacy (VB6/VB.NET) a arquitecturas modernas en C#.',
            tags: ['C#', 'Refactoring', 'SQL Server'],
            image: '/img/5.png'
        },
        {
            title: 'Biometric Security',
            desc: 'Sistema de registro y control mediante huella dactilar (ZK9500) e integraciones de pagos Izipay.',
            tags: ['Hardware SDK', '.NET', 'Security'],
            image: '/img/6.png'
        },
{
            title: 'Portales Corporativos y de Pago',
            desc: 'Desarrollo Full Stack de portales de proveedores y gestión de pagos para empresas como Minera Chinalco y UTP. Integración eficiente y segura de APIs.',
            tags: ['Full Stack', 'APIs', 'Frontend Architectures'],
            image: '/img/7.png'
        },
        {
            title: 'ERP & Monitoreo Empresarial',
            desc: 'Implementación y mantenimiento evolutivo del ERP Layher y el Sistema de Monitoreo de Renta para Komatsu Limited, asegurando alta escalabilidad.',
            tags: ['ERP', 'Backend Services', 'Business Logic'],
            image: '/img/8.png'
        },
        {
            title: 'Core Financiero SICMAC',
            desc: 'Desarrollo, integración y mantenimiento de múltiples plataformas financieras (SICMAC, MAYNAS CORE) optimizando procesos operativos e institucionales.',
            tags: ['.NET', 'VB', 'Fintech Core'],
            image: '/img/9.png'
        },
        {
            title: 'Financial Data & Reporting',
            desc: 'Automatización de procesos financieros y creación de reportes operativos utilizando SQL Server Reporting Services (SSRS) para la toma de decisiones.',
            tags: ['SQL Server', 'SSRS', 'Data Automation'],
            image: '/img/10.png'
        },
        {
            title: 'Frontend UI/UX Architecture',
            desc: 'Construcción de interfaces y layouts bajo estrictos criterios de usabilidad, maquetación cross-browser y desarrollo de componentes reutilizables.',
            tags: ['Frontend', 'UI/UX', 'Web Components'],
            image: '/img/11.png'
        }
    ];

    // --- 2. RENDER FUNCTIONS (Injecting Data into HTML) ---

    // Render Services
    const servicesContainer = document.getElementById('services-container');
    servicesData.forEach(service => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.innerHTML = `
            <i class="fas ${service.icon} service-icon"></i>
            <h3>${service.title}</h3>
            <p>${service.desc}</p>
        `;
        servicesContainer.appendChild(card);
    });

    // Render Skills
    const techStackContainer = document.getElementById('tech-stack-container');
    skillsData.forEach(skill => {
        const tag = document.createElement('span');
        tag.className = 'tech-tag';
        tag.innerText = skill;
        techStackContainer.appendChild(tag);
    });

	// Render Skills
    const techStackContainer2 = document.getElementById('tech-stack-container2');
    skillsData2.forEach(skill => {
        const tag2 = document.createElement('span');
        tag2.className = 'tech-tag';
        tag2.innerText = skill;
        techStackContainer2.appendChild(tag2);
    });

    // Render Projects
    const portfolioContainer = document.getElementById('portfolio-container');
    projectsData.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        
        // Creating tags string
        const tagsHtml = project.tags.map(t => `<span style="color:var(--accent-green); font-size:0.7rem; margin-right:5px;">#${t}</span>`).join('');

        card.innerHTML = `
            <div class="project-img">
                <img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="project-content">
                <h4>${project.title}</h4>
                <p>${project.desc}</p>
                <div style="margin-top:10px;">${tagsHtml}</div>
                
            </div>
        `;
        portfolioContainer.appendChild(card);
    });

    // --- 3. UI INTERACTIVITY ---

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // Scroll Animation (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.animate-hidden, .animate-on-scroll');
    hiddenElements.forEach((el) => observer.observe(el));

    // Navbar Background on Scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 1)';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // --- 5. TOAST NOTIFICATIONS ---
    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
        const color = type === 'success' ? 'var(--accent-green)' : '#ff4444';
        
        toast.innerHTML = `
            <i class="fas ${icon}" style="color: ${color}; font-size: 1.2rem;"></i>
            <span>${message}</span>
        `;
        
        container.appendChild(toast);

        // Auto remove after 5 seconds
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, 5000);
    }

    // --- 4. FORM SUBMISSION ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Enviando...';
            btn.disabled = true;

            const payload = {
                nombre: document.getElementById('nombre').value,
                email: document.getElementById('email').value,
                telefono: document.getElementById('telefono').value,
                proyecto: document.getElementById('proyecto').value
            };

            try {
                const response = await fetch('https://api.papaitatec.com/api/EmailUtils/recibir-cotizacion', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (response.ok) {
                    showToast('¡Mensaje enviado! Te contactaremos pronto.', 'success');
                    contactForm.reset();
                } else {
                    showToast('Error al enviar. Inténtalo nuevamente.', 'error');
                }
            } catch (error) {
                console.error('Error:', error);
                showToast('Error de conexión. Verifica tu red.', 'error');
            } finally {
                btn.innerText = originalText;
                btn.disabled = false;
            }
        });
    }
});