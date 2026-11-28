// frontend/scripts/cleanNextLock.mjs
import fs from 'fs';
import path from 'path';

try {
  const lockPath = path.resolve('.next/dev/lock');
  if (fs.existsSync(lockPath)) {
    fs.unlinkSync(lockPath);
    console.log('[E2E Setup] Removed stale .next/dev/lock');
  }
} catch (e) {
  // Ignore
}
