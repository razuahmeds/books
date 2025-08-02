// Book data with programming stories
const bookLibrary = [
    {
        id: 1,
        title: "The Algorithm's Heart",
        author: "Sarah Chen",
        description: "A touching story about an AI researcher who discovers that the most complex algorithms can't solve matters of the heart.",
        genre: "Tech Romance",
        content: `
            <h3>Chapter 1: The Code That Started It All</h3>
            <p>"The Code That Started It All" refers to the source code for Altair BASIC, the first product of Microsoft, developed by Bill Gates and Paul Allen. This code was written in response to the Altair 8800 microcomputer, featured in a 1975 issue of Popular Electronics. The pair reached out to the Altair's creators, claiming they had a BASIC interpreter for the machine, despite not having one at the time. They then worked tirelessly to create the software, which became the foundation of their company, Micro-Soft (later Microsoft). 
</p>
            
            <h3>Chapter 2: Debugging Love</h3>
            <p>So I’ve become Yunifer Magnolia, the villainess who’s crazed with jealousy that Duke Ishid Lucrenze, the devastatingly handsome hero, has eyes only for Raelle, Yunifer’s best friend. Yunifer torments Raelle so much that Yunifer’s killed off at the end. But... I’M Yunifer now. UGH! Good news is, I’ve reincarnated a year before her tragic end, so there’s time to make sure Ishid and Raelle have a fairy tale ending (and I stay alive). Bad news is, I got drunk and woke up with Ishid next to me. Crap.
</p>
            
            <h3>Chapter 3: An Unexpected Variable</h3>
            <p>Everything changed when Marcus joined her team. A brilliant software architect with a passion for clean code and terrible jokes, he brought a new perspective to her work. As they debugged ARIA together, Sarah began to realize that some connections can't be programmed.</p>
            
            <p>get tricky.It’s difficult to separate the electrical signal of activity across some tissue (called field potential, or FP) from the activity of each individual cell (called action potential, or AP). The frequencies connected to action potential are the valuable ones – a heart cell’s AP can say quite a bit about its activity and health.

Before Jurkiewicz created his algorithm, Advocate Aurora lab members had to weed out those valuable signals by hand. It would take an afternoon to parse out one day’s experiment, and they were faced with 1 terabyte of data. “They came to us and said, ‘Can you help?’” says Jurkiewicz, whose faculty advisor is Peter Hinow, mathematics professor in the College of Letters & Science. “So we came up with an algorithm that can segment this data stream automatically.

“It turns out the AP versus FP classification is ‘easy’ for mathematicians to do,” says Jurkiewicz, whose paper on the work was accepted for publication in Journal of Electrocardiology. And he made a point to run the algorithm on his consumer-grade laptop so researchers wouldn’t need a supercomputer to use the tool. He also wrote the program in the open source language Python.

“We would like to make this as accessible as possible,” Hinow says.</p>
        `
    },
    {
        id: 2,
        title: "Stack Overflow",
        author: "David Rodriguez",
        description: "A thriller about a developer who discovers a mysterious code pattern that appears in every major software failure.",
        genre: "Tech Thriller",
        content: `
            <h3>The Pattern Emerges</h3>
            <p>This is a book celebrating fourteen years of publishing and collaborations. We have taken the idea of ‘self-determination’ and began to ask what would that mean for us as individuals, communities, towns and cities, not just as a nation? We have taken the idea that we have been living through a mistake in our timeline. In Scotland we thought we needed a parliament, then realised it’s actually a democracy we need. Our question is: what does that democracy look like and how can we create it, now?

This book takes the form of essays, rants, poetry, reviews, and long-form articles – all a creative mess of expression and ideas from a wide range of some of our best writers and activists. This is only a partial sample of the hundreds of contributors to Bella over the years.</p>
            
            <h3>The Contributors:</h3>
            <p>Andy Wightman Alan Bissett Brian Quail George Rosie Kathleen Jamie Peter Arnott Scott Hames Laura Easton Lewis Meaghan Delahunt AL Kennedy Alistair Davidson Alastair McIntosh Katie Gallogly-Swan Max Macleod Caitlin Logan Irvine Welsh Paul Tritschler Chloe Farand Abi Lightbody Dougie Strang Mairi McFadyen Christopher Silver George Gunn Neil Cooper Jamie Maxwell Rory Scothorne Amna Saleem Alison Phipps Stuart Christie George Kerevan Iain MacKinnon Dougald Hine Cáit O’Neill McCullagh Raman Mundair Adam Ramsay</p>
            
            <h3>About The Editor:</h3>
            <p>Mike Small is a writer, journalist, author and publisher. He has written for the Guardian, Sunday Herald, Sunday National, Open Democracy, Variant, Lobster and Z Magazine. He has edited Bella Caledonia since 2007.em.</p>
            
            <p>In a world where code is law, Jake had to decide: expose the truth and risk everything, or stay silent and watch the digital world burn.</p>
        `
    },
    {
        id: 3,
        title: "The Last Commit",
        author: "Emily Watson",
        description: "A poignant tale of a veteran programmer's final project and the legacy code that connects generations of developers.",
        genre: "Drama",
        content: `
            <h3>Forty Years of Code</h3>
            <p>Robert "Bob" Stevens had been coding since before the internet existed. Now, at 65, he was facing retirement and his final project - modernizing a legacy system he had built decades ago.</p>
            
            <h3>Teaching the Next Generation</h3>
            <p>Paired with Amy, a brilliant young developer fresh out of college, Bob found himself not just updating code, but passing on the wisdom of four decades in the industry. Each function they refactored carried stories of late nights, breakthrough moments, and the evolution of technology.</p>
            
            <h3>The Final Push</h3>
            <p>As the project neared completion, Bob realized this wasn't just about updating old code - it was about ensuring that the knowledge, passion, and craftsmanship of his generation would live on in the next.</p>
            
            <p>His last commit message was simple: "Passing the torch. Keep the code clean and the coffee strong. - Bob"</p>
        `
    },
    {
        id: 4,
        title: "Infinite Loop",
        author: "Alex Kim",
        description: "A mind-bending sci-fi story about a programmer trapped in a time loop, forced to debug the same code every day.",
        genre: "Sci-Fi",
        content: `
            <h3>Day 1: The Bug</h3>
            <p>Maya Chen woke up to her alarm at 7:00 AM, grabbed her coffee, and headed to work to fix a critical bug in the company's main application. The bug was causing infinite loops in the user authentication system.</p>
            
            <h3>Day 1 (Again): Déjà Vu</h3>
            <p>Maya woke up to her alarm at 7:00 AM, grabbed her coffee, and headed to work. Everything was exactly the same - the same bug, the same error messages, the same frustrated users. But she remembered fixing this yesterday.</p>
            
            <h3>Day 47: Understanding the Pattern</h3>
            <p>After weeks of reliving the same day, Maya realized the truth. She wasn't just debugging code - she was trapped in a temporal loop caused by her own algorithm. The infinite loop in her code had somehow created an infinite loop in time itself.</p>
            
            <p>To escape, she would need to write the perfect code - not just functional, but elegant enough to break the laws of physics themselves.</p>
        `
    },
    {
        id: 5,
        title: "Open Source Hearts",
        author: "Maria Santos",
        description: "A romantic comedy about two rival developers who unknowingly fall in love through their collaborative work on an open source project.",
        genre: "Romance",
        content: `
            <h3>Fork in the Road</h3>
            <p>Luna Martinez and Chris Thompson couldn't stand each other. Their heated debates in tech forums were legendary, their coding philosophies completely opposite. Luna believed in elegant, minimalist code. Chris preferred robust, feature-rich solutions.</p>
            
            <h3>Anonymous Collaboration</h3>
            <p>When they both started contributing to the same open source project under pseudonyms, something magical happened. "CodePoet" and "FunctionFirst" began to complement each other perfectly, their code merging seamlessly despite their different approaches.</p>
            
            <h3>The Big Reveal</h3>
            <p>At the annual developers' conference, Luna and Chris were shocked to discover their online collaborator's true identity. The person they'd been falling for through code commits and pull request comments was their biggest rival.</p>
            
            <p>Sometimes the best partnerships are formed not despite our differences, but because of them.</p>
        `
    },
    {
        id: 6,
        title: "The Debugging Detective",
        author: "James Wilson",
        description: "A mystery novel where a software consultant uses debugging skills to solve real-world crimes.",
        genre: "Mystery",
        content: `
            <h3>A Different Kind of Bug</h3>
            <p>Detective Sam Parker was stumped. The evidence in the corporate embezzlement case didn't add up, and traditional investigation methods weren't working. That's when she called in Alex Rivera, a software consultant known for solving impossible bugs.</p>
            
            <h3>Applying Code Logic to Crime</h3>
            <p>Alex approached the case like debugging a complex system. Every clue was a variable, every witness statement a function call. By mapping out the crime like a flowchart, patterns began to emerge that traditional detectives had missed.</p>
            
            <h3>The Root Cause</h3>
            <p>Just like in code, the real problem wasn't where it first appeared. The embezzlement was just a symptom of a much deeper issue - a systematic vulnerability in the company's entire structure that someone had been exploiting for years.</p>
            
            <p>In the end, solving crimes wasn't so different from debugging code. You just had to follow the logic, no matter where it led.</p>
        `
    }
];

