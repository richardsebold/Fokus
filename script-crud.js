const btnAdicionarTarefa = document.querySelector('.app__button--add-task');
const formAdiconarTarefa = document.querySelector('.app__form-add-task');
const textArea = document.querySelector('.app__form-add-task-textarea');

btnAdicionarTarefa.addEventListener('click', function() {
    formAdiconarTarefa.classList.toggle('hidden');
})

formAdiconarTarefa.addEventListener('submit', (event) => {
    event.preventDefault();
    const tarefa = textArea.value.trim();

})