# FixIt · Aplicación móvil para la gestión y conexión de servicios técnicos

<p align="center">
  <img src="https://img.shields.io/badge/Expo-51-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo 51">
  <img src="https://img.shields.io/badge/React_Native-0.74-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React Native 0.74">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Node.js-Express_4-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js y Express">
  <img src="https://img.shields.io/badge/MySQL-8-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL">
  <img src="https://img.shields.io/badge/Firebase-Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase Firestore">
  <img src="https://img.shields.io/badge/Auth-JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT">
</p>

**FixIt** es una aplicación móvil que conecta a **clientes** con **técnicos especializados** en la reparación de electrodomésticos, línea blanca y dispositivos tecnológicos. El cliente registra su necesidad, explora las especialidades disponibles, encuentra técnicos ubicados por zona en el mapa y se comunica con ellos por chat en tiempo real. Los técnicos, por su parte, acceden a una bandeja de solicitudes y a sus conversaciones.

---

## Carrusel de capturas

<details open name="capturas-fixit">
<summary><b>01 / 04</b> &nbsp;·&nbsp; Bienvenida e inicio de sesión</summary>

<p align="center">
  <img src="assets/1.webp" alt="Pantallas de bienvenida de FixIt con selección de rol e inicio de sesión de clientes" width="640">
</p>

<p align="center"><sub>Selección de rol (Cliente / Técnico) e inicio de sesión de clientes.</sub></p>
</details>

<details name="capturas-fixit">
<summary><b>02 / 04</b> &nbsp;·&nbsp; Registro de cliente y de técnico</summary>

<p align="center">
  <img src="assets/2.webp" alt="Formularios de registro de cliente y de técnico en FixIt" width="640">
</p>

<p align="center"><sub>Alta de clientes con términos y privacidad, y registro escalonado de técnicos.</sub></p>
</details>

<details name="capturas-fixit">
<summary><b>03 / 04</b> &nbsp;·&nbsp; Inicio y catálogo de servicios</summary>

<p align="center">
  <img src="assets/3.webp" alt="Inicio del cliente con técnicos destacados y selección de especialidad" width="640">
</p>

<p align="center"><sub>Panel principal del cliente y selección de especialidad: Línea Blanca, Tecnología o Electrodomésticos.</sub></p>
</details>

<details name="capturas-fixit">
<summary><b>04 / 04</b> &nbsp;·&nbsp; Mapa de técnicos y chat</summary>

<p align="center">
  <img src="assets/4.webp" alt="Mapa de técnicos por zona y selección de un técnico para chatear" width="640">
</p>

<p align="center"><sub>Técnicos ubicados por zona en Valencia y selección de un técnico para iniciar una conversación.</sub></p>
</details>

> **Cómo navegar:** haz clic en el título de cada diapositiva para mostrarla (en navegadores compatibles solo una permanece abierta a la vez). Si quieres una experiencia con **reproducción automática, flechas, miniaturas, puntos y gestos**, clona el repositorio y abre [`assets/carrusel.html`](assets/carrusel.html) en tu navegador.

---

## Tabla de contenidos

