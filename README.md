# Invertiva · Frontend

Aplicación web para gestionar **carteras de inversión VIP**: portafolios con objetivos de ahorro, activos (acciones, CEDEARs y bonos) con seguimiento de ganancia o pérdida, y un ranking público de los activos más elegidos.

Trabajo final de **Metodologías y Desarrollo Web** – Universidad Abierta Interamericana (UAI).

## 🔗 Enlaces

| | URL |
|---|---|
| Aplicación publicada | https://invertiva-frontend.vercel.app |
| API (backend) | https://invertiva-backend.vercel.app |
| Repositorio backend | https://github.com/LuzMeynet/Invertiva |

## 🛠️ Tecnologías

- **Angular** con **TypeScript** (componentes standalone y signals)
- **Angular Router** con guard para las rutas privadas
- **Reactive Forms** para formularios y validaciones
- **HttpClient** con interceptor para enviar el token JWT
- **CSS con Flexbox**
- Deploy en **Vercel**

## ✨ Funcionalidades

| Ruta | Acceso | Descripción |
|---|---|---|
| `/` | Pública | Ranking de los activos más elegidos, con datos traídos desde el backend |
| `/login` | Pública | Inicio de sesión con validaciones (formato de email, campos obligatorios, credenciales incorrectas) |
| `/dashboard` | **Privada** | CRUD de portafolios y activos |

### Portafolios
- Crear, modificar y eliminar portafolios.
- La eliminación es **física** y pide confirmación mediante un modal. Los activos del portafolio eliminado pasan a "sin portafolio".

### Activos
- **Alta:** el ticker se elige de un **catálogo de activos permitidos**. El nombre y el tipo se completan automáticamente.
- **Edición:** solo se pueden modificar la **cantidad**, el **precio de compra** y el **precio actual**. El activo no se puede cambiar: si hubo un error, se vende, se elimina y se carga uno nuevo.
- **Validaciones:** cantidad y precios son obligatorios y deben ser **mayores a 0**.
- Dentro de cada portafolio se muestran el **resultado** en pesos, la **variación %** y los **días de tenencia**.
- **Mover** activos entre portafolios o dejarlos "sin portafolio".
- **Vender** (baja lógica, con modal de confirmación): el activo queda como VENDIDO.
- **Eliminar** (baja física, con modal de confirmación): solo para activos vendidos.

### Seguridad
- Si se intenta entrar a `/dashboard` sin sesión, redirige a `/login`.
- El token JWT se guarda en el navegador y se envía automáticamente en cada pedido.
- Si el token vence, se cierra la sesión.
- El logout redirige a la página pública.

Todos los cambios hechos en el dashboard se reflejan en el **ranking público**.

## 🔄 Flujo de datos

```
Navegador (Angular)  ──HTTP + JWT──►  API REST (Express / Node.js)  ──►  MongoDB Atlas
     Vercel                                  Vercel                         (nube)
```

1. El usuario inicia sesión y el backend devuelve un **token JWT**.
2. El frontend guarda el token y un **interceptor** lo agrega en cada pedido (`Authorization: Bearer <token>`).
3. Un **guard** impide entrar a `/dashboard` sin sesión.
4. El backend valida el token, aplica las validaciones (Joi) y las reglas de negocio, y consulta MongoDB.
5. Los cambios del dashboard modifican los datos con los que se calcula el **ranking público**.

## 📁 Estructura del proyecto

```
src/
├── environments/                 # URL de la API (local y producción)
└── app/
    ├── core/
    │   ├── models/               # Interfaces (Portafolio, Activo, Catálogo, Ranking)
    │   ├── services/             # Comunicación con la API (auth, portafolios, activos, ranking)
    │   ├── guards/               # Protección de rutas privadas
    │   └── interceptors/         # Agrega el token JWT a los pedidos
    ├── pages/
    │   ├── home/                 # Ranking público
    │   ├── login/                # Inicio de sesión
    │   └── dashboard/            # Zona privada
    │       ├── portafolios/      # CRUD de portafolios
    │       ├── activos/          # Alta y edición de activos + activos sin portafolio
    │       └── activos-tabla/    # Tabla reutilizable de activos (mover, vender, eliminar)
    └── shared/
        └── components/           # Navbar y modal de confirmación reutilizable
```

## 🚀 Cómo correrlo en local

**Requisitos:**
- Node.js (versión LTS) y Angular CLI.
- El [backend](https://github.com/LuzMeynet/Invertiva) corriendo en `http://localhost:3000`, con el usuario de prueba creado (`npm run seed`).

```bash
# 1. Clonar el repositorio
git clone https://github.com/[USUARIO]/invertiva-frontend.git
cd invertiva-frontend

# 2. Instalar dependencias
npm install

# 3. Levantar el servidor de desarrollo
ng serve
```

Abrir `http://localhost:4200` en el navegador e iniciar sesión con el usuario definido en `SEED_EMAIL` y `SEED_PASSWORD` del backend.

## ⚙️ Configuración

La URL de la API se define en:

| Archivo | Uso | Valor |
|---|---|---|
| `src/environments/environment.development.ts` | Desarrollo (`ng serve`) | `http://localhost:3000/api` |
| `src/environments/environment.ts` | Producción (`ng build`) | `https://invertiva-backend.vercel.app/api` |

El archivo `vercel.json` redirige todas las rutas a `index.html`, para que Angular las resuelva y no aparezca un error 404 al ingresar directamente por URL (por ejemplo, a `/dashboard`).

## 📦 Scripts

| Comando | Descripción |
|---|---|
| `ng serve` | Servidor de desarrollo |
| `ng build` | Compila para producción en `dist/` |

## 👥 Autores

- **Luz Meynet** – [@LuzMeynet](https://github.com/LuzMeynet)
- **Leandro Romero** – [@leandroromero1](https://github.com/leandroromero1)
