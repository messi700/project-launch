// JavaScript DOM Manipulation
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("todo-input");
  const addBtn = document.getElementById("add-btn");
  const list = document.getElementById("todo-list");

  function createTodoItem(taskText) {
    // 1. Create container list item
    const li = document.createElement("li");
    li.className = "todo-item";

    // 2. Create text content node
    const textSpan = document.createElement("span");
    textSpan.textContent = taskText;

    // 3. Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    // 4. Attach delete functionality using remove()
    deleteBtn.addEventListener("click", () => {
      li.remove();
    });

    // 5. Assemble the item using append() and appendChild()
    li.append(textSpan, deleteBtn); // appends multiple child nodes
    list.appendChild(li);           // attaches item to main DOM list
  }

  // Handle Add button click
  addBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if (text !== "") {
      createTodoItem(text);
      input.value = "";
      input.focus();
    }
  });
});