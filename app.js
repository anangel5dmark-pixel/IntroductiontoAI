// App Javascript for Introduction to AI Homepage

document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initRevealOnScroll();
    initHeroParticles();
    initAppShowcase();
    initLLMPlayground();
    initTokenizer();
    initMLPlayground();
});

// 1. Header Scroll Effect
function initHeader() {
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// 2. Reveal on Scroll Animation
function initRevealOnScroll() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const checkReveal = () => {
        const triggerBottom = window.innerHeight * 0.85;
        revealElements.forEach(el => {
            const top = el.getBoundingClientRect().top;
            if (top < triggerBottom) {
                el.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', checkReveal);
    checkReveal(); // Run once initially
}

// 3. Hero Particles Background (Neural Network Visualizer)
function initHeroParticles() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    const maxParticles = 60;
    
    const resizeCanvas = () => {
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.6;
            this.vy = (Math.random() - 0.5) * 0.6;
            this.radius = Math.random() * 2 + 1;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
            if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 242, 254, 0.4)';
            ctx.fill();
        }
    }
    
    const setupParticles = () => {
        particles = [];
        for (let i = 0; i < maxParticles; i++) {
            particles.push(new Particle());
        }
    };
    
    setupParticles();
    
    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw connections
        ctx.strokeStyle = 'rgba(0, 242, 254, 0.04)';
        ctx.lineWidth = 1;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        
        // Draw and update particles
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        requestAnimationFrame(animate);
    };
    
    animate();
}

