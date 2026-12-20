//variables
const Input = document.getElementById('Input');
const Boton = document.getElementById('Btn');
const Lista = document.getElementById('Lista');
const contador = document.getElementById('taskCount');
const limpiar = document.getElementById('clearcompleted');



//agregar una tarea
Boton.addEventListener('click', function() {
const texto = Input.value;
if (texto === '')return;
const li = document.createElement('li');

Lista.appendChild(li);
Input.value = '';

//tarea completada
const check = document.createElement('input');
check.type = 'checkbox';
check.addEventListener('change', function(){
    li.classList.toggle('completada');
    
    if(check.checked) {
        Lista.appendChild(li);
    }
    else{
        Lista.prepend(li);
    }
});
li.appendChild(check);


//texto
const spanTexto = document.createElement('span');
spanTexto.textContent = texto;
li.appendChild(spanTexto);
//elimiar una tarea
const btnBorrar = document.createElement('button');
btnBorrar.textContent = 'X';
btnBorrar.addEventListener('click', function(e){
    e.stopPropagation();
    li.remove();
    actualizarcontador();

});
li.appendChild(btnBorrar);

Lista.appendChild(li);

Input.value = '';

actualizarcontador();

});
//contador de tareas
function actualizarcontador(){
const total = Lista.children.length;
contador.textContent = total + ' Tareas';
}
//limpiar todas las tareas
limpiar.addEventListener('click', function() {
    Lista.innerHTML = '';
    actualizarcontador();
});




