// ==========================================
// Seed Data (matching the React component)
// ==========================================
const defaultPosts = [
    {
        id: '1', title: 'Onderhoudseizoen(23-4) met Canva in slidepost',
        date: '2026-06-10', status: 'published', category: 'Keringhuis/events',
        content: '### Onderhoudseizoen\n\nHet onderhoudseizoen is weer begonnen! Met Canva maken we onze slideposts voor de Maeslantkering.\n\n**#Maeslantkering #Onderhoud #Waterveiligheid',
        notionUrl: 'https://app.notion.com/p/1ba979ab5a17805bb66fe3b9ff4c3105',
    },
    {
        id: '2', title: 'Terugblik Delfland',
        date: '2026-06-24', status: 'published', category: 'Keringhuis/events',
        content: '### Terugblik Delfland\n\nEen mooie dag bij Delfland met veel interesse in onze keringen. Bedankt aan iedereen die langs is gekomen!\n\n**#Delfland #Keringhuis #Waterschap',
        notionUrl: 'https://app.notion.com/p/1ba979ab5a17805bb66fe3b9ff4c3105',
    },
    {
        id: '3', title: 'I-Storm overleg: onderhoud, uitwisselen/elkaar ondersteunen',
        date: '2026-05-15', status: 'published', category: 'Samenwerkingen',
        content: '### I-Storm Samenwerking\n\nProductief overleg met I-Storm over onderhoud en ondersteuning. Samen staan we sterker in waterveiligheid!\n\n**#IStorm #Samenwerking #Innovatie',
        notionUrl: 'https://app.notion.com/p/1c2979ab5a17807aaa58f3d834409792',
    },
    {
        id: '4', title: 'Keringhuis 30 jaar',
        date: '2026-07-01', status: 'published', category: 'Keringhuis/events',
        content: '### 30 Jaar Keringhuis\n\nDit jaar vieren we dat het Keringhuis 30 jaar bestaat! Een mijlpaal voor waterveiligheid in Nederland.\n\n**#Keringhuis30 #Jubileum #Waterveiligheid',
        notionUrl: 'https://app.notion.com/p/35b979ab5a17807ca6dac41658061f88',
    },
    {
        id: '5', title: "'s Werelds grootste autonome robot",
        date: '2026-03-20', status: 'published', category: 'Kennisdeling en innovatie',
        content: "### 's Werelds grootste autonome robot\n\nDe Maeslantkering: een technisch wonder dat automatisch sluit bij storm. Ontdek hoe deze 22.000 ton wegende robot werkt!\n\n**#Maeslantkering #Innovatie #Robotica",
        notionUrl: 'https://app.notion.com/p/321979ab5a1780829e02d2171f174006',
    },
    {
        id: '6', title: 'Sluitproces Maeslantkering',
        date: '2026-04-01', status: 'published', category: 'Kennisdeling en innovatie',
        content: '### Sluitproces Maeslantkering\n\nHoe werkt het sluitproces van de Maeslantkering? Een complex systeem dat binnen 2 uur de kering sluit bij storm.\n\n**#Sluitproces #Maeslantkering #Techniek',
        notionUrl: 'https://app.notion.com/p/321979ab5a178004b26af0acd0775767',
    },
    {
        id: '7', title: 'Vernieuwing in het Keringhuis',
        date: '2026-05-05', status: 'published', category: 'Keringhuis/events',
        content: '### Vernieuwing in het Keringhuis\n\nNieuwe exposities en interactieve elementen in het Keringhuis. Kom langs en ontdek de wereld van waterveiligheid!\n\n**#Keringhuis #Expositie #Vernieuwing',
        notionUrl: 'https://app.notion.com/p/2be979ab5a1780f2a4c9d0049e6d20ee',
    },
    {
        id: '8', title: 'Wereld Waterdag 22 maart 2026',
        date: '2026-03-22', status: 'published', category: 'Opleidingsinstituut',
        content: '### Wereld Waterdag 2026\n\nOp 22 maart vieren we Wereld Waterdag. Een dag om stil te staan bij het belang van water en waterveiligheid.\n\n**#WereldWaterdag #Waterveiligheid #Duurzaamheid',
        notionUrl: 'https://app.notion.com/p/329979ab5a17808594f2e6cf3fa79a86',
    },
    {
        id: '9', title: 'Nieuwe expo',
        date: '2026-07-07', status: 'scheduled', category: 'Keringhuis/events',
        content: '### Nieuwe Expo\n\nBinnenkort openen we een nieuwe expositie in het Keringhuis. Blijf op de hoogte!\n\n**#NieuweExpo #Keringhuis #KomLangs',
        notionUrl: '',
    },
    {
        id: '10', title: 'Teamuitje Keringhuis',
        date: '2026-10-09', status: 'scheduled', category: 'Keringhuis/events',
        content: '### Teamuitje Keringhuis\n\nOp 9 oktober organiseren we een teamuitje. Meer informatie volgt!\n\n**#Teamuitje #Keringhuis #Samenwerking',
        notionUrl: 'https://app.notion.com/p/294979ab5a17805ab70bc19216daab62',
    },
    {
        id: '11', title: 'Recap testsluiting',
        date: '2026-08-15', status: 'scheduled', category: 'Keringhuis/events',
        content: '### Recap Testsluiting\n\nTerugblik op de testsluiting van de Maeslantkering. Hoe verliep het en wat hebben we geleerd?\n\n**#Testsluiting #Maeslantkering #Terugblik',
        notionUrl: 'https://app.notion.com/p/285979ab5a178044b494c31cd911a2c6',
    },
    {
        id: '12', title: 'Stormseizoen',
        date: '2026-09-01', status: 'scheduled', category: 'Keringhuis/events',
        content: '### Stormseizoen 2026\n\nHet stormseizoen nadert. Hoe bereiden we ons voor en wat betekent dit voor de keringen?\n\n**#Stormseizoen #Waterveiligheid #Voorbereiding',
        notionUrl: 'https://app.notion.com/p/285979ab5a1780a38052cd918a4d54d7',
    },
    {
        id: '13', title: 'Datum testsluiting bekend',
        date: '2026-06-22', status: 'scheduled', category: 'Keringhuis/events',
        content: '### Datum Testsluiting Bekend\n\nDe datum voor de volgende testsluiting van de Maeslantkering is bekend! Kom langs en zie het in actie.\n\n**#Testsluiting #Maeslantkering #Evenement',
        notionUrl: 'https://app.notion.com/p/380979ab5a1780ff8d4ad366b74b6b1f',
    },
];

