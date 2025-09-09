export default [
  'strapi::logger',
  'strapi::errors',
{
    name: 'strapi::cors',
    config: {
      enabled: true,
      headers: '*',
      origin: ['*'],   // 👈 أهم خطوة (يسمح لكل الـ origins)
    },
  },
  'strapi::security',
    {
    name: 'strapi::cors',
    config: {
      enabled: true,
      origin: ['*'], // أو تحط لينك ngrok بدل *
      headers: '*',
    },
  },
  'strapi::cors',
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
   {
    name: 'strapi::cors',
    config: {
      enabled: true,
      origin: ['*'], // أو ممكن تحط لينك ngrok بدل *
    },
  },
];


