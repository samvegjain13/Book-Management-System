const apiUrl = "/api/books";

const bookForm = document.getElementById('bookForm');
const bookTableBody = document.getElementById('bookTableBody');
const resetBtn = document.getElementById('resetBtn');

bookForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('bookId').value;
    const book = {
        title: document.getElementById('title').value,
        author: document.getElementById('author').value
    };

    if(id) {
        // Update
        await fetch(`${apiUrl}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(book)
        });
    } else {
        // Create
        await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(book)
        });
    }

    bookForm.reset();
    document.getElementById('bookId').value = '';
    fetchBooks();
});

resetBtn.addEventListener('click', () => {
    bookForm.reset();
    document.getElementById('bookId').value = '';
});

async function fetchBooks() {
    const res = await fetch(apiUrl);
    const books = await res.json();
    bookTableBody.innerHTML = '';
    books.forEach(book => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${book.id}</td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>
                <button onclick="editBook(${book.id})">Edit</button>
                <button onclick="deleteBook(${book.id})">Delete</button>
            </td>
        `;
        bookTableBody.appendChild(row);
    });
}

async function editBook(id) {
    const res = await fetch(`${apiUrl}/${id}`);
    const book = await res.json();
    document.getElementById('bookId').value = book.id;
    document.getElementById('title').value = book.title;
    document.getElementById('author').value = book.author;
}

async function deleteBook(id) {
    if(confirm('Are you sure to delete this book?')) {
        await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
        fetchBooks();
    }
}

// Load books on page load
fetchBooks();