// ==========================================
// App State
// ==========================================
let state = {
    posts: []
};

let currentDetailPostId = null;

// ==========================================
// Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
    initEventListeners();
    await loadState();
    lucide.createIcons();
});

// ==========================================
// State Management (API + LocalStorage fallback)
// ==========================================
async function loadState() {
    try {
        const response = await fetch('/api/data');
        if (response.ok) {
            const data = await response.json();
            state.posts = data.posts || [];
            console.log('Loaded posts from server.');
            localStorage.setItem('lp_posts', JSON.stringify(state.posts));
        } else {
            throw new Error('Server response not OK');
        }
    } catch (err) {
        console.warn('Backend unavailable, falling back to localStorage.', err);
        const saved = localStorage.getItem('lp_posts');
        if (saved) {
            state.posts = JSON.parse(saved);
        } else {
            state.posts = [...defaultPosts];
            localStorage.setItem('lp_posts', JSON.stringify(state.posts));
        }
    }
    renderAll();
}

async function saveState() {
    localStorage.setItem('lp_posts', JSON.stringify(state.posts));
    try {
        await fetch('/api/data', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ posts: state.posts })
        });
        console.log('Synced with server.');
    } catch (err) {
        console.error('Server sync failed:', err);
    }
}

// ==========================================
// Event Listeners
// ==========================================
function initEventListeners() {
    // Add Post button
    document.getElementById('btnAddPost').addEventListener('click', () => openAddModal());

    // Form submit
    document.getElementById('formPost').addEventListener('submit', (e) => {
        e.preventDefault();
        savePost();
    });

    // Filters
    document.getElementById('searchInput').addEventListener('input', () => renderPostLists());
    document.getElementById('filterCategory').addEventListener('change', () => renderPostLists());

    // Detail modal actions
    document.getElementById('btnToggleStatus').addEventListener('click', () => togglePostStatus());
    document.getElementById('btnDeletePost').addEventListener('click', () => deleteCurrentPost());
    document.getElementById('btnEditPost').addEventListener('click', () => editCurrentPost());

    // Close buttons
    document.querySelectorAll('[data-close]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            closeModal(e.currentTarget.getAttribute('data-close'));
        });
    });

    // Close on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal(overlay.id);
        });
    });
}

