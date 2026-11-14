# Democracy Routes website

Public site for Democracy Routes, a small [Grav](https://getgrav.org) stack
modelled on the alexoppo.com one. Local app: `http://127.0.0.1:8099`
(loopback only; put a reverse proxy in front for a domain).

## How it runs

One Docker container (`democracyroutes-grav`, PHP 8.3 + Apache + Grav 2.0.11,
SHA256-verified at build time, 256 MB cap). Pages and config are bind-mounted
read-write, the theme read-only, so editing a file changes the site within
seconds. There is no contact form and no admin account.

```bash
cd /root/democracyroutes-site
chown -R 33:33 site/user/pages site/user/config runtime backups # after host edits
docker-compose up -d --build                               # first run, Dockerfile change
docker exec democracyroutes-grav bin/grav clearcache       # after theme/config edits
tail -50 runtime/logs/grav.log                             # Twig/PHP errors
```

Theme: `site/user/themes/democracyroutes`, one hand-written stylesheet on CSS
tokens, light and dark, self-hosted Inter, no external requests.

## Owner to-do (placeholders)

- **Team**: `site/user/pages/04.team/team.md` holds three members named
  `TODO name`; replace name, role, bio and link in the `members:` list.
- **Email**: `TODO@democracyroutes.com` must be replaced in
  `05.contact/contact.md` (`email:`) and `site/user/config/site.yaml`.
