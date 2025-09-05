"use strict";
class MusicPlayer {
    constructor() {
        this.musicFiles = [];
        this.currentIndex = -1;
        this.audioPlayer = document.getElementById('audioPlayer');
        this.musicList = document.getElementById('musicList');
        this.currentTitle = document.getElementById('currentTitle');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.initializeEventListeners();
        this.loadStoredMusic();
    }
    initializeEventListeners() {
        const fileInput = document.getElementById('fileInput');
        const addMusicBtn = document.getElementById('addMusicBtn');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        addMusicBtn.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => this.handleFileSelection(e));
        prevBtn.addEventListener('click', () => this.previousTrack());
        nextBtn.addEventListener('click', () => this.nextTrack());
        this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
        this.audioPlayer.addEventListener('ended', () => this.nextTrack());
        this.audioPlayer.addEventListener('play', () => this.playPauseBtn.textContent = '⏸️');
        this.audioPlayer.addEventListener('pause', () => this.playPauseBtn.textContent = '▶️');
    }
    handleFileSelection(event) {
        const input = event.target;
        const files = input.files;
        if (files) {
            Array.from(files).forEach(file => {
                if (file.type.startsWith('audio/')) {
                    this.addMusicFile(file);
                }
            });
        }
    }
    addMusicFile(file) {
        const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
        const url = URL.createObjectURL(file);
        const musicFile = {
            id,
            name: file.name.replace(/\.[^/.]+$/, ""),
            file,
            url
        };
        this.musicFiles.push(musicFile);
        this.renderMusicList();
        this.saveToStorage();
    }
    renderMusicList() {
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
                if (!e.target.classList.contains('delete-btn')) {
                    this.playTrack(index);
                }
            });
            const deleteBtn = musicItem.querySelector('.delete-btn');
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteTrack(music.id);
            });
            this.musicList.appendChild(musicItem);
        });
    }
    playTrack(index) {
        if (index >= 0 && index < this.musicFiles.length) {
            this.currentIndex = index;
            const music = this.musicFiles[index];
            this.audioPlayer.src = music.url;
            this.audioPlayer.play();
            this.currentTitle.textContent = music.name;
            this.renderMusicList();
        }
    }
    togglePlayPause() {
        if (this.audioPlayer.paused) {
            this.audioPlayer.play();
        }
        else {
            this.audioPlayer.pause();
        }
    }
    previousTrack() {
        if (this.currentIndex > 0) {
            this.playTrack(this.currentIndex - 1);
        }
    }
    nextTrack() {
        if (this.currentIndex < this.musicFiles.length - 1) {
            this.playTrack(this.currentIndex + 1);
        }
    }
    deleteTrack(id) {
        const index = this.musicFiles.findIndex(music => music.id === id);
        if (index !== -1) {
            URL.revokeObjectURL(this.musicFiles[index].url);
            this.musicFiles.splice(index, 1);
            if (this.currentIndex === index) {
                this.audioPlayer.pause();
                this.audioPlayer.src = '';
                this.currentTitle.textContent = 'Aucune musique sélectionnée';
                this.currentIndex = -1;
            }
            else if (this.currentIndex > index) {
                this.currentIndex--;
            }
            this.renderMusicList();
            this.saveToStorage();
        }
    }
    saveToStorage() {
        const musicData = this.musicFiles.map(music => ({
            id: music.id,
            name: music.name,
            fileName: music.file.name
        }));
        localStorage.setItem('musicPlayerData', JSON.stringify(musicData));
    }
    loadStoredMusic() {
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
