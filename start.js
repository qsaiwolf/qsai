const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const port = process.env.SERVER_PORT || 3000;

console.log('[Bootstrap] Starting startup sequence...');

// --- Smart Build Detection ---
function getMostRecentMtime(dir, excludes = ['.next', 'node_modules', '.git', '.env']) {
    let latest = 0;
    if (!fs.existsSync(dir)) return latest;
    
    const files = fs.readdirSync(dir, { withFileTypes: true });
    for (const file of files) {
        if (excludes.includes(file.name)) continue;
        
        const fullPath = path.join(dir, file.name);
        try {
            if (file.isDirectory()) {
                const mtime = getMostRecentMtime(fullPath, excludes);
                if (mtime > latest) latest = mtime;
            } else {
                const mtime = fs.statSync(fullPath).mtimeMs;
                if (mtime > latest) latest = mtime;
            }
        } catch (e) {
            // Ignore stat errors for deleted files
        }
    }
    return latest;
}

const nextDir = path.join(__dirname, '.next');
const buildIdFile = path.join(__dirname, '.next', 'BUILD_ID');

let needsBuild = false;

if (!fs.existsSync(nextDir) || !fs.existsSync(buildIdFile)) {
    console.log('[Bootstrap] .next build folder not found. A full build is required.');
    needsBuild = true;
} else {
    const buildMtime = fs.statSync(buildIdFile).mtimeMs;
    // Check root directory for changes, excluding standard output/dependency folders
    const srcMtime = getMostRecentMtime(__dirname);
    
    if (srcMtime > buildMtime) {
        console.log('[Bootstrap] Detected newer source files (Needs Rebuild).');
        needsBuild = true;
    } else {
        console.log('[Bootstrap] No changes detected. Skipping build phase for faster startup.');
    }
}

try {
    if (needsBuild) {
        console.log("🚀 Building the Next.js application...");
        execSync('npm run build', { stdio: 'inherit' });
        console.log(`✅ Build successful!`);
    }

    console.log(`🚀 Starting Next.js on port ${port}...`);
    // Start the Next.js production server on the port assigned by Pterodactyl
    execSync(`npx next start -p ${port}`, { stdio: 'inherit' });
} catch (error) {
    console.error("❌ An error occurred during startup:", error);
    process.exit(1);
}
