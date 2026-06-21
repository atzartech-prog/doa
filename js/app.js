/**
 * DoaOnWeb - Core Application Script
 * Orchestrates search, filters, favorites, UI states, dark theme, digital Tasbih, and Web Speech API.
 */
class DoaApp {
    constructor() {
        this.prayers = DOA_DATA; // Global variable loaded from js/data.js
        this.favorites = this.loadFavorites();
        this.currentCategory = 'ALL';
        this.currentSearch = '';
        this.currentSort = 'id-asc';
        this.arabicFontSize = 28;
        
        // Tasbih State
        this.tasbih = {
            count: 0,
            lap: 0,
            target: 0, // 0 means free counter
            soundEnabled: true
        };

        // DOM caching
        this.dom = {
            sidebar: document.getElementById('app-sidebar'),
            sidebarClose: document.getElementById('sidebar-close-btn'),
            menuToggle: document.getElementById('menu-toggle-btn'),
            categoryList: document.getElementById('category-list'),
            doaGrid: document.getElementById('doa-grid'),
            emptyState: document.getElementById('empty-state'),
            searchInput: document.getElementById('search-input'),
            clearSearch: document.getElementById('clear-search-btn'),
            sortSelect: document.getElementById('sort-select'),
            fontSizeRange: document.getElementById('font-size-range'),
            fontSizeLabel: document.getElementById('font-size-label'),
            themeCheckbox: document.getElementById('theme-checkbox'),
            currentTitle: document.getElementById('current-view-title'),
            currentDesc: document.getElementById('current-view-desc'),
            randomBody: document.getElementById('random-doa-body'),
            refreshRandomBtn: document.getElementById('refresh-random-btn'),
            
            // Modal DOMs
            modal: document.getElementById('doa-modal'),
            modalClose: document.getElementById('modal-close-btn'),
            modalCategory: document.getElementById('modal-category'),
            modalId: document.getElementById('modal-id'),
            modalTitle: document.getElementById('modal-title'),
            modalArabic: document.getElementById('modal-arabic'),
            modalLatin: document.getElementById('modal-latin'),
            modalTranslation: document.getElementById('modal-translation'),
            modalAmalanBox: document.getElementById('modal-amalan-box'),
            modalAmalan: document.getElementById('modal-amalan'),
            modalSource: document.getElementById('modal-source'),
            modalFavBtn: document.getElementById('modal-fav-btn'),
            modalCopyBtn: document.getElementById('modal-copy-btn'),
            modalShareBtn: document.getElementById('modal-share-btn'),
            modalTtsBtn: document.getElementById('modal-tts-btn'),

            // Tasbih DOMs
            tasbihModal: document.getElementById('tasbih-modal'),
            tasbihOpenBtn: document.getElementById('tasbih-open-btn'),
            tasbihCloseBtn: document.getElementById('tasbih-close-btn'),
            tasbihTargetLabel: document.getElementById('tasbih-target-label'),
            tasbihCount: document.getElementById('tasbih-count-display'),
            tasbihLap: document.getElementById('tasbih-lap-display'),
            tasbihClickBtn: document.getElementById('tasbih-click-btn'),
            tasbihResetBtn: document.getElementById('tasbih-reset-btn'),
            tasbihSoundBtn: document.getElementById('tasbih-sound-btn'),

            // Toast
            toast: document.getElementById('toast-notif'),
            toastText: document.getElementById('toast-text'),

            // Counter badges
            countAll: document.getElementById('count-all'),
            countFav: document.getElementById('count-fav')
        };

        this.init();
    }

    init() {
        this.setupThemes();
        this.renderCategories();
        this.renderRandomDoa();
        this.filterAndRender();
        this.setupEventListeners();
        this.updateBadgeCounts();
    }

    // --- LocalStorage Favorites ---
    loadFavorites() {
        try {
            const favs = localStorage.getItem('doa_favorites');
            return favs ? JSON.parse(favs) : [];
        } catch (e) {
            return [];
        }
    }

    saveFavorites() {
        localStorage.setItem('doa_favorites', JSON.stringify(this.favorites));
        this.updateBadgeCounts();
    }

