// Configuración de SmartBrick. Se puede editar directamente en GitHub.
window.SMARTBRICK_CONFIG = {
  // Dirección del servidor del asistente (Google Apps Script, termina en /exec).
  asistenteUrl: 'https://script.google.com/macros/s/AKfycbzc5P6f77kVck3snv0agcTbI0pJCl38c2AMFQkhdyRqsOmNz4yIZpSKU4CrNMP4XcJ3/exec',

  // Idioma del reconocimiento de voz.
  idiomaVoz: 'es-UY',

  // FUNCIONES EN PAUSA en la versión de lanzamiento.
  // Para volver a activar una, cambiá su false por true y guardá. No hace falta tocar nada más.
  rutas: false,          // "Armar rutas"
  asistente: false,      // Chat del asistente: preguntas escritas y por voz (botón "Preguntar")
  stockMega: false,      // Pestaña "Stock Mega" y avisos de stock de D4
  enviarPedido: false,   // Cambiar cantidades y "Enviar pedido (Excel)" / "Copiar como texto"
  pedidoCadenas: false,  // Pestaña "Pedidos" en cadenas (Farmashop, San Roque, El Túnel, Pigalle)

  // MODO PRUEBA: deja este usuario elegido y su contraseña cargada al abrir la app.
  // Cualquiera que abra la dirección puede entrar. Para terminar la prueba, borrá estas 4 líneas.
  demo: {
    usuario: 'Pablo Villasante',
    clave: 'Pablo1234'
  }
};
