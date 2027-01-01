import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

export const PROJECT_CONFIG_FILE = 'project.yaml';
export const SCHEMA_VERSION = 1;
export const PLACEHOLDER_TICKET_KEY = 'CHANGE-ME';
export const PROCESS_PROFILES = ['seed', 'active', 'delivery'] as const;

export type ProcessProfile = (typeof PROCESS_PROFILES)[number];

export interface ProjectConfig {
	schemaVersion: typeof SCHEMA_VERSION;
	ticketKey: string;
	processProfile: ProcessProfile;
}

const PROJECT_KEYS = ['schema-version', 'ticket-key', 'process-profile'] as const;
const TICKET_KEY_PATTERN = /^[A-Z][A-Z0-9]{1,5}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function validateProjectConfig(raw: unknown, source = PROJECT_CONFIG_FILE): ProjectConfig {
	if (!isRecord(raw)) {
		throw new Error(`Invalid project configuration in ${source}: expected a mapping.`);
	}
	const keys = Object.keys(raw);
	const unknownKeys = keys.filter((key) => !PROJECT_KEYS.includes(key as (typeof PROJECT_KEYS)[number]));
	if (unknownKeys.length > 0) {
		throw new Error(`Invalid project configuration in ${source}: unknown key(s): ${unknownKeys.join(', ')}.`);
	}
	const missingKeys = PROJECT_KEYS.filter((key) => !(key in raw));
	if (missingKeys.length > 0) {
		throw new Error(`Invalid project configuration in ${source}: missing key(s): ${missingKeys.join(', ')}.`);
	}

	const schemaVersion = raw['schema-version'];
	if (schemaVersion !== SCHEMA_VERSION) {
		throw new Error(`Invalid project configuration in ${source}: "schema-version" must be ${SCHEMA_VERSION}.`);
	}

	const ticketKey = raw['ticket-key'];
	if (typeof ticketKey !== 'string' || (ticketKey !== PLACEHOLDER_TICKET_KEY && !TICKET_KEY_PATTERN.test(ticketKey))) {
		throw new Error(
			`Invalid project configuration in ${source}: "ticket-key" must be ${PLACEHOLDER_TICKET_KEY} or two to six uppercase ASCII letters/digits starting with a letter.`,
		);
	}

	const processProfile = raw['process-profile'];
	if (typeof processProfile !== 'string' || !PROCESS_PROFILES.includes(processProfile as ProcessProfile)) {
		throw new Error(
			`Invalid project configuration in ${source}: "process-profile" must be one of: ${PROCESS_PROFILES.join(', ')}.`,
		);
	}

	return {
		schemaVersion: SCHEMA_VERSION,
		ticketKey,
		processProfile: processProfile as ProcessProfile,
	};
}

export function loadProjectConfig(filePath = path.resolve(process.cwd(), PROJECT_CONFIG_FILE)): ProjectConfig {
	if (!existsSync(filePath)) {
		throw new Error(`Project configuration file not found: ${filePath}`);
	}
	let parsed: unknown;
	try {
		parsed = parse(readFileSync(filePath, 'utf8'), { uniqueKeys: true });
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		throw new Error(`Invalid project configuration YAML in ${filePath}: ${message}`, { cause: error });
	}
	return validateProjectConfig(parsed, filePath);
}

export function requireTicketKey(config: ProjectConfig): string {
	if (config.ticketKey === PLACEHOLDER_TICKET_KEY) {
		throw new Error(
			`Project ticket key is still ${PLACEHOLDER_TICKET_KEY}; replace it in project.yaml before creating tickets.`,
		);
	}
	return config.ticketKey;
}
