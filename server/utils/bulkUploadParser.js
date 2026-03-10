const Papa = require('papaparse');

/**
 * Parse JSON file content
 * @param {string} content - File content
 * @returns {object} Parsed JSON data
 */
const parseJSONFile = (content) => {
  try {
    const data = JSON.parse(content);
    return { success: true, data };
  } catch (err) {
    return { success: false, error: `Invalid JSON: ${err.message}` };
  }
};

/**
 * Parse CSV file content
 * @param {string} content - File content
 * @returns {object} Parsed CSV data as array of objects
 */
const parseCSVFile = (content) => {
  try {
    const results = Papa.parse(content, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: false
    });

    if (results.errors && results.errors.length > 0) {
      return {
        success: false,
        error: `CSV parsing error: ${results.errors[0].message}`
      };
    }

    return { success: true, data: results.data };
  } catch (err) {
    return { success: false, error: `CSV parsing failed: ${err.message}` };
  }
};

/**
 * Validate Coding Problems data structure
 * @param {array} items - Array of problems to validate
 * @returns {object} Validation result
 */
const validateCodingProblems = (items) => {
  if (!Array.isArray(items)) {
    return { valid: false, error: 'Data must be an array' };
  }

  const requiredFields = ['title', 'description', 'difficulty'];
  const validDifficulties = ['Easy', 'Medium', 'Hard'];
  const errors = [];
  let validCount = 0;

  items.forEach((item, index) => {
    // Check required fields
    const missingFields = requiredFields.filter(field => !item[field]);
    if (missingFields.length > 0) {
      errors.push(`Row ${index + 1}: Missing fields: ${missingFields.join(', ')}`);
      return;
    }

    // Check difficulty
    if (!validDifficulties.includes(item.difficulty)) {
      errors.push(`Row ${index + 1}: Invalid difficulty. Must be Easy, Medium, or Hard`);
      return;
    }

    validCount++;
  });

  return {
    valid: errors.length === 0,
    validCount,
    totalCount: items.length,
    errors
  };
};

/**
 * Validate Interview Questions data structure
 * @param {array} items - Array of questions to validate
 * @returns {object} Validation result
 */
const validateInterviewQuestions = (items) => {
  if (!Array.isArray(items)) {
    return { valid: false, error: 'Data must be an array' };
  }

  const requiredFields = ['question', 'category', 'sampleAnswer'];
  const validCategories = [
    'Technical Interview Questions',
    'HR Interview Questions',
    'Behavioral Interview Questions',
    'System Design Questions',
    'Situational Questions'
  ];
  const validDifficulties = ['Easy', 'Medium', 'Hard'];
  const errors = [];
  let validCount = 0;

  items.forEach((item, index) => {
    // Check required fields
    const missingFields = requiredFields.filter(field => !item[field]);
    if (missingFields.length > 0) {
      errors.push(`Row ${index + 1}: Missing fields: ${missingFields.join(', ')}`);
      return;
    }

    // Check category
    if (!validCategories.includes(item.category)) {
      errors.push(`Row ${index + 1}: Invalid category`);
      return;
    }

    // Check difficulty if provided
    if (item.difficulty && !validDifficulties.includes(item.difficulty)) {
      errors.push(`Row ${index + 1}: Invalid difficulty`);
      return;
    }

    validCount++;
  });

  return {
    valid: errors.length === 0,
    validCount,
    totalCount: items.length,
    errors
  };
};

/**
 * Validate Learning Content data structure
 * @param {array} items - Array of content to validate
 * @returns {object} Validation result
 */
const validateLearningContent = (items) => {
  if (!Array.isArray(items)) {
    return { valid: false, error: 'Data must be an array' };
  }

  const requiredFields = ['title', 'description', 'category'];
  const validContentTypes = ['article', 'video', 'tutorial', 'roadmap', 'exercise'];
  const errors = [];
  let validCount = 0;

  items.forEach((item, index) => {
    // Check required fields
    const missingFields = requiredFields.filter(field => !item[field]);
    if (missingFields.length > 0) {
      errors.push(`Row ${index + 1}: Missing fields: ${missingFields.join(', ')}`);
      return;
    }

    // Check contentType if provided
    if (item.contentType && !validContentTypes.includes(item.contentType)) {
      errors.push(`Row ${index + 1}: Invalid content type`);
      return;
    }

    validCount++;
  });

  return {
    valid: errors.length === 0,
    validCount,
    totalCount: items.length,
    errors
  };
};

/**
 * Parse and validate upload file based on type
 * @param {Buffer| string} fileContent - File buffer or content
 * @param {string} fileName - File name
 * @param {string} dataType - Type of data being uploaded
 * @returns {object} Parse and validation result
 */
const parseUploadFile = (fileContent, fileName, dataType) => {
  const fileExtension = fileName.split('.').pop().toLowerCase();
  let parseResult;

  // Determine file type and parse accordingly
  if (fileExtension === 'json') {
    const content = fileContent.toString('utf-8');
    parseResult = parseJSONFile(content);
  } else if (fileExtension === 'csv') {
    const content = fileContent.toString('utf-8');
    parseResult = parseCSVFile(content);
  } else {
    return {
      success: false,
      error: 'Unsupported file format. Please use JSON or CSV.'
    };
  }

  if (!parseResult.success) {
    return parseResult;
  }

  // Extract items array based on data type
  let items = parseResult.data;
  if (dataType === 'problems' && parseResult.data.problems) {
    items = parseResult.data.problems;
  } else if (dataType === 'questions' && parseResult.data.questions) {
    items = parseResult.data.questions;
  } else if (dataType === 'content' && parseResult.data.content) {
    items = parseResult.data.content;
  }

  // Validate based on data type
  let validationResult;
  switch (dataType) {
    case 'problems':
      validationResult = validateCodingProblems(items);
      break;
    case 'questions':
      validationResult = validateInterviewQuestions(items);
      break;
    case 'content':
      validationResult = validateLearningContent(items);
      break;
    default:
      validationResult = { valid: false, error: 'Unknown data type' };
  }

  return {
    success: true,
    data: items,
    validation: validationResult
  };
};

module.exports = {
  parseJSONFile,
  parseCSVFile,
  validateCodingProblems,
  validateInterviewQuestions,
  validateLearningContent,
  parseUploadFile
};
