# BookAPI

API REST para el catálogo de BibliotecaApp, desarrollada con Node.js, Express 5 y CORS. Proyecto del módulo 3: HTTP, persistencia y Redux.

## Aplicación móvil

[BibliotecaApp](https://github.com/juniorrosales2020jr-beep/BibliotecaApp) consume este servicio mediante HTTP nativo desde un servicio Angular.

## Requisitos e instalación (Windows CMD)

Node.js 22 y npm; Git para clonar el repositorio. Ngrok configurado para el acceso remoto.

```cmd
git clone https://github.com/juniorrosales2020jr-beep/BookAPI.git
cd BookAPI
npm ci
npm start
```

El servidor escucha en el puerto 3000, en todas las interfaces (`0.0.0.0`). Para desarrollo con reinicio automático se puede usar `npm run dev` en lugar de `npm start`.

## Endpoints

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/` | Información del servicio |
| GET | `/libros` | Catálogo completo |
| GET | `/libros?q=texto` | Búsqueda por título, autor o categoría |
| GET | `/libros/:id` | Consulta por identificador |

El parámetro `buscar` también se admite como alternativa a `q`. La búsqueda ignora mayúsculas, minúsculas y acentos. Si no hay coincidencias, devuelve un arreglo vacío. Un ID inexistente o una ruta desconocida devuelve HTTP 404.

## Ejemplos de consulta

```cmd
curl http://localhost:3000/
curl http://localhost:3000/libros
curl "http://localhost:3000/libros?q=quijote"
curl http://localhost:3000/libros/1
```

Los libros contienen `id`, `titulo`, `autor`, `descripcion`, `categoria`, `anio` e `imagen`. Las respuestas utilizan JSON.

## Conexión con Ngrok

Con BookAPI activo, abre otra consola CMD:

```cmd
ngrok http 3000
```

Copia la URL HTTPS asignada y configúrala como `baseUrl` en `src/app/config/api.config.ts` de BibliotecaApp. Mantén ambos procesos activos durante las consultas. No compartas el token de Ngrok.

## Alcance y limitaciones

El catálogo contiene diez libros definidos en `server.js`. No utiliza una base de datos en el servidor ni autenticación; CORS está habilitado. La persistencia de favoritos y del perfil corresponde a la aplicación móvil. El servicio es una demostración académica, no un servicio de producción. Publicar el repositorio en GitHub no mantiene el servidor en ejecución.

## Archivos principales

- `server.js`: catálogo, rutas y filtrado.
- `package.json`: dependencias y scripts.
- `package-lock.json`: versiones resueltas de dependencias.
- `.gitignore`: exclusiones de Git.
