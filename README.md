# Portal de Noticias - Proyecto Final

Este proyecto consiste en una aplicación web tipo SPA (Single Page Application) desarrollada con **Vue.js**, diseñada para funcionar como un portal de noticias interactivo. La aplicación permite a los usuarios leer artículos y participar en discusiones mediante un sistema de comentarios.

## 🎯 Objetivos de la Aplicación

El objetivo principal de este desarrollo es demostrar la integración de tecnologías Frontend modernas con servicios en la nube, cumpliendo con las siguientes competencias:

*   **Arquitectura SPA:** Uso de **Vue Router** para la navegación y **Vuex** para la gestión centralizada del estado.
*   **Desarrollo Asíncrono:** Implementación de `async/await` para la carga de datos y simulación de peticiones de red.
*   **Interfaz de Usuario:** Diseño responsivo y estilizado utilizando **Bootstrap 5**, asegurando una correcta visualización en distintos dispositivos.
*   **Lógica de Negocio:** Manipulación de estructuras de datos complejas, validación de formularios y lógica de autenticación.
*   **Integración con Firebase (Backend):**
    *   Manejo de conexión y configuración.
    *   Uso de **Firebase Authentication** para el registro y login de usuarios.
    *   Uso de **Firestore** para consultas y persistencia de noticias y comentarios en tiempo real.

## 🛠 Tecnologías Utilizadas

- **Lenguaje:** JavaScript (ES6+)
- **Framework:** Vue.js 3 (Composition/Options API)
- **Librerías:** Vue Router, Vuex
- **Estilos:** Bootstrap 5, CSS3
- **Backend:** Firebase (Auth, Firestore)

## 🚀 Instalación y Ejecución

1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/MiniMiscelaneasATR/geo-news---probando-2]
    ```
2.  **Configuración:**
    *   Asegúrate de configurar las credenciales de tu proyecto de Firebase en el archivo de configuración correspondiente (ej. `firebase/config.js`).
3.  **Ejecutar:**
    *   Para visualizar el proyecto, se recomienda utilizar un servidor local (como "Live Server" en VS Code) para evitar restricciones de seguridad del navegador con los módulos ES6 o CORS.
    *   Abre el archivo `index.html` en tu navegador.

## 📂 Estructura del Proyecto

El código se ha organizado separando las funcionalidades para mejorar la mantenibilidad, destacando la modularización de componentes (como `Detalle`), el manejo de rutas y el almacén de datos (Store).

## 👤 Autor/a

** Alejandra Tobar**

## 🔗 Repositorio GitHub

[https://github.com/MiniMiscelaneasATR/geo-news---probando-2]