import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {viteSingleFile} from 'vite-plugin-singlefile'
// Remove viteSingleFile() for a normal multi-file production build.
export default defineConfig({plugins:[react(),viteSingleFile()]})
