/* =======================================================
   ARQUIVO: script.js (RELATÓRIO DE NÃO CONFORMIDADE - RNC)
   Padronizado com Material Icons e UI Unificada do Portal
   ======================================================= */

// ==========================================
// URL DO WEB APP (GOOGLE APPS SCRIPT)
// ==========================================
const scriptURL = 'https://script.google.com/macros/s/AKfycbxywI7Z63-gaMrIxy2opCyZRBM1R23IAQEcEko1ynFlnRnTEVPV-eknp-USMtBw24ID/exec';

// ==========================================
// 25 PARÂMETROS DO CHECKLIST EM 5 BLOCOS + NC PADRÃO
// ==========================================
const BLOCOS_CHECKLIST = [
    {
        id: "b1",
        numeroBloco: 1,
        titulo: "1. Barreiras Físicas e Controle de Acesso",
        placeholderObs: "Descreva apontamentos ou observações sobre barreiras físicas e controle de acesso...",
        itens: [
            {
                id: "it1",
                numero: "01",
                pergunta: "As portas externas possuem vedantes (escovas e/ou borrachas) em bom estado?",
                ncPadrao: "Portas externas sem vedantes ou com borrachas/escovas danificadas, permitindo o acesso de pragas rasteiras e roedores. Recomenda-se instalar ou substituir os vedantes inferiores."
            },
            {
                id: "it2",
                numero: "02",
                pergunta: "As portas internas possuem vedantes (escovas e/ou borrachas) em bom estado?",
                ncPadrao: "Portas internas sem vedação inferior adequada, facilitando a circulação de pragas entre ambientes. Recomenda-se instalar ou reparar os vedantes."
            },
            {
                id: "it3",
                numero: "03",
                pergunta: "As portas permanecem fechadas quando não estão em uso?",
                ncPadrao: "Portas mantidas abertas sem necessidade operacional, anulando a barreira física contra insetos e roedores. Recomenda-se reforçar a rotina de fechamento ou instalar molas automáticas."
            },
            {
                id: "it4",
                numero: "04",
                pergunta: "As janelas possuem telas milimétricas em bom estado (sem rasgos)?",
                ncPadrao: "Janelas sem telas de proteção ou com telas rasgadas/soltas, permitindo a entrada de insetos voadores. Recomenda-se instalar ou substituir as telas milimétricas."
            },
            {
                id: "it5",
                numero: "05",
                pergunta: "O forro e/ou telhado estão íntegros (sem buracos ou telhas deslocadas)?",
                ncPadrao: "Identificadas aberturas no forro ou telhas deslocadas, possibilitando acesso e abrigo para roedores, aves e morcegos. Recomenda-se o reparo e vedação imediata da cobertura."
            }
        ]
    },
    {
        id: "b2",
        numeroBloco: 2,
        titulo: "2. Estrutura Física",
        placeholderObs: "Descreva apontamentos ou observações sobre estrutura física...",
        itens: [
            {
                id: "it6",
                numero: "06",
                pergunta: "O piso está íntegro (sem buracos, rejuntes soltos ou desníveis que acumulem água e resíduos)?",
                ncPadrao: "Piso com avarias, rejuntes soltos ou desníveis que favorecem o acúmulo de água e matéria orgânica. Recomenda-se a recomposição do revestimento e rejuntamento."
            },
            {
                id: "it7",
                numero: "07",
                pergunta: "Os rodapés e paredes estão íntegros (sem fendas ou rachaduras)?",
                ncPadrao: "Presença de fendas, rachaduras ou rodapés soltos que servem de abrigo e procriação para insetos rasteiros. Recomenda-se o preenchimento e vedação das fissuras."
            },
            {
                id: "it8",
                numero: "08",
                pergunta: "As passagens de tubulações hidráulicas estão vedadas, sem frestas ou vãos ao redor?",
                ncPadrao: "Frestas ao redor das passagens de tubulações hidráulicas em paredes, pisos ou forros, servindo de rota e abrigo para pragas. Recomenda-se vedar os vãos com argamassa ou selante apropriado."
            },
            {
                id: "it9",
                numero: "09",
                pergunta: "As instalações elétricas (tomadas, interruptores e caixas) estão vedadas e sem aberturas?",
                ncPadrao: "Pontos e caixas elétricas abertas ou sem vedação adequada, oferecendo abrigo quente e protegido para baratas e formigas. Recomenda-se instalar tampas/espelhos e vedar as aberturas."
            },
            {
                id: "it10",
                numero: "10",
                pergunta: "As pias e torneiras estão livres de vazamentos?",
                ncPadrao: "Identificados vazamentos em pias ou torneiras, gerando umidade constante e atraindo pragas urbanas. Recomenda-se realizar o reparo hidráulico imediato."
            }
        ]
    },
    {
        id: "b3",
        numeroBloco: 3,
        titulo: "3. Estrutura de Drenagem",
        placeholderObs: "Descreva apontamentos ou observações sobre drenagem, caixas e ralos...",
        itens: [
            {
                id: "it11",
                numero: "11",
                pergunta: "As caixas de inspeção estão niveladas com o solo e vedadas?",
                ncPadrao: "Caixas de inspeção desniveladas, quebradas ou sem vedação adequada, permitindo saída de pragas da rede de esgoto. Recomenda-se nivelar e vedar as tampas."
            },
            {
                id: "it12",
                numero: "12",
                pergunta: "As caixas de gordura estão niveladas com o solo e vedadas?",
                ncPadrao: "Caixas de gordura mal vedadas ou desniveladas, liberando odor atrativo e permitindo acesso de baratas e roedores. Recomenda-se higienização, nivelamento e vedação da tampa."
            },
            {
                id: "it13",
                numero: "13",
                pergunta: "As caixas de esgoto estão niveladas com o solo e vedadas?",
                ncPadrao: "Caixas de esgoto com tampa danificada, aberta ou desnivelada, atuando como foco direto de infestação. Recomenda-se o reparo estrutural e vedação completa."
            },
            {
                id: "it14",
                numero: "14",
                pergunta: "Os ralos e drenos possuem telas de proteção ou fechamento escamoteável em bom estado?",
                ncPadrao: "Ralos e drenos sem tela de proteção ou com mecanismo escamoteável danificado, permitindo a entrada de baratas de esgoto. Recomenda-se instalar telas ou substituir os ralos."
            },
            {
                id: "it15",
                numero: "15",
                pergunta: "Os ralos e drenos estão desobstruídos e com escoamento livre (sem entupimentos ou retorno)?",
                ncPadrao: "Ralo obstruído com retorno de água/efluente, gerando acúmulo de umidade e matéria orgânica com alto risco de atração de pragas. Recomenda-se desobstrução imediata e higienização do local."
            }
        ]
    },
    {
        id: "b4",
        numeroBloco: 4,
        titulo: "4. Higienização e Limpeza",
        placeholderObs: "Descreva apontamentos ou observações sobre higienização e limpeza...",
        itens: [
            {
                id: "it16",
                numero: "16",
                pergunta: "As mesas e equipamentos de preparo estão higienizados e livres de resíduos orgânicos?",
                ncPadrao: "Presença de resíduos orgânicos em mesas ou equipamentos de preparo, fornecendo fonte direta de alimento para insetos. Recomenda-se reforçar a higienização após o uso."
            },
            {
                id: "it17",
                numero: "17",
                pergunta: "As áreas atrás de eletrodomésticos e móveis estão livres de lixo e restos orgânicos?",
                ncPadrao: "Acúmulo de sujeira e restos orgânicos atrás de móveis/eletrodomésticos, criando pontos ocultos de abrigo e alimentação. Recomenda-se incluir essas áreas na rotina periódica de limpeza."
            },
            {
                id: "it18",
                numero: "18",
                pergunta: "As áreas sob móveis e eletrodomésticos estão livres de lixo e restos orgânicos?",
                ncPadrao: "Acúmulo de resíduos sob móveis e equipamentos, favorecendo o abrigo de baratas e roedores. Recomenda-se higienização frequente da parte inferior dos mobiliários."
            },
            {
                id: "it19",
                numero: "19",
                pergunta: "As paredes, coifas e fogões estão livres de acúmulo excessivo de gordura ou resíduos orgânicos?",
                ncPadrao: "Acúmulo excessivo de gordura e resíduos em paredes, coifas ou fogões, aumentando a atratividade para pragas. Recomenda-se desengorduramento periódico das superfícies."
            },
            {
                id: "it20",
                numero: "20",
                pergunta: "Alimentos e insumos abertos/fracionados estão armazenados em recipientes fechados e vedados?",
                ncPadrao: "Alimentos ou insumos abertos expostos sem vedação, atraindo formigas, baratas e roedores. Recomenda-se acondicionar todo material fracionado em recipientes herméticos."
            }
        ]
    },
    {
        id: "b5",
        numeroBloco: 5,
        titulo: "5. Gestão de Resíduos e Operação",
        placeholderObs: "Descreva apontamentos ou observações sobre gestão de resíduos e operação...",
        itens: [
            {
                id: "it21",
                numero: "21",
                pergunta: "As lixeiras possuem tampas com acionamento por pedal ou vedação hermética?",
                ncPadrao: "Lixeiras abertas, sem tampa ou com pedal danificado, deixando resíduos expostos a moscas e baratas. Recomenda-se substituir ou reparar as lixeiras."
            },
            {
                id: "it22",
                numero: "22",
                pergunta: "Os sacos de lixo estão íntegros (sem furos ou vazamentos de chorume)?",
                ncPadrao: "Sacos de lixo rasgados ou vazando chorume, gerando contaminação e forte odor atrativo para pragas. Recomenda-se utilizar sacos mais resistentes e higienizar as lixeiras."
            },
            {
                id: "it23",
                numero: "23",
                pergunta: "O abrigo externo de lixo (lixeira geral) está fechado, higienizado e livre de acúmulo excessivo?",
                ncPadrao: "Abrigo externo de resíduos aberto, sujo ou com acúmulo excessivo, servindo de foco para roedores, baratas e moscas. Recomenda-se higienização, fechamento adequado e maior frequência de coleta."
            },
            {
                id: "it24",
                numero: "24",
                pergunta: "Os resíduos são descartados ao final do expediente (sem pernoitar no ambiente interno)?",
                ncPadrao: "Permanência de resíduos orgânicos no ambiente interno durante a noite, período de maior atividade de baratas e roedores. Recomenda-se descartar todo o lixo ao término do expediente."
            },
            {
                id: "it25",
                numero: "25",
                pergunta: "Existe uma área específica para verificar embalagens antes de entrarem no estoque?",
                ncPadrao: "Ausência de área ou rotina de triagem de embalagens no recebimento, elevando o risco de introdução passiva de pragas (ovos e insetos em caixas de papelão). Recomenda-se implantar inspeção prévia antes da estocagem."
            }
        ]
    }
];

