// Wegmarke Previews - Interactive Enhancements

document.addEventListener('DOMContentLoaded', () => {
  // Setup simulated GPX download buttons
  setupGpxDownload();

  // Setup Share Link copy buttons
  setupShareButtons();

  // Highlight active items / Waypoint list hover interactions
  setupInteractiveEffects();
});

/**
 * Simulates a GPX download by dynamically creating a client-side text download.
 */
function setupGpxDownload() {
  const downloadBtns = document.querySelectorAll('[data-action="download-gpx"]');
  downloadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const tourName = btn.dataset.tourName || 'wegmarke-tour';
      const filename = `${tourName.toLowerCase().replace(/\s+/g, '-')}.gpx`;
      
      // Standard GPX XML template content
      const gpxContent = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Wegmarke" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata>
    <name>${tourName}</name>
    <desc>Shared from Wegmarke GPS Tracker</desc>
    <time>${new Date().toISOString()}</time>
  </metadata>
  <trk>
    <name>${tourName}</name>
    <trkseg>
      <trkpt lat="47.8740" lon="8.0040"><ele>1493</ele></trkpt>
      <trkpt lat="47.8750" lon="8.0060"><ele>1470</ele></trkpt>
      <trkpt lat="47.8780" lon="8.0090"><ele>1445</ele></trkpt>
    </trkseg>
  </trk>
</gpx>`;

      const blob = new Blob([gpxContent], { type: 'application/gpx+xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      showToast('GPX file generated & download started!');
    });
  });
}

/**
 * Copies the current page URL to the clipboard with a sleek toast notification.
 */
function setupShareButtons() {
  const shareBtns = document.querySelectorAll('[data-action="share-link"]');
  shareBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const shareUrl = window.location.href;
      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast('Share link copied to clipboard!');
      }).catch(err => {
        console.error('Failed to copy link: ', err);
        showToast('Failed to copy. Please copy the URL from browser bar.');
      });
    });
  });
}

/**
 * Minor styling micro-interactions for the list items.
 */
function setupInteractiveEffects() {
  const waypointItems = document.querySelectorAll('.waypoint-item');
  waypointItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      const num = item.querySelector('.waypoint-icon');
      if (num) {
        num.style.transform = 'scale(1.15)';
        num.style.transition = 'transform 0.2s ease';
      }
    });
    item.addEventListener('mouseleave', () => {
      const num = item.querySelector('.waypoint-icon');
      if (num) {
        num.style.transform = 'scale(1)';
      }
    });
  });
}

/**
 * Creates and displays a premium notification toast.
 */
function showToast(message) {
  // Remove any existing toast
  const existingToast = document.querySelector('.wegmarke-toast');
  if (existingToast) {
    existingToast.remove();
  }

  // Create toast element
  const toast = document.createElement('div');
  toast.className = 'wegmarke-toast';
  toast.textContent = message;

  // Inline styles for high premium look & compatibility
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '24px',
    left: '50%',
    transform: 'translateX(-50%) translateY(100px)',
    backgroundColor: 'var(--primary, #2E7D32)',
    color: '#FFFFFF',
    padding: '12px 24px',
    borderRadius: '30px',
    fontFamily: 'var(--font-title, sans-serif)',
    fontSize: '14px',
    fontWeight: '700',
    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.25)',
    zIndex: '9999',
    opacity: '0',
    transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.4s ease',
    pointerEvents: 'none',
    textAlign: 'center'
  });

  document.body.appendChild(toast);

  // Trigger entering animation
  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(-50%) translateY(0)';
    toast.style.opacity = '1';
  });

  // Hide toast after 3 seconds
  setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(40px)';
    toast.style.opacity = '0';
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 3000);
}
