# CLAUDE.md - Memoria de Claude Code

## 🤖 ¿Qué es CLAUDE.md?

Este archivo sirve como la **memoria persistente** de Claude Code para el proyecto **Beyond CV**. Permite a Claude recordar información importante sobre el proyecto entre sesiones y mantener continuidad en el desarrollo.

## 📋 Información del Proyecto

### **Nombre del Proyecto:** Beyond CV
### **Ubicación:** `C:\Users\ramg2\Documents\Pro_CC\CurriculumNew`
### **Estado:** Funcional con correcciones aplicadas

### **Tipo de Aplicación:**
- **Frontend:** HTML, CSS, JavaScript puro
- **Backend:** Supabase (BaaS)
- **Propósito:** Aplicación web para crear CVs con autenticación completa

## 🛠️ Stack Tecnológico

### **Frontend:**
- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos y responsive
- **JavaScript ES6+** - Lógica de aplicación
- **Font Awesome** - Iconografía
- **Google Fonts** - Tipografías (Inter)

### **Backend:**
- **Supabase** - Backend-as-a-Service
- **PostgreSQL** - Base de datos (via Supabase)
- **Row Level Security (RLS)** - Seguridad de datos
- **Supabase Auth** - Sistema de autenticación

### **Herramientas:**
- **Supabase JavaScript Client** - API integration
- **MediaQuery** - Responsive design
- **LocalStorage** - Persistencia local

## 🗂️ Estructura del Proyecto

```
CurriculumNew/
├── CLAUDE.md                 # Este archivo (memoria de Claude)
├── index.html                # Landing page principal
├── auth.html                 # Página de autenticación
├── create-cv.html            # Creador de CV (protegido) con IA
├── dashboard.html            # Dashboard de usuario
├── styles.css                # Estilos principales
├── auth.css                  # Estilos de autenticación
├── cv-creator.css            # Estilos del creador
├── script.js                 # Scripts de landing page
├── auth.js                   # Lógica de autenticación
├── auth-guard.js             # Protección de rutas
├── cv-creator.js             # Lógica del creador de CV
├── database-setup.sql        # Script de base de datos original
├── database-setup-fixed.sql # Script corregido (sin JWT secret)
├── SETUP-README.md          # Documentación de configuración
├── test-supabase.html       # Herramienta de diagnóstico
├── check-supabase-keys.html # Verificador de API keys
├── clear-session.html       # Limpiador de sesiones
├── debug-auth.html          # Panel de debugging
├── test-auth-flow.html      # Tester del flujo completo
├── fix-database-schema.html # Corrector de esquema de BD
├── test-ai-integration.html # Tester de integración de IA (Gemini - deprecated)
├── verify-gemini-api.html   # Verificador de API Gemini (deprecated)
├── test-deepseek-api.html   # Verificador de DeepSeek API (original)
├── test-deepseek-updated.html # Verificador con nuevo prompt de empleabilidad (deprecated)
├── test-openai-gpt4o-mini.html # Tester OpenAI GPT-4o Mini (ACTUAL)
├── test-local-ai.html       # Tester de IA local básica
├── test-advanced-local-ai.html # Tester de IA local avanzada (profesionales)
└── test-profession-detection.html # Tester corrección bug detección profesión
```

## 📝 Configuración de Supabase

### **Credenciales del Proyecto:**
```javascript
const SUPABASE_URL = 'https://ihqyjjbuqxrfjqneobfl.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlocXlqamJ1cXhyZmpxbmVvYmZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ3NzQ2MDMsImV4cCI6MjA3MDM1MDYwM30.zIio9UQ-gZQp1zHZBfBPxo1LWESOEcsGA0D9s6PJH3k';
```

### **Configuración del Cliente:**
```javascript
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
```

### **Configuración de IA Híbrida:**
```javascript
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || 'your_openai_api_key_here';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
```

### **Funciones de IA Implementadas:**
- `improveWithAI(fieldId)` - Mejora contenido con IA híbrida
- `callOpenAI(text, fieldType, context)` - Sistema híbrido con fallback a OpenAI GPT-4o Mini
- `tryOpenAI()` - Intenta usar OpenAI GPT-4o Mini API
- `processWithLocalAI()` - IA local como respaldo
- `improveProfessionalSummary()` - Generador de perfiles profesionales
- `extractProfessionData()` - Extrae datos de profesión, experiencia y tecnologías
- `detectDetailedProfession()` - Detecta profesión específica (13 tipos)
- `extractTechnologies()` - Identifica herramientas y tecnologías
- `extractIndustryContext()` - Analiza contexto industrial
- `generateProfessionalProfile()` - Genera perfil completo de empleabilidad
- `buildOpeningStatement()` - Declaración de apertura profesional
- `buildExperienceDescription()` - Descripción de experiencia contextual
- `buildValueProposition()` - Propuesta de valor por profesión
- `buildMarketProjection()` - Proyección profesional en el mercado
- `ensureMinimumLength()` - Garantiza mínimo 80 palabras
- `generateSkillDescriptions()` - Genera descripciones de habilidades blandas
- `generateSkillDescription()` - Crea descripción específica por profesión
- `displaySkillDescriptions()` - Muestra descripciones en interfaz visual