// ==========================================
// Rendering
// ==========================================
function renderAll() {
    renderStats();
    renderPostLists();
}

function renderStats() {
    const published = state.posts.filter(p => p.status === 'published').length;
    const scheduled = state.posts.filter(p => p.status === 'scheduled').length;
    const total = state.posts.length;

    document.getElementById('statPublished').innerText = published;
    document.getElementById('statScheduled').innerText = scheduled;
    document.getElementById('statTotal').innerText = total;
    document.getElementById('headerStatText').innerText = `${total} posts`;
}

function getFilteredPosts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    const categoryFilter = document.getElementById('filterCategory').value;

    return state.posts.filter(post => {
        const matchesSearch = searchTerm === '' ||
            post.title.toLowerCase().includes(searchTerm) ||
            post.content.toLowerCase().includes(searchTerm);
        const matchesCategory = categoryFilter === 'Alle' || post.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });
}

function renderPostLists() {
    const filtered = getFilteredPosts();

    const publishedPosts = filtered
        .filter(p => p.status === 'published')
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    const scheduledPosts = filtered
        .filter(p => p.status === 'scheduled')
        .sort((a, b) => new Date(a.date) - new Date(b.date));

    renderPostSection('publishedPostsList', 'publishedEmpty', publishedPosts);
    renderPostSection('scheduledPostsList', 'scheduledEmpty', scheduledPosts);

    document.getElementById('publishedCount').innerText = `(${publishedPosts.length})`;
    document.getElementById('scheduledCount').innerText = `(${scheduledPosts.length})`;

    renderStats();
    lucide.createIcons();
}

