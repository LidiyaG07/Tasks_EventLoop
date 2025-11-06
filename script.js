const btn = document.querySelector('.btn')
const block = document.querySelector('.block')

function taskOne() {
    console.log('Задача 1: нажали на кнопку');

    Promise.resolve().then(() => {
        console.log("Микрозадача 1.1");
    })

    setTimeout(() => {
        block.classList.add('accent')
        console.log('Рендер задача 1.2: закрашен блок');

        taskTwo()
    }, 0)

}

function taskTwo() {
    console.log('Задача 2');

    Promise.resolve().then(() => {
        console.log('Микрозадача 2.1');
    })

    Promise.resolve().then(() => {
        console.log('Микрозадача 2.2');
    })

    taskThree()
}

function taskThree() {

    Promise.resolve().then(() => {
        console.log('Задача 3');
    })

    Promise.resolve().then(() => {
        console.log('Микрозадача 3.1');
    })

    setTimeout(() => {
        const newEl = document.createElement('span')
        newEl.textContent = 'Какой текст в блоке'

        block.appendChild(newEl)
        console.log('Рендер задача 3.2: Добавили текст спан в блок');
    }, 0)
}



