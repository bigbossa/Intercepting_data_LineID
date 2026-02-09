# TestLine - LINE Webhook Server

เซิร์ฟเวอร์สำหรับรับ Webhook จาก LINE เพื่อดักข้อมูล LINE User ID

## ความต้องการ

- Node.js
- ngrok (สำหรับ expose localhost ไปอินเทอร์เน็ต)

## การติดตั้ง

```bash
npm install
```

## การใช้งาน

### 1. รันเซิร์ฟเวอร์

```bash
node index.js
```

เซิร์ฟเวอร์จะรันที่ port `3200`

### 2. ใช้ ngrok เพื่อ expose server

```bash
ngrok http 3200
```

จะได้ URL เช่น `https://xxxx-xx-xx-xxx-xx.ngrok-free.app`

### 3. ตั้งค่า LINE Webhook

1. ไปที่ [LINE Developers Console](https://developers.line.biz/)
2. เลือก Channel ที่ต้องการ
3. ไปที่ **Messaging API** tab
4. ตั้งค่า **Webhook URL** เป็น: `https://xxxx.ngrok-free.app/webhook`
5. เปิดใช้งาน **Use webhook**

### 4. ดักข้อมูล LINE User ID

เมื่อมีคนส่งข้อความหา LINE Bot ข้อมูลจะแสดงใน console:

```json
{
  "destination": "Uxxxxxxxxxx",
  "events": [
    {
      "type": "message",
      "source": {
        "type": "user",
        "userId": "Uxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"  // <-- LINE User ID อยู่ที่นี่
      },
      "message": {
        "type": "text",
        "text": "Hello"
      }
    }
  ]
}
```

## Endpoints

| Method | Path | คำอธิบาย |
|--------|------|----------|
| GET | `/` | เช็กสถานะเซิร์ฟเวอร์ |
| POST | `/webhook` | รับ webhook จาก LINE |

## หมายเหตุ

- LINE User ID จะอยู่ใน `events[].source.userId`
- Group ID จะอยู่ใน `events[].source.groupId` (ถ้าเป็นข้อความในกลุ่ม)
- Room ID จะอยู่ใน `events[].source.roomId` (ถ้าเป็นข้อความในห้องแชท)
