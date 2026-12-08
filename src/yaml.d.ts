// YAML files are parsed at build time by the plugin in vite.config.ts and validated before use.
declare module '*.yaml' { const data: unknown; export default data; }
