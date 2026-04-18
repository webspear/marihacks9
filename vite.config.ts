import { defineConfig } from 'vite';
import wasm from 'vite-plugin-wasm';
import topLevelAwait from 'vite-plugin-top-level-await';

export default defineConfig({
    // base: "/marihacks9",  // change later for github pages cicd
    plugins: [wasm(), topLevelAwait()],
    build: {
        target: 'esnext',
    },
});
