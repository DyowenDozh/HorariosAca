# HorariosAca 📅

HorariosAca es un sistema web modular y bilingüe (Español/Inglés) diseñado para la gestión y creación de horarios académicos. Permite optimizar la distribución de tiempo para instituciones educativas mediante un motor dinámico, ofreciendo planes adaptados a diferentes necesidades académicas.

##  Características Principales
**Arquitectura Modular:** Navbar, Sidebar y Footer inyectados dinámicamente mediante JavaScript puro para facilitar el mantenimiento.
**Sistema Bilingüe Integrado:** Conmutación de idioma en tiempo real (ES/EN) con persistencia de datos mediante `localStorage`.
**Widget de Soporte Completo (RF-02):** Canales integrados de atención al cliente a través de WhatsApp y un formulario bilingüe de soporte por correo con validaciones.
**Gestión de Papelera:** Módulo de recuperación de horarios eliminados con alertas interactivas traducidas.
**Interfaz de Alta Accesibilidad:** Paleta de colores institucional basada en contraste accesible (Morado `#564AC6` y Blanco).

**Flujo de Trabajo para el Equipo**
Para evitar conflictos de codigo en el repositorio, el equipo trabajara bajo el flujo de Feature Branching (Ramas por funcionalidad).

  **Sincronizar antes de comenzar**
    Antes de escribir cualquier linea de codigo, asegurese de traer los ultimos cambios del equipo:
    git checkout main
    git pull origin main

  **Crear una nueva rama para tu tarea**
    Crea una rama descriptiva para el modulo o historia de usuario (HU) que vas a desarrollar:
    git checkout -b feat-registro
    git checkout -b feat-tutoriales

  **Guardar cambios localmente**
    Registra tus avances con mensajes claros y descriptivos:
    git add .
    git commit -m "feat: implementada validacion de contrasena en registro"

  **Subir la rama a GitHub**
    Sube tu progreso para que el equipo pueda revisarlo:
    git push origin nombre-de-tu-rama

  **Integracion (Pull Request)**
    Ve a la interfaz de GitHub, abre un Pull Request de tu rama hacia main y solicita la revision de tus companeros antes de realizar el Merge.
