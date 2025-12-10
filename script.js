// Get the navigation bar element
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');

// Add scroll event listener
window.addEventListener('scroll', () => {
    // Add/remove 'scrolled' class based on scroll position
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Update active section in navigation
    updateActiveSection();
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Get the target section id from the href attribute
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // Scroll to the target section smoothly
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
            
            // Update active class on navigation links
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            link.classList.add('active');
        }
    });
    
    // Add hover effect
    link.addEventListener('mouseenter', () => {
        link.style.transform = 'translateY(-2px)';
    });
    
    link.addEventListener('mouseleave', () => {
        link.style.transform = 'translateY(0)';
    });
});

// Function to update the active section in navigation
function updateActiveSection() {
    const scrollPosition = window.scrollY + 100; // Adding offset for better UX
    
    // Loop through each section
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            // Remove active class from all links
            navLinks.forEach(link => link.classList.remove('active'));
            
            // Add active class to the corresponding navigation link
            const activeLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

// Initialize the active section on page load
document.addEventListener('DOMContentLoaded', () => {
    // Add scrolled class if page is not at the top
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }
    
    // Set the first link as active by default
    if (navLinks.length > 0) {
        navLinks[0].classList.add('active');
    }
    
    // Add click event for mobile menu toggle (if needed)
    const mobileMenuToggle = document.createElement('div');
    mobileMenuToggle.className = 'mobile-menu-toggle';
    mobileMenuToggle.innerHTML = '☰';
    navbar.insertBefore(mobileMenuToggle, navbar.firstChild);
    
    mobileMenuToggle.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.toggle('active');
    });
});
