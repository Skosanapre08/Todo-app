const API_URL = 'http://localhost:3000/todos';

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

async function fetchTodos() {
  const res = await fetch(API_URL);
  const todos = await res.json();
  todoList.innerHTML = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.textContent = todo.task;
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.onclick = async () => {
      await fetch(`${API_URL}/${todo.id}`, { method: 'DELETE' });
      fetchTodos();
    };
    li.appendChild(delBtn);
    todoList.appendChild(li);
  });
}

addBtn.addEventListener('click', async () => {
  const task = taskInput.value.trim();
  if (!task) return alert('Enter a task!');
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ task })
  });
  taskInput.value = '';
  fetchTodos();
});

fetchTodos();