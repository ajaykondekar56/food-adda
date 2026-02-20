/* ============================================
   FOOD ADDA - COMPLETE JAVASCRIPT
   ============================================ */

// ============ PRELOADER ============
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1500);
});

// ============ DOM ELEMENTS ============
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const searchToggle = document.getElementById('searchToggle');
const searchBox = document.getElementById('searchBox');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');
const recipeModal = document.getElementById('recipeModal');
const modalClose = document.getElementById('modalClose');
const modalContent = document.getElementById('modalContent');
const filterBtns = document.querySelectorAll('.filter-btn');
const recipeCards = document.querySelectorAll('.recipe-card');
const favoriteBtns = document.querySelectorAll('.favorite-btn');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const newsletterForm = document.getElementById('newsletterForm');
const contactForm = document.getElementById('contactForm');
const scrollLeft = document.getElementById('scrollLeft');
const scrollRight = document.getElementById('scrollRight');
const popularScroll = document.getElementById('popularScroll');

// ============ NAVBAR SCROLL EFFECT ============
let lastScrollY = 0;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Back to top button
    if (currentScrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
    
    // Active nav link based on scroll
    updateActiveNavLink();
    
    lastScrollY = currentScrollY;
});

// ============ ACTIVE NAV LINK ============
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ============ HAMBURGER MENU ============
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ============ SEARCH FUNCTIONALITY ============
searchToggle.addEventListener('click', () => {
    searchBox.classList.toggle('active');
    if (searchBox.classList.contains('active')) {
        searchInput.focus();
    }
});

searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    
    if (query === '') {
        showToast('Please enter a search term', 'info');
        return;
    }
    
    let found = 0;
    
    recipeCards.forEach(card => {
        const recipeName = card.getAttribute('data-name').toLowerCase();
        const recipeDesc = card.querySelector('.recipe-description').textContent.toLowerCase();
        
        if (recipeName.includes(query) || recipeDesc.includes(query)) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease';
            found++;
        } else {
            card.style.display = 'none';
        }
    });
    
    // Scroll to recipes section
    document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
    
    // Reset filter buttons
    filterBtns.forEach(btn => btn.classList.remove('active'));
    filterBtns[0].classList.add('active');
    
    if (found === 0) {
        showToast(`No recipes found for "${query}"`, 'error');
        // Show all cards
        recipeCards.forEach(card => {
            card.style.display = 'block';
        });
    } else {
        showToast(`Found ${found} recipe(s) for "${query}"`, 'success');
    }
    
    searchInput.value = '';
    searchBox.classList.remove('active');
}

// ============ DARK/LIGHT THEME ============
const savedTheme = localStorage.getItem('foodAdda-theme') || 'light';
if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('foodAdda-theme', 'light');
        showToast('Light mode activated ☀️', 'info');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('foodAdda-theme', 'dark');
        showToast('Dark mode activated 🌙', 'info');
    }
});

// ============ HERO SLIDER ============
const slides = document.querySelectorAll('.hero-slide');
const sliderDots = document.getElementById('sliderDots');
const prevSlide = document.getElementById('prevSlide');
const nextSlide = document.getElementById('nextSlide');
let currentSlide = 0;
let slideInterval;

// Create dots
slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('slider-dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    sliderDots.appendChild(dot);
});

function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    document.querySelectorAll('.slider-dot')[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    slides[currentSlide].classList.add('active');
    document.querySelectorAll('.slider-dot')[currentSlide].classList.add('active');
}

function nextSlideFunc() {
    const next = (currentSlide + 1) % slides.length;
    goToSlide(next);
}

function prevSlideFunc() {
    const prev = (currentSlide - 1 + slides.length) % slides.length;
    goToSlide(prev);
}

nextSlide.addEventListener('click', () => {
    nextSlideFunc();
    resetSlideInterval();
});

prevSlide.addEventListener('click', () => {
    prevSlideFunc();
    resetSlideInterval();
});

