const taskList = document.getElementById('taskList');
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const li = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.onchange = () => li.classList.toggle('completed', checkbox.checked);

  const span = document.createElement('span');
  span.textContent = text;

  const upBtn = document.createElement('button');
  upBtn.textContent = '↑';
  upBtn.onclick = () => {
    if (li.previousElementSibling) {
      taskList.insertBefore(li, li.previousElementSibling);
    }
  };

  const downBtn = document.createElement('button');
  downBtn.textContent = '↓';
  downBtn.onclick = () => {
    if (li.nextElementSibling) {
      taskList.insertBefore(li.nextElementSibling, li);
    }
  };

  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.onclick = () => li.remove();

  li.append(checkbox, span, upBtn, downBtn, delBtn);
  taskList.appendChild(li);
  taskInput.value = '';
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});