const { XMLParser, XMLBuilder, XMLValidator } = require('fast-xml-parser');
const yaml = require('js-yaml');
const fs = require('fs');
const path = require('path');

const xsdPath = path.join(__dirname, '../schemas/sample.xsd');
const xsdSchema = fs.readFileSync(xsdPath, 'utf8');

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_' });
const builder = new XMLBuilder({ ignoreAttributes: false, attributeNamePrefix: '@_', format: true });

exports.xmlToJson = (xmlData) => {
  const valid = XMLValidator.validate(xmlData);
  if (valid !== true) {
    throw new Error(valid.err.msg);
  }
  return parser.parse(xmlData);
};

exports.jsonToXml = (jsonData) => {
  return builder.build(jsonData);
};

exports.jsonToYaml = (jsonData) => {
  return yaml.dump(jsonData);
};

exports.yamlToJson = (yamlData) => {
  return yaml.load(yamlData);
};

exports.validateXml = (xmlData) => {
  // 1. Check well-formed XML syntax
  const syntaxCheck = XMLValidator.validate(xmlData);
  if (syntaxCheck !== true) {
    return {
      valid: false,
      errors: [syntaxCheck.err.msg]
    };
  }

  // 2. Validate against the XSD structure (pure JS check)
  const parsedXml = parser.parse(xmlData);
  const parsedXsd = parser.parse(xsdSchema);
  const errors = [];

  const schemaRoot = parsedXsd['xs:schema']?.['xs:element'];
  const expectedRootName = schemaRoot?.['@_name'];

  if (expectedRootName) {
    if (!(expectedRootName in parsedXml)) {
      errors.push(`Expected root element <${expectedRootName}> as defined in sample.xsd`);
    } else {
      const seq = schemaRoot['xs:complexType']?.['xs:sequence']?.['xs:element'];
      const expectedChildren = Array.isArray(seq) ? seq : (seq ? [seq] : []);
      const actualRoot = parsedXml[expectedRootName];

      for (const childDef of expectedChildren) {
        const childName = childDef['@_name'];
        if (!actualRoot || typeof actualRoot !== 'object' || !(childName in actualRoot)) {
          errors.push(`Missing required element <${childName}> inside <${expectedRootName}>`);
        }
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
};