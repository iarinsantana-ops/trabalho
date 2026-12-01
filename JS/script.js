// Banco de dados local (localStorage)
let boletim = JSON.parse(localStorage.getItem('boletim')) || [];
let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [
    {
        id: 1,
        nome: 'Professor Admin',
        email: 'admin@escola.com',
        senha: 'admin123',
        perfil: 'professor'
    }
];
let usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado')) || null;

localStorage.setItem('usuarios', JSON.stringify(usuarios));

// Elementos das telas
const telaAuth = document.getElementById('tela-auth');
const telaSistema = document.getElementById('tela-sistema');
const infoUsuario = document.getElementById('info-usuario');
const areaProfessor = document.getElementById('area-professor');
const colAcao = document.getElementById('col-acao');
const tabelaCorpo = document.getElementById('tabela-corpo');
const msgVazio = document.getElementById('msg-vazio');
const listaAlunosDatalist = document.getElementById('lista-alunos');

// Formulários e botões
const formLogin = document.getElementById('form-login');
const formCadastro = document.getElementById('form-cadastro');
const formNotas = document.getElementById('form-notas');
const btnSair = document.getElementById('btn-sair');

// --- MOSTRAR / OCULTAR SENHA ---

document.querySelectorAll('.toggle-senha').forEach((botao) => {
    botao.addEventListener('click', () => {
        const input = document.getElementById(botao.dataset.target);
        const estaOculta = input.type === 'password';
        input.type = estaOculta ? 'text' : 'password';
        botao.textContent = estaOculta ? '🙈' : '👁️';
    });
});

function ocultarSenhas() {
    document.querySelectorAll('.toggle-senha').forEach((botao) => {
        document.getElementById(botao.dataset.target).type = 'password';
        botao.textContent = '👁️';
    });
}

// --- CONTROLE DE AUTENTICAÇÃO ---

function atualizarInterface() {
    if (!usuarioLogado) {
        telaAuth.hidden = false;
        telaSistema.hidden = true;
        return;
    }

    telaAuth.hidden = true;
    telaSistema.hidden = false;

    const ehProfessor = usuarioLogado.perfil === 'professor';
    const tituloPerfil = ehProfessor ? 'Professor (Admin)' : 'Aluno';
    infoUsuario.textContent = `Olá, ${usuarioLogado.nome} — ${tituloPerfil}`;

    areaProfessor.hidden = !ehProfessor;
    colAcao.hidden = !ehProfessor;

    if (ehProfessor) {
        atualizarSugestoesAlunos();
    }

    renderizarTabela();
}

function atualizarSugestoesAlunos() {
    listaAlunosDatalist.innerHTML = '';
    const alunosCadastrados = usuarios.filter(u => u.perfil === 'aluno');

    alunosCadastrados.forEach(aluno => {
        const option = document.createElement('option');
        option.value = aluno.nome;
        listaAlunosDatalist.appendChild(option);
    });
}

formCadastro.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nome = document.getElementById('cad-nome').value.trim();
    const email = document.getElementById('cad-email').value.trim().toLowerCase();
    const senha = document.getElementById('cad-senha').value;
    const perfil = document.getElementById('cad-perfil').value;

    const emailJaExiste = usuarios.some(u => u.email === email);
    if (emailJaExiste) {
        alert('Este e-mail já está cadastrado!');
        return;
    }

    const novoUsuario = {
        id: Date.now(),
        nome,
        email,
        senha,
        perfil
    };

    usuarios.push(novoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    usuarioLogado = novoUsuario;
    localStorage.setItem('usuarioLogado', JSON.stringify(usuarioLogado));

    formCadastro.reset();
    ocultarSenhas();
    atualizarInterface();
});

formLogin.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const senha = document.getElementById('login-senha').value;

    const usuarioEncontrado = usuarios.find(u => u.email === email && u.senha === senha);

    if (!usuarioEncontrado) {
        alert('E-mail ou senha incorretos.');
        return;
    }

    usuarioLogado = usuarioEncontrado;
    localStorage.setItem('usuarioLogado', JSON.stringify(usuarioLogado));

    formLogin.reset();
    ocultarSenhas();
    atualizarInterface();
});

btnSair.addEventListener('click', () => {
    usuarioLogado = null;
    localStorage.removeItem('usuarioLogado');
    atualizarInterface();
});

// --- CONTROLE DE NOTAS ---

function calcularStatus(media) {
    if (media >= 7) return 'Aprovado';
    if (media >= 5) return 'Recuperação';
    return 'Reprovado';
}

function renderizarTabela() {
    localStorage.setItem('boletim', JSON.stringify(boletim));
    tabelaCorpo.innerHTML = '';

    const ehProfessor = usuarioLogado.perfil === 'professor';

    const notasFiltradas = ehProfessor
        ? boletim
        : boletim.filter(item => item.aluno.trim().toLowerCase() === usuarioLogado.nome.trim().toLowerCase());

    msgVazio.hidden = notasFiltradas.length > 0;

    notasFiltradas.forEach((item) => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${item.aluno}</td>
            <td>${item.disciplina}</td>
            <td>${item.turma}</td>
            <td>${item.nota1.toFixed(1)}</td>
            <td>${item.nota2.toFixed(1)}</td>
            <td><strong>${item.media.toFixed(1)}</strong></td>
            <td>${item.status}</td>
            ${ehProfessor ? `
                <td>
                    <button class="outline secondary" onclick="excluirRegistro(${item.id})">Excluir</button>
                </td>
            ` : ''}
        `;
        tabelaCorpo.appendChild(linha);
    });
}

formNotas.addEventListener('submit', (evento) => {
    evento.preventDefault();

    if (usuarioLogado?.perfil !== 'professor') return;

    const aluno = document.getElementById('aluno').value.trim();
    const disciplina = document.getElementById('disciplina').value.trim();
    const turma = document.getElementById('turma').value.trim();
    const nota1 = parseFloat(document.getElementById('nota1').value);
    const nota2 = parseFloat(document.getElementById('nota2').value);

    const media = (nota1 + nota2) / 2;
    const status = calcularStatus(media);

    boletim.push({
        id: Date.now(),
        aluno,
        disciplina,
        turma,
        nota1,
        nota2,
        media,
        status
    });

    renderizarTabela();
    formNotas.reset();
});

function excluirRegistro(id) {
    if (usuarioLogado?.perfil !== 'professor') return;

    boletim = boletim.filter(item => item.id !== id);
    renderizarTabela();
}

atualizarInterface();