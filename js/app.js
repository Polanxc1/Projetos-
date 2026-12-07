const STORAGE_KEY = 'enderchest_db_v1';

// Dados iniciais equivalentes ao dados_demo.py
const defaultData = {
  produtos: [
    { id: 1, sku: 'EC-001', nome: 'Teclado Mecânico RGB', categoria: 'Periféricos', fornecedor: 'TechDistribuidora', qtd: 24, minimo: 10, preco: 289.90, validade: '' },
    { id: 2, sku: 'EC-002', nome: 'Mouse Gamer Wireless', categoria: 'Periféricos', fornecedor: 'TechDistribuidora', qtd: 6, minimo: 8, preco: 199.00, validade: '' },
    { id: 3, sku: 'EC-003', nome: 'Monitor 27" 144Hz', categoria: 'Monitores', fornecedor: 'VisionImport', qtd: 12, minimo: 5, preco: 1350.00, validade: '' },
    { id: 4, sku: 'EC-004', nome: 'Pasta Térmica Prata 5g', categoria: 'Insumos', fornecedor: 'HardwareSul', qtd: 4, minimo: 10, preco: 35.00, validade: '2026-12-20' }
  ],
  movimentos: [
    { id: 101, data: '2026-12-01 09:30', produtoId: 1, produtoNome: 'Teclado Mecânico RGB', tipo: 'ENTRADA', qtd: 24, obs: 'Compra inicial' },
    { id: 102, data: '2026-12-03 14:15', produtoId: 2, produtoNome: 'Mouse Gamer Wireless', tipo: 'SAIDA', qtd: 4, obs: 'Pedido #402' },
    { id: 103, data: '2026-12-05 16:40', produtoId: 4, produtoNome: 'Pasta Térmica Prata 5g', tipo: 'SAIDA', qtd: 6, obs: 'Manutenção interna' }
  ]
};

function getDB() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return JSON.parse(JSON.stringify(defaultData));
  }
  return JSON.parse(raw);
}

function saveDB(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function resetDemo() {
  if (confirm('Restaurar os dados originais de demonstração do EnderChest?')) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    location.reload();
  }
}

// Tema Escuro / Claro
function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('enderchest_theme', isDark ? 'dark' : 'light');
}

function applySavedTheme() {
  if (localStorage.getItem('enderchest_theme') === 'dark') {
    document.body.classList.add('dark-mode');
  }
}

