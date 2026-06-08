import { defineConfig, devices }
from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  retries: 2,

  reporter: [

    ['list'],

    ['html'],

    ['junit', {

      outputFile: 'results.xml'

    }],

    ['json', {

      outputFile: 'result.json'

    }]

  ],

  use: {

    screenshot: 'only-on-failure',

    trace: 'on-first-retry',

    video: 'retain-on-failure'

  },

  projects: [

  {
    name: 'chromium',

    use: {
      ...devices['Desktop Chrome']
    }

  }

],
 webServer: {

        command: 'npm run start',

        url: 'http://localhost:3000',

        reuseExistingServer: true

    },

    use: {

        baseURL:
        'http://localhost:3000',

        headless: false

    },

});