    toggleFavorite(doaId) {
        const index = this.favorites.indexOf(doaId);
        if (index > -1) {
            this.favorites.splice(index, 1);
            this.showToast('Dihapus dari Favorit!');
        } else {
            this.favorites.push(doaId);
            this.showToast('Ditambahkan ke Favorit!');
        }
        this.saveFavorites();
        this.filterAndRender();
    }

    // --- Dynamic Sidebar Categories ---
    renderCategories() {
        // Collect distinct categories from data
        const uniqueCategories = [...new Set(this.prayers.map(p => p.category))];
        
        this.dom.categoryList.innerHTML = uniqueCategories.map(cat => {
            const count = this.prayers.filter(p => p.category === cat).length;
            return `
                <button class="menu-item" data-category="${cat}">
                    <i class="fa-solid fa-star-and-crescent"></i>
                    <span>${this.capitalize(cat)}</span>
                    <span class="count-badge">${count}</span>
                </button>
            `;
        }).join('');
    }

    // --- Core Search & Filter Rendering ---
    filterAndRender() {
        let filtered = [...this.prayers];

        // 1. Category check
        if (this.currentCategory === 'FAVORITE') {
            filtered = filtered.filter(p => this.favorites.includes(p.id));
        } else if (this.currentCategory !== 'ALL') {
            filtered = filtered.filter(p => p.category === this.currentCategory);
        }

        // 2. Search check
        if (this.currentSearch.trim() !== '') {
            const q = this.currentSearch.toLowerCase();
            filtered = filtered.filter(p => 
                p.title.toLowerCase().includes(q) || 
                p.latin.toLowerCase().includes(q) || 
                p.artinya.toLowerCase().includes(q) || 
                p.sumber.toLowerCase().includes(q)
            );
        }

        // 3. Sorting check
        if (this.currentSort === 'id-desc') {
            filtered.reverse();
        } else if (this.currentSort === 'title-asc') {
            filtered.sort((a, b) => a.title.localeCompare(b.title));
        }

        // Render cards
        this.renderCards(filtered);

        // Toggle empty state
        if (filtered.length === 0) {
            this.dom.doaGrid.innerHTML = '';
            this.dom.emptyState.classList.remove('hidden');
        } else {
            this.dom.emptyState.classList.add('hidden');
        }
    }

    renderCards(items) {
        this.dom.doaGrid.innerHTML = items.map(p => {
            const isFav = this.favorites.includes(p.id);
            const favIconClass = isFav ? 'fa-solid fa-star active' : 'fa-regular fa-star';
            
            // Limit preview lengths
            const arabicPreview = p.lafadz ? p.lafadz : p.amalan;
            
            return `
                <div class="doa-card" data-id="${p.id}">
                    <div class="card-header">
                        <span class="card-id">No. ${p.id}</span>
                        <button class="card-fav-btn ${isFav ? 'active' : ''}" data-id="${p.id}">
                            <i class="${favIconClass}"></i>
                        </button>
                    </div>
                    <div>
                        <h3 class="card-title">${p.title}</h3>
                        <p class="card-arabic-preview" dir="rtl">${arabicPreview}</p>
                        <p class="card-translation-preview">${p.artinya ? p.artinya : 'Klik untuk melihat amalan...'}</p>
                    </div>
                    <div class="card-footer">
                        <span class="card-category">${this.capitalize(p.category)}</span>
                        <span><i class="fa-solid fa-chevron-right"></i></span>
                    </div>
                </div>
            `;
        }).join('');
    }

