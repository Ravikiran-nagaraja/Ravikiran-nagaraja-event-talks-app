
const fs = require('fs');

// Placeholder Talk Data
const talksData = [
    {
        title: "Introduction to Quantum Computing",
        speakers: ["Dr. Alice Smith"],
        category: ["Quantum Physics", "Computing"],
        duration: 60, // minutes
        description: "An overview of the fundamentals of quantum computing and its potential impact on future technologies."
    },
    {
        title: "Machine Learning in Healthcare",
        speakers: ["Dr. Bob Johnson", "Dr. Carol White"],
        category: ["Artificial Intelligence", "Healthcare"],
        duration: 60,
        description: "Exploring the applications of machine learning algorithms in diagnosing diseases, drug discovery, and personalized medicine."
    },
    {
        title: "The Future of Web Development with WebAssembly",
        speakers: ["Eve Davis"],
        category: ["Web Development", "Performance"],
        duration: 60,
        description: "Dive into WebAssembly (Wasm) and how it's revolutionizing web performance and enabling new capabilities in the browser."
    },
    {
        title: "Sustainable Software Engineering Practices",
        speakers: ["Frank Green"],
        category: ["Sustainability", "Software Engineering"],
        duration: 60,
        description: "Learn about best practices for building environmentally friendly and energy-efficient software systems."
    },
    {
        title: "Cybersecurity Threats in the AI Era",
        speakers: ["Grace Black", "Heidi Brown"],
        category: ["Cybersecurity", "Artificial Intelligence"],
        duration: 60,
        description: "Examining emerging cybersecurity threats and defense strategies in a world increasingly powered by artificial intelligence."
    },
    {
        title: "Blockchain Beyond Cryptocurrencies",
        speakers: ["Ivan White"],
        category: ["Blockchain", "Distributed Systems"],
        duration: 60,
        description: "A look at the various non-cryptocurrency applications of blockchain technology, from supply chain to digital identity."
    }
];

// Function to calculate schedule timings
function calculateSchedule(talks, startTime, lunchBreakDurationMinutes = 60, transitionDurationMinutes = 10) {
    let currentTime = new Date(`2000/01/01 ${startTime}`);
    const schedule = [];
    const totalTalks = talks.length;
    const talksBeforeLunch = Math.ceil(totalTalks / 2); // Roughly half the talks before lunch

    for (let i = 0; i < totalTalks; i++) {
        // Add lunch break if it's the middle of the schedule
        if (i === talksBeforeLunch) {
            const lunchStart = new Date(currentTime);
            currentTime.setMinutes(currentTime.getMinutes() + lunchBreakDurationMinutes);
            const lunchEnd = new Date(currentTime);
            schedule.push({
                type: "break",
                title: "Lunch Break",
                start: lunchStart.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                end: lunchEnd.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                duration: lunchBreakDurationMinutes
            });
        }

        const talk = talks[i];
        const talkStart = new Date(currentTime);
        currentTime.setMinutes(currentTime.getMinutes() + talk.duration);
        const talkEnd = new Date(currentTime);

        schedule.push({
            type: "talk",
            ...talk,
            start: talkStart.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            end: talkEnd.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });

        // Add transition time, but not after the last talk
        if (i < totalTalks - 1) {
            currentTime.setMinutes(currentTime.getMinutes() + transitionDurationMinutes);
        }
    }
    return schedule;
}

const eventStartTime = "10:00 AM";
const fullSchedule = calculateSchedule(talksData, eventStartTime);

// Inline CSS for minimalist design
const inlineCss = `
    body {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        margin: 0;
        padding: 20px;
        background-color: #f4f7f6;
        color: #333;
        line-height: 1.6;
    }
    .container {
        max-width: 900px;
        margin: 30px auto;
        background-color: #fff;
        padding: 30px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    }
    h1, h2 {
        color: #0056b3;
        text-align: center;
        margin-bottom: 25px;
    }
    .search-container {
        display: flex;
        justify-content: center;
        margin-bottom: 30px;
        gap: 10px;
    }
    .search-container input[type="text"] {
        padding: 12px 15px;
        border: 1px solid #ddd;
        border-radius: 5px;
        width: 60%;
        max-width: 400px;
        font-size: 1rem;
    }
    .search-container button {
        padding: 12px 20px;
        background-color: #007bff;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-size: 1rem;
        transition: background-color 0.3s ease;
    }
    .search-container button:hover {
        background-color: #0056b3;
    }
    .schedule-item {
        background-color: #ffffff;
        border: 1px solid #e0e0e0;
        border-radius: 6px;
        margin-bottom: 20px;
        padding: 20px;
        box-shadow: 0 2px 5px rgba(0,0,0,0.05);
    }
    .schedule-item.break {
        background-color: #e9f5fd;
        border-color: #cce7ff;
        text-align: center;
        font-weight: bold;
        color: #0056b3;
    }
    .schedule-time {
        font-size: 1.1em;
        font-weight: bold;
        color: #555;
        margin-bottom: 10px;
    }
    .talk-title {
        font-size: 1.4em;
        color: #007bff;
        margin-bottom: 8px;
    }
    .talk-speakers {
        font-style: italic;
        color: #666;
        margin-bottom: 10px;
    }
    .talk-category {
        font-size: 0.9em;
        color: #888;
        margin-bottom: 15px;
    }
    .talk-category span {
        display: inline-block;
        background-color: #e0f7fa;
        color: #00796b;
        padding: 5px 10px;
        border-radius: 4px;
        margin-right: 8px;
        margin-bottom: 5px;
    }
    .talk-description {
        font-size: 1em;
        color: #444;
    }
    .no-results {
        text-align: center;
        color: #777;
        font-size: 1.2em;
        padding: 30px;
        border: 1px dashed #ccc;
        border-radius: 5px;
        margin-top: 30px;
    }
`;

