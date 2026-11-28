#!/usr/bin/env node
// =========================================================
// Nimauria Eggs - egg validator
// Usage: node tools/validate-eggs.mjs [eggs-dir]
// Exits 1 when any egg has errors. Warnings never fail.
// =========================================================
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] ?? 'eggs');
const RESERVED = new Set(['SERVER_MEMORY', 'SERVER_IP', 'SERVER_PORT', 'ENV', 'HOME', 'USER', 'STARTUP', 'SERVER_UUID', 'UUID']);
const BUILTIN = new Set(['SERVER_MEMORY', 'SERVER_IP', 'SERVER_PORT', 'TZ', 'P_SERVER_UUID', 'P_SERVER_LOCATION', 'P_SERVER_ALLOCATION_LIMIT']);

const files = [];
(function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(p);
        else if (/^egg-.*\.json$/.test(entry.name)) files.push(p);
    }
})(root);

let errorCount = 0;
let warnCount = 0;

for (const file of files.sort()) {
    const rel = path.relative(process.cwd(), file);
    const errors = [];
    const warnings = [];
    let egg;
    try {
        egg = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (e) {
        console.log(`✖ ${rel}\n    error: invalid JSON - ${e.message}`);
        errorCount++;
        continue;
    }

    if (egg.meta?.version !== 'PTDL_v2') errors.push(`meta.version must be PTDL_v2 (got ${egg.meta?.version})`);
    for (const key of ['name', 'author', 'description', 'docker_images', 'startup', 'config', 'scripts', 'variables']) {
        if (egg[key] === undefined || egg[key] === '') errors.push(`missing "${key}"`);
    }
    if (egg.docker_images && Object.keys(egg.docker_images).length === 0) errors.push('no docker_images');

    // config.* are JSON strings in the panel format
    for (const key of ['files', 'startup', 'logs']) {
        try {
            const v = JSON.parse(egg.config?.[key] ?? '');
            if (key === 'startup' && !v.done) errors.push('config.startup has no "done" string');
        } catch {
            errors.push(`config.${key} is not a valid JSON string`);
        }
    }
    if (!egg.config?.stop) errors.push('config.stop is empty');

    const install = egg.scripts?.installation;
    if (!install?.script?.startsWith('#!')) warnings.push('install script has no shebang');
    if (!install?.container) errors.push('install container is missing');

    // Variables
    const envs = new Set();
    for (const v of egg.variables ?? []) {
        const id = v.env_variable;
        if (!/^[A-Z][A-Z0-9_]*$/.test(id ?? '')) errors.push(`variable "${v.name}" has an invalid env name "${id}"`);
        if (RESERVED.has(id)) errors.push(`variable ${id} uses a reserved name`);
        if (envs.has(id)) errors.push(`duplicate variable ${id}`);
        envs.add(id);
        if (!v.description) warnings.push(`variable ${id} has no description`);
        const rules = v.rules ?? '';
        if (/(^|\|)boolean(\||$)/.test(rules) && !['0', '1'].includes(String(v.default_value))) {
            errors.push(`variable ${id} is boolean but defaults to "${v.default_value}" (use 0/1)`);
        }
        const inRule = rules.match(/(?:^|\|)in:([^|]*)/);
        if (inRule && v.default_value !== '' && !inRule[1].split(',').includes(String(v.default_value))) {
            errors.push(`variable ${id} default "${v.default_value}" is not in its allowed list`);
        }
        if (/(^|\|)required(\||$)/.test(rules) && v.default_value === '' && !v.user_editable) {
            errors.push(`variable ${id} is required, empty and not user-editable - servers could never be created`);
        }
    }

    // References
    for (const [, name] of (egg.startup ?? '').matchAll(/\{\{([A-Za-z0-9_]+)\}\}/g)) {
        if (!envs.has(name) && !BUILTIN.has(name)) errors.push(`startup uses {{${name}}} but no such variable exists`);
    }
    for (const [, name] of (egg.config?.files ?? '').matchAll(/\{\{(?:server\.build\.)?env\.([A-Za-z0-9_]+)\}\}/g)) {
        if (!envs.has(name) && !BUILTIN.has(name)) errors.push(`config.files uses env.${name} but no such variable exists`);
    }

    if (!fs.existsSync(path.join(path.dirname(file), 'README.md'))) warnings.push('no README.md next to the egg');

    const mark = errors.length ? '✖' : warnings.length ? '⚠' : '✔';
    console.log(`${mark} ${rel}`);
    for (const e of errors) console.log(`    error: ${e}`);
    for (const w of warnings) console.log(`    warning: ${w}`);
    errorCount += errors.length;
    warnCount += warnings.length;
}

console.log(`\n${files.length} eggs checked - ${errorCount} error(s), ${warnCount} warning(s).`);
process.exit(errorCount ? 1 : 0);