## 🗄️ Esquema de Base de Datos

### **Tablas Principales:**
1. **profiles** - Perfiles de usuario (extiende auth.users)
2. **cv_templates** - Plantillas de CV disponibles
3. **user_cvs** - CVs creados por usuarios
4. **cv_sections** - Secciones de CV (experiencia, educación)
5. **cv_analytics** - Métricas y analytics
6. **user_preferences** - Preferencias de usuario
7. **cv_versions** - Control de versiones de CVs

### **RLS (Row Level Security):**
- ✅ Habilitado en todas las tablas
- ✅ Políticas configuradas para acceso por usuario
- ✅ Seguridad a nivel de fila implementada

## 🔧 Comandos Útiles

### **Navegación:**
```bash
cd "C:\Users\ramg2\Documents\Pro_CC\CurriculumNew"
```

### **Desarrollo Local:**
```bash
# Servir archivos (usando Python)
python -m http.server 8000

# O usar Live Server en VS Code
# Abrir con Live Server extension
```

### **Diagnóstico:**
```bash
# Abrir herramientas de diagnóstico
start test-supabase.html      # Diagnóstico completo
start check-supabase-keys.html # Verificar API keys
start debug-auth.html         # Panel de debugging
start clear-session.html      # Limpiar sesiones
```

## 🚀 Funcionalidades Implementadas

### **✅ Sistema de Autenticación:**
- **Registro de usuarios** con validación
- **Inicio de sesión** con email/password
- **Recuperación de contraseña**
- **Login social** (Google, GitHub)
- **Validación de contraseña** con medidor de fortaleza
- **Manejo de sesiones** persistentes

### **✅ Protección de Rutas:**
- **auth-guard.js** controla acceso a páginas protegidas
- **Redirección automática** después del login
- **Manejo de URLs de retorno**
- **Limpieza de sesiones** al logout

### **✅ Landing Page:**
- **Diseño moderno** y responsive
- **Secciones optimizadas** (hero, features, templates, testimonials)
- **Animaciones suaves** y interactivas
- **CTAs estratégicos** enlazados al sistema de auth

### **✅ Creador de CV:**
- **Wizard de 6 pasos** para creación de CV
- **Formularios dinámicos** con validación
- **Vista previa en tiempo real**
- **Guardado automático** en base de datos
- **Sistema de habilidades blandas** con 20 opciones predefinidas
- **Edición de CVs existentes** con carga de datos

### **✅ Integración de Inteligencia Artificial:**
- **Sistema Híbrido IA**: OpenAI GPT-4o Mini + IA Local Avanzada como respaldo
- **IA Local Avanzada** especializada en perfiles profesionales de empleabilidad
- **Detección de profesión corregida** - Soporta 16+ tipos de profesiones específicas
- **Generación automática** de perfiles de mínimo 80 palabras
- **Extracción inteligente** de profesión, experiencia y tecnologías
- **Análisis contextual** de industria y proyección profesional
- **Generador de descripciones** para habilidades blandas personalizadas
- **Conectores mejorados** usando punto y coma (evita "Además")
- **Modal de comparación** antes/después con estadísticas
- **Fallback automático** cuando las APIs externas fallan
- **Enfoque en empleabilidad** siguiendo estándares de LinkedIn

## 🔍 Problemas Resueltos

### **1. Redirección Infinita (2025-01-10):**
- **Problema:** Loop infinito con mensaje "Redirigiendo"
- **Causa:** Doble redirección entre auth.js y auth-guard.js
- **Solución:** Centralizé redirecciones solo en auth-guard.js
- **Archivos modificados:** auth.js (líneas 304-305, 370-371)

### **2. Error de JWT Secret (2025-01-10):**
- **Problema:** `ERROR: 42501: permission denied to set parameter 'app.jwt_secret'`
- **Causa:** Supabase maneja JWT automáticamente
- **Solución:** Creé database-setup-fixed.sql sin configuración JWT
- **Archivo:** database-setup-fixed.sql

### **3. Inconsistencia de Branding (2025-01-10):**
- **Problema:** Mezcla de "Beyound CV" y "Beyond CV"
- **Solución:** Estandaricé todo a "Beyond CV"
- **Archivos:** Múltiples archivos HTML, CSS, SQL

### **4. Falta de auth-guard en auth.html (2025-01-10):**
- **Problema:** auth.html no incluía auth-guard.js
- **Solución:** Agregué `<script src="auth-guard.js"></script>`
- **Resultado:** Redirección automática post-login funcional

## 📊 Herramientas de Diagnóstico

### **test-supabase.html:**
- **Propósito:** Diagnóstico completo de Supabase
- **Tests:** Conexión, registro, login, base de datos
- **Logs:** Detallados para debugging
- **Estado:** Totalmente funcional

