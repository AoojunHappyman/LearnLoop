# LearnLoop

แพลตฟอร์มเรียนและทบทวนก่อนสอบสำหรับนักศึกษาหลักสูตร Digital Science and Technology (DST) ใช้งานภาษาไทย พร้อมชื่อรายวิชาภาษาอังกฤษ สร้างด้วย Next.js App Router, React, TypeScript และ Tailwind CSS

**เว็บใช้งานจริง:** [LearnLoop](https://learnloop-study-lab.acousticalpaca8.chatgpt.site) — เปิดให้ทุกคนเข้าถึงผ่านลิงก์

## รายวิชา

| ชั้นปี | รายวิชา | เนื้อหาที่เปิดใช้งาน |
| --- | --- | --- |
| Year 1 | ITDS120 — Fundamentals of Programming | โจทย์เขียน Python 5 บท บทละ 10 ข้อ รวม 50 ข้อ (แต่ละบท: ง่าย 3 / กลาง 3 / ยาก 4) พร้อม Syntax Cheatsheet และข้อสอบเตรียมไฟนอล 20 ข้อ / 60 นาที |
| Year 1 | ITDS113 — Mathematics and Statistics Foundation for Digital Science and Technology | ข้อสอบปรนัยแยก 6 บท บทละ 20 ข้อ / 40 นาที และชุดเตรียมไฟนอลแยกต่างหาก 50 ข้อ / 100 นาที |
| Year 2 | ITDS231 — Computer Networks | สรุปเตรียมไฟนอล ข้อสอบแยก 6 หัวข้อ หัวข้อละ 20 ข้อ / 40 นาที และชุดเตรียมไฟนอล 20 ข้อ / 40 นาที พร้อมเครื่องมือทดลองเครือข่าย |
| Year 2 | ITDS241 — Web Technologies and Application | กำลังจะเปิด |
| Year 2 | ITDS261 — Introduction to Software Engineering | กำลังจะเปิด |

ITDS120 ครอบคลุม Dictionary, Function, File I/O, NumPy และ Pandas ส่วน ITDS231 ครอบคลุม Network Data Plane, Control Plane, Routing Protocols, Transport Layer, 5G และ LEO Satellite Networks พร้อมตัวอย่าง VLSM, BGP และ TCP รวมถึงเครื่องมือทดลอง Subnetting และ Dijkstra ทีละขั้น

## ฟีเจอร์

- เขียนโค้ดด้วย Monaco Editor พร้อมคำใบ้ เฉลย และผลตรวจกรณีทดสอบ
- ประมวลผล Python จริงในเบราว์เซอร์ด้วย Pyodide ผ่าน Web Worker รองรับ NumPy และ Pandas
- ข้อสอบจับเวลา บันทึกคำตอบและเวลาสิ้นสุดเพื่อกลับมาทำต่อหลังรีเฟรช พร้อมคะแนนและคำอธิบายหลังส่ง
- ภาพรวมความก้าวหน้า XP และเหรียญรางวัล
- สมัครสมาชิกและเข้าสู่ระบบด้วยอีเมลผ่าน Supabase Auth
- บันทึกโจทย์ที่ผ่าน แบบร่างโค้ด และผลสอบตามบัญชีใน Supabase พร้อม Row Level Security (RLS)
- ผู้เรียนรับเชิญเก็บผลงานในเบราว์เซอร์ และเลือกนำเข้าเป็นรายรายการในหน้าโปรไฟล์
- ลิงก์ [EXMELLO](https://exmello.vercel.app/) เพื่อนดูแลใจของนักศึกษาในช่วงสอบ

## เปิดใช้งานบนเครื่อง

ใช้ Node.js 22 ขึ้นไปและ npm จากโฟลเดอร์ที่มี `package.json`:

```sh
npm ci
npm run dev
```

เปิด [localhost:3000](http://localhost:3000) สคริปต์จะเตรียมไฟล์ Monaco Editor ให้อัตโนมัติ ฟอนต์และภาพประกอบอยู่ในโปรเจกต์

### ตั้งค่า Supabase

สร้างไฟล์ `.env.local` (ไฟล์นี้ไม่ถูก commit):

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

ใช้เฉพาะ Publishable key สำหรับเบราว์เซอร์ ห้ามใส่ secret หรือ service_role key ในตัวแปร `NEXT_PUBLIC_*`

สำหรับ Supabase โปรเจกต์ใหม่:

1. รัน [migration สำหรับ learning_records](supabase/migrations/202611170001_learning_records.sql) ใน SQL Editor เพื่อสร้างตารางและนโยบาย RLS
2. เปิด Email provider และ Confirm email ใน Authentication
3. ตั้ง Site URL เป็น `https://learnloop-study-lab.acousticalpaca8.chatgpt.site`
4. เพิ่ม Redirect URLs:
   - `https://learnloop-study-lab.acousticalpaca8.chatgpt.site/dashboard/`
   - `http://localhost:3000/dashboard/`
5. เริ่ม dev server ใหม่หลังแก้ environment variables หากเผยแพร่เว็บต้อง build และ deploy ใหม่ด้วย

ถ้าใช้โดเมนอื่น ให้เปลี่ยน Site URL และ Redirect URL ของเว็บจริงให้ตรงกับโดเมนนั้น ตัวแปร `NEXT_PUBLIC_*` ถูกฝังในไฟล์เว็บตอน build หากไม่ตั้งค่า Supabase จะใช้งานบัญชีอีเมลไม่ได้

## ทดลองใช้งาน

- เลือกรายวิชาที่ `/courses/` หรือเปิดโจทย์ Python แรกที่ `/practice/dict-key/`
- กด Ctrl/Cmd + Enter เพื่อทดสอบโค้ด หรือ Ctrl/Cmd + Shift + Enter เพื่อส่งคำตอบ
- เปิด `/exams/` สำหรับชุดเตรียมไฟนอล ส่วนข้อสอบแยกบทอยู่ในหน้ารายวิชา
- ดูความก้าวหน้าที่ `/dashboard/` และเลือกนำเข้าผลงานบนเครื่องที่ `/profile/`

ตัวรัน Python โหลด Pyodide 0.27.7, NumPy และ Pandas จาก jsDelivr จึงต้องเชื่อมต่ออินเทอร์เน็ตเมื่อยังไม่มีไฟล์ในแคช การทำงานจำกัด 60 วินาทีต่อครั้งรวมเวลาโหลด ไฟล์ที่โค้ดสร้างอยู่ในระบบไฟล์เสมือนชั่วคราวของ Python ในเบราว์เซอร์ การผ่านกรณีทดสอบหมายถึงผ่านชุดตรวจที่โจทย์กำหนด ไม่ได้รับรองทุกอินพุตที่เป็นไปได้

## ตรวจสอบและสร้างเว็บสำหรับเผยแพร่

```sh
npm run build
npm run typecheck
npm start
```

`npm start` ให้บริการไฟล์สแตติกที่ build แล้วใน `out/` และแสดงที่อยู่สำหรับดูตัวอย่าง Next.js แยกไฟล์พัฒนาไว้ใน `.next-dev/` และไฟล์ production ใน `.next/`

โปรเจกต์ใช้ static export สามารถเผยแพร่กับโฮสต์ที่รองรับ `index.html` ในแต่ละไดเรกทอรีได้ การตั้งค่า ChatGPT Sites อยู่ใน `.openai/hosting.json` โดยใช้ `out/` เป็นโฟลเดอร์เผยแพร่

การ commit/push ไป GitHub อย่างเดียวไม่ได้อัปเดตเว็บที่เผยแพร่บน Sites ต้อง build และเผยแพร่เวอร์ชันใหม่ด้วย โดยตั้งค่า Supabase ข้างต้นไว้ก่อน build

### ตรวจหลังเผยแพร่

- สมัครสมาชิกและตรวจลิงก์ยืนยันอีเมลว่ากลับเข้าโดเมนเว็บจริง
- ล็อกอินบัญชีเดิมจากอีกเบราว์เซอร์ แล้วรีเฟรชเพื่อตรวจแบบร่างและความก้าวหน้า
- ล็อกอินอีกบัญชีเพื่อตรวจว่าไม่เห็นผลงานของบัญชีแรก
- ทดสอบโจทย์ Python รวม File I/O, NumPy และ Pandas และลองทำข้อสอบจนส่งผล

## โครงสร้าง

| ตำแหน่ง | หน้าที่ |
| --- | --- |
| `app/` | เส้นทางหน้าเว็บ โครงหน้าหลัก และสไตล์ |
| `components/` | หน้ารายวิชา ตัวแก้ไขโค้ด ข้อสอบ บัญชี และภาพรวมการเรียน |
| `lib/content.ts` | รายวิชา บทเรียน โจทย์ Python และกรณีทดสอบ |
| `lib/python-runner.ts` | เรียก Web Worker และควบคุมเวลารัน Python |
| `public/python-worker.js` | โหลด Pyodide รันโค้ด และเปรียบเทียบผลกับกรณีทดสอบ |
| `lib/exam.ts`, `lib/math-exams.ts` | คลังข้อสอบและข้อสอบ ITDS113 |
| `lib/network.ts`, `lib/network-chapters.ts`, `lib/network-extra.ts` | เนื้อหาและข้อสอบ ITDS231 |
| `lib/auth.ts` | เชื่อมต่อ Supabase Auth |
| `lib/progress.tsx`, `lib/learning-records.ts` | ความก้าวหน้า การบันทึกตามบัญชี และนำเข้าผลงาน |
| `supabase/migrations/` | โครงสร้างฐานข้อมูลและนโยบาย RLS |
| `public/` | Python Worker ฟอนต์ ภาพประกอบ และไฟล์สแตติก |

## ที่มาและเครดิต

บทเรียนและข้อสอบเป็นสื่ออิสระสำหรับทบทวนด้วยตนเอง ข้อสอบฝึกทำแต่งขึ้นใหม่พร้อมคำอธิบาย ไม่ใช่ข้อสอบจริงของมหาวิทยาลัย เอกสารที่ผู้ใช้ให้เป็นขอบเขตเนื้อหา ITDS113 แม้ชื่อไฟล์บท 2–6 ใช้รหัส ITDS125 และเอกสารเครือข่ายเป็นขอบเขตเนื้อหา ITDS231

ภาพคอมพิวเตอร์สีม่วงบนกองหนังสือสร้างด้วย ImageGen และเก็บที่ `public/hero.webp` ใบอนุญาตฟอนต์อยู่ใน `public/fonts/` และแพ็กเกจ Noto Sans Thai

Developed by [Pattanachai Sawetbunchoed](https://aoojunhappyman.github.io/My-Profile/)