function startSlideInterval() {
    slideInterval = setInterval(nextSlideFunc, 5000);
}

function resetSlideInterval() {
    clearInterval(slideInterval);
    startSlideInterval();
}

startSlideInterval();

// ============ RECIPE FILTER ============
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        recipeCards.forEach((card, index) => {
            const category = card.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
                card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s both`;
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ============ FAVORITE BUTTON ============
favoriteBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.classList.toggle('active');
        
        const icon = btn.querySelector('i');
        
        if (btn.classList.contains('active')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            showToast('Added to favorites ❤️', 'success');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            showToast('Removed from favorites', 'info');
        }
    });
});

// ============ RECIPE MODAL ============
const recipeData = {
    'Butter Paneer Masala': {
        title: 'Butter Paneer Masala',
        description: 'Rich and creamy paneer curry that will make your taste buds dance!',
        prepTime: '10 min',
        cookTime: '20 min',
        servings: '4',
        ingredients: [
            '250g paneer, cubed',
            '2 large tomatoes, pureed',
            '1 large onion, finely chopped',
            '2 tbsp butter',
            '1 tbsp oil',
            '1 tsp ginger-garlic paste',
            '1 tsp cumin seeds',
            '1 tsp red chili powder',
            '1/2 tsp turmeric powder',
            '1 tsp garam masala',
            '1/4 cup fresh cream',
            'Salt to taste',
            'Fresh coriander for garnish'
        ],
        instructions: [
            'Heat butter and oil in a pan. Add cumin seeds and let them splutter.',
            'Add chopped onions and sauté until golden brown.',
            'Add ginger-garlic paste and cook for 1 minute.',
            'Add tomato puree and cook until oil separates.',
            'Add red chili powder, turmeric, and salt. Mix well.',
            'Add 1/2 cup water and let it simmer for 5 minutes.',
            'Add paneer cubes and garam masala. Cook for 5 minutes.',
            'Add fresh cream and mix gently.',
            'Garnish with coriander and serve hot with naan or rice.'
        ]
    },
    'Chicken Biryani': {
        title: 'Chicken Biryani',
        description: 'Aromatic and flavorful layered rice dish with tender chicken!',
        prepTime: '30 min',
        cookTime: '30 min',
        servings: '6',
        ingredients: [
            '500g chicken, cut into pieces',
            '2 cups basmati rice, soaked',
            '2 large onions, thinly sliced',
            '1 cup yogurt',
            '2 tomatoes, chopped',
            '2 tbsp ginger-garlic paste',
            '4 green cardamom',
            '2 bay leaves',
            '1 tsp biryani masala',
            'Saffron strands in warm milk',
            'Fresh mint and coriander',
            'Ghee for layering',
            'Salt to taste'
        ],
        instructions: [
            'Marinate chicken with yogurt, ginger-garlic paste, and spices for 2 hours.',
            'Cook basmati rice until 70% done. Drain and set aside.',
            'Deep fry sliced onions until golden and crispy.',
            'In a heavy-bottom pot, layer marinated chicken at the bottom.',
            'Add a layer of partially cooked rice on top.',
            'Sprinkle fried onions, mint, coriander, and saffron milk.',
            'Add another layer of rice and repeat the garnish.',
            'Seal the pot with dough or tight-fitting lid.',
            'Cook on high heat for 5 minutes, then on low heat for 25 minutes.',
            'Let it rest for 10 minutes before opening. Serve with raita.'
        ]
    },
    'Avocado Smoothie Bowl': {
        title: 'Avocado Smoothie Bowl',
        description: 'A healthy and delicious breakfast bowl!',
        prepTime: '10 min',
        cookTime: '0 min',
        servings: '1',
        ingredients: [
            '1 ripe avocado',
            '1 frozen banana',
            '1/2 cup almond milk',
            '1 tbsp honey or maple syrup',
            'Granola for topping',
            'Fresh berries',
            'Chia seeds',
            'Sliced almonds',
            'Coconut flakes'
        ],
        instructions: [
            'Blend avocado, frozen banana, almond milk, and honey until smooth.',
            'Pour into a bowl.',
            'Top with granola, fresh berries, chia seeds, almonds, and coconut flakes.',
            'Serve immediately and enjoy!'
        ]
    },
    'Masala Omelette': {
        title: 'Masala Omelette',
        description: 'Quick and spicy Indian-style omelette!',
        prepTime: '3 min',
        cookTime: '2 min',
        servings: '1',
        ingredients: [
            '2 eggs',
            '1 small onion, finely chopped',
            '1 small tomato, chopped',
            '1 green chili, chopped',
            'Fresh coriander',
            '1/4 tsp turmeric',
            'Salt and pepper to taste',
            '1 tbsp oil or butter'
        ],
        instructions: [
            'Beat eggs with salt, pepper, and turmeric.',
            'Add chopped onion, tomato, green chili, and coriander to the egg mixture.',
            'Heat oil or butter in a pan on medium heat.',
            'Pour the egg mixture and spread evenly.',
            'Cook until the bottom is set, then flip and cook for 30 seconds.',
            'Serve hot with toast or bread.'
        ]
    },
    'Chole Bhature': {
        title: 'Chole Bhature',
        description: 'Authentic North Indian street food classic!',
        prepTime: '20 min (+ overnight soaking)',
        cookTime: '25 min',
        servings: '4',
        ingredients: [
            '1 cup chickpeas, soaked overnight',
            '2 onions, finely chopped',
            '2 tomatoes, pureed',
            '1 tbsp ginger-garlic paste',
            '2 tsp chole masala',
            '1 tsp amchur (dry mango powder)',
            '2 cups all-purpose flour for bhature',
            '1/4 cup yogurt',
            '1 tsp baking powder',
            'Oil for deep frying',
            'Salt to taste'
        ],
        instructions: [
            'Pressure cook soaked chickpeas with salt until soft (4-5 whistles).',
            'Heat oil, add cumin seeds, then onions. Cook until golden.',
            'Add ginger-garlic paste, cook for 1 minute.',
            'Add tomato puree and cook until oil separates.',
            'Add chole masala, turmeric, chili powder, and salt.',
            'Add cooked chickpeas with some water. Simmer for 15 minutes.',
            'For bhature: Mix flour, yogurt, baking powder, salt, and water to make soft dough.',
            'Rest dough for 2 hours. Roll into circles and deep fry until golden and puffy.',
            'Serve chole hot with bhature, onion rings, and pickle.'
        ]
    },
    'Butter Chicken': {
        title: 'Butter Chicken',
        description: 'The king of Indian curries - creamy and irresistible!',
        prepTime: '15 min (+ marination)',
        cookTime: '25 min',
        servings: '4',
        ingredients: [
            '500g chicken, cut into pieces',
            '1 cup yogurt for marination',
            '2 tbsp lemon juice',
            '3 large tomatoes, pureed',
            '2 tbsp butter + 1 tbsp oil',
            '1 cup cashew paste',
            '1/2 cup fresh cream',
            '1 tbsp ginger-garlic paste',
            '1 tsp red chili powder',
            '1 tsp garam masala',
            '1 tsp kasuri methi',
            '1 tbsp honey',
            'Salt to taste'
        ],
        instructions: [
            'Marinate chicken with yogurt, lemon juice, chili powder, and salt for 2 hours.',
            'Grill or pan-fry marinated chicken until cooked. Set aside.',
            'Heat butter and oil. Add ginger-garlic paste and cook for 1 minute.',
            'Add tomato puree and cook until thick and oil separates.',
            'Add cashew paste and mix well. Cook for 3 minutes.',
            'Add red chili powder, garam masala, and salt.',
            'Add 1/2 cup water and let it simmer for 5 minutes.',
            'Add cooked chicken pieces and simmer for 10 minutes.',
            'Add cream, honey, and kasuri methi. Mix gently.',
            'Finish with a knob of butter on top. Serve with naan or rice.'
        ]
    },
    'Dal Makhani': {
        title: 'Dal Makhani',
        description: 'Creamy and rich slow-cooked lentil curry - a Punjabi masterpiece!',
        prepTime: '20 min (+ overnight soaking)',
        cookTime: '4 hours',
        servings: '6',
        ingredients: [
            '1 cup whole black lentils (urad dal)',
            '1/4 cup kidney beans (rajma)',
            '3 tbsp butter',
            '1 tbsp oil',
            '1 large onion, finely chopped',
            '1 cup tomato puree',
            '1 tbsp ginger-garlic paste',
            '1 tsp cumin seeds',
            '1 tsp red chili powder',
            '1/2 tsp turmeric',
            '1 tsp garam masala',
            '1/2 cup fresh cream',
            'Salt to taste',
            'Fresh coriander for garnish'
        ],
        instructions: [
            'Soak urad dal and rajma overnight.',
            'Pressure cook with salt and turmeric until very soft (6-7 whistles).',
            'Heat butter and oil in a heavy pan.',
            'Add cumin seeds, then chopped onions. Cook until golden.',
            'Add ginger-garlic paste and cook for 1 minute.',
            'Add tomato puree and cook until thick.',
            'Add the cooked dal and mix well.',
            'Simmer on very low heat for 2-3 hours, stirring occasionally.',
            'Add water as needed to maintain consistency.',
            'Add cream, garam masala, and extra butter.',
            'Garnish with coriander and serve with naan, roti, or rice.'
        ]
    }
};

function openRecipeModal(recipeName) {
    const recipe = recipeData[recipeName];
    
    if (!recipe) {
        showToast('Recipe details coming soon!', 'info');
        return;
    }
    
    let ingredientsList = recipe.ingredients.map(ing => `<li>${ing}</li>`).join('');
    let instructionsList = recipe.instructions.map(inst => `<li>${inst}</li>`).join('');
    
    modalContent.innerHTML = `
        <h2>🍽️ ${recipe.title}</h2>
        <p>${recipe.description}</p>
        <div style="display: flex; gap: 20px; flex-wrap: wrap; margin: 20px 0; padding: 15px; background: var(--bg-secondary); border-radius: 12px;">
            <span style="font-size: 14px;"><i class="far fa-clock" style="color: var(--primary);"></i> Prep: ${recipe.prepTime}</span>
            <span style="font-size: 14px;"><i class="fas fa-fire" style="color: var(--primary);"></i> Cook: ${recipe.cookTime}</span>
            <span style="font-size: 14px;"><i class="fas fa-utensils" style="color: var(--primary);"></i> Serves: ${recipe.servings}</span>
        </div>
        <h3>📝 Ingredients</h3>
        <ul>${ingredientsList}</ul>
        <h3>👨‍🍳 Instructions</h3>
        <ol>${instructionsList}</ol>
        <div style="margin-top: 25px; padding: 15px; background: var(--bg-tertiary); border-radius: 12px; text-align: center;">
            <p style="margin: 0;"><strong>💡 Tip:</strong> Taste and adjust seasoning as you go!</p>
        </div>
    `;
    
    recipeModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

modalClose.addEventListener('click', closeModal);
recipeModal.addEventListener('click', (e) => {
    if (e.target === recipeModal) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

function closeModal() {
    recipeModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ============ POPULAR SCROLL ============
scrollLeft.addEventListener('click', () => {
    popularScroll.scrollBy({ left: -300, behavior: 'smooth' });
});

scrollRight.addEventListener('click', () => {
    popularScroll.scrollBy({ left: 300, behavior: 'smooth' });
});

// ============ LOAD MORE BUTTON ============
let loadMoreClicked = 0;

loadMoreBtn.addEventListener('click', () => {
    loadMoreClicked++;
    
    if (loadMoreClicked === 1) {
        // Add more recipe cards dynamically
        const recipesGrid = document.getElementById('recipesGrid');
        
        const newRecipes = [
            {
                category: 'vegetarian',
                name: 'Palak Paneer',
                image: 'https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=400',
                badge: '🟢 Veg',
                badgeClass: 'veg',
                time: '35 min',
                difficulty: 'Easy',
                difficultyClass: 'easy',
                categoryTag: 'North Indian',
                description: 'Creamy spinach curry with soft paneer cubes and aromatic spices.',
                calories: '280 cal',
                servings: '4 servings',
                rating: 4.7,
                reviews: 94,
                chef: '👩‍🍳 Chef Meera'
            },
            {
                category: 'non-vegetarian',
                name: 'Fish Curry',
                image: 'https://images.unsplash.com/photo-1626508035297-45cfb1a00953?w=400',
                badge: '🔴 Non-Veg',
                badgeClass: 'non-veg',
                time: '30 min',
                difficulty: 'Medium',
                difficultyClass: 'medium',
                categoryTag: 'South Indian',
                description: 'Traditional Kerala-style fish curry with coconut milk and tangy spices.',
                calories: '290 cal',
                servings: '4 servings',
                rating: 4.6,
                reviews: 72,
                chef: '👨‍🍳 Chef Rajan'
            },
            {
                category: 'quick',
                name: 'Aloo Paratha',
                image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400',
                badge: '🟢 Veg',
                badgeClass: 'veg',
                time: '20 min',
                difficulty: 'Easy',
                difficultyClass: 'easy',
                categoryTag: 'Quick & Easy',
                description: 'Stuffed potato flatbread, crispy on outside and soft on inside. Perfect breakfast!',
                calories: '350 cal',
                servings: '4 servings',
                rating: 4.8,
                reviews: 156,
                chef: '👩‍🍳 Chef Sunita'
            }
        ];
        
        newRecipes.forEach((recipe, index) => {
            const stars = generateStars(recipe.rating);
            const card = document.createElement('div');
            card.className = 'recipe-card';
            card.setAttribute('data-category', recipe.category);
            card.setAttribute('data-name', recipe.name);
            card.style.animation = `fadeInUp 0.5s ease ${index * 0.2}s both`;
            
            card.innerHTML = `
                <div class="recipe-image">
                    <img src="${recipe.image}" alt="${recipe.name}" loading="lazy">
                    <div class="recipe-badges">
                        <span class="badge ${recipe.badgeClass}">${recipe.badge}</span>
                        <span class="badge time"><i class="far fa-clock"></i> ${recipe.time}</span>
                    </div>
                    <button class="favorite-btn" title="Add to favorites"><i class="far fa-heart"></i></button>
                    <div class="recipe-difficulty">
                        <span class="difficulty ${recipe.difficultyClass}">${recipe.difficulty}</span>
                    </div>
                </div>
                <div class="recipe-content">
                    <div class="recipe-category-tag">${recipe.categoryTag}</div>
                    <h3 class="recipe-title">${recipe.name}</h3>
                    <p class="recipe-description">${recipe.description}</p>
                    <div class="recipe-meta">
                        <div class="meta-item">
                            <i class="fas fa-fire"></i>
                            <span>${recipe.calories}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-utensils"></i>
                            <span>${recipe.servings}</span>
                        </div>
                    </div>
                    <div class="recipe-rating">
                        <div class="stars">${stars}</div>
                        <span class="rating-text">${recipe.rating} (${recipe.reviews} reviews)</span>
                    </div>
                    <div class="recipe-footer">
                        <div class="chef-info">
                            <span>${recipe.chef}</span>
                        </div>
                        <button class="view-recipe-btn" onclick="openRecipeModal('${recipe.name}')">View Recipe</button>
                    </div>
                </div>
            `;
            
            recipesGrid.appendChild(card);
            
            // Add favorite button functionality to new cards
            const favBtn = card.querySelector('.favorite-btn');
            favBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                favBtn.classList.toggle('active');
                const icon = favBtn.querySelector('i');
                if (favBtn.classList.contains('active')) {
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                    showToast('Added to favorites ❤️', 'success');
                } else {
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                    showToast('Removed from favorites', 'info');
                }
            });
        });
        
        showToast('More recipes loaded! 🍽️', 'success');
    } else {
        showToast('More recipes coming soon! Stay tuned 🚀', 'info');
    }
});

function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalf) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

// ============ NEWSLETTER FORM ============
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('subName').value.trim();
    const email = document.getElementById('subEmail').value.trim();
    
    if (name && email) {
        showToast(`Welcome ${name}! You're now subscribed! 🎉`, 'success');
        newsletterForm.reset();
    }
});

