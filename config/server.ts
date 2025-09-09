export default ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  app: {
    keys: env.array('APP_KEYS'),
  },
  webhooks: {
    populateRelations: false,
  },
  settings: {
    cors: {
      origin: ['*'],
    },
  },
  allowedHosts: [
    'localhost',
    '127.0.0.1',
    '0ac5ac2db59a.ngrok-free.app', 
  ],
});