const LIMITE_FOTOS_BLOCO = 9;

let todosOsRegistros = [];
let registrosFiltrados = [];
let paginaAtual = 1;
const itensPorPagina = 10;
let codigoParaExcluir = '';

let bancoDeFotos = {
    b1: [],
    b2: [],
    b3: [],
    b4: [],
    b5: []
};

document.addEventListener('DOMContentLoaded', () => {
    renderizarChecklist();
    configurarInputsFotos();
    definirDataHoje();
    carregarRegistrosHistorico();
});

function definirDataHoje() {
    const campoData = document.getElementById('dataInspecao');
    if (!campoData) return;
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const dia = String(hoje.getDate()).padStart(2, '0');
    campoData.value = `${ano}-${mes}-${dia}`;
}

// =========================================================================
// RENDERIZAÇÃO DOS 5 BLOCOS (PERGUNTAS + FOTOS + OBSERVAÇÕES)
// =========================================================================
function renderizarChecklist() {
    const container = document.getElementById('listaChecklist');
    if (!container) return;
    container.innerHTML = '';

    BLOCOS_CHECKLIST.forEach(bloco => {
        // Container visual do bloco completo
        const blocoWrapper = document.createElement('div');
        blocoWrapper.className = 'checklist-bloco-wrapper';
        blocoWrapper.style.cssText = 'margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid #e5e7eb;';

        // Título do bloco
        const tituloBloco = document.createElement('div');
        tituloBloco.className = 'checklist-bloco-titulo';
        tituloBloco.style.cssText = 'background:#e8f0f8; color:#004481; font-weight:700; font-size:14px; padding:10px 14px; border-radius:8px; margin:0 0 10px 0; border-left:4px solid #004481;';
        tituloBloco.innerText = bloco.titulo;
        blocoWrapper.appendChild(tituloBloco);

        // 5 perguntas do bloco
        bloco.itens.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'checklist-item';
            itemDiv.innerHTML = `
                <div class="checklist-pergunta">
                    <span class="checklist-num">${item.numero}</span>
                    <span>${item.pergunta}</span>
                </div>
                <div class="checklist-opcoes">
                    <label class="checkbox-item">
                        <input type="radio" name="${item.id}" value="Sim" required> Sim
                    </label>
                    <label class="checkbox-item">
                        <input type="radio" name="${item.id}" value="Não"> Não
                    </label>
                    <label class="checkbox-item">
                        <input type="radio" name="${item.id}" value="N/A"> N/A
                    </label>
                </div>
            `;

            // Listener em tempo real para adicionar/remover a NC padrão no bloco correspondente
            itemDiv.querySelectorAll(`input[name="${item.id}"]`).forEach(radio => {
                radio.addEventListener('change', () => {
                    atualizarObsEmTempoReal(bloco.id, item.ncPadrao, radio.value);
                });
            });

            blocoWrapper.appendChild(itemDiv);
        });

        // Bloco de Fotos + Observações logo abaixo das perguntas
        const extrasDiv = document.createElement('div');
        extrasDiv.className = 'bloco-foto-card';
        extrasDiv.style.cssText = 'background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; margin-top: 12px;';
        extrasDiv.innerHTML = `
            <label class="title-label" style="font-size: 13px; color: #004481; margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
                <span class="material-icons" style="font-size: 17px;">photo_camera</span>
                Registro Fotográfico — Bloco ${bloco.numeroBloco}
            </label>
            <input type="file" class="form-input input-foto-bloco" id="campoFotos_${bloco.id}" data-bloco="${bloco.id}" accept="image/*" multiple
                style="background-color: #ffffff; cursor: pointer;">
            <div style="font-size: 12px; color: #6b7280; margin-top: 5px; display: flex; justify-content: space-between;">
                <span>Pode selecionar mais arquivos clicando novamente.</span>
                <span style="font-weight: bold; color: #004481;"><span id="textoContador_${bloco.id}">0</span> / ${LIMITE_FOTOS_BLOCO} fotos</span>
            </div>
            <div id="previewFotos_${bloco.id}" style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px;"></div>
            <div style="margin-top: 12px;">
                <label class="title-label" style="font-size: 12px; color: #4b5563;">Observações do Bloco ${bloco.numeroBloco}</label>
                <textarea class="form-input" id="obs_${bloco.id}" name="obs_${bloco.id}" rows="3"
                    placeholder="${bloco.placeholderObs}"
                    style="background: #fff; resize: vertical;"></textarea>
            </div>
        `;
        blocoWrapper.appendChild(extrasDiv);

        container.appendChild(blocoWrapper);
    });
}

