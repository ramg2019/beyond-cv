# Beyond CV

## 🚀 Una Aplicación Web Moderna para Crear CVs Profesionales

Beyond CV es una aplicación web completa que permite a los usuarios crear currículums profesionales con inteligencia artificial integrada, autenticación segura y una experiencia de usuario moderna.

![Beyond CV](https://img.shields.io/badge/Status-Live-brightgreen)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat&logo=supabase&logoColor=white)

## ✨ Características Principales

### 🔐 **Sistema de Autenticación Completo**
- Registro de usuarios con validación
- Inicio de sesión seguro
- Recuperación de contraseña
- Login social (Google, GitHub)
- Manejo de sesiones persistentes

### 📝 **Creador de CV Inteligente**
- Wizard de 6 pasos intuitivo
- Formularios dinámicos con validación
- Vista previa en tiempo real
- Sistema de habilidades blandas (20 opciones)
- Guardado automático en base de datos

### 🤖 **Inteligencia Artificial Integrada**
- **Sistema Híbrido**: OpenAI GPT-4o Mini + IA Local
- Generación automática de perfiles profesionales
- Mejora de contenido con contexto inteligente
- Detección de profesión (16+ tipos específicos)
- Sistema de logros laborales automatizado
- Fallback automático cuando APIs externas fallan

### 🎨 **Diseño Moderno y Responsive**
- Interfaz moderna con gradientes y animaciones
- Diseño completamente responsive
- Experiencia de usuario optimizada
- Iconografía profesional (Font Awesome)

### 🗄️ **Base de Datos Robusta**
- Supabase como Backend-as-a-Service
- PostgreSQL con Row Level Security (RLS)
- Esquema optimizado para CVs
- Políticas de seguridad implementadas

## 🛠️ Stack Tecnológico

**Frontend:**
- HTML5 semántico
- CSS3 con diseño responsive
- JavaScript ES6+ puro
- Font Awesome para iconos
- Google Fonts (Inter)

**Backend:**
- Supabase (BaaS)
- PostgreSQL
- Row Level Security (RLS)
- Supabase Auth

**APIs de IA:**
- OpenAI GPT-4o Mini
- Sistema de IA local como respaldo

## 🚀 Demo en Vivo

🔗 **[Ver Demo](https://your-app.netlify.app)**

## 📱 Capturas de Pantalla

### Landing Page
![Landing Page](./screenshots/landing.png)

### Creador de CV
![CV Creator](./screenshots/cv-creator.png)

### Dashboard
![Dashboard](./screenshots/dashboard.png)

## 🏃‍♂️ Inicio Rápido

### Prerrequisitos
- Navegador web moderno
- Conexión a internet

### Configuración Local

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/beyond-cv.git
   cd beyond-cv
   ```

2. **Configura las variables de entorno**
   ```bash
   # Crea un archivo .env con tus credenciales de Supabase
   VITE_SUPABASE_URL=tu_supabase_url
   VITE_SUPABASE_ANON_KEY=tu_supabase_anon_key
   ```

3. **Ejecuta la aplicación**
   ```bash
   # Usando Python
   python -m http.server 8000
   
   # O usando cualquier servidor HTTP estático
   # Luego visita http://localhost:8000
   ```

### Configuración de Supabase

1. **Crea un proyecto en [Supabase](https://supabase.com)**
2. **Ejecuta el script de base de datos**
   ```sql
   -- Ejecuta el contenido de database-setup-fixed.sql
   -- en el editor SQL de Supabase
   ```
3. **Configura las políticas RLS**
4. **Obtén tus API keys** del dashboard de Supabase

## 📂 Estructura del Proyecto

```
beyond-cv/
├── index.html              # Landing page principal
├── auth.html               # Página de autenticación
├── create-cv.html          # Creador de CV (protegido)
├── dashboard.html          # Dashboard de usuario
├── styles.css              # Estilos principales
├── auth.css               # Estilos de autenticación
├── cv-creator.css         # Estilos del creador
├── script.js              # Scripts de landing page
├── auth.js                # Lógica de autenticación
├── auth-guard.js          # Protección de rutas
├── cv-creator.js          # Lógica del creador de CV
├── achievements-functions.js # Sistema de logros
├── database-setup-fixed.sql # Script de BD
├── netlify.toml           # Configuración de Netlify
└── README.md              # Este archivo
```

## 🔧 Funcionalidades

### ✅ Implementadas
- [x] Sistema de autenticación completo
- [x] Creador de CV con wizard de 6 pasos
- [x] Integración de IA (OpenAI + local)
- [x] Sistema de habilidades blandas
- [x] Sistema de logros laborales
- [x] Base de datos con RLS
- [x] Diseño responsive
- [x] Protección de rutas
- [x] Landing page moderna

### 🚧 En Desarrollo
- [ ] Múltiples plantillas de CV
- [ ] Exportación a PDF mejorada
- [ ] Dashboard avanzado
- [ ] Sistema de comentarios
- [ ] Analytics de visualización

### 💡 Roadmap Futuro
- [ ] Modo colaborativo
- [ ] Plantillas premium
- [ ] Integración con LinkedIn
- [ ] App móvil
- [ ] Sistema de pagos

## 🛡️ Seguridad

- ✅ **HTTPS** forzado en producción
- ✅ **Row Level Security** en base de datos
- ✅ **Validación** del lado cliente y servidor
- ✅ **Sanitización** de datos de entrada
- ✅ **Headers de seguridad** configurados
- ✅ **Variables de entorno** para API keys

## 🚀 Deployment

### Netlify (Recomendado)

1. **Fork este repositorio**
2. **Conecta con Netlify**
3. **Configura las variables de entorno:**
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. **Deploy automático** ✨

### Otras Plataformas
- Vercel
- GitHub Pages (sin variables de entorno)
- Firebase Hosting
- Surge.sh

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👨‍💻 Autor

**Tu Nombre**
- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- LinkedIn: [Tu Perfil](https://linkedin.com/in/tu-perfil)
- Email: tu.email@example.com

## 🙏 Reconocimientos

- [Supabase](https://supabase.com) - Backend-as-a-Service increíble
- [OpenAI](https://openai.com) - API de IA para mejoras de contenido
- [Font Awesome](https://fontawesome.com) - Iconografía profesional
- [Google Fonts](https://fonts.google.com) - Tipografías hermosas

---

⭐ ¡Si te gusta este proyecto, no olvides darle una estrella!

🚀 **[Ver Demo Live](https://your-app.netlify.app)** | 📚 **[Documentación](./docs)** | 🐛 **[Reportar Bug](./issues)**