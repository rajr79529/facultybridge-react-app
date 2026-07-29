import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    plugins: [react()],
    // Must match your GitHub repository name
    base: '/facultybridge-react-app/',
    server: {
        port: 5173,
        host: true,
    },
});
