<div align="center">

# 🪧 template-site

**A site that is live a few minutes after its name.**
React 19 · Halora · 72 KB of scripts · No server to look after

[![Ship](https://github.com/mateuseap/template-site/actions/workflows/ship.yml/badge.svg)](https://github.com/mateuseap/template-site/actions/workflows/ship.yml)
![license](https://badgen.net/badge/license/MIT/6b6657)

<img src="template/start.webp" width="760" alt="The first page of a new project, dark on a computer and light on a phone: its name, what is already working, which files to open first and a slider with every colour" />

</div>

---

## Why a template?

The first day of a project goes to things that have nothing to do with it: a Dockerfile, a workflow, a certificate, a place for the password of the database. By the time there is an address, the idea is cold.

This is a site with that day already done. Fill one form in [Core](https://core.lab.mateuseap.com/new), press Create on GitHub, and the new repository names itself, builds, and opens at its own address with HTTPS.

## The look

The page is built on [Halora](https://designsystem.lab.mateuseap.com), the design system behind the other sites of the house: light and dark, glass, motion that respects who asked for less, and components ready to use as plain classes (`ha-button`, `ha-card`, `ha-input`). There is nothing to design before the first useful page.

What changes from one project to another is a number. `hue` in `project.json` moves every colour of the page, its buttons, its lights and its icon. It is born from the name of the project, so two of them rarely start alike, and the first page has a slider to choose another. Only the hue moves, never the lightness, and a test tries the 360 of them against the contrast that [WCAG AA](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) asks for, so there is no wrong choice.

## What is guaranteed

- Every text can be read, in light and in dark, whatever the colour of the project.
- The page has its title and description before any script runs.
- Nothing is loaded from another address.
- The scripts stay under 120 KB on the wire.
- The container runs without root, without capabilities and with a read-only disk, in the tests and on the server.
- Every action of the build is pinned to a commit, and one pull request a month brings the updates.

## How a project is born from it

1. GitHub copies this repository, and the first push starts [Ship](.github/workflows/ship.yml).
2. The job `setup` runs [`template/setup.mjs`](template/setup.mjs): name, title, colour and README become the project's own, and the folder `template/` disappears.
3. The image is tested and published. The [app chart](https://github.com/mateuseap/homelab/tree/main/charts/app) in homelab does the rest.

Without Core it is still an ordinary template: press **Use this template** and the first three steps happen the same way.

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

## The other templates

[template-app](https://github.com/mateuseap/template-app) · [template-api](https://github.com/mateuseap/template-api)

## License

[MIT](LICENSE)
