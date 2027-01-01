import path from 'node:path';
import { loadProjectConfig, requireTicketKey } from './project-config.mjs';

const args = process.argv.slice(2);
const requireKey = args.includes('--require-ticket-key');
const fileArg = args.find((arg) => arg !== '--require-ticket-key');
const filePath = path.resolve(fileArg ?? 'project.yaml');

try {
	const config = loadProjectConfig(filePath);
	if (requireKey) requireTicketKey(config);
	console.log(`Valid project configuration: ${path.relative(process.cwd(), filePath) || 'project.yaml'}`);
} catch (error) {
	console.error(error instanceof Error ? error.message : String(error));
	process.exitCode = 1;
}
