  
  document.getElementById("fechaHora").innerText = new Date().toLocaleString();

  new Chart(document.getElementById('graficoUsuarios'), {
    type: 'bar',
    data: {
      labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
      datasets: [{ label: 'Usuarios por día', data: [10, 15, 7, 12, 9], backgroundColor: '#007bff' }]
    }
  });

  new Chart(document.getElementById('graficoPeso'), {
    type: 'line',
    data: {
      labels: ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4'],
      datasets: [{ label: 'Peso (kg)', data: [80, 78, 76, 74], borderColor: '#28a745', fill: false }]
    }
  });

  new Chart(document.getElementById('graficoCalorias'), {
    type: 'doughnut',
    data: {
      labels: ['Consumidas', 'Meta restante'],
      datasets: [{ data: [1800, 1200], backgroundColor: ['#ffc107', '#e0e0e0'] }]
    }
  });

  new Chart(document.getElementById('graficoRadar'), {
    type: 'radar',
    data: {
      labels: ['Fuerza', 'Cardio', 'Flexibilidad', 'Resistencia'],
      datasets: [{ label: 'Desempeño', data: [3, 4, 2, 3], backgroundColor: 'rgba(0,123,255,0.3)', borderColor: '#007bff' }]
    }
  });