- [Descripción general](#descripción-general)
- [Características principales](#características-principales)
- [Arquitectura](#arquitectura)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Requisitos previos](#requisitos-previos)
- [Instalación y configuración](#instalación-y-configuración)
- [Uso](#uso)
- [API REST](#api-rest)
- [Modelo de datos](#modelo-de-datos)
- [Estado del proyecto y notas técnicas](#estado-del-proyecto-y-notas-técnicas)
- [Solución de problemas](#solución-de-problemas)

---

## Descripción general

FixIt nace para conectar a **técnicos especializados en la reparación de electrodomésticos** con **usuarios que requieren sus servicios**. La aplicación maneja dos roles con flujos diferenciados:

- **Cliente (`usuario`):** se registra e inicia sesión, consulta las especialidades disponibles (Línea Blanca, Tecnología y Electrodomésticos), visualiza técnicos destacados, explora el mapa de técnicos por zonas, selecciona uno y se comunica por chat.
- **Técnico (`tecnico`):** completa un registro por pasos con sus especialidades, categorías, experiencia laboral y zona de trabajo, luego ingresa a su propio panel con bandeja de solicitudes y mensajes.

El proyecto está dividido en dos partes dentro de una misma carpeta:

1. **Aplicación móvil** desarrollada con React Native, Expo y Expo Router.
2. **API REST** desarrollada con Node.js, Express y MySQL, complementada con **Firebase Firestore** para el chat en tiempo real.

---

## Características principales

- **Autenticación con roles:** registro e inicio de sesión diferenciados para clientes y técnicos; las contraseñas se almacenan con hash (`bcryptjs`) y la sesión se gestiona con **JWT** (expira en 1 hora).
- **Persistencia local de sesión:** el token y los datos del perfil se guardan en `AsyncStorage`; al abrir la app se valida el token y se redirige automáticamente al panel correspondiente al rol.
- **Registro de técnicos por pasos:** datos personales, especializaciones, certificaciones, años de experiencia, categorías de servicio, experiencia laboral con fechas y selección de zona en el mapa.
- **Inicio del cliente:** tarjeta de acceso rápido al catálogo de servicios, anuncio promocional y listado de técnicos destacados del mes.
- **Catálogo de especialidades:** Línea Blanca, Tecnología y Electrodomésticos, cada una con subcategorías que llevan al mapa de técnicos.
- **Mapa de técnicos:** `react-native-maps` con marcadores en zonas de Valencia, Venezuela (La Viña, El Viñedo, Prebo, El Bosque, Guataparo, entre otras).
- **Chat en tiempo real:** conversaciones uno a uno almacenadas en Firestore, con identificador de chat compuesto por los IDs de cliente y técnico.
- **Gestión del perfil:** visualización y edición de datos personales, verificación de la contraseña actual y cambio de contraseña.
- **Solicitudes de servicio:** creación de solicitudes mediante la API (`POST /solicitudes`) y pantalla de bandeja de solicitudes para el técnico.
- **Diseño e identidad visual:** paleta azul (`#162855`, `#1B48B2`, `#216EEF`), tipografía **Madimi One** y recursos gráficos propios en `fixit/assets`.

---

## Arquitectura

```mermaid
flowchart LR
    subgraph App["App móvil (Expo / React Native)"]
        UI["Pantallas y componentes"]
        LS[("AsyncStorage<br/>token y perfil")]
    end

    API["API REST<br/>Node.js + Express"]
    DB[("MySQL<br/>Base de datos fixit")]
    FS[("Firebase Firestore<br/>Colección chat")]

    UI <-->|"lectura / escritura"| LS
    UI -->|"fetch / axios · JSON"| API
    API -->|"mysql2"| DB
    UI -->|"SDK de Firebase"| FS
```

- **Cliente móvil:** Expo Router organiza las rutas en grupos (`(tabs-user)` para clientes y `(tabs-tech)` para técnicos). La configuración de red se lee desde variables de entorno.
- **API REST:** `routes.js` define los endpoints, los controladores en `services/api/controller` contienen la lógica y `services/server/conexion.js` abre la conexión con MySQL usando `mysql2/promise`.
- **Chat:** la mensajería no pasa por la API de Express; la app escribe y escucha en tiempo real la colección `chat` de Firestore (`onSnapshot` + `addDoc`).
- **Seguridad:** hash de contraseñas con `bcryptjs`, emisión y verificación de tokens con `jsonwebtoken` y una clave `JWT_SECRET` definida en `.env`.

---

## Tecnologías utilizadas

| Área | Tecnologías |
| --- | --- |
| **Aplicación móvil** | React Native 0.74.5, Expo ~51, Expo Router ~3.5, React 18.2, JavaScript |
| **Interfaz y navegación** | React Native Paper, `react-native-maps`, `expo-font`, `react-native-reanimated`, `react-native-safe-area-context`, `@react-native-community/datetimepicker` |
| **Persistencia local** | `@react-native-async-storage/async-storage` |
| **Comunicación** | `fetch` nativo, `axios`, `react-native-dotenv` |
| **Backend / API** | Node.js, Express 4, `mysql2`, `bcryptjs`, `jsonwebtoken`, `dotenv` |
| **Base de datos** | MySQL |
| **Tiempo real** | Firebase 11 / Cloud Firestore (SDK `firebase/firestore`) |

<p align="left">
  <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native">
  <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express">
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL">
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase">
</p>

---

## Estructura del proyecto

```text
App_movil_fixit/
├── assets/                              # Capturas de la app y carrusel interactivo
│   ├── 1.webp … 4.webp
│   └── carrusel.html
├── fixit/                               # Proyecto Expo + API REST
│   ├── app/                             # Rutas de la app (Expo Router)
│   │   ├── _layout.js                   # Layout raíz, fuentes y verificación de sesión
│   │   ├── index.js                     # Bienvenida y selección de rol
│   │   ├── Customer_Login.js
│   │   ├── Customer_register.js
│   │   ├── Tech_Login.js
│   │   ├── Tech_register.js
│   │   ├── Mapa.js / MapaRegistro.js
│   │   ├── Perfil.js / EditarPerfil.js / PasswordSecurity.js
│   │   ├── Chat_message.js
│   │   ├── (tabs-user)/                 # Inicio · Servicios · Mensajes (cliente)
│   │   └── (tabs-tech)/                 # Inicio · Solicitudes · Mensajes (técnico)
│   ├── components/
│   │   ├── Login-Register/              # Main, formularios, modales, mapa de registro
│   │   └── AppComponents/               # Home, Services, Requests, Chat, Perfil, Mapa…
│   ├── services/
│   │   ├── api/
│   │   │   ├── controller/              # Lógica de los endpoints
│   │   │   └── routes/routes.js         # Definición de rutas de la API
│   │   └── server/
│   │       ├── servidor.js              # Arranque del servidor Express
│   │       ├── conexion.js              # Conexión a MySQL (mysql2)
│   │       ├── fireBase.js              # Inicialización de Firebase / Firestore
│   │       ├── config_ip.js             # IP y puerto de la API desde .env
│   │       └── tablas_sql/tablas.sql    # Esquema de la base de datos y consultas
│   ├── assets/                          # Íconos, ilustraciones, fuentes e imágenes
│   ├── .env.example                     # Plantilla de variables de entorno
│   ├── app.json                         # Configuración de Expo
│   ├── babel.config.js                  # Configuración de Babel y react-native-dotenv
│   └── package.json
└── README.md
```

---

## Requisitos previos

Antes de ejecutar el proyecto asegúrate de tener instalado:

- **Node.js 18+** y **npm**
- **MySQL 8** (o una versión compatible) y un cliente como MySQL Workbench, phpMyAdmin o la CLI `mysql`
- **Expo Go** en tu teléfono (Android/iOS) o un emulador/simulador
- Un proyecto de **Firebase** con **Cloud Firestore** habilitado (para el chat)
- Opcional: **Git** para clonar el repositorio

---

## Instalación y configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/Sperrotta10/App_movil_fixit.git
cd App_movil_fixit/fixit
```

> Todos los comandos de npm y Node se ejecutan desde la carpeta `fixit/`, donde está el `package.json`.

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar las variables de entorno

Copia la plantilla y completa los valores reales:

```bash
# Linux / macOS / Git Bash
cp .env.example .env
```

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

Contenido esperado de `fixit/.env`:

| Variable | Descripción | Ejemplo |
| --- | --- | --- |
| `API_IP` | IP o host donde corre la API. En un **teléfono físico** debe ser la IP local de tu PC; en emulador Android usa el host del emulador; en iOS/PC `localhost` | `tu-ip-local` |
| `API_PORT` | Puerto de la API REST | `3000` |
| `DB_HOST` | Host de MySQL | `localhost` |
| `DB_PORT` | Puerto de MySQL | `3306` |
| `DB_DATABASE` | Nombre de la base de datos | `fixit` |
| `DB_USER` | Usuario de MySQL | `root` |
| `DB_PASSWORD` | Contraseña de MySQL | `tu_password` |
| `JWT_SECRET` | Clave secreta para firmar los tokens JWT | cadena larga y aleatoria |
| `API_KEY` | API key del proyecto web de Firebase | — |
| `AUTH_DOMAIN` | Dominio de autenticación de Firebase | `tu-proyecto.firebaseapp.com` |
| `PROJECT_ID` | ID del proyecto de Firebase | `tu-proyecto` |
| `STORAGE_BUCKET` | Bucket de almacenamiento de Firebase | `tu-proyecto.appspot.com` |
| `MESSAGING_SENDER_ID` | Sender ID de Firebase Cloud Messaging | — |
| `APP_ID` | ID de la aplicación web de Firebase | — |
| `MEASUREMENT_ID` | ID de medición de Firebase | — |

> Las credenciales de Firebase las encuentras en la consola de Firebase: **Configuración del proyecto → Tus apps → App web**. Recuerda habilitar **Cloud Firestore** y crear la colección `chat`. El archivo `.env` está incluido en `.gitignore`, no lo subas al repositorio.

### 4. Crear la base de datos

Ejecuta el script [`fixit/services/server/tablas_sql/tablas.sql`](fixit/services/server/tablas_sql/tablas.sql) en tu gestor de MySQL o desde la terminal (desde la raíz del repositorio):

```bash
mysql -u root -p < fixit/services/server/tablas_sql/tablas.sql
```

El script crea la base de datos `fixit` y las tablas `Usuarios`, `Tecnicos`, `Categoria`, `TecnicoCategoria`, `ExperienciaLaboral`, `SolicitudesServicio`, `Facturas` y `Transacciones`, además de datos y consultas de ejemplo.

> **Importante:** revisa la sección [Estado del proyecto y notas técnicas](#estado-del-proyecto-y-notas-técnicas) sobre los `INSERT` de ejemplo y la columna `zona` antes de probar el registro de técnicos.

### 5. Iniciar la API REST

Desde la carpeta `fixit/`:

```bash
node services/server/servidor.js
```

Deberías ver:

```text
server listening on port http://localhost:3000
```

La API quedará disponible en `http://<API_IP>:<API_PORT>` (por defecto `http://localhost:3000`).

### 6. Iniciar la aplicación móvil

En otra terminal, también desde `fixit/`:

```bash
npm start
```

Luego escanea el código QR con **Expo Go** o usa los atajos de la terminal:

- `a` → abrir en emulador/dispositivo Android
- `i` → abrir en simulador iOS
- `w` → abrir en navegador (vista web experimental; el mapa no está soportado en web)

También puedes usar directamente:

```bash
npm run android   # Android
npm run ios       # iOS
npm run web       # Web (experimental)
```

> La aplicación está pensada para Android/iOS. Si usas un teléfono físico, el teléfono y la PC deben estar en la **misma red Wi-Fi**, `API_IP` debe apuntar a la IP local de la PC (no `localhost`) y el firewall debe permitir el puerto `3000`.

---

## Uso

1. **Bienvenida (`/`):** elige el modo **Cliente** o **Técnico**.
2. **Registro o inicio de sesión:**
   - Cliente: completa nombre, correo, teléfono y contraseña, acepta términos y política de privacidad y luego inicia sesión.
   - Técnico: completa el registro por pasos (datos personales, especialidades/categorías/experiencia y zona en el mapa) y luego inicia sesión.
3. **Panel del cliente (`/(tabs-user)`):**
   - **Inicio:** accesos rápidos, anuncio y técnicos destacados del mes.
   - **Servicios:** elige Línea Blanca, Tecnología o Electrodomésticos y luego una subcategoría para ver el mapa.
   - **Mapa:** selecciona un marcador de zona para listar técnicos y elige uno para abrir el chat.
   - **Mensajes:** selecciona un técnico e inicia la conversación.
   - **Perfil (icono superior derecho):** editar datos, cambiar contraseña y cerrar sesión.
4. **Panel del técnico (`/(tabs-tech)`):**
   - **Inicio:** acceso a la bandeja de solicitudes y técnicos destacados.
   - **Solicitudes:** revisión de solicitudes de servicio recibidas.
   - **Mensajes:** conversaciones con clientes.

La sesión se conserva en `AsyncStorage`. Al volver a abrir la aplicación se valida el token; si expiró (1 hora) o no existe, se solicita iniciar sesión nuevamente.

---

## API REST

La API se expone con Express en `http://<API_IP>:<API_PORT>`. Todos los cuerpos se envían y reciben en **JSON**.

| Método | Ruta | Descripción | Cuerpo / Parámetros |
| --- | --- | --- | --- |
| `POST` | `/register` | Registra un cliente (`rol = usuario`). Encripta la contraseña con bcrypt y asigna la dirección `"Valencia"` | `{ nombre, apellido, email, password, telefono }` |
| `POST` | `/register_tech` | Registra un técnico en `Usuarios`, `Tecnicos`, `TecnicoCategoria` y `ExperienciaLaboral` | `{ nombre, apellido, email, password, telefono, direccion, zona, especializaciones, certificaciones, years_exp, categorias[], empresa, cargo, descripcion, fecha_inicio, fecha_fin }` |
| `POST` | `/login` | Inicia sesión según el rol indicado y devuelve un JWT válido por 1 hora | `{ email, password, login_type }` con `login_type`: `"usuario"` o `"tecnico"` → `{ message, token }` |
| `POST` | `/validate-token` | Verifica la firma y vigencia del token | Header `Authorization: Bearer <token>` |
| `POST` | `/decodificarToken` | Decodifica el token y devuelve el rol, ID y correo del usuario | `{ token }` → `{ rol, user_id, user_email }` |
| `GET` | `/obtener_tecnicos` | Lista los técnicos con su nombre y especializaciones | — |
| `GET` | `/obtener_usuarios` | Lista los clientes registrados | — |
| `POST` | `/obtener_info_perfil` | Devuelve nombre, apellido, correo y teléfono del usuario | `{ email }` |
| `POST` | `/comparar_password` | Comprueba si la contraseña coincide con la almacenada | `{ email, password }` |
| `POST` | `/change_password` | Actualiza la contraseña (con hash bcrypt) | `{ email, password }` |
| `POST` | `/updateProfile` | Actualiza dinámicamente los campos enviados del perfil | `{ email, modifications: { nombre?, apellido?, telefono?, … } }` |
| `POST` | `/solicitudes` | Crea una solicitud de servicio en estado `pendiente` y `abierto` | `{ id_usuario, id_tecnico?, tipo_servicio, tipo_aparato, descripcion_problema, fecha_solicitud, hora_servicio, calificaciones }` |
| `GET` | `/tecnicos/por-zona/:zona` | Devuelve técnicos con su especialización como descripción | Parámetro de ruta `zona` |

**Ejemplo de login:**

```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"cliente@correo.com","password":"miPassword","login_type":"usuario"}'
```

**Ejemplo de solicitud de servicio:**

```bash
curl -X POST http://localhost:3000/solicitudes \
  -H "Content-Type: application/json" \
  -d '{
    "id_usuario": 1,
    "id_tecnico": 1,
    "tipo_servicio": "Reparación",
    "tipo_aparato": "Lavadora",
    "descripcion_problema": "La lavadora no enciende",
    "fecha_solicitud": "2026-01-15",
    "hora_servicio": "14:00",
    "calificaciones": 5
  }'
```

---

## Modelo de datos

### Tablas MySQL

| Tabla | Campos principales | Descripción |
| --- | --- | --- |
| `Usuarios` | `id_usuario`, `nombre`, `apellido`, `email` (único), `password`, `telefono`, `direccion`, `rol` (`usuario` / `tecnico`) | Datos de clientes y técnicos |
| `Tecnicos` | `id_tecnico`, `id_usuario` (FK), `especializaciones`, `certificaciones`, `years_exp` | Perfil profesional del técnico |
| `Categoria` | `ID_Categoria`, `Nombre`, `Descripcion` | Catálogo de especialidades |
| `TecnicoCategoria` | `id_tecnico`, `id_categoria` (PK compuesta) | Relación N:M entre técnicos y categorías |
| `ExperienciaLaboral` | `id_experiencia`, `id_tecnico` (FK), `empresa`, `cargo`, `descripcion`, `fecha_inicio`, `fecha_fin` | Historial laboral del técnico |
| `SolicitudesServicio` | `id_request`, `id_usuario`, `id_tecnico`, `tipo_servicio`, `tipo_aparato`, `descripcion_problema`, `fecha_solicitud`, `estado_servicio` (`pendiente` / `en proceso` / `completado`), `hora_servicio`, `calificaciones` (1–5), `estatus_servicio` (`abierto` / `cerrado`) | Solicitudes de servicio |
| `Facturas` | `id_factura`, `id_request` (FK), `monto`, `fecha_emision` | Facturación asociada a una solicitud |
| `Transacciones` | `id_transaccion`, `id_factura` (FK), `monto`, `metodo_pago` (`tarjeta` / `transferencia` / `efectivo`), `estado_pago`, `fecha_transaccion` | Pagos de las facturas |

### Colección Firestore `chat`

Cada mensaje se guarda como documento en la colección `chat` con la siguiente estructura:

```json
{
  "text": "Hola, necesito reparar una lavadora",
  "senderId": "1",
  "receiverId": "2",
  "chatId": "1_2",
  "timestamp": "2026-01-15T14:00:00.000Z"
}
```

El campo `chatId` se forma como `<idCliente>_<idTecnico>`, de modo que ambas partes comparten la misma conversación. La app escucha los mensajes en tiempo real con `onSnapshot` ordenados por `timestamp`.

---

## Estado del proyecto y notas técnicas

FixIt es un proyecto académico en evolución. A continuación se resume el estado actual:

**Implementado**

- [x] Registro e inicio de sesión diferenciados para clientes y técnicos, con contraseñas hasheadas (bcrypt) y JWT (expiración de 1 h).
- [x] Persistencia de sesión y perfil en `AsyncStorage`, con verificación del token al iniciar y redirección por rol.
- [x] Edición de perfil, verificación de contraseña actual y cambio de contraseña.
- [x] Catálogo de especialidades con subcategorías y navegación al mapa.
- [x] Mapa de técnicos por zonas de Valencia y listado de técnicos por zona.
- [x] Chat uno a uno en tiempo real con Firestore.
- [x] Registro de solicitudes de servicio mediante la API.
- [x] Pantallas de inicio para cliente y técnico, anuncios y técnicos destacados.
- [x] Carrusel interactivo de capturas en `assets/carrusel.html`.

**Pendiente / limitaciones conocidas**

- La bandeja de solicitudes del técnico (`components/AppComponents/Requests.jsx`) usa datos estáticos de demostración; falta consumir las solicitudes desde la API e implementar las acciones de aceptar/rechazar.
- El endpoint `GET /tecnicos/por-zona/:zona` recibe la zona pero actualmente devuelve todos los técnicos; falta aplicar el filtro en la consulta SQL.
- Los endpoints de datos no tienen middleware de autenticación general; por ahora el token se emite en `/login` y se valida en `/validate-token` y en el cliente.
- El script `tablas.sql` contiene el esquema y consultas de ejemplo, pero sus `INSERT` de ejemplo usan nombres de columnas desactualizados (por ejemplo `Contraseña`, `ID_Usuario`, `Anos_exp`) y el esquema no incluye la columna `zona` que utiliza `/register_tech`. Si ejecutas el script desde cero, crea las tablas y añade la columna antes de probar el registro de técnicos:

  ```sql
  ALTER TABLE Tecnicos ADD COLUMN zona VARCHAR(100);
  ```

- Algunos datos de las pantallas (técnicos destacados, imagen de perfil del técnico en el mapa, anuncio) son estáticos de demostración.
- El chat requiere que las reglas de Firestore permitan la lectura y escritura de la colección `chat` durante el desarrollo (por ejemplo, para pruebas; en producción deben restringirse).

---

## Solución de problemas

| Problema | Posible causa y solución |
| --- | --- |
| La app en el teléfono no conecta con la API | `API_IP` debe ser la IP local de la PC (no `localhost`), ambos dispositivos en la misma red Wi-Fi y el puerto `3000` permitido en el firewall. |
| En emulador Android no responde la API | Usa el host del emulador para referirte al `localhost` de la PC anfitriona. |
| `Error al conectarse a la base de datos` | Verifica que el servicio MySQL esté activo y que `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USER` y `DB_PASSWORD` en `fixit/.env` sean correctos. |
| El registro de técnico falla | Comprueba que exista la columna `zona` en la tabla `Tecnicos` y que las categorías enviadas existan en `Categoria`. |
| El token es inválido o expiró | Los tokens duran 1 hora; cierra sesión e inicia sesión nuevamente. |
| El mapa aparece en blanco o sin marcadores | En Expo Go debería funcionar con la configuración por defecto; si generas una build nativa propia (EAS), configura una API key de Google Maps para Android. |
| No aparecen mensajes en el chat | Habilita Cloud Firestore en Firebase, verifica las credenciales del `.env` y que las reglas permitan leer/escribir la colección `chat`. |
| Los cambios de código o `.env` no se reflejan | Reinicia Metro limpiando la caché: `npx expo start -c`. |

---

## Recursos del proyecto

- Repositorio: [github.com/Sperrotta10/App_movil_fixit](https://github.com/Sperrotta10/App_movil_fixit)
- Carrusel interactivo de capturas: [`assets/carrusel.html`](assets/carrusel.html)
- Esquema y consultas SQL: [`fixit/services/server/tablas_sql/tablas.sql`](fixit/services/server/tablas_sql/tablas.sql)
- Plantilla de variables de entorno: [`fixit/.env.example`](fixit/.env.example)

<p align="center"><sub>FixIt · Conectando clientes y técnicos para resolver problemas del hogar.</sub></p>
