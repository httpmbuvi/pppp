// js/db.js
// LocalStorage Database Mockup for Dankit Stream

const defaultVideos = [
    {
        id: 1,
        title: "The Dark Knight Returns",
        type: "Movie",
        category: "Action",
        views: "1.2M",
        status: "Active",
        access: "Premium",
        url: "https://www.w3schools.com/html/mov_bbb.mp4",
        poster: "https://images.unsplash.com/photo-1534809027769-b00d750a6bac?auto=format&fit=crop&q=80",
        description: "A retired vigilante returns to save his city from a new threat."
    },
    {
        id: 2,
        title: "Stranger Things - S04E01",
        type: "Series",
        category: "Sci-Fi",
        views: "850K",
        status: "Active",
        access: "Free",
        url: "https://www.w3schools.com/html/mov_bbb.mp4",
        poster: "https://images.unsplash.com/photo-1614145121029-83a9f7b68bf4?auto=format&fit=crop&q=80",
        description: "The crew faces a new supernatural enemy in Hawkins."
    },
    {
        id: 3,
        title: "Interstellar",
        type: "Movie",
        category: "Sci-Fi",
        views: "2.1M",
        status: "Draft",
        access: "Premium",
        url: "https://www.w3schools.com/html/mov_bbb.mp4",
        poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80",
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival."
    },
    {
        id: 4,
        title: "The Hangover",
        type: "Movie",
        category: "Comedy",
        views: "3.4M",
        status: "Active",
        url: "https://www.w3schools.com/html/mov_bbb.mp4",
        poster: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&q=80",
        description: "Three buddies wake up from a bachelor party in Las Vegas, with no memory of the previous night."
    }
];

const defaultSettings = {
    siteName: "Dankit Stream",
    accentColor: "#E50914"
};

// Initialize DB
function initDB() {
    if (!localStorage.getItem('dankit_videos')) {
        localStorage.setItem('dankit_videos', JSON.stringify(defaultVideos));
    }
    if (!localStorage.getItem('dankit_settings')) {
        localStorage.setItem('dankit_settings', JSON.stringify(defaultSettings));
    }
}

// Ensure DB is initialized immediately
initDB();

const DB = {
    getVideos: function() {
        return JSON.parse(localStorage.getItem('dankit_videos')) || [];
    },
    
    saveVideos: function(videos) {
        localStorage.setItem('dankit_videos', JSON.stringify(videos));
    },
    
    addVideo: function(videoData) {
        const videos = this.getVideos();
        // Generate a simple ID
        const newId = videos.length > 0 ? Math.max(...videos.map(v => v.id)) + 1 : 1;
        
        const newVideo = {
            id: newId,
            title: videoData.title,
            type: videoData.type,
            category: videoData.category,
            views: "0",
            status: "Active",
            access: videoData.access || "Premium",
            url: videoData.url || "",
            poster: videoData.poster || "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80",
            description: videoData.description || ""
        };
        
        videos.unshift(newVideo); // Add to beginning
        this.saveVideos(videos);
        return newVideo;
    },
    
    deleteVideo: function(id) {
        let videos = this.getVideos();
        videos = videos.filter(v => v.id !== id);
        this.saveVideos(videos);
    },
    
    getVideoById: function(id) {
        const videos = this.getVideos();
        return videos.find(v => v.id == id);
    }
};

// IndexedDB Helper for storing large video blobs locally
const VideoStorage = {
    init: function() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('DankitVideosDB', 1);
            request.onupgradeneeded = (e) => {
                e.target.result.createObjectStore('videos');
            };
            request.onsuccess = (e) => resolve(e.target.result);
            request.onerror = (e) => reject(e);
        });
    },
    saveVideoFile: async function(id, fileBlob) {
        try {
            const db = await this.init();
            return new Promise((resolve, reject) => {
                const tx = db.transaction('videos', 'readwrite');
                tx.objectStore('videos').put(fileBlob, id);
                tx.oncomplete = () => resolve();
                tx.onerror = () => reject();
            });
        } catch(e) { console.error('IDB Save Error', e); }
    },
    getVideoFile: async function(id) {
        try {
            const db = await this.init();
            return new Promise((resolve, reject) => {
                const tx = db.transaction('videos', 'readonly');
                const req = tx.objectStore('videos').get(Number(id));
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => reject();
            });
        } catch(e) { console.error('IDB Get Error', e); return null; }
    }
};
