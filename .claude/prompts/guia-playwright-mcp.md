# Guía de Playwright MCP - Testing Visual Automatizado

## 🎯 ¿Qué es Playwright MCP?

**Playwright MCP** (Model Context Protocol) permite que Claude Code controle un navegador web de forma programática para:
- 🖼️ Capturar screenshots de tu aplicación
- 🖱️ Interactuar con elementos (click, type, scroll)
- ✅ Validar visualmente que la UI sea correcta
- 🔄 Ejecutar flujos completos de usuario
- 📸 Comparar estados antes/después de cambios

## 🚀 Configuración

### Prerequisitos
- Node.js instalado
- Proyecto Next.js corriendo (npm run dev)
- Claude Code abierto en el proyecto

### MCPs Configurados
El archivo `.mcp.json` ya tiene configurado:
- ✅ `playwright` - Control de navegador
- ✅ `chrome-devtools` - DevTools access
- ✅ `sequential-thinking` - Razonamiento mejorado

## 📖 Cómo Usar Playwright MCP con Claude Code

### Comandos Básicos

#### 1. **Navegar a una página**
```
Abre http://localhost:3000/login con Playwright y toma un screenshot
```

Claude Code ejecutará:
- Abrir navegador
- Navegar a la URL
- Capturar screenshot
- Mostrar la imagen

#### 2. **Interactuar con formularios**
```
Llena el formulario de login:
- Email: test@example.com
- Password: test123
- Click en "Iniciar Sesión"
- Toma screenshot del resultado
```

Claude Code ejecutará:
- Localizar campo email
- Escribir el email
- Localizar campo password
- Escribir password
- Click en botón
- Capturar resultado

#### 3. **Validar elementos visuales**
```
Verifica que la página /dashboard muestre:
- Navbar con botón "Cerrar Sesión"
- Mensaje de bienvenida
- Email del usuario
- Toma screenshot para confirmar
```

## 🔄 Bucle Agéntico Visual

### Metodología de 5 Pasos

```
1. IMPLEMENTAR
   └─> Escribir código del componente/feature

2. SCREENSHOT
   └─> Playwright captura estado actual

3. VALIDAR
   └─> Claude analiza si cumple requirements
   └─> Identifica problemas visuales

4. ITERAR
   └─> Si hay problemas: ajustar código
   └─> Si está correcto: marcar como completado

5. REPETIR
   └─> Hasta que la validación sea 100% exitosa
```

### Ejemplo Práctico: Validar LoginForm

**Prompt a Claude Code:**
```
Usa el bucle agéntico visual para validar LoginForm:

1. Navega a http://localhost:3000/login
2. Toma screenshot
3. Valida que tenga:
   - Título "Iniciar Sesión"
   - Campo Email
   - Campo Password
   - Botón "Iniciar Sesión"
   - Link "Regístrate"
4. Si falta algo, dime qué ajustar
5. Repite hasta que esté perfecto
```

**Claude Code ejecutará:**
- ✅ Screenshot de /login
- ✅ Análisis visual (¿están todos los elementos?)
- ✅ Feedback: "Falta el placeholder en email" (si aplica)
- ✅ Tú ajustas el código
- ✅ Nuevo screenshot
- ✅ Validación final: "✅ Todos los elementos presentes"

## 🎨 Casos de Uso

### 1. Validar Diseño Responsive

```
Toma screenshots de /dashboard en:
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

Valida que:
- Navbar se adapta correctamente
- Botones son accesibles
- Texto es legible
```

### 2. Validar Flujo Completo

```
Ejecuta el flujo de autenticación completo:

1. Ir a /register
2. Llenar formulario (email, password, confirm)
3. Submit
4. Validar redirección a /dashboard
5. Verificar datos del usuario mostrados
6. Click en "Cerrar Sesión"
7. Validar redirección a /login

Toma screenshots en cada paso y valida que todo funcione.
```

### 3. Validar Estados de Error

```
Prueba el manejo de errores en login:

1. Ir a /login
2. Intentar login con credenciales incorrectas
3. Screenshot del mensaje de error
4. Validar que:
   - Muestra mensaje claro
   - Campos no se limpian
   - Botón vuelve a estado normal
```

### 4. Comparar Antes/Después

```
Voy a cambiar el color del botón de login.

1. Toma screenshot ANTES del cambio
2. Espera a que haga el cambio
3. Toma screenshot DESPUÉS del cambio
4. Compara ambos y dime si el cambio se aplicó correctamente
```

## 🔧 Comandos Avanzados

### Scroll y Navegación
```
Scroll hasta el footer de la página y toma screenshot
```

### Esperar Elementos
```
Espera a que aparezca el mensaje de éxito y tómale screenshot
```

### Múltiples Páginas
```
Toma screenshots de todas las páginas públicas:
- /
- /login
- /register

Y compáralas con el diseño esperado
```

## ⚡ Best Practices

### ✅ DO:
- Usa Playwright para validación visual después de implementar
- Toma screenshots en múltiples viewports
- Valida estados: normal, hover, error, loading
- Ejecuta flujos completos end-to-end
- Compara antes/después en cambios de UI

### ❌ DON'T:
- No uses Playwright para debugging (usa DevTools)
- No ejecutes tests visuales sin tener el server corriendo
- No asumas que funcionará sin verificar screenshots
- No ignores problemas de responsive

## 🎯 Integración con Desarrollo

### Workflow Recomendado

```
1. Implementar feature/component
2. Iniciar servidor (npm run dev)
3. Pedir a Claude Code: "Valida [feature] con Playwright"
4. Revisar screenshots y feedback
5. Ajustar código según feedback
6. Repetir hasta validación exitosa
7. Commit del código validado
```

### Ejemplo de Prompt Completo

```
Quiero implementar una nueva feature: Password Reset.

Usa el bucle agéntico visual para:

1. Primero, toma screenshots del estado actual (/login)
2. Implementa:
   - Link "¿Olvidaste tu contraseña?" en /login
   - Página /reset-password con formulario
   - Envío de email de recuperación
3. Valida cada paso visualmente:
   - Link visible y clickeable
   - Formulario con campo email
   - Mensaje de confirmación al enviar
4. Prueba responsive en mobile/desktop
5. Ejecuta flujo completo y valida

Dame feedback en cada iteración y ajustamos juntos.
```

## 📊 Ejemplo de Validación Exitosa

**Input:**
```
Valida que /dashboard esté completo con Playwright
```

**Output de Claude Code:**
```
✅ Screenshot capturado de /dashboard

Validación visual:
✅ Navbar presente con "Dashboard" y "Cerrar Sesión"
✅ Mensaje "¡Bienvenido!" visible
✅ Email del usuario mostrado: ppsayula@gmail.com
✅ ID del usuario mostrado
✅ Fecha de registro mostrada
✅ Banner de confirmación del sistema
✅ Responsive: se ve bien en desktop
✅ Colores coherentes (azul/rojo/gris)
✅ Botón "Cerrar Sesión" bien posicionado

RESULTADO: Dashboard 100% completo y funcional ✅
```

## 🔗 Recursos Adicionales

- Documentación oficial Playwright: https://playwright.dev
- MCP Playwright: https://github.com/anthropics/anthropic-cookbook/
- Ejemplos en `.claude/PRPs/`: Ver patrones de testing

---

**Nota:** Esta guía es específica para el proyecto de autenticación con Next.js + Supabase. Adapta los ejemplos según tu caso de uso.
