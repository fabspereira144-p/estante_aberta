document.addEventListener('DOMContentLoaded', () => {
    //Essa função é responsável por alternar a visibilidade do menu dropdown de categorias quando o botão é clicado.
    const btnDropdown = document.querySelector('#btn-dropdown-categorias');
    const menuDropdown = document.querySelector('#menu-dropdown-categorias');

    if (btnDropdown && menuDropdown) {
        btnDropdown.addEventListener('click', (evento) => {
            evento.stopPropagation();
            menuDropdown.classList.toggle('aberto');
        });

        document.addEventListener('click', (evento) => {
            if (!menuDropdown.contains(evento.target) && evento.target !== btnDropdown) {
                menuDropdown.classList.remove('aberto');
            }
        });
    }

    //Adiciona um evento de clique a cada botão de favoritar. Quando clicado, ele alterna a classe 'favoritado' no card do livro correspondente e atualiza o texto do botão.
    const botoesFavoritar = document.querySelectorAll('.btn-favoritar');

    botoesFavoritar.forEach((botao) => {
        botao.addEventListener('click', () => {
            const card = botao.closest('.card-livro');
            if (!card) return;

            const favoritado = card.classList.toggle('favoritado');
            botao.textContent = favoritado ? 'Salvo na Lista de Leitura' : 'Salvar para Ler';
        });
    });

    const formCadastro = document.querySelector('#form-cadastro-leitor');

    if (formCadastro) {
        //Desativa a validação nativa do navegador (required, minlength, type="email"),
        //senão ele bloqueia o envio antes do evento 'submit' e as mensagens abaixo nunca aparecem.
        formCadastro.noValidate = true;

        //Marca quando o reset é feito pelo próprio código (após cadastro com sucesso),
        //para não abrir o confirm() nem esconder a mensagem de sucesso.
        let resetAutomatico = false;

        //Adiciona um evento de reset ao formulário de cadastro de leitor. Quando o formulário é resetado, exibe uma confirmação antes de limpar os dados.
        formCadastro.addEventListener('reset', (evento) => {
            if (resetAutomatico) return;

            const confirmarLimpeza = confirm(
                'Deseja realmente limpar todos os dados preenchidos no formulário?'
            );

            if (!confirmarLimpeza) {
                evento.preventDefault();
                return;
            }

            limparMensagensErro(formCadastro);
            const boxSucesso = document.querySelector('#mensagem-sucesso');
            if (boxSucesso) boxSucesso.classList.remove('visivel');
        });

        //Adiciona um evento de submit ao formulário de cadastro de leitor. Quando o formulário é enviado, ele valida os campos e exibe mensagens de erro ou sucesso conforme necessário.
        formCadastro.addEventListener('submit', (evento) => {
            evento.preventDefault();
            limparMensagensErro(formCadastro);

            const inputNome = document.querySelector('#nome');
            const inputEmail = document.querySelector('#email');
            const inputTelefone = document.querySelector('#telefone');
            const inputSenha = document.querySelector('#senha');
            const inputConfirmarSenha = document.querySelector('#confirmar-senha');
            const selectFrequencia = document.querySelector('#frequencia');
            const radiosTurno = document.querySelectorAll('input[name="turno-leitura"]');
            const textareaBio = document.querySelector('#bio');
            const boxSucesso = document.querySelector('#mensagem-sucesso');

            //Esconde a mensagem de sucesso de um envio anterior
            if (boxSucesso) boxSucesso.classList.remove('visivel');

            let formularioValido = true;

            const nomeValor = inputNome.value.trim();
            if (nomeValor.length < 3) {
                exibirErro(inputNome, 'erro-nome', 'Informe seu nome completo (mínimo de 3 caracteres).');
                formularioValido = false;
            }

            const emailValor = inputEmail.value.trim();
            if (!emailValor.includes('@') || emailValor.startsWith('@') || emailValor.endsWith('@')) {
                exibirErro(inputEmail, 'erro-email', 'Digite um endereço de e-mail válido contendo @.');
                formularioValido = false;
            }

            const telefoneApenasDigitos = inputTelefone.value.trim().replace(/\D/g, '');
            if (telefoneApenasDigitos.length < 10) {
                exibirErro(inputTelefone, 'erro-telefone', 'Informe um telefone válido com DDD (mínimo 10 dígitos).');
                formularioValido = false;
            }

            const senhaValor = inputSenha.value.trim();
            if (senhaValor.length < 6) {
                exibirErro(inputSenha, 'erro-senha', 'A senha deve ter pelo menos 6 caracteres.');
                formularioValido = false;
            }

            const confirmarValor = inputConfirmarSenha.value.trim();
            if (confirmarValor === '' || confirmarValor !== senhaValor) {
                exibirErro(inputConfirmarSenha, 'erro-confirmar-senha', 'As senhas digitadas não conferem.');
                formularioValido = false;
            }

            if (selectFrequencia.value.trim() === '') {
                exibirErro(selectFrequencia, 'erro-frequencia', 'Selecione sua frequência de leitura.');
                formularioValido = false;
            }

            let turnoSelecionado = false;
            radiosTurno.forEach((radio) => {
                if (radio.checked) turnoSelecionado = true;
            });
            if (!turnoSelecionado) {
                const spanErroTurno = document.querySelector('#erro-turno');
                if (spanErroTurno) spanErroTurno.textContent = 'Escolha um período preferido para leitura.';
                formularioValido = false;
            }

            const bioValor = textareaBio.value.trim();
            if (bioValor.length < 10) {
                exibirErro(textareaBio, 'erro-bio', 'Escreva pelo menos 10 caracteres sobre seus interesses.');
                formularioValido = false;
            }

            if (formularioValido && boxSucesso) {
                // Limpa o formulário sem pedir confirmação e só depois mostra a mensagem
                resetAutomatico = true;
                formCadastro.reset();
                resetAutomatico = false;

                boxSucesso.textContent = `Cadastro concluído com sucesso, ${nomeValor}! Sua ficha de leitor foi registrada.`;
                boxSucesso.classList.add('visivel');
            }
        });
    }
});

function exibirErro(campo, idSpanErro, mensagem) {
    campo.classList.add('campo-invalido');
    const span = document.querySelector(`#${idSpanErro}`);
    if (span) {
        span.textContent = mensagem;
    }
}

function limparMensagensErro(formulario) {
    const camposInvalidos = formulario.querySelectorAll('.campo-invalido');
    camposInvalidos.forEach((campo) => campo.classList.remove('campo-invalido'));

    const spansErro = formulario.querySelectorAll('.mensagem-erro');
    spansErro.forEach((span) => {
        span.textContent = '';
    });
}