// Application state
let currentUser = null;
let selectedBook = null;
let viewMode = 'grid';

// DOM elements
const loginScreen = document.getElementById('loginScreen');
const dashboardScreen = document.getElementById('dashboardScreen');
const readerScreen = document.getElementById('readerScreen');
const loginForm = document.getElementById('loginForm');
const logoutButton = document.getElementById('logoutButton');
const userGreeting = document.getElementById('userGreeting');
const searchBooks = document.getElementById('searchBooks');
const booksContainer = document.getElementById('booksContainer');
const gridView = document.getElementById('gridView');
const listView = document.getElementById('listView');
const backToDashboard = document.getElementById('backToDashboard');
const currentBookTitle = document.getElementById('currentBookTitle');
const currentBookAuthor = document.getElementById('currentBookAuthor');
const bookContentArea = document.getElementById('bookContentArea');
const downloadCurrentBook = document.getElementById('downloadCurrentBook');
const contactBookAuthor = document.getElementById('contactBookAuthor');
const contactModal = document.getElementById('contactModal');
const closeContactModal = document.getElementById('closeContactModal');
const cancelMessage = document.getElementById('cancelMessage');
const contactAuthorForm = document.getElementById('contactAuthorForm');
const successToast = document.getElementById('successToast');
const toastMessage = document.getElementById('toastMessage');

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    showScreen('loginScreen');
    renderBooks();
    setupEventListeners();
});