// ============ CONTACT FORM ============
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value.trim();
    
    if (name && email && subject && message) {
        showToast(`Thank you ${name}! Your message has been sent. 📨`, 'success');
        contactForm.reset();
    } else {
        showToast('Please fill in all fields', 'error');
    }
});

// ============ BACK TO TOP ============
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============ TOAST NOTIFICATION SYSTEM ============
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️'
    };
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
    `;
    
    container.appendChild(toast);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.style.animation = 'toastSlideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ============ SCROLL ANIMATIONS ============
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.category-card, .recipe-card, .tip-card, .testimonial-card, .contact-item').forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
});

// ============ CATEGORY CARD CLICK ============
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.querySelector('h3').textContent;
        showToast(`Browsing ${category} recipes...`, 'info');
        
        // Scroll to recipes section
        document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
    });
});

// ============ POPULAR CARD CLICK ============
document.querySelectorAll('.popular-card').forEach(card => {
    card.addEventListener('click', () => {
        const recipeName = card.querySelector('h4').textContent;
        showToast(`Opening ${recipeName} recipe...`, 'info');
    });
});

// ============ COUNTER ANIMATION ============
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = counter.textContent;
        const numTarget = parseInt(target.replace(/\D/g, ''));
        const suffix = target.replace(/[\d]/g, '');
        let current = 0;
        const increment = numTarget / 60;
        
        const updateCounter = () => {
            current += increment;
            if (current < numTarget) {
                counter.textContent = Math.ceil(current) + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when hero section is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroSection = document.querySelector('.hero');
if (heroSection) {
    heroObserver.observe(heroSection);
}

// ============ FOOTER NEWSLETTER ============
document.querySelector('.footer-newsletter')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    if (input.value.trim()) {
        showToast('Subscribed successfully! 🎉', 'success');
        input.value = '';
    }
});

// ============ SMOOTH REVEAL ON LOAD ============
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ============ PRINT RECIPE ============
function printRecipe(recipeName) {
    const recipe = recipeData[recipeName];
    if (!recipe) return;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
        <head>
            <title>${recipe.title} - Food Adda</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; }
                h1 { color: #ff6b35; }
                li { margin: 5px 0; }
            </style>
        </head>
        <body>
            <h1>${recipe.title}</h1>
            <p>${recipe.description}</p>
            <p><strong>Prep:</strong> ${recipe.prepTime} | <strong>Cook:</strong> ${recipe.cookTime} | <strong>Serves:</strong> ${recipe.servings}</p>
            <h2>Ingredients</h2>
            <ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
            <h2>Instructions</h2>
            <ol>${recipe.instructions.map(i => `<li>${i}</li>`).join('')}</ol>
            <p style="text-align:center; margin-top: 30px; color: #999;">© Food Adda - Printed Recipe</p>
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

console.log('🍽️ Food Adda loaded successfully! Happy cooking!');