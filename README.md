# Converter API

This is a REST API that handles data format conversions (XML, JSON, YAML) and XML validation against an XSD schema.

## Setup Instructions

1. Clone the repository:
   ```sh
   git clone https://github.com/yourusername/converter-api.git
   cd converter-api
   ```

2. Install the dependencies:
   ```sh
   npm install
   ```

3. Start the server:
   ```sh
   npm start
   ```

## Postman Testing Guide

### 1. Convert XML to JSON

- **Endpoint:** `POST /api/convert/xml-to-json`
- **Body:** Raw text/XML
  ```xml
  <root>
    <child>Hello, World!</child>
  </root>
  ```
- **Headers:**
  - `Content-Type: application/xml`

### 2. Convert JSON to XML

- **Endpoint:** `POST /api/convert/json-to-xml`
- **Body:** Raw text/JSON
  ```json
  {
    "root": {
      "child": "Hello, World!"
    }
  }