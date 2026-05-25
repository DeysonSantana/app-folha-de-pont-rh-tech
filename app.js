// --- SELEÇÃO DE ELEMENTOS DO DOM ---
const formPonto = document.querySelector('#form-ponto');
const listaPontosTbody = document.querySelector('#lista-pontos');

// --- ESTADO DA APLICAÇÃO (Banco de Dados em Memória) ---
let bancoHoras = [];

try {
    const dadosLocais = localStorage.getItem('registros_ponto');
    bancoHoras = dadosLocais ? JSON.parse(dadosLocais) : [];
    if (!Array.isArray(bancoHoras)) bancoHoras = [];
} catch (e) {
    bancoHoras = [];
}

// --- FUNÇÕES UTILITÁRIAS ---

// Transforma os inputs de texto em um objeto de data real do JavaScript
function criarObjetoData(dataTexto, horaTexto) {
    return new Date(`${dataTexto}T${horaTexto}`);
}

// Calcula a diferença entre os horários e retorna no formato HH:MM
function calcularDiferencaHoras(dataInicio, dataFim) {
    let diferencaMilissegundos = dataFim - dataInicio;

    if (diferencaMilissegundos < 0) return "Erro (Saída menor)";

    let totalMinutos = Math.floor(diferencaMilissegundos / 1000 / 60);
    let horas = Math.floor(totalMinutos / 60);
    let minutos = totalMinutos % 60;

    let horasFormatadas = String(horas).padStart(2, '0');
    let minutosFormatados = String(minutos).padStart(2, '0');

    return `${horasFormatadas}:${minutosFormatados}`;
}

// NOVA ABORDAGEM: Formata a data usando a API nativa do navegador (Sem splits!)
function formatarDataBR(dataTexto) {
    if (!dataTexto) return "---";
    
    // Forçamos a conversão para string e pegamos apenas os primeiros 10 caracteres (AAAA-MM-DD)
    const dataString = String(dataTexto).substring(0, 10);
    
    // Criamos uma data pura (adicionando o horário de meio-dia para evitar problemas de fuso horário)
    const dataObjeto = new Date(`${dataString}T12:00:00`);
    
    // Se a data for inválida, retorna o texto original
    if (isNaN(dataObjeto.getTime())) return dataString;

    // Formata usando as configurações locais do Brasil (DD/MM/AAAA)
    return new Intl.DateTimeFormat('pt-BR').format(dataObjeto);
}

// --- GESTÃO DE DADOS E TELA ---

function atualizarLocalStorage() {
    localStorage.setItem('registros_ponto', JSON.stringify(bancoHoras));
}

function renderizarHistorico() {
    listaPontosTbody.innerHTML = "";

    bancoHoras.forEach((ponto, index) => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${formatarDataBR(ponto.data)}</td>
            <td>${ponto.entrada}</td>
            <td>${ponto.saida}</td>
            <td><strong>${ponto.totalTrabalhado}</strong></td>
            <td><button class="btn-deletar" data-index="${index}">Excluir</button></td>
        `;

        tr.querySelector('.btn-deletar').addEventListener('click', () => {
            deletarRegistro(index);
        });

        listaPontosTbody.appendChild(tr);
    });
}

function deletarRegistro(index) {
    bancoHoras.splice(index, 1);
    atualizarLocalStorage();
    renderizarHistorico();
}

// --- ESCUTADORES DE EVENTOS ---

formPonto.addEventListener('submit', (event) => {
    event.preventDefault();

    const dataDigitada = document.querySelector('#data').value;
    const entradaDigitada = document.querySelector('#entrada').value;
    const saidaDigitada = document.querySelector('#saida').value;

    // Validação de campos vazios
    if (!dataDigitada || !entradaDigitada || !saidaDigitada) {
        alert("Por favor, preencha todos os campos antes de salvar.");
        return;
    }

    const dataHoraEntrada = criarObjetoData(dataDigitada, entradaDigitada);
    const dataHoraSaida = criarObjetoData(dataDigitada, saidaDigitada);

    const tempoCalculado = calcularDiferencaHoras(dataHoraEntrada, dataHoraSaida);

    if (tempoCalculado.startsWith("Erro")) {
        alert("Atenção: A hora de saída não pode ser menor do que a hora de entrada.");
        return;
    }

    const novoPonto = {
        data: String(dataDigitada),
        entrada: String(entradaDigitada),
        saida: String(saidaDigitada),
        totalTrabalhado: tempoCalculado
    };

    bancoHoras.push(novoPonto);

    atualizarLocalStorage();
    renderizarHistorico();

    formPonto.reset();
});

// Inicialização da tela
document.addEventListener('DOMContentLoaded', renderizarHistorico);