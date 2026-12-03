# Asset Guard Pro

**Asset Guard Pro** es una Aplicación Web Progresiva (PWA) y Móvil diseñada para la gestión, el control de inventario y la trazabilidad de activos físicos en tiempo real mediante el escaneo de códigos QR.

---

## Tabla de contenidos

- [Descripción general](#-descripción-general)
- [Características principales](#-características-principales)
- [Capturas de pantalla](#-capturas-de-pantalla)
- [Stack tecnológico](#-stack-tecnológico)
- [Requisitos previos](#-requisitos-previos)
- [Instalación y configuración](#-instalación-y-configuración)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Licencia](#-licencia)

---

## Descripción general

El control manual de equipos, herramientas o activos empresariales suele generar pérdidas, registros desactualizados y auditorías lentas. **Asset Guard Pro** resuelve este problema ofreciendo una interfaz móvil rápida e instalable que permite identificar cada activo con un código QR único, consultar detalles y registrar cambios de estado desde cualquier dispositivo.

---

## Características principales

- **Identificación mediante QR:** Generación y lectura rápida de códigos QR desde la aplicación utilizando la cámara del dispositivo.
- **Gestión completa de activos (CRUD):** Registro de nuevos equipos, edición de especificaciones, categorías, ubicaciones y estados (*Operacional*, *En reparación*, *No funcional*).
- **Experiencia PWA:** Instalable en dispositivos móviles y de escritorio, con carga rápida y soporte optimizado para trabajo en campo.
- **Control de acceso:** Autenticación de usuarios.
- **Búsqueda y filtros:** Localización inmediata de activos por nombre o departamento.

---

## Capturas de pantalla

<table align="center" width="100%">
  <thead>
    <tr>
      <th style="text-align: center" width="25%">Login</th>
      <th style="text-align: center" width="25%">Dashboard</th>
      <th style="text-align: center" width="25%">Detalle del Activo</th>
      <th style="text-align: center" width="25%">QR</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center" valign="top">
        <img src="./docs/images/login.jpg" alt="Detalle del Activo" width="100%" />
      </td>
      <td align="center" valign="top">
        <img src="./docs/images/dashboard.jpg" alt="Panel Principal" width="100%" />
      </td>
      <td align="center" valign="top">
        <img src="./docs/images/detail.jpg" alt="Código QR del Activo" width="100%" />
      </td>
      <td align="center" valign="top">
        <img src="./docs/images/show-qr.jpg" alt="Formulario de Activo" width="100%" />
      </td>
    </tr>
  </tbody>
</table>

---

## Stack tecnológico

- **Frontend / PWA:** Angular / Ionic / TypeScript
- **Estilos:** SCSS
- **Backend y Base de Datos:** Firebase (Firestore, Authentication)
- **Almacenamiento de imágenes:** Cloudinary
- **Escaneo y generación QR:** `html5-qrcode` / `@capacitor/barcode-scanner`
- **Despliegue:** Github Pages

---

## Requisitos previos

Antes de ejecutar el proyecto de forma local, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 22 o superior)
- [Ionic CLI](https://ionicframework.com/docs/cli) (versión 7.2.1)
- Gestor de paquetes (`npm`, `yarn` o `pnpm`)
- Git

---

## Instalación y configuración

1. **Clonar el repositorio:**

   ```bash
   git clone https://github.com/ottomolina/asset-guard-pro.git
   cd asset-guard-pro
   ```

2. **Instalar las dependencias:**

   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**

   Configura `src/environments/environment.ts`:

   ```ts
   firebaseConfig: {
      apiKey: tu_api_key,
      authDomain: tu_proyecto.firebaseapp.com,
      projectId: tu_project_id,
      storageBucket: tu_proyecto.firebasestorage.app,
      messagingSenderId: tu_sender_id,
      appId: tu_app_id 
   },
   CLOUDINARY: {
      PRESET_UPLOAD: tu_preset,
      API_UPLOAD: tu_api_para_subida,
      CLOUD_NAME: tu_cloud_name
   }
   ```

4. **Ejecutar el servidor de desarrollo:**

   ```bash
   ionic serve
   ```

   La aplicación estará disponible en `http://localhost:8100`.

---

## Estructura del proyecto

```text
src/
├── app/
│   ├── core/                  # Lógica central y servicios singleton de la aplicación
│   │   ├── models/            # Modelos de datos y entidades principales del dominio
│   │   ├── services/          # Servicios globales (Firebase, Cloudinary, escáner QR, auth)
│   │   └── core.module.ts     # Configuración e importación de proveedores centrales
│   │
│   ├── features/              # Módulos y vistas funcionales del negocio
│   │   ├── auth/              # Inicio de sesión, registro y gestión de autenticación
│   │   ├── components/        # Componentes específicos compartidos entre vistas de features
│   │   ├── detail-asset/      # Vista de detalle, historial y código QR de un activo
│   │   ├── form-asset/        # Creación y edición de activos (carga de fotos, procesamiento)
│   │   └── home/              # Pantalla principal con listado, búsqueda y escaneo rápido
│   │
│   ├── shared/                # Recursos reutilizables en toda la aplicación
│   │   ├── components/        # Componentes de UI genéricos (headers, contenedores, loaders)
│   │   ├── guards/            # Guardianes de rutas para control de acceso y autenticación
│   │   ├── interfaces/        # Contratos e interfaces TypeScript de apoyo
│   │   ├── modules/           # Módulos agrupadores de librerías o UI de terceros
│   │   ├── pipes/             # Pipes personalizados para formateo y transformación en plantillas
│   │   └── shared.module.ts   # Exportación centralizada de elementos compartidos
│   │
│   ├── app.component.*        # Componente raíz de la aplicación
│   └── app.routes.ts          # Definición de rutas principales y carga perezosa (lazy loading)
│
├── assets/                    # Recursos estáticos (imágenes, íconos y archivos i18n en/es)
├── environments/              # Variables y configuraciones por entorno (desarrollo / producción)
├── theme/                     # Variables globales de estilo, temas y personalización de Ionic
├── README.md                  # Portada principal del repositorio
├── README.en.md               # Documentación en inglés
└── README.es.md               # Documentación en español
```

---

## Licencia

Este proyecto está bajo la licencia **MIT**. Consulta el archivo [LICENSE](./LICENSE) para más información.