// Event listeners setup
function setupEventListeners() {
    // Authentication
    loginForm.addEventListener('submit', handleLogin);
    logoutButton.addEventListener('click', handleLogout);
    
    // Search functionality
    searchBooks.addEventListener('input', handleSearch);
    
    // View toggle
    gridView.addEventListener('click', () => setViewMode('grid'));
    listView.addEventListener('click', () => setViewMode('list'));
    
    // Reader navigation
    backToDashboard.addEventListener('click', () => showScreen('dashboardScreen'));
    
    // Book actions
    downloadCurrentBook.addEventListener('click', handleBookDownload);
    contactBookAuthor.addEventListener('click', () => showModal('contactModal'));
    
    // Modal controls
    closeContactModal.addEventListener('click', () => hideModal('contactModal'));
    cancelMessage.addEventListener('click', () => hideModal('contactModal'));
    contactAuthorForm.addEventListener('submit', handleContactSubmit);
    
    // Close modal on outside click
    contactModal.addEventListener('click', (e) => {
        if (e.target === contactModal) {
            hideModal('contactModal');
        }
    });
}

// Authentication functions
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    // Demo authentication
    if (username === 'BD BOOKS' && password === 'books123') {
        currentUser = username;
        userGreeting.textContent = `Welcome back, ${username}!`;
        showScreen('dashboardScreen');
        loginForm.reset();
        showToast('Successfully logged in!');
    } else {
        showToast('Invalid credentials. Try: BD BOOKS / books123', 'error');
    }
}

