// routes/converterRoutes.js
const express = require('express');
const converterController = require('../controllers/converterController');

const router = express.Router();

// XML to JSON
router.post('/xml-to-json', converterController.xmlToJson);

// JSON to XML
router.post('/json-to-xml', converterController.jsonToXml);

// XML to YAML
router.post('/xml-to-yaml', converterController.xmlToYaml);

// YAML to XML
router.post('/yaml-to-xml', converterController.yamlToXml);

// YAML to JSON
router.post('/yaml-to-json', converterController.yamlToJson);

// JSON to YAML
router.post('/json-to-yaml', converterController.jsonToYaml);

// Validate XML
router.post('/validate/xml', converterController.validateXml);

module.exports = router;