    // --- Modal Detail Popup ---
    openDetail(doaId) {
        const p = this.prayers.find(item => item.id === doaId);
        if (!p) return;

        this.currentActiveDoa = p;

        this.dom.modalCategory.textContent = this.capitalize(p.category);
        this.dom.modalId.textContent = `No. ${p.id}`;
        this.dom.modalTitle.textContent = p.title;

        // Render Arabic vs Amalan
        if (p.lafadz) {
            this.dom.modalArabic.textContent = p.lafadz;
            this.dom.modalArabic.style.fontSize = `${this.arabicFontSize}px`;
            this.dom.modalArabic.parentElement.classList.remove('hidden');
        } else {
            this.dom.modalArabic.parentElement.classList.add('hidden');
        }

        this.dom.modalLatin.textContent = p.latin || 'Tidak ada tulisan latin.';
        this.dom.modalTranslation.textContent = p.artinya || 'Tidak ada terjemahan.';
        this.dom.modalSource.textContent = p.sumber || 'Hadits/Al-Qur\'an';

        // Check if there is specialized amalan/action description
        if (p.amalan) {
            this.dom.modalAmalan.textContent = p.amalan;
            this.dom.modalAmalanBox.classList.remove('hidden');
        } else {
            this.dom.modalAmalanBox.classList.add('hidden');
        }

        // Update fav button style inside modal
        const isFav = this.favorites.includes(p.id);
        const icon = this.dom.modalFavBtn.querySelector('i');
        const text = this.dom.modalFavBtn.querySelector('span');
        if (isFav) {
            this.dom.modalFavBtn.classList.add('active');
            icon.className = 'fa-solid fa-star';
            text.textContent = 'Favorit';
        } else {
            this.dom.modalFavBtn.classList.remove('active');
            icon.className = 'fa-regular fa-star';
            text.textContent = 'Favorit';
        }

        this.dom.modal.classList.remove('hidden');
    }

