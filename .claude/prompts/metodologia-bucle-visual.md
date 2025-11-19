# Metodología: Bucle Agéntico Visual

## 🎯 Concepto

El **Bucle Agéntico Visual** es una metodología de desarrollo donde la IA puede "ver" tu aplicación y validar automáticamente que el código implementado cumpla con los requisitos visuales y funcionales.

**Diferencia clave con desarrollo tradicional:**
- ❌ Tradicional: Implementar → Abrir navegador manualmente → Verificar → Ajustar → Repetir
- ✅ Bucle Agéntico: Implementar → IA captura screenshot → IA valida → IA sugiere ajustes → Repetir automáticamente

## 🔄 El Proceso de 5 Fases

### **FASE 1: IMPLEMENTACIÓN**
**Qué hace Claude Code:**
- Escribe el código del componente/feature
- Sigue arquitectura Feature-First
- Aplica best practices de CLAUDE.md

**Output:**
```typescript
// Ejemplo: LoginForm.tsx implementado
export function LoginForm() {
  // ... código generado
}
```

---

### **FASE 2: CAPTURA VISUAL**
**Qué hace Claude Code:**
- Usa Playwright MCP para abrir navegador
- Navega a la ruta correspondiente
- Captura screenshot del estado actual
- Puede capturar múltiples viewports (desktop/mobile)

**Comando interno:**
```
playwright.navigate("http://localhost:3000/login")
playwright.screenshot("login-actual.png")
```

**Output:**
- 📸 Screenshot de la página implementada
- Claude puede "ver" exactamente cómo se ve

---

### **FASE 3: VALIDACIÓN VISUAL**
**Qué hace Claude Code:**
- Analiza el screenshot con visión multimodal
- Compara contra requirements originales
- Identifica problemas:
  - Elementos faltantes
  - Estilos incorrectos
  - Layout roto
  - Responsive issues
  - Accesibilidad

**Análisis:**
```
✅ Título "Iniciar Sesión" presente
✅ Campo Email con placeholder correcto
❌ Campo Password sin label visible
❌ Botón muy pequeño en mobile
✅ Link "Regístrate" presente
⚠️  Falta indicador de loading
```

---

### **FASE 4: ITERACIÓN**
**Qué hace Claude Code:**
- Si hay problemas: ajusta el código automáticamente
- Explica qué cambió y por qué
- Vuelve a FASE 2 (captura nuevo screenshot)
- Valida que los problemas se resolvieron

**Ajuste de código:**
```typescript
// ANTES
<input type="password" />

// DESPUÉS (tras validación visual)
<label htmlFor="password">Contraseña</label>
<input
  id="password"
  type="password"
  className="text-lg py-3" // Más grande para mobile
/>
```

---

### **FASE 5: CONFIRMACIÓN FINAL**
**Qué hace Claude Code:**
- Ejecuta validación final completa
- Captura screenshots en todos los viewports
- Prueba flujo end-to-end
- Confirma que todo cumple 100%

**Output:**
```
✅ VALIDACIÓN FINAL EXITOSA

Desktop (1920x1080):  ✅ Perfecto
Tablet (768x1024):    ✅ Perfecto
Mobile (375x667):     ✅ Perfecto

Flujo completo probado:
✅ Mostrar formulario
✅ Validar inputs
✅ Mostrar errores
✅ Login exitoso → redirect
```

---

## 🎨 Tipos de Validaciones Visuales

### **1. Validación Estructural**
Verifica que existan todos los elementos:
- ✅ Headers, títulos
- ✅ Formularios completos
- ✅ Botones de acción
- ✅ Links de navegación

### **2. Validación de Estilos**
Verifica que se vea bien:
- ✅ Colores correctos
- ✅ Espaciados consistentes
- ✅ Tipografía legible
- ✅ Alineación correcta

### **3. Validación Responsive**
Verifica en diferentes tamaños:
- ✅ Desktop (1920x1080)
- ✅ Tablet (768x1024)
- ✅ Mobile (375x667)
- ✅ Mobile landscape (667x375)

### **4. Validación de Estados**
Verifica diferentes estados:
- ✅ Normal (default)
- ✅ Loading (spinner/skeleton)
- ✅ Error (mensajes de error)
- ✅ Success (confirmaciones)
- ✅ Empty (sin datos)

### **5. Validación de Flujos**
Verifica interacciones completas:
- ✅ Registro → Dashboard
- ✅ Login → Dashboard
- ✅ Dashboard → Logout → Login
- ✅ Rutas protegidas → Redirect

---

## 📋 Checklist de Validación Visual

