const getEl = id => document.getElementById(id);

const inputs = document.querySelectorAll('input');
const bairroEl = getEl('bairro');
const cepEl = getEl('cep');
const cidadeEl = getEl('cidade');
const estadoEl = getEl('estado');
const logradouroEl = getEl('logradouro');

cepEl.addEventListener('blur', () => {
    const cepInformado = cepEl.value;
    if (cepInformado.length !== 8) return;
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(res => res.json())
        .then(data => {
            if (!data.erro) {
                bairroEl.value = data.bairro;
                cidadeEl.value = data.localidade;
                estadoEl.value = data.estado;
                logradouroEl.value = data.logradouro;
            } else {
                alert('CEP nao encontrado.');
            }
        })
        .catch(error => {
            console.error('Erro ao buscar o CEP: ', error);
        });
});

inputs.forEach(input => {
    input.addEventListener('blur', evt => {
        console.log(evt.target);
        const key = evt.target.id;
        const value = evt.target.value;
        sessionStorage.setItem(key, value);
    });
});

document.addEventListener('DOMContentLoaded', () => {
    inputs.forEach(input => {
        input.value = sessionStorage.getItem(input.id);
    });
});
