// VERIFICAR CAMPOS

function verificarCamposObrigatorios(idsDosCampos) {
    for (let i = 0; i < idsDosCampos.length; i++) {
        let elemento = document.getElementById(idsDosCampos[i]);
        
        if (!elemento || elemento.value.trim() === "") {
            alert("⚠️ Atenção: Por favor, preencha todos os campos obrigatórios antes de salvar!");
            elemento.focus(); 
            elemento.style.border = "2px solid #e50914";
            return false; 
        } else {
            elemento.style.border = ""; 
        }
    }
    return true; 
}


// LOCAL STORAGE
function salvar(chave, dados) {
    localStorage.setItem(chave, JSON.stringify(dados));
}

function obter(chave) {
    return JSON.parse(localStorage.getItem(chave)) || [];
}

// FILMES 
function salvarFilme() {

    const camposFilme = ['titulo', 'genero', 'descricao', 'classificacao', 'duracao', 'estreia'];

    if (!verificarCamposObrigatorios(camposFilme)) return;

    let filmes = obter('filmes');

    let filme = {
        titulo: document.getElementById('titulo').value,
        genero: document.getElementById('genero').value,
        descricao: document.getElementById('descricao').value,
        classificacao: document.getElementById('classificacao').value,
        duracao: document.getElementById('duracao').value,
        estreia: document.getElementById('estreia').value
    };

    filmes.push(filme);
    salvar('filmes', filmes);

    alert("Filme salvo!");
}

// SALAS 
function salvarSala() {

    const camposSala = ['nomeSala', 'capacidade', 'tipoSala'];
    if (!verificarCamposObrigatorios(camposSala)) return;

    let salas = obter('salas');

    let sala = {
        nome: document.getElementById('nomeSala').value,
        capacidade: document.getElementById('capacidade').value,
        tipo: document.getElementById('tipoSala').value
    };

    salas.push(sala);
    salvar('salas', salas);

    alert("Sala salva!");
}

// SELECT 
function carregarSelectsSessao() {
    let filmes = obter('filmes');
    let salas = obter('salas');

    let selectFilme = document.getElementById('filme');
    let selectSala = document.getElementById('sala');

    if (!selectFilme || !selectSala) return;

    selectFilme.innerHTML = '<option value="">Selecione o Filme</option>';
    filmes.forEach((f, i) => {
        selectFilme.innerHTML += `<option value="${i}">${f.titulo}</option>`;
    });

    selectSala.innerHTML = '<option value="">Selecione a Sala</option>';
    salas.forEach((s, i) => {
        selectSala.innerHTML += `<option value="${i}">${s.nome}</option>`;
    });
}

// SESSÕES
function salvarSessao() {

    const camposSessao = ['filme', 'sala', 'data', 'preco', 'idioma', 'formato'];
    if (!verificarCamposObrigatorios(camposSessao)) return;

    let sessoes = obter('sessoes');

    let sessao = {
        filme: document.getElementById('filme').value,
        sala: document.getElementById('sala').value,
        data: document.getElementById('data').value,
        preco: document.getElementById('preco').value,
        idioma: document.getElementById('idioma').value,
        formato: document.getElementById('formato').value
    };

    sessoes.push(sessao);
    salvar('sessoes', sessoes);

    alert("Sessão salva!");
}

// LISTAGEM
function listarSessoes() {
    let sessoes = obter('sessoes');
    let filmes = obter('filmes');
    let salas = obter('salas');

    let tabela = document.getElementById('lista');
    if (!tabela) return;

    tabela.innerHTML = "";

    sessoes.forEach((s, i) => {
        tabela.innerHTML += `
        <tr>
            <td>${filmes[s.filme]?.titulo || '-'}</td>
            <td>${salas[s.sala]?.nome || '-'}</td>
            <td>${new Date(s.data).toLocaleString()}</td>
            <td>R$ ${parseFloat(s.preco).toFixed(2)}</td>
            <td>
                <a href="venda-ingressos.html?sessao=${i}" class="btn btn-success">
                    Comprar
                </a>
            </td>
        </tr>`;
    });
}

