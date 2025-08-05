# API Data Dashboard

แดชบอร์ดแสดงข้อมูลจาก API ต่างๆ พร้อมกราฟแบบ Interactive

## คุณสมบัติ

### 📊 แหล่งข้อมูล API
- **Random User API** - ข้อมูลผู้ใช้งานสุ่ม
- **Fake Store API** - ข้อมูลสินค้า
- **JSONPlaceholder** - ข้อมูลโพสต์
- **Mock Weather API** - ข้อมูลสภาพอากาศ (จำลอง)

### 📈 กราฟและการแสดงผล
- **Chart.js** - สำหรับสร้างกราฟต่างๆ
- **Lodash** - สำหรับจัดการข้อมูล
- **Day.js** - สำหรับจัดการวันที่และเวลา

### 🎯 ฟีเจอร์หลัก

#### 1. หน้าภาพรวม (Overview)
- สถิติรวมของข้อมูลทั้งหมด
- กราฟแสดงการกระจายตัวของหมวดห��ู่สินค้า
- กราฟแสดงช่วงราคาสินค้า

#### 2. หน้าผู้ใช้งาน (Users)
- แสดงข้อมูลผู้ใช้งาน 50 คน
- กราฟแสดงการกระจายตัวตามเพศ
- กราฟแสดงการกระจายตัวตามประเทศ
- ปุ่มรีเฟรชข้อมูล

#### 3. หน้าสินค้า (Products)
- แสดงสินค้าทั้งหมดจาก Fake Store API
- ฟิลเตอร์ตามหมวดหมู่
- ฟิลเตอร์ตามช่วงราคา
- กราฟแสดงราคาเฉลี่ยตามหมวดหมู่

#### 4. หน้าโพสต์ (Posts)
- แสดงโพสต์จาก JSONPlaceholder
- ค้นหาโพสต์
- กราฟแสดงจำนวนโพสต์ต่อผู้ใช้

#### 5. หน้าสภาพอากาศ (Weather)
- แสดงข้อมูลสภาพอากาศ (จำลอง)
- ค้นหาตามชื่อเมือง
- กราฟแสดงอุณหภูมิรายชั่วโมง

## การใช้งาน

1. เปิดไฟล์ `index.html` ในเว็��เบราว์เซอร์
2. รอให้ข้อมูลโหลดเสร็จ
3. คลิกแท็บต่างๆ เพื่อดูข้อมูลแต่ละประเภท
4. ใช้ฟิลเตอร์และการค้นหาตามต้องการ

## โครงสร้างไฟล์

```
api-dashboard/
├── index.html          # หน้าหลัก
├── styles.css          # ไฟล์ CSS
├── script.js           # ไฟล์ JavaScript
└── README.md           # คู่มือการใช้งาน
```

## เทคโนโลยีที่ใช้

### Frontend
- HTML5
- CSS3 (Grid, Flexbox, Animations)
- JavaScript (ES6+)

### Libraries
- **Chart.js** - สร้างกราฟ
- **Lodash** - จัดการข้อมูล
- **Day.js** - จัดการวันที่
- **Font Awesome** - ไอคอน
- **Google Fonts** - ฟอนต์

### APIs
- **Random User API** - https://randomuser.me/
- **Fake Store API** - https://fakestoreapi.com/
- **JSONPlaceholder** - https://jsonplaceholder.typicode.com/

## ฟีเจอร์เด่น

### 🎨 UI/UX Design
- Responsive Design รองรับทุกขนาดหน้าจอ
- Modern Gradient Design
- Smooth Animations
- Interactive Charts
- Loading States

### 📱 Mobile Friendly
- ปรับแต่งให้เหมาะกับมือถือ
- Touch-friendly Interface
- Optimized Performance

### ⚡ Performance
- Lazy Loading
- Debounced Search
- Efficient Data Filtering
- Chart Optimization

## การปรับแต่ง

### เพิ่ม API ใหม่
1. เพิ่ม URL ใน object `APIs`
2. สร้างฟังก์ชันโหลดข้อมูล
3. สร้างฟังก์ชันแสดงผล
4. เพิ่มแท็บใหม่ใน HTML

### เพิ่มกราฟใหม่
1. ใช้ฟังก์ชัน helper ที่มีอยู่
2. หรือสร้างฟังก์ชันใหม่สำหรับกราฟประเภทอื่น

## Browser Support
- Chrome (แนะนำ)
- Firefox
- Safari
- Edge

## หมายเหตุ
- ข้อมูลสภาพอากาศเป็นข้อมูลจำลอง เนื่องจากต้องใช้ API Key
- สามารถเพิ่ม API Key จริงได้ในไฟล์ script.js
- ข้อมูลจะโหลดใหม่ทุกครั้งที่รีเฟรชหน้า