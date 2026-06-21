const supabaseUrl = 'https://zbvreaxwxanbpvparits.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpidnJlYXh3eGFuYnB2cGFyaXRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE5ODc4ODEsImV4cCI6MjA5NzU2Mzg4MX0.f_A76LxNJLGs4WMHBk49LpKJ2sqpAuR7nt598Pp2hx0';
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Data: Menu Items ---
    const menuItems = [
        { name: "บัตเตอร์เบียร์", nameEn: "Butterbeer", desc: "หอมหวานคาราเมลและฟองครีมนุ่มละมุน (ไม่มีแอลกอฮอล์)", price: 150, img: "assets/butterbeer.png", filter: false },
        { name: "พายฟักทอง", nameEn: "Pumpkin Pasties", desc: "พายอบกรอบไส้ฟักทองหอมกรุ่น อบใหม่ร้อนๆ", price: 90, img: "assets/pumpkin.png", filter: false },
        { name: "น้ำยาสรรพรส", nameEn: "Amortentia Potion", desc: "เครื่องดื่มโซดาสีชมพูมุกแวววาว หอมกลิ่นกุหลาบ", price: 120, img: "assets/amortentia.png", filter: false },
        { name: "เอสเปรสโซ่น้ำยานำโชค", nameEn: "Felix Felicis Espresso", desc: "กาแฟเข้มข้นผสมทองคำ ดื่มแล้วโชคดี", price: 140, img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=400&auto=format&fit=crop", filter: true },
        { name: "เค้กช็อกโกแลตกบ", nameEn: "Chocolate Frog Cake", desc: "เค้กฟัดจ์เข้มข้นรูปกบ ระวังมันกระโดดหนี!", price: 180, img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=400&auto=format&fit=crop", filter: true },
        { name: "มัทฉะโพลีจูซ", nameEn: "Polyjuice Matcha", desc: "มัทฉะพรีเมียม รสชาติเปลี่ยนตามคนที่นึกถึง", price: 160, img: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?q=80&w=400&auto=format&fit=crop", filter: true },
        { name: "ทรัฟเฟิลลูกสนิทช์", nameEn: "Golden Snitch Truffle", desc: "ช็อกโกแลตเคลือบทองคำเปลว ไส้ฮาเซลนัท", price: 110, img: "https://images.unsplash.com/photo-1549590143-d5855148a9d5?q=80&w=400&auto=format&fit=crop", filter: true },
        { name: "เค้กกระถางแมนเดรก", nameEn: "Mandrake Root Cake", desc: "เค้กช็อกโกแลตกระถาง (โปรดใส่ที่อุดหูก่อนทาน)", price: 190, img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=400&auto=format&fit=crop", filter: true },
        { name: "คัพเค้กหมวกคัดสรร", nameEn: "Sorting Hat Cupcake", desc: "กัดเพื่อลุ้นว่าคุณจะได้อยู่บ้านไหน", price: 120, img: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=400&auto=format&fit=crop", filter: true },
        { name: "ครัวซองต์ไข่มังกร", nameEn: "Dragon Egg Croissant", desc: "กรอบนอกนุ่มใน สอดไส้ลาวาไข่เค็ม", price: 150, img: "https://images.unsplash.com/photo-1549903072-7e6e0bedb7fb?q=80&w=400&auto=format&fit=crop", filter: true },
        { name: "มอคค่ารอยจุมพิต", nameEn: "Dementor Mocha", desc: "มอคค่าเย็นเจี๊ยบ เสิร์ฟพร้อมควันเย็นยะเยือก", price: 165, img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=400&auto=format&fit=crop", filter: true },
        { name: "นมผู้พิทักษ์", nameEn: "Patronus Milk", desc: "นมอัญชันวนิลาเรืองแสงสีฟ้า ช่วยปกป้องคุณ", price: 130, img: "https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=400&auto=format&fit=crop", filter: true },
        { name: "มาการองศิลาอาถรรพ์", nameEn: "Philosopher Macaron", desc: "สีแดงสดดุจอัญมณี รสเรดเวลเวท", price: 95, img: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=400&auto=format&fit=crop", filter: true }
    ];

    // --- Render Menu Items (Only if menu grid exists) ---
    const menuGrid = document.getElementById('menu-grid-container');
    if (menuGrid) {
        menuItems.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'menu-card';
            card.innerHTML = `
                <div class="menu-image">
                    <img src="${item.img}" alt="${item.nameEn}" class="${item.filter ? 'magical-filter' : ''}">
                </div>
                <div class="menu-info">
                    <h3>${item.name} <br><span style="font-size:0.8rem; color:var(--color-text-muted)">(${item.nameEn})</span></h3>
                    <p>${item.desc}</p>
                    <div class="menu-bottom">
                        <span class="price">${item.price} ฿</span>
                        <button class="add-to-cart" data-id="${index}"><i class="fa-solid fa-plus"></i> เพิ่ม</button>
                    </div>
                </div>
            `;
            menuGrid.appendChild(card);
        });
    }

    // --- Sparkle Magic Effect & Mouse Trail ---
    const sparkleContainer = document.getElementById('sparkle-container');
    
    // Light Trail
    let lastX = 0, lastY = 0;
    if (sparkleContainer) {
        document.addEventListener('mousemove', (e) => {
            const dx = e.clientX - lastX;
            const dy = e.clientY - lastY;
            if (Math.abs(dx) > 10 || Math.abs(dy) > 10) { // Throttle particle creation
                createTrailParticle(e.clientX, e.clientY);
                lastX = e.clientX;
                lastY = e.clientY;
            }
        });

        document.addEventListener('click', (e) => {
            if(e.target.tagName.toLowerCase() === 'button' || e.target.closest('button')) return; 
            createSparkles(e.clientX, e.clientY);
        });
    }

    function createTrailParticle(x, y) {
        if (!sparkleContainer) return;
        const particle = document.createElement('div');
        particle.classList.add('trail-particle');
        const size = Math.random() * 8 + 4;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        sparkleContainer.appendChild(particle);
        setTimeout(() => { particle.remove(); }, 600);
    }

    function createSparkles(x, y) {
        if (!sparkleContainer) return;
        const numSparkles = 8;
        for (let i = 0; i < numSparkles; i++) {
            const sparkle = document.createElement('div');
            sparkle.classList.add('sparkle');
            const size = Math.random() * 5 + 3;
            sparkle.style.width = `${size}px`; sparkle.style.height = `${size}px`;
            sparkle.style.left = `${x}px`; sparkle.style.top = `${y}px`;
            const tx = (Math.random() - 0.5) * 100; const ty = (Math.random() - 0.5) * 100;
            sparkle.style.setProperty('--tx', `${tx}px`); sparkle.style.setProperty('--ty', `${ty}px`);
            sparkleContainer.appendChild(sparkle);
            setTimeout(() => { sparkle.remove(); }, 1000);
        }
    }

    // --- Sorting Hat Modal Logic ---
    const hatModal = document.getElementById('magic-modal');
    const hatBtn = document.getElementById('sorting-hat-btn');
    if (hatBtn && hatModal) {
        const hatCloseBtn = document.getElementById('modal-close');
        const loadingSpinner = document.getElementById('loading-spinner');
        const modalResult = document.getElementById('modal-result');
        const modalImage = document.getElementById('modal-image');
        const modalText = document.getElementById('modal-text');
        const modalTitle = document.getElementById('modal-title');

        hatBtn.addEventListener('click', (e) => {
            e.stopPropagation(); createSparkles(e.clientX, e.clientY);
            
            loadingSpinner.classList.remove('hidden');
            modalResult.classList.add('hidden');
            hatCloseBtn.classList.add('hidden');
            modalTitle.textContent = "หมวกคัดสรรกำลังคิด...";
            hatModal.classList.add('active');

            setTimeout(() => {
                const randomItem = menuItems[Math.floor(Math.random() * menuItems.length)];
                
                loadingSpinner.classList.add('hidden');
                modalResult.classList.remove('hidden');
                hatCloseBtn.classList.remove('hidden');
                
                modalTitle.textContent = "ข้าเห็นแล้ว...";
                modalImage.src = randomItem.img;
                if(randomItem.filter) modalImage.classList.add('magical-filter');
                else modalImage.classList.remove('magical-filter');
                
                modalText.innerHTML = `สิ่งที่เหมาะกับเจ้าที่สุดในตอนนี้ก็คือ...<br><br><span style="color:var(--color-gold); font-size:1.5rem;">" ${randomItem.name} "</span><br><span style="font-size:0.9rem; color:#aaa;">${randomItem.desc}</span>`;
                
            }, 2000);
        });

        hatCloseBtn.addEventListener('click', (e) => {
            e.stopPropagation(); createSparkles(e.clientX, e.clientY);
            hatModal.classList.remove('active');
        });
    }

    // --- Checkout Modal Logic ---
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckoutBtn = document.getElementById('close-checkout');
    const checkoutForm = document.getElementById('checkout-form');
    const checkoutTotalPriceEl = document.getElementById('checkout-total-price');

    if (checkoutModal) {
        closeCheckoutBtn.addEventListener('click', (e) => {
            e.stopPropagation(); createSparkles(e.clientX, e.clientY);
            checkoutModal.classList.remove('active');
        });

        const orderTypeSelect = document.getElementById('order-type-select');
        if (orderTypeSelect) {
            orderTypeSelect.addEventListener('change', (e) => {
                const val = e.target.value;
                const addrGroup = document.getElementById('address-group');
                const tableGroup = document.getElementById('table-group');
                const addrInput = document.getElementById('delivery-address');
                
                if (val === 'dine-in') {
                    addrGroup.style.display = 'none';
                    addrInput.removeAttribute('required');
                    tableGroup.style.display = 'block';
                } else {
                    addrGroup.style.display = 'block';
                    addrInput.setAttribute('required', 'true');
                    tableGroup.style.display = 'none';
                }
            });
        }

        checkoutForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const paymentMethod = document.getElementById('payment-method-select').value;
            const orderType = document.getElementById('order-type-select').value;
            const refKey = 'ORD-' + Math.random().toString(36).substring(2, 8).toUpperCase();
            const address = document.getElementById('delivery-address').value || 'Dine-in (จัดเตรียมที่โต๊ะ)';
            
            try {
                const { data, error } = await supabaseClient
                    .from('orders')
                    .insert([
                        {
                            ref_key: refKey,
                            customer_name: null, 
                            delivery_address: address,
                            payment_method: paymentMethod,
                            total_price: cart.reduce((sum, item) => sum + item.price, 0),
                            items: cart
                        }
                    ]);

                if (error) throw error;
                
                checkoutModal.classList.remove('active');
                
                let messagePrefix = orderType === 'dine-in' 
                    ? "พนักงานได้รับออเดอร์แล้ว! กรุณารอสักครู่ 🍽️✨<br>" 
                    : "การสั่งซื้อเสร็จสิ้น! นกฮูกกำลังเตรียมจัดส่ง 🦉📦<br>";

                if (paymentMethod === 'transfer') {
                    showResultModal(
                        "<i class='fa-solid fa-qrcode'></i> ชำระเงินผ่าน PromptPay",
                        messagePrefix + "กรุณาสแกน QR ด้านล่างเพื่อชำระเงิน",
                        "assets/my_promptpay.png",
                        refKey,
                        true
                    );
                } else if (paymentMethod === 'cash') {
                    let cashMessage = orderType === 'dine-in' ? "กรุณาเตรียมเงินสดสำหรับชำระที่เคาน์เตอร์!" : "คุณเลือกชำระด้วยเงินสด กรุณาเตรียมเงินไว้ให้พร้อม!";
                    showResultModal(
                        "<i class='fa-solid fa-truck'></i> สั่งซื้อสำเร็จ",
                        messagePrefix + cashMessage,
                        null,
                        refKey,
                        false
                    );
                } else {
                    showResultModal(
                        "<i class='fa-solid fa-coins'></i> สั่งซื้อสำเร็จ",
                        messagePrefix + "ระบบจะหักเหรียญเกลเลียนจากบัญชีกริงกอตส์ของคุณ",
                        null,
                        refKey,
                        false
                    );
                }
                
                cart = [];
                saveCart();
                updateCartUI();
                checkoutForm.reset();

            } catch (err) {
                console.error('Supabase Error:', err);
                alert('เกิดข้อผิดพลาดในการสั่งอาหาร โปรดลองอีกครั้ง');
            }
        });
    }

    // --- Booking Modal Logic ---
    const bookingModal = document.getElementById('booking-modal');
    const openBookingBtn = document.getElementById('open-booking-btn');
    const closeBookingBtn = document.getElementById('close-booking');
    const bookingForm = document.getElementById('booking-form');
    const bookingCartNote = document.getElementById('booking-cart-note');

    // Setup Date Input restrictions (1-7 days in advance) using Flatpickr
    const bookDateInput = document.getElementById('book-date');
    if (bookDateInput) {
        const today = new Date();
        const tmr = new Date(today);
        tmr.setDate(today.getDate() + 1);
        const nextWeek = new Date(today);
        nextWeek.setDate(today.getDate() + 7);
        
        flatpickr(bookDateInput, {
            minDate: tmr,
            dateFormat: "Y-m-d",
            disableMobile: "true",
            allowInput: false,
            disable: [
                function(date) {
                    return (date.getDay() === 6); // Disable Saturdays
                }
            ]
        });
    }

    if (bookingModal) {
        if (openBookingBtn) {
            openBookingBtn.addEventListener('click', (e) => {
                e.preventDefault(); e.stopPropagation(); createSparkles(e.clientX, e.clientY);
                if (bookingCartNote) bookingCartNote.style.display = 'none'; // Normal booking
                bookingModal.classList.add('active');
            });
        }

        closeBookingBtn.addEventListener('click', (e) => {
            e.stopPropagation(); createSparkles(e.clientX, e.clientY);
            bookingModal.classList.remove('active');
        });

        bookingForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const refKey = 'HP-' + Math.random().toString(36).substring(2, 8).toUpperCase();
            const qrData = "BOOKING:" + refKey;
            
            const name = document.getElementById('book-name').value;
            const phone = document.getElementById('book-phone') ? document.getElementById('book-phone').value : '000-000-0000';
            const pax = parseInt(document.getElementById('book-pax').value);
            const dateStr = document.getElementById('book-date').value;
            const notes = document.getElementById('book-notes') ? document.getElementById('book-notes').value : null;
            
            const selectedSlot = document.querySelector('input[name="timeslot"]:checked');
            if (!selectedSlot) {
                alert("กรุณาเลือกรอบเวลา (Time Slot)");
                return;
            }
            const timeSlot = selectedSlot.value;
            
            try {
                const { data, error } = await supabaseClient
                    .from('bookings')
                    .insert([
                        {
                            ref_key: refKey,
                            customer_name: name,
                            phone_number: phone,
                            guests_count: pax,
                            booking_date: dateStr,
                            time_slot: timeSlot,
                            special_requests: notes || null,
                            status: 'booked'
                        }
                    ]);

                if (error) throw error;

                bookingModal.classList.remove('active');
                
                const msgPrefix = `คุณ ${name}<br>วันที่: ${dateStr}<br>เวลา: ${timeSlot}<br>จำนวน: ${pax} ท่าน<br><br>`;
                
                if (cart.length > 0 && bookingCartNote && bookingCartNote.style.display === 'block') {
                    // Insert cart items into orders table linked by the same refKey
                    await supabaseClient.from('orders').insert([{
                        ref_key: refKey,
                        customer_name: name,
                        delivery_address: 'Dine-in (สั่งล่วงหน้าพร้อมโต๊ะ)',
                        payment_method: 'pay_at_store',
                        total_price: cart.reduce((sum, item) => sum + item.price, 0),
                        items: cart
                    }]);

                    showResultModal(
                        "<i class='fa-solid fa-check-circle'></i> จองโต๊ะสำเร็จ!",
                        msgPrefix + "นกฮูกจะนำจดหมายยืนยันไปส่งให้คุณเร็วๆนี้ พร้อมกับเตรียมเมนูในตะกร้าไว้ให้คุณ 🦉✉️<br>โปรดแสดง QR Code และรหัสอ้างอิงนี้เมื่อมาถึงร้าน",
                        qrData,
                        refKey,
                        false
                    );
                    cart = [];
                    saveCart();
                    updateCartUI();
                } else {
                    showResultModal(
                        "<i class='fa-solid fa-check-circle'></i> จองโต๊ะสำเร็จ!",
                        msgPrefix + "นกฮูกจะนำจดหมายยืนยันไปส่งให้คุณเร็วๆนี้ 🦉✉️<br>โปรดแสดง QR Code และรหัสอ้างอิงนี้เมื่อมาถึงร้าน",
                        qrData,
                        refKey,
                        false
                    );
                }
                bookingForm.reset();

            } catch (err) {
                console.error('Supabase Error:', err);
                alert('เกิดข้อผิดพลาดในการจองโต๊ะ โปรดลองอีกครั้ง: ' + err.message);
            }
        });
    }

    // --- Global Cart Logic with LocalStorage ---
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const openCartBtns = document.querySelectorAll('#open-cart-btn, .cart-btn');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartCountEls = document.querySelectorAll('.cart-count');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    
    // Load cart from localStorage or initialize empty
    let cart = JSON.parse(localStorage.getItem('magic_cart')) || [];

    function saveCart() {
        localStorage.setItem('magic_cart', JSON.stringify(cart));
    }

    function updateCartUI() {
        cartCountEls.forEach(el => el.textContent = cart.length);
        
        if (!cartSidebar) return; // If sidebar doesn't exist on this page, just update counts

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<div class="empty-cart"><i class="fa-solid fa-ghost"></i><p>ตะกร้าของคุณยังว่างเปล่า...</p></div>`;
            cartTotalPriceEl.textContent = '0 ฿';
            return;
        }

        let total = 0;
        cartItemsContainer.innerHTML = '';
        cart.forEach((item, index) => {
            total += item.price;
            cartItemsContainer.innerHTML += `
                <div class="cart-item-row">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <span class="cart-item-price">${item.price} ฿</span>
                    </div>
                    <button class="remove-item-btn" data-index="${index}" style="background:transparent; border:none; color:#ff4d4d; font-size:1.2rem; cursor:pointer;"><i class="fa-solid fa-trash"></i></button>
                </div>
            `;
        });
        cartTotalPriceEl.textContent = `${total} ฿`;

        // Attach remove events
        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.closest('button').getAttribute('data-index');
                cart.splice(idx, 1);
                saveCart();
                updateCartUI();
            });
        });
    }

    // Initial update on page load
    updateCartUI();

    // Add to cart buttons (only on menu page)
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    if (addToCartBtns) {
        addToCartBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation(); createSparkles(e.clientX, e.clientY);
                const itemId = e.target.closest('button').getAttribute('data-id');
                cart.push(menuItems[itemId]);
                saveCart();
                updateCartUI();
                
                const cartIcon = document.querySelector('.fa-shopping-cart');
                if (cartIcon) {
                    cartIcon.style.transform = 'scale(1.5)';
                    cartIcon.style.color = '#fff';
                    setTimeout(() => { cartIcon.style.transform = 'scale(1)'; cartIcon.style.color = ''; }, 200);
                }
                
                if (cartSidebar) {
                    cartSidebar.classList.add('open');
                    cartOverlay.classList.add('active');
                }
            });
        });
    }

    if (openCartBtns && cartSidebar) {
        openCartBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation(); createSparkles(e.clientX, e.clientY);
                cartSidebar.classList.add('open');
                cartOverlay.classList.add('active');
            });
        });

        closeCartBtn.addEventListener('click', (e) => {
            e.stopPropagation(); createSparkles(e.clientX, e.clientY);
            cartSidebar.classList.remove('open');
            cartOverlay.classList.remove('active');
        });

        // Booking from Cart
        const openBookingBtnCart = document.querySelector('.open-booking-btn-cart');
        if (openBookingBtnCart) {
            openBookingBtnCart.addEventListener('click', (e) => {
                e.stopPropagation(); createSparkles(e.clientX, e.clientY);
                if (cart.length === 0) {
                    alert('กรุณาเลือกเมนูเวทมนตร์ใส่ตะกร้าก่อนทำการจองโต๊ะพร้อมเมนูครับ!');
                    return;
                }
                cartSidebar.classList.remove('open');
                cartOverlay.classList.remove('active');
                if (bookingModal) {
                    if (bookingCartNote) bookingCartNote.style.display = 'block'; // Show note
                    bookingModal.classList.add('active');
                }
            });
        }

        // Checkout from Cart
        const openCheckoutBtnCart = document.querySelector('.open-checkout-btn-cart');
        if (openCheckoutBtnCart) {
            openCheckoutBtnCart.addEventListener('click', (e) => {
                e.stopPropagation(); createSparkles(e.clientX, e.clientY);
                if (cart.length === 0) {
                    alert('กรุณาเลือกเมนูเวทมนตร์ใส่ตะกร้าก่อนทำการสั่งซื้อครับ!');
                    return;
                }
                cartSidebar.classList.remove('open');
                cartOverlay.classList.remove('active');
                if (checkoutModal) {
                    // Update price in checkout modal
                    let total = cart.reduce((sum, item) => sum + item.price, 0);
                    if (checkoutTotalPriceEl) checkoutTotalPriceEl.textContent = `${total} ฿`;
                    checkoutModal.classList.add('active');
                }
            });
        }

        cartOverlay.addEventListener('click', () => {
            cartSidebar.classList.remove('open');
            cartOverlay.classList.remove('active');
            if(bookingModal) bookingModal.classList.remove('active');
            if(hatModal) hatModal.classList.remove('active');
            if(checkoutModal) checkoutModal.classList.remove('active');
        });
    }

    // Modals overlay click to close
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });

    // --- Dynamic Result Modal Generator ---
    function showResultModal(title, message, qrData, refKey, isPromptPay) {
        let modal = document.getElementById('result-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'result-modal';
            modal.className = 'modal-overlay';
            modal.innerHTML = `
                <div class="modal-content result-content" style="max-width: 400px;">
                    <div class="modal-header" style="justify-content: center; position: relative;">
                        <h2 id="result-title" style="font-size: 1.5rem;">Title</h2>
                        <button id="close-result" class="close-btn" style="position: absolute; right: 20px;"><i class="fa-solid fa-xmark"></i></button>
                    </div>
                    <div class="modal-body">
                        <p id="result-message" style="margin-bottom: 15px;">Message</p>
                        
                        <div id="qr-container" style="display: none; background: #fff; padding: 10px; border-radius: 8px; margin: 0 auto 15px auto; width: 100%; max-width: 280px;">
                            <img id="result-qr" src="" alt="QR Code" style="width: 100%; height: auto; display: block;">
                        </div>

                        <div id="promptpay-details" style="display: none; text-align: center; margin-bottom: 15px;">
                            <!-- We hide the extra text because the uploaded image already contains all details -->
                        </div>

                        <div id="result-ref-box" class="ref-key-box" style="display: none;">
                            รหัสอ้างอิง: <strong id="result-ref-key"></strong>
                        </div>
                        <button id="result-ok-btn" class="btn btn-primary w-100" style="margin-top: 15px;"><i class="fa-solid fa-check"></i> ตกลง</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);

            document.getElementById('close-result').addEventListener('click', () => {
                modal.classList.remove('active');
            });
            document.getElementById('result-ok-btn').addEventListener('click', () => {
                modal.classList.remove('active');
            });
            modal.addEventListener('click', (e) => {
                if(e.target === modal) modal.classList.remove('active');
            });
        }

        document.getElementById('result-title').innerHTML = title;
        document.getElementById('result-message').innerHTML = message;
        
        const qrContainer = document.getElementById('qr-container');
        const qrImg = document.getElementById('result-qr');
        if (qrData) {
            if (qrData.startsWith('assets/')) {
                qrImg.src = qrData;
            } else {
                qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}`;
            }
            qrContainer.style.display = 'block';
        } else {
            qrContainer.style.display = 'none';
        }

        const ppDetails = document.getElementById('promptpay-details');
        if (isPromptPay) {
            ppDetails.style.display = 'block';
        } else {
            ppDetails.style.display = 'none';
        }

        const refBox = document.getElementById('result-ref-box');
        if (refKey) {
            document.getElementById('result-ref-key').innerText = refKey;
            refBox.style.display = 'block';
        } else {
            refBox.style.display = 'none';
        }

        modal.classList.add('active');
    }

    // Staff Login Handler
    const staffBtns = document.querySelectorAll('.staff-login-btn');
    staffBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'admin.html';
        });
    });

});
