document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.querySelector('.task-input-form');
    const taskInput = document.querySelector('.task-input-form input');
    const taskList = document.querySelector('.task-list');

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        const taskText = taskInput.value.trim();

        if (taskText !== '') {
            addTask(taskText);
            taskInput.value = '';
            taskInput.focus();
        }
    });


    taskList.addEventListener('click', (e) => {
        const target = e.target;

        
        const completeButton = target.closest('.complete-btn');
        const deleteButton = target.closest('.delete-btn');

        if (completeButton) {
            const taskItem = completeButton.closest('.task-item');
            toggleComplete(taskItem);
        }

        if (deleteButton) {
            const taskItem = deleteButton.closest('.task-item');
            deleteTask(taskItem);
        }
    });

    
    
    function addTask(text) {
        const taskItem = document.createElement('li');
        taskItem.classList.add('task-item');

        taskItem.innerHTML = `
            <span class="task-text">${text}</span>
            <div class="task-actions">
                <button class="complete-btn"><i class="fas fa-check"></i></button>
                <button class="delete-btn"><i class="fas fa-trash"></i></button>
            </div>
        `;

        taskList.appendChild(taskItem);
    }

    /**
     * Toggles the 'completed' state of a task item.
     * @param {HTMLElement} taskItem - The task item element to toggle.
     */
    function toggleComplete(taskItem) {
        taskItem.classList.toggle('completed');
    }

   
   
    function deleteTask(taskItem) {
        taskItem.classList.add('deleting'); 
      
        taskItem.addEventListener('animationend', () => {
            taskItem.remove();
        });
    }
});