### **debug-auth.html:**
- **Propósito:** Panel de debugging en tiempo real
- **Funciones:** Test de registro/login, monitor de eventos
- **Logs:** En tiempo real con colores
- **Estado:** Completamente implementado

### **clear-session.html:**
- **Propósito:** Limpiar sesiones problemáticas
- **Funciones:** Logout completo, limpieza de localStorage
- **Uso:** Para resolver problemas de sesión
- **Estado:** Funcional

## 🎯 Próximos Pasos Sugeridos

### **Funcionalidades Pendientes:**
1. **Guardado automático** en el creador de CV
2. **Plantillas adicionales** de CV
3. **Exportación a PDF** mejorada
4. **Dashboard de usuario** con CVs guardados
5. **Compartir CV** con enlaces públicos
6. **Analytics básicos** de visualizaciones

### **Mejoras Técnicas:**
1. **Validación del lado servidor** adicional
2. **Optimización de imágenes** y assets
3. **PWA capabilities** (Service Worker)
4. **Tests automatizados** (Jest/Cypress)
5. **CI/CD pipeline** para deployment

## 🔗 Referencias Útiles

### **Documentación:**
- [Supabase Docs](https://supabase.com/docs)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [RLS Guide](https://supabase.com/docs/guides/auth/row-level-security)

### **APIs Utilizadas:**
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript)
- [Font Awesome Icons](https://fontawesome.com/icons)
- [Google Fonts](https://fonts.google.com/)

## 📅 Historial de Desarrollo

### **2025-01-10 - Sesión Principal:**
- ✅ **Análisis completo** del proyecto existente
- ✅ **Identificación de problemas** de redirección
- ✅ **Corrección de loops infinitos** en auth flow
- ✅ **Estandarización de branding** a "Beyond CV"
- ✅ **Implementación de auth-guard** completo
- ✅ **Creación de herramientas** de diagnóstico
- ✅ **Documentación completa** en CLAUDE.md

### **2025-01-18 - Sesión de IA:**
- ✅ **Sistema Híbrido de IA** (DeepSeek + IA Local)
- ✅ **IA Local inteligente** como respaldo sin dependencias
- ✅ **Sistema de habilidades blandas** con 20 opciones fijas
- ✅ **Corrección de guardado** de habilidades en base de datos
- ✅ **Modal de comparación** antes/después para mejoras de IA
- ✅ **Contexto inteligente** basado en experiencia del usuario
- ✅ **Algoritmos de mejora** por industria específica
- ✅ **Fallback automático** cuando APIs externas fallan

### **2025-01-20 - Migración a OpenAI:**
- ✅ **Migración completa a OpenAI GPT-4o Mini** reemplazando DeepSeek
- ✅ **Corrección bug detección de profesión** - "Ingeniero Ambiental" ahora detecta correctamente
- ✅ **16+ profesiones específicas** - ingeniero, contador, consultor, educador, médico, etc.
- ✅ **Mapeos completos actualizados** - experiencia, propuesta valor, proyección mercado
- ✅ **Test específico creado** para verificar corrección del bug reportado
- ✅ **Documentación actualizada** reflejando cambios a OpenAI API

### **2025-01-24 - Sistema de Logros:**
- ✅ **Sistema completo de logros** para experiencias laborales implementado
- ✅ **Ejemplos profesionales** con factores cualitativos y cuantitativos en pasado
- ✅ **IA para generar logros** integrada con OpenAI GPT-4o Mini
- ✅ **Fallback local** cuando API no está disponible
- ✅ **Visualización completa** con iconos de trofeo en CV
- ✅ **Corrección verbos en infinitivo** para funciones laborales (AR, ER, IR)
- ✅ **Separación clara** - funciones en infinitivo, logros en pasado
- ✅ **Placeholders actualizados** para reflejar formato correcto

### **Estado Final:**
- 🟢 **Autenticación:** Funcional sin loops
- 🟢 **Base de datos:** Configurada con RLS y guardado completo
- 🟢 **Landing page:** Completa y atractiva
- 🟢 **Creador de CV:** Interfaz implementada con IA
- 🟢 **Habilidades blandas:** Sistema completo funcionando
- 🟢 **Inteligencia Artificial:** Sistema híbrido (API + Local) siempre funcional
- 🟢 **Herramientas:** Diagnóstico, debugging y verificación listas

## 💡 Notas Importantes

### **Para Desarrollo Futuro:**
1. **Siempre usar database-setup-fixed.sql** (no el original)
2. **auth-guard.js maneja toda la redirección** (no modificar auth.js)
3. **localStorage key:** `beyondcv_user` (no `beyoundcv_user`)
4. **Supabase RLS** está habilitado - respetar políticas de seguridad

### **Para Debugging:**
1. **Usar herramientas de diagnóstico** antes de modificar código
2. **Revisar console logs** para entender el flujo
3. **clear-session.html** resuelve la mayoría de problemas de sesión
4. **F12 → Console** siempre muestra logs detallados

---

**Nota:** Este archivo debe actualizarse con cada modificación importante al proyecto. Mantener la documentación actualizada es clave para la continuidad del desarrollo.