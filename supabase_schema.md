# โครงสร้างฐานข้อมูล Supabase (Database Schema)

จากข้อกำหนดความต้องการ (SRS) ของระบบร้านคาเฟ่เวทมนตร์ (จองโต๊ะและสั่งอาหารกลับบ้าน) ขอเสนอโครงสร้างตารางฐานข้อมูล Supabase ดังนี้ครับ

---

## 1. ตาราง `bookings` (ข้อมูลการจองโต๊ะเวทมนตร์)
ใช้สำหรับเก็บข้อมูลลูกค้าที่ต้องการจองโต๊ะทานที่ร้าน

| Column Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` | Primary Key, Default: `uuid_generate_v4()` | รหัสอ้างอิงการจอง |
| `customer_name` | `text` | Not Null | ชื่อ-นามสกุล ของผู้จอง |
| `guests_count` | `int4` | Not Null | จำนวนที่นั่งที่ต้องการ |
| `booking_datetime` | `timestamptz` | Not Null | วันและเวลาที่จองโต๊ะ |
| `status` | `text` | Default: `'pending'` | สถานะ: `pending`, `confirmed`, `completed`, `cancelled` |
| `created_at` | `timestamptz` | Default: `now()` | วันเวลาที่ทำรายการจอง |

**ตัวอย่างข้อมูล (5 แถว):**
| id | customer_name | guests_count | booking_datetime | status | created_at |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `uuid-1...` | แฮร์รี่ พอตเตอร์ | 2 | 2026-06-25 18:00:00+07 | pending | 2026-06-21 11:00:00+07 |
| `uuid-2...` | เฮอร์ไมโอนี่ เกรนเจอร์ | 4 | 2026-06-26 12:30:00+07 | confirmed | 2026-06-21 12:15:00+07 |
| `uuid-3...` | รอน วีสลีย์ | 6 | 2026-06-27 19:00:00+07 | pending | 2026-06-21 13:40:00+07 |
| `uuid-4...` | เดรโก มัลฟอย | 1 | 2026-06-28 10:00:00+07 | cancelled | 2026-06-21 14:05:00+07 |
| `uuid-5...` | อัลบัส ดัมเบิลดอร์ | 2 | 2026-06-30 15:00:00+07 | completed | 2026-06-21 15:30:00+07 |

---

## 2. ตาราง `orders` (ข้อมูลการสั่งอาหารกลับบ้าน)
ใช้สำหรับเก็บข้อมูลเมื่อลูกค้าทำการสั่งอาหารผ่านระบบตระกร้า

| Column Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` | Primary Key, Default: `uuid_generate_v4()` | รหัสอ้างอิงคำสั่งซื้อ |
| `customer_name` | `text` | Not Null | ชื่อผู้รับ (ถ้ามีช่องให้กรอกเพิ่มในอนาคต) |
| `delivery_address` | `text` | Not Null | ที่อยู่สำหรับจัดส่ง (นกฮูก) |
| `payment_method` | `text` | Not Null | วิธีชำระเงิน (`cash`, `transfer`, `gringotts`) |
| `total_price` | `numeric` | Not Null | ราคารวมสุทธิ |
| `items` | `jsonb` | Not Null | รายการอาหารที่สั่ง (เก็บเป็น JSON เพื่อความง่าย) |
| `status` | `text` | Default: `'preparing'` | สถานะ: `preparing`, `delivering`, `completed` |
| `created_at` | `timestamptz` | Default: `now()` | วันเวลาที่สั่งอาหาร |

*(หมายเหตุ: การใช้ `jsonb` สำหรับคอลัมน์ `items` จะช่วยให้การเขียนระบบด้วย Vanilla JS ง่ายขึ้นมาก เพราะโยน Array ของตะกร้าเข้าไปเก็บได้เลยโดยไม่ต้องแยกอีกตาราง)*

