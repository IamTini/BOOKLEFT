document.addEventListener('DOMContentLoaded', function() {
    const STORAGE_KEY = 'BOOKSHELF_V3';
    let books = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    const save = () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
        render();
    };

    function render(filteredBooks = null) {
        const data = filteredBooks || books;
        const incompleteList = document.getElementById('incompleteBookList');
        const completeList = document.getElementById('completeBookList');

        incompleteList.innerHTML = '';
        completeList.innerHTML = '';

        data.forEach(book => {
            const el = document.createElement('div');
            el.className = 'animate__animated animate__zoomIn animate__faster';
            el.setAttribute('data-bookid', book.id);
            el.setAttribute('data-testid', 'bookItem');
            
            el.innerHTML = `
                <h3 data-testid="bookItemTitle">${book.title}</h3>
                <div class="book-details">
                    <p data-testid="bookItemAuthor">✍️ ${book.author}</p>
                    <p data-testid="bookItemYear">📅 ${book.year}</p>
                </div>
                <div class="book-actions">
                    <button class="btn-status" onclick="swapStatus(${book.id})" data-testid="bookItemIsCompleteButton">
                        ${book.isComplete ? '🔄 Baca Lagi' : '✔️ Selesai'}
                    </button>
                    <button class="btn-delete" onclick="removeBook(${book.id})" data-testid="bookItemDeleteButton">🗑️</button>
                </div>
            `;

            if (book.isComplete) {
                completeList.appendChild(el);
            } else {
                incompleteList.appendChild(el);
            }
        });
    }

    // Tambah Buku
    document.getElementById('bookForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const newBook = {
            id: +new Date(),
            title: document.getElementById('title').value,
            author: document.getElementById('author').value,
            year: parseInt(document.getElementById('year').value),
            isComplete: document.getElementById('isComplete').checked
        };
        books.push(newBook);
        save();
        this.reset();
    });

    // Cari Buku
    document.getElementById('searchForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const q = document.getElementById('searchInput').value.toLowerCase();
        const filtered = books.filter(b => 
            b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
        );
        render(filtered);
    });

    // Toggle Status (Global Function)
    window.swapStatus = (id) => {
        const index = books.findIndex(b => b.id === id);
        if (index !== -1) {
            books[index].isComplete = !books[index].isComplete;
            save();
        }
    };

    // Hapus Buku (Global Function)
    window.removeBook = (id) => {
        const book = books.find(b => b.id === id);
        if (confirm(`Hapus buku "${book.title}" dari rak?`)) {
            books = books.filter(b => b.id !== id);
            save();
        }
    };

    render();
});