# Optima 360

Sitio web de la consultora Optima 360, construido con Node.js, Express y EJS
sobre una arquitectura Modelo-Vista-Controlador (MVC).

## Estructura del proyecto

```text
optima360/
├── server.js                  # Punto de entrada de Express
├── models/                    # Datos centralizados (servicios, FAQ, contacto)
├── views/                     # Plantillas EJS (home, servicio, 404, partials)
├── controllers/                # Lógica que conecta modelos y vistas
├── routes/                    # Definición de endpoints
├── public/                    # CSS y JS estáticos
└── netlify/functions/         # Adaptador serverless para desplegar en Netlify
```

## Desarrollo local

```sh
npm install
npm run dev      # nodemon server.js, recarga automática
```

El sitio queda disponible en `http://localhost:3000`.

También puede probarse con la emulación completa de Netlify:

```sh
netlify dev
```

## Rutas

| Ruta                    | Descripción                                          |
| ------------------------ | ----------------------------------------------------- |
| `GET /`                  | Página principal (hero, nosotros, servicios, FAQ, contacto) |
| `GET /servicios/:slug`   | Plantilla dinámica de un servicio específico          |
| Cualquier otra ruta      | Página 404 personalizada                              |

## Despliegue

El sitio se despliega en Netlify: los archivos estáticos se sirven desde
`public/`, y la aplicación Express completa corre como una única Netlify
Function (`netlify/functions/server.js`) a través de `serverless-http`.
