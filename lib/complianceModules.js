/* ─────────────────────────────────────────────
   Country-Specific Compliance Schemas
───────────────────────────────────────────── */

const SCHEMAS = {
  'India': {
    flag: '🇮🇳',
    fields: [
      { id: 'pan', label: 'PAN Number', placeholder: 'e.g. ABCDE1234F' },
      { id: 'business_registration_number', label: 'Business Registration Number', placeholder: 'e.g. U12345MH2023PTC123456' },
      { id: 'gst_number', label: 'GST Number (Optional)', placeholder: 'e.g. 22AAAAA0000A1Z5', optional: true }
    ]
  },
  'United States': {
    flag: '🇺🇸',
    fields: [
      { id: 'ein', label: 'EIN (Employer Identification Number)', placeholder: 'e.g. 12-3456789' },
      { id: 'business_registration_state', label: 'Business Registration State', placeholder: 'e.g. Delaware' },
      { id: 'registered_address', label: 'Registered Address', placeholder: 'e.g. 123 Main St, NY' },
      { id: 'authorized_representative_name', label: 'Authorized Representative Name', placeholder: 'e.g. Jane Doe' }
    ]
  },
  'Singapore': {
    flag: '🇸🇬',
    fields: [
      { id: 'uen', label: 'UEN (Unique Entity Number)', placeholder: 'e.g. 202012345A' },
      { id: 'company_type', label: 'Company Type', placeholder: 'e.g. Private Limited' },
      { id: 'registered_address', label: 'Registered Address', placeholder: 'e.g. 10 Anson Road' }
    ]
  }
};

const GENERIC_SCHEMA = {
  flag: '🌍',
  fields: [
    { id: 'local_tax_id', label: 'Local Tax / Registration ID', placeholder: 'e.g. TAX-12345' },
    { id: 'registered_address', label: 'Registered Address', placeholder: 'e.g. 123 Main St' }
  ]
};

export function getCountrySchema(country) {
  return SCHEMAS[country] || GENERIC_SCHEMA;
}

export function getCountryFlag(country) {
  return (SCHEMAS[country] || GENERIC_SCHEMA).flag;
}

/**
 * Returns a merged array of required fields from both countries, removing duplicates by field ID.
 */
export function getCombinedSchema(entityCountry, userCountry) {
  const entityFields = getCountrySchema(entityCountry).fields;
  
  if (entityCountry === userCountry) {
    return entityFields;
  }

  const userFields = getCountrySchema(userCountry).fields;
  
  const merged = [...entityFields];
  const existingIds = new Set(merged.map(f => f.id));

  for (const field of userFields) {
    if (!existingIds.has(field.id)) {
      merged.push(field);
      existingIds.add(field.id);
    }
  }

  return merged;
}
