<div align="center">

# {{title}}

**{{about}}**

[![Ship](https://github.com/mateuseap/{{name}}/actions/workflows/ship.yml/badge.svg)](https://github.com/mateuseap/{{name}}/actions/workflows/ship.yml)
![license](https://badgen.net/badge/license/MIT/6b6657)

</div>

---

## Why {{title}}?

Write here the scene before the feature: who has the problem, and what they do today without this.

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # types, build, and what the built page must have
```

## Where things are

| File | What it is |
|--|--|
| `src/App.tsx` | The page |
| `src/brand.css` | The colours and the letters, on top of Halora |
| `src/style.css` | What Halora does not have |
| `project.json` | Name, sentence and hue. The title, the description, the icon and every colour come from here |
| `docker/nginx.conf` | Cache and addresses |
| `docker/headers.conf` | What the browser may load |

## Architecture

One container on port 8080, without root and with a read-only disk. Everything around it (address and certificate) is declared in [homelab](https://github.com/mateuseap/homelab), not here.

```mermaid
flowchart LR
  visitor([Visitor]) -->|HTTPS| traefik[Traefik]
  traefik --> site[nginx, port 8080]
  site -->|files with a hash, cached for a year| visitor
```

## Configuration

A site has no settings at run time. What changes between builds goes in `project.json`.

## From a push to the address

1. A push to `main` starts [Ship](.github/workflows/ship.yml). The tests run inside the build, so an image that fails them never exists.
2. The image starts the way the server starts it (no root, read-only disk) and has to answer.
3. It goes to `ghcr.io`. The server at home notices the new image within minutes and changes it without a gap.

To go back, revert the commit and push.

When a package or the base has a known vulnerability, Core shows it and offers the repair: [Fix vulnerabilities](.github/workflows/fix.yml) updates what has a fix, tests it and builds the image again.

## Stack

|  |  |
|--|--|
| **Page** | React 19, TypeScript 7, [Halora](https://designsystem.lab.mateuseap.com) 0.4 |
| **Build** | Vite 8, Node 26 |
| **Server** | nginx without root, on port 8080, with a strict content policy |
| **Tests** | Node's own runner, over the built page |

## Address and operation

Everything that is not code lives in [Core](https://core.lab.mateuseap.com): its addresses, who may open it, whether search engines may list it, its size, turning it off, its backups and its versions. The file behind it is [`apps/{{name}}/app.yaml`](https://github.com/mateuseap/homelab/blob/main/apps/{{name}}/app.yaml).

## License

[MIT](LICENSE)
