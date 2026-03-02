// Menu
const menuItems = [
            { 
                id: 1, 
                name: "Классическая премиум", 
                category: "shawarma", 
                price: 250,
                description: "Нежное куриное филе, свежие овощи, фирменный соус, лаваш собственной выпечки", 
                image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
            },
            { 
                id: 2, 
                name: "Говяжья шаурма", 
                category: "shawarma", 
                price: 250, 
                description: "Мраморная говядина, карамелизированный лук, руккола, трюфельный соусㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤ",
                image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
            },
            { 
                id: 3, 
                name: "Вегетарианская", 
                category: "shawarma", 
                price: 240, 
                description: "Овощи гриль, авокадо, сыр фета, зелень, йогуртовый соусㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤ", 
                image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
            },
            { 
                id: 4, 
                name: "Сырная шаурма", 
                category: "shawarma", 
                price: 270, 
                description: "Курица, четыре вида сыра, шпинат, сливочно-сырный соус", 
                image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
            },
            { 
                id: 5, 
                name: "Греческий салат", 
                category: "salads", 
                price: 300, 
                description: "Свежие овощи, сыр фета, оливки, оливковое масло холодного отжима", 
                image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
            },
            { 
                id: 6, 
                name: "Цезарь с курицей", 
                category: "salads", 
                price: 350, 
                description: "Листья салата, куриное филе, крутоны, пармезан, соус цезарь", 
                image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
            },
            { 
                id: 7, 
                name: "Лимонад свежесть", 
                category: "drinks", 
                price: 150, 
                description: "Домашний лимонад с мятой, лаймом и имбирем", 
                image: "https://images.unsplash.com/photo-1621264968373-430b7bd1d0b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
            },
            { 
                id: 8, 
                name: "Карамельный раф", 
                category: "drinks", 
                price: 200, 
                description: "Кофейный напиток с карамельным сиропом и сливками", 
                image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
            },
            { 
                id: 9, 
                name: "Чизкейк Нью-Йорк", 
                category: "desserts", 
                price: 250, 
                description: "Классический чизкейк с ягодным соусомㅤㅤㅤ", 
                image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
            },
            { 
                id: 10, 
                name: "Тирамису", 
                category: "desserts", 
                price: 250, 
                description: "Итальянский десерт с кофейной пропиткой и сыром маскарпоне", 
                image: "https://images.unsplash.com/photo-1565807111471-c134894c9e1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
            }
        ];

        // Shopping Cart
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        let orderNumber = localStorage.getItem('orderNumber') || 1000;

        // DOM Elements
        const navMenu = document.getElementById('navMenu');
        const mobileToggle = document.getElementById('mobileToggle');
        const cartIcon = document.getElementById('cartIcon');
        const cartCount = document.getElementById('cartCount');
        const cartItems = document.getElementById('cartItems');
        const totalPrice = document.getElementById('totalPrice');
        const menuItemsContainer = document.getElementById('menuItems');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const orderForm = document.getElementById('orderForm');
        const orderModal = document.getElementById('orderModal');
        const modalClose = document.getElementById('modalClose');
        const closeModalBtn = document.getElementById('closeModalBtn');
        const modalMessage = document.getElementById('modalMessage');
        const orderNumberElement = document.getElementById('orderNumber');

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            renderMenuItems('all');
            updateCart();
            setupEventListeners();
            setupHeaderScroll();
        });

        // Render Menu Items
        function renderMenuItems(category) {
            menuItemsContainer.innerHTML = '';
            
            const filteredItems = category === 'all' 
                ? menuItems 
                : menuItems.filter(item => item.category === category);
            
            filteredItems.forEach(item => {
                const menuItemElement = document.createElement('div');
                menuItemElement.className = 'menu-item';
                menuItemElement.setAttribute('data-category', item.category);
                menuItemElement.innerHTML = `
                    <div class="menu-item-img">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="menu-item-content">
                        <div class="menu-item-header">
                            <h3 class="menu-item-title">${item.name}</h3>
                            <span class="menu-item-price">${item.price} руб.</span>
                        </div>
                        <p class="menu-item-desc">${item.description}</p>
                        <div class="menu-item-footer">
                            <span class="item-category">${getCategoryName(item.category)}</span>
                            <button class="add-to-cart" data-id="${item.id}">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                `;
                menuItemsContainer.appendChild(menuItemElement);
            });
            
            // Add event listeners to "Add to cart" buttons
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', function() {
                    const itemId = parseInt(this.getAttribute('data-id'));
                    addToCart(itemId);
                });
            });
        }

        // Get category name in Russian
        function getCategoryName(category) {
            const categories = {
                'shawarma': 'Шаурма',
                'salads': 'Салаты',
                'drinks': 'Напитки',
                'desserts': 'Десерты'
            };
            return categories[category] || category;
        }

        // Add item to cart
        function addToCart(itemId) {
            const item = menuItems.find(item => item.id === itemId);
            if (!item) return;
            
            const existingItem = cart.find(cartItem => cartItem.id === itemId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: 1
                });
            }
            
            updateCart();
            showNotification(`${item.name} добавлен в корзину`);
        }

        // Update cart UI
        function updateCart() {
            // Save cart to localStorage
            localStorage.setItem('cart', JSON.stringify(cart));
            
            // Update cart count
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
            
            // Update cart items
            cartItems.innerHTML = '';
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<div class="empty-cart">Корзина пуста</div>';
                totalPrice.textContent = '0 руб.';
                return;
            }
            
            let total = 0;
            
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'cart-item';
                cartItemElement.innerHTML = `
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">${item.price} руб.</div>
                    </div>
                    <div class="cart-item-controls">
                        <button class="cart-item-btn minus" data-id="${item.id}">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="cart-item-quantity">${item.quantity}</span>
                        <button class="cart-item-btn plus" data-id="${item.id}">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                `;
                cartItems.appendChild(cartItemElement);
            });
            
            // Update total price
            totalPrice.textContent = `${total} руб.`;
            
            // Add event listeners to cart controls
            document.querySelectorAll('.cart-item-btn.minus').forEach(button => {
                button.addEventListener('click', function() {
                    const itemId = parseInt(this.getAttribute('data-id'));
                    updateCartItemQuantity(itemId, -1);
                });
            });
            
            document.querySelectorAll('.cart-item-btn.plus').forEach(button => {
                button.addEventListener('click', function() {
                    const itemId = parseInt(this.getAttribute('data-id'));
                    updateCartItemQuantity(itemId, 1);
                });
            });
        }

        // Update cart item quantity
        function updateCartItemQuantity(itemId, change) {
            const itemIndex = cart.findIndex(item => item.id === itemId);
            
            if (itemIndex === -1) return;
            
            cart[itemIndex].quantity += change;
            
            if (cart[itemIndex].quantity <= 0) {
                cart.splice(itemIndex, 1);
            }
            
            updateCart();
        }

        // Show notification
        function showNotification(message) {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = 'notification';
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background-color: var(--primary-color);
                color: var(--secondary-color);
                padding: 15px 20px;
                border-radius: 4px;
                font-weight: 600;
                z-index: 3000;
                animation: slideIn 0.3s ease;
                box-shadow: var(--shadow);
            `;
            
            document.body.appendChild(notification);
            
            // Remove notification after 3 seconds
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }

        // Setup event listeners
        function setupEventListeners() {
            // Mobile menu toggle
            mobileToggle.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                this.querySelector('i').classList.toggle('fa-bars');
                this.querySelector('i').classList.toggle('fa-times');
            });

            // Close mobile menu when clicking on a link
            document.querySelectorAll('.nav-menu a').forEach(link => {
                link.addEventListener('click', function() {
                    navMenu.classList.remove('active');
                    mobileToggle.querySelector('i').classList.remove('fa-times');
                    mobileToggle.querySelector('i').classList.add('fa-bars');
                });
            });

            // Menu filter buttons
            filterBtns.forEach(button => {
                button.addEventListener('click', function() {
                    // Remove active class from all buttons
                    filterBtns.forEach(btn => btn.classList.remove('active'));
                    
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    // Filter menu items
                    const filter = this.getAttribute('data-filter');
                    renderMenuItems(filter);
                });
            });

            // Cart icon click
            cartIcon.addEventListener('click', function() {
                // Scroll to order section
                document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
            });

            // Order form submission
            orderForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                if (cart.length === 0) {
                    showNotification('Добавьте товары в корзину перед оформлением заказа');
                    return;
                }
                
                // Get form data
                const name = document.getElementById('name').value;
                const phone = document.getElementById('phone').value;
                const address = document.getElementById('address').value || 'Самовывоз';
                const comment = document.getElementById('comment').value;
                
                // Generate order number
                orderNumber++;
                localStorage.setItem('orderNumber', orderNumber);
                const formattedOrderNumber = `GS-${orderNumber.toString().padStart(4, '0')}`;
                
                // Prepare order summary
                const orderSummary = cart.map(item => 
                    `${item.name} x${item.quantity} - ${item.price * item.quantity} руб.`
                ).join('\n');
                
                const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                
                // Show modal with order details
                orderNumberElement.textContent = formattedOrderNumber;
                modalMessage.innerHTML = `
                    <p>Спасибо за ваш заказ, ${name}!</p>
                    <p>Мы свяжемся с вами по номеру ${phone} для подтверждения.</p>
                    <p>Способ получения: ${address}</p>
                    <p>Комментарий: ${comment || 'Нет комментариев'}</p>
                `;
                
                orderModal.style.display = 'flex';
                
                // Clear cart and form
                cart = [];
                updateCart();
                orderForm.reset();
            });

            // Close modal
            modalClose.addEventListener('click', function() {
                orderModal.style.display = 'none';
            });
            
            closeModalBtn.addEventListener('click', function() {
                orderModal.style.display = 'none';
            });
            
            // Close modal when clicking outside
            orderModal.addEventListener('click', function(e) {
                if (e.target === orderModal) {
                    orderModal.style.display = 'none';
                }
            });
        }

        // Header scroll effect
        function setupHeaderScroll() {
            window.addEventListener('scroll', function() {
                const header = document.querySelector('header');
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
        }

        // Add CSS for notifications
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);