// 4. AI in Everyday Apps Showcase
const appShowcaseData = {
    netflix: {
        name: 'Netflix',
        category: 'Entertainment',
        logo: 'images/icon_netflix.png',
        tech: ['Collaborative Filtering', 'Deep Learning', 'Bandit Algorithms'],
        desc: 'Netflix uses sophisticated recommendation algorithms to predict content preferences. By analyzing viewing history, user interactions, ratings, and content metadata, their models calculate a personalized "similarity score" for thousands of titles in real-time.',
        sliders: [
            { id: 'genre', label: 'Genre Alignment (Sci-Fi vs. Drama)', min: 0, max: 100, val: 75 },
            { id: 'recency', label: 'Recency Bias (New Releases)', min: 0, max: 100, val: 30 },
            { id: 'niche', label: 'Discovery Mode (Popular vs. Niche)', min: 0, max: 100, val: 40 }
        ],
        simulate: (vals) => {
            // Recommendation Generator
            const sciFiW = vals.genre / 100;
            const newW = vals.recency / 100;
            const nicheW = vals.niche / 100;
            
            const database = [
                { title: 'Interstellar', baseScore: 90, sciFi: 0.95, new: 0.2, niche: 0.3 },
                { title: 'Black Mirror', baseScore: 88, sciFi: 0.85, new: 0.5, niche: 0.5 },
                { title: 'Stranger Things', baseScore: 94, sciFi: 0.70, new: 0.6, niche: 0.1 },
                { title: 'AI: The Next Era', baseScore: 85, sciFi: 0.90, new: 0.95, niche: 0.8 },
                { title: 'Coherence', baseScore: 80, sciFi: 0.98, new: 0.1, niche: 0.9 },
                { title: 'The Crown', baseScore: 92, sciFi: 0.05, new: 0.4, niche: 0.2 },
                { title: 'Chef\'s Table', baseScore: 85, sciFi: 0.00, new: 0.3, niche: 0.6 }
            ];
            
            return database.map(item => {
                const genreScore = (item.sciFi * sciFiW + (1 - item.sciFi) * (1 - sciFiW)) * 40;
                const recencyScore = (item.new * newW + (1 - item.new) * (1 - newW)) * 30;
                const nicheScore = (item.niche * nicheW + (1 - item.niche) * (1 - nicheW)) * 30;
                const match = Math.round((genreScore + recencyScore + nicheScore) * 0.7 + item.baseScore * 0.3);
                return { name: item.title, score: Math.min(match, 100) + '%' };
            }).sort((a,b) => parseInt(b.score) - parseInt(a.score)).slice(0, 4);
        }
    },
    tving: {
        name: 'TVING',
        category: 'Local OTT',
        logo: 'images/TVING.png',
        tech: ['Dynamic Personalization', 'Time-series Forecasting', 'User Profiling'],
        desc: 'TVING implements specialized Recommendation Models tailored for domestic content consumers, accounting for trending broadcasts, real-time viewership spikes, and demographic-specific viewing patterns.',
        sliders: [
            { id: 'variety', label: 'Variety Shows vs. Drama', min: 0, max: 100, val: 50 },
            { id: 'trending', label: 'Real-time Trending Factor', min: 0, max: 100, val: 80 }
        ],
        simulate: (vals) => {
            const varW = vals.variety / 100;
            const trendW = vals.trending / 100;
            
            const database = [
                { title: '환승연애 (EXchange)', variety: 0.9, trend: 0.95 },
                { title: '유 퀴즈 온 더 블럭', variety: 0.85, trend: 0.7 },
                { title: '선재 업고 튀어', variety: 0.1, trend: 0.99 },
                { title: '눈물의 여왕', variety: 0.05, trend: 0.9 },
                { title: '크라임씬 리턴즈', variety: 0.95, trend: 0.8 }
            ];
            
            return database.map(item => {
                const typeScore = (item.variety * varW + (1 - item.variety) * (1 - varW)) * 50;
                const trendScore = item.trend * trendW * 50;
                const match = Math.round(typeScore + trendScore);
                return { name: item.title, score: Math.min(match, 100) + '%' };
            }).sort((a,b) => parseInt(b.score) - parseInt(a.score)).slice(0, 4);
        }
    },
    spotify: {
        name: 'Spotify',
        category: 'Music Streaming',
        logo: 'images/icon_spotify.png',
        tech: ['Collaborative Filtering', 'Natural Language Processing (NLP)', 'Audio Analysis'],
        desc: 'Spotify analyzes raw audio files using Neural Networks to extract sonic features like tempo, key, danceability, and energy. Combining this metadata with millions of user playlist configurations outputs custom lists like Discover Weekly.',
        sliders: [
            { id: 'energy', label: 'Acousticness vs. High Energy', min: 0, max: 100, val: 80 },
            { id: 'dance', label: 'Danceability & Tempo', min: 0, max: 100, val: 70 },
            { id: 'popularity', label: 'Mainstream vs. Indie Discovery', min: 0, max: 100, val: 30 }
        ],
        simulate: (vals) => {
            const energyW = vals.energy / 100;
            const danceW = vals.dance / 100;
            const popW = vals.popularity / 100;
            
            const database = [
                { title: 'Hyperpop Beats', energy: 0.95, dance: 0.9, pop: 0.4 },
                { title: 'Lo-fi Study Session', energy: 0.15, dance: 0.2, pop: 0.8 },
                { title: 'Acoustic Guitar Classics', energy: 0.08, dance: 0.1, pop: 0.7 },
                { title: 'Synthwave Nightride', energy: 0.85, dance: 0.8, pop: 0.3 },
                { title: 'Top Hits Radio', energy: 0.75, dance: 0.75, pop: 0.99 }
            ];
            
            return database.map(item => {
                const enScore = (item.energy * energyW + (1 - item.energy) * (1 - energyW)) * 35;
                const daScore = (item.dance * danceW + (1 - item.dance) * (1 - danceW)) * 35;
                const poScore = (item.pop * popW + (1 - item.pop) * (1 - popW)) * 30;
                const match = Math.round(enScore + daScore + poScore);
                return { name: item.title, score: Math.min(match, 100) + '%' };
            }).sort((a,b) => parseInt(b.score) - parseInt(a.score)).slice(0, 4);
        }
    },
    youtube: {
        name: 'YouTube',
        category: 'Video Sharing',
        logo: 'images/icon_youtube.png',
        tech: ['Deep Neural Networks', 'Reinforcement Learning', 'Real-time Ranking'],
        desc: 'YouTube implements a two-stage recommender: Candidate Generation (narrowing down millions of videos to hundreds) and Ranking (scoring candidate videos based on watch-time metrics and satisfaction surveys).',
        sliders: [
            { id: 'retention', label: 'Watch Duration Weight', min: 0, max: 100, val: 90 },
            { id: 'clickrate', label: 'Click-Through Rate (CTR)', min: 0, max: 100, val: 60 }
        ],
        simulate: (vals) => {
            const retW = vals.retention / 100;
            const ctrW = vals.clickrate / 100;
            
            const database = [
                { title: 'AI Explained: Step-by-Step', retention: 0.9, ctr: 0.7 },
                { title: 'Clickbait Drama! You Won\'t Believe This', retention: 0.2, ctr: 0.95 },
                { title: 'Relaxing 10-Hour Rain Sounds', retention: 0.99, ctr: 0.2 },
                { title: 'Coding a Neural Network in 15 Mins', retention: 0.8, ctr: 0.5 },
                { title: 'Trending Memes compilation', retention: 0.4, ctr: 0.85 }
            ];
            
            return database.map(item => {
                const rScore = item.retention * retW * 50;
                const cScore = item.ctr * ctrW * 50;
                const match = Math.round((rScore + cScore) * 1.5 + 25);
                return { name: item.title, score: Math.min(match, 100) + '%' };
            }).sort((a,b) => parseInt(b.score) - parseInt(a.score)).slice(0, 4);
        }
    },
    notion: {
        name: 'Notion AI',
        category: 'Productivity',
        logo: 'images/icon_notion.png',
        tech: ['Retrieval-Augmented Generation (RAG)', 'LLM fine-tuning', 'Prompt Chains'],
        desc: 'Notion AI boosts writing, editing, and summarization directly in the workspace. It uses RAG to query and summarize notes across your workspace securely, returning contextual highlights.',
        sliders: [
            { id: 'creativity', label: 'Temperature (Creativity)', min: 0, max: 100, val: 40 },
            { id: 'length', label: 'Output Length Summary', min: 0, max: 100, val: 30 }
        ],
        simulate: (vals) => {
            const creative = vals.creativity;
            const len = vals.length;
            
            let tone = creative > 70 ? 'Highly Creative & Varied' : (creative < 30 ? 'Strictly Factual & Concise' : 'Balanced Assistant Tone');
            let size = len > 70 ? 'Detailed Comprehensive Report' : (len < 30 ? 'Bullet-point Summary' : 'Standard Document');
            
            return [
                { name: 'Generated Tone', score: tone },
                { name: 'Document Structure', score: size },
                { name: 'RAG Search Relevance', score: '94%' },
                { name: 'Hallucination Risk', score: Math.round(creative * 0.2) + '%' }
            ];
        }
    },
    slack: {
        name: 'Slack',
        category: 'Collaboration',
        logo: 'images/icon_slack.png',
        tech: ['Channel Summarization', 'Semantic Search', 'Smart Notifications'],
        desc: 'Slack uses machine learning to compute highlight threads from channels you missed. Semantic Search maps your search query vector to contextual matches, even if exact keywords differ.',
        sliders: [
            { id: 'noise', label: 'Message Noise Filter', min: 0, max: 100, val: 70 },
            { id: 'urgency', label: 'Urgent Highlight Sensibility', min: 0, max: 100, val: 50 }
        ],
        simulate: (vals) => {
            const noise = vals.noise;
            const urgent = vals.urgency;
            
            return [
                { name: 'Summarization Rate', score: Math.round(noise * 0.8 + 20) + '%' },
                { name: 'Urgent Alerts Detected', score: Math.round(urgent / 25) + ' channels' },
                { name: 'Accuracy Precision', score: Math.round(100 - noise * 0.15) + '%' },
                { name: 'Noise Filter Strength', score: noise > 50 ? 'Aggressive' : 'Conservative' }
            ];
        }
    },
    amazon: {
        name: 'Amazon',
        category: 'E-Commerce / Cloud',
        logo: 'images/icon_amazon.png',
        tech: ['Computer Vision', 'Deep RL for Warehouse Robotics', 'Sales Forecasting'],
        desc: 'Amazon leverages AI across everything: recommending products on the store, routing robots in fulfillment centers, and using computer vision in Just Walk Out physical grocery stores to track customer item pickups.',
        sliders: [
            { id: 'predictive', label: 'Predictive Stocking Bias', min: 0, max: 100, val: 80 },
            { id: 'cv_threshold', label: 'Computer Vision Sensor Threshold', min: 0, max: 100, val: 90 }
        ],
        simulate: (vals) => {
            const stock = vals.predictive;
            const sens = vals.cv_threshold;
            
            return [
                { name: 'Just Walk Out CV Accuracy', score: Math.round(sens * 0.3 + 70) + '%' },
                { name: 'Fulfillment Robotic Efficiency', score: Math.round(stock * 0.2 + 80) + '%' },
                { name: 'Delivery Route Score', score: '98.4%' },
                { name: 'False Theft Detection Rate', score: Math.max(10 - Math.round(sens/10), 0.1) + '%' }
            ];
        }
    },
    duolingo: {
        name: 'Duolingo',
        category: 'EdTech',
        logo: 'images/icon_duolingo.png',
        tech: ['Spaced Repetition Algorithm', 'Deep Learning for Speech Recognition', 'AI Tutors'],
        desc: 'Duolingo models human memory fading over time (Spaced Repetition) using an algorithm called BirdBrain. It predicts the probability that you will answer a specific card correctly to dynamically tailor practice.',
        sliders: [
            { id: 'memory_half_life', label: 'Memory Half-Life (Forget Rate)', min: 0, max: 100, val: 60 },
            { id: 'difficulty', label: 'Target Success Probability', min: 0, max: 100, val: 75 }
        ],
        simulate: (vals) => {
            const forget = vals.memory_half_life;
            const diff = vals.difficulty;
            
            let difficultyMode = diff > 80 ? 'Easy & Encouraging' : (diff < 50 ? 'Hard & Challenging' : 'Optimal Path');
            
            return [
                { name: 'Review Repetition Interval', score: Math.max(12 - Math.round(forget/8), 1) + ' days' },
                { name: 'AI Tutor Persona', score: difficultyMode },
                { name: 'Speech Pronunciation Threshold', score: '85%' },
                { name: 'Daily Streak Probability', score: Math.round(diff * 0.6 + 50) + '%' }
            ];
        }
    },
    calm: {
        name: 'Calm',
        category: 'Wellness',
        logo: 'images/icon_calm.png',
        tech: ['Adaptive Content Sequencing', 'Voice Biometric Matching', 'State Prediction'],
        desc: 'Calm suggests relaxing soundscapes, meditations, and sleep stories by monitoring heart rate metrics (via smartwatches) and analyzing app interaction times to predict your daily stress profile.',
        sliders: [
            { id: 'stress', label: 'Stress Level Estimate', min: 0, max: 100, val: 65 },
            { id: 'focus', label: 'Desired Mental State (Sleep vs Focus)', min: 0, max: 100, val: 40 }
        ],
        simulate: (vals) => {
            const stress = vals.stress;
            const focus = vals.focus;
            
            return [
                { name: 'Primary Recommendation', score: focus > 70 ? 'Alpha Wave Focus Sounds' : (focus < 30 ? 'Deep Sleep Story' : 'Mindfulness Session') },
                { name: 'Ambience Volume Ducking', score: Math.round(stress * 0.4 + 20) + '%' },
                { name: 'Bio-feedback Alignment', score: Math.round(100 - Math.abs(50 - stress) * 0.3) + '%' },
                { name: 'Stress Reduction Estimate', score: Math.round(stress * 0.5) + '%' }
            ];
        }
    },
    nyt: {
        name: 'New York Times',
        category: 'News & Media',
        logo: 'images/icon_nyt.png',
        tech: ['A/B Headlines NLP', 'Content Paywall propensity modeling', 'Recommendation Grids'],
        desc: 'NYT uses propensity models to calculate the likelihood that a reader will subscribe, dynamic paywalls that lock content at optimal times, and NLP engines to score which headlines yield the highest engagement.',
        sliders: [
            { id: 'paywall', label: 'Paywall Propensity Factor', min: 0, max: 100, val: 70 },
            { id: 'headline', label: 'Click Engagement Weight', min: 0, max: 100, val: 50 }
        ],
        simulate: (vals) => {
            const pay = vals.paywall;
            const head = vals.headline;
            
            return [
                { name: 'Active Paywall Trigger', score: pay > 60 ? 'Immediate Lock' : '2 Articles Free' },
                { name: 'Headline A/B Auto-switch', score: head > 40 ? 'Enabled' : 'Manual Selection' },
                { name: 'Reader Conversion Lift', score: '+' + Math.round(pay * 0.15) + '%' },
                { name: 'Recommended Topic', score: 'Tech & AI Trends' }
            ];
        }
    },
    espn: {
        name: 'ESPN',
        category: 'Sports Analytics',
        logo: 'images/icon_espn.png',
        tech: ['Automated Highlights Generation', 'Computer Vision Tracking', 'Real-time Win Probability'],
        desc: 'ESPN models real-time win probabilities using historical game-state Markov models. Neural networks watch live streams to clip high-excitement sports plays based on audio decibels (cheering) and action recognition.',
        sliders: [
            { id: 'cheer', label: 'Crowd Noise Sensitivity', min: 0, max: 100, val: 80 },
            { id: 'win_weight', label: 'Live Action Urgency Weight', min: 0, max: 100, val: 60 }
        ],
        simulate: (vals) => {
            const noise = vals.cheer;
            const action = vals.win_weight;
            
            return [
                { name: 'Highlight Reel Length', score: Math.round(noise * 0.15 + 5) + ' mins' },
                { name: 'Win Prob Update Interval', score: action > 70 ? '0.2s (Ultra-fast)' : '1.5s' },
                { name: 'Auto-clipping Accuracy', score: Math.round(noise * 0.3 + 70) + '%' },
                { name: 'Sports Emotion Score', score: noise > 50 ? 'Exciting Match' : 'Normal Pace' }
            ];
        }
    }
};

