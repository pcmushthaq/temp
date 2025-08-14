import { defineConfig } from 'vite'

export default defineConfig({
	server: {
		open: true,
		strictPort: true,
		port: 5173,
	},
	preview: {
		strictPort: true,
		port: 5173,
	},
})