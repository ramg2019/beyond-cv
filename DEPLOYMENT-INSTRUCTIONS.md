# 🚀 Beyond CV - Instrucciones de Deployment

## ⚠️ IMPORTANTE: Configuración Post-Deployment

Después del deployment en Netlify, debes configurar la API key de OpenAI para que funcione la integración de IA.

### 🔑 Configuración de API Key en Netlify

1. **Ve a tu dashboard de Netlify**
2. **Selecciona tu sitio Beyond CV**
3. **Ve a Site settings → Environment variables**
4. **Agrega la siguiente variable:**

```
OPENAI_API_KEY = your_openai_api_key_here
```

5. **Guarda los cambios**
6. **Triggera un nuevo deploy**

### 🔧 Archivos que Requieren la API Key

Los siguientes archivos contienen `REPLACE_WITH_ACTUAL_KEY_IN_PRODUCTION` que debe ser reemplazado:

- `create-cv.html` - Línea 2917
- `debug-edit-cv-flow.html`
- `test-english-translation.html`
- `test-openai-gpt4o-mini.html`

### 🔄 Alternativa: Reemplazar Directamente en el Código

Si prefieres hardcodear la key después del deployment, puedes hacer un find/replace de:

```
REPLACE_WITH_ACTUAL_KEY_IN_PRODUCTION
```

Por:

```
your_actual_openai_api_key_here
```

**⚠️ Nota de Seguridad:** La API key está expuesta en el código del cliente, lo cual es normal para aplicaciones frontend que usan APIs directamente desde el navegador. Para mayor seguridad en producción, considera implementar un backend proxy.

### ✅ Verificar Funcionamiento

Después de configurar la API key:

1. Ve a tu sitio desplegado
2. Accede al creador de CV
3. Prueba la función "Mejorar con IA" en cualquier campo
4. Verifica que la IA responda correctamente

### 🛠️ Variables de Entorno Completas para Netlify

```
VITE_SUPABASE_URL = https://ihqyjjbuqxrfjqneobfl.supabase.co
VITE_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlocXlqamJ1cXhyZmpxbmVvYmZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ3NzQ2MDMsImV4cCI6MjA3MDM1MDYwM30.zIio9UQ-gZQp1zHZBfBPxo1LWESOEcsGA0D9s6PJH3k
OPENAI_API_KEY = your_openai_api_key_here
```