function insertToDisplay(data) {    
    document.querySelector('#display').value += data

}
function clearDisplay() {
    document.querySelector('#display').value = ''
}

function back(){
    const display = document.querySelector('#display')
    display.value= display.value.slice(0, -1)  // remove o ultimo caractere
}

function result(){
    const display = document.querySelector('#display')
    try{
        display.value = eval(display.value).toFixed(2)
    }catch{
        display.value = 'Erro'
    }
}
