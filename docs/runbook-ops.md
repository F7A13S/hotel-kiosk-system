# Ops Runbook

## 24x7 Escalation
- Primary: On-call phone bridge (staff escalation via phone call)

## Common Issues
- Port in use → kill node processes (Windows: taskkill /F /IM node.exe)
- Stays missing after restart → PMS is in-memory; re-assign to get a stayId
- API down → check /health, container logs

## Backups / Retention
- Data stored in cloud for 5 years (to be implemented in persistent PMS)