function handleLogout() {
    currentUser = null;
    selectedBook = null;
    showScreen('loginScreen');
    showToast('Logged out successfully!');
}

// Screen management
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Book rendering
function renderBooks(filteredBooks = bookLibrary) {
    booksContainer.innerHTML = '';
    booksContainer.className = viewMode === 'grid' ? 'books-grid' : 'books-list';
    
    filteredBooks.forEach(book => {
        const bookElement = createBookElement(book);
        booksContainer.appendChild(bookElement);
    });
}

function createBookElement(book) {
    const bookCard = document.createElement('div');
    bookCard.className = 'book-card';
    bookCard.innerHTML = `
        <div class="book-cover">
            <i class="fas fa-book-open"></i>
        </div>
        <div class="book-details">
            <div class="book-title">${book.title}</div>
            <div class="book-author">by ${book.author}</div>
            <div class="book-description">${book.description}</div>
            <div class="book-footer">
                <div class="book-actions">
                    <button class="action-btn read-btn" data-book-id="${book.id}">
                        <i class="fas fa-book-reader"></i>
                        Read Now
                    </button>
                </div>
                <i class="fab fa-facebook-f fb-share" data-book-id="${book.id}" title="Share on Facebook"></i>
            </div>
        </div>
    `;
    
    // Add event listeners
    const readBtn = bookCard.querySelector('.read-btn');
    const fbShare = bookCard.querySelector('.fb-share');
    
    readBtn.addEventListener('click', () => openBookReader(book));
    fbShare.addEventListener('click', () => shareBookOnFacebook(book));
    
    return bookCard;
}

// Book functionality
function openBookReader(book) {
    selectedBook = book;
    currentBookTitle.textContent = book.title;
    currentBookAuthor.textContent = `by ${book.author}`;
    bookContentArea.innerHTML = book.content;
    showScreen('readerScreen');
}

function handleBookDownload() {
    if (!selectedBook) return;
    
    // Create downloadable content
    const content = `${selectedBook.title}\nby ${selectedBook.author}\n\n${selectedBook.content.replace(/<[^>]*>/g, '\n')}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    // Create download link
    const downloadLink = document.createElement('a');
    downloadLink.href = url;
    downloadLink.download = `${selectedBook.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(url);
    
    showToast('Book downloaded successfully!');
}

function shareBookOnFacebook(book) {
    const shareUrl = encodeURIComponent(window.location.href);
    const shareText = encodeURIComponent(`Check out "${book.title}" by ${book.author} on CodeStory Hub! ${book.description}`);
    const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${shareText}`;
    
    window.open(facebookShareUrl, '_blank', 'width=600,height=400,scrollbars=yes,resizable=yes');
}

// Search functionality
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredBooks = bookLibrary.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.description.toLowerCase().includes(searchTerm) ||
        book.genre.toLowerCase().includes(searchTerm)
    );
    renderBooks(filteredBooks);
}

// View mode toggle
function setViewMode(mode) {
    viewMode = mode;
    gridView.classList.toggle('active', mode === 'grid');
    listView.classList.toggle('active', mode === 'list');
    renderBooks();
}

// Contact functionality
function handleContactSubmit(e) {
    e.preventDefault();
    const subject = document.getElementById('messageSubject').value;
    const message = document.getElementById('messageContent').value;
    
    // Simulate sending message
    setTimeout(() => {
        showToast(`Message sent to ${selectedBook.author}!`);
        hideModal('contactModal');
        contactAuthorForm.reset();
    }, 1000);
}

// Modal management
function showModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function hideModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Toast notifications
function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    successToast.className = `toast show ${type}`;
    
    setTimeout(() => {
        successToast.classList.remove('show');
    }, 3000);
}