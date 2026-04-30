// ========================================
// VARIÁVEIS GLOBAIS
// ========================================

let eventoEmEdicao = null;

// ========================================
// FUNÇÕES AUXILIARES
// ========================================

// Mostra uma mensagem modal
function mostrarMensagem(mensagem, tipo = 'info') {
    const modal = document.getElementById('modalMessage');
    const modalText = document.getElementById('modalText');
    
    modalText.textContent = mensagem;
    modal.style.display = 'flex';
    
    // Define o estilo baseado no tipo
    if (tipo === 'sucesso') {
        modal.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
    } else if (tipo === 'erro') {
        modal.style.backgroundColor = 'rgba(255, 0, 0, 0.2)'; // Leve tom avermelhado para erro
    }
}

// Fecha o modal de mensagens
function fecharModal() {
    document.getElementById('modalMessage').style.display = 'none';
}

// Limpa o formulário
function limparFormulario() {
    document.getElementById('clientForm').reset();
    eventoEmEdicao = null;
    document.querySelector('.form-section h2').textContent = 'Adicionar ou Editar evento';
}

// Formata valor para Moeda (R$)
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
}

// ========================================
// OPERAÇÕES COM A API
// ========================================

// Busca todos os eventos
async function carregareventos() {
    const loadingMessage = document.getElementById('loadingMessage');
    const emptyMessage = document.getElementById('emptyMessage');
    const productsList = document.getElementById('clientsList'); // Mantendo ID da sua lista
    
    loadingMessage.style.display = 'block';
    productsList.innerHTML = '';
    
    try {
        const resposta = await fetch('/eventos');
        
        if (!resposta.ok) {
            throw new Error('Erro ao buscar eventos');
        }
        
        const eventos = await resposta.json();
        loadingMessage.style.display = 'none';
        
        if (eventos.length === 0) {
            emptyMessage.style.display = 'block';
            productsList.innerHTML = '';
        } else {
            emptyMessage.style.display = 'none';
            exibirTabela(eventos);
        }
    } catch (erro) {
        loadingMessage.style.display = 'none';
        emptyMessage.style.display = 'block';
        console.error('Erro:', erro);
        mostrarMensagem('Erro ao carregar os eventos. Tente novamente.', 'erro');
    }
}

// Cria um novo evento
async function criarevento(dados) {
    try {
        const resposta = await fetch('/eventos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.error || 'Erro ao criar evento');
        }
        
        mostrarMensagem('evento cadastrado com sucesso!', 'sucesso');
        limparFormulario();
        carregareventos();
        
    } catch (erro) {
        console.error('Erro:', erro);
        mostrarMensagem('Erro: ' + erro.message, 'erro');
    }
}

