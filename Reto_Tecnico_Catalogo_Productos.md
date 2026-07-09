# 📋 Reto Técnico: Catálogo de Productos Express (MERN Stack)

¡Bienvenido al reto técnico de **Grupo GIT**! El objetivo de esta prueba es evaluar tus habilidades prácticas de desarrollo, estructuración de código y resolución de problemas en tiempo real utilizando el stack MERN.

---

## 🚀 Contexto del Problema
Necesitamos construir una versión minimalista de un **Catálogo de Productos**. La aplicación debe permitir listar productos almacenados en una base de datos, filtrarlos mediante un buscador de texto y marcar/desmarcar productos como "Favoritos", persistiendo este estado.

Dispones de **45 a 60 minutos** para completar la implementación, tiempo antes de nuestro meet. Puedes estructurar el proyecto de la manera que consideres más eficiente.

---

## 🛠️ Requerimientos Técnicos

### 1. Base de Datos (MongoDB)
Debes definir un modelo o esquema simple para un `Producto` utilizando Mongoose (o el driver nativo de tu preferencia).
*   **Campos requeridos:**
    *   `nombre`: String
    *   `precio`: Number
    *   `categoria`: String
    *   `esFavorito`: Boolean (por defecto: `false`)
*   *Nota:* Deberás cargar un set pequeño de datos de prueba (*seed data*) al iniciar la aplicación (ej. 3 o 4 productos como una laptop, un smartphone, unos audífonos) para poder visualizar contenido de inmediato.

### 2. Backend (Node.js + Express)
Debes levantar un servidor local que exponga los siguientes endpoints:
*   `GET /api/productos`: Retorna la lista de todos los productos. Debe soportar un *query parameter* opcional llamado `buscar` para filtrar los productos cuyo nombre coincida o contenga el texto enviado (ej. `/api/productos?buscar=laptop`).
*   `PATCH /api/productos/:id/favorito`: Alterna (*toggle*) el estado del campo `esFavorito` (de `false` a `true` o viceversa) del producto correspondiente al `:id` enviado y guarda el cambio en la base de datos.

### 3. Frontend (React)
Crea una interfaz de usuario limpia y funcional en una sola página (puedes usar estilos básicos en CSS o frameworks si lo prefieres, lo importante es la funcionalidad):
*   **Buscador:** Un campo de texto (`<input>`) que filtre los productos mostrados en tiempo real (ya sea al escribir o mediante un botón de búsqueda) consumiendo el endpoint `GET`.
*   **Listado:** Una grilla o lista que muestre las tarjetas de los productos con sus datos básicos (Nombre, Categoría, Precio).
*   **Acción Favorito:** Cada tarjeta de producto debe incluir un botón (un icono de estrella, corazón o texto interactivo). Al hacer clic, debe consumir el endpoint `PATCH` y actualizar el estado visual de ese producto sin necesidad de recargar la página completa.

---

¡Mucho éxito en la prueba!
