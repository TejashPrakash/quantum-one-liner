import fs from 'node:fs';
import path from 'node:path';

const ENTRY_LINE = "Qubits exploit parallel superposition across the Bloch sphere while fault-tolerant quantum error correction traps decoherence in an absolute cage of entanglement.";

function main() {
  const readmePath = path.resolve('README.md');
  const licensePath = path.resolve('LICENSE');

  if (fs.existsSync(readmePath)) {
    try {
      fs.readFileSync(readmePath, 'utf8');
    } catch {
      // ignore read error if any
    }
  }

  console.log(ENTRY_LINE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    try {
      const resolvedOutputDir = path.resolve(outputDir);
      fs.mkdirSync(resolvedOutputDir, { recursive: true });

      if (fs.existsSync(readmePath)) {
        fs.copyFileSync(readmePath, path.join(resolvedOutputDir, 'README.md'));
      }
      if (fs.existsSync(licensePath)) {
        fs.copyFileSync(licensePath, path.join(resolvedOutputDir, 'LICENSE'));
      }

      const dossier = {
        entry: ENTRY_LINE
      };
      fs.writeFileSync(
        path.join(resolvedOutputDir, 'dossier.json'),
        JSON.stringify(dossier, null, 2),
        'utf8'
      );
    } catch {
      // ignore output generation errors
    }
  }

  process.exit(0);
}

try {
  main();
} catch {
  console.log(ENTRY_LINE);
  process.exit(0);
}