**ตัวอย่างข้อมูล (5 แถว):**
| id | delivery_address | payment_method | total_price | items (JSONB) | status | created_at |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `uuid-a...` | หอพักกริฟฟินดอร์... | cash | 150.00 | `[{"name": "บัตเตอร์เบียร์", "qty": 1, "price": 150}]` | preparing | 2026-06-21 11... |
| `uuid-b...` | กระท่อมแฮกริด... | transfer | 290.00 | `[{"name": "เค้กช็อกโกแลตกบ", "price": 180}, {"name": "ทรัฟเฟิล...", "price": 110}]` | delivering | 2026-06-21 12... |
| `uuid-c...` | ตรอกไดแอกอน... | gringotts | 120.00 | `[{"name": "คัพเค้กหมวกคัดสรร", "qty": 1, "price": 120}]` | completed | 2026-06-21 13... |
| `uuid-d...` | กระทรวงเวทมนตร์... | cash | 300.00 | `[{"name": "บัตเตอร์เบียร์", "qty": 2, "price": 150}]` | preparing | 2026-06-21 14... |
| `uuid-e...` | บ้านเลขที่ 4 ซอยพรีเว็ต... | transfer | 190.00 | `[{"name": "เค้กกระถางแมนเดรก", "qty": 1, "price": 190}]` | completed | 2026-06-21 15... |

---

## 3. คำแนะนำสำหรับการอ่าน/เขียนข้อมูลบนหน้าเว็บ (Frontend)

ในการเชื่อมต่อ Vanilla JavaScript กับ Supabase คุณควรปฏิบัติตามแนวทางต่อไปนี้:

### การตั้งค่า (Setup)
1. ติดตั้ง Supabase JS SDK ผ่าน CDN ในไฟล์ HTML ทุกหน้า:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
   ```
2. สร้างตัวแปรเชื่อมต่อในไฟล์ `main.js`:
   ```javascript
   const supabaseUrl = 'https://YOUR_PROJECT_ID.supabase.co';
   const supabaseKey = 'YOUR_ANON_KEY';
   const supabase = supabase.createClient(supabaseUrl, supabaseKey);
   ```

### การเขียนข้อมูล (Insert Data)
**1. เมื่อลูกค้ากด "ยืนยันการจองคิว" (Insert to `bookings`)**
```javascript
const { data, error } = await supabase
  .from('bookings')
  .insert([
    { 
      customer_name: "เนวิลล์ ลองบัตทอม", 
      guests_count: 2, 
      booking_datetime: "2026-06-25T18:00:00" 
    }
  ]);
// ตรวจสอบ error และแสดง alert ความสำเร็จ
```

**2. เมื่อลูกค้ากด "ยืนยันการสั่งซื้อ" จากตะกร้า (Insert to `orders`)**
```javascript
// ดึงข้อมูล cart จาก LocalStorage และยอดรวม
const { data, error } = await supabase
  .from('orders')
  .insert([
    { 
      delivery_address: "ห้องสมุดฮอกวอตส์", 
      payment_method: "cash",
      total_price: 320,
      items: cart // อาร์เรย์ของตะกร้าสินค้า โยนเข้าไปเก็บใน JSONB ได้เลย
    }
  ]);
// ตรวจสอบ error, แจ้งเตือน, และเคลียร์ cart
```

### การอ่านข้อมูล (Fetch Data) - สำหรับหน้า Admin ในอนาคต
**ดึงข้อมูลรายการที่ต้องทำ (Real-time / Select)**
```javascript
// ดึงออเดอร์ที่กำลังเตรียม
const { data: orders, error } = await supabase
  .from('orders')
  .select('*')
  .eq('status', 'preparing')
  .order('created_at', { ascending: false });
```

### ความปลอดภัย (Row Level Security - RLS)
- **การเขียน:** เปิดสิทธิ์ (Enable RLS) ให้ผู้ใช้ทั่วไป (Anon) สามารถ `INSERT` ข้อมูลลงตาราง `bookings` และ `orders` ได้
- **การอ่าน/แก้ไข:** ตั้งเงื่อนไข RLS ไม่ให้ผู้ใช้ทั่วไป (Anon) สามารถ `SELECT`, `UPDATE`, `DELETE` ได้เด็ดขาด เพื่อป้องกันไม่ให้ลูกค้าคนอื่นเห็นข้อมูลการจองหรือที่อยู่จัดส่งของลูกค้าท่านอื่น (การอ่านและอัปเดตควรสงวนไว้สำหรับ User ที่ Login ในฐานะ Admin เท่านั้น)
