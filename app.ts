interface MusicFile {
    id: string;
    name: string;
    file: File;
    url: string;
}

class MusicPlayer {
    private musicFiles: MusicFile[] = [];
    private currentIndex: number = -1;
    private audioPlayer: HTMLAudioElement;
    private musicList: HTMLElement;
    private currentTitle: HTMLElement;
    private playPauseBtn: HTMLButtonElement;

    constructor() {
        this.audioPlayer = document.getElementById('audioPlayer') as HTMLAudioElement;
        this.musicList = document.getElementById('musicList') as HTMLElement;
        this.currentTitle = document.getElementById('currentTitle') as HTMLElement;
        this.playPauseBtn = document.getElementById('playPauseBtn') as HTMLButtonElement;

        this.initializeEventListeners();
        this.loadStoredMusic();
    }

    private initializeEventListeners(): void {
        const fileInput = document.getElementById('fileInput') as HTMLInputElement;
        const addMusicBtn = document.getElementById('addMusicBtn') as HTMLButtonElement;
        const prevBtn = document.getElementById('prevBtn') as HTMLButtonElement;
        const nextBtn = document.getElementById('nextBtn') as HTMLButtonElement;

        addMusicBtn.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => this.handleFileSelection(e));
        
        prevBtn.addEventListener('click', () => this.previousTrack());
        nextBtn.addEventListener('click', () => this.nextTrack());
        this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());

        this.audioPlayer.addEventListener('ended', () => this.nextTrack());
        this.audioPlayer.addEventListener('play', () => this.playPauseBtn.textContent = '⏸️');
        this.audioPlayer.addEventListener('pause', () => this.playPauseBtn.textContent = '▶️');
    }

    private handleFileSelection(event: Event): void {
        const input = event.target as HTMLInputElement;
        const files = input.files;
        
        if (files) {
            Array.from(files).forEach(file => {
                if (file.type.startsWith('audio/')) {
                    this.addMusicFile(file);
                }
            });
        }
    }

    private addMusicFile(file: File): void {
        const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
        const url = URL.createObjectURL(file);
        
        const musicFile: MusicFile = {
            id,
            name: file.name.replace(/\.[^/.]+$/, ""),
            file,
            url
        };

        this.musicFiles.push(musicFile);
        this.renderMusicList();
        this.saveToStorage();
    }

    private renderMusicList(): void {
        this.musicList.innerHTML = '';
        
        this.musicFiles.forEach((music, index) => {
            const musicItem = document.createElement('div');
            musicItem.className = 'music-item';
            if (index === this.currentIndex) {
                musicItem.classList.add('active');
            }

            musicItem.innerHTML = `
                <span class="music-title">${music.name}</span>
                <button class="delete-btn" data-id="${music.id}">🗑️</button>
            `;

            musicItem.addEventListener('click', (e) => {
                if (!(e.target as HTMLElement).classList.contains('delete-btn')) {
                    this.playTrack(index);
                }
            });

            const deleteBtn = musicItem.querySelector('.delete-btn') as HTMLButtonElement;
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteTrack(music.id);
            });

            this.musicList.appendChild(musicItem);
        });
    }

    private playTrack(index: number): void {
        if (index >= 0 && index < this.musicFiles.length) {
            this.currentIndex = index;
            const music = this.musicFiles[index];
            
            this.audioPlayer.src = music.url;
            this.audioPlayer.play();
            this.currentTitle.textContent = music.name;
            
            this.renderMusicList();
        }
    }

    private togglePlayPause(): void {
        if (this.audioPlayer.paused) {
            this.audioPlayer.play();
        } else {
            this.audioPlayer.pause();
        }
    }

    private previousTrack(): void {
        if (this.currentIndex > 0) {
            this.playTrack(this.currentIndex - 1);
        }
    }

    private nextTrack(): void {
        if (this.currentIndex < this.musicFiles.length - 1) {
            this.playTrack(this.currentIndex + 1);
        }
    }

    private deleteTrack(id: string): void {
        const index = this.musicFiles.findIndex(music => music.id === id);
        if (index !== -1) {
            URL.revokeObjectURL(this.musicFiles[index].url);
            this.musicFiles.splice(index, 1);
            
            if (this.currentIndex === index) {
                this.audioPlayer.pause();
                this.audioPlayer.src = '';
                this.currentTitle.textContent = 'Aucune musique sélectionnée';
                this.currentIndex = -1;
            } else if (this.currentIndex > index) {
                this.currentIndex--;
            }
            
            this.renderMusicList();
            this.saveToStorage();
        }
    }

    private saveToStorage(): void {
        const musicData = this.musicFiles.map(music => ({
            id: music.id,
            name: music.name,
            fileName: music.file.name
        }));
        localStorage.setItem('musicPlayerData', JSON.stringify(musicData));
    }

    private loadStoredMusic(): void {
        const stored = localStorage.getItem('musicPlayerData');
        if (stored) {
            // Note: Les fichiers ne peuvent pas être restaurés depuis localStorage
            // L'utilisateur devra les ajouter à nouveau
            localStorage.removeItem('musicPlayerData');
        }
    }
}

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', () => {
    new MusicPlayer();
    
    // Enregistrement du service worker pour PWA
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(registration => console.log('SW registered'))
            .catch(error => console.log('SW registration failed'));
    }
});