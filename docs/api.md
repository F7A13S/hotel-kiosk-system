# API (MVP)

## GET /health → 200
{ "ok": true, "service": "kiosk-backend" }

## POST /api/lookup
Body: { lastName, checkIn(YYYY-MM-DD) }
→ 200 { reservationId, lastName, dates:{checkIn,checkOut}, type }

## POST /api/id-verify
Body: { ... } → 200 { verified: true }

## POST /api/authorize
→ 200 { authorized: true, deposit: 40, times: { CHECKIN, CHECKOUT } }

## POST /api/assign
Body: { reservationId, type }
→ 200 { stayId, roomNumber }

## POST /api/keys/issue
Body: { stayId, roomNumber, validFrom, validTo }
→ 200 { keyId, mobileLink, roomNumber, validFrom, validTo, maxDevices, method }

## POST /api/notify/checkin
Body: { toEmail, toPhone, roomNumber, keyLink }
→ 200 { sent: true }

## POST /api/notify/checkoutReminder
Body: { toPhone, link }
→ 200 { called: true }

## POST /api/checkout
Body: { stayId }
→ 200 { checkedOut: true, stayId }

## GET /api/report/summary
→ 200 { timestamp, rooms:{...}, stays:{active} }
