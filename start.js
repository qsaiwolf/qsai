const { execSync } = require('child_process');

// Pterodactyl usually provides the port in the SERVER_PORT environment variable
const port = process.env.SERVER_PORT || 3000;

try {
  console.log("🚀 Building the Next.js application (this may take a minute)...");
  // We run the build process here so you don't have to upload the .next folder
  execSync('npm run build', { stdio: 'inherit' });

  console.log(`✅ Build successful! Starting Next.js on port ${port}...`);
  // Start the Next.js production server on the port assigned by Pterodactyl
  execSync(`npx next start -p ${port}`, { stdio: 'inherit' });
} catch (error) {
  console.error("❌ An error occurred during startup:", error);
  process.exit(1);
}