function renderPostSection(listId, emptyId, posts) {
    const list = document.getElementById(listId);
    const empty = document.getElementById(emptyId);
    list.innerHTML = '';

    if (posts.length === 0) {
        list.style.display = 'none';
        empty.style.display = 'block';
    } else {
        list.style.display = 'block';
        empty.style.display = 'none';

        posts.forEach(post => {
            const item = document.createElement('div');
            item.className = 'post-item';
            item.addEventListener('click', () => openDetailModal(post.id));

            const catClass = getCategoryClass(post.category);
            const statusClass = post.status;
            const statusText = post.status === 'published' ? 'Gepost' : 'Gepland';
            const preview = post.content.replace(/###?\s*/g, '').substring(0, 160);

            item.innerHTML = `
                <div class="post-top-row">
                    <div class="post-info">
                        <div class="post-title">${escapeHtml(post.title)}</div>
                        <div class="post-meta">
                            <span class="meta-item"><i data-lucide="calendar"></i> ${formatDate(post.date)}</span>
                            <span class="category-badge ${catClass}">${escapeHtml(post.category)}</span>
                        </div>
                    </div>
                    <span class="status-badge ${statusClass}">${statusText}</span>
                </div>
                <div class="post-preview">${escapeHtml(preview)}...</div>
            `;

            list.appendChild(item);
        });
    }
}

// ==========================================
// Detail Modal
// ==========================================
function openDetailModal(postId) {
    const post = state.posts.find(p => p.id === postId);
    if (!post) return;
    currentDetailPostId = postId;

    document.getElementById('detailTitle').innerText = post.title;
    document.getElementById('detailDate').innerHTML = `<i data-lucide="calendar"></i> ${formatDate(post.date)}`;
    document.getElementById('detailCategory').innerHTML = `<i data-lucide="eye"></i> ${escapeHtml(post.category)}`;

    const statusEl = document.getElementById('detailStatus');
    statusEl.className = `status-badge ${post.status}`;
    statusEl.innerText = post.status === 'published' ? 'Gepost' : 'Gepland';

    // Notion link
    const notionLink = document.getElementById('detailNotionLink');
    if (post.notionUrl) {
        notionLink.href = post.notionUrl;
        notionLink.style.display = 'flex';
    } else {
        notionLink.style.display = 'none';
    }

    // Toggle status button text
    document.getElementById('toggleStatusText').innerText =
        post.status === 'published' ? 'Terug naar Gepland' : 'Als Gepost markeren';

    // Render content (simple markdown)
    document.getElementById('detailContent').innerHTML = renderMarkdown(post.content);

    openModal('modalPostDetail');
    lucide.createIcons();
}

function togglePostStatus() {
    const post = state.posts.find(p => p.id === currentDetailPostId);
    if (!post) return;
    post.status = post.status === 'published' ? 'scheduled' : 'published';
    saveState();
    closeModal('modalPostDetail');
    renderAll();
}

function deleteCurrentPost() {
    const post = state.posts.find(p => p.id === currentDetailPostId);
    if (!post) return;
    if (!confirm(`Weet je zeker dat je "${post.title}" wilt verwijderen?`)) return;
    state.posts = state.posts.filter(p => p.id !== currentDetailPostId);
    saveState();
    closeModal('modalPostDetail');
    renderAll();
}

function editCurrentPost() {
    const post = state.posts.find(p => p.id === currentDetailPostId);
    if (!post) return;
    closeModal('modalPostDetail');
    openAddModal(post);
}

// ==========================================
// Add / Edit Modal
// ==========================================
function openAddModal(post = null) {
    const form = document.getElementById('formPost');
    form.reset();

    if (post) {
        document.getElementById('addEditModalTitle').innerText = 'Post Bewerken';
        document.getElementById('formSubmitText').innerText = 'Opslaan';
        document.getElementById('postInputId').value = post.id;
        document.getElementById('postInputTitle').value = post.title;
        document.getElementById('postInputDate').value = post.date;
        document.getElementById('postInputStatus').value = post.status;
        document.getElementById('postInputCategory').value = post.category;
        document.getElementById('postInputContent').value = post.content;
        document.getElementById('postInputNotion').value = post.notionUrl || '';
    } else {
        document.getElementById('addEditModalTitle').innerText = 'Nieuwe LinkedIn Post';
        document.getElementById('formSubmitText').innerText = 'Post Toevoegen';
        document.getElementById('postInputId').value = '';
        document.getElementById('postInputStatus').value = 'scheduled';

        // Default date to today
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        document.getElementById('postInputDate').value = `${yyyy}-${mm}-${dd}`;
    }

    openModal('modalAddPost');
    lucide.createIcons();
}

function savePost() {
    const id = document.getElementById('postInputId').value;
    const title = document.getElementById('postInputTitle').value.trim();
    const date = document.getElementById('postInputDate').value;
    const status = document.getElementById('postInputStatus').value;
    const category = document.getElementById('postInputCategory').value;
    const content = document.getElementById('postInputContent').value.trim();
    const notionUrl = document.getElementById('postInputNotion').value.trim();

    if (!title || !date) return;

    if (id) {
        // Edit existing
        const idx = state.posts.findIndex(p => p.id === id);
        if (idx > -1) {
            state.posts[idx] = { id, title, date, status, category, content, notionUrl };
        }
    } else {
        // Add new
        state.posts.push({
            id: Date.now().toString(),
            title, date, status, category, content, notionUrl
        });
    }

    saveState();
    closeModal('modalAddPost');
    renderAll();
}

// ==========================================
// Modal Helpers
// ==========================================
function openModal(id) {
    document.getElementById(id).classList.add('active');
}
function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

// ==========================================
// Utility Functions
// ==========================================
function formatDate(dateStr) {
    const parts = dateStr.split('-');
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    return date.toLocaleDateString('nl-NL', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getCategoryClass(category) {
    if (!category) return '';
    return category.toLowerCase().replace(/[\/\s]+/g, '-');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
}

function renderMarkdown(text) {
    if (!text) return '';
    // Simple markdown: headers, bold, hashtags, newlines
    let html = escapeHtml(text);
    html = html.replace(/### (.+)/g, '<h3>$1</h3>');
    html = html.replace(/## (.+)/g, '<h3>$1</h3>');
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/(#\w+)/g, '<span style="color: var(--color-accent); font-weight: 600;">$1</span>');
    html = html.replace(/\n\n/g, '</p><p>');
    html = html.replace(/\n/g, '<br>');
    return `<p>${html}</p>`;
}
