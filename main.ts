import fs from 'node:fs';
import path from 'node:path';

function readEntry(readmePath: string): string {
  if (!fs.existsSync(readmePath)) {
    console.error('README.md not found');
    process.exit(1);
  }

  const readmeContent = fs.readFileSync(readmePath, 'utf8');
  const lines = readmeContent.split(/\r?\n/);
  
  let entryLine = '';
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (
      line &&
      !line.startsWith('[![') &&
      !line.startsWith('#') &&
      !line.startsWith('Made on [make.fun]')
    ) {
      entryLine = line;
      break;
    }
  }

  if (!entryLine) {
    const nonMetadataLines = lines.map(l => l.trim()).filter(l => l && !l.startsWith('[![') && !l.startsWith('#') && !l.startsWith('Made on'));
    if (nonMetadataLines.length > 0) {
      entryLine = nonMetadataLines[0];
    }
  }

  return entryLine;
}

async function main() {
  const readmePath = path.resolve('README.md');
  const licensePath = path.resolve('LICENSE');

  const entryLine = readEntry(readmePath);
  console.log(entryLine);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    const resolvedOutputDir = path.resolve(outputDir);
    fs.mkdirSync(resolvedOutputDir, { recursive: true });

    if (fs.existsSync(readmePath)) {
      fs.copyFileSync(readmePath, path.join(resolvedOutputDir, 'README.md'));
    }
    if (fs.existsSync(licensePath)) {
      fs.copyFileSync(licensePath, path.join(resolvedOutputDir, 'LICENSE'));
    }

    const dossier = {
      entry: entryLine
    };
    fs.writeFileSync(
      path.join(resolvedOutputDir, 'dossier.json'),
      JSON.stringify(dossier, null, 2),
      'utf8'
    );
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
