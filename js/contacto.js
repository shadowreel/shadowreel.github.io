/* WhatsApp y correo se abren directo, con el mensaje ya escrito.
   En celular los enlaces del HTML ya abren la aplicación.
   En computadora se cambian por la versión web, para no pasar por pantallas intermedias. */

var CORREO = 'richardleonelcondoricalapuja@gmail.com';
var WHATSAPP = '51966355839';   // código de Perú (51) y número, sin espacios ni signo +
var ASUNTO = 'Contacto desde tu página web';
var MENSAJE = 'Hola Leonel, vi tu página web y me gustaría conversar contigo.';

// una computadora tiene mouse; un celular se maneja con el dedo
var esComputadora = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (esComputadora) {
  // encodeURIComponent permite poner espacios y tildes dentro de un enlace
  var mensaje = encodeURIComponent(MENSAJE);
  var asunto = encodeURIComponent(ASUNTO);

  document.getElementById('whatsapp').href =
    'https://web.whatsapp.com/send?phone=' + WHATSAPP + '&text=' + mensaje;

  var correo = document.getElementById('correo');
  correo.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + CORREO + '&su=' + asunto + '&body=' + mensaje;
  correo.target = '_blank';
  correo.rel = 'noopener';
}
