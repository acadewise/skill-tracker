document.addEventListener('DOMContentLoaded', function() {
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    const practiceButtons = document.querySelectorAll('.practice-btn');
    practiceButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const originalText = this.textContent;
            this.textContent = '🔥 Starting Session...';
            this.style.background = 'linear-gradient(135deg, #43e97b, #38f9d7)';
            this.style.color = '#0f0f23';
            
            setTimeout(() => {
                this.textContent = '✨ Session Active!';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.background = '';
                    this.style.color = '';
                }, 1500);
            }, 1000);
        });
    });

    const goalItems = document.querySelectorAll('.goal-item:not(.completed)');
    goalItems.forEach(item => {
        item.addEventListener('click', function() {
            const checkbox = this.querySelector('.goal-checkbox');
            const reward = this.querySelector('.goal-reward');
            
            if (!this.classList.contains('completed')) {
                checkbox.classList.add('checked');
                this.classList.add('completed');
                
                const xpValue = parseInt(reward.textContent.replace('+', '').replace(' XP', ''));
                reward.style.animation = 'bounce 0.5s ease';
                
                setTimeout(() => {
                    reward.style.animation = '';
                }, 500);
                
                const notification = document.createElement('div');
                notification.style.cssText = `
                    position: fixed;
                    top: 100px;
                    right: 30px;
                    background: linear-gradient(135deg, #43e97b, #38f9d7);
                    color: #0f0f23;
                    padding: 1rem 2rem;
                    border-radius: 15px;
                    font-weight: 700;
                    z-index: 1000;
                    animation: slideIn 0.5s ease;
                    box-shadow: 0 10px 30px rgba(67, 233, 123, 0.3);
                `;
                notification.textContent = `+${xpValue} XP earned! 🎉`;
                document.body.appendChild(notification);
                
                setTimeout(() => {
                    notification.style.animation = 'slideOut 0.5s ease';
                    setTimeout(() => {
                        notification.remove();
                    }, 500);
                }, 2000);
            }
        });
    });

    const addSkillBtn = document.querySelector('.add-skill-btn');
    if (addSkillBtn) {
        addSkillBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-check"></i> Skill Added!';
            this.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
            this.style.color = 'white';
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-plus"></i> Add Skill';
                this.style.background = '';
                this.style.color = '';
            }, 2000);
        });
    }

    const achievementCards = document.querySelectorAll('.achievement-card.unlocked');
    achievementCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
        }, 600 + (index * 100));
    });

    function createFloatingEmojis() {
        const emojis = ['✨', '🚀', '💡', '🔥', '⚡', '🎯', '💪', '🏆'];
        
        setInterval(() => {
            const emoji = document.createElement('div');
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.cssText = `
                position: fixed;
                bottom: -50px;
                left: ${Math.random() * 100}%;
                font-size: ${Math.random() * 20 + 20}px;
                opacity: 0.6;
                pointer-events: none;
                z-index: 0;
                animation: floatUp 5s linear;
            `;
            document.body.appendChild(emoji);
            
            setTimeout(() => {
                emoji.remove();
            }, 5000);
        }, 3000);
    }

    createFloatingEmojis();

    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        @keyframes floatUp {
            from {
                bottom: -50px;
                opacity: 0.6;
            }
            to {
                bottom: 100vh;
                opacity: 0;
            }
        }
        
        @keyframes bounce {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.3); }
        }
    `;
    document.head.appendChild(style);

    const xpFill = document.querySelector('.xp-fill');
    if (xpFill) {
        xpFill.style.width = '0%';
        setTimeout(() => {
            xpFill.style.width = '62%';
        }, 500);
    }
});
