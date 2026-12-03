# Asset Guard Pro

**Asset Guard Pro** is a Progressive Web Application (PWA) and Mobile Application designed for real-time physical asset management, inventory control, and traceability through QR code scanning.

---

## Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation and Setup](#-installation-and-setup)
- [Project Structure](#-project-structure)
- [License](#-license)

---

## Overview

Manual tracking of equipment, tools, or business assets often leads to losses, outdated records, and slow audits. **Asset Guard Pro** solves this problem by providing a fast, installable mobile interface that lets you identify each asset with a unique QR code, check details, and record status changes from any device.

---

## Key Features

- **QR Identification:** Fast QR code generation and scanning within the app using the device's camera.
- **Full Asset Management (CRUD):** Registering new equipment and editing specifications, categories, locations, and statuses (*Operational*, *In repair*, *Non-functional*).
- **PWA Experience:** Installable on mobile and desktop devices, with fast loading and support optimized for fieldwork.
- **Access Control:** User authentication.
- **Search and Filters:** Instant asset lookup by name or department.

---

## Screenshots

<table align="center" width="100%">
  <thead>
    <tr>
      <th style="text-align: center" width="25%">Login</th>
      <th style="text-align: center" width="25%">Dashboard</th>
      <th style="text-align: center" width="25%">Asset Detail</th>
      <th style="text-align: center" width="25%">QR</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center" valign="top">
        <img src="./docs/images/login.jpg" alt="Asset Detail" width="100%" />
      </td>
      <td align="center" valign="top">
        <img src="./docs/images/dashboard.jpg" alt="Dashboard" width="100%" />
      </td>
      <td align="center" valign="top">
        <img src="./docs/images/detail.jpg" alt="Asset QR Code" width="100%" />
      </td>
      <td align="center" valign="top">
        <img src="./docs/images/show-qr.jpg" alt="Asset Form" width="100%" />
      </td>
    </tr>
  </tbody>
</table>

---

## Tech Stack

- **Frontend / PWA:** Angular / Ionic / TypeScript
- **Styling:** SCSS
- **Backend and Database:** Firebase (Firestore, Authentication)
- **Image Storage:** Cloudinary
- **QR Scanning and Generation:** `html5-qrcode` / `@capacitor/barcode-scanner`
- **Deployment:** GitHub Pages

---

## Prerequisites

Before running the project locally, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (version 22 or higher)
- [Ionic CLI](https://ionicframework.com/docs/cli) (version 7.2.1)
- Package manager (`npm`, `yarn`, or `pnpm`)
- Git

---

## Installation and Setup

1. **Clone the repository:**

   ```bash
   git clone [https://github.com/ottomolina/asset-guard-pro.git](https://github.com/ottomolina/asset-guard-pro.git)
   cd asset-guard-pro
   ```

2. **Install dependencies:**
    ```bash
    npm install

    ```


3. **Configure environment variables:**

    Configure `src/environments/environment.ts`:
    ```ts
    firebaseConfig: {
        apiKey: your_api_key,
        authDomain: your_project.firebaseapp.com,
        projectId: your_project_id,
        storageBucket: your_project.firebasestorage.app,
        messagingSenderId: your_sender_id,
        appId: your_app_id
    },
    CLOUDINARY: {
        PRESET_UPLOAD: your_preset,
        API_UPLOAD: your_upload_api,
        CLOUD_NAME: your_cloud_name
    }
    ```

4. **Run the development server:**

    ```bash
    ionic serve
    ```

    The app will be available at `http://localhost:8100`.

---

## Project Structure

```text
src/
├── app/
│   ├── core/                  # Core logic and singleton services for the application
│   │   ├── models/            # Data models and main domain entities
│   │   ├── services/          # Global services (Firebase, Cloudinary, QR scanner, auth)
│   │   └── core.module.ts     # Core provider configuration and imports
│   │
│   ├── features/              # Business feature modules and views
│   │   ├── auth/              # Login, sign-up, and authentication management
│   │   ├── components/        # Specific components shared across feature views
│   │   ├── detail-asset/      # Asset detail view, history, and QR code
│   │   ├── form-asset/        # Asset creation and editing (photo upload, processing)
│   │   └── home/              # Home screen with listing, search, and quick scan
│   │
│   ├── shared/                # Reusable resources across the application
│   │   ├── components/        # Generic UI components (headers, containers, loaders)
│   │   ├── guards/            # Route guards for access control and authentication
│   │   ├── interfaces/        # Supporting TypeScript contracts and interfaces
│   │   ├── modules/           # Wrapper modules for third-party libraries or UI
│   │   ├── pipes/             # Custom pipes for formatting and template transformation
│   │   └── shared.module.ts   # Centralized export of shared elements
│   │
│   ├── app.component.*        # Root application component
│   └── app.routes.ts          # Main route definitions and lazy loading
│
├── assets/                    # Static assets (images, icons, and en/es i18n files)
├── environments/              # Environment variables and settings (development / production)
├── theme/                     # Global style variables, themes, and Ionic customization
├── README.md                  # Main repository landing page
├── README.en.md               # English documentation
└── README.es.md               # Spanish documentation
```

---

## License

This project is licensed under the **MIT** License. See the [LICENSE](https://www.google.com/search?q=./LICENSE) file for more information.