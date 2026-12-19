import { spawn } from 'node:child_process';

delete process.env.ELECTRON_RUN_AS_NODE;

const url =
  process.env.CYPRESS_BASE_URL ??
  'http://localhost:5173/EFT_S9_Felipe_Gennari_LecturasParaTodos/';
const mode = process.argv[2] === 'open' ? 'open' : 'run';

const child = spawn(
  `npx start-server-and-test dev:e2e "${url}" "cypress ${mode}"`,
  { stdio: 'inherit', shell: true }
);

child.on('exit', (code) => process.exit(code ?? 1));