### **UI Components**
```
☐ Título/heading visible y correcto
☐ Descripción/subtítulo presente
☐ Formulario con todos los campos
☐ Labels claros en cada input
☐ Placeholders útiles
☐ Botón primario destacado
☐ Links secundarios visibles
☐ Mensajes de error claros
☐ Loading states implementados
```

### **Responsive Design**
```
☐ Layout no se rompe en mobile
☐ Texto legible en todas las pantallas
☐ Botones accesibles (min 44x44px)
☐ Formulario usable en touch screens
☐ Imágenes adaptativas
☐ Navegación funcional en mobile
```

### **Accesibilidad**
```
☐ Contraste suficiente (WCAG AA)
☐ Foco visible en elementos interactivos
☐ Labels asociados a inputs (for/id)
☐ Errores vinculados a campos (aria-describedby)
☐ Botones con texto descriptivo
```

### **Performance Visual**
```
☐ Sin flash de contenido no estilizado (FOUC)
☐ Skeletons/placeholders durante carga
☐ Transiciones suaves
☐ Imágenes optimizadas
```

---

## 🚀 Workflow Completo: Ejemplo Real

### **Request del Usuario:**
```
"Implementa una página de perfil de usuario con foto, nombre, email y botón para editar"
```

### **Ejecución del Bucle Agéntico Visual:**

#### **Iteración 1:**
```
[IMPLEMENTAR]
- Crear ProfilePage.tsx
- Componente con estructura básica

[SCREENSHOT]
📸 Captura de /profile

[VALIDAR]
❌ Falta foto de perfil
❌ Botón "Editar" muy pequeño
✅ Email se muestra correctamente

[ITERAR]
- Agregar avatar placeholder
- Aumentar tamaño de botón
```

#### **Iteración 2:**
```
[SCREENSHOT]
📸 Nueva captura de /profile

[VALIDAR]
✅ Avatar presente (placeholder)
✅ Botón "Editar" buen tamaño
⚠️  Avatar no circular
❌ Falta nombre de usuario

[ITERAR]
- Aplicar rounded-full a avatar
- Agregar campo nombre
```

#### **Iteración 3:**
```
[SCREENSHOT]
📸 Nueva captura de /profile

[VALIDAR]
✅ Avatar circular
✅ Nombre mostrado
✅ Email mostrado
✅ Botón "Editar" bien posicionado
✅ Responsive funciona

[CONFIRMAR]
✅ VALIDACIÓN 100% EXITOSA
```

**Tiempo total:** 5 minutos
**Iteraciones:** 3
**Screenshots:** 3
**Código:** Production-ready

---

## 💡 Ventajas del Bucle Agéntico Visual

### **Para Developers:**
1. ✅ **Menos context-switching** - No salir de Claude Code
2. ✅ **Feedback inmediato** - Ver problemas al instante
3. ✅ **Calidad superior** - IA valida pixel-perfect
4. ✅ **Documentación visual** - Screenshots = evidencia

### **Para el Proyecto:**
1. ✅ **Menos bugs visuales** - Detectados antes de commit
2. ✅ **Consistencia UI** - IA aplica mismo estándar
3. ✅ **Testing automático** - Screenshots = regression tests
4. ✅ **Velocidad** - 10x más rápido que manual

### **Para el Usuario Final:**
1. ✅ **UI pulida** - Sin elementos rotos
2. ✅ **Responsive real** - Probado en todos los tamaños
3. ✅ **Accesible** - IA valida contraste y labels
4. ✅ **Profesional** - Calidad production-ready

---

## 🎯 Cuándo Usar Bucle Agéntico Visual

### **✅ USA cuando:**
- Implementas nuevos componentes UI
- Cambias estilos o layout
- Necesitas validar responsive
- Quieres probar flujos completos
- Debugging de problemas visuales

### **❌ NO USES cuando:**
- Solo cambias lógica backend
- Escribes tests unitarios
- Debugging de bugs de lógica
- Optimizaciones de performance

---

## 📚 Recursos y Referencias

- **Guía Playwright MCP:** `.claude/prompts/guia-playwright-mcp.md`
- **Bucle Agéntico General:** `.claude/prompts/bucle-agentico.md`
- **CLAUDE.md:** Convenciones de UI del proyecto

---

## 🎓 Próximos Pasos

Una vez dominado el bucle agéntico visual, puedes:
1. Crear PRPs (Prompt Request Patterns) para features comunes
2. Configurar CI/CD con screenshots automáticos
3. Implementar visual regression testing
4. Documentar patrones UI del proyecto

---

**Nota:** Esta metodología es específica de SaaS Factory y aprovecha la capacidad multimodal de Claude para "ver" y validar tu aplicación automáticamente.
