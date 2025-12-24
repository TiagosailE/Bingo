document.addEventListener('DOMContentLoaded', function() {
  const btnSortear = document.getElementById('btn-sortear');
  const numeroDisplay = document.getElementById('numero-display');
  const circulo = document.getElementById('circulo');
  const ultimoNumeroDiv = document.getElementById('ultimo-numero');
  const ultimoValor = document.getElementById('ultimo-valor');
  const historico = document.getElementById('historico');
  const totalSorteados = document.getElementById('total-sorteados');
  
  let sorteando = false;
  let numerosSorteados = [];
  
  const somSorteio = new Audio('/sounds/bingo.wav');

  if (!btnSortear) return;

  btnSortear.addEventListener('click', function() {
    if (sorteando) return;
    
    sorteando = true;
    btnSortear.disabled = true;
    btnSortear.innerHTML = '<i class="fas fa-spinner fa-spin mr-3"></i>SORTEANDO...';
    btnSortear.classList.add('opacity-50', 'cursor-not-allowed');
    
    let contador = 0;
    const intervalo = setInterval(() => {
      numeroDisplay.classList.remove('girando-entrada');
      numeroDisplay.classList.add('girando-saida');
      
      setTimeout(() => {
        const numeroAleatorio = Math.floor(Math.random() * 99) + 1;
        numeroDisplay.textContent = numeroAleatorio;
        numeroDisplay.classList.remove('girando-saida');
        numeroDisplay.classList.add('girando-entrada');
      }, 75);
      
      contador++;
      
      if (contador > 20) {
        clearInterval(intervalo);
        setTimeout(() => {
          buscarNumeroFinal();
        }, 150);
      }
    }, 150);
  });

  function buscarNumeroFinal() {
    fetch('/bingo/sortear')
      .then(response => response.json())
      .then(data => {
        numeroDisplay.classList.remove('girando-entrada', 'girando-saida');
        
        numeroDisplay.textContent = data.numero;
        numeroDisplay.classList.add('numero-final');
        
        somSorteio.currentTime = 0;
        somSorteio.volume = 0.6;
        somSorteio.play().catch(e => console.log('Erro ao tocar som do bingo:', e));
        
        ultimoValor.textContent = data.numero;
        ultimoNumeroDiv.classList.remove('opacity-0');
        
        circulo.classList.add('ring-8', 'ring-yellow-300', 'ring-opacity-50');
        
        adicionarAoHistorico(data.numero);
        
        setTimeout(() => {
          numeroDisplay.classList.remove('numero-final');
          circulo.classList.remove('ring-8', 'ring-yellow-300', 'ring-opacity-50');
          
          sorteando = false;
          btnSortear.disabled = false;
          btnSortear.innerHTML = '<i class="fas fa-dice mr-3"></i>SORTEAR NÚMERO';
          btnSortear.classList.remove('opacity-50', 'cursor-not-allowed');
        }, 2000);
      })
      .catch(error => {
        console.error('Erro:', error);
        alert('Erro ao sortear número. Tente novamente.');
        sorteando = false;
        btnSortear.disabled = false;
        btnSortear.innerHTML = '<i class="fas fa-dice mr-3"></i>SORTEAR NÚMERO';
        btnSortear.classList.remove('opacity-50', 'cursor-not-allowed');
        numeroDisplay.classList.remove('girando-entrada', 'girando-saida');
      });
  }

  function adicionarAoHistorico(numero) {
    if (!numerosSorteados.includes(numero)) {
      numerosSorteados.unshift(numero);
      
      const div = document.createElement('div');
      div.className = 'numero-historico';
      div.textContent = numero;
      
      historico.insertBefore(div, historico.firstChild);
      
      totalSorteados.textContent = numerosSorteados.length;
    }
  }
});