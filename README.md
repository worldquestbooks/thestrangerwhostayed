# The Stranger Who Stayed — Lynn & Taan

เว็บไทม์ไลน์มังงะเรื่องของเรา เพิ่มบทใหม่ได้เรื่อยๆ

## โครงสร้างไฟล์

```
index.html        ← หน้าเว็บ (ไม่ต้องแก้)
story.js          ← ข้อมูลทุกบท (แก้ไฟล์นี้ไฟล์เดียว)
images/
  ch1/
    cover.png     ← ปกบท
    p1.png        ← หน้า 1
    p2.png        ← หน้า 2 ...
  ch2/
    ...
```

## ขึ้น GitHub Pages ครั้งแรก

1. สร้าง repo ใหม่ใน GitHub เช่น `ourstory`
2. กด **Add file → Upload files** แล้วลาก `index.html`, `story.js`, `README.md` ขึ้นไป แล้วกด **Commit changes**
3. ไปที่ **Settings → Pages** เลือก Branch `main` / folder `/ (root)` แล้วกด **Save**
4. รอ 1–2 นาที เว็บจะอยู่ที่ `https://<username>.github.io/ourstory/`

## เพิ่มรูปของแต่ละบท

1. ใน repo กด **Add file → Upload files**
2. ลากโฟลเดอร์ `images` จากเครื่องขึ้นไปทั้งโฟลเดอร์ หรือตั้งชื่อไฟล์ตามนี้ให้ตรงเป๊ะ
   - `images/ch1/cover.png`
   - `images/ch1/p1.png`, `images/ch1/p2.png` …
3. ชื่อไฟล์ต้องเป็นตัวเล็ก และนามสกุล `.png` (ใช้ไฟล์จาก ChatGPT ได้เลย แค่เปลี่ยนชื่อ)

## เพิ่มบทใหม่

1. เปิด `story.js` ใน GitHub แล้วกดไอคอนดินสอ ✏️
2. copy บล็อกของบทล่าสุด `{ ... }` มาวางต่อ แล้วแก้ข้อมูล
3. `pages` = จำนวนหน้า (ไม่นับปก)
4. ยังไม่มีรูปให้ใส่ `status: "soon"` มีรูปครบแล้วเปลี่ยนเป็น `"ready"`
5. กด **Commit changes**

## ลิงก์ตรงไปที่บท

ใส่ `#ch3` ต่อท้ายลิงก์เพื่อเปิดบทที่ 3 ทันที เหมาะสำหรับทำ QR code
`https://<username>.github.io/ourstory/#ch3`