function initAppShowcase() {
    const grid = document.querySelector('.showcase-grid');
    const detailPanel = document.querySelector('.detail-panel');
    if (!grid || !detailPanel) return;
    
    // Renders the icons in the grid
    let first = true;
    for (const key in appShowcaseData) {
        const app = appShowcaseData[key];
        const card = document.createElement('div');
        card.className = `glass-card app-card ${first ? 'active' : ''}`;
        card.dataset.appKey = key;
        
        card.innerHTML = `
            <img src="${app.logo}" alt="${app.name}" onerror="this.src='images/logo.png'">
            <h4>${app.name}</h4>
        `;
        grid.appendChild(card);
        
        card.addEventListener('click', () => {
            document.querySelectorAll('.app-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            displayAppDetail(key);
        });
        
        if (first) {
            displayAppDetail(key);
            first = false;
        }
    }
}

function displayAppDetail(key) {
    const app = appShowcaseData[key];
    const detailPanel = document.querySelector('.detail-panel');
    if (!app || !detailPanel) return;
    
    const techTagsHTML = app.tech.map(t => `<span class="ai-tech-tag">${t}</span>`).join('');
    
    let slidersHTML = '';
    app.sliders.forEach(s => {
        slidersHTML += `
            <div class="sim-slider-group">
                <div class="sim-slider-label">
                    <span>${s.label}</span>
                    <span id="label-val-${s.id}">${s.val}</span>
                </div>
                <input type="range" class="sim-slider" id="slider-${s.id}" min="${s.min}" max="${s.max}" value="${s.val}">
            </div>
        `;
    });
    
    detailPanel.innerHTML = `
        <div class="detail-info">
            <div class="detail-category">${app.category}</div>
            <div class="detail-header">
                <img class="detail-icon" src="${app.logo}" alt="${app.name}" onerror="this.src='images/logo.png'">
                <h3 class="detail-title">${app.name}</h3>
            </div>
            <p class="detail-desc">${app.desc}</p>
            <div>
                ${techTagsHTML}
            </div>
        </div>
        <div class="detail-simulator">
            <h4 class="sim-title">Interactive AI Simulation</h4>
            ${slidersHTML}
            <div class="sim-results" id="sim-results-box">
                <!-- Dynamic results rendered here -->
            </div>
        </div>
    `;
    
    // Bind slider events
    const updateSim = () => {
        const vals = {};
        app.sliders.forEach(s => {
            const input = document.getElementById(`slider-${s.id}`);
            vals[s.id] = parseInt(input.value);
            document.getElementById(`label-val-${s.id}`).innerText = input.value;
        });
        
        const results = app.simulate(vals);
        const resultsBox = document.getElementById('sim-results-box');
        
        resultsBox.innerHTML = results.map(r => `
            <div class="sim-result-item">
                <span class="sim-result-name">${r.name}</span>
                <span class="sim-result-score">${r.score}</span>
            </div>
        `).join('');
    };
    
    app.sliders.forEach(s => {
        const input = document.getElementById(`slider-${s.id}`);
        input.addEventListener('input', updateSim);
    });
    
    // Initial run
    updateSim();
}

// 5. LLM Chat Playground
const assistantPersonas = {
    chatgpt: {
        name: 'ChatGPT (GPT-4o)',
        logo: 'images/ChatGPT-Logo.png',
        welcome: 'Hello! I am GPT-4o. How can I help you learn Artificial Intelligence today?',
        sysPrompt: 'You are ChatGPT, a helpful, conversational, and highly descriptive AI developed by OpenAI.',
        responseStyle: (text) => {
            return `[ChatGPT-4o] GPT-4o analyzes your prompt by projecting your characters into multi-dimensional embedding vectors. It processed:
            
"${text}"
            
Here is a structured overview of what you requested. ChatGPT is designed to generate clean, highly-structured paragraphs, code blocks, and bullet-points. It works by predicting the single highest-probability next token over and over, drawing from a vast neural net of 1.7T parameters.`;
        }
    },
    gemini: {
        name: 'Gemini 1.5 Pro',
        logo: 'images/Google_Gemini_logo.svg.png',
        welcome: 'Hello, I am Gemini. I am a native multimodal model built by Google. What shall we build together?',
        sysPrompt: 'You are Gemini, Google\'s flagship multimodal AI designed to solve logical, analytical, and coding tasks with precision.',
        responseStyle: (text) => {
            return `[Gemini 1.5 Pro] Running on Google's advanced TPU architecture. Gemini leverages its massive context window (up to 2M tokens) and mixture-of-experts (MoE) design to analyze your query:
            
"${text}"
            
Gemini provides an analytical response focusing on deep engineering logic, step-by-step math derivations, and multimodal relations. Each token is weighed against a large dataset of modern books, web texts, and academic journals.`;
        }
    },
    claude: {
        name: 'Claude 3.5 Sonnet',
        logo: 'images/icons8-클로드-48.png',
        welcome: 'Welcome. I am Claude. I am trained to be helpful, harmless, and honest. What AI concepts can I clarify?',
        sysPrompt: 'You are Claude, an AI assistant built by Anthropic, emphasizing deep explanations, technical writing, and highly nuanced code formatting.',
        responseStyle: (text) => {
            return `[Claude 3.5 Sonnet] Using Anthropic's Constitutional AI training parameters. Claude parses:
            
"${text}"
            
Claude responds with a sophisticated, conversational tone, detailing edge cases, technical code blocks, and structured critiques. Rather than simple pattern matching, Claude focuses on the cognitive layout of concepts.`;
        }
    }
};

let activeLLM = 'chatgpt';

function initLLMPlayground() {
    const tabs = document.querySelectorAll('.llm-tab');
    const sendBtn = document.querySelector('.chat-send');
    const chatInput = document.querySelector('.chat-input');
    const history = document.querySelector('.chat-history');
    
    if (!tabs.length || !sendBtn || !chatInput || !history) return;
    
    const setLLM = (key) => {
        activeLLM = key;
        tabs.forEach(t => t.classList.remove('active'));
        document.querySelector(`.llm-tab[data-llm="${key}"]`).classList.add('active');
        
        // Reset chat with welcome message
        history.innerHTML = `
            <div class="chat-msg assistant">
                ${assistantPersonas[key].welcome}
            </div>
        `;
    };
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const key = tab.dataset.llm;
            setLLM(key);
        });
    });
    
    const sendMessage = () => {
        const text = chatInput.value.trim();
        if (!text) return;
        
        // User message
        const userMsg = document.createElement('div');
        userMsg.className = 'chat-msg user';
        userMsg.innerText = text;
        history.appendChild(userMsg);
        
        chatInput.value = '';
        history.scrollTop = history.scrollHeight;
        
        // Typing indicator
        const typingMsg = document.createElement('div');
        typingMsg.className = 'chat-msg assistant';
        typingMsg.innerText = 'Analyzing prompt...';
        history.appendChild(typingMsg);
        history.scrollTop = history.scrollHeight;
        
        // Simulating delay
        setTimeout(() => {
            typingMsg.innerText = assistantPersonas[activeLLM].responseStyle(text);
            history.scrollTop = history.scrollHeight;
        }, 1200);
    };
    
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    
    // Initial welcome
    setLLM('chatgpt');
}

