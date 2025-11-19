# Ejemplos Prácticos - Bucle Agéntico Visual

## 🎯 Ejemplos Listos para Copiar y Pegar

Estos son prompts que puedes usar directamente con Claude Code para aplicar el bucle agéntico visual.

---

## 📋 EJEMPLO 1: Validar Página de Login

### **Prompt:**
```
Usa el bucle agéntico visual para validar la página /login:

1. Navega a http://localhost:3000/login
2. Toma screenshot
3. Valida que tenga:
   - Título "Iniciar Sesión"
   - Campo Email con placeholder
   - Campo Password con placeholder
   - Botón "Iniciar Sesión" destacado
   - Link "Regístrate"
   - Diseño centrado y limpio
4. Verifica responsive en mobile (375x667)
5. Dame feedback detallado
```

### **Resultado Esperado:**
```
📸 Screenshot capturado

✅ Desktop (1920x1080):
   ✅ Todos los elementos presentes
   ✅ Diseño centrado
   ✅ Colores correctos

📱 Mobile (375x667):
   ✅ Layout adaptado
   ✅ Botones accesibles
   ✅ Texto legible

VALIDACIÓN: 100% exitosa ✅
```

---

## 📋 EJEMPLO 2: Probar Flujo Completo de Registro

### **Prompt:**
```
Ejecuta el bucle agéntico visual para probar el flujo de registro:

1. Screenshot inicial de /register
2. Llena el formulario:
   - Email: test-visual@example.com
   - Password: Test123456
   - Confirm Password: Test123456
3. Click en "Crear Cuenta"
4. Espera redirección a /dashboard
5. Verifica que muestre el email correcto
6. Screenshot final del dashboard

Toma screenshots en cada paso y valida que todo funcione correctamente.
```

### **Resultado Esperado:**
```
📸 Paso 1: /register cargado
📸 Paso 2: Formulario llenado
📸 Paso 3: Redirect a /dashboard
📸 Paso 4: Usuario logueado

✅ FLUJO COMPLETO EXITOSO
✅ Email mostrado: test-visual@example.com
✅ Todos los pasos funcionaron
```

---

## 📋 EJEMPLO 3: Validar Estados de Error

### **Prompt:**
```
Usa Playwright para validar el manejo de errores en login:

1. Ir a /login
2. Intentar login con email incorrecto
3. Screenshot del mensaje de error
4. Validar que:
   - Mensaje de error visible y claro
   - Campos NO se limpian
   - Botón vuelve a estado normal (no loading)
   - Color de error (rojo) aplicado

5. Limpiar error y probar con password incorrecta
6. Mismo proceso de validación
```

### **Resultado Esperado:**
```
📸 Error: Email incorrecto
✅ Mensaje: "Invalid login credentials"
✅ Campos mantienen valores
✅ Botón normal

📸 Error: Password incorrecta
✅ Mensaje: "Invalid login credentials"
✅ UI consistente

VALIDACIÓN: Manejo de errores correcto ✅
```

---

## 📋 EJEMPLO 4: Comparar Antes/Después de Cambio

### **Prompt:**
```
Voy a cambiar el color del botón "Iniciar Sesión" de azul a verde.

Proceso:
1. Toma screenshot ANTES (botón azul actual)
2. Espera a que yo confirme que hice el cambio
3. Toma screenshot DESPUÉS (botón verde nuevo)
4. Compara ambos visualmente
5. Confirma que el cambio se aplicó correctamente
6. Valida que no haya efectos secundarios en otros elementos
```

### **Resultado Esperado:**
```
📸 ANTES: Botón azul (#2563EB)
[Esperando cambio...]
📸 DESPUÉS: Botón verde (#10B981)

✅ Cambio aplicado correctamente
✅ Color actualizado en todos los estados (normal, hover)
✅ No hay regresiones en otros elementos

VALIDACIÓN: Cambio exitoso ✅
```

---

## 📋 EJEMPLO 5: Validar Nueva Feature - Password Reset

### **Prompt:**
```
Implementa y valida con bucle agéntico visual la feature "Password Reset":

REQUISITOS:
- Link "¿Olvidaste tu contraseña?" en /login
- Nueva página /reset-password
- Formulario con campo email
- Botón "Enviar email de recuperación"
- Mensaje de confirmación al enviar

PROCESO:
1. Implementa la feature completa
2. Toma screenshot de /login (debe mostrar el link)
3. Toma screenshot de /reset-password
4. Simula envío de formulario
5. Valida mensaje de confirmación
6. Verifica responsive en mobile

Dame feedback visual en cada paso.
```

### **Resultado Esperado:**
```
[IMPLEMENTACIÓN COMPLETA]

📸 Iteración 1: /login
✅ Link "¿Olvidaste tu contraseña?" agregado

📸 Iteración 2: /reset-password
✅ Formulario presente
⚠️  Falta icono en botón
[Ajuste realizado]

📸 Iteración 3: /reset-password (ajustado)
✅ Icono agregado
✅ Mensaje de confirmación funciona

📱 Mobile:
✅ Todo se ve correctamente

FEATURE COMPLETA Y VALIDADA ✅
```

---

## 📋 EJEMPLO 6: Auditoría Visual Completa

