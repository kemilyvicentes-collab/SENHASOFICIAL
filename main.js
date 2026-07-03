const campoSenha = document.getElementById("campoSenha");

const btnCopiar = document.getElementById("copiar");
const btnGerar = document.getElementById("gerar");

const btnMais = document.getElementById("mais");
const btnMenos = document.getElementById("menos");

const valor = document.getElementById("valor");

const chkMaiusculas = document.getElementById("maiusculas");
const chkMinusculas = document.getElementById("minusculas");
const chkNumeros = document.getElementById("numeros");
const chkSimbolos = document.getElementById("simbolos");

const barra = document.getElementById("barraForca");
const textoForca = document.getElementById("textoForca");

const letrasMaiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz";

const numeros = "0123456789";

const simbolos = "!@#$%&*()_+-=[]{}<>?/|";

let tamanho = 12;

function numeroSeguro(max) {

    const array = new Uint32Array(1);

    crypto.getRandomValues(array);

    return array[0] % max;

}

function gerarSenha() {

    let caracteres = "";

    if (chkMaiusculas.checked)
        caracteres += letrasMaiusculas;

    if (chkMinusculas.checked)
        caracteres += letrasMinusculas;

    if (chkNumeros.checked)
        caracteres += numeros;

    if (chkSimbolos.checked)
        caracteres += simbolos;

    if (caracteres.length === 0) {

        campoSenha.value = "Selecione uma opção.";

        atualizarForca("");

        return;

    }

    let senha = "";

    for (let i = 0; i < tamanho; i++) {

        senha += caracteres[numeroSeguro(caracteres.length)];

    }

    campoSenha.value = senha;

    atualizarForca(senha);

}

function atualizarForca(senha) {

    let pontos = 0;

    if (senha.length >= 8)
        pontos++;

    if (senha.length >= 12)
        pontos++;

    if (chkMaiusculas.checked)
        pontos++;

    if (chkMinusculas.checked)
        pontos++;

    if (chkNumeros.checked)
        pontos++;

    if (chkSimbolos.checked)
        pontos += 2;

    if (pontos <= 3) {

        barra.style.width = "30%";
        barra.style.background = "#ff5b6f";

        textoForca.textContent = "Fraca";

    }

    else if (pontos <= 6) {

        barra.style.width = "65%";
        barra.style.background = "#ffca4d";

        textoForca.textContent = "Média";

    }

    else {

        barra.style.width = "100%";
        barra.style.background = "#41d36b";

        textoForca.textContent = "Forte";

    }

}

btnMais.addEventListener("click", () => {

    if (tamanho < 64) {

        tamanho++;

        valor.textContent = tamanho;

        gerarSenha();

    }

});

btnMenos.addEventListener("click", () => {

    if (tamanho > 4) {

        tamanho--;

        valor.textContent = tamanho;

        gerarSenha();

    }

});

btnCopiar.addEventListener("click", async () => {

    if (campoSenha.value === "")
        return;

    try {

        await navigator.clipboard.writeText(campoSenha.value);

        const icone = btnCopiar.innerHTML;

        btnCopiar.innerHTML =
            '<i class="fa-solid fa-check"></i>';

        setTimeout(() => {

            btnCopiar.innerHTML = icone;

        }, 1800);

    }

    catch {

        alert("Não foi possível copiar.");

    }

});

btnGerar.addEventListener("click", gerarSenha);

[
    chkMaiusculas,
    chkMinusculas,
    chkNumeros,
    chkSimbolos
].forEach(opcao => {

    opcao.addEventListener("change", gerarSenha);

});

gerarSenha();