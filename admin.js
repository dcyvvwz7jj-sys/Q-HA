const supabaseUrl = 'https://zbvreaxwxanbpvparits.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpidnJlYXh3eGFuYnB2cGFyaXRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE5ODc4ODEsImV4cCI6MjA5NzU2Mzg4MX0.f_A76LxNJLGs4WMHBk49LpKJ2sqpAuR7nt598Pp2hx0';
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

document.addEventListener('DOMContentLoaded', () => {
    // Current date display
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateEl = document.getElementById('current-date');
    if (dateEl) {
        dateEl.innerText = "📅 " + new Date().toLocaleDateString('th-TH', dateOptions);
    }

    let queues = [];
    const tbody = document.getElementById('queue-body');
    let currentCheckinId = null;
    const tableModal = document.getElementById('table-modal');
    const assignInput = document.getElementById('assign-table-input');
    
    async function fetchBookings() {
        if (!tbody) return;
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 20px;">กำลังโหลดข้อมูลเวทมนตร์... 🦉<br><small>(Fetching from Supabase)</small></td></tr>';
        
        try {
            // ดึงข้อมูลการจองทั้งหมดที่ยังไม่ยกเลิก
            const { data, error } = await supabaseClient
                .from('bookings')
                .select('*')
                .order('booking_date', { ascending: true })
                .order('time_slot', { ascending: true });
                
            if (error) throw error;
            
            queues = data.map(row => ({
                id: row.id,
                time: row.time_slot,
                date: row.booking_date,
                ref: row.ref_key,
                name: row.customer_name,
                pax: row.guests_count,
                status: row.status === 'booked' ? 'Booked' : (row.status === 'arrived' ? 'Arrived' : 'No-show'),
                table: row.table_number
            }));
            
            renderTable();
        } catch (err) {
            console.error(err);
            tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color: #e74c3c;">เกิดข้อผิดพลาดในการโหลดข้อมูล</td></tr>';
        }
    }

    function renderTable() {
        if (!tbody) return;
        tbody.innerHTML = '';
        if (queues.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 20px;">ไม่มีคิวการจองในขณะนี้ 🪄</td></tr>';
            return;
        }

        queues.forEach(q => {
            let statusBadge = '';
            if(q.status === 'Booked') statusBadge = `<span class="badge badge-booked">Booked</span>`;
            else if(q.status === 'Arrived') statusBadge = `<span class="badge badge-arrived">Arrived</span>`;
            else if(q.status === 'No-show') statusBadge = `<span class="badge badge-noshow">No-show</span>`;

            let actionHtml = '';
            if(q.status === 'Booked') {
                actionHtml = `
                    <button class="action-btn btn-checkin" data-id="${q.id}"><i class="fa-solid fa-check"></i> Check-in</button>
                    <button class="action-btn btn-noshow" data-id="${q.id}"><i class="fa-solid fa-times"></i> No-show</button>
                `;
            } else if (q.status === 'Arrived') {
                actionHtml = `<span style="color:var(--color-gold); font-weight: bold;"><i class="fa-solid fa-chair"></i> โต๊ะ: ${q.table}</span>`;
            } else {
                actionHtml = `<span style="color:#7f8c8d;"><i class="fa-solid fa-ban"></i> (ยกเลิกคิว)</span>`;
            }

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-weight: bold;">${q.time}<br><small style="color:#888;">${q.date}</small></td>
                <td style="font-family: monospace; color: var(--color-gold); font-size: 1.1rem;">${q.ref}</td>
                <td>${q.name}</td>
                <td><i class="fa-solid fa-user"></i> ${q.pax}</td>
                <td>${statusBadge}</td>
                <td>${actionHtml}</td>
            `;
            tbody.appendChild(tr);
        });
        attachListeners();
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
                        fetchBookings(); // Refresh table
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
                fetchBookings(); // Refresh table
            } catch (err) {
                alert('อัปเดตไม่สำเร็จ: ' + err.message);
            }
        });
    }

    // Load initial data
    fetchBookings();
});
