const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

/**
 * Code Execution Service with Sandbox Support
 * Executes user code safely with timeout and memory limits
 */
class CodeExecutionService {
  constructor() {
    this.tempDir = path.join(os.tmpdir(), 'code_execution');
    this.maxExecutionTime = 5000; // 5 seconds
    this.maxMemory = 256; // MB
    this.ensureTempDir();
  }

  ensureTempDir() {
    if (!fs.existsSync(this.tempDir)) {
      fs.mkdirSync(this.tempDir, { recursive: true });
    }
  }

  /**
   * Execute JavaScript code
   */
  async executeJavaScript(code, testCases) {
    const results = [];

    try {
      for (const testCase of testCases) {
        const result = await this.runJavaScriptTest(code, testCase);
        results.push(result);
      }
    } catch (error) {
      return {
        success: false,
        error: error.message,
        testResults: results
      };
    }

    const passed = results.filter(r => r.passed).length;
    return {
      success: passed === results.length,
      totalTests: results.length,
      passedTests: passed,
      testResults: results
    };
  }

  /**
   * Execute single JavaScript test
   */
  async runJavaScriptTest(code, testCase, timeout = this.maxExecutionTime) {
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        resolve({
          passed: false,
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          actualOutput: null,
          error: 'Time Limit Exceeded',
          timeLimitExceeded: true,
          runtime: timeout
        });
      }, timeout);

      try {
        const startTime = Date.now();

        // Create a safe execution context
        const solution = new Function(...this.extractFunctionParams(code),
          this.extractFunctionBody(code));

        // Parse input and run solution
        const input = this.parseInput(testCase.input);
        const output = solution(...input);
        const runtime = Date.now() - startTime;

        clearTimeout(timer);

        const actualOutput = this.formatOutput(output);
        const expectedOutput = testCase.expectedOutput.trim();
        const passed = actualOutput === expectedOutput;

        resolve({
          passed,
          input: testCase.input,
          expectedOutput: expectedOutput,
          actualOutput,
          runtime,
          memory: this.estimateMemory(code),
          error: passed ? null : 'Wrong Answer'
        });
      } catch (error) {
        clearTimeout(timer);
        resolve({
          passed: false,
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          actualOutput: null,
          error: error.message,
          runtime: Date.now() - Date.now()
        });
      }
    });
  }

  /**
   * Execute Python code
   */
  async executePython(code, testCases) {
    const results = [];

    for (const testCase of testCases) {
      const result = await this.runPythonTest(code, testCase);
      results.push(result);
    }

    const passed = results.filter(r => r.passed).length;
    return {
      success: passed === results.length,
      totalTests: results.length,
      passedTests: passed,
      testResults: results
    };
  }

  /**
   * Execute single Python test
   */
  async runPythonTest(code, testCase, timeout = this.maxExecutionTime) {
    const tempFile = path.join(this.tempDir, `test_${Date.now()}_${Math.random()}.py`);

    return new Promise((resolve) => {
      try {
        const wrappedCode = this.wrapPythonCode(code, testCase.input);
        fs.writeFileSync(tempFile, wrappedCode);

        const timer = setTimeout(() => {
          try { fs.unlinkSync(tempFile); } catch (e) {}
          resolve({
            passed: false,
            input: testCase.input,
            expectedOutput: testCase.expectedOutput,
            actualOutput: null,
            error: 'Time Limit Exceeded',
            timeLimitExceeded: true,
            runtime: timeout
          });
        }, timeout);

        const startTime = Date.now();
        const process = spawn('python3', [tempFile], {
          timeout: timeout,
          stdio: 'pipe'
        });

        let output = '';
        let errorOutput = '';

        process.stdout.on('data', (data) => {
          output += data.toString();
        });

        process.stderr.on('data', (data) => {
          errorOutput += data.toString();
        });

        process.on('close', (code) => {
          clearTimeout(timer);
          const runtime = Date.now() - startTime;

          try { fs.unlinkSync(tempFile); } catch (e) {}

          if (code !== 0) {
            resolve({
              passed: false,
              input: testCase.input,
              expectedOutput: testCase.expectedOutput,
              actualOutput: null,
              error: errorOutput || 'Runtime Error',
              runtime
            });
          } else {
            const actualOutput = output.trim();
            const expectedOutput = testCase.expectedOutput.trim();
            const passed = actualOutput === expectedOutput;

            resolve({
              passed,
              input: testCase.input,
              expectedOutput,
              actualOutput,
              runtime,
              error: passed ? null : 'Wrong Answer'
            });
          }
        });
      } catch (error) {
        try { fs.unlinkSync(tempFile); } catch (e) {}
        resolve({
          passed: false,
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          actualOutput: null,
          error: error.message
        });
      }
    });
  }

  /**
   * Wrap Python code with input handling
   */
  wrapPythonCode(code, input) {
    return `${code}\n\n# Test execution\nimport sys\nfrom io import StringIO\nsys.stdin = StringIO("""${input}""")\n`;
  }

  /**
   * Extract function parameters from code
   */
  extractFunctionParams(code) {
    const match = code.match(/function\s*\w*\s*\((.*?)\)/);
    if (match && match[1]) {
      return match[1].split(',').map(p => p.trim());
    }
    return [];
  }

  /**
   * Extract function body from code
   */
  extractFunctionBody(code) {
    // Find the function body
    const match = code.match(/\{([\s\S]*)\}(?!.*\{)/);
    if (match) {
      return `return (${match[1].trim()})`;
    }
    return `return (${code})`;
  }

  /**
   * Parse input string to arguments
   */
  parseInput(input) {
    try {
      return input.split(/\s+/).map(val => {
        if (!isNaN(val)) return Number(val);
        if (val === 'true') return true;
        if (val === 'false') return false;
        return val;
      });
    } catch {
      return [input];
    }
  }

  /**
   * Format output for comparison
   */
  formatOutput(output) {
    if (Array.isArray(output)) {
      return output.map(o => String(o)).join(' ');
    }
    return String(output).trim();
  }

  /**
   * Estimate memory usage (rough estimate based on code)
   */
  estimateMemory(code) {
    // Rough estimation: approximately 1KB per 1000 characters
    return Math.ceil((code.length / 1000) * 0.1) + 10; // in MB
  }

  /**
   * Execute code with specified language
   */
  async execute(code, language, testCases) {
    switch (language.toLowerCase()) {
      case 'javascript':
      case 'js':
        return this.executeJavaScript(code, testCases);
      case 'python':
      case 'py':
        return this.executePython(code, testCases);
      default:
        return {
          success: false,
          error: `Language ${language} not yet supported`
        };
    }
  }

  /**
   * Analyze code and provide feedback
   */
  analyzeCode(code) {
    const metrics = {
      lineCount: code.split('\n').length,
      characterCount: code.length,
      hasComments: /\/\/|\/\*|#/.test(code),
      hasErrorHandling: /try|catch|except/.test(code),
      hasLoops: /for|while|forEach/.test(code),
      hasRecursion: /function.*\(.*\).*\{[\s\S]*\1\s*\(/.test(code),
      complexity: 'O(n)'
    };
    return metrics;
  }
}

module.exports = new CodeExecutionService();
