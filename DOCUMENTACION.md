# Proyecto académico: Creative Party

## 1. Planeación y análisis

**Organización:** Creative Party.  
**Actividad:** organización, decoración y planeación de eventos sociales y celebraciones.

### Necesidad identificada
La organización requiere presencia digital para dar a conocer sus servicios, mostrar su identidad visual, facilitar el contacto con posibles clientes y ofrecer información organizada sobre sus opciones de eventos.

### Objetivo general
Desarrollar un sitio web informativo y adaptable a dispositivos móviles para promocionar Creative Party, presentar sus servicios y permitir que los visitantes completen un formulario de solicitud de información.

### Objetivos específicos
- Presentar el logotipo e información general.
- Organizar la navegación mediante enlaces internos y externos.
- Mostrar servicios en una tabla.
- Validar un formulario de registro sin conexión a una base de datos.
- Integrar imagen, audio, video y mapa.
- Implementar dos componentes de Bootstrap mediante CDN: menú desplegable (navbar) y acordeón (accordion).

## 2. Wireframes

### Inicio
```text
+------------------------------------------------+
| LOGO / CREATIVE PARTY          MENÚ             |
+------------------------------------------------+
|              LOGOTIPO / PORTADA                |
|       Título, descripción y botón de acción    |
+------------------------------------------------+
|                 QUIÉNES SOMOS                  |
+------------------------------------------------+
|       SERVICIO 1 | SERVICIO 2 | SERVICIO 3      |
+------------------------------------------------+
|             PREGUNTAS FRECUENTES               |
+------------------------------------------------+
|                    CONTACTO                    |
+------------------------------------------------+
|                    FOOTER                      |
+------------------------------------------------+
```

### Registro
```text
+-----------------------------------------------+
| LOGO                         MENÚ             |
+-----------------------------------------------+
|             REGISTRO DE CLIENTES              |
| Nombre / correo / teléfono                    |
| Tipo de evento / fecha / contraseña           |
| Confirmación de datos                         |
|                 [VALIDAR]                     |
+-----------------------------------------------+
```

### Tabla de servicios
```text
+------------------------------------------------+
| SERVICIO | DESCRIPCIÓN | INCLUYE | PRECIO      |
+------------------------------------------------+
| Fila de información                            |
| Fila de información                            |
| Fila de información                            |
+------------------------------------------------+
```

### Multimedia
```text
+-----------------------------------------------+
| LOGO                         MENÚ             |
+-----------------------------------------------+
| Imagen / logotipo                              |
+-----------------------------------------------+
| Reproductor de audio                           |
+-----------------------------------------------+
| Reproductor de video                           |
+-----------------------------------------------+
| Mapa incrustado                                |
+-----------------------------------------------+
```

## 3. Estructura de archivos

```text
creative_party_web/
├── index.html
├── registro.html
├── servicios.html
├── multimedia.html
├── DOCUMENTACION.md
├── css/
│   └── estilos.css
├── js/
│   └── script.js
├── img/
│   └── logo-creative-party.webp
├── audio/
│   └── bienvenida-creative-party.mp3
└── video/
    └── (agregar presentacion.mp4)
```

## 4. Descripción técnica

- `index.html`: página principal, navegación, presentación y servicios.
- `registro.html`: formulario con validación HTML5 y JavaScript.
- `servicios.html`: tabla informativa de servicios y precios de ejemplo.
- `multimedia.html`: logotipo, audio, reproductor de video y mapa incrustado.
- `css/estilos.css`: diseño visual adaptable.
- `js/script.js`: validación del formulario.
- Bootstrap 5.3.3 se carga mediante CDN.

## 5. Validaciones del formulario

- Nombre obligatorio, mínimo 3 caracteres.
- Correo con formato válido.
- Teléfono obligatorio de exactamente 10 dígitos.
- Tipo de evento obligatorio.
- Fecha obligatoria y no anterior al día actual.
- Contraseña de al menos 8 caracteres.
- Casilla de confirmación obligatoria.

**Importante:** el formulario solo valida los datos en el navegador. No utiliza base de datos, no crea cuentas y no almacena ni transmite la contraseña.

## 6. Elementos Bootstrap

1. **Navbar:** menú adaptable que se despliega en pantallas pequeñas.
2. **Accordion:** sección de preguntas frecuentes con contenido expandible.

Ambos se implementan con Bootstrap 5.3.3 mediante CDN.

## 7. Multimedia y aspectos pendientes

- Se incorpora el logotipo proporcionado.
- Se incorpora el archivo MP3 proporcionado.
- El reproductor de video está preparado para `video/presentacion.mp4`; ese archivo debe agregarse porque no fue incluido entre los recursos recibidos.
- El mapa muestra Xico, Veracruz como ubicación provisional. Debe reemplazarse por la dirección real del negocio cuando se confirme.

## 8. Cómo ejecutar

1. Descomprimir la carpeta.
2. Abrir `index.html` en un navegador.
3. Mantener conexión a Internet para cargar Bootstrap y Google Fonts desde CDN.
4. Probar los enlaces del menú, el formulario, la tabla y la página multimedia.
5. Para el video, agregar el archivo MP4 indicado en la carpeta `video`.

## 9. Conclusión

El sitio web de Creative Party reúne información de la organización en una estructura sencilla, visual y adaptable. La navegación permite consultar los servicios, revisar información multimedia y completar un formulario con validaciones del lado del cliente. El proyecto cumple los elementos solicitados y deja identificados los recursos que deben actualizarse con información real de la empresa.
