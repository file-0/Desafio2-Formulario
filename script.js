const campos = {
    telefone: document.getElementById('telefone'),
    email: document.getElementById('email'),
    cpf: document.getElementById('cpf'),
    nascimento: document.getElementById('nascimento')
};

let tentouValidar = false;

// Exibe ou remove mensagens de erro
function mostrarErro(campo, mensagem) {
    const mensagemErro = document.getElementById(`${campo.id}-error`);

    campo.classList.toggle('input-error', Boolean(mensagem));
    campo.setAttribute('aria-invalid', mensagem ? 'true' : 'false');

    mensagemErro.textContent = mensagem;
}

// Validação do telefone
function validarTelefone(valor) {
    if (!/^[\d\s()+.-]+$/.test(valor)) {
        return false;
    }

    const numeros = valor.replace(/\D/g, '');

    return numeros.length === 10 || numeros.length === 11;
}

// Validação do e-mail
function validarEmail(valor) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    return regex.test(valor);
}

// Validação do CPF
function validarCPF(valor) {
    const formatoValido = /^\d{11}$|^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

    if (!formatoValido.test(valor)) {
        return false;
    }

    const cpf = valor.replace(/\D/g, '');

     if (/^(\d)\1{10}$/.test(cpf)) {
        return false;
    }

    // Primeiro dígito verificador
    let soma = 0;

    for (let i = 0; i < 9; i++) {
        soma += Number(cpf[i]) * (10 - i);
    }

    let resto = (soma * 10) % 11;
    let primeiroDigito = resto === 10 ? 0 : resto;

    if (primeiroDigito !== Number(cpf[9])) {
        return false;
    }

    // Segundo dígito verificador
    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(cpf[i]) * (11 - i);
    }

    resto = (soma * 10) % 11;
    let segundoDigito = resto === 10 ? 0 : resto;

    return segundoDigito === Number(cpf[10]);
}

// Validação da data de nascimento
function validarNascimento(valor) {
    if (!valor) return false;

    const [ano, mes, dia] = valor.split('-').map(Number);

    const data = new Date(ano, mes - 1, dia);

    // Confere se a data realmente existe
    const dataValida =
        data.getFullYear() === ano &&
        data.getMonth() === mes - 1 &&
        data.getDate() === dia;

    if (!dataValida) return false;

    // Compara com a data atual
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    return data <= hoje;
}

// Verifica cada campo
function validarCampo(nome) {
    const campo = campos[nome];
    const valor = campo.value.trim();

    let valido = false;
    let mensagem = '';

    switch (nome) {
        case 'telefone':
            valido = validarTelefone(valor);
            mensagem = 'Insira um número de telefone válido.';
            break;

        case 'email':
            valido = validarEmail(valor);
            mensagem = 'Insira um e-mail válido.';
            break;

        case 'cpf':
            valido = validarCPF(valor);
            mensagem = 'Insira um CPF válido.';
            break;

        case 'nascimento':
            valido = validarNascimento(valor);
            mensagem = 'Insira uma data válida e que não seja futura.';
            break;
    }

    mostrarErro(campo, valido ? '' : mensagem);

    return valido;
}

// Validação ao clicar no botão
const formulario = document.getElementById('form-inscricao');

formulario.addEventListener('submit', (event) => {
    event.preventDefault();

    tentouValidar = true;

    const resultados = Object.keys(campos).map(validarCampo);

    const formularioValido = resultados.every(Boolean);

    if (formularioValido) {
        console.log('Todos os campos estão válidos!');
    }
});

// Atualiza a validação enquanto o usuário corrige os campos
Object.keys(campos).forEach(nome => {
    campos[nome].addEventListener('input', () => {
        if (tentouValidar) {
            validarCampo(nome);
        }
    });
});
