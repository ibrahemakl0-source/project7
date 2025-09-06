/**
 * Main JavaScript file for the Arabic Learning Website
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize audio elements for exams and exercises
    const questionAudio = document.getElementById('question-audio');
    if (questionAudio) {
        questionAudio.addEventListener('ended', function() {
            // Auto-replay option for listening exercises
            setTimeout(() => {
                this.play();
            }, 3000); // Replay after 3 seconds
        });
    }
    
    // Add animation classes to elements as they come into view
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.feature-card, .lesson-card, .vocabulary-container, .exam-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.classList.add('animate-fade-in');
            }
        });
    };
    
    // Run on initial load
    animateOnScroll();
    
    // Run on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Handle audio player functionality
    const audioPlayers = document.querySelectorAll('.audio-player');
    
    audioPlayers.forEach(player => {
        player.addEventListener('click', function() {
            const icon = this.querySelector('i');
            
            if (icon.classList.contains('fa-play')) {
                // Reset all other players first
                audioPlayers.forEach(p => {
                    const pIcon = p.querySelector('i');
                    pIcon.classList.remove('fa-pause');
                    pIcon.classList.add('fa-play');
                });
                
                // Play this audio
                icon.classList.remove('fa-play');
                icon.classList.add('fa-pause');
                
                // In a real implementation, you would play the actual audio file here
                // For demonstration, we'll just switch back after 2 seconds
                setTimeout(() => {
                    icon.classList.remove('fa-pause');
                    icon.classList.add('fa-play');
                }, 2000);
            } else {
                // Pause this audio
                icon.classList.remove('fa-pause');
                icon.classList.add('fa-play');
                
                // In a real implementation, you would pause the actual audio file here
            }
        });
    });
    
    // Handle play buttons for exercises and exams
    const playButtons = document.querySelectorAll('.play-button');
    playButtons.forEach(button => {
        button.addEventListener('click', function() {
            const audioPath = this.getAttribute('data-audio');
            if (audioPath) {
                // Find the closest audio element or create one if not found
                let audioElement = this.parentElement.querySelector('audio');
                if (!audioElement) {
                    const audioContainer = this.parentElement.querySelector('.audio-container');
                    if (audioContainer) {
                        audioElement = audioContainer.querySelector('audio');
                    } else {
                        // Create a temporary audio element
                        audioElement = document.createElement('audio');
                        audioElement.style.display = 'none';
                        this.parentElement.appendChild(audioElement);
                    }
                }
                
                // Set the source and play
                audioElement.src = audioPath;
                audioElement.load();
                audioElement.play();
            }
        });
    });

    
    // Handle exam option selection
    const examOptions = document.querySelectorAll('.exam-option');
    
    examOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove selected class from all siblings
            const siblings = Array.from(this.parentNode.children);
            siblings.forEach(sib => sib.classList.remove('selected'));
            
            // Add selected class to this option
            this.classList.add('selected');
        });
    });
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a, .hero a, .getting-started a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') && link.getAttribute('href').startsWith('#')) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            });
        }
    });
});