function atualizarObsEmTempoReal(blocoId, ncPadrao, valorSelecionado) {
    const textarea = document.getElementById(`obs_${blocoId}`);
    if (!textarea || !ncPadrao) return;

    const linhaNC = `• ${ncPadrao}`;
    let textoAtual = textarea.value;

    if (valorSelecionado === 'Não') {
        if (!textoAtual.includes(linhaNC)) {
            textoAtual = textoAtual.trim()
                ? `${textoAtual.trim()}\n${linhaNC}`
                : linhaNC;
            textarea.value = textoAtual;
        }
    } else {
        // Remove apenas o texto padrão deste item, preservando observações manuais
        if (textoAtual.includes(linhaNC)) {
            const linhas = textoAtual
                .split('\n')
                .filter(linha => linha.trim() !== linhaNC);
            textarea.value = linhas.join('\n').trim();
        }
    }
}

// =========================================================================
// LOADERS, TOASTS E TRANSIÇÕES DE TELA
// =========================================================================
function showLoader(txt = "Aguarde...") {
    document.getElementById("loader-text").innerText = txt;
    document.getElementById("loader").style.display = "flex";
}

function hideLoader() {
    document.getElementById("loader").style.display = "none";
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.style.minWidth = "250px";
    toast.style.padding = "16px";
    toast.style.borderRadius = "8px";
    toast.style.color = "white";
    toast.style.fontWeight = "600";
    toast.style.fontSize = "14px";
    toast.style.textAlign = "center";
    toast.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
    toast.style.opacity = "0";
    toast.style.transition = "all 0.5s ease-in-out";
    toast.style.backgroundColor = type === 'success' ? '#10b981' : '#ef4444';
    toast.innerHTML = `<span>${message}</span>`;

    container.appendChild(toast);
    setTimeout(() => toast.style.opacity = "1", 10);
    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

function mudarTela(tela) {
    document.getElementById('dashboardView').classList.remove('active');
    document.getElementById('formView').classList.remove('active');

    if (tela === 'painel') {
        document.getElementById('dashboardView').classList.add('active');
        carregarRegistrosHistorico();
    } else {
        document.getElementById('formView').classList.add('active');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =========================================================================
// DASHBOARD: CARREGAMENTO DE HISTÓRICO E TABELA
// =========================================================================
function formatarDataBR(valor) {
    if (!valor) return '-';
    const str = String(valor).trim();
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(str)) return str;
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) {
        const p = str.split('-');
        return `${p[2]}/${p[1]}/${p[0]}`;
    }
    const dt = new Date(str);
    if (!isNaN(dt.getTime())) {
        const dia = String(dt.getDate()).padStart(2, '0');
        const mes = String(dt.getMonth() + 1).padStart(2, '0');
        const ano = dt.getFullYear();
        return `${dia}/${mes}/${ano}`;
    }
    return str;
}

function carregarRegistrosHistorico() {
    if (!scriptURL || scriptURL.includes('COLE_A_URL')) {
        document.getElementById('corpoTabela').innerHTML =
            '<tr><td colspan="5" style="text-align:center; padding:20px; color:#f59e0b;">Configure a URL do Web App no arquivo script.js.</td></tr>';
        return;
    }

    showLoader("Carregando histórico...");
    const corpo = document.getElementById('corpoTabela');

    fetch(`${scriptURL}?action=listarRegistros`)
        .then(r => r.json())
        .then(data => {
            if (data.sucesso) {
                todosOsRegistros = (data.registros || []).map(reg => ({
                    ...reg,
                    data: formatarDataBR(reg.data)
                }));
                aplicarFiltros();
            } else {
                corpo.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:20px; color:#6b7280; font-style:italic;">Nenhum registro encontrado.</td></tr>';
            }
        })
        .catch(() => {
            corpo.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:20px; color:#ef4444;">Erro de conexão ao carregar o histórico.</td></tr>';
        })
        .finally(() => hideLoader());
}

function aplicarFiltros() {
    const txt = document.getElementById('filtroTexto').value.toLowerCase();
    const dIni = document.getElementById('filtroDataIni').value;
    const dFim = document.getElementById('filtroDataFim').value;

    registrosFiltrados = todosOsRegistros.filter(reg => {
        const textMatch =
            (reg.cliente && reg.cliente.toLowerCase().includes(txt)) ||
            (reg.codigo && reg.codigo.toLowerCase().includes(txt)) ||
            (reg.statusDeRisco && reg.statusDeRisco.toLowerCase().includes(txt));

        let dateMatch = true;
        if ((dIni || dFim) && reg.data) {
            const d = reg.data.split('/');
            if (d.length === 3) {
                const dr = `${d[2]}-${d[1]}-${d[0]}`;
                if (dIni && dr < dIni) dateMatch = false;
                if (dFim && dr > dFim) dateMatch = false;
            }
        }
        return textMatch && dateMatch;
    });

    paginaAtual = 1;
    renderizarTabela();
}

function limparFiltros() {
    document.getElementById('filtroTexto').value = '';
    document.getElementById('filtroDataIni').value = '';
    document.getElementById('filtroDataFim').value = '';
    aplicarFiltros();
}

function gerarBadgeStatus(status) {
    if (!status) return '-';
    const s = status.toLowerCase();
    let classe = 'badge-status';
    if (s.includes('crítico') || s.includes('critico')) classe += ' badge-critico';
    else if (s.includes('elevado')) classe += ' badge-elevado';
    else if (s.includes('moderado')) classe += ' badge-moderado';
    else if (s.includes('mínimo') || s.includes('minimo')) classe += ' badge-minimo';
    else if (s.includes('conformidade')) classe += ' badge-conforme';

    return `<span class="${classe}">${status}</span>`;
}

function renderizarTabela() {
    const corpo = document.getElementById('corpoTabela');
    corpo.innerHTML = '';

    const tPaginas = Math.ceil(registrosFiltrados.length / itensPorPagina);
    const iIni = (paginaAtual - 1) * itensPorPagina;
    const paginaData = registrosFiltrados.slice(iIni, iIni + itensPorPagina);

    if (paginaData.length === 0) {
        corpo.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:20px; color:#6b7280; font-style:italic;">Nenhum registro encontrado para os filtros.</td></tr>`;
    } else {
        paginaData.forEach(reg => {
            const btnPdf = reg.linkPdf && reg.linkPdf.includes("http")
                ? `<button type="button" class="icon-btn icon-pdf" onclick="window.open('${reg.linkPdf}', '_blank')" title="Ver PDF"><span class="material-icons">picture_as_pdf</span></button>`
                : `<button type="button" class="icon-btn" disabled title="Sem PDF" style="opacity:0.4; cursor:not-allowed;"><span class="material-icons">picture_as_pdf</span></button>`;

            const btnFotos = reg.linkFotos && reg.linkFotos.includes("http")
                ? `<button type="button" class="icon-btn icon-share" onclick="window.open('${reg.linkFotos}', '_blank')" title="Ver Fotos"><span class="material-icons">photo_camera</span></button>`
                : `<button type="button" class="icon-btn" disabled title="Sem Fotos" style="opacity:0.4; cursor:not-allowed;"><span class="material-icons">photo_camera</span></button>`;

            const btnEditar = `<button type="button" class="icon-btn icon-edit" onclick="iniciarEdicao('${reg.codigo}')" title="Editar Relatório"><span class="material-icons">edit</span></button>`;
            const btnExcluir = `<button type="button" class="icon-btn icon-del" onclick="iniciarExclusao('${reg.codigo}')" title="Excluir Relatório"><span class="material-icons">delete</span></button>`;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-weight:bold; color:#111827;">${reg.cliente || '-'}</td>
                <td>${reg.codigo || '-'}</td>
                <td>${formatarDataBR(reg.data)}</td>
                <td>${gerarBadgeStatus(reg.statusDeRisco)}</td>
                <td><div class="actions">${btnPdf}${btnFotos}${btnEditar}${btnExcluir}</div></td>
            `;
            corpo.appendChild(tr);
        });
    }

    document.getElementById('infoPagina').innerText = tPaginas > 0
        ? `Página ${paginaAtual} de ${tPaginas}`
        : 'Página 0 de 0';

    document.getElementById('btnPaginaAnt').disabled = paginaAtual === 1 || tPaginas === 0;
    document.getElementById('btnPaginaProx').disabled = paginaAtual === tPaginas || tPaginas === 0;
}

function mudarPagina(dir) {
    paginaAtual += dir;
    renderizarTabela();
}

// Event Listeners dos Filtros
document.getElementById('filtroTexto').addEventListener('input', aplicarFiltros);
document.getElementById('filtroDataIni').addEventListener('change', aplicarFiltros);
document.getElementById('filtroDataFim').addEventListener('change', aplicarFiltros);

// =========================================================================
// EXCLUSÃO DE REGISTROS
// =========================================================================
function iniciarExclusao(codigo) {
    codigoParaExcluir = codigo;
    document.getElementById('tituloModalExclusao').innerText = 'Confirmar Exclusão';
    document.getElementById('textoModalExclusao').innerText = `ATENÇÃO: Deseja EXCLUIR permanentemente o relatório ${codigo}? Esta ação não pode ser desfeita.`;
    document.getElementById('modalExclusaoGlobal').style.display = 'flex';
}

function fecharModalExclusao() {
    document.getElementById('modalExclusaoGlobal').style.display = 'none';
    codigoParaExcluir = '';
}

document.getElementById('btnConfirmarExclusaoGlobal').addEventListener('click', function () {
    const codigo = codigoParaExcluir;
    fecharModalExclusao();
    if (!codigo) return;

    showLoader("Excluindo relatório...");
    const fd = new FormData();
    fd.append('acao', 'excluir');
    fd.append('codigo', codigo);

    fetch(scriptURL, { method: 'POST', body: fd })
        .then(r => r.text())
        .then(t => {
            if (t.includes("Erro")) {
                showToast("Erro ao excluir: " + t, 'error');
            } else {
                showToast('✔ Relatório excluído com sucesso!', 'success');
            }
            carregarRegistrosHistorico();
        })
        .catch(() => {
            showToast("Falha de conexão ao tentar excluir.", 'error');
            carregarRegistrosHistorico();
        });
});

// =========================================================================
// FLUXO DO FORMULÁRIO E MODO EDIÇÃO
// =========================================================================
function abrirNovoRegistro() {
    resetarFormulario();
    mudarTela('formulario');
}

function cancelarEdicao() {
    resetarFormulario();
    mudarTela('painel');
}

// Controle do campo "Outro" em Motivação
document.querySelectorAll('input[name="grupoMotivo"]').forEach(r => {
    r.addEventListener('change', function () {
        const inputOutro = document.getElementById('inputOutroMotivo');
        if (document.getElementById('radioOutroMotivo').checked) {
            inputOutro.style.display = 'block';
            inputOutro.focus();
        } else {
            inputOutro.style.display = 'none';
            inputOutro.value = '';
        }
    });
});

function iniciarEdicao(codigo) {
    showLoader('Buscando dados completos da inspeção...');

    fetch(`${scriptURL}?action=obterRegistro&codigo=${codigo}`)
        .then(r => r.json())
        .then(data => {
            hideLoader();
            if (!data.sucesso || !data.registro) {
                showToast("Erro ao buscar dados para edição.", "error");
                return;
            }

            const reg = data.registro;

            document.getElementById('nomeCliente').value = reg.nomeCliente || '';
            document.getElementById('endereco').value = reg.endereco || '';

            // Data DD/MM/AAAA -> YYYY-MM-DD
            const dataFormatada = formatarDataBR(reg.dataInspecao);
            if (dataFormatada && dataFormatada.includes('/')) {
                const d = dataFormatada.split('/');
                document.getElementById('dataInspecao').value = `${d[2]}-${d[1]}-${d[0]}`;
            }

            // Motivação
            document.querySelectorAll('input[name="grupoMotivo"]').forEach(r => r.checked = false);
            const motivoRadio = document.querySelector(`input[name="grupoMotivo"][value="${reg.motivo}"]`);
            if (motivoRadio) {
                motivoRadio.checked = true;
                document.getElementById('inputOutroMotivo').style.display = 'none';
                document.getElementById('inputOutroMotivo').value = '';
            } else if (reg.motivo) {
                document.getElementById('radioOutroMotivo').checked = true;
                document.getElementById('inputOutroMotivo').value = reg.motivo;
                document.getElementById('inputOutroMotivo').style.display = 'block';
            }

            // 25 Itens do Checklist (it1 a it25)
            for (let n = 1; n <= 25; n++) {
                document.querySelectorAll(`input[name="it${n}"]`).forEach(r => r.checked = false);
                const val = reg.itens ? reg.itens[`it${n}`] : null;
                if (val) {
                    const rb = document.querySelector(`input[name="it${n}"][value="${val}"]`);
                    if (rb) rb.checked = true;
                }
            }

            // Observações dos 5 Blocos (obs_b1 a obs_b5)
            const obs = reg.obsBlocos || {};
            for (let b = 1; b <= 5; b++) {
                const campoObs = document.getElementById(`obs_b${b}`);
                if (campoObs) campoObs.value = obs[`b${b}`] || '';
            }

            // Classificação do Ambiente
            document.querySelectorAll('input[name="statusDeRisco"]').forEach(r => {
                r.checked = Boolean(reg.statusDeRisco && r.value.toUpperCase() === reg.statusDeRisco.toUpperCase());
            });

            document.getElementById('codigoEdit').value = reg.codigo;
            document.getElementById('tituloFormulario').innerHTML = `<span class="material-icons" style="font-size: 20px;">edit</span> Editando Relatório: ${reg.codigo}`;
            document.getElementById('btnTexto').innerText = 'Atualizar Relatório de Não Conformidade';

            document.getElementById('avisoEdicaoFotos').style.display = 'flex';
            document.getElementById('btnCancelarEdicao').style.display = 'flex';

            limparBancoDeFotos();
            mudarTela('formulario');
        })
        .catch(() => {
            hideLoader();
            showToast("Falha de conexão ao buscar dados completos.", "error");
        });
}

function resetarFormulario() {
    document.getElementById('meuFormulario').reset();
    definirDataHoje();
    document.getElementById('codigoEdit').value = '';
    document.getElementById('tituloFormulario').innerText = 'Novo Relatório de Não Conformidade';
    document.getElementById('btnTexto').innerText = 'Gerar Relatório de Não Conformidade';

    document.getElementById('avisoEdicaoFotos').style.display = 'none';
    document.getElementById('btnCancelarEdicao').style.display = 'none';
    document.getElementById('inputOutroMotivo').style.display = 'none';

    limparBancoDeFotos();
}

// =========================================================================
// SISTEMA DE FOTOS POR BLOCO (b1 a b5)
// =========================================================================
function configurarInputsFotos() {
    document.querySelectorAll('.input-foto-bloco').forEach(input => {
        input.addEventListener('change', function (e) {
            const bloco = this.getAttribute('data-bloco');
            adicionarFotos(bloco, e);
        });
    });
}

function limparBancoDeFotos() {
    bancoDeFotos = { b1: [], b2: [], b3: [], b4: [], b5: [] };
    for (let b = 1; b <= 5; b++) {
        atualizarGaleria(`b${b}`);
    }
}

function adicionarFotos(bloco, e) {
    const novas = Array.from(e.target.files);
    if (bancoDeFotos[bloco].length + novas.length > LIMITE_FOTOS_BLOCO) {
        showToast(`Limite de ${LIMITE_FOTOS_BLOCO} fotos neste bloco excedido.`, 'error');
        e.target.value = '';
        return;
    }
    bancoDeFotos[bloco] = bancoDeFotos[bloco].concat(novas);
    e.target.value = '';
    atualizarGaleria(bloco);
}

function removerFoto(bloco, index) {
    bancoDeFotos[bloco].splice(index, 1);
    atualizarGaleria(bloco);
}

function atualizarGaleria(bloco) {
    const ct = document.getElementById(`previewFotos_${bloco}`);
    if (!ct) return;
    ct.innerHTML = '';

    bancoDeFotos[bloco].forEach((arquivo, i) => {
        const div = document.createElement('div');
        div.className = 'preview-item';
        div.innerHTML = `<img src="${URL.createObjectURL(arquivo)}"><button type="button" class="btn-remover-foto" onclick="removerFoto('${bloco}', ${i})"><span class="material-icons" style="font-size:14px;">close</span></button>`;
        ct.appendChild(div);
    });

    const txtCont = document.getElementById(`textoContador_${bloco}`);
    if (txtCont) {
        txtCont.innerText = bancoDeFotos[bloco].length;
        txtCont.style.color = (bancoDeFotos[bloco].length === LIMITE_FOTOS_BLOCO) ? '#ef4444' : '#004481';
    }
}

function compactarImagem(file) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (e) => {
            const img = new Image();
            img.src = e.target.result;
            img.onload = () => {
                const MAX_WIDTH = 1200, MAX_HEIGHT = 1200;
                let w = img.width, h = img.height;
                if (w > h) {
                    if (w > MAX_WIDTH) { h *= MAX_WIDTH / w; w = MAX_WIDTH; }
                } else {
                    if (h > MAX_HEIGHT) { w *= MAX_HEIGHT / h; h = MAX_HEIGHT; }
                }
                const canvas = document.createElement('canvas');
                canvas.width = w; canvas.height = h;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);
                resolve({ nome: file.name, dadosBase64: canvas.toDataURL('image/jpeg', 0.7) });
            };
        };
    });
}

// =========================================================================
// SUBMIT E VALIDAÇÃO DO FORMULÁRIO
// =========================================================================
const form = document.getElementById('meuFormulario');
const btnEnviar = document.getElementById('btnEnviar');
const btnTexto = document.getElementById('btnTexto');

function resetarBotao() {
    btnEnviar.disabled = false;
    btnTexto.innerText = document.getElementById('codigoEdit').value === ''
        ? 'Gerar Relatório de Não Conformidade'
        : 'Atualizar Relatório de Não Conformidade';
}

form.addEventListener('submit', async e => {
    e.preventDefault();

    // Validação da Motivação
    const motivoSel = document.querySelector('input[name="grupoMotivo"]:checked');
    if (!motivoSel) {
        showToast('Selecione a Motivação da inspeção.', 'error');
        return;
    }
    let valorMotivo = motivoSel.value;
    if (valorMotivo === 'Outro') {
        valorMotivo = document.getElementById('inputOutroMotivo').value.trim();
        if (!valorMotivo) {
            showToast('Especifique o texto da motivação em "Outro".', 'error');
            return;
        }
    }
    document.getElementById('motivoFinal').value = valorMotivo;

    // Validação da Classificação do Ambiente
    const statusSel = document.querySelector('input[name="statusDeRisco"]:checked');
    if (!statusSel) {
        showToast('Selecione a Classificação do Ambiente.', 'error');
        return;
    }

    btnEnviar.disabled = true;
    document.getElementById('btnCancelarEdicao').style.pointerEvents = 'none';

    showLoader(document.getElementById('codigoEdit').value === ''
        ? 'Compactando imagens e gerando PDF...'
        : 'Atualizando dados e gerando novo PDF...');

    // Compacta as imagens separadas nos 5 blocos
    const fotosBlocosCompactadas = { b1: [], b2: [], b3: [], b4: [], b5: [] };
    let totalFotos = 0;

    for (let b = 1; b <= 5; b++) {
        const chave = `b${b}`;
        const lista = bancoDeFotos[chave];
        for (let i = 0; i < lista.length; i++) {
            fotosBlocosCompactadas[chave].push(await compactarImagem(lista[i]));
            totalFotos++;
        }
    }

    // Coleta as observações dos 5 blocos
    const obsBlocos = {};
    for (let b = 1; b <= 5; b++) {
        const chave = `b${b}`;
        const el = document.getElementById(`obs_${chave}`);
        obsBlocos[chave] = el ? el.value.trim() : '';
    }

    const fd = new FormData(form);
    fd.append('obsBlocos', JSON.stringify(obsBlocos));
    if (totalFotos > 0) {
        fd.append('fotosBlocos', JSON.stringify(fotosBlocosCompactadas));
    }

    fetch(scriptURL, { method: 'POST', body: fd })
        .then(r => r.text())
        .then(t => {
            document.getElementById('btnCancelarEdicao').style.pointerEvents = 'auto';
            if (t.includes("Erro")) {
                showToast(t, 'error');
                resetarBotao();
            } else {
                resetarFormulario();
                resetarBotao();
                mudarTela('painel');
                showToast('✔ Relatório salvo e PDF gerado com sucesso!', 'success');
            }
        })
        .catch(() => {
            document.getElementById('btnCancelarEdicao').style.pointerEvents = 'auto';
            showToast('Erro de conexão com o sistema.', 'error');
            resetarBotao();
        })
        .finally(() => hideLoader());
});
