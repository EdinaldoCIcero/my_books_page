# 📚 Aurora Stories

Um site elegante e responsivo para escritoras e autores exibirem seus livros de forma moderna, visual e totalmente focada em experiência mobile.

O projeto foi desenvolvido utilizando apenas:

- HTML
- CSS
- JavaScript

Sem frameworks.

Ideal para:
- escritoras independentes
- portfólios literários
- páginas de divulgação
- Wattpad
- Spirit
- Kindle
- romances, fantasias e histórias autorais

---

# ✨ Preview

## Página Inicial
- Hero section cinematográfica
- Tema romântico elegante
- Carrossel de livros
- Sobre a autora
- Totalmente responsivo

## Página do Livro
- Capa destacada
- Informações do livro
- História carregada automaticamente
- Leitura confortável estilo ebook

---

# 📱 Mobile First

O projeto foi pensado principalmente para celulares.

Com:
- layout responsivo
- leitura confortável
- animações suaves
- experiência moderna

---

# 🧠 Sistema Dinâmico de Livros

Os livros são carregados automaticamente através do arquivo:

```txt
books.json
```

Isso significa que NÃO é necessário criar uma nova página HTML para cada livro.

Basta:
1. adicionar a capa
2. adicionar o TXT da história
3. adicionar os dados no JSON

E o site gera tudo automaticamente.

---

# 📂 Estrutura do Projeto

```txt
projeto/
│
├── index.html
├── livro.html
├── style.css
├── script.js
├── books.json
│
├── assets/
│   │
│   ├── autora.jpg
│   │
│   └── capas/
│       ├── livro1.jpg
│       ├── livro2.jpg
│       └── livro3.jpg
│
└── books/
    ├── livro1.txt
    ├── livro2.txt
    └── livro3.txt
```

---

# 📖 Adicionando um Novo Livro

## 1. Adicione a capa

Exemplo:

```txt
assets/capas/livro4.jpg
```

---

## 2. Adicione o texto da história

Exemplo:

```txt
books/livro4.txt
```

---

## 3. Adicione no `books.json`

```json
{
    "id": "livro4",
    "title": "Desejos Ocultos",
    "genre": "Romance • Drama • Hot",
    "cover": "assets/capas/livro4.jpg",
    "description": "Uma paixão impossível de ignorar.",
    "storyFile": "books/livro4.txt"
}
```

Pronto ✨

O site irá gerar automaticamente:
- card do livro
- página do livro
- carregamento do texto

---

# 📚 Formatação das Histórias

As histórias utilizam arquivos `.txt`.

Para criar parágrafos:

```txt
Texto aqui.


Novo parágrafo aqui.
```

Para diálogos:

```txt
— Olá.
— Tudo bem?
```

O sistema formata automaticamente para leitura confortável.

---

# 🎨 Tema Visual

Inspirado em:
- romance contemporâneo
- dark romance
- aesthetic novels
- ebooks modernos
- interfaces cinematográficas

Paleta:
- vinho
- rosa queimado
- creme
- dourado suave

---

# 🚀 Publicação

O projeto pode ser hospedado gratuitamente em:

- GitHub Pages
- Netlify
- Vercel

---

# 🔮 Ideias Futuras

- música ambiente
- sistema de capítulos
- dark mode
- favoritos
- comentários
- login admin
- upload de livros
- painel da autora
- Firebase/Supabase
- efeitos de virada de página

---

# ❤️ Créditos

Projeto desenvolvido com carinho para divulgação de histórias e universos autorais.

---

# 📜 Licença

Este projeto pode ser utilizado livremente para estudos, personalização e projetos pessoais.