// 6. Live Tokenizer
function initTokenizer() {
    const textInput = document.querySelector('.tokenizer-textarea');
    const outputBox = document.getElementById('tokenizer-output');
    const charCount = document.getElementById('token-chars');
    const tokenCount = document.getElementById('token-count');
    
    if (!textInput || !outputBox) return;
    
    const tokenizeText = () => {
        const text = textInput.value;
        charCount.innerText = text.length;
        
        if (!text) {
            outputBox.innerHTML = '<span style="color: var(--text-muted)">Token blocks will appear here in real-time...</span>';
            tokenCount.innerText = 0;
            return;
        }
        
        // Basic Regex tokenizer to split into words, punctuation, spaces
        // Renders approximate BPE (Byte Pair Encoding)
        const tokens = text.match(/[\w]+|[\s]+|[^\w\s]+/g) || [];
        
        let tokenizedHTML = '';
        let finalTokens = [];
        
        tokens.forEach(tok => {
            // Further split long words to simulate sub-word tokens
            if (tok.length > 5 && /^[a-zA-Z]+$/.test(tok)) {
                // Split word
                const half = Math.ceil(tok.length / 2);
                const firstPart = tok.substring(0, half);
                const secondPart = tok.substring(half);
                finalTokens.push(firstPart);
                finalTokens.push('##' + secondPart);
            } else {
                finalTokens.push(tok);
            }
        });
        
        finalTokens.forEach(t => {
            const displayToken = t.replace(/\n/g, '↵\n').replace(/ /g, '␣');
            tokenizedHTML += `<span class="token-block">${displayToken}</span>`;
        });
        
        outputBox.innerHTML = `<div class="token-word-box">${tokenizedHTML}</div>`;
        tokenCount.innerText = finalTokens.length;
    };
    
    textInput.addEventListener('input', tokenizeText);
    tokenizeText(); // Run once initially
}