    closeDetail() {
        this.dom.modal.classList.add('hidden');
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel(); // Stop any playing text-to-speech
        }
    }

    // --- Doa of the Day / Dashboard Widget ---
    renderRandomDoa() {
        const rand = this.prayers[Math.floor(Math.random() * this.prayers.length)];
        const isFav = this.favorites.includes(rand.id);
        
        this.dom.randomBody.innerHTML = `
            <div class="widget-doa-title" data-id="${rand.id}">${rand.title}</div>
            <div class="widget-doa-arabic" dir="rtl">${rand.lafadz ? rand.lafadz : rand.amalan}</div>
            <div class="widget-doa-translation">"${rand.artinya ? rand.artinya : rand.amalan}"</div>
        `;
    }

    // --- Action triggers (Copy, Share, TTS) ---
    copyCurrentDoa() {
        if (!this.currentActiveDoa) return;
        const p = this.currentActiveDoa;
        const text = `*${p.title}* (Doa No. ${p.id})\n\n${p.lafadz ? p.lafadz + '\n\n' : ''}${p.latin ? '_' + p.latin + '_\n\n' : ''}Artinya: "${p.artinya}"\n\nSumber: ${p.sumber}\n\n-- Shared via DoaOnWeb --`;
        
        this.copyToClipboard(text);
    }

    shareCurrentDoa() {
        if (!this.currentActiveDoa) return;
        const p = this.currentActiveDoa;
        const text = `*${p.title}* (Doa No. ${p.id})\n\n${p.lafadz ? p.lafadz + '\n\n' : ''}Artinya: "${p.artinya}"\n\nSumber: ${p.sumber}`;

        if (navigator.share) {
            navigator.share({
                title: p.title,
                text: text,
                url: window.location.href
            }).catch(() => {});
        } else {
            // Fallback: Copy to clipboard and notify
            this.copyToClipboard(text);
            this.showToast('Konten disalin untuk dibagikan!');
        }
    }

    speakCurrentTranslation() {
        if (!this.currentActiveDoa || !window.speechSynthesis) return;
        
        // Stop any running TTS
        window.speechSynthesis.cancel();

        const p = this.currentActiveDoa;
        const text = `${p.title}. Terjemahan: ${p.artinya}`;
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'id-ID'; // set to Indonesian voice
        utterance.rate = 0.95;
        
        window.speechSynthesis.speak(utterance);
    }

    // --- Digital Tasbih Logic ---
    openTasbih() {
        this.dom.tasbihModal.classList.remove('hidden');
    }

    closeTasbih() {
        this.dom.tasbihModal.classList.add('hidden');
    }

    clickTasbih() {
        this.tasbih.count++;

        this.playTasbihClickSound();

        // Check target hit
        if (this.tasbih.target > 0 && this.tasbih.count >= this.tasbih.target) {
            this.tasbih.lap++;
            this.tasbih.count = 0;
            
            // Success chime alert
            this.playTasbihTargetChime();
            this.showToast(`Target ${this.tasbih.target} tercapai!`);
        }

        this.updateTasbihDisplay();
    }

    resetTasbih() {
        this.tasbih.count = 0;
        this.tasbih.lap = 0;
        this.updateTasbihDisplay();
        this.playTasbihClickSound(true); // low reset pitch
    }

    setTasbihTarget(val) {
        this.tasbih.target = val;
        this.tasbih.count = 0;
        this.tasbih.lap = 0;
        
        this.dom.tasbihTargetLabel.textContent = val === 0 ? "Target: Bebas" : `Target: ${val}`;
        this.updateTasbihDisplay();
        this.playTasbihClickSound();
    }

    updateTasbihDisplay() {
        this.dom.tasbihCount.textContent = String(this.tasbih.count).padStart(2, '0');
        this.dom.tasbihLap.textContent = `Putaran: ${this.tasbih.lap}`;
    }

    // Audio oscillators using Web Audio API (CORS-free & runs local file://)
    playTasbihClickSound(isReset = false) {
        if (!this.tasbih.soundEnabled) return;
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(isReset ? 250 : 800, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(isReset ? 100 : 400, ctx.currentTime + 0.05);
            
            gain.gain.setValueAtTime(0.15, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.05);
        } catch (e) {}
    }

    playTasbihTargetChime() {
        if (!this.tasbih.soundEnabled) return;
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1000, ctx.currentTime);
            osc.frequency.setValueAtTime(1200, ctx.currentTime + 0.1);
            
            gain.gain.setValueAtTime(0.2, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.3);
        } catch (e) {}
    }

    // --- Settings, Themes & Listeners ---
    setupThemes() {
        // Default check theme preference
        const savedTheme = localStorage.getItem('doa_theme') || 'dark';
        if (savedTheme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            this.dom.themeCheckbox.checked = false;
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            this.dom.themeCheckbox.checked = true;
        }

        this.dom.themeCheckbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('doa_theme', 'dark');
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('doa_theme', 'light');
            }
        });
    }

    setupEventListeners() {
        // Sidebar Toggle Mobile
        this.dom.menuToggle.addEventListener('click', () => {
            this.dom.sidebar.classList.add('active');
        });
        
        this.dom.sidebarClose.addEventListener('click', () => {
            this.dom.sidebar.classList.remove('active');
        });

        // Category Filter click triggers
        this.dom.sidebar.addEventListener('click', (e) => {
            const menuItem = e.target.closest('.menu-item');
            if (!menuItem) return;

            // Remove active from all
            this.dom.sidebar.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active'));
            menuItem.classList.add('active');

            const category = menuItem.getAttribute('data-category');
            this.currentCategory = category;

            // Update title
            if (category === 'ALL') {
                this.dom.currentTitle.textContent = "Semua Doa";
                this.dom.currentDesc.textContent = "Kumpulan lengkap 100 doa pilihan sehari-hari.";
            } else if (category === 'FAVORITE') {
                this.dom.currentTitle.textContent = "Doa Favorit Anda";
                this.dom.currentDesc.textContent = "Daftar doa yang Anda beri bintang khusus.";
            } else {
                this.dom.currentTitle.textContent = this.capitalize(category);
                this.dom.currentDesc.textContent = `Doa-doa kategori ${category.toLowerCase()}.`;
            }

            this.filterAndRender();

            // Auto close mobile sidebar
            if (window.innerWidth <= 1024) {
                this.dom.sidebar.classList.remove('active');
            }
        });

        // Search inputs
        this.dom.searchInput.addEventListener('input', (e) => {
            this.currentSearch = e.target.value;
            this.filterAndRender();
        });

        this.dom.clearSearch.addEventListener('click', () => {
            this.dom.searchInput.value = '';
            this.currentSearch = '';
            this.filterAndRender();
            this.dom.searchInput.focus();
        });

        // Sorting
        this.dom.sortSelect.addEventListener('change', (e) => {
            this.currentSort = e.target.value;
            this.filterAndRender();
        });

        // Resizing Arabic text size
        this.dom.fontSizeRange.addEventListener('input', (e) => {
            this.arabicFontSize = parseInt(e.target.value);
            this.dom.fontSizeLabel.textContent = `${this.arabicFontSize}px`;
            this.dom.modalArabic.style.fontSize = `${this.arabicFontSize}px`;
        });

        // Open Detail Modal
        this.dom.doaGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.doa-card');
            const favBtn = e.target.closest('.card-fav-btn');

            if (favBtn) {
                e.stopPropagation(); // prevent modal opening
                const id = parseInt(favBtn.getAttribute('data-id'));
                this.toggleFavorite(id);
                return;
            }

            if (card) {
                const id = parseInt(card.getAttribute('data-id'));
                this.openDetail(id);
            }
        });

        // Random Doa clicks
        this.dom.randomBody.addEventListener('click', (e) => {
            const titleEl = e.target.closest('.widget-doa-title');
            if (titleEl) {
                const id = parseInt(titleEl.getAttribute('data-id'));
                this.openDetail(id);
            }
        });

        this.dom.refreshRandomBtn.addEventListener('click', () => {
            this.renderRandomDoa();
        });

        // Detail Modal actions
        this.dom.modalClose.addEventListener('click', () => this.closeDetail());
        
        // Clicking outside modal closes it
        window.addEventListener('click', (e) => {
            if (e.target === this.dom.modal) this.closeDetail();
            if (e.target === this.dom.tasbihModal) this.closeTasbih();
        });

        this.dom.modalFavBtn.addEventListener('click', () => {
            if (this.currentActiveDoa) {
                this.toggleFavorite(this.currentActiveDoa.id);
                this.openDetail(this.currentActiveDoa.id); // Refresh modal view state
            }
        });

        this.dom.modalCopyBtn.addEventListener('click', () => this.copyCurrentDoa());
        this.dom.modalShareBtn.addEventListener('click', () => this.shareCurrentDoa());
        this.dom.modalTtsBtn.addEventListener('click', () => this.speakCurrentTranslation());

        // Tasbih digital events
        this.dom.tasbihOpenBtn.addEventListener('click', () => this.openTasbih());
        this.dom.tasbihCloseBtn.addEventListener('click', () => this.closeTasbih());
        this.dom.tasbihClickBtn.addEventListener('click', () => this.clickTasbih());
        this.dom.tasbihResetBtn.addEventListener('click', () => this.resetTasbih());
        
        this.dom.tasbihSoundBtn.addEventListener('click', () => {
            this.tasbih.soundEnabled = !this.tasbih.soundEnabled;
            const icon = this.dom.tasbihSoundBtn.querySelector('i');
            if (this.tasbih.soundEnabled) {
                icon.className = 'fa-solid fa-volume-high';
                this.playTasbihClickSound();
            } else {
                icon.className = 'fa-solid fa-volume-xmark';
            }
        });

        // Tasbih Target Selectors
        document.querySelectorAll('.target-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.target-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const val = parseInt(btn.getAttribute('data-target'));
                this.setTasbihTarget(val);
            });
        });
    }

    // --- Helper Utilities ---
    updateBadgeCounts() {
        this.dom.countAll.textContent = this.prayers.length;
        this.dom.countFav.textContent = this.favorites.length;
    }

    capitalize(str) {
        return str.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
    }

    copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            this.showToast('Teks berhasil disalin ke clipboard!');
        }).catch(() => {
            this.showToast('Gagal menyalin teks!');
        });
    }

    showToast(msg) {
        this.dom.toastText.textContent = msg;
        this.dom.toast.classList.remove('hidden');
        this.dom.toast.classList.add('active');
        
        if (this.toastTimeout) clearTimeout(this.toastTimeout);
        
        this.toastTimeout = setTimeout(() => {
            this.dom.toast.classList.remove('active');
            setTimeout(() => this.dom.toast.classList.add('hidden'), 300);
        }, 2200);
    }
}

// Start application
window.addEventListener('DOMContentLoaded', () => {
    new DoaApp();
});
