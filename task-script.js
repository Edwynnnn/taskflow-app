const form = document.getElementById('task-form'); 
const input = document.getElementById('task-input'); 
const list = document.getElementById('task-list'); 
const toggle = document.getElementById('theme-toggle');

form.addEventListener('submit', e => { 
    e.preventDefault(); 
    if (input.value.trim() === '') return; 
    const task = document.createElement('li'); 
    task.innerHTML = `
    <span>${input.value}</span> 
    <span class="task-btns"> 
    <button onclick="this.parentElement.parentElement.remove()">🗑</button> 
    </span>
    `; 
    list.appendChild(task);
    input.value = ''; 
});

toggle.addEventListener('click', () => { 
    document.body.classList.toggle('dark');
});
