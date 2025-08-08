/*Este script é responsável por:
 * 1. Carregar e exibir os notebooks na página
 * 2. Aplicar filtros por perfil
 * 3. Gerenciar a comparação entre notebooks selecionados
 */

// Variáveis globais
let selectedNotebooks = [];

// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', () => {
  // Exibe todos os notebooks inicialmente
  exibirNotebooks(notebooks);
  
  // Configura o filtro por perfil
  document.getElementById('profile-filter').addEventListener('change', (e) => {
    filtrarPorPerfil(e.target.value);
  });
  
  // Configura o botão de comparação
  document.getElementById('compare-btn').addEventListener('click', compararNotebooks);
});

/**
 * Exibe os notebooks na página
 * @param {Array} notebooks - Lista de notebooks a serem exibidos
 */
function exibirNotebooks(notebooks) {
  const container = document.getElementById('notebooks-container');
  container.innerHTML = '';
  
  notebooks.forEach(nb => {
    const card = document.createElement('div');
    card.className = 'card';
    
    card.innerHTML = `
      <div class="checkbox-container">
        <input type="checkbox" id="check-${nb.nome.replace(/\s+/g, '-')}" data-model="${nb.nome}">
      </div>
      <img src="${nb.imagem}" alt="${nb.nome}">
      <div class="card-content">
        <h2>${nb.nome}</h2>
        <p>${nb.descricao}</p>
        
        <div class="specs">
          <p><strong>Processador:</strong> ${nb.processador}</p>
          <p><strong>RAM:</strong> ${nb.ram}</p>
          <p><strong>Armazenamento:</strong> ${nb.ssd}</p>
        </div>
        
        <p><strong>✔️ Pontos Positivos:</strong></p>
        <ul class="lista">
          ${nb.positivos.map(p => `<li>${p}</li>`).join('')}
        </ul>
        
        <p><strong>⚠️ Pontos Negativos:</strong></p>
        <ul class="lista">
          ${nb.negativos.map(n => `<li>${n}</li>`).join('')}
        </ul>
        
        <p class="perfil">💼 Perfil: ${nb.perfil}</p>
      </div>
    `;
    
    container.appendChild(card);
    
    // Adiciona evento ao checkbox
    const checkbox = card.querySelector('input[type="checkbox"]');
    checkbox.addEventListener('change', (e) => {
      if (e.target.checked) {
        selectedNotebooks.push(nb);
      } else {
        selectedNotebooks = selectedNotebooks.filter(item => item.nome !== nb.nome);
      }
    });
  });
}

/**
 * Filtra os notebooks por perfil selecionado
 * @param {string} perfil - Perfil para filtrar (gamer, editor, programador, etc.)
 */
function filtrarPorPerfil(perfil) {
  if (perfil === 'todos') {
    exibirNotebooks(notebooks);
    return;
  }
  
  const notebooksFiltrados = notebooks.filter(nb => 
    nb.perfis.includes(perfil)
  );
  
  exibirNotebooks(notebooksFiltrados);
}

/**
 * Exibe a tabela de comparação entre os notebooks selecionados
 */
function compararNotebooks() {
  if (selectedNotebooks.length < 2) {
    alert('Selecione pelo menos 2 notebooks para comparar');
    return;
  }
  
  const comparisonBody = document.getElementById('comparison-body');
  comparisonBody.innerHTML = '';
  
  selectedNotebooks.forEach(nb => {
    const row = document.createElement('tr');
    
    row.innerHTML = `
      <td>${nb.nome}</td>
      <td>${nb.processador}</td>
      <td>${nb.ram}</td>
      <td>${nb.ssd}</td>
      <td>${nb.tela}</td>
      <td>${nb.gpu}</td>
      <td>${nb.so}</td>
    `;
    
    comparisonBody.appendChild(row);
  });
  
  // Mostra a tabela de comparação
  document.getElementById('comparison-table').classList.remove('hidden');
  
  // Rola a página até a tabela
  document.getElementById('comparison-table').scrollIntoView({
    behavior: 'smooth'
  });
}

// Adicione no final do seu script.js
console.log("Verificando caminhos das imagens:");
notebooks.forEach(nb => {
  const img = new Image();
  img.onload = function() {
    console.log(`✅ ${nb.imagem} - Carregada com sucesso`);
  };
  img.onerror = function() {
    console.log(`❌ ${nb.imagem} - Erro ao carregar`);
  };
  img.src = nb.imagem;
});