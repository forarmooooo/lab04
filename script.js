// Global variables
let users = [];
let products = [];
let posts = [];
let charts = {};

// API URLs
const APIs = {
    users: 'https://randomuser.me/api/?results=50',
    products: 'https://fakestoreapi.com/products',
    posts: 'https://jsonplaceholder.typicode.com/posts',
    weather: 'https://api.openweathermap.org/data/2.5/weather'
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    loadAllData();
    setupEventListeners();
});

// Tab functionality
function initializeTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Setup event listeners
function setupEventListeners() {
    // Price filter
    const priceFilter = document.getElementById('price-filter');
    const priceValue = document.getElementById('price-value');
    
    if (priceFilter) {
        priceFilter.addEventListener('input', (e) => {
            priceValue.textContent = `$${e.target.value}`;
            filterProducts();
        });
    }

    // Category filter
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterProducts);
    }

    // Post search
    const postSearch = document.getElementById('post-search');
    if (postSearch) {
        postSearch.addEventListener('input', _.debounce(filterPosts, 300));
    }
}

// Show/hide loading
function showLoading() {
    document.getElementById('loading').classList.add('show');
}

function hideLoading() {
    document.getElementById('loading').classList.remove('show');
}

// Load all data
async function loadAllData() {
    showLoading();
    try {
        await Promise.all([
            loadUsers(),
            loadProducts(),
            loadPosts()
        ]);
        updateOverviewStats();
        createOverviewCharts();
    } catch (error) {
        console.error('Error loading data:', error);
    } finally {
        hideLoading();
    }
}

// Load users from Random User API
async function loadUsers() {
    try {
        const response = await fetch(APIs.users);
        const data = await response.json();
        users = data.results;
        
        displayUsers();
        createUserCharts();
        
        return users;
    } catch (error) {
        console.error('Error loading users:', error);
        return [];
    }
}

// Display users
function displayUsers() {
    const usersGrid = document.getElementById('users-grid');
    if (!usersGrid) return;

    usersGrid.innerHTML = users.map(user => `
        <div class="user-card">
            <img src="${user.picture.large}" alt="${user.name.first}" class="user-avatar">
            <div class="user-name">${user.name.first} ${user.name.last}</div>
            <div class="user-email">${user.email}</div>
            <div class="user-location">
                <i class="fas fa-map-marker-alt"></i>
                ${user.location.city}, ${user.location.country}
            </div>
        </div>
    `).join('');
}

// Create user charts
function createUserCharts() {
    // Gender distribution chart
    const genderData = _.countBy(users, 'gender');
    createPieChart('genderChart', {
        labels: Object.keys(genderData).map(g => g === 'male' ? 'ชาย' : 'หญิง'),
        datasets: [{
            data: Object.values(genderData),
            backgroundColor: ['#667eea', '#764ba2'],
            borderWidth: 0
        }]
    });

    // Country distribution chart
    const countryData = _.countBy(users, user => user.location.country);
    const topCountries = _.take(_.orderBy(_.toPairs(countryData), 1, 'desc'), 10);
    
    createBarChart('countryChart', {
        labels: topCountries.map(([country]) => country),
        datasets: [{
            label: 'จำนวนผู้ใช้',
            data: topCountries.map(([, count]) => count),
            backgroundColor: 'rgba(102, 126, 234, 0.8)',
            borderColor: '#667eea',
            borderWidth: 1
        }]
    });
}

// Load products from Fake Store API
async function loadProducts() {
    try {
        const response = await fetch(APIs.products);
        products = await response.json();
        
        displayProducts();
        setupProductFilters();
        createProductCharts();
        
        return products;
    } catch (error) {
        console.error('Error loading products:', error);
        return [];
    }
}

// Display products
function displayProducts(filteredProducts = products) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <div class="product-title">${product.title}</div>
                <div class="product-price">$${product.price}</div>
                <div class="product-category">${product.category}</div>
                <div class="product-rating">
                    <span class="stars">${'★'.repeat(Math.floor(product.rating.rate))}</span>
                    <span>(${product.rating.count})</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Setup product filters
