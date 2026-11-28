import { createApp } from './app.ts';

const host = '127.0.0.1';
const port = 3000;

createApp().listen(port, host, (error) => {
  if (error) {
    console.error('API failed to listen', error);
    process.exitCode = 1;
    return;
  }

  console.log(`API listening at http://${host}:${port}`);
});
