const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const completedCount = document.getElementById("completedCount");
const totalCount = document.getElementById("totalCount");

let tasks = [];

// Render danh sách

const renderTasks = () => {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📋</div>
        <div class="empty-state-text">
          Chưa có công việc nào. Hãy thêm công việc mới!
        </div>
      </div>
    `;
  }

  tasks.forEach((task) => {
    const div = document.createElement("div");
    div.className = "task-item";
    div.dataset.id = task.id;

    if (task.completed) div.classList.add("completed");

    div.innerHTML = `
      <input type="checkbox" class="task-checkbox" ${
        task.completed ? "checked" : ""
      }>
      <span class="task-text">${task.text}</span>

      <div class="task-actions">
        <button class="btn-edit">✏️ Sửa</button>
        <button class="btn-delete">🗑️ Xóa</button>
      </div>
    `;

    /* checkbox hoàn thành */

    div.querySelector(".task-checkbox").addEventListener("change", () => {
      task.completed = !task.completed;
      renderTasks();
    });

    /* xóa */

    div.querySelector(".btn-delete").addEventListener("click", () => {
      const confirmDelete = confirm("Bạn có chắc muốn xóa công việc này?");
      if (!confirmDelete) return;

      tasks = tasks.filter((t) => t.id !== task.id);
      renderTasks();
    });

    /* sửa */

    div.querySelector(".btn-edit").addEventListener("click", () => {
      editTask(task.id);
    });

    taskList.appendChild(div);
  });

  updateFooter();
};

// Thêm task

const addTask = () => {
  const text = taskInput.value.trim();

  if (text === "") {
    alert("Không được để trống công việc");
    taskInput.focus();
    return;
  }

  const newTask = {
    id: Date.now(),
    text,
    completed: false,
  };

  tasks.push(newTask);

  renderTasks();

  taskInput.value = "";
  taskInput.focus();
};

// Edit task


const editTask = (id) => {
  const task = tasks.find((t) => t.id === id);
  const item = document.querySelector(`[data-id="${id}"]`);

  item.innerHTML = `
    <input type="text" class="edit-input" value="${task.text}">
    <div class="task-actions">
      <button class="btn-save">💾 Lưu</button>
      <button class="btn-cancel">❌ Hủy</button>
    </div>
  `;

  const input = item.querySelector(".edit-input");
  const saveBtn = item.querySelector(".btn-save");
  const cancelBtn = item.querySelector(".btn-cancel");

  input.focus();

  const save = () => {
    const newText = input.value.trim();

    if (newText === "") {
      alert("Tên công việc không được rỗng");
      return;
    }

    task.text = newText;
    renderTasks();
  };

  const cancel = () => renderTasks();

  saveBtn.addEventListener("click", save);
  cancelBtn.addEventListener("click", cancel);

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") save();
    if (e.key === "Escape") cancel();
  });
};

// Footer

const updateFooter = () => {
  const completed = tasks.filter((t) => t.completed).length;

  completedCount.textContent = completed;
  totalCount.textContent = tasks.length;
};

// Events

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
}); 