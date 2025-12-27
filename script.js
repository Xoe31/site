// Profile Data - Buradan kendi bilgilerinizi düzenleyebilirsiniz
const profileData = {
    name: "xoefr",
    location: "Londra",
    quote: "Ride or die — that's the code we live by.",
    quoteAuthor: "Oceantr",
    discordStatus: "online",
    profileImage: "https://cdn.discordapp.com/avatars/1186665356572512387/78064d56fcf0946bfb7195b369ce421c.webp?size=1024",
    bannerImage: "https://cdn.discordapp.com/banners/1186665356572512387/9ae0dbbc7fea99cc113d7eba2c64f604.webp?size=1024",
    discordServer: {
        name: "Oceantr",
        invite: "https://discord.gg/oceantr"
    },
    socialLinks: {
        youtube: "https://www.youtube.com/@XoE22",
        github: "https://github.com/xoefr"
    },
    spotify: {
        trackId: "3STIi4I7eGMJJJhGRIfVli",
        trackUrl: "https://open.spotify.com/intl-tr/track/3STIi4I7eGMJJJhGRIfVli?si=11cedf5def67401e",
        title: "Wish - Audiomack Trap Symphony Version",
        artist: "Trippie Redd"
    }
};

// Sayfa yüklendiğinde çalışacak fonksiyonlar
document.addEventListener('DOMContentLoaded', () => {
    initializeProfile();
    updateTime();
    initializeSpotify();
    initializeBackgroundMusic();
    setInterval(updateTime, 60000); // Her dakika güncelle
});

// Profil bilgilerini yükle
function initializeProfile() {
    const profileName = document.getElementById('profile-name');
    const location = document.getElementById('location');
    const quote = document.getElementById('quote');
    const quoteAuthor = document.querySelector('.quote-author');
    const profileImgCenter = document.getElementById('profile-img-center');

    if (profileName) profileName.textContent = profileData.name;
    if (location) location.textContent = profileData.location;
    if (quote) quote.innerHTML = `"${profileData.quote}"`;
    if (quoteAuthor) quoteAuthor.textContent = `- ${profileData.quoteAuthor}`;
    
    // Profil resmini ayarla
    if (profileImgCenter && profileData.profileImage) {
        profileImgCenter.src = profileData.profileImage;
        profileImgCenter.alt = profileData.name;
    }

    // Banner resmi varsa ekle
    if (profileData.bannerImage) {
        const bannerSection = document.querySelector('.banner-section');
        if (bannerSection) {
            bannerSection.style.backgroundImage = `url(${profileData.bannerImage})`;
            bannerSection.style.backgroundSize = 'cover';
            bannerSection.style.backgroundPosition = 'center';
            bannerSection.style.backgroundBlendMode = 'overlay';
        }
    }
}

// Zaman bilgisini güncelle
function updateTime() {
    const timeInfo = document.getElementById('time-info');
    if (!timeInfo) return;

    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes.toString().padStart(2, '0');
    const timeString = `${displayHours}:${displayMinutes} ${ampm}`;
    
    // UTC offset (Londra için UTC+0, Türkiye için UTC+3)
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const userTime = new Date().toLocaleString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZone: timezone
    });
    
    timeInfo.textContent = `${timeString} my time is ${userTime} for you.`;
}

// Spotify player'ı başlat
function initializeSpotify() {
    const spotifyTitle = document.getElementById('spotify-title');
    const spotifyArtist = document.getElementById('spotify-artist');
    const spotifyPlayer = document.getElementById('spotify-player');
    
    if (profileData.spotify) {
        // Şarkı bilgilerini göster
        if (spotifyTitle) {
            spotifyTitle.textContent = profileData.spotify.title;
        }
        if (spotifyArtist) {
            spotifyArtist.textContent = profileData.spotify.artist;
        }
        
        // Spotify iframe embed ekle (transparan)
        if (spotifyPlayer) {
            const trackId = profileData.spotify.trackId;
            spotifyPlayer.src = `https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0&t=0`;
            spotifyPlayer.style.display = 'block';
            spotifyPlayer.style.background = 'transparent';
        }
    }
}

// Arka planda çalan müziği başlat
function initializeBackgroundMusic() {
    if (!profileData.spotify) return;
    
    const backgroundPlayer = document.getElementById('spotify-background-player');
    if (!backgroundPlayer) return;
    
    const trackId = profileData.spotify.trackId;
    // Spotify embed URL - otomatik çalma için
    backgroundPlayer.src = `https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0&autoplay=true`;
    
    // Kullanıcı etkileşimi sonrası çalmayı başlat
    let musicStarted = false;
    
    const startMusic = () => {
        if (!musicStarted && backgroundPlayer) {
            try {
                // Iframe içindeki play butonunu tetiklemek için
                const iframe = backgroundPlayer;
                if (iframe.contentWindow) {
                    // Spotify iframe'i yüklendiğinde otomatik çalacak
                    musicStarted = true;
                }
            } catch (e) {
                console.log('Spotify player başlatılamadı:', e);
            }
        }
    };
    
    // Sayfa yüklendiğinde çalmayı dene
    window.addEventListener('load', () => {
        setTimeout(startMusic, 1000);
    });
    
    // Kullanıcı sayfaya tıkladığında çalmayı başlat
    document.addEventListener('click', startMusic, { once: true });
    document.addEventListener('touchstart', startMusic, { once: true });
    document.addEventListener('keydown', startMusic, { once: true });
}

// Smooth scroll ve animasyonlar için
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animasyon için elementleri gözle
document.addEventListener('DOMContentLoaded', () => {
    const glassCard = document.querySelector('.glass-card');
    if (glassCard) {
        glassCard.style.opacity = '0';
        glassCard.style.transform = 'translateY(20px)';
        glassCard.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(glassCard);
    }
});
