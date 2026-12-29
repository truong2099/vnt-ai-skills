---
name: vps-nginx-deployer
description: Safe single-VPS deployment playbook for Node.js, static hubs, Nginx reverse proxies, Let's Encrypt SSL, and systemd services with pre-deploy backups and instant rollback.
version: 1.0.0
tags: [devops, vps, nginx, systemd, linux]
---

# VPS & Nginx Safe Deployer

## When to Use

Activate this skill before uploading static assets, updating backend entrypoints, editing Nginx site configs, or restarting systemd services on a live Linux VPS.

## Workflow

1. **Sync & Snapshot First**
   - Inspect live file timestamps on the VPS before editing locally so changes made from another session are never overwritten.
   - Create timestamped backups of every file being replaced (`cp -a file file.bak-YYYYMMDD`).
   - Never touch persistent user data stores (guestbooks, inbox JSONs, databases, TLS certificates) during routine UI deploys.

2. **Pre-Flight Local Validation**
   - Run `node --check <file.mjs>` on every JavaScript file before upload.
   - If editing Nginx configs, always test with `nginx -t` prior to `systemctl reload nginx`.

3. **Atomic Upload & Permissions**
   - Copy updated files cleanly with deterministic permissions (`chmod 644` for web assets, `chmod 755` for directories).
   - Restart the `systemd` application service only when backend routes or server code changed; static assets served on demand require no restart.

4. **Post-Deploy Smoke Test & Rollback Plan**
   - Probe every updated endpoint and asset URL with `curl -sS -o /dev/null -w "%{http_code}" -m 10 <url>` and confirm `200 OK`.
   - Keep rollback one command away (`mv file.bak-YYYYMMDD file && systemctl restart <service>`).

## Verification Checklist

- [ ] Timestamped backups exist on the VPS for every overwritten file.
- [ ] `node --check` (and `nginx -t` when applicable) passed with exit code `0`.
- [ ] `systemctl is-active <service>` reports `active`.
- [ ] All main routes and versioned CSS/JS assets return HTTP `200` within timeout.
- [ ] No secrets, passwords, or private keys were printed or committed.
