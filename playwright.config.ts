import {defineConfig} from '@playwright/test'
export default defineConfig({testMatch:'flow.spec.ts',use:{launchOptions:{executablePath:process.env.CHROMIUM_PATH}}})
