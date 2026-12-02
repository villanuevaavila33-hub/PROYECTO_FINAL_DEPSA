# DEPSA — Tienda y gestión interna (prototipo académico)

Publicación estática en GitHub Pages. Subir TODOS los archivos de este ZIP a la raíz del repositorio de escritorio. La portada pública es index.html; acceso personal: DEPSA_ESCRITORIO_validado/index.html. No requiere servidor de base de datos.

## Prueba del circuito
1. En Mi cuenta, crear una cuenta con DNI, correo y teléfono FICTICIOS (DNI de 8 dígitos distinto de los datos de ejemplo). Iniciar sesión, añadir productos y finalizar pedido. En la solicitud se indica dirección y total. Se registra como Pendiente; no descuenta stock.
2. Abrir Acceso personal en el mismo navegador y origen. Usuarios de demostración: admin / admin123; carlos_r / carlos123; ana_t / ana123.
3. En Pedidos, abrir la solicitud y avanzar a Confirmado: se verifica y descuenta stock. Continuar En preparación, En camino y Entregado. Cancelar antes de entrega restaura stock solo si fue descontado. El administrador conserva la eliminación de pedidos con restauración condicionada.
4. Volver a Mis pedidos (misma sesión cliente): se muestra estado e historial del propio cliente. La solicitud de WhatsApp abre el chat, no envía ni confirma mensajes automáticamente. No se procesan pagos.
5. El vendedor registra clientes, compras, ajustes de inventario y pedidos. El administrador además mantiene productos, vendedores, proveedores, reportes, dashboard y analítica. Las restricciones son solo del prototipo frontend, no constituyen seguridad real.

## Otros cambios
Carrito persistente durante la sesión de navegación, filtros por categoría, nombre/marca, disponibilidad y precio máximo, detalle de producto. El administrador puede registrar más productos y cargar fotografías comprimidas y descripciones. Se conserva el catálogo inicial de cinco productos e imágenes existentes; imágenes referenciales. Reportes Excel, filtros por fecha/cliente/estado de pedidos, historial de movimientos generado a partir de esta versión, alertas y gráfico mensual de pedidos entregados. Proveedores: alta, consulta y eliminación, sugerencias en compras. No se reconstruyen movimientos anteriores por falta de información.

## Google Analytics
Analítica local operativa; datos simulados desactivados por defecto. Para conectar GA4: configurar ID de medición en portal/config.js y habilitar medición externa desde Ayuda y privacidad. No se incluyen datos personales en los eventos añadidos. No hay ID real suministrado; no se ha conectado ni comprobado GA4 en vivo. El evento purchase representa entrega en la demo, no pago verificado.

## Limitaciones y pruebas
Todos los datos son de demostración en localStorage y sessionStorage. No hay sincronización entre dispositivos ni autenticación/seguridad de servidor. Las cuentas nuevas utilizan hash PBKDF2 con sal en navegador moderno HTTPS/localhost; las credenciales demo son públicas y cualquier usuario con acceso a herramientas de desarrollador puede modificar datos o roles. Los registros existentes se conservan; pedidos antiguos sin estado se interpretan como confirmados porque ya descontaban stock en la versión previa. El pedido público pendiente no garantiza reserva de inventario. Usar solo datos ficticios.
Se comprobó sintaxis JS, referencias estáticas y las reglas de stock, transición y hash en Node. La prueba de navegador automatizada quedó bloqueada por ERR_BLOCKED_BY_ADMINISTRATOR al abrir localhost. Pendiente prueba visual y funcional integral, traducción completa de las interfaces, lectores de pantalla y validación WCAG. El diseño existente es adaptable; este paquete corresponde al repositorio de escritorio, no al repositorio móvil independiente.


Catálogo ampliado a 19 productos en 9 categorías, con datos ilustrativos y recortes de la referencia generada. Migración local una sola vez. No usar datos reales: prototipo sin servidor.

## Animaciones de interfaz

`portal/animaciones.js` utiliza la Web Animations API en las ocho páginas públicas y en las vistas dinámicas del panel del personal. Incluye entradas suaves de secciones, tarjetas, indicadores y diálogos, y una respuesta visual breve de los botones. No modifica la lógica comercial ni el almacenamiento. Respeta `prefers-reduced-motion` y funciona como mejora progresiva.


### Imagenes del catalogo
Diez ilustraciones individuales nuevas en WebP (768 x 768). Se reemplazan las miniaturas antiguas. Aceite, jabon, alimento para perros y pollo muestran un marcador de imagen no disponible hasta contar con imagen individual. Los empaques ilustrativos pueden diferir de la marca y presentacion del registro.

### Catálogo sin marcadores de imagen
Se muestran 15 productos con fotografía en el catálogo público inicial. Los cuatro productos sin fotografía (aceite, jabón, alimento para perros y pollo) se ocultan también de las categorías y del carrito; sus registros internos se conservan para no afectar pedidos anteriores. Un producto con fotografía válida puede volver a mostrarse.
