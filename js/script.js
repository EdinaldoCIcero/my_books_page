let books = [];

fetch('books/books.json')
    .then(response => response.json())
    .then(data => {

        books = data;

        createCarousel();
        loadBookPage();
    });


// =============================
function createCarousel() {

    const carousel = document.getElementById('carousel');

    if (!carousel) return;

    books.forEach(book => {

        const card = document.createElement('a');

        card.classList.add('book-card');

        card.href = `livro.html?id=${book.id}`;

        card.innerHTML = `
            <img src=\"${book.cover}\" alt=\"${book.title}\">

            <div class=\"book-info\">
                <h3>${book.title}</h3>
            </div>
        `;

        carousel.appendChild(card);
    });
}

// =============================
function loadBookPage() {

    const params = new URLSearchParams(window.location.search);

    const bookId = params.get('id');

    if (!bookId) return;

    const book = books.find(b => b.id === bookId);

    if (!book) return;

    document.getElementById('bookTitle').innerText =
        book.title;

    document.getElementById('bookGenre').innerText =
        book.genre;

    document.getElementById('bookDescription').innerText =
        book.description;

    document.getElementById('bookCover').src =
        book.cover;


    fetch(book.storyFile)
        .then(response => response.text())
        .then(text => {

        const formatted = text
                .trim()
                .split(/\r?\n\r?\n/)
                .map(paragraph => `<p>${paragraph.replace(/\r?\n/g, '<br>')}</p>`)
                .join('');

            document.getElementById('storyText').innerHTML = formatted;
        });
}

// =============================
