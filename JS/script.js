let boletim = JSON.parse(localStorage.getItem('boletim')) || [];

const form = document.getElementById('form-notas');
const tabelaCorpo = document.getElementById('tabela-corpo');

function calcularStatus(media) {
    if (media >= 7) return 'Aprovado';
    if (media >= 5) return 'Recuperação';
    return 'Reprovado';
}

function salvarERenderizar() {
    localStorage.setItem('boletim', JSON.stringify(boletim));
    tabelaCorpo.innerHTML = '';

    boletim.forEach((item) => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${item.aluno}</td>
            <td>${item.disciplina}</td>
            <td>${item.turma}</td>
            <td>${item.nota1.toFixed(1)}</td>
            <td>${item.nota2.toFixed(1)}</td>
            <td><strong>${item.media.toFixed(1)}</strong></td>
            <td>${item.status}</td>
            <td>
                <button class="outline secondary" onclick="excluirRegistro(${item.id})">Excluir</button>
            </td>
        `;
        tabelaCorpo.appendChild(linha);
    });
}

form.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const aluno = document.getElementById('aluno').value;
    const disciplina = document.getElementById('disciplina').value;
    const turma = document.getElementById('turma').value;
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


    salvarERenderizar();
    form.reset();

});

function excluirRegistro(id){
    boletim = boletim.filter(item => item.id !== id);
    salvarERenderizar();
}
salvarERenderizar();