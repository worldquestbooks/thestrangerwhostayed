/* =========================================================
   OUR STORY — แก้ไฟล์นี้ไฟล์เดียวพอ
   ---------------------------------------------------------
   แต่ละวัน = 1 จุดบนไทม์ไลน์ เรียงตามลำดับในรายการ
   ป้ายเดือน (เช่น "Nov 2022") ขึ้นให้อัตโนมัติ

     date  : วันที่แบบ ปี-เดือน-วัน เช่น "2023-03-05"
             (ใช้ตั้งชื่อโฟลเดอร์รูป และทำป้ายเดือน)
     show  : (ไม่ใส่ก็ได้) ข้อความวันที่ที่อยากโชว์แทน เช่น "2–6 Feb 2023"
     title : ชื่อเหตุการณ์
     pages : จำนวนหน้ามังงะของวันนี้
     cover : true = มีรูปปก (สำหรับทริป/วันใหญ่)
     big   : true = วันสำคัญ (จุดหัวใจสีแดง)
     id    : (ไม่ใส่ก็ได้) ใช้เมื่อมี 2 เหตุการณ์วันเดียวกัน
             จะใช้เป็นชื่อโฟลเดอร์แทน date

   รูปเก็บที่:  images/<date>/p1.png, p2.png ...
   ถ้ามีปก:     images/<date>/cover.png

   เพิ่มวันใหม่: copy บรรทัดสุดท้ายมาวางต่อ แล้วแก้ข้อมูล
   ข้อควรระวัง: ทุกบรรทัดต้องคั่นด้วย , (comma)
   ========================================================= */

const STORY = {
  title: "The Stranger Who Stayed",
  subtitle: "The story of Lynn & Taan",
  metOn: "2022-10-30",
  togetherSince: "2022-12-01",
  ending: "And the story is still being written…",

  // รหัสผ่านหน้าแรก: เก็บเป็นรหัสลับ (SHA-256) ไม่ใช่ตัวรหัสจริง
  // รหัสตอนนี้ = วันที่เจอกัน 30102022  อยากเปลี่ยนรหัส บอก Claude ให้สร้างค่าใหม่ให้
  // ลบบรรทัด passwordHash ออก = ไม่ต้องใส่รหัส
  passwordHint: "The day we first met (DDMMYYYY)",
  passwordHash: "b623fb50b76b5debea95a41606cdd2801b83b53d4871cf2cb4c464fc5367fab0",

  events: [
    { date: "2022-10-30", title: "The night we met", pages: 6, cover: true, big: true },
    { date: "2022-11-01", show: "Early Nov 2022", title: "A thank-you message", pages: 1 },
    { date: "2022-11-05", title: "Archery, pavlova & 23 km", pages: 5, cover: true },
    { date: "2022-11-20", title: "Moo foi & talks in the car", pages: 2 },
    { date: "2022-11-24", title: "Apple cider", pages: 2 },
    { date: "2022-12-01", title: "Will you be my girlfriend?", pages: 2, big: true },
    { date: "2022-12-15", show: "Dec 2022", title: "Building our home", pages: 2 },
    { date: "2022-12-24", title: "First Christmas Eve", pages: 1 },
    { date: "2022-12-25", title: "A song on the piano", pages: 1 },
    { date: "2022-12-31", title: "Laser tag & first New Year", pages: 1 },
    { date: "2023-01-07", title: "Pattaya café hopping", pages: 2 },
    { date: "2023-02-02", show: "2–6 Feb 2023", title: "Vietnam with everyone", pages: 5, cover: true },
    { date: "2023-02-11", title: "Take Your Time exhibition", pages: 1, cover: true },
    { date: "2023-02-14", title: "First Valentine's", pages: 1, big: true },
    { date: "2023-02-18", show: "18–20 Feb 2023", title: "Kanchanaburi", pages: 3 },
    { date: "2023-03-02", title: "A lazy day at home", pages: 1 },
    { date: "2023-03-05", title: "Pattaya with Oil, Taeng & Cheraim", pages: 2 , cover:true },
    { date: "2023-03-12", title: "Auntie Thanwa's visit", pages: 1 },
    { date: "2023-03-13", title: "Open-face sandwich workshop", pages: 2 },
    { date: "2023-03-22", title: "Chocolate mouths at Cold Stone", pages: 1 },
    { date: "2023-03-25", title: "The hanger army", pages: 1 },
    { date: "2023-04-06", show: "6–9 Apr 2023", title: "Khao Lak, just the two of us", pages: 7, cover: true },
    { date: "2023-05-09", title: "A wedding & café hopping in Kanchanaburi", pages: 1 },
    { date: "2023-05-13", show: "13–14 May 2023", title: "Slow mornings, onsen & tea", pages: 2 },
    { date: "2023-06-02", title: "The shape-shifting robot", pages: 1 },
    { date: "2023-06-10", show: "10–12 Jun 2023", title: "Guangzhou with Oil", pages: 6, cover: true },
    { date: "2023-06-30", title: "Happy 6 months", pages: 1, big: true },
    { date: "2023-07-01", title: "Café hopping at Tiengna", pages: 1 },
    { date: "2023-07-02", title: "Caught dancing", pages: 1 },
    { date: "2023-07-28", title: "Our usual spot in Kanchanaburi", pages: 1 },
    { date: "2023-07-29", title: "Secret seafood buffet", pages: 1 },
    { date: "2023-08-01", title: "Morning workout, matching rings", pages: 1 },
    { date: "2023-08-03", title: "Taan's birthday: Opa!", pages: 3, big: true },
    { date: "2023-08-12", show: "12–14 Aug 2023", title: "Pattaya & the best hotel breakfast", pages: 4, cover: true },
    { date: "2023-08-21", title: "The famous carrot cake", pages: 1 },
    { date: "2023-08-27", title: "Shabu party with friends", pages: 1 },
    { date: "2023-09-03", title: "A birthday surprise… of the wrong kind", pages: 1 },
    { date: "2023-09-08", title: "Legendary sushi at Tomomi", pages: 1 },
    { date: "2023-09-09", show: "9–10 Sep 2023", title: "Sneaking off to Hua Hin", pages: 1 },
    { date: "2023-09-23", title: "Shabu party, round two", pages: 1 },
    { date: "2023-09-27", show: "27–30 Sep 2023", title: "Khao Yai: all aboard the family train", pages: 5, cover: true, big: true },
    { date: "2023-10-13", title: "Sunrise ride & a day with Cooper", pages: 1 },
    { date: "2023-10-22", title: "Morning workout, afternoon knockout", pages: 1 },
    { date: "2023-10-24", show: "24–25 Oct 2023", title: "Hospital stay & pork crisps", pages: 1 },
    { date: "2023-10-31", title: "Trick or treat!", pages: 1 },
    { date: "2023-11-04", title: "Flowers from Pak Khlong Talat", pages: 1 },
    { date: "2023-11-11", title: "Flower market, round two", pages: 1 },
    { date: "2023-11-15", show: "15–19 Nov 2023", title: "Missing you (and your swollen eye)", pages: 2 },
    { date: "2023-11-25", title: "Our first Christmas tree", pages: 1 },
    { date: "2023-11-28", title: "Packing for Japan", pages: 1 },
    { date: "2023-12-05", title: "A dad for the day", pages: 1, big: true },
    { date: "2023-12-09", show: "9–17 Dec 2023", title: "Japan: Taan's first time", pages: 14, cover: true, big: true }
  ]
};
