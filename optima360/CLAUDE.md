## Development

Start the dev server with nodemon (auto-reload on file changes):

```
npm run dev
```

To test with full Netlify emulation (functions + redirects), use `netlify dev`.

## Architecture

Express + EJS, organized as MVC:

- `models/` — static data modules (services, FAQ, contact info)
- `views/` — EJS templates, `views/service.ejs` is the single dynamic template for all services
- `controllers/` — bridges models and views
- `routes/web.routes.js` — endpoint definitions
- `netlify/functions/server.js` — wraps the Express app with `serverless-http` for deployment