// Atualiza um evento
async function atualizarevento(id, dados) {
    try {
        const resposta = await fetch(`/eventos/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });
        
        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.error || 'Erro ao atualizar evento');
        }
        
        mostrarMensagem('evento atualizado com sucesso!', 'sucesso');
        limparFormulario();
        carregareventos();
        
    } catch (erro) {
        console.error('Erro:', erro);
        mostrarMensagem('Erro: ' + erro.message, 'erro');
    }
}

// Deleta um evento
async function deletarevento(id) {
    if (!confirm('Tem certeza que deseja deletar este evento?')) {
        return;
    }
    try {
        const resposta = await fetch(`/eventos/${id}`, {
            method: 'DELETE'
        });
        
        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.error || 'Erro ao deletar evento');
        }
        
        mostrarMensagem('evento removido com sucesso!', 'sucesso');
        carregareventos();
        
    } catch (erro) {
        console.error('Erro:', erro);
        mostrarMensagem('Erro: ' + erro.message, 'erro');
    }
}

// ========================================
// EXIBIÇÃO DE DADOS
// ========================================

// Exibe a tabela de eventos
function exibirTabela(eventos) {
    const productsList = document.getElementById('clientsList');
    
    let html = `
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>Preço</th>
                    <th>Categoria</th>
                    <th>Estoque</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    eventos.forEach(p => {
        // Nota: O Postgres costuma retornar chaves em minúsculas (idprod, nomeprod...)
        html += `
            <tr>
                <td>#${p.idprod}</td>
                <td>${p.nomeprod}</td>
                <td>${formatarMoeda(p.preco)}</td>
                <td>${p.catprod}</td>
                <td>${p.estoque} un.</td>
                <td class="acoes">
                    <button class="btn btn-edit" onclick="editarevento(${JSON.stringify(p).replace(/"/g, '&quot;')})">✏️ Editar</button>
                    <button class="btn btn-danger" onclick="deletarevento(${p.idprod})">🗑️ Deletar</button>
                </td>
            </tr>
        `;
    });
    
    html += `</tbody></table>`;
    productsList.innerHTML = html;
}

// Carrega os dados do evento no formulário para edição
function editarevento(p) {
    eventoEmEdicao = p.idprod;
    
    document.getElementById('nomeProd').value = p.nomeprod;
    document.getElementById('preco').value = p.preco;
    document.getElementById('catProd').value = p.catprod;
    document.getElementById('modelo').value = p.modelo;
    document.getElementById('fabricante').value = p.fabricante;
    document.getElementById('estoque').value = p.estoque;
    document.getElementById('locall').value = p.locall;
    
    document.querySelector('.form-section h2').textContent = `Editando evento #${p.idprod}`;
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

// ========================================
// BUSCA E FILTRO
// ========================================

async function buscareventos(tipo, valor) {
    const loadingMessage = document.getElementById('loadingMessage');
    const emptyMessage = document.getElementById('emptyMessage');
    const productsList = document.getElementById('clientsList');
   
    loadingMessage.style.display = 'block';
    productsList.innerHTML = '';
   
    try {
        let url = tipo === 'nome' 
            ? `/eventos/buscar/nome/${encodeURIComponent(valor)}` 
            : `/eventos/buscar/id/${valor}`;

        const resposta = await fetch(url);
        if (!resposta.ok) throw new Error('Erro ao buscar eventos');
       
        let dados = await resposta.json();
        let eventos = Array.isArray(dados) ? dados : (dados ? [dados] : []);

        loadingMessage.style.display = 'none';
       
        if (eventos.length === 0) {
            emptyMessage.style.display = 'block';
        } else {
            emptyMessage.style.display = 'none';
            exibirTabela(eventos);
        }
    } catch (erro) {
        loadingMessage.style.display = 'none';
        emptyMessage.style.display = 'block';
        console.error('Erro:', erro);
        mostrarMensagem('Erro ao buscar os eventos.', 'erro');
    }
}

function filtrareventos() {
    const searchInput = document.getElementById('searchInput');
    const searchType = document.getElementById('searchType');
    const valor = searchInput.value.trim();
    
    if (valor === '') {
        carregareventos();
    } else {
        buscareventos(searchType.value, valor);
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    carregareventos();
    
    document.getElementById('clientForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const dados = {
            nomeProd: document.getElementById('nomeProd').value.trim(),
            preco: parseFloat(document.getElementById('preco').value),
            catProd: document.getElementById('catProd').value.trim(),
            modelo: document.getElementById('modelo').value.trim(),
            fabricante: document.getElementById('fabricante').value.trim(),
            estoque: parseInt(document.getElementById('estoque').value),
            locall: document.getElementById('locall').value.trim()
        };
        
        // Validação básica
        if (!dados.nomeProd || isNaN(dados.preco)) {
            mostrarMensagem('Por favor, preencha os campos obrigatórios!', 'erro');
            return;
        }
        
        if (eventoEmEdicao) {
            atualizarevento(eventoEmEdicao, dados);
        } else {
            criarevento(dados);
        }
    });
    
    document.getElementById('btnLimpar').addEventListener('click', limparFormulario);
    document.getElementById('btnRecarregar').addEventListener('click', carregareventos);
    document.getElementById('btnBuscar').addEventListener('click', filtrareventos);
    
    document.getElementById('searchInput').addEventListener('keyup', (e) => {
        if (e.key === 'Enter') filtrareventos();
    });
    
    document.getElementById('modalMessage').addEventListener('click', function(e) {
        if (e.target === this) fecharModal();
    });
});