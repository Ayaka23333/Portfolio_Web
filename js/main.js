// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 导航栏滚动效果
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Contact Modal Logic
const contactModal = document.getElementById('contact-modal');
const contactLink = document.querySelector('a[href="#contact"]');
const closeModal = document.querySelector('.close-modal');

// Open modal function
function openContactModal() {
    if (contactModal) {
        contactModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent body scroll
    }
}

// Open modal when clicking Contact Me link
if (contactLink && contactModal) {
    contactLink.addEventListener('click', function(e) {
        e.preventDefault();
        openContactModal();
    });
}

// Open modal when clicking box1, box2, box3
const boxes = document.querySelectorAll('.box');
if (boxes.length > 0) {
    boxes.forEach(box => {
        box.addEventListener('click', function(e) {
            e.preventDefault();
            openContactModal();
        });
    });
}

// Close modal function
function closeContactModal() {
    if (contactModal) {
        const modalContent = contactModal.querySelector('.modal-content');
        if (modalContent) {
            modalContent.style.animation = 'jellyBounceOut 0.4s ease-in forwards';
            setTimeout(() => {
                contactModal.classList.remove('active');
                document.body.style.overflow = ''; // Restore body scroll
                modalContent.style.animation = '';
            }, 400);
        } else {
            contactModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
}

// Close modal when clicking close button
if (closeModal && contactModal) {
    closeModal.addEventListener('click', function() {
        closeContactModal();
    });
}

// Close modal when clicking outside
if (contactModal) {
    contactModal.addEventListener('click', function(e) {
        if (e.target === contactModal) {
            closeContactModal();
        }
    });
}

// Close modal when pressing Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && contactModal && contactModal.classList.contains('active')) {
        closeContactModal();
    }
});