function formatBRL(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// ---------------- PÁGINA 1: DASHBOARD ----------------
function renderDashboard() {
  const db = getDB();
  const totalSkus = db.produtos.length;
  const totalItens = db.produtos.reduce((acc, p) => acc + Number(p.qtd), 0);
  const valorTotal = db.produtos.reduce((acc, p) => acc + (Number(p.qtd) * Number(p.preco)), 0);
  const criticos = db.produtos.filter(p => Number(p.qtd) <= Number(p.minimo));

  document.getElementById('kpi-skus').textContent = totalSkus;
  document.getElementById('kpi-itens').textContent = totalItens;
  document.getElementById('kpi-valor').textContent = formatBRL(valorTotal);
  document.getElementById('kpi-alertas').textContent = criticos.length;

  // Tabela de Reposição / Validade
  const tbodyAlertas = document.getElementById('tabela-alertas');
  if (criticos.length === 0) {
    tbodyAlertas.innerHTML = '<tr><td colspan="5">Nenhum item abaixo do estoque mínimo.</td></tr>';
  } else {
    tbodyAlertas.innerHTML = criticos.map(p => `
      <tr>
        <td><strong>${p.sku}</strong></td>
        <td>${p.nome}</td>
        <td>${p.qtd} un.</td>
        <td>${p.minimo} un.</td>
        <td><span class="badge badge-low">Repor Estoque</span></td>
      </tr>
    `).join('');
  }

  // Últimos movimentos
  const tbodyMov = document.getElementById('tabela-ultimos-mov');
  const ultimos = [...db.movimentos].reverse().slice(0, 5);
  tbodyMov.innerHTML = ultimos.map(m => `
    <tr>
      <td>${m.data}</td>
      <td>${m.produtoNome}</td>
      <td><span class="badge ${m.tipo === 'ENTRADA' ? 'badge-ok' : 'badge-danger'}">${m.tipo}</span></td>
      <td>${m.qtd}</td>
    </tr>
  `).join('');
}

// ---------------- PÁGINA 2: PRODUTOS ----------------
function renderProdutos(filtro = '') {
  const db = getDB();
  const tbody = document.getElementById('tabela-produtos');
  const termo = filtro.toLowerCase();

  const filtrados = db.produtos.filter(p =>
    p.nome.toLowerCase().includes(termo) ||
    p.sku.toLowerCase().includes(termo) ||
    p.categoria.toLowerCase().includes(termo)
  );

  tbody.innerHTML = filtrados.map(p => {
    const baixo = Number(p.qtd) <= Number(p.minimo);
    return `
      <tr>
        <td><strong>${p.sku}</strong></td>
        <td>${p.nome}<br><small style="color:var(--text-muted)">${p.fornecedor || 'Sem fornecedor'}</small></td>
        <td>${p.categoria}</td>
        <td>${p.qtd} / <small>${p.minimo}</small></td>
        <td>${formatBRL(Number(p.preco))}</td>
        <td>${p.validade || '-'}</td>
        <td><span class="badge ${baixo ? 'badge-low' : 'badge-ok'}">${baixo ? 'Baixo' : 'Normal'}</span></td>
        <td>
          <button class="btn btn-danger" style="padding:0.35rem 0.6rem;font-size:0.8rem" onclick="excluirProduto(${p.id})">Excluir</button>
        </td>
      </tr>
    `;
  }).join('');
}

function adicionarProduto(e) {
  e.preventDefault();
  const db = getDB();
  const novo = {
    id: Date.now(),
    sku: document.getElementById('prod-sku').value.trim(),
    nome: document.getElementById('prod-nome').value.trim(),
    categoria: document.getElementById('prod-cat').value.trim(),
    fornecedor: document.getElementById('prod-forn').value.trim(),
    qtd: Number(document.getElementById('prod-qtd').value),
    minimo: Number(document.getElementById('prod-min').value),
    preco: Number(document.getElementById('prod-preco').value),
    validade: document.getElementById('prod-val').value
  };

  db.produtos.push(novo);
  saveDB(db);
  e.target.reset();
  renderProdutos();
}

function excluirProduto(id) {
  if (!confirm('Remover este produto do catálogo?')) return;
  const db = getDB();
  db.produtos = db.produtos.filter(p => p.id !== id);
  saveDB(db);
  renderProdutos();
}

// ---------------- PÁGINA 3: MOVIMENTAÇÕES ----------------
function renderMovimentacoes() {
  const db = getDB();
  const select = document.getElementById('mov-produto');
  select.innerHTML = db.produtos.map(p =>
    `<option value="${p.id}">${p.sku} - ${p.nome} (Saldo: ${p.qtd})</option>`
  ).join('');

  const tbody = document.getElementById('tabela-historico');
  tbody.innerHTML = [...db.movimentos].reverse().map(m => `
    <tr>
      <td>#${m.id}</td>
      <td>${m.data}</td>
      <td>${m.produtoNome}</td>
      <td><span class="badge ${m.tipo === 'ENTRADA' ? 'badge-ok' : 'badge-danger'}">${m.tipo}</span></td>
      <td><strong>${m.qtd}</strong></td>
      <td>${m.obs || '-'}</td>
    </tr>
  `).join('');
}

function registrarMovimento(e) {
  e.preventDefault();
  const db = getDB();
  const prodId = Number(document.getElementById('mov-produto').value);
  const tipo = document.getElementById('mov-tipo').value;
  const qtd = Number(document.getElementById('mov-qtd').value);
  const obs = document.getElementById('mov-obs').value.trim();

  const produto = db.produtos.find(p => p.id === prodId);
  if (!produto) return;

  if (tipo === 'SAIDA' && produto.qtd < qtd) {
    alert(`Estoque insuficiente! Saldo atual de "${produto.nome}": ${produto.qtd} unidades.`);
    return;
  }

  produto.qtd = tipo === 'ENTRADA' ? produto.qtd + qtd : produto.qtd - qtd;

  const agora = new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  db.movimentos.push({
    id: Math.floor(100 + Math.random() * 900),
    data: agora,
    produtoId: produto.id,
    produtoNome: produto.nome,
    tipo,
    qtd,
    obs
  });

  saveDB(db);
  e.target.reset();
  renderMovimentacoes();
}

function exportarCSV() {
  const db = getDB();
  const linhas = [['SKU', 'Nome', 'Categoria', 'Fornecedor', 'Quantidade', 'Minimo', 'Preco_Unitario', 'Validade']];
  db.produtos.forEach(p => {
    linhas.push([p.sku, p.nome, p.categoria, p.fornecedor, p.qtd, p.minimo, p.preco, p.validade]);
  });

  const csvContent = 'data:text/csv;charset=utf-8,' + linhas.map(e => e.join(';')).join('\n');
  const link = document.createElement('a');
  link.setAttribute('href', encodeURI(csvContent));
  link.setAttribute('download', 'relatorio_estoque_enderchest.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Inicialização automática conforme a página aberta
document.addEventListener('DOMContentLoaded', () => {
  applySavedTheme();
  const page = document.body.dataset.page;
  if (page === 'dashboard') renderDashboard();
  if (page === 'produtos') renderProdutos();
  if (page === 'movimentacoes') renderMovimentacoes();
});
