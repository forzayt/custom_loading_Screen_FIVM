
//SHADED-TEXT - Function for switching words in loading animation

var shadedText = document.querySelector('.shaded-text');
var texts = ["JOINING SERVER", "PREPARING ASSETS", "ESTABLISHING CONNECTION"];
var currentText = 0;

setInterval(function() {
currentText = (currentText + 1) % texts.length;
shadedText.classList.remove('fade-out');
void shadedText.offsetWidth;
shadedText.classList.add('fade-out');
setTimeout(function() {
shadedText.textContent = texts[currentText];
}, 1000);
}, 4000);
//SHADED-TEXT - Function for switching words in loading animation

//PLACEHOLDER - Function for getting handoverdata from lua script
window.addEventListener('DOMContentLoaded', () => {
  console.log(`You are connecting to ${window.nuiHandoverData.serverAddress}`);

  // a thing to note is the use of innerText, not innerHTML: names are user input and could contain bad HTML!
  document.querySelector('#namePlaceholder > span').innerText = window.nuiHandoverData.name;
});
//PLACEHOLDER - Function for getting handoverdata from lua scrip

//RANDOMPHRASES - Phrases generated after your steamname
(function welcometext() {
    var welcomes = ['Begin your exciting new adventure.', 'Discover the wonders of your new city.', 'Open the door to a brand-new chapter.', 'Step into a world of new possibilities.', 'Embrace your fresh beginning.', ];
    var randomWelcome = Math.floor(Math.random() * welcomes.length);
    document.getElementById('welcomeDisplay').innerHTML = welcomes[randomWelcome];
  })();
//RANDOMPHRASES - Phrases generated after your steamname

//FORCE AUDIO PLAYBACK - Direct approach to ensure audio works
(function forceAudioPlayback() {
    const audio = document.getElementById('loading');
    let audioStarted = false;
    
    console.log('Audio element found:', audio);
    console.log('Audio src:', audio.src);
    
    // Function to start audio with multiple attempts
    function forcePlayAudio() {
        if (audioStarted) return;
        
        console.log('Attempting to play audio...');
        
        // Set volume to ensure it's not muted
        audio.volume = 1.0;
        audio.muted = false;
        
        // Try to play
        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                console.log('Audio started successfully!');
                audioStarted = true;
            }).catch(e => {
                console.log('Audio play failed:', e);
                // Try again after a short delay
                setTimeout(() => {
                    if (!audioStarted) {
                        console.log('Retrying audio playback...');
                        audio.play().then(() => {
                            console.log('Audio started on retry!');
                            audioStarted = true;
                        }).catch(e2 => console.log('Retry failed:', e2));
                    }
                }, 1000);
            });
        }
    }
    
    // Try immediately
    forcePlayAudio();
    
    // Try when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', forcePlayAudio);
    } else {
        forcePlayAudio();
    }
    
    // Try when window loads
    window.addEventListener('load', forcePlayAudio);
    
    // Try multiple times with delays
    setTimeout(forcePlayAudio, 500);
    setTimeout(forcePlayAudio, 1000);
    setTimeout(forcePlayAudio, 2000);
    setTimeout(forcePlayAudio, 3000);
    
    // Force play on any user interaction
    const forcePlayOnInteraction = () => {
        console.log('User interaction detected, forcing audio play...');
        forcePlayAudio();
        
        // Remove listeners after first interaction
        document.removeEventListener('click', forcePlayOnInteraction);
        document.removeEventListener('keydown', forcePlayOnInteraction);
        document.removeEventListener('mousedown', forcePlayOnInteraction);
        document.removeEventListener('touchstart', forcePlayOnInteraction);
        document.removeEventListener('scroll', forcePlayOnInteraction);
    };
    
    // Listen for any user interaction
    document.addEventListener('click', forcePlayOnInteraction);
    document.addEventListener('keydown', forcePlayOnInteraction);
    document.addEventListener('mousedown', forcePlayOnInteraction);
    document.addEventListener('touchstart', forcePlayOnInteraction);
    document.addEventListener('scroll', forcePlayOnInteraction);
    
    // Try on visibility change
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            console.log('Page became visible, trying audio...');
            forcePlayAudio();
        }
    });
    
    // Try on focus
    window.addEventListener('focus', () => {
        console.log('Window focused, trying audio...');
        forcePlayAudio();
    });
    
    // Auto-restart when audio ends
    audio.addEventListener('ended', function() {
        console.log('Audio ended, restarting...');
        if (audioStarted) {
            audio.play().catch(e => console.log('Auto-restart failed:', e));
        }
    });
    
    // Handle audio errors
    audio.addEventListener('error', function(e) {
        console.log('Audio error:', e);
    });
    
    // Log audio state
    audio.addEventListener('loadstart', () => console.log('Audio loading started'));
    audio.addEventListener('canplay', () => console.log('Audio can play'));
    audio.addEventListener('playing', () => console.log('Audio is playing'));
    
})();
//FORCE AUDIO PLAYBACK - Direct approach to ensure audio works
  