function setupProductFilters() {
    const categoryFilter = document.getElementById('category-filter');
    if (!categoryFilter) return;

    const categories = [...new Set(products.map(p => p.category))];
    categoryFilter.innerHTML = '<option value="">ทุกหมวดหมู่</option>' +
        categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');

    // Set price filter max value
    const maxPrice = Math.max(...products.map(p => p.price));
    const priceFilter = document.getElementById('price-filter');
    if (priceFilter) {
        priceFilter.max = Math.ceil(maxPrice);
        priceFilter.value = Math.ceil(maxPrice);
        document.getElementById('price-value').textContent = `$${Math.ceil(maxPrice)}`;
    }
}

// Filter products
function filterProducts() {
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    
    if (!categoryFilter || !priceFilter) return;

    const selectedCategory = categoryFilter.value;
    const maxPrice = parseFloat(priceFilter.value);

    const filtered = products.filter(product => {
        const categoryMatch = !selectedCategory || product.category === selectedCategory;
        const priceMatch = product.price <= maxPrice;
        return categoryMatch && priceMatch;
    });

    displayProducts(filtered);
}

// Create product charts
function createProductCharts() {
    // Category distribution
    const categoryData = _.countBy(products, 'category');
    createDoughnutChart('categoryChart', {
        labels: Object.keys(categoryData),
        datasets: [{
            data: Object.values(categoryData),
            backgroundColor: [
                '#667eea', '#764ba2', '#f093fb', '#f5576c',
                '#4facfe', '#00f2fe', '#43e97b', '#38f9d7'
            ],
            borderWidth: 0
        }]
    });

    // Price distribution
    const priceRanges = {
        '0-25': 0,
        '25-50': 0,
        '50-100': 0,
        '100-500': 0,
        '500+': 0
    };

    products.forEach(product => {
        const price = product.price;
        if (price < 25) priceRanges['0-25']++;
        else if (price < 50) priceRanges['25-50']++;
        else if (price < 100) priceRanges['50-100']++;
        else if (price < 500) priceRanges['100-500']++;
        else priceRanges['500+']++;
    });

    createBarChart('priceChart', {
        labels: Object.keys(priceRanges).map(range => `$${range}`),
        datasets: [{
            label: 'จำนวนสินค้า',
            data: Object.values(priceRanges),
            backgroundColor: 'rgba(118, 75, 162, 0.8)',
            borderColor: '#764ba2',
            borderWidth: 1
        }]
    });

    // Product price by category
    const categoryPrices = _.groupBy(products, 'category');
    const avgPrices = _.mapValues(categoryPrices, products => 
        _.meanBy(products, 'price')
    );

    createBarChart('productPriceChart', {
        labels: Object.keys(avgPrices),
        datasets: [{
            label: 'ราคาเฉลี่ย ($)',
            data: Object.values(avgPrices).map(price => price.toFixed(2)),
            backgroundColor: 'rgba(102, 126, 234, 0.8)',
            borderColor: '#667eea',
            borderWidth: 1
        }]
    });
}

// Load posts from JSONPlaceholder
async function loadPosts() {
    try {
        const response = await fetch(APIs.posts);
        posts = await response.json();
        
        displayPosts();
        createPostCharts();
        
        return posts;
    } catch (error) {
        console.error('Error loading posts:', error);
        return [];
    }
}

// Display posts
function displayPosts(filteredPosts = posts) {
    const postsContainer = document.getElementById('posts-container');
    if (!postsContainer) return;

    postsContainer.innerHTML = filteredPosts.slice(0, 20).map(post => `
        <div class="post-card">
            <div class="post-title">${post.title}</div>
            <div class="post-body">${post.body}</div>
            <div class="post-meta">
                <span class="post-user">ผู้ใช้ ${post.userId}</span>
                <span class="post-id">โพสต์ #${post.id}</span>
            </div>
        </div>
    `).join('');
}

// Filter posts
function filterPosts() {
    const searchTerm = document.getElementById('post-search').value.toLowerCase();
    const filtered = posts.filter(post => 
        post.title.toLowerCase().includes(searchTerm) ||
        post.body.toLowerCase().includes(searchTerm)
    );
    displayPosts(filtered);
}

// Create post charts
function createPostCharts() {
    const postsPerUser = _.countBy(posts, 'userId');
    const userIds = Object.keys(postsPerUser).slice(0, 10);
    const postCounts = userIds.map(id => postsPerUser[id]);

    createLineChart('postsPerUserChart', {
        labels: userIds.map(id => `ผู้ใช้ ${id}`),
        datasets: [{
            label: 'จำนวนโพสต์',
            data: postCounts,
            borderColor: '#667eea',
            backgroundColor: 'rgba(102, 126, 234, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4
        }]
    });
}

