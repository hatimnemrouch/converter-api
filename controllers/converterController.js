const converterService = require('../services/converterService');

exports.xmlToJson = (req, res) => {
  try {
    const jsonData = converterService.xmlToJson(req.body);
    res.json(jsonData);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.jsonToXml = (req, res) => {
  try {
    const jsonData = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const xmlData = converterService.jsonToXml(jsonData);
    res.type('application/xml').send(xmlData);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.xmlToYaml = (req, res) => {
  try {
    const jsonData = converterService.xmlToJson(req.body);
    const yamlData = converterService.jsonToYaml(jsonData);
    res.type('text/yaml').send(yamlData);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.yamlToXml = (req, res) => {
  try {
    const jsonData = converterService.yamlToJson(req.body);
    const xmlData = converterService.jsonToXml(jsonData);
    res.type('application/xml').send(xmlData);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.yamlToJson = (req, res) => {
  try {
    const jsonData = converterService.yamlToJson(req.body);
    res.json(jsonData);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
exports.jsonToYaml = (req, res) => {
  try {
    const jsonData = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const yamlData = converterService.jsonToYaml(jsonData);
    res.type('text/yaml').send(yamlData);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.validateXml = (req, res) => {
  try {
    const result = converterService.validateXml(req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ valid: false, errors: [error.message] });
  }
};