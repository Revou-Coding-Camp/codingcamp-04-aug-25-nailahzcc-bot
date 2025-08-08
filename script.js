document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskInput');
    const dueDateInput = document.getElementById('dueDateInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const filterInput = document.getElementById('filterInput');
    const searchBtn = document.getElementById('searchBtn');
    const deleteAllBtn = document.getElementById('deleteAllBtn');
    const themeColorInput = document.getElementById('theme-color');
    const themeToggle = document.getElementById('theme-toggle');

    // Fungsi untuk menyimpan tugas ke localStorage
    function saveTasksToLocalStorage() {
        const tasks = [];
        taskList.querySelectorAll('li:not(.no-task)').forEach(taskItem => {
            tasks.push({
                text: taskItem.querySelector('.task-text').textContent,
                dueDate: taskItem.querySelector('.due-date').textContent,
                completed: taskItem.classList.contains('completed')
            });
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Fungsi untuk memuat tugas dari localStorage
    function loadTasksFromLocalStorage() {
        const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks.forEach(task => {
            addTaskToList(task.text, task.dueDate, task.completed);
        });
        updateTaskListDisplay();
    }

    // Fungsi untuk membuat elemen tugas baru
    function addTaskToList(taskText, dueDate, completed = false) {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span class="task-text">${taskText}</span>
            <span class="due-date">${dueDate}</span>
            <span class="status">${completed ? 'Selesai' : 'Belum Selesai'}</span>
            <button class="delete-btn"><i class="fas fa-trash"></i></button>
        `;

        if (completed) {
            listItem.classList.add('completed');
        }

        listItem.querySelector('.delete-btn').addEventListener('click', function() {
            listItem.remove();
            saveTasksToLocalStorage();
            updateTaskListDisplay();
        });

        listItem.addEventListener('click', function(event) {
            if (event.target !== this.querySelector('.delete-btn')) {
                listItem.classList.toggle('completed');
                const statusSpan = listItem.querySelector('.status');
                statusSpan.textContent = listItem.classList.contains('completed') ? 'Selesai' : 'Belum Selesai';
                saveTasksToLocalStorage();
            }
        });

        taskList.appendChild(listItem);
    }

    // Fungsi untuk menambahkan tugas
    function addTask() {
        const taskText = taskInput.value.trim();
        const dueDate = dueDateInput.value;

        if (taskText !== '') {
            addTaskToList(taskText, dueDate);
            taskInput.value = '';
            dueDateInput.value = '';
            saveTasksToLocalStorage();
            updateTaskListDisplay();
        }
    }

    // Fungsi untuk memfilter tugas
    function filterTasks() {
        const filterTerm = filterInput.value.toLowerCase();
        const listItems = taskList.querySelectorAll('li:not(.no-task)');

        listItems.forEach(item => {
            const taskText = item.querySelector('.task-text').textContent.toLowerCase();
            if (taskText.includes(filterTerm)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    }

    // Fungsi untuk memperbarui tampilan daftar tugas
    function updateTaskListDisplay() {
        const listItems = taskList.querySelectorAll('li:not(.no-task)');
        if (listItems.length === 0) {
            taskList.innerHTML = '<li class="no-task">Tidak ada tugas ditemukan</li>';
        } else {
            const noTaskItem = taskList.querySelector('.no-task');
            if (noTaskItem) {
                noTaskItem.remove();
            }
        }
    }

    // Event listeners
    addTaskBtn.addEventListener('click', addTask);
    searchBtn.addEventListener('click', filterTasks);
    filterInput.addEventListener('input', filterTasks);

    deleteAllBtn.addEventListener('click', function() {
        taskList.innerHTML = '<li class="no-task">Tidak ada tugas ditemukan</li>';
        localStorage.removeItem('tasks');
        updateTaskListDisplay();
    });

    themeColorInput.addEventListener('input', function(event) {
        document.documentElement.style.setProperty('--primary-color', event.target.value);
        localStorage.setItem('themeColor', event.target.value);
    });

    themeToggle.addEventListener('change', function() {
        const theme = this.checked ? 'dark' : '';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    });

    // Load saved theme and color
    const savedTheme = localStorage.getItem('theme') || '';
    const savedThemeColor = localStorage.getItem('themeColor') || '#3498db';

    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        themeToggle.checked = savedTheme === 'dark';
    }

    document.documentElement.style.setProperty('--primary-color', savedThemeColor);
    themeColorInput.value = savedThemeColor;

    // Initial task list update and load tasks
    updateTaskListDisplay();
    loadTasksFromLocalStorage();
});