### **Prompt:**
```
Realiza una auditoría visual completa del sistema de autenticación:

PÁGINAS A VALIDAR:
1. / (home)
2. /login
3. /register
4. /dashboard

PARA CADA PÁGINA:
- Screenshot desktop (1920x1080)
- Screenshot mobile (375x667)
- Validar:
  * Elementos presentes
  * Diseño consistente
  * Colores del brand
  * Tipografía correcta
  * Espaciados uniformes
  * Accesibilidad (contraste)

FLUJOS A PROBAR:
- Navegación entre páginas
- Registro → Login → Dashboard
- Logout → Login nuevamente

REPORTE:
Dame un reporte detallado con:
- Screenshots de todas las páginas
- Checklist de validación
- Problemas encontrados (si los hay)
- Sugerencias de mejora
```

### **Resultado Esperado:**
```
🔍 AUDITORÍA VISUAL COMPLETA

📸 HOME (/)
Desktop: ✅ Perfecto
Mobile:  ✅ Perfecto

📸 LOGIN (/login)
Desktop: ✅ Perfecto
Mobile:  ✅ Perfecto

📸 REGISTER (/register)
Desktop: ✅ Perfecto
Mobile:  ⚠️  Botón muy cerca del borde
[Ajuste sugerido: mb-6 → mb-8]

📸 DASHBOARD (/dashboard)
Desktop: ✅ Perfecto
Mobile:  ✅ Perfecto

🎯 FLUJOS:
✅ Registro → Dashboard OK
✅ Login → Dashboard OK
✅ Logout → Login OK

📊 RESUMEN:
Total páginas: 4
Problemas críticos: 0
Problemas menores: 1
Sugerencias: 1

ESTADO: PRODUCTION-READY (con ajuste menor) ✅
```

---

## 📋 EJEMPLO 7: Validar Componente Específico

### **Prompt:**
```
Valida visualmente el componente RegisterForm:

1. Navega a /register
2. Analiza el componente RegisterForm
3. Valida:
   - 3 campos presentes (email, password, confirm)
   - Labels visibles en cada campo
   - Placeholders útiles
   - Validación de "contraseñas no coinciden"
   - Hint de "Mínimo 6 caracteres"
   - Botón deshabilitado mientras carga
   - Link a /login presente

4. Prueba interacción:
   - Llenar email
   - Password diferente en confirm
   - Debe mostrar error

5. Screenshot de cada estado
```

### **Resultado Esperado:**
```
📸 Estado inicial
✅ 3 campos presentes
✅ Labels y placeholders correctos
✅ Hint de contraseña visible

📸 Estado: passwords no coinciden
✅ Mensaje de error mostrado
✅ Botón deshabilitado
✅ UI clara del problema

✅ COMPONENTE VALIDADO
```

---

## 📋 EJEMPLO 8: Test de Accesibilidad Visual

### **Prompt:**
```
Valida accesibilidad visual de /login usando Playwright:

1. Toma screenshot normal
2. Analiza contraste de:
   - Texto sobre fondo
   - Botón primario
   - Links
   - Mensajes de error

3. Verifica que:
   - Todos los inputs tengan labels
   - Labels estén asociados (for/id)
   - Focus visible en elementos interactivos
   - Tamaño de botones ≥ 44x44px (mobile)

4. Dame reporte de accesibilidad con problemas encontrados
```

### **Resultado Esperado:**
```
🔍 AUDITORÍA DE ACCESIBILIDAD

Contraste:
✅ Título (black/white): 21:1 (excelente)
✅ Botón (blue/white): 4.5:1 (cumple WCAG AA)
✅ Links (blue/white): 4.5:1 (cumple WCAG AA)
✅ Error (red/white): 5.2:1 (cumple WCAG AA)

Labels:
✅ Email: <label for="email">
✅ Password: <label for="password">

Focus:
✅ Ring visible en inputs
✅ Ring visible en botón

Touch Targets:
✅ Botón: 48x48px (mobile)
✅ Links: 44x44px (mobile)

RESULTADO: 100% ACCESIBLE ✅
```

---

## 🎯 Tips para Crear Tus Propios Prompts

### **Estructura Recomendada:**
```
1. Objetivo claro: "Valida [cosa específica]"
2. Pasos específicos: "1. Hacer X, 2. Hacer Y..."
3. Criterios de validación: "Debe tener A, B, C"
4. Viewports: "Desktop y mobile"
5. Output esperado: "Dame screenshots + feedback"
```

### **Palabras Clave Efectivas:**
- "Toma screenshot"
- "Valida que..."
- "Verifica responsive"
- "Compara antes/después"
- "Dame feedback detallado"
- "Ejecuta flujo completo"

### **Especificidad:**
- ❌ "Valida la app"
- ✅ "Valida que /login muestre título, 2 campos y 1 botón"

---

## 📚 Próximos Pasos

Una vez que domines estos ejemplos:
1. Crea tus propios prompts para features específicas
2. Guarda prompts útiles en `.claude/PRPs/`
3. Automatiza validaciones recurrentes
4. Comparte mejores prácticas con el equipo

---

**Nota:** Todos estos ejemplos asumen que tienes el servidor corriendo (`npm run dev`) y Playwright MCP configurado en `.mcp.json`.