// 7. Interactive Machine Learning Playground (k-NN visualizer on HTML Canvas)
function initMLPlayground() {
    const canvas = document.getElementById('knn-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // UI Elements
    const kSlider = document.getElementById('knn-k-value');
    const kLabel = document.getElementById('knn-k-label');
    const metricSelect = document.getElementById('knn-metric');
    const clearBtn = document.getElementById('knn-clear');
    const resetBtn = document.getElementById('knn-reset');
    const classRedBtn = document.getElementById('knn-class-red');
    const classBlueBtn = document.getElementById('knn-class-blue');
    
    const pointCountEl = document.getElementById('stat-points-count');
    const currentClassEl = document.getElementById('stat-current-class');
    
    let activeClass = 'red'; // 'red' or 'blue'
    let points = []; // Array of {x, y, label}
    let k = 3;
    let distanceMetric = 'euclidean'; // 'euclidean' or 'manhattan'
    
    // Initial dataset coordinates scaled from 0 to 1
    const defaultPoints = [
        // Red Class
        { x: 0.15, y: 0.25, label: 'red' },
        { x: 0.22, y: 0.18, label: 'red' },
        { x: 0.28, y: 0.35, label: 'red' },
        { x: 0.35, y: 0.22, label: 'red' },
        { x: 0.18, y: 0.45, label: 'red' },
        { x: 0.45, y: 0.40, label: 'red' },
        
        // Blue Class
        { x: 0.75, y: 0.72, label: 'blue' },
        { x: 0.82, y: 0.85, label: 'blue' },
        { x: 0.65, y: 0.65, label: 'blue' },
        { x: 0.58, y: 0.78, label: 'blue' },
        { x: 0.85, y: 0.55, label: 'blue' },
        { x: 0.70, y: 0.52, label: 'blue' },
        
        // Mix elements near center boundary
        { x: 0.48, y: 0.62, label: 'blue' },
        { x: 0.52, y: 0.48, label: 'red' }
    ];
    
    const initDataset = () => {
        points = JSON.parse(JSON.stringify(defaultPoints));
        updateStats();
        draw();
    };
    
    const updateStats = () => {
        if (pointCountEl) pointCountEl.innerText = points.length;
        if (currentClassEl) currentClassEl.innerText = activeClass === 'red' ? 'Class A (Red)' : 'Class B (Blue)';
    };
    
    // Set UI handlers
    if (classRedBtn && classBlueBtn) {
        classRedBtn.addEventListener('click', () => {
            activeClass = 'red';
            classRedBtn.classList.add('active');
            classBlueBtn.classList.remove('active');
            updateStats();
        });
        
        classBlueBtn.addEventListener('click', () => {
            activeClass = 'blue';
            classBlueBtn.classList.add('active');
            classRedBtn.classList.remove('active');
            updateStats();
        });
    }
    
    if (kSlider && kLabel) {
        kSlider.addEventListener('input', () => {
            k = parseInt(kSlider.value);
            kLabel.innerText = k;
            draw();
        });
    }
    
    if (metricSelect) {
        metricSelect.addEventListener('change', () => {
            distanceMetric = metricSelect.value;
            draw();
        });
    }
    
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            points = [];
            updateStats();
            draw();
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', initDataset);
    }
    
    // Canvas clicks
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        
        // Compute scaled values between 0 and 1
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        
        points.push({ x, y, label: activeClass });
        updateStats();
        draw();
    });
    
    // Resize support
    const resizePlayground = () => {
        canvas.width = canvas.parentElement.clientWidth;
        // Keep aspect ratio
        canvas.height = canvas.width * 0.6;
        draw();
    };
    
    window.addEventListener('resize', resizePlayground);
    
    // Calculate distance
    const getDistance = (p1, p2) => {
        if (distanceMetric === 'euclidean') {
            return Math.hypot(p1.x - p2.x, p1.y - p2.y);
        } else { // Manhattan
            return Math.abs(p1.x - p2.x) + Math.abs(p1.y - p2.y);
        }
    };
    
    // Classify coordinate
    const classifyPoint = (coord) => {
        if (points.length === 0) return null;
        
        // Calculate all distances
        const distances = points.map(p => {
            return { dist: getDistance(coord, p), label: p.label };
        });
        
        // Sort by distance ascending
        distances.sort((a, b) => a.dist - b.dist);
        
        // Take top K
        const nearestNeighbors = distances.slice(0, Math.min(k, points.length));
        
        // Count votes
        let redVotes = 0;
        let blueVotes = 0;
        nearestNeighbors.forEach(n => {
            if (n.label === 'red') redVotes++;
            else blueVotes++;
        });
        
        return redVotes >= blueVotes ? 'red' : 'blue';
    };
    
    // Main render loop
    const draw = () => {
        // Clear canvas
        ctx.fillStyle = '#06080e';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        if (points.length > 0) {
            // 1. Draw Decision Boundary background grid
            // Grid cell size
            const cellSize = 6;
            const cols = Math.ceil(canvas.width / cellSize);
            const rows = Math.ceil(canvas.height / cellSize);
            
            for (let c = 0; c < cols; c++) {
                for (let r = 0; r < rows; r++) {
                    const gridX = (c * cellSize + cellSize / 2) / canvas.width;
                    const gridY = (r * cellSize + cellSize / 2) / canvas.height;
                    
                    const label = classifyPoint({ x: gridX, y: gridY });
                    
                    if (label === 'red') {
                        ctx.fillStyle = 'rgba(255, 0, 122, 0.12)';
                    } else if (label === 'blue') {
                        ctx.fillStyle = 'rgba(0, 112, 243, 0.12)';
                    } else {
                        ctx.fillStyle = 'transparent';
                    }
                    ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
                }
            }
        }
        
        // 2. Draw coordinate grid lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
        ctx.lineWidth = 1;
        const gridStep = 40;
        for (let x = 0; x < canvas.width; x += gridStep) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += gridStep) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }
        
        // 3. Draw Data Points
        points.forEach(p => {
            const cx = p.x * canvas.width;
            const cy = p.y * canvas.height;
            
            // Draw node outer glow
            ctx.beginPath();
            ctx.arc(cx, cy, 12, 0, Math.PI * 2);
            ctx.fillStyle = p.label === 'red' ? 'rgba(255, 0, 122, 0.2)' : 'rgba(0, 112, 243, 0.2)';
            ctx.fill();
            
            // Draw node core
            ctx.beginPath();
            ctx.arc(cx, cy, 6, 0, Math.PI * 2);
            ctx.fillStyle = p.label === 'red' ? '#ff007a' : '#0070f3';
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.fill();
            ctx.stroke();
        });
    };
    
    // Initial triggers
    setTimeout(() => {
        resizePlayground();
        initDataset();
    }, 100);
}

// Accordion trigger handler
window.toggleAccordion = function(element) {
    const item = element.parentElement;
    const isActive = item.classList.contains('active');
    
    // Collapse all items
    document.querySelectorAll('.syllabus-item').forEach(i => {
        i.classList.remove('active');
    });
    
    // Expand clicked item if not previously active
    if (!isActive) {
        item.classList.add('active');
    }
};
