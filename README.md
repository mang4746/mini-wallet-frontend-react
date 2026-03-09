
# Mini Wallet Frontend – React
Por: [mang4746](https://gitlab.com/mang4746)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)  
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)  
![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?logo=vite&logoColor=white)  
![React Router](https://img.shields.io/badge/Routing-React_Router-CA4245?logo=reactrouter&logoColor=white)  
![Axios](https://img.shields.io/badge/HTTP-Axios-5A29E4?logo=axios&logoColor=white)  
![TailwindCSS](https://img.shields.io/badge/Style-TailwindCSS-38B2AC?logo=tailwindcss&logoColor=white)  
![DaisyUI](https://img.shields.io/badge/UI-DaisyUI-5A0EF8?logo=daisyui&logoColor=white)  
![Zod](https://img.shields.io/badge/Validation-Zod-3E67B1)  
![Vitest](https://img.shields.io/badge/Test-Vitest-6E9F18?logo=vitest&logoColor=white)  
![Testing Library](https://img.shields.io/badge/Test-Testing_Library-E33332?logo=testinglibrary&logoColor=white)
![Cypress](https://img.shields.io/badge/E2E-Cypress-17202C?logo=cypress&logoColor=white)  
![Docker](https://img.shields.io/badge/Deploy-Docker-2496ED?logo=docker&logoColor=white)

Mini Wallet Frontend es una aplicación SPA desarrollada en React que permite a los usuarios:
-   Registrarse e iniciar sesión
-   Visualizar sus balances
-   Realizar intercambios
-   Consultar historial paginado con filtros

La aplicación consume una API REST desarrollada en Ruby on Rails:
`https://gitlab.com/app-mini-wallet/mini-wallet-backend-rails`

## Stack

**Core:** `React 19` · `Vite` · `TypeScript` · `React Router DOM`  
**Estilos:** `TailwindCSS` · `DaisyUI`  
**Formularios & Validación:** `React Hook Form` · `Zod`  
**API:** `Axios`  
**Testing:** `Vitest` · `React Testing Library` · `Cypress`


## Arquitectura Frontend

El proyecto utiliza un enfoque basado en Features (Feature-Based Architecture).

**Cada feature contiene:**
-   components
-   pages
-   services
-   schemas
-   types
-   routes

Ejemplo:

    features/ 
     ├── auth/ 
     ├── dashboard/ 
     ├── exchange/ 
     ├── history/ 
     ├── profile/

Esto permite:

-   Escalabilidad
-   Bajo acoplamiento
-   Alta cohesión
-   Mantenimiento más sencillo
    

## Manejo de Estado

Se utiliza:

-   React Context para autenticación (AuthContext)
-   Context personalizado para alertas globales (AlertContext)

Se implementaron hooks personalizados como:

-   useAuth
-   useAlert

Esto permite:
-   Centralizar la lógica
-   Separar responsabilidades
-   Reutilizar comportamiento

## Autenticación

Incluye:
-   Login
-   Registro
-   Persistencia de sesión
-   Manejo de token JWT
-   Protección de rutas privadas
-   Manejo de errores desde backend

La sesión se mantiene utilizando almacenamiento local y validación en cada carga.


## Funcionalidades Implementadas

**Login**
-   Validación con Zod
-   Manejo de errores
-   Persistencia de sesión
-   Redirección automática

 **Dashboard**
-   Visualización de balances
-   Manejo de loading y error states
    
**Exchange**
-   Selección de moneda origen y destino
-   Cálculo estimado en tiempo real
-   Confirmación de operación
-   Manejo de errores del backend

**Historial**
-   Lista paginada
-   Filtro por estado
-   Componentes reutilizables
-   Manejo de estados vacíos
    
##  Testing

### Unit Testing

Se implementaron tests con:
-   Vitest
-   React Testing Library

Se testearon los principales compontes:
-   `LoginForm`
-   `RegisterForm`
-   `WalletsList`
-   `ExchangeForm`
-   `HistoryList`

Ejecutar tests:

    npm run test		# modo interactivo
    npm run test:run	# Ejecutar tests una sola vez
    npm run test:run	# Ejecutar tests con cobertura

### E2E Testing

Se implementaron pruebas con Cypress para:
-   Login
-   Register
-   Validaciones de formulario
-   Integración real con backend

Se verifica:
-   Requests HTTP reales    
-   Redirecciones
-   Manejo de errores
-   Persistencia de sesión

Abrir Cypress en modo UI:

    npx cypress open

Abre el Test Runner visual para ejecutar las pruebas manualmente.

Ejecutar Cypress en modo headless:

    npx cypress run

Ejecuta todas las pruebas E2E por consola (ideal para CI).
    
## Estructura del Proyecto

El proyecto sigue una estructura organizada por dominio.

    src/ 
     ├── components / 
     ├── features / 
     ├── context / 
     ├── hooks / 
     ├── routes /
     ├── utils/
     ├── types /

Este enfoque permite que cada módulo sea independiente y fácil de escalar.

## Decisiones Técnicas

1.  Se utilizó arquitectura basada en features para mantener modularidad.
2.  Se eligió React Hook Form + Zod por rendimiento y validación tipada.
3.  Se utilizó Context API en lugar de Redux por simplicidad y alcance del proyecto.
4.  Se implementó testing en dos niveles:
    -   Unit testing para lógica aislada
    -   E2E testing para flujos reales
5.  Se separó la capa de servicios (services) para evitar acoplar componentes a axios.


## Setup – Entorno Development

**1. Clonar repositorio**

    git clone https://github.com/tu-usuario/mini-wallet-frontend-react.git  
    cd mini-wallet-frontend-react

**2. Instalar dependencias**

    npm install

**3. Variables de entorno**

Copiar el archivo de ejemplo:

    cp .env.example .env

Configurar las siguientes variables:

    VITE_API_URL=http://localhost:3000 
    VITE_PORT=5173

Descripción:

-   **VITE_API_URL** → URL del backend.
-   **VITE_PORT** → Puerto donde se ejecutará el frontend.

**4. Ejecutar servidor de desarrollo**

    npm run dev

La aplicación estará disponible en:

    http://localhost:5173

**5. Scripts disponibles**

    npm run dev 			# Desarrollo  
    npm run build 			# Build producción  
    npm run preview 		# Preview build  
    npm run test 			# Modo interactivo Vitest  
    npm run test:run 		# Ejecutar tests una sola vez  
    npm run test:coverage 	# Cobertura

## Setup – Entorno Production (DOCKER)

**1. Verificar instalación de Docker**

    docker --version  
    docker compose version

**2. Clonar repositorio**

    git clone https://github.com/tu-usuario/mini-wallet-frontend-react.git  
    cd mini-wallet-frontend-react

**3. Configuración de variables de entorno (PRODUCTION)**

El frontend utiliza variables de entorno de Vite que se inyectan en **build time**. Puedes copiar el archivo de ejemplo:

    cp .env.example .env.production

Luego modificar:

    VITE_API_URL=http://localhost:3000

-   `VITE_API_URL` → URL del backend en producción.

**4. Construir imagen Docker**

    docker build -t mini-wallet-frontend .

**5. Ejecutar contenedor en modo producción**

    docker run -p  8080:80 mini-wallet-frontend

La aplicación estará disponible en:

    http://localhost:8080


**6. Otros comandos**

    # Para ver contenedores activos
    docker ps	
    
    # Detener contenedor 
    docker stop <container_id>
    
    # Eliminar contenedor
    docker rm <container_id>
    
    # Reconstruir imagen si cambia el .env.production
    docker build --no-cache  -t mini-wallet-frontend . 	

## Usuarios Demo

Desde el Backend se crean automáticamente los siguientes usuarios de prueba:

    #Usuario 1
    Email: miguel@example.com  
    Username: miguel
    #Usuario 2
    Email: maria@example.com  
    Username: maria
    #Usuario 3
    Email: pepito@example.com  
    Username: pepito
    
    Password para todos: Wallet-2026

## Deploy Demo Frontend

Se puede visualizar en [mini-wallet-frontend](https://mini-wallet-frontend-react.vercel.app/) 