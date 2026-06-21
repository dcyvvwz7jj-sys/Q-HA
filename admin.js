const supabaseUrl = 'https://zbvreaxwxanbpvparits.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpidnJlYXh3eGFuYnB2cGFyaXRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE5ODc4ODEsImV4cCI6MjA5NzU2Mzg4MX0.f_A76LxNJLGs4WMHBk49LpKJ2sqpAuR7nt598Pp2hx0';
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

document.addEventListener('DOMContentLoaded', () => {
    // Auth UI Logic
    const loginScreen = document.getElementById('admin-login-screen');
    const dashboardContent = document.getElementById('admin-dashboard-content');
    const passInput = document.getElementById('admin-pass-input');
    const loginSubmit = document.getElementById('admin-login-submit');
    const loginError = document.getElementById('admin-login-error');

    function checkAuth() {
        if (sessionStorage.getItem('isStaff') === 'true') {
            if (loginScreen) loginScreen.style.display = 'none';
            if (dashboardContent) dashboardContent.style.display = 'block';
            fetchBookings(); // Start fetching data
        } else {
            if (loginScreen) loginScreen.style.display = 'flex';
            if (dashboardContent) dashboardContent.style.display = 'none';
        }
    }

    if (loginSubmit) {
        loginSubmit.addEventListener('click', () => {
            if (passInput.value === '1111') {
                sessionStorage.setItem('isStaff', 'true');
                checkAuth();
            } else {
                loginError.style.display = 'block';
                passInput.value = '';
            }
        });
        passInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') loginSubmit.click();
        });
    }

    // Check Auth on load
    checkAuth();
    // Logout Handler
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('isStaff');
            window.location.href = 'index.html';
        });
    }

    // Current date display
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateEl = document.getElementById('current-date');
    if (dateEl) {
        dateEl.innerText = "📅 " + new Date().toLocaleDateString('th-TH', dateOptions);
    }

    let queues = [];
    let ordersList = [];
    const tbody = document.getElementById('queue-body');
    const orderBody = document.getElementById('order-body');
    let currentCheckinId = null;
    const tableModal = document.getElementById('table-modal');
    const assignInput = document.getElementById('assign-table-input');
    
    async function fetchBookings() {
        if (!tbody || !orderBody) return;
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px;">กำลังโหลดคิว... 🦉</td></tr>';
        orderBody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px;">กำลังโหลดออเดอร์... 🍲</td></tr>';
        
        try {
            const [bookingsRes, ordersRes] = await Promise.all([
                supabaseClient.from('bookings').select('*').order('booking_date', { ascending: true }).order('time_slot', { ascending: true }),
                supabaseClient.from('orders').select('*').order('created_at', { ascending: false })
            ]);
                
            if (bookingsRes.error) throw bookingsRes.error;
            if (ordersRes.error) throw ordersRes.error;
            
            queues = bookingsRes.data.map(row => ({
                id: row.id,
                time: row.time_slot,
                date: row.booking_date,
                ref: row.ref_key,
                name: row.customer_name,
                pax: row.guests_count,
                status: row.status === 'booked' ? 'Booked' : (row.status === 'arrived' ? 'Arrived' : 'No-show'),
                table: row.table_number
            }));

            ordersList = ordersRes.data;
            
            renderTable();
            renderOrders();
        } catch (err) {
            console.error(err);
            tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; color: #e74c3c;">เกิดข้อผิดพลาดในการโหลดข้อมูลคิว</td></tr>';
            orderBody.innerHTML = '<tr><td colspan="4" style="text-align:center; color: #e74c3c;">เกิดข้อผิดพลาดในการโหลดข้อมูลออเดอร์</td></tr>';
        }
    }

    function renderTable() {
        if (!tbody) return;
        tbody.innerHTML = '';
        if (queues.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px;">ไม่มีคิวการจองในขณะนี้ 🪄</td></tr>';
            return;
        }

        queues.forEach(q => {
            const hasOrder = ordersList.some(o => o.ref_key === q.ref);
            const orderBadge = hasOrder ? `<div style="margin-top: 5px;"><span class="badge" style="background:#f39c12; font-size:0.8rem; padding: 3px 8px;"><i class="fa-solid fa-utensils"></i> มีสั่งอาหารล่วงหน้า</span></div>` : '';

            let statusBadge = '';
            if(q.status === 'Booked') statusBadge = `<span class="badge badge-booked">รอเข้าร้าน</span>`;
            else if(q.status === 'Arrived') statusBadge = `<span class="badge badge-arrived">เช็คอินแล้ว</span>`;
            else if(q.status === 'No-show') statusBadge = `<span class="badge badge-noshow">ไม่มา</span>`;

            let actionHtml = '';
            if(q.status === 'Booked') {
                actionHtml = `
                    <button class="action-btn btn-checkin" data-id="${q.id}" style="margin-bottom: 5px; width: 100%;"><i class="fa-solid fa-check"></i> Check-in</button>
                    <button class="action-btn btn-noshow" data-id="${q.id}" style="width: 100%;"><i class="fa-solid fa-times"></i> No-show</button>
                `;
            } else if (q.status === 'Arrived') {
                actionHtml = `<span style="color:var(--color-gold); font-weight: bold;"><i class="fa-solid fa-chair"></i> โต๊ะ: ${q.table}</span>`;
            } else {
                actionHtml = `<span style="color:#7f8c8d;"><i class="fa-solid fa-ban"></i> (ยกเลิกคิว)</span>`;
            }

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-weight: bold;">${q.time}<br><small style="color:#888;">${q.date}</small></td>
                <td>
                    <div style="font-family: monospace; color: var(--color-gold); font-size: 1.1rem;">${q.ref}</div>
                    <div style="font-weight: bold;">${q.name} <span style="color:#888; font-weight:normal;">(${q.pax} ท่าน)</span></div>
                    ${orderBadge}
                </td>
                <td>${statusBadge}</td>
                <td>${actionHtml}</td>
            `;
            tbody.appendChild(tr);
        });
        attachListeners();
    }

    function renderOrders() {
        if (!orderBody) return;
        orderBody.innerHTML = '';
        if (ordersList.length === 0) {
            orderBody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px;">ไม่มีออเดอร์ในขณะนี้ 🍲</td></tr>';
            return;
        }

        ordersList.forEach(o => {
            let statusBadge = '';
            if(o.status === 'preparing') statusBadge = `<span class="badge badge-booked" style="background:#e67e22;">กำลังปรุง 🍲</span>`;
            else if(o.status === 'delivering') statusBadge = `<span class="badge badge-arrived" style="background:#3498db;">จัดส่ง/เสิร์ฟ 🏍️</span>`;
            else statusBadge = `<span class="badge" style="background:#2ecc71;">เสร็จสิ้น ✅</span>`;

            let actionHtml = '';
            if(o.status === 'preparing') {
                actionHtml = `<button class="action-btn btn-update-order" data-id="${o.id}" data-status="delivering" style="background:#3498db; color:#fff; border:none; padding:5px 10px; border-radius:4px; cursor:pointer; width: 100%;"><i class="fa-solid fa-truck"></i> ส่ง/เสิร์ฟ</button>`;
            } else if (o.status === 'delivering') {
                actionHtml = `<button class="action-btn btn-update-order" data-id="${o.id}" data-status="completed" style="background:#2ecc71; color:#fff; border:none; padding:5px 10px; border-radius:4px; cursor:pointer; width: 100%;"><i class="fa-solid fa-check-double"></i> เสร็จสิ้น</button>`;
            } else {
                actionHtml = `<span style="color:#7f8c8d;"><i class="fa-solid fa-check"></i> ปิดออเดอร์แล้ว</span>`;
            }

            let itemsHtml = (o.items || []).map(i => `• ${i.name} ${i.qty ? 'x'+i.qty : ''}`).join('<br>');

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>
                    <div style="font-family: monospace; color: var(--color-gold); font-size: 1.1rem;">${o.ref_key}</div>
                    <div style="font-size: 0.85rem; margin-top:5px; color:#ddd; max-width: 150px;">${o.delivery_address || '-'}</div>
                </td>
                <td style="font-size:0.9rem; line-height:1.4;">
                    ${itemsHtml}
                    <div style="color:var(--color-gold); margin-top:5px; font-weight:bold;">ยอด: ${o.total_price} ฿</div>
                </td>
                <td>${statusBadge}</td>
                <td>${actionHtml}</td>
            `;
            orderBody.appendChild(tr);
        });

        document.querySelectorAll('.btn-update-order').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                const newStatus = e.currentTarget.getAttribute('data-status');
                try {
                    const { error } = await supabaseClient
                        .from('orders')
                        .update({ status: newStatus })
                        .eq('id', id);
                    if (error) throw error;
                    fetchBookings(); // Refresh both
                } catch (err) {
                    alert('อัปเดตออเดอร์ไม่สำเร็จ: ' + err.message);
                }
            });
        });
    }

    function attachListeners() {
        document.querySelectorAll('.btn-checkin').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                const q = queues.find(x => x.id === id);
                currentCheckinId = id;
                document.getElementById('checkin-info').innerText = `รหัส: ${q.ref} (${q.name}, ${q.pax} ท่าน)`;
                assignInput.value = '';
                tableModal.classList.add('active');
                assignInput.focus();
            });
        });

        document.querySelectorAll('.btn-noshow').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                if(confirm('ยืนยันปรับสถานะเป็น No-show (ลูกค้าไม่มาตามนัด)?')) {
                    const id = e.currentTarget.getAttribute('data-id');
                    try {
                        const { error } = await supabaseClient
                            .from('bookings')
                            .update({ status: 'noshow' })
                            .eq('id', id);
                        if (error) throw error;
                        fetchBookings(); // Refresh tables
                    } catch (err) {
                        alert('อัปเดตไม่สำเร็จ: ' + err.message);
                    }
                }
            });
        });
    }

    if (document.getElementById('cancel-checkin')) {
        document.getElementById('cancel-checkin').addEventListener('click', () => {
            tableModal.classList.remove('active');
        });
    }

    if (document.getElementById('confirm-checkin')) {
        document.getElementById('confirm-checkin').addEventListener('click', async () => {
            if(!assignInput.value.trim()) {
                alert('กรุณาระบุหมายเลขโต๊ะ');
                return;
            }
            const tableNum = assignInput.value.trim();
            const id = currentCheckinId;
            try {
                const { error } = await supabaseClient
                    .from('bookings')
                    .update({ status: 'arrived', table_number: tableNum })
                    .eq('id', id);
                if (error) throw error;
                
                tableModal.classList.remove('active');
                fetchBookings(); // Refresh tables
            } catch (err) {
                alert('อัปเดตไม่สำเร็จ: ' + err.message);
            }
        });
    }

    // --- Tab Navigation Logic ---
    const tabBookings = document.getElementById('tab-bookings');
    const tabOrders = document.getElementById('tab-orders');
    const viewBookings = document.getElementById('view-bookings');
    const viewOrders = document.getElementById('view-orders');

    if (tabBookings && tabOrders) {
        tabBookings.addEventListener('click', () => {
            tabBookings.style.background = 'var(--color-gold)';
            tabBookings.style.color = '#000';
            tabOrders.style.background = 'transparent';
            tabOrders.style.color = 'var(--color-gold)';
            
            viewBookings.style.display = 'block';
            viewOrders.style.display = 'none';
        });

        tabOrders.addEventListener('click', () => {
            tabOrders.style.background = 'var(--color-gold)';
            tabOrders.style.color = '#000';
            tabBookings.style.background = 'transparent';
            tabBookings.style.color = 'var(--color-gold)';
            
            viewOrders.style.display = 'block';
            viewBookings.style.display = 'none';
        });
    }

    // Initial data is loaded by checkAuth() above
});
