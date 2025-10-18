   // Initialize Typed.js for advanced typewriter effect
        const typed = new Typed('#typewriter', {
            strings: [
                'My Dearest Silver, the Love of My Life...',
                'You make every day brighter...',
                'My heart belongs to you forever...',
                'Together, we’ll write our love story...'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 1500,
            loop: true,
            showCursor: true,
            cursorChar: '|',
            onComplete: (self) => {
                setTimeout(() => {
                    self.cursor.style.animation = 'none';
                }, 5000);
            }
        });

        // Create floating hearts
        function createHeart() {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = Math.random() * 3 + 3 + 's';
            document.body.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 6000);
        }

        setInterval(createHeart, 500);

        // Reveal hidden message with confetti
        const revealBtn = document.getElementById('reveal-btn');
        const hiddenMessage = document.getElementById('hidden-message');

        revealBtn.addEventListener('click', () => {
            hiddenMessage.style.display = 'block';
            revealBtn.style.display = 'none';
            typed.stop();
            document.querySelector('.prompt').style.display = 'none';

            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#ff4081', '#d5006d', '#ffccd5']
            });

            for (let i = 0; i < 10; i++) {
                setTimeout(createHeart, i * 100);
            }
        });

        // Audio control
        // const audioBtn = document.getElementById('audio-btn');
        // const audio = document.getElementById('background-audio');
        // let isPlaying = false;

        // audioBtn.addEventListener('click', () => {
        //     if (isPlaying) {
        //         audio.pause();
        //         audioBtn.textContent = 'Play Our Song';
        //         isPlaying = false;
        //     } else {
        //         audio.play().catch(() => {
        //             console.log('Audio playback requires user interaction.');
        //         });
        //         audioBtn.textContent = 'Pause Our Song';
        //         isPlaying = true;
        //     }
        // });

        // Gallery image click to enlarge
        const galleryImages = document.querySelectorAll('.gallery img');
        galleryImages.forEach(img => {
            img.addEventListener('click', () => {
                img.style.transform = img.style.transform === 'scale(1.5)' ? 'scale(1)' : 'scale(1.5)';
            });
        });

        // Love letter animation
        const letterBtn = document.getElementById('letter-btn');
        const envelope = document.getElementById('envelope');
        const letterContent = document.getElementById('letter-content');

        letterBtn.addEventListener('click', () => {
            envelope.classList.add('open');
            letterBtn.style.display = 'none';
            setTimeout(() => {
                letterContent.classList.add('show');
                confetti({
                    particleCount: 50,
                    spread: 50,
                    origin: { y: 0.8 },
                    colors: ['#ff4081', '#d5006d']
                });
            }, 1000);
        });