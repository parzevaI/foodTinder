import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { ngrok } from 'vite-plugin-ngrok';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // set up environment variable or get rid of
    ngrok('2GoafDU8mbKly1QnNJctiRdwKDX_6ZrmxMxDAVoitkEnmx95C'),
    react({
      babel: {
        plugins: [
          [
            'babel-plugin-styled-components',
            {
              displayName: true,
            },
          ],
        ],
      },
    }),
  ],
})
