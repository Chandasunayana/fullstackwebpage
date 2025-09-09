// Navigation functionality
class PortfolioApp {
    constructor() {
        this.initNavigation();
        this.initTodoApp();
        this.initProductListing();
        this.initContactForm();
        this.initScrollEffects();
    }

    // Navigation Management
    initNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');

        // Smooth scrolling for navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }

                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');

                // Close mobile menu
                navMenu.classList.remove('active');
            });
        });

        // Mobile menu toggle
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Update active nav link on scroll
        window.addEventListener('scroll', () => {
            this.updateActiveNavLink();
        });
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // Todo App Functionality
    initTodoApp() {
        this.todos = JSON.parse(localStorage.getItem('portfolio_todos')) || [];
        this.renderTodos();

        // Add event listeners
        const todoInput = document.getElementById('todoInput');
        if (todoInput) {
            todoInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.addTodo();
                }
            });
        }
    }

    addTodo() {
        const input = document.getElementById('todoInput');
        const text = input.value.trim();
        
        if (text) {
            const todo = {
                id: Date.now(),
                text: text,
                completed: false,
                createdAt: new Date().toISOString()
            };
            
            this.todos.unshift(todo); // Add to beginning
            this.saveTodos();
            this.renderTodos();
            input.value = '';
        }
    }

    toggleTodo(id) {
        this.todos = this.todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        this.saveTodos();
        this.renderTodos();
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.saveTodos();
        this.renderTodos();
    }

    saveTodos() {
        localStorage.setItem('portfolio_todos', JSON.stringify(this.todos));
    }

    renderTodos() {
        const todoList = document.getElementById('todoList');
        if (!todoList) return;
        
        if (this.todos.length === 0) {
            todoList.innerHTML = '<p style="text-align: center; color: #666; padding: 1rem; font-size: 0.9rem;">No tasks yet. Add one above!</p>';
            return;
        }
        
        // Show only first 3 todos in demo
        const displayTodos = this.todos.slice(0, 3);
        
        todoList.innerHTML = displayTodos.map(todo => `
            <div class="todo-item ${todo.completed ? 'completed' : ''}">
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <input type="checkbox" ${todo.completed ? 'checked' : ''} 
                           onchange="app.toggleTodo(${todo.id})" style="margin: 0;">
                    <span style="font-size: 0.8rem;">${todo.text}</span>
                </div>
                <button class="delete-btn" onclick="app.deleteTodo(${todo.id})">×</button>
            </div>
        `).join('');

        if (this.todos.length > 3) {
            todoList.innerHTML += `<p style="text-align: center; color: #666; font-size: 0.7rem; margin-top: 0.5rem;">+${this.todos.length - 3} more tasks...</p>`;
        }
    }

    // Product Listing Functionality
    initProductListing() {
        this.products = [
            { id: 1, name: "Wireless Headphones", price: 99.99, rating: 4.5, category: "Electronics" },
            { id: 2, name: "Cotton T-Shirt", price: 24.99, rating: 4.2, category: "Clothing" },
            { id: 3, name: "JavaScript Guide", price: 39.99, rating: 4.8, category: "Books" },
            { id: 4, name: "Coffee Maker", price: 79.99, rating: 4.3, category: "Electronics" },
            { id: 5, name: "Jeans", price: 59.99, rating: 4.1, category: "Clothing" },
            { id: 6, name: "Web Design Book", price: 29.99, rating: 4.4, category: "Books" },
            { id: 7, name: "Bluetooth Speaker", price: 49.99, rating: 4.3, category: "Electronics" },
            { id: 8, name: "Hoodie", price: 39.99, rating: 4.5, category: "Clothing" }
        ];

        this.filteredProducts = [...this.products];
        this.renderProducts();
    }

    filterProducts() {
        const categoryFilter = document.getElementById('categoryFilter')?.value || '';
        const priceFilter = parseFloat(document.getElementById('priceFilter')?.value) || Infinity;
        
        this.filteredProducts = this.products.filter(product => {
            const matchesCategory = !categoryFilter || product.category === categoryFilter;
            const matchesPrice = product.price <= priceFilter;
            return matchesCategory && matchesPrice;
        });
        
        this.renderProducts();
    }

    sortProducts() {
        const sortBy = document.getElementById('sortFilter')?.value || 'name';
        
        this.filteredProducts.sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'price':
                    return a.price - b.price;
                case 'rating':
                    return b.rating - a.rating;
                default:
                    return 0;
            }
        });
        
        this.renderProducts();
    }

    renderProducts() {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;
        
        if (this.filteredProducts.length === 0) {
            productsGrid.innerHTML = '<p style="text-align: center; color: #666; padding: 1rem; grid-column: 1/-1; font-size: 0.8rem;">No products match your filters.</p>';
            return;
        }
        
        // Show only first 6 products in demo
        const displayProducts = this.filteredProducts.slice(0, 6);
        
        productsGrid.innerHTML = displayProducts.map(product => `
            <div class="mini-product-item">
                <div class="mini-product-category">${product.category}</div>
                <div class="mini-product-name">${product.name}</div>
                <div class="mini-product-price">$${product.price.toFixed(2)}</div>
                <div style="color: #ffd700; font-size: 0.6rem;">
                    ${'★'.repeat(Math.floor(product.rating))} ${product.rating}
                </div>
            </div>
        `).join('');

        if (this.filteredProducts.length > 6) {
            productsGrid.innerHTML += `<div style="grid-column: 1/-1; text-align: center; color: #666; font-size: 0.7rem; padding: 0.5rem;">+${this.filteredProducts.length - 6} more products...</div>`;
        }
    }

    // Contact Form
    initContactForm() {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleContactSubmit(e);
            });
        }
    }

    handleContactSubmit(e) {
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert(`Thank you, ${data.name}! Your message has been received. This is a demo form - in a real website, this would send an email.`);
            e.target.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    }

    // Scroll Effects
    initScrollEffects() {
        // Navbar background on scroll
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        });

        // Intersection Observer for animations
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

        // Observe elements for animation
        const animateElements = document.querySelectorAll('.skill-card, .project-card, .contact-info, .contact-form');
        animateElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
}

// Global functions for inline event handlers
function addTodo() {
    app.addTodo();
}

function filterProducts() {
    app.filterProducts();
}

function sortProducts() {
    app.sortProducts();
}

// Initialize the application
const app = new PortfolioApp();

// Additional utility functions
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);

    // Preload critical elements
    const criticalElements = document.querySelectorAll('img, video');
    criticalElements.forEach(el => {
        if (el.tagName === 'IMG') {
            el.loading = 'lazy';
        }
    });
});

// Performance optimization
window.addEventListener('load', () => {
    // Remove loading states
    document.body.classList.add('loaded');
    
    // Initialize any additional features after page load
    console.log('Portfolio loaded successfully!');
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('Portfolio error:', e.error);
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioApp;
}