//Extraindo as variáveis dos três inputs que serão utilizados e do botão
let input_altura = document.getElementById('input_altura')
let input_peso = document.getElementById('input_peso')
let input_imc = document.getElementById('input_imc')
let bt_calcular = document.getElementById('bt_calcular')

//Adicionando evento ao botão
bt_calcular.addEventListener('click', function(){
    //Realizando operações do IMC
    let quadrado_altura = (input_altura.value * input_altura.value);
    quadrado_altura /= 10000;
    let valor_imc = (input_peso.value/quadrado_altura);
    //Mostrando valor do IMC no campo do último input
    input_imc.value = valor_imc;
})