# Beyond CV - Sistema de Autenticación con Supabase

## 🚀 Configuración Inicial

### 1. Crear Proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) y crea una cuenta
2. Crea un nuevo proyecto
3. Anota tu **Project URL** y **Anon Key**

### 2. Configurar Base de Datos

1. Ve a **SQL Editor** en tu dashboard de Supabase
2. Copia y pega el contenido de `database-setup.sql`
3. Ejecuta el script completo
4. Verifica que las tablas se crearon correctamente en **Table Editor**

### 3. Configurar Autenticación

1. Ve a **Authentication > Settings**
2. Habilita los proveedores que desees:
   - **Email**: Ya habilitado por defecto
   - **Google**: Configura OAuth credentials
   - **GitHub**: Configura OAuth credentials

#### Para Google OAuth:
```
Authorized JavaScript origins:
http://localhost:3000
https://tu-dominio.com

Authorized redirect URIs:
https://your-project-id.supabase.co/auth/v1/callback
```

#### Para GitHub OAuth:
```
Authorization callback URL:
https://your-project-id.supabase.co/auth/v1/callback
```

### 4. Actualizar Configuración

Edita los siguientes archivos con tus credenciales:

**`auth.js`** líneas 4-5:
```javascript
const SUPABASE_URL = 'https://your-project-id.supabase.co'; 
const SUPABASE_ANON_KEY = 'your-anon-key';
```

**`auth-guard.js`** líneas 4-5:
```javascript
const SUPABASE_URL = 'https://your-project-id.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key';
```

### 5. Configurar Políticas de Seguridad (Opcional)

Para producción, ajusta las políticas de RLS en:
- **Authentication > RLS Policies**
- **Database > Tables > [tabla] > RLS**

## 📁 Estructura de Archivos

```
CurriculumNew/
├── index.html              # Landing page (redirige a auth)
├── auth.html                # Página de autenticación
├── create-cv.html           # CV Creator (protegido)
├── auth.css                 # Estilos de autenticación
├── auth.js                  # Lógica de autenticación
├── auth-guard.js            # Protección de rutas
├── cv-creator.css          # Estilos del CV creator
├── cv-creator.js           # Lógica del CV creator
├── database-setup.sql      # Script de base de datos
└── SETUP-README.md         # Este archivo
```

## 🔐 Funcionalidades Implementadas

### Autenticación
- ✅ Registro de usuarios
- ✅ Inicio de sesión
- ✅ Recuperación de contraseña
- ✅ OAuth (Google, GitHub)
- ✅ Validación de formularios
- ✅ Indicador de seguridad de contraseña

### Protección de Rutas
- ✅ Redireccionamiento automático
- ✅ Detección de estado de autenticación
- ✅ Protección de páginas sensibles
- ✅ Menú de usuario dinámico

### Base de Datos
- ✅ Perfiles de usuario
- ✅ Almacenamiento de CVs
- ✅ Plantillas de CV
- ✅ Analytics y seguimiento
- ✅ Políticas de seguridad RLS

## 🎨 Flujo de Usuario

1. **Landing Page** (`index.html`)
   - Usuario hace clic en "Comenzar Gratis"
   - Redirige a `auth.html`

2. **Autenticación** (`auth.html`)
   - Formularios de login/registro
   - Validación en tiempo real
   - OAuth social login
   - Redirige a `create-cv.html` tras éxito

3. **CV Creator** (`create-cv.html`)
   - **Protegido**: Requiere autenticación
   - Wizard de 6 pasos
   - Autoguardado en base de datos
   - Preview y descarga

## 🛠️ Personalización

### Cambiar Colores
Edita las variables CSS en `auth.css`:
```css
:root {
    --primary-blue: #4d70eb;
    --secondary-purple: #764ba2;
    --accent-green: #10b981;
    --accent-orange: #f59e0b;
}
```

### Agregar Nuevos Proveedores OAuth
1. Configura el proveedor en Supabase
2. Agrega botón en `auth.html`
3. Agrega función en `auth.js`:
```javascript
async function loginWithProvider() {
    const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'provider-name'
    });
}
```

### Personalizar Emails
Ve a **Authentication > Email Templates** en Supabase para personalizar:
- Confirmación de email
- Recuperación de contraseña
- Cambio de email

## 🚀 Despliegue

### Desarrollo Local
1. Sirve los archivos con un servidor HTTP:
```bash
# Con Python
python -m http.server 8000

# Con Node.js
npx serve .

# Con Live Server (VS Code)
```

### Producción
1. Sube archivos a tu hosting (Netlify, Vercel, etc.)
2. Actualiza las URLs en configuración de OAuth
3. Configura dominio personalizado en Supabase

## 🔧 Troubleshooting

### Error: "Invalid JWT"
- Verifica que las URLs y keys sean correctas
- Limpia localStorage y cookies
- Revisa la configuración de Supabase

### OAuth no funciona
- Verifica las URLs de callback
- Revisa la configuración del proveedor
- Asegúrate de usar HTTPS en producción

### RLS Policy Error
- Verifica que las políticas estén habilitadas
- Revisa los permisos de usuario en Supabase
- Consulta los logs en **Logs & Insights**

## 📊 Esquema de Base de Datos

### Tablas Principales
- **`profiles`**: Información extendida de usuario
- **`user_cvs`**: CVs creados por usuarios
- **`cv_templates`**: Plantillas disponibles
- **`cv_analytics`**: Tracking de uso

### Vistas
- **`user_dashboard_summary`**: Resumen para dashboard
- **`popular_templates`**: Plantillas más usadas

## 🔒 Seguridad

### Configurado
- ✅ Row Level Security (RLS)
- ✅ Políticas de acceso por usuario
- ✅ Tokens JWT seguros
- ✅ Validación de entrada
- ✅ Rate limiting (Supabase)

### Recomendaciones
- Usar HTTPS en producción
- Implementar CSP headers
- Monitorear logs de seguridad
- Actualizar dependencias regularmente

## 📈 Próximos Pasos

1. **Dashboard de Usuario**
   - Lista de CVs guardados
   - Estadísticas de descarga
   - Gestión de cuenta

2. **Características Premium**
   - Plantillas avanzadas
   - Exportación en más formatos
   - Analytics detallados

3. **Integración IA**
   - Sugerencias de contenido
   - Optimización automática
   - Análisis de palabras clave

¡El sistema de autenticación está completamente funcional! 🎉