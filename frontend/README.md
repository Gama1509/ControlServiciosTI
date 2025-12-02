
# Control de Servicios TI - Frontend

Este es el frontend para la aplicación de Control de Servicios TI, construido con Next.js y Tailwind CSS.

## Requisitos Previos

- Node.js (v18 o superior)
- npm

## Instalación

1.  Clone el repositorio.
2.  Navegue al directorio `frontend`:
    ```bash
    cd frontend
    ```
3.  Cree un archivo `.env.local` a partir del ejemplo:
    ```bash
    cp .env.local.example .env.local
    ```
4.  Actualice la variable `NEXT_PUBLIC_API_URL` en `.env.local` para que apunte a su instancia del backend.
5.  Instale las dependencias:
    ```bash
    npm install
    ```

## Ejecución

Para iniciar el servidor de desarrollo, ejecute:

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) en su navegador para ver la aplicación.

## Scripts Disponibles

-   `npm run dev`: Inicia el servidor de desarrollo.
-   `npm run build`: Compila la aplicación para producción.
-   `npm run start`: Inicia un servidor de producción.
-   `npm run lint`: Ejecuta el linter de Next.js.
-   `npm run test`: Ejecuta las pruebas con Jest.
