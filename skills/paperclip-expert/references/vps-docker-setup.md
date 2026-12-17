# VPS + Docker Setup — Produktions-Anleitung

## Ziel-Stack (Beispiel)
- VPS (z.B. Hetzner, DigitalOcean, Contabo)
- Paperclip im Docker Container
- Claude Code (claude_local Adapter) — im selben Container vorhanden
- OpenClaw als eigener Container (openclaw_gateway Adapter)
- Nginx als Reverse Proxy mit SSL
- PostgreSQL extern (optional, embedded PGlite reicht für Start)

---

## Schritt 1: VPS vorbereiten

```bash
# Ubuntu 22.04 / 24.04 LTS empfohlen
apt update && apt upgrade -y
apt install -y docker.io docker-compose-plugin git curl nginx certbot python3-certbot-nginx

# Docker ohne sudo
usermod -aG docker $USER
newgrp docker
```

---

## Schritt 2: Paperclip deployen

```bash
# Verzeichnis anlegen
mkdir -p /opt/paperclip && cd /opt/paperclip

# Repo klonen
git clone https://github.com/paperclipai/paperclip .

# Produktion docker-compose.yml anlegen
cat > docker-compose.prod.yml << 'COMPOSE'
version: "3.9"
services:
  paperclip:
    build: .
    container_name: paperclip
    restart: unless-stopped
    ports:
      - "127.0.0.1:3100:3100"   # nur lokal, Nginx proxied
    environment:
      - HOST=0.0.0.0
      - PORT=3100
      - PAPERCLIP_HOME=/paperclip
      - PAPERCLIP_DEPLOYMENT_MODE=authenticated
      - ANTHROPIC_API_KEY=${ANTHROPIC_API_KEY}
      - PAPERCLIP_SECRETS_MASTER_KEY=${PAPERCLIP_SECRETS_MASTER_KEY}
    volumes:
      - paperclip-data:/paperclip
      - /opt/paperclip/workspaces:/workspaces   # Agent-Workspaces
    networks:
      - paperclip-net

volumes:
  paperclip-data:

networks:
  paperclip-net:
    driver: bridge
COMPOSE

# .env Datei anlegen
cat > .env << 'ENVEOF'
ANTHROPIC_API_KEY=sk-ant-...
PAPERCLIP_SECRETS_MASTER_KEY=$(openssl rand -base64 32)
ENVEOF

# Build und Start
docker compose -f docker-compose.prod.yml up -d --build
```

---

## Schritt 3: OpenClaw als eigener Container

```yaml
# Zur docker-compose.prod.yml hinzufügen:
  openclaw:
    image: openclaw/gateway:latest   # oder selbst bauen
    container_name: openclaw
    restart: unless-stopped
    environment:
      - OPENCLAW_PAPERCLIP_URL=http://paperclip:3100
      - OPENCLAW_API_KEY=${OPENCLAW_API_KEY}
    networks:
      - paperclip-net
```

OpenClaw-Gateway Adapter in Paperclip konfigurieren:
- adapterType: openclaw_gateway
- URL: http://openclaw:PORT (Docker-internes Netzwerk!)
- API Key: über Paperclip Secrets-Management setzen

---

## Schritt 4: Nginx Reverse Proxy

```nginx
# /etc/nginx/sites-available/paperclip
server {
    listen 80;
    server_name paperclip.yourdomain.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name paperclip.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/paperclip.yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/paperclip.yourdomain.com/privkey.pem;

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";
    add_header Referrer-Policy "strict-origin-when-cross-origin";

    location / {
        proxy_pass http://127.0.0.1:3100;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 300s;   # wichtig für lange Agent-Runs
    }
}
```

```bash
# Nginx aktivieren
ln -s /etc/nginx/sites-available/paperclip /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx

# SSL Certificate
certbot --nginx -d paperclip.yourdomain.com
```

---

## Schritt 5: Erstes Onboarding im Container

```bash
# Im laufenden Container
docker exec -it paperclip sh

# Onboarding (nur beim ersten Mal)
pnpm paperclipai onboard

# Oder direkt via Web-UI: https://paperclip.yourdomain.com
```

---

## Schritt 6: Claude Code Adapter verifizieren

Der Docker-Container enthält bereits claude CLI:
```bash
docker exec -it paperclip claude --version
```

Beim Erstellen eines claude_local Agenten:
- cwd: /workspaces/agent-name (gemountetes Volume!)
- model: claude-opus-4-6 (oder claude-sonnet-4-6 für weniger Kosten)
- ANTHROPIC_API_KEY via Secret-Ref (nicht inline!)
- "Test Environment" Button klicken um zu verifizieren

---

## Schritt 7: Updates deployen

```bash
cd /opt/paperclip
git pull
docker compose -f docker-compose.prod.yml up -d --build
```

---

## Monitoring & Maintenance

```bash
# Logs
docker logs -f paperclip

# Container-Status
docker compose -f docker-compose.prod.yml ps

# Neustart bei Problemen
docker compose -f docker-compose.prod.yml restart paperclip

# Daten-Backup
tar -czf paperclip-backup-$(date +%Y%m%d).tar.gz /opt/paperclip/data

# Disk Space prüfen (Agent-Workspaces wachsen!)
du -sh /opt/paperclip/workspaces/*
```

---

## Sicherheits-Checkliste VPS

- [ ] Port 3100 nur auf localhost binden (127.0.0.1:3100:3100)
- [ ] Nginx als einziger Eingang mit SSL
- [ ] Deployment-Mode: authenticated
- [ ] PAPERCLIP_SECRETS_MASTER_KEY als starker Zufallswert
- [ ] ANTHROPIC_API_KEY über Secrets-Management, nicht inline
- [ ] Firewall: nur 80, 443, 22 nach außen
- [ ] SSH-Key-only, Passwort-Auth deaktiviert
- [ ] Regelmäßige Backups des Data-Volumes
- [ ] Docker-Updates regelmäßig einspielen
