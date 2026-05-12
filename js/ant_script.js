// =============================
// CARROSSEL
// =============================

const carousel = document.getElementById('carousel');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (carousel && prevBtn && nextBtn) {

    nextBtn.addEventListener('click', () => {
        carousel.scrollLeft += 300;
    });

    prevBtn.addEventListener('click', () => {
        carousel.scrollLeft -= 300;
    });
}


// =============================
// DADOS DOS LIVROS
// =============================

const books = {

    livro1: {
        title: 'Noites Proibidas',
        genre: 'Romance • Drama • Hot',
        cover: 'assets/capas/livro1.jpeg',
        description: 'Uma história intensa sobre desejo, segredos e paixão proibida.',
        storyFile: 'books/livro1.txt'
    },

    livro2: {
        title: 'Entre Desejos',
        genre: 'Romance • Mistério',
        cover: 'assets/capas/livro2.jpeg',
        description: 'Entre sentimentos perigosos e emoções profundas.',
        storyFile: 'books/livro2.txt'
    },

    livro3: {
        title: 'Pecados & Rosas',
        genre: 'Romance • Suspense',
        cover: 'assets/capas/livro3.jpeg',
        description: 'Uma paixão intensa capaz de destruir tudo.',
        storyFile: 'books/livro3.txt'
    },

    livro4: {
        title       : 'Segredos da Meia-Noite',
        genre       : 'Romance • Drama',
        cover       : 'assets/capas/livro4.jpeg',
        description : 'Segredos perigosos em uma noite inesquecível.',
        storyFile   : 'books/livro4.txt'
    }
};


// =============================
// PAGINA DO LIVRO
// =============================

const params = new URLSearchParams(window.location.search);
const bookId = params.get('id');

if (bookId && books[bookId]) {

    const book = books[bookId];

    document.getElementById('bookTitle').innerText          = book.title;
    document.getElementById('bookGenre').innerText          = book.genre;
    document.getElementById('bookDescription').innerText    = book.description;
    document.getElementById('bookCover').src                = book.cover;


    // CARREGAR TEXTO AUTOMATICAMENTE
    fetch(book.storyFile)
        .then(response => response.text())
        .then(text => {

           const formatted = text
                .trim()
                .split(/\r?\n\r?\n/)
                .map(paragraph => `<p>${paragraph.replace(/\r?\n/g, '<br>')}</p>`)
                .join('');

            document.getElementById('storyText').innerHTML = formatted;
        })

        
        .catch(error => {
            document.getElementById('storyText').innerHTML =
                'Erro ao carregar história.';
        });
}