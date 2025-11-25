// Ambil referensi elemen DOM
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

// Event submit form
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const text = input.value.trim();

    if (text === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }

    addTodo(text);
    input.value = "";
});

// Fungsi menambah item todo
function addTodo(text) {
    const li = document.createElement("li");
    li.className = "todo-item";

    li.innerHTML = `
        <span class="todo-text">${text}</span>
        <div class="todo-buttons">
            <button class="complete-btn">Selesai</button>
            <button class="delete-btn">Hapus</button>
        </div>
    `;

    list.appendChild(li);
}

// Event listener untuk tombol selesai & hapus (DOM Traversing)
list.addEventListener("click", function (e) {
    if (e.target.classList.contains("complete-btn")) {
        const item = e.target.parentElement.parentElement;
        item.classList.toggle("completed");
    }

    if (e.target.classList.contains("delete-btn")) {
        const item = e.target.parentElement.parentElement;
        item.remove();
    }
});
