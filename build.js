// Build script to generate config.js from environment variables
// Used during deployment to inject API key safely

const fs = require('fs');
const path = require('path');

// Get API key from environment variable
const apiKey = process.env.YOUTUBE_API_KEY || 'YOUR_KEY_HERE';

if (apiKey === 'YOUR_KEY_HERE') {
  console.warn('⚠️  Warning: YOUTUBE_API_KEY environment variable not set!');
  console.warn('   Using placeholder. App may not work correctly.');
}

// Create config.js content
const configContent = `// YouTube API Configuration
// This file is auto-generated during deployment
// DO NOT commit this file to version control

const CONFIG = {
  YOUTUBE_API_KEY: "${apiKey}"
};
`;

// Write to src/config.js
const configPath = path.join(__dirname, 'src', 'config.js');
fs.writeFileSync(configPath, configContent);

console.log('✅ config.js generated successfully');
console.log(`   Location: ${configPath}`);
console.log(`   API Key: ${apiKey.substring(0, 10)}...`);