// Inline JavaScript for filtering
const inlineJs = `
    const talksData = ${JSON.stringify(talksData)}; // Embed original data
    const fullSchedule = ${JSON.stringify(fullSchedule)}; // Embed generated schedule

    function renderSchedule(scheduleToRender) {
        const scheduleContainer = document.getElementById('schedule-container');
        scheduleContainer.innerHTML = ''; // Clear previous results

        if (scheduleToRender.length === 0) {
            scheduleContainer.innerHTML = '<div class="no-results">No talks found matching your criteria.</div>';
            return;
        }

        scheduleToRender.forEach(item => {
            let html = '';
            if (item.type === 'talk') {
                html = "\\\`\\n                    <div class=\\"schedule-item\\">\\n                        <div class=\\"schedule-time\\">\\\${item.start} - \\\${item.end}</div>\\n                        <h3 class=\\"talk-title\\">\\\${item.title}</h3>\\n                        <div class=\\"talk-speakers\\">Speakers: \\\${item.speakers.join(', ')}</div>\\n                        <div class=\\"talk-category\\">Categories:\\n                            \\\${item.category.map(cat => \\\`<span>\\\${cat}</span>\\\`).join('')}\\n                        </div>\\n                        <p class=\\"talk-description\\">\\\${item.description}</p>\\n                    </div>\\n                \\\`;";
                } else if (item.type === 'break') {
                html = "\\\`\\n                    <div class=\\"schedule-item break\\">\\n                        <div class=\\"schedule-time\\">\\\${item.start} - \\\${item.end}</div>\\n                        <h3 class=\\"talk-title\\">\\\${item.title}</h3>\\n                    </div>\\n                \\\`;
            }
            scheduleContainer.innerHTML += html;
        });
    }

    function filterAndRenderSchedule() {
        const searchTerm = document.getElementById('category-search').value.toLowerCase();
        if (!searchTerm) {
            renderSchedule(fullSchedule); // Show full schedule if search term is empty
            return;
        }

        const filteredSchedule = fullSchedule.filter(item => {
            if (item.type === 'talk' && item.category) {
                // Partial, case-insensitive match on categories
                return item.category.some(cat => cat.toLowerCase().includes(searchTerm));
            }
            return false; // Exclude breaks from category search
        });

        // Reconstruct schedule, including breaks if they fall between filtered talks
        const finalSchedule = [];
        let lastTalkEndTime = null;

        fullSchedule.forEach(item => {
            if (item.type === 'break') {
                finalSchedule.push(item);
            } else if (item.type === 'talk') {
                const isFiltered = filteredSchedule.includes(item);
                if (isFiltered) {
                    finalSchedule.push(item);
                }
            }
        });

        // Filter out breaks that don't have any talks around them (optional, but cleaner)
        const cleanedSchedule = [];
        for (let i = 0; i < finalSchedule.length; i++) {
            if (finalSchedule[i].type === 'break') {
                const prevItem = cleanedSchedule.length > 0 ? cleanedSchedule[cleanedSchedule.length - 1] : null;
                const nextItem = finalSchedule[i+1] || null;

                if (prevItem && prevItem.type === 'talk' && nextItem && nextItem.type === 'talk') {
                     // Keep break if it's between two talks
                    cleanedSchedule.push(finalSchedule[i]);
                } else if (i === 0 && nextItem && nextItem.type === 'talk') {
                    // Keep break if it's the very first item and followed by a talk
                    cleanedSchedule.push(finalSchedule[i]);
                } else if (i === finalSchedule.length - 1 && prevItem && prevItem.type === 'talk') {
                    // Keep break if it's the very last item and preceded by a talk
                    cleanedSchedule.push(finalSchedule[i]);
                }
            } else {
                cleanedSchedule.push(finalSchedule[i]);
            }
        }
        renderSchedule(cleanedSchedule);
    }


    document.addEventListener('DOMContentLoaded', () => {
        renderSchedule(fullSchedule); // Initial render of full schedule

        const searchInput = document.getElementById('category-search');
        const searchButton = document.getElementById('search-button');

        searchButton.addEventListener('click', filterAndRenderSchedule);
        searchInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                filterAndRenderSchedule();
            }
        });
    });
`;

// Full HTML structure
const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Technical Talks Event Schedule</title>
    <style>
        ${inlineCss}
    </style>
</head>
<body>
    <div class="container">
        <h1>Technical Talks Event</h1>
        <div class="search-container">
            <input type="text" id="category-search" placeholder="Search by category (e.g., AI, Web Development)">
            <button id="search-button">Search</button>
        </div>
        <div id="schedule-container">
            <!-- Schedule items will be rendered here by JavaScript -->
        </div>
    </div>
    <script>
        ${inlineJs}
    </script>
</body>
</html>
`;

// Write the generated HTML to index.html
fs.writeFileSync('index.html', htmlContent, 'utf8');
console.log('index.html generated successfully!');