// Load weather data (mock data since we don't have API key)
async function loadWeather() {
    const city = document.getElementById('city-input').value || 'Bangkok';
    
    // Mock weather data
    const mockWeatherData = {
        name: city,
        main: {
            temp: 28 + Math.random() * 10,
            feels_like: 32 + Math.random() * 8,
            humidity: 60 + Math.random() * 30,
            pressure: 1010 + Math.random() * 20
        },
        weather: [{
            main: 'Clear',
            description: 'ท้องฟ้าแจ่มใส',
            icon: '01d'
        }],
        wind: {
            speed: 2 + Math.random() * 5
        },
        visibility: 8000 + Math.random() * 2000
    };

    displayWeather(mockWeatherData);
    createTemperatureChart();
}

// Display weather
function displayWeather(data) {
    const weatherInfo = document.getElementById('weather-info');
    if (!weatherInfo) return;

    const temp = Math.round(data.main.temp);
    const feelsLike = Math.round(data.main.feels_like);
    
    weatherInfo.innerHTML = `
        <div class="weather-main">
            <div class="weather-icon">
                <i class="fas fa-sun"></i>
            </div>
            <div class="weather-temp">${temp}°C</div>
        </div>
        <div class="weather-desc">${data.weather[0].description}</div>
        <div class="weather-details">
            <div class="weather-detail">
                <div class="weather-detail-label">รู้สึกเหมือน</div>
                <div class="weather-detail-value">${feelsLike}°C</div>
            </div>
            <div class="weather-detail">
                <div class="weather-detail-label">ความชื้น</div>
                <div class="weather-detail-value">${data.main.humidity}%</div>
            </div>
            <div class="weather-detail">
                <div class="weather-detail-label">ความกดอากาศ</div>
                <div class="weather-detail-value">${Math.round(data.main.pressure)} hPa</div>
            </div>
            <div class="weather-detail">
                <div class="weather-detail-label">ความเร็วลม</div>
                <div class="weather-detail-value">${data.wind.speed.toFixed(1)} m/s</div>
            </div>
        </div>
    `;
}

// Create temperature chart (mock hourly data)
function createTemperatureChart() {
    const hours = [];
    const temperatures = [];
    const baseTemp = 25;
    
    for (let i = 0; i < 24; i++) {
        hours.push(`${i.toString().padStart(2, '0')}:00`);
        temperatures.push(baseTemp + Math.sin(i * Math.PI / 12) * 5 + Math.random() * 3);
    }

    createLineChart('temperatureChart', {
        labels: hours,
        datasets: [{
            label: 'อุณหภูมิ (°C)',
            data: temperatures,
            borderColor: '#f5576c',
            backgroundColor: 'rgba(245, 87, 108, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4
        }]
    });
}

// Update overview statistics
function updateOverviewStats() {
    document.getElementById('total-users').textContent = users.length;
    document.getElementById('total-products').textContent = products.length;
    document.getElementById('total-posts').textContent = posts.length;
    
    const avgPrice = _.meanBy(products, 'price');
    document.getElementById('avg-price').textContent = `$${avgPrice.toFixed(2)}`;
}

// Create overview charts
function createOverviewCharts() {
    // This will be called after all data is loaded
    // Charts are created in individual load functions
}

// Chart creation helper functions
function createPieChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    if (charts[canvasId]) {
        charts[canvasId].destroy();
    }

    charts[canvasId] = new Chart(ctx, {
        type: 'pie',
        data: data,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function createDoughnutChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    if (charts[canvasId]) {
        charts[canvasId].destroy();
    }

    charts[canvasId] = new Chart(ctx, {
        type: 'doughnut',
        data: data,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function createBarChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    if (charts[canvasId]) {
        charts[canvasId].destroy();
    }

    charts[canvasId] = new Chart(ctx, {
        type: 'bar',
        data: data,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function createLineChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    if (charts[canvasId]) {
        charts[canvasId].destroy();
    }

    charts[canvasId] = new Chart(ctx, {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Initialize weather on page load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        loadWeather();
    }, 1000);
});