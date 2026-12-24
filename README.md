<div align="center">

<img src="docs/poster.jpeg" alt="Converter API Poster" width="100%" />

# ⚡ Converter API

**REST API & Dark Mode Web Studio for seamless conversion between XML, JSON, and YAML with pure JS XSD validation.**

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![fast-xml-parser](https://img.shields.io/badge/fast--xml--parser-v4-6366f1?style=for-the-badge)](https://github.com/NaturalIntelligence/fast-xml-parser)
[![js-yaml](https://img.shields.io/badge/js--yaml-v4-22d3ee?style=for-the-badge)](https://github.com/nodeca/js-yaml)
[![XML / XSD](https://img.shields.io/badge/XSD-Validation-10b981?style=for-the-badge)](#api-endpoints)

</div>

---

## ✨ Features

- **Bidirectional Conversion:** Convert effortlessly between `XML`, `JSON`, and `YAML` (`XML ⇄ JSON`, `XML ⇄ YAML`, `JSON ⇄ YAML`).
- **XSD Validation (Pure JS):** Validate XML syntax and structure against `schemas/sample.xsd` without native C++ dependencies (Windows-safe).
- **Modern Dark Mode UI:** Interactive web studio built with HTML/CSS/JS featuring format selectors, quick swap, sample loader, copy & download actions.
- **RESTful Architecture:** Clean separation between Routes, Controllers, and Services (`MVC`-style API).

---

## 🛠️ Tech Stack & Tools

| Category | Technology |
| :--- | :--- |
| **Runtime** | Node.js |
| **Framework** | Express.js (`^4.19.2`) |
| **XML Parsing & Building** | `fast-xml-parser` (`^4.4.0`) |
| **YAML Processing** | `js-yaml` (`^4.1.0`) |
| **Schema Validation** | XML Schema (`XSD`) + Pure JS validation |
| **Frontend** | HTML5, CSS3 (Dark Mode), Vanilla JS |
| **IDE & Testing** | VS Code, PowerShell, Postman / Browser |

---

## 🏗️ Project Architecture

```text
converter-api/
├── docs/
│   └── poster.png               # Project banner/poster
├── controllers/
│   └── converterController.js   # HTTP request/response handling
├── routes/
│   └── converterRoutes.js       # API endpoint definitions
├── services/
│   └── converterService.js      # Core conversion & XSD logic
├── schemas/
│   └── sample.xsd               # XSD schema (etudiants)
├── samples/
│   ├── sample.xml
│   ├── sample.json
│   └── sample.yaml
├── public/
│   └── index.html               # Web UI
├── server.js                    # Express server entry point
├── package.json
└── .gitignore