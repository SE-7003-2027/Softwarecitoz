# Especificaciones de Tareas: Hooks y Utils (Frontend)

---

## 1. Carpeta: `src/hooks/`
> *Lógica reutilizable de React que maneja estado y ciclos de vida.*

### `useAuth.js`
* **Objetivo:** Centralizar el manejo de la sesión del usuario.
* **Qué debe hacer:**
  * Conectarse con `AppContext` para leer y actualizar el usuario actual.
  * Exponer funciones: `login(credentials)`, `register(userData)`, `logout()`.
  * Manejar estados de carga (`isLoading`) y errores de autenticación (`error`).
  * Persistir o limpiar el token de sesión usando `storage.js`.
* **Usarse en:** `SignIn.jsx`, `SignUp.jsx` y `MainLayout.jsx`.

### `useSteamSync.js`
* **Objetivo:** Controlar el flujo de vinculación con Steam.
* **Qué debe hacer:**
  * Iniciar el proceso de enlace con la cuenta de Steam.
  * Manejar estados de espera mientras se sincroniza la biblioteca de juegos.
  * Devolver estado de éxito, error y los datos básicos del perfil de Steam vinculado.
* **Usarse en:** `SteamLink.jsx`.

### `useModal.js`
* **Objetivo:** Evitar repetir estados de apertura/cierre para ventanas emergentes.
* **Qué debe hacer:**
  * Manejar un estado booleano (`isOpen`) y un estado opcional para datos dinámicos (`modalData`).
  * Exponer funciones: `openModal(data)`, `closeModal()`, `toggleModal()`.
* **Usarse en:** `Descubrir.jsx` para controlar `AlertModal.jsx` y `ProfilePreviewModal.jsx`.

### `useDebounce.js`
* **Objetivo:** Retrasar la ejecución de búsquedas en tiempo real.
* **Qué debe hacer:**
  * Recibir un valor (`value`) y un tiempo de espera en milisegundos (`delay`, ej. `300ms`).
  * Devolver el valor actualizado solo cuando el usuario deje de escribir durante ese tiempo.
* **Usarse en:** `FiltersSidebar.jsx` junto con `usePlayerFilters.js` para no filtrar en cada tecla.

### `useLocalStorage.js`
* **Objetivo:** Sincronizar estados de React con el almacenamiento del navegador.
* **Qué debe hacer:**
  * Funcionar igual que un `useState`, pero leyendo y guardando automáticamente en `localStorage`.
  * Incluir manejo de errores (`try/catch`) por si el navegador bloquea el almacenamiento.
* **Usarse en:** `Descubrir.jsx` / `usePlayerFilters.js` para recordar filtros activos al recargar.

### `useForm.js`
* **Objetivo:** Estandarizar el manejo de formularios.
* **Qué debe hacer:**
  * Recibir valores iniciales (`initialValues`) y una función de validación.
  * Exponer: `values`, `errors`, `handleChange`, `handleSubmit`, `resetForm`.
* **Usarse en:** `SignIn.jsx` y `SignUp.jsx`.

---

## 2. Carpeta: `src/utils/`
> *Funciones puras de JavaScript: reciben datos y devuelven resultados, sin React.*

### `timezone.js`
* **Objetivo:** Normalizar y convertir horarios de juego entre distintas regiones/países.
* **Qué debe hacer:**
  * `getUserTimeZone()`: obtener la zona horaria IANA oficial del navegador (ej. `"America/Mexico_City"`).
  * `localTimeToUTC(hour, minute, timeZone)`: convertir la hora elegida por el jugador a UTC antes de guardarla en su perfil.
  * `utcToLocalTime(utcHour, utcMinute, targetTimeZone)`: transformar el horario UTC de otro jugador a la hora local del usuario que lo está viendo.
* **Usarse en:** `SignUp.jsx` (al configurar horario), `PlayerCard.jsx` y `ProfilePreviewModal.jsx`.

### `passwordValidation.js`
* **Objetivo:** Definir y evaluar las reglas de seguridad de las contraseñas.
* **Qué debe hacer:**
  * Exportar una función `checkPasswordRules(password)` que devuelva un objeto con booleanos:
    ```javascript
    { minLength: bool, hasUpperCase: bool, hasNumber: bool, hasSpecialChar: bool }
    ```
  * Exportar una función `isPasswordValid(password)` que devuelva `true` si cumple todas.
* **Usarse en:** `PasswordChecklist.jsx` (para pintar los checks) y `SignUp.jsx` (para validar envío).

### `validators.js`
* **Objetivo:** Validaciones de formato para campos de entrada.
* **Qué debe hacer:**
  * Exportar funciones puras: `isValidEmail(email)`, `isValidUsername(username)`, `isValidSteamUrl(url)`.
  * Devolver `true` o `false` (o un mensaje de error si no cumple).
* **Usarse en:** `SignIn.jsx`, `SignUp.jsx` y `SteamLink.jsx`.

### `formatters.js`
* **Objetivo:** Dar formato legible a datos crudos antes de mostrarlos en pantalla.
* **Qué debe hacer:**
  * `formatPlaytime(minutes)`: convierte minutos de Steam a horas (ej. `125` -> `"2.1 hrs"`).
  * `formatSchedule(utcRange, viewerTimeZone)`: apoya a `timezone.js` para formatear rangos completos (ej. `"8:00 PM - 11:00 PM tu hora"`).
  * `truncateText(text, maxLength)`: recorta descripciones largas agregando `"..."`.
* **Usarse en:** `PlayerCard.jsx` y `ProfilePreviewModal.jsx`.

### `matchmaking.js`
* **Objetivo:** Calcular compatibilidad entre el usuario actual y otros jugadores.
* **Qué debe hacer:**
  * `getScheduleOverlap(utcRangeA, utcRangeB)`: calcular cuántas horas se traslapan los horarios ya normalizados en UTC (contemplando cruces de medianoche).
  * `calculateCompatibility(currentUser, targetPlayer)`: comparar juegos en común, traslape de horarios y preferencias para devolver un porcentaje (`0` a `100`).
* **Usarse en:** `PlayerCard.jsx` y `usePlayerFilters.js` (para ordenar por afinidad).

### `storage.js`
* **Objetivo:** Abstraer el acceso a `localStorage` / `sessionStorage`.
* **Qué debe hacer:**
  * Exportar funciones seguras: `getToken()`, `setToken(token)`, `removeToken()`.
  * Exportar helpers genéricos: `getItem(key)`, `setItem(key, value)`, `removeItem(key)` con `JSON.parse`/`stringify`.
* **Usarse en:** `useAuth.js` y futuros clientes en la carpeta `src/api/`.