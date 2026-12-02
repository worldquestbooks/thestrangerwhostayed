/* =========================================================
   OUR STORY — แก้ไฟล์นี้ไฟล์เดียวพอ
   ---------------------------------------------------------
   รูปเก็บตามบทเหมือนเดิม:
     images/ch1/cover.png   = ปกบท
     images/ch1/p1.png, p2.png ...  = หน้ามังงะของบทนั้น

   แต่ละบทมี moments = วันต่างๆ บนไทม์ไลน์
     date  : วันที่ที่จะโชว์
     title : ชื่อเหตุการณ์
     pages : หน้าไหนของบทนี้เป็นของวันนี้ เช่น [3, 4]
     big   : true = วันสำคัญ (จุดใหญ่ สีแดง)

   เพิ่มวันใหม่: copy บรรทัด moment มาวางต่อ แล้วแก้
   เพิ่มบทใหม่: copy บล็อกบททั้งก้อน { ... } มาวางต่อ
   ยังไม่มีรูป: ใส่ status: "soon"   มีรูปครบ: status: "ready"
   ข้อควรระวัง: ทุกบล็อกต้องคั่นด้วย , (comma)
   ========================================================= */

const STORY = {
  title: "The Stranger Who Stayed",
  subtitle: "The story of Lynn & Taan",
  metOn: "2022-10-30",
  togetherSince: "2022-12-01",
  ending: "And the story is still being written…",

  chapters: [
    {
      number: 1, title: "The Stranger Who Stayed", status: "ready",
      moments: [
        { date: "30 Oct 2022", title: "The night we met", pages: [1, 2, 3, 4, 5], big: true }
      ]
    },
    {
      number: 2, title: "Thank You, Finally", status: "ready",
      moments: [
        { date: "Nov 2022",   title: "A thank-you message", pages: [1] },
        { date: "5 Nov 2022", title: "Archery, pavlova & 23 km", pages: [2, 3, 4, 5] }
      ]
    },
    {
      number: 3, title: "Never Apart", status: "ready",
      moments: [
        { date: "20 Nov 2022", title: "Moo foi & talks in the car", pages: [1, 2] },
        { date: "24 Nov 2022", title: "Apple cider", pages: [3, 4] },
        { date: "1 Dec 2022",  title: "Will you be my girlfriend?", pages: [5], big: true }
      ]
    },
    {
      number: 4, title: "Making a Home", status: "ready",
      moments: [
        { date: "Dec 2022",    title: "Building our space", pages: [1, 2] },
        { date: "24 Dec 2022", title: "First Christmas Eve", pages: [3] },
        { date: "25 Dec 2022", title: "A song on the piano", pages: [4] },
        { date: "31 Dec 2022", title: "Laser tag & first New Year", pages: [5] },
        { date: "7 Jan 2023",  title: "Pattaya café hopping", pages: [6] }
      ]
    },
    {
      number: 5, title: "Lost in the Fog", status: "ready",
      moments: [
        { date: "2–6 Feb 2023", title: "Vietnam with everyone", pages: [1, 2, 3, 4] }
      ]
    },
    {
      number: 6, title: "Take Your Time", status: "ready",
      moments: [
        { date: "11 Feb 2023",    title: "Take Your Time exhibition", pages: [1] },
        { date: "14 Feb 2023",    title: "First Valentine's", pages: [2], big: true },
        { date: "18–20 Feb 2023", title: "Kanchanaburi", pages: [3, 4] }
      ]
    },
    {
      number: 7, title: "To be continued", status: "soon",
      moments: []
    }
  ]
};