// VENDAS
function carregarSessoesVenda() {
    let sessoes = obter('sessoes');
    let filmes = obter('filmes');

    let select = document.getElementById('sessao');
    if (!select) return;

    select.innerHTML = '<option value="">Selecione</option>';

    sessoes.forEach((s, i) => {
        select.innerHTML += `<option value="${i}">
            ${filmes[s.filme]?.titulo} - ${s.data}
        </option>`;
    });
}

// INGRESSO
function salvarIngresso() {

    const camposIngresso = ['sessao', 'nome', 'cpf', 'assento', 'pagamento'];
    if (!verificarCamposObrigatorios(camposIngresso)) return;

    let inputCpf = document.getElementById('cpf');
    let inputAssento = document.getElementById('assento');

    // 3. Verifica o CPF
    if (!isCpfValido(inputCpf.value)) {
        alert("⚠️ ERRO: O CPF digitado é inválido ou não existe. Verifique os números.");
        inputCpf.focus();
        inputCpf.style.border = "2px solid #e50914"; 
        return; 
    } else {
        inputCpf.style.border = ""; 
    }

    // 4. Verifica o formato do Assento
    if (!isAssentoValido(inputAssento.value)) {
        alert("⚠️ ERRO: Formato de assento inválido. Use uma Letra e um Número (Exemplos válidos: A1, B12, J5).");
        inputAssento.focus();
        inputAssento.style.border = "2px solid #e50914";
        return; 
    } else {
        inputAssento.style.border = "";
        inputAssento.value = inputAssento.value.toUpperCase(); 
    }

    let ingressos = obter('ingressos');

    let ingresso = {
        sessao: document.getElementById('sessao').value,
        nome: document.getElementById('nome').value,
        cpf: document.getElementById('cpf').value,
        assento: document.getElementById('assento').value,
        pagamento: document.getElementById('pagamento').value
    };

    ingressos.push(ingresso);
    salvar('ingressos', ingressos);

    alert("Compra realizada!");
}

// VERIFICAR CPF
function isCpfValido(cpf) {
    // Remove tudo que não for número (pontos, traços, espaços)
    cpf = cpf.replace(/[^\d]+/g, '');

    // Verifica se tem 11 dígitos ou se é uma sequência repetida (ex: 111.111.111-11)
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
        return false;
    }

    let soma = 0;
    let resto;

    // Validação do primeiro dígito verificador
    for (let i = 1; i <= 9; i++) {
        soma = soma + parseInt(cpf.substring(i - 1, i)) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if ((resto === 10) || (resto === 11)) resto = 0;
    if (resto !== parseInt(cpf.substring(9, 10))) return false;

    soma = 0;
    // Validação do segundo dígito verificador
    for (let i = 1; i <= 10; i++) {
        soma = soma + parseInt(cpf.substring(i - 1, i)) * (12 - i);
    }
    resto = (soma * 10) % 11;
    if ((resto === 10) || (resto === 11)) resto = 0;
    if (resto !== parseInt(cpf.substring(10, 11))) return false;

    return true; // Se passar por tudo, o CPF é verdadeiro!
}

// VALIDADOR DE ASSENTO
function isAssentoValido(assento) {
    // Regra: Exatamente 1 letra (de A até Z, maiúscula ou minúscula) seguida de 1 ou 2 números (ex: A1, h12, M99)
    const regraPadraoCinema = /^[a-zA-Z]{1}[0-9]{1,2}$/;
    
    // .test() retorna true se bater com a regra, e false se estiver fora do padrão
    return regraPadraoCinema.test(assento.trim());
}

// INIT
window.onload = function () {
    carregarSelectsSessao();
    listarSessoes();
    carregarSessoesVenda();
};