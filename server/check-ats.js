#!/usr/bin/env node

/**
 * ATS System Quick Start Verification
 * Checks all critical components are in place before running tests
 */

const fs = require('fs');
const path = require('path');

const checks = [];

function checkFile(filePath, description) {
  const fullPath = path.join(__dirname, filePath);
  const exists = fs.existsSync(fullPath);
  checks.push({
    name: description,
    path: filePath,
    status: exists ? '✅' : '❌',
    exists
  });
  return exists;
}

console.log('\n╔══════════════════════════════════════════════════╗');
console.log('║       ATS System Pre-Flight Checklist           ║');
console.log('╚══════════════════════════════════════════════════╝\n');

// Backend Models
console.log('📦 Backend Models:');
checkFile('./models/Job.js', 'Job Model');
checkFile('./models/Application.js', 'Application Model');
checkFile('./models/Interview.js', 'Interview Model');

// Backend Routes
console.log('\n🔌 Backend Routes:');
checkFile('./routes/ats.js', 'ATS Routes');
checkFile('./routes/auth.js', 'Auth Routes');

// Backend Configuration
console.log('\n⚙️  Backend Config:');
checkFile('./src/app.js', 'Express App');
checkFile('./src/server.js', 'Server Entry');
checkFile('./index.js', 'Server Index');

// Frontend Components
console.log('\n⚛️  Frontend Components:');
checkFile('../client/src/pages/ATSDashboard.js', 'ATS Dashboard');
checkFile('../client/src/pages/JobApplicantsPage.js', 'Job Applicants Page');

// Test Files
console.log('\n🧪 Tests:');
checkFile('./tests/ats.integration.test.js', 'ATS Integration Tests');

// Configuration
console.log('\n📋 Configuration:');
checkFile('./example.env', 'Example Env File');

// Summary
console.log('\n' + '═'.repeat(50));
const passed = checks.filter(c => c.exists).length;
const total = checks.length;
const percent = Math.round((passed / total) * 100);

console.log(`\n📊 Result: ${passed}/${total} files found (${percent}%)\n`);

if (percent === 100) {
  console.log('✅ All components ready! You can now:');
  console.log('   1. npm install       (if not done)');
  console.log('   2. npm start         (in server folder)');
  console.log('   3. npm test          (in server folder)');
  console.log('   4. node ats-helper.js workflow  (test ATS)');
} else {
  console.log('⚠️  Some files are missing:');
  checks.filter(c => !c.exists).forEach(c => {
    console.log(`   ❌ ${c.name} (${c.path})`);
  });
}

console.log('\n');
