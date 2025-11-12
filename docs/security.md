# Security Notes

- No cash handling.
- Card payments via gateway (PCI handled by vendor SDK; kiosk never stores PAN).
- Data retention: 5 years in cloud (future persistent PMS).
- ID verification: OCR + face match (handled by vendor SDK; store only decision + metadata).
- Nginx headers hardened; disable caching for kiosk screens.
