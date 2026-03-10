/**
 * Safe Boolean Search Parser
 * Replaces unsafe eval() with a safe expression parser
 * Supports: keyword AND keyword OR keyword, with parentheses
 */

class BooleanSearchParser {
  constructor(query) {
    this.query = query.toLowerCase();
    this.pos = 0;
  }

  parse() {
    try {
      const result = this.parseOr();
      if (this.pos < this.query.length) {
        throw new Error('Unexpected characters at end of expression');
      }
      return result;
    } catch (error) {
      console.error('Boolean search parse error:', error.message);
      return null;
    }
  }

  parseOr() {
    let left = this.parseAnd();

    while (this.matchKeyword('or')) {
      const right = this.parseAnd();
      left = { type: 'OR', left, right };
    }

    return left;
  }

  parseAnd() {
    let left = this.parsePrimary();

    while (this.matchKeyword('and')) {
      const right = this.parsePrimary();
      left = { type: 'AND', left, right };
    }

    return left;
  }

  parsePrimary() {
    this.skipWhitespace();

    // Handle parentheses
    if (this.peekChar() === '(') {
      this.pos++;
      const result = this.parseOr();
      this.skipWhitespace();
      if (this.peekChar() !== ')') {
        throw new Error('Missing closing parenthesis');
      }
      this.pos++;
      return result;
    }

    // Parse keyword
    const keyword = this.parseKeyword();
    if (!keyword) {
      throw new Error('Expected keyword');
    }

    return { type: 'KEYWORD', value: keyword };
  }

  parseKeyword() {
    this.skipWhitespace();
    let keyword = '';

    while (
      this.pos < this.query.length &&
      this.query[this.pos] !== ' ' &&
      this.query[this.pos] !== '(' &&
      this.query[this.pos] !== ')'
    ) {
      keyword += this.query[this.pos];
      this.pos++;
    }

    return keyword;
  }

  matchKeyword(word) {
    this.skipWhitespace();
    if (this.query.substr(this.pos, word.length) === word) {
      const nextChar = this.query[this.pos + word.length];
      if (!nextChar || nextChar === ' ' || nextChar === '(' || nextChar === ')') {
        this.pos += word.length;
        return true;
      }
    }
    return false;
  }

  peekChar() {
    this.skipWhitespace();
    return this.query[this.pos] || null;
  }

  skipWhitespace() {
    while (this.pos < this.query.length && this.query[this.pos] === ' ') {
      this.pos++;
    }
  }

  static evaluate(ast, text) {
    if (!ast) return false;

    text = text.toLowerCase();

    if (ast.type === 'KEYWORD') {
      return text.includes(ast.value);
    }

    if (ast.type === 'AND') {
      return (
        BooleanSearchParser.evaluate(ast.left, text) &&
        BooleanSearchParser.evaluate(ast.right, text)
      );
    }

    if (ast.type === 'OR') {
      return (
        BooleanSearchParser.evaluate(ast.left, text) ||
        BooleanSearchParser.evaluate(ast.right, text)
      );
    }

    return false;
  }
}

/**
 * Safe implementation of boolean search
 * @param {string} text - The text to search in (e.g., resume content)
 * @param {string} query - The boolean search query (e.g., "Java AND Spring OR React")
 * @returns {boolean} - True if text matches query
 */
function parseAndExecuteBooleanSearch(text, query) {
  if (!text || !query) return false;

  try {
    const parser = new BooleanSearchParser(query);
    const ast = parser.parse();

    if (!ast) return false;

    return BooleanSearchParser.evaluate(ast, text);
  } catch (error) {
    console.error('Boolean search error:', error.message);
    return false;
  }
}

module.exports = { BooleanSearchParser, parseAndExecuteBooleanSearch };
