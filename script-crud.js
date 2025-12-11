const btnAdicionarTarefa = document.querySelector('.app__button-add-task');
const formAdiconarTarefa = document.querySelector('.app__form-add-task');

btnAdicionarTarefa.addEventListener('click', function() {
    formAdiconarTarefa.classList.toggle('hidden');
})
