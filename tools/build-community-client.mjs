import { build } from 'rolldown';
await build({ input: 'tools/community-client-entry.js', platform: 'browser',
  output: { file: 'www/community-firebase.js', format: 'iife', minify: true } });
