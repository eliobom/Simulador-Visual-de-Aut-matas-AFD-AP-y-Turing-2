# Simulador Visual de Autómatas - AFD, AP y Turing

Un simulador web interactivo que permite construir y ejecutar autómatas formales de manera visual e intuitiva.

## 🚀 Características

### Editor Visual Interactivo
- **Agregar/eliminar estados**: Crea estados con un clic en el canvas
- **Definir transiciones**: Conecta estados con diferentes tipos de transiciones
- **Marcar estados especiales**: Designa estados iniciales y finales
- **Arrastrar y mover**: Reorganiza los estados libremente

### Simulación Paso a Paso
- **Autómata Finito Determinista (AFD)**: Simulación completa con trazas detalladas
- **Autómata con Pila (AP)**: Soporte para operaciones de pila
- **Máquina de Turing**: Simulación básica con cinta infinita

### Visualización Avanzada
- **Cinta interactiva**: Muestra el procesamiento símbolo por símbolo
- **Pila visual**: Representación gráfica del estado de la pila
- **Transiciones activas**: Resaltado de transiciones durante la simulación
- **Estados resaltados**: Indicadores visuales para estados actuales

### Gestión de Archivos
- **Importar/Exportar**: Guarda y carga autómatas en formato JSON
- **Validación**: Verificación automática de formatos y tipos

## 🛠️ Tecnologías Utilizadas

- **React 18** - Framework principal
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Estilos y diseño responsivo
- **Lucide React** - Iconos modernos
- **Supabase** - Backend opcional para persistencia

## 📦 Instalación y Uso

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone https://github.com/eliobom/Simulador-Visual-de-Aut-matas-AFD-AP-y-Turing-.git
cd Simulador-Visual-de-Aut-matas-AFD-AP-y-Turing-

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build
```

### Despliegue en Vercel
1. Conecta tu repositorio de GitHub a Vercel
2. Vercel detectará automáticamente la configuración de Vite
3. El despliegue se realizará automáticamente

## 🎯 Uso del Simulador

### Crear un Autómata
1. Selecciona el tipo de autómata (AFD, AP, o Turing)
2. Haz clic en el canvas para agregar estados
3. Selecciona estados y usa el botón "Transición" para crear conexiones
4. Configura las propiedades de estados y transiciones en los paneles laterales

### Ejecutar Simulación
1. Ingresa una cadena de entrada
2. Haz clic en "Simular"
3. Usa los controles de reproducción para navegar por los pasos
4. Observa la visualización en tiempo real

### Importar/Exportar
- Usa el botón "Exportar" para descargar el autómata como JSON
- Usa el botón "Importar" para cargar un autómata desde un archivo JSON

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── Canvas.tsx      # Área de dibujo principal
│   ├── StatePanel.tsx  # Panel de edición de estados
│   ├── TransitionPanel.tsx # Panel de edición de transiciones
│   ├── Toolbar.tsx     # Barra de herramientas
│   ├── InputPanel.tsx  # Panel de entrada de cadenas
│   └── SimulationPanel.tsx # Panel de simulación
├── simulators/         # Lógica de simulación
│   ├── dfaSimulator.ts # Simulador AFD
│   ├── pdaSimulator.ts # Simulador AP
│   └── turingSimulator.ts # Simulador Turing
├── types/             # Definiciones TypeScript
├── utils/             # Utilidades
└── lib/               # Configuraciones externas
```

## 🎨 Características Visuales

- **Interfaz responsiva**: Se adapta a dispositivos móviles y desktop
- **Tema moderno**: Gradientes, sombras y animaciones sutiles
- **Accesibilidad**: Contraste adecuado y navegación por teclado
- **Rendimiento**: Optimizado con lazy loading y memoización

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- Inspirado en herramientas educativas de teoría de la computación
- Iconos proporcionados por Lucide React
- Framework UI por Tailwind CSS

---

**Desarrollado con ❤️ para estudiantes y profesores de teoría de la computación**"# Simulador-Visual-de-Aut-matas-AFD-AP-y-Turing-2" 
