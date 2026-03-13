
  function editarProducto(nombre, stock, laboratorio, precio, requiereReceta) {
    document.getElementById('nombreProducto').value = nombre;
    document.getElementById('stockProducto').value = stock;
    document.getElementById('laboratorioProducto').value = laboratorio;
    document.getElementById('precioProducto').value = precio;
    document.getElementById('requiereRecetaProducto').value = requiereReceta ? 'true' : 'false';

    // Mostrar el modal con Bootstrap
    $('#modalEditarProducto').modal('show');
  }

  document.getElementById('formEditarProducto').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Cambios guardados (solo demo)');
    $('#modalEditarProducto').modal('hide');
  });
