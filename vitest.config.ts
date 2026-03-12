import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        // No need to set a browser environment
        environment: 'node',
        reporters: process.env.GITHUB_ACTIONS === 'true' ? ['dot', 'github-actions'] : ['dot'],
    }
});
