// Activity data will be loaded from JSON
let activitiesData = [];
let currentTimeframe = 'weekly';

// Activity icons mapping
const activityIcons = {
  'work': 'icon-work.svg',
  'play': 'icon-play.svg',
  'study': 'icon-study.svg',
  'exercise': 'icon-exercise.svg',
  'social': 'icon-social.svg',
  'self care': 'icon-self-care.svg'
};

// Previous period labels
const previousLabels = {
  'daily': 'Yesterday',
  'weekly': 'Last Week', 
  'monthly': 'Last Month'
};

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', async () => {
  try {
    // Load data from JSON file
    const response = await fetch('./data.json');
    activitiesData = await response.json();
    
    // Render initial activities
    renderActivities();
    
    // Setup timeframe button listeners
    setupTimeframeButtons();
    
  } catch (error) {
    console.error('Error loading data:', error);
  }
});

// Setup event listeners for timeframe buttons
function setupTimeframeButtons() {
  const timeframeBtns = document.querySelectorAll('.timeframe-btn');
  
  timeframeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Remove active class from all buttons
      timeframeBtns.forEach(b => b.classList.remove('active'));
      
      // Add active class to clicked button
      e.target.classList.add('active');
      
      // Update current timeframe
      currentTimeframe = e.target.dataset.timeframe;
      
      // Re-render activities with new timeframe
      updateActivitiesWithTransition();
    });
  });
  
  // Add keyboard navigation
  timeframeBtns.forEach((btn, index) => {
    btn.addEventListener('keydown', (e) => {
      let targetIndex = index;
      console.log(index);
      switch(e.key) {
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          targetIndex = index > 0 ? index - 1 : timeframeBtns.length - 1;
          break;
          
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault();
          targetIndex = index < timeframeBtns.length - 1 ? index + 1 : 0;
          break;
          
        case 'Home':
          e.preventDefault();
          targetIndex = 0;
          break;
          
        case 'End':
          e.preventDefault();
          targetIndex = timeframeBtns.length - 1;
          break;
          
        case 'Enter':
        case ' ':
          e.preventDefault();
          btn.click();
          return;
          
        default:
          return;
      }
      
      // Focus and activate the target button
      timeframeBtns[targetIndex].focus();
      timeframeBtns[targetIndex].click();
    });
  });
}

// Render activity cards
function renderActivities() {
  const activitiesGrid = document.getElementById('activitiesGrid');
  
  activitiesGrid.innerHTML = activitiesData.map(activity => {
    const data = activity.timeframes[currentTimeframe];
    const activityKey = activity.title.toLowerCase().replace(/\s+/g, '-');
    const iconName = activityIcons[activity.title.toLowerCase()];
    
    return `
      <article class="activity-card" data-activity="${activityKey}">
        <div class="activity-header">
          <img src="./images/${iconName}" alt="${activity.title}" class="activity-icon">
        </div>
        
        <div class="activity-content">
          <div class="activity-title-row">
            <h2 class="activity-title">${activity.title}</h2>
            <button class="activity-menu" aria-label="More options">
              <img src="./images/icon-ellipsis.svg" alt="">
            </button>
          </div>
          
          <div class="activity-stats">
            <div class="current-time">${formatTime(data.current)}</div>
            <div class="previous-time">${previousLabels[currentTimeframe]} - ${formatTime(data.previous)}</div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Format time display
function formatTime(hours) {
  if (hours === 0) {
    return '0hrs';
  } else if (hours === 1) {
    return '1hr';
  } else {
    return `${hours}hrs`;
  }
}



// Add smooth transitions for better UX
function updateActivitiesWithTransition() {
  const activitiesGrid = document.getElementById('activitiesGrid');
  activitiesGrid.style.opacity = '0.7';
  
  setTimeout(() => {
    renderActivities();
    activitiesGrid.style.opacity = '1';
  }, 150);
}