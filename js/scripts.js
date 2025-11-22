$(document).ready(function() {
  // Reinicia el video al cerrar el modal
  $('.modal').on('hidden.bs.modal', function () {
    var $iframe = $(this).find('iframe');
    $iframe.attr('src', $iframe.attr('src'));
  });
});