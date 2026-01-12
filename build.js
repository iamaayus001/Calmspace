// Deployment build script
// Generates configuration file with API credentials from environment variables

const fs = require('fs');
const path = require('path');

// Retrieve API key from environment
const apiKey = process.env.YOUTUBE_API_KEY || 'YOUR_KEY_HERE';

if (apiKey === 'YOUR_KEY_HERE') {
  console.warn('⚠️  Warning: YOUTUBE_API_KEY environment variable not set!');
  console.warn('   Using placeholder. App may not work correctly.');
}

// Configuration file content
const configContent = `// API Configuration
// Keep this file secure and do not commit to version control

const CONFIG = {
  YOUTUBE_API_KEY: "${apiKey}"
};
`;

// Write configuration file
const configPath = path.join(__dirname, 'src', 'config.js');
fs.writeFileSync(configPath, configContent);

console.log('✅ Configuration file generated successfully');
console.log(`   Location: ${configPath}`);
console.log(`   API Key: ${apiKey.substring(0, 10)}...`);
