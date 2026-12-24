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
```
## 📊 UML Diagrams

### 1. Use Case Diagram
```mermaid
flowchart LR
    User((User))
    subgraph ConverterAPI["Converter API System"]
        UC1([Convert XML to JSON])
        UC2([Convert JSON to XML])
        UC3([Convert XML to YAML])
        UC4([Convert YAML to XML])
        UC5([Convert YAML to JSON])
        UC6([Convert JSON to YAML])
        UC7([Validate XML against XSD])
        UC8([Copy / Download Result])
    end

    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC5
    User --> UC6
    User --> UC7
    User --> UC8
```

### 2. Class Diagram
```mermaid
classDiagram
    class Server {
        +port: number
        +app: Express
        +start()
    }

    class ConverterRoutes {
        +router: Router
        +POST /xml-to-json
        +POST /json-to-xml
        +POST /xml-to-yaml
        +POST /yaml-to-xml
        +POST /yaml-to-json
        +POST /json-to-yaml
        +POST /validate/xml
    }

    class ConverterController {
        +xmlToJson(req, res)
        +jsonToXml(req, res)
        +xmlToYaml(req, res)
        +yamlToXml(req, res)
        +yamlToJson(req, res)
        +jsonToYaml(req, res)
        +validateXml(req, res)
    }

    class ConverterService {
        -parser: XMLParser
        -builder: XMLBuilder
        -xsdSchema: string
        +xmlToJson(xmlData)
        +jsonToXml(jsonData)
        +jsonToYaml(jsonData)
        +yamlToJson(yamlData)
        +validateXml(xmlData)
    }

    Server --> ConverterRoutes : mounts /api/convert
    ConverterRoutes --> ConverterController : delegates
    ConverterController --> ConverterService : uses
```

### 3. Sequence Diagram
```mermaid
sequenceDiagram
    actor User
    participant UI as Web UI (index.html)
    participant Router as converterRoutes.js
    participant Ctrl as converterController.js
    participant Svc as converterService.js
    participant XSD as schemas/sample.xsd

    User->>UI: Paste XML & Click "Validate XML (XSD)"
    UI->>Router: POST /api/convert/validate/xml
    Router->>Ctrl: validateXml(req, res)
    Ctrl->>Svc: validateXml(xmlData)
    Svc->>XSD: Read & parse schema structure
    XSD-->>Svc: Schema rules
    Svc-->>Ctrl: { valid: true/false, errors: [] }
    Ctrl-->>UI: HTTP 200 JSON Response
    UI-->>User: Display Green/Red Status Banner
```
### 4. Deployment Diagram (`Diagramme de déploiement`)
```mermaid
flowchart TB
    subgraph ClientNode["<<device>> Client Machine"]
        Browser["<<executionEnvironment>> Web Browser\n(Chrome / Edge / Firefox)"]
        UI["<<artifact>> index.html\n(Dark Mode UI - HTML/CSS/JS)"]
        Browser --- UI
    end

    subgraph ServerNode["<<device>> Application Server (localhost:3000)"]
        NodeRuntime["<<executionEnvironment>> Node.js Runtime\n(Express.js v4.x)"]
        
        subgraph AppArtifact["<<artifact>> converter-api"]
            ServerJS["server.js\n(HTTP Entry Point)"]
            Routes["routes/converterRoutes.js"]
            Controller["controllers/converterController.js"]
            Service["services/converterService.js"]
        end

        subgraph Deps["<<artifact>> npm Dependencies"]
            FXP["fast-xml-parser v4"]
            YAML["js-yaml v4"]
        end

        subgraph FileSystem["<<artifact>> Local File System"]
            XSD["schemas/sample.xsd"]
            Samples["samples/*\n(xml / json / yaml)"]
        end

        NodeRuntime --- AppArtifact
        Service --> Deps
        Service -->|fs.readFileSync| XSD
    end

    Browser <-->|"HTTP / REST API (JSON / XML / YAML)\nPOST /api/convert/*"| NodeRuntime
```

