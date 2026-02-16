// Admin Panel JavaScript - DEBUG VERSION

// Immediate check - run this first before anything else
console.log('=== ADMIN SCRIPT LOADING ===');
console.log('Current localStorage gitonga_requests:');
const storedData = localStorage.getItem('gitonga_requests');
console.log(storedData ? JSON.parse(storedData) : 'NULL or EMPTY');

// Request notification permission
function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                console.log('Notification permission granted');
            }
        });
    }
}

// Track previous request count for notifications
let previousRequestCount = 0;

class AdminPanel {
    constructor() {
        this.requests = [];
        this.init();
    }

    init() {
        this.updateStats();
        this.displayRequests();
        this.updateRequestCount();
        this.updateUndoneCount();
        // Request notification permission on init
        requestNotificationPermission();
    }

    loadRequests() {
        // Load from database API instead of localStorage
        return [];
    }

    async init() {
        await this.loadRequestsFromAPI();
        this.updateStats();
        this.displayRequests();
        this.updateRequestCount();
        this.updateUndoneCount();
        requestNotificationPermission();
    }

    async loadRequestsFromAPI() {
        try {
            const response = await fetch('./api.php');
            if (response.ok) {
                this.requests = await response.json();
                console.log('Loaded requests from database:', this.requests.length);
            } else {
                console.error('Failed to load requests from database');
                this.requests = [];
            }
        } catch (error) {
            console.error('Error loading requests from API:', error);
            this.requests = [];
        }
    }

    saveRequests() {
        try {
            localStorage.setItem('gitonga_requests', JSON.stringify(this.requests));
        } catch (error) {
            console.error('Error saving requests:', error);
        }
    }

    updateStats() {
        const stats = {
            'househelp-apply': 0,
            'househelp-request': 0,
            'house-sell': 0,
            'house-buy': 0,
            'land-sell': 0,
            'land-buy': 0,
            'security-request': 0,
            'security-apply': 0,
            'mamafua-request': 0,
            'mamafua-apply': 0,
            'gas-refill': 0,
            'gas-buy': 0
        };

        this.requests.forEach(request => {
            if (stats.hasOwnProperty(request.type)) {
                stats[request.type]++;
            }
        });

        // Update house help count (combine apply and request)
        document.getElementById('househelp-count').textContent = 
            stats['househelp-apply'] + stats['househelp-request'];

        // Update real estate count (combine sell and buy)
        document.getElementById('realestate-count').textContent = 
            stats['house-sell'] + stats['house-buy'];

        // Update land count (combine sell and buy)
        document.getElementById('land-count').textContent = 
            stats['land-sell'] + stats['land-buy'];

        // Update security count (combine request and apply)
        document.getElementById('security-count').textContent = 
            stats['security-request'] + stats['security-apply'];

        // Update mama fua count (combine request and apply)
        document.getElementById('mamafua-count').textContent = 
            stats['mamafua-request'] + stats['mamafua-apply'];

        // Update gas count (combine refill and buy)
        document.getElementById('gas-count').textContent = 
            stats['gas-refill'] + stats['gas-buy'];
    }

    displayRequests(filteredRequests = null) {
        const container = document.getElementById('requests-container');
        const requestsToShow = filteredRequests || this.requests;
        
        console.log('=== DISPLAY DEBUG ===');
        console.log('this.requests.length:', this.requests.length);
        console.log('filteredRequests:', filteredRequests);
        console.log('requestsToShow.length:', requestsToShow.length);
        console.log('Container exists:', !!container);

        // DEBUG: Force show all requests if we have data
        if (this.requests.length > 0 && requestsToShow.length === 0) {
            console.log('WARNING: Have requests but showing 0! Using all requests.');
            const displayRequests = this.requests;
            container.innerHTML = displayRequests
                .sort((a, b) => {
                    // Sort by done status first (undone first), then by timestamp
                    if (a.done !== b.done) {
                        return a.done ? 1 : -1;
                    }
                    return new Date(b.timestamp) - new Date(a.timestamp);
                })
                .map((request, index) => {
                    console.log(`Rendering request ${index}:`, request.type);
                    return this.createRequestCard(request);
                })
                .join('');
            return;
        }

        if (requestsToShow.length === 0) {
            container.innerHTML = `
                <div class="no-requests">
                    <i class="fas fa-inbox"></i>
                    <h3>No Requests Found</h3>
                    <p>No requests match your current filters</p>
                </div>
            `;
            return;
        }

        console.log('Rendering', requestsToShow.length, 'requests');
        const requestsHTML = requestsToShow
            .sort((a, b) => {
                // Sort by done status first (undone first), then by timestamp
                if (a.done !== b.done) {
                    return a.done ? 1 : -1;
                }
                return new Date(b.timestamp) - new Date(a.timestamp);
            })
            .map((request, index) => {
                console.log(`Request ${index}:`, request.type);
                return this.createRequestCard(request);
            })
            .join('');

        container.innerHTML = requestsHTML;
        console.log('HTML rendered successfully');
    }

    createRequestCard(request) {
        const typeLabels = {
            'househelp-apply': 'House Help - Job Application',
            'househelp-request': 'House Help - Service Request',
            'house-sell': 'Real Estate - Sell Property',
            'house-buy': 'Real Estate - Buy Property',
            'land-sell': 'Land Sales - Sell Land',
            'land-buy': 'Land Sales - Buy Land',
            'security-request': 'Security - Service Request',
            'security-apply': 'Security - Job Application',
            'mamafua-request': 'Mama Fua - Service Request',
            'mamafua-apply': 'Mama Fua - Job Application',
            'gas-refill': 'Gas - Refill Service',
            'gas-buy': 'Gas - Purchase'
        };

        const formatTime = (timestamp) => {
            const date = new Date(timestamp);
            return date.toLocaleString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        };

        const createDetailItems = (data) => {
            const excludeFields = ['type', 'timestamp', '_imagesExcluded', '_imageNote'];
            let imageNote = '';
            
            // DEBUG: Log the data being processed
            console.log('=== CREATE DETAIL ITEMS DEBUG ===');
            console.log('Data keys:', Object.keys(data));
            console.log('housesell_photos:', data.housesell_photos);
            console.log('Is array:', Array.isArray(data.housesell_photos));
            
            // Check if images were excluded due to quota
            if (data._imagesExcluded) {
                imageNote = `
                    <div class="detail-item" style="grid-column: 1 / -1; background: #fef3c7; padding: 15px; border-radius: 8px; border-left: 4px solid #f59e0b;">
                        <span class="detail-label" style="color: #92400e;">Image Storage Notice</span>
                        <p style="color: #b45309; margin-top: 5px; font-size: 0.9rem;">
                            <i class="fas fa-exclamation-triangle" style="margin-right: 8px;"></i>
                            ${data._imageNote || 'Images were too large to store locally. Check your email for the uploaded images.'}
                        </p>
                    </div>
                `;
            }
            
            return imageNote + Object.entries(data)
                .filter(([key]) => !excludeFields.includes(key))
                .map(([key, value]) => {
                    console.log(`Processing key: ${key}, value type: ${typeof value}, isArray: ${Array.isArray(value)}`);
                    if (!value) return '';
                    
                    // Handle different value types
                    let stringValue = '';
                    let isBase64Image = false;
                    let isFileObject = false;
                    let fileObjectURL = '';
                    
                    // Check if value is an array (multiple images)
                    if (Array.isArray(value)) {
                        const label = key.replace(/([A-Z])/g, ' $1')
                                        .replace(/^./, str => str.toUpperCase())
                                        .replace('_', ' ');
                        
                        // Get corresponding filenames
                        const filenameKey = key + '_filename';
                        const filenames = data[filenameKey] || [];
                        
                        console.log(`Array detected! Length: ${value.length}, filenames:`, filenames);
                        
                        // Build image gallery HTML
                        const imagesHTML = value.map((imgData, index) => {
                            const filename = Array.isArray(filenames) ? filenames[index] || 'image-' + (index + 1) : filenames || 'image-' + (index + 1);
                            console.log(`Image ${index}: ${filename}, preview: ${imgData.substring(0, 50)}...`);
                            return `
                                <div class="image-item" style="display: inline-block; margin: 5px; text-align: center;">
                                    <img src="${imgData}" alt="${filename}" style="max-width: 150px; max-height: 150px; border-radius: 8px; border: 1px solid #e5e7eb; cursor: pointer;" onclick="previewImage('${imgData.replace(/'/g, "\\'")}', '${filename.replace(/'/g, "\\'")}')">
                                    <p style="font-size: 0.75rem; color: #64748b; margin-top: 3px; max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${filename}</p>
                                </div>
                            `;
                        }).join('');
                        
                        return `
                            <div class="detail-item" style="grid-column: 1 / -1;">
                                <span class="detail-label">${label}</span>
                                <div class="image-gallery" style="margin-top: 10px; text-align: left;">
                                    ${imagesHTML}
                                </div>
                        `;
                    }
                    
                    if (typeof value === 'string') {
                        stringValue = value;
                        // Check if this is a base64 image
                        isBase64Image = stringValue.startsWith('data:image/');
                    } else if (typeof value === 'object') {
                        // Handle empty objects from old File uploads
                        if (Object.keys(value).length === 0) {
                            // Show image placeholder box
                            const label = key.replace(/([A-Z])/g, ' ').replace(/^./, s => s.toUpperCase()).replace(/_/g, ' ');
                            return '<div class="detail-item" style="grid-column: 1/-1;"><span class="detail-label">' + label + '</span><div style="margin-top:10px;padding:35px;background:linear-gradient(135deg,#f8fafc,#f1f5f9);border:2px dashed #cbd5e1;border-radius:12px;text-align:center;"><i class="fas fa-cloud-upload-alt" style="font-size:2.5rem;color:#94a3b8;"></i><p style="color:#475569;font-size:0.95rem;margin:12px 0 5px;font-weight:500;">No image uploaded</p><p style="color:#94a3b8;font-size:0.8rem;margin:0;">Upload an image to see preview here</p></div>';
                        }
                        // File object - try to get filename or create object URL
                        if (value instanceof File) {
                            isFileObject = true;
                            stringValue = value.name || 'uploaded-file';
                            // Create object URL for preview
                            try {
                                fileObjectURL = URL.createObjectURL(value);
                            } catch (e) {
                                console.error('Error creating object URL:', e);
                            }
                        } else {
                            // Other objects - convert to JSON string for display
                            stringValue = JSON.stringify(value);
                        }
                    } else {
                        stringValue = String(value);
                    }
                    
                    const label = key.replace(/([A-Z])/g, ' $1')
                                    .replace(/^./, str => str.toUpperCase())
                                    .replace('_', ' ');
                    
                    if (isBase64Image) {
                        // Get filename from corresponding _filename field
                        const filenameKey = key + '_filename';
                        const filename = data[filenameKey] || 'uploaded-image';
                        
                        return `
                            <div class="detail-item" style="grid-column: 1 / -1;">
                                <span class="detail-label">${label}</span>
                                <div class="image-preview" style="margin-top: 10px;">
                                    <img src="${stringValue}" alt="${filename}" style="max-width: 100%; max-height: 200px; border-radius: 8px; border: 1px solid #e5e7eb;">
                                    <p style="font-size: 0.8rem; color: #64748b; margin-top: 5px;">${filename}</p>
                                    <a href="${stringValue}" download="${filename}" class="download-link" style="display: inline-flex; align-items: center; gap: 5px; margin-top: 8px; padding: 6px 12px; background: #2563eb; color: white; border-radius: 6px; text-decoration: none; font-size: 0.8rem; font-weight: 500;">
                                        <i class="fas fa-download"></i> Download Image
                                    </a>
                                </div>
                        `;
                    }
                    
                    // Handle File objects with click-to-preview
                    if (isFileObject && fileObjectURL) {
                        return `
                            <div class="detail-item" style="grid-column: 1 / -1;">
                                <span class="detail-label">${label}</span>
                                <div class="file-preview" style="margin-top: 10px;">
                                    <p style="color: #2563eb; cursor: pointer; text-decoration: underline;" onclick="previewImage('${fileObjectURL}', '${stringValue}')">${stringValue}</p>
                                    <p style="font-size: 0.8rem; color: #64748b;">Click to preview image</p>
                                </div>
                        `;
                    }
                    
                    let valueClass = '';
                    let clickAction = '';
                    
                    if (key.toLowerCase().includes('phone')) {
                        valueClass = 'phone';
                        clickAction = `onclick="window.open('tel:${stringValue}', '_self')"`;
                    } else if (key.toLowerCase().includes('email')) {
                        valueClass = 'email';
                        clickAction = `onclick="window.open('mailto:${stringValue}', '_self')"`;
                    }
                    
                    return `
                        <div class="detail-item">
                            <span class="detail-label">${label}</span>
                            <span class="detail-value ${valueClass}" ${clickAction}>${stringValue}</span>
                        </div>
                    `;
                }).join('');
        };

        return `
            <div class="request-card ${request.done ? 'completed' : ''}">
                <div class="request-header">
                    <span class="request-type ${request.type}">
                        <i class="fas fa-${this.getServiceIcon(request.type)}"></i>
                        ${typeLabels[request.type] || request.type}
                    </span>
                    <div class="request-header-right">
                        <span class="request-time">${formatTime(request.timestamp)}</span>
                        <button onclick="markRequestDone('${request.id}')" class="btn-mark-done ${request.done ? 'done' : ''}">
                            <i class="fas fa-${request.done ? 'check-circle' : 'circle'}"></i>
                            ${request.done ? 'Done' : 'Mark Done'}
                        </button>
                    </div>
                </div>
                <div class="request-details">
                    ${createDetailItems(request)}
                </div>
        `;
    }

    getServiceIcon(type) {
        const icons = {
            'househelp-apply': 'user-plus',
            'househelp-request': 'users',
            'house-sell': 'home',
            'house-buy': 'home',
            'land-sell': 'map-marked-alt',
            'land-buy': 'map-marked-alt',
            'security-request': 'shield-alt',
            'security-apply': 'user-shield',
            'mamafua-request': 'tshirt',
            'mamafua-apply': 'hands-helping',
            'gas-refill': 'fire',
            'gas-buy': 'gas-pump'
        };
        return icons[type] || 'file-alt';
    }

    updateRequestCount() {
        const total = this.requests.length;
        document.getElementById('total-requests').textContent = 
            `${total} request${total !== 1 ? 's' : ''}`;
    }

    updateUndoneCount() {
        const undoneCount = this.requests.filter(r => !r.done).length;
        const undoneElement = document.getElementById('undone-count');
        if (undoneElement) {
            undoneElement.textContent = undoneCount;
            // Show/hide the badge based on count
            undoneElement.style.display = undoneCount > 0 ? 'inline-block' : 'none';
        }
    }

    sendNotification(request) {
        if ('Notification' in window && Notification.permission === 'granted') {
            const typeLabels = {
                'househelp-apply': 'House Help - Job Application',
                'househelp-request': 'House Help - Service Request',
                'house-sell': 'Real Estate - Sell Property',
                'house-buy': 'Real Estate - Buy Property',
                'land-sell': 'Land Sales - Sell Land',
                'land-buy': 'Land Sales - Buy Land',
                'security-request': 'Security - Service Request',
                'security-apply': 'Security - Job Application',
                'mamafua-request': 'Mama Fua - Service Request',
                'mamafua-apply': 'Mama Fua - Job Application',
                'gas-refill': 'Gas - Refill Request',
                'gas-buy': 'Gas - Purchase Request'
            };

            const serviceType = typeLabels[request.type] || request.type;
            const name = request.housesell_name || request.househelpapply_name || request.househelprequest_name || 
                        request.housebuy_name || request.landsell_name || request.landbuy_name || 
                        request.securityrequest_name || request.securityapply_name ||
                        request.mamafuarequest_name || request.mamafuaapply_name ||
                        request.gasrefill_name || request.gasbuy_name || 'New Request';

            const notification = new Notification('📬 New Request Received!', {
                body: `${serviceType}\nFrom: ${name}`,
                icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%232563eb" width="100" height="100"/><text x="50" y="60" font-size="60" fill="white" text-anchor="middle" font-weight="bold">G</text></svg>',
                tag: 'gitonga-notification',
                requireInteraction: true,
                badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="%232563eb"/></svg>'
            });

            notification.onclick = function() {
                window.focus();
                notification.close();
            };

            // Play notification sound
            this.playNotificationSound();
        }
    }

    playNotificationSound() {
        // Create a simple beep sound using Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const now = audioContext.currentTime;
            
            // Create oscillator for notification sound
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();
            
            osc.connect(gain);
            gain.connect(audioContext.destination);
            
            // Set frequency and envelope
            osc.frequency.setValueAtTime(1000, now);
            osc.frequency.exponentialRampToValueAtTime(500, now + 0.1);
            
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
            
            osc.start(now);
            osc.stop(now + 0.1);
        } catch (error) {
            console.log('Could not play notification sound:', error);
        }
    }

    addRequest(requestData) {
        const request = {
            ...requestData,
            timestamp: new Date().toISOString(),
            id: Date.now().toString()
        };
        
        this.requests.unshift(request);
        this.saveRequests();
        this.updateStats();
        this.displayRequests();
        this.updateRequestCount();
        
        return request;
    }
}

// Initialize admin panel
const adminPanel = new AdminPanel();

// Set initial request count (don't notify on initial load)
previousRequestCount = adminPanel.requests.length;

// Store last known data to detect changes
let lastKnownData = JSON.stringify(adminPanel.requests);

// Debug: Log initial load
console.log('=== ADMIN PANEL DEBUG ===');
console.log('Initial requests loaded:', adminPanel.requests.length);
console.log('LocalStorage raw:', localStorage.getItem('gitonga_requests'));

// Listen for localStorage changes from other tabs (real-time updates)
window.addEventListener('storage', (e) => {
    if (e.key === 'gitonga_requests') {
        console.log('Storage event detected! New data:', e.newValue);
        refreshAdminPanel();
    }
});

// Polling mechanism for same-tab updates and as backup
setInterval(() => {
    const currentData = localStorage.getItem('gitonga_requests');
    
    if (currentData && currentData !== lastKnownData) {
        lastKnownData = currentData;
        console.log('Change detected! Refreshing admin panel...');
        refreshAdminPanel();
    }
}, 1000); // Check every second

function refreshAdminPanel() {
    // Reload ALL requests fresh from localStorage
    const allRequests = adminPanel.loadRequests();
    console.log('=== REFRESH DEBUG ===');
    console.log('All requests from localStorage:', allRequests.length);
    console.log('Requests data:', allRequests);
    
    // Check for new requests
    if (allRequests.length > previousRequestCount) {
        const newRequestCount = allRequests.length - previousRequestCount;
        console.log('New requests detected:', newRequestCount);
        
        // Send notification for each new request
        for (let i = 0; i < newRequestCount; i++) {
            if (allRequests[i]) {
                adminPanel.sendNotification(allRequests[i]);
            }
        }
    }
    previousRequestCount = allRequests.length;
    
    adminPanel.requests = allRequests;
    
    // Always show ALL requests (no filtering unless user selects)
    adminPanel.displayRequests();
    
    // Update stats and counts
    adminPanel.updateStats();
    adminPanel.updateRequestCount();
    adminPanel.updateUndoneCount();
    
    console.log('Admin panel refreshed successfully');
}

// Filter functions
function filterRequests() {
    const serviceFilter = document.getElementById('serviceFilter').value;
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    
    let filtered = adminPanel.requests;
    
    // Filter by service type
    if (serviceFilter) {
        filtered = filtered.filter(request => request.type === serviceFilter);
    }
    
    // Filter by search term
    if (searchInput) {
        filtered = filtered.filter(request => {
            const searchableText = Object.values(request)
                .join(' ')
                .toLowerCase();
            return searchableText.includes(searchInput);
        });
    }
    
    adminPanel.displayRequests(filtered);
}

// Mark request as done/undone
function markRequestDone(requestId) {
    const request = adminPanel.requests.find(r => r.id === requestId);
    if (request) {
        request.done = !request.done;
        adminPanel.saveRequests();
        adminPanel.displayRequests();
        adminPanel.updateUndoneCount();
        console.log(`Request ${requestId} marked as ${request.done ? 'done' : 'not done'}`);
    }
}

// Export data function
function exportData() {
    if (adminPanel.requests.length === 0) {
        alert('No data to export');
        return;
    }
    
    const csvContent = convertToCSV(adminPanel.requests);
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `gitonga-bureau-requests-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Image preview function (global)
window.previewImage = function(imageUrl, filename) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('image-preview-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'image-preview-modal';
        modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 10000; display: none; justify-content: center; align-items: center;';
        modal.onclick = function(e) {
            if (e.target === modal) closeImagePreview();
        };
        modal.innerHTML = `
            <div style="position: relative; max-width: 90%; max-height: 90%;" onclick="event.stopPropagation()">
                <button onclick="closeImagePreview()" style="position: absolute; top: -40px; right: 0; background: white; border: none; border-radius: 50%; width: 40px; height: 40px; font-size: 24px; cursor: pointer;">&times;</button>
                <img id="preview-image" style="max-width: 100%; max-height: 80vh; border-radius: 8px;">
                <p id="preview-filename" style="color: white; text-align: center; margin-top: 10px; font-size: 14px;"></p>
                <a id="preview-download" href="#" download class="download-link" style="display: inline-flex; align-items: center; gap: 5px; margin-top: 10px; padding: 8px 16px; background: #2563eb; color: white; border-radius: 6px; text-decoration: none; font-size: 0.9rem;">
                    <i class="fas fa-download"></i> Download
                </a>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    document.getElementById('preview-image').src = imageUrl;
    document.getElementById('preview-filename').textContent = filename;
    document.getElementById('preview-download').href = imageUrl;
    document.getElementById('preview-download').download = filename;
    modal.style.display = 'flex';
};

// Close image preview (global)
window.closeImagePreview = function() {
    const modal = document.getElementById('image-preview-modal');
    if (modal) modal.style.display = 'none';
};

// Convert to CSV
function convertToCSV(data) {
    if (data.length === 0) return '';
    
    const headers = Object.keys(data[0]);
    const csvRows = [];
    
    // Add headers
    csvRows.push(headers.join(','));
    
    // Add data rows
    data.forEach(row => {
        const values = headers.map(header => {
            const value = row[header] || '';
            // Escape commas and quotes
            return `"${value.toString().replace(/"/g, '""')}"`;
        });
        csvRows.push(values.join(','));
    });
    
    return csvRows.join('\n');
}

// Clear all data
function clearAllData() {
    if (confirm('Are you sure you want to delete all requests? This action cannot be undone.')) {
        adminPanel.requests = [];
        adminPanel.saveRequests();
        adminPanel.updateStats();
        adminPanel.displayRequests();
        adminPanel.updateRequestCount();
        alert('All data has been cleared.');
    }
}

// Toggle notifications
function toggleNotifications() {
    const btn = document.getElementById('notification-btn');
    
    if ('Notification' in window) {
        if (Notification.permission === 'granted') {
            // Already enabled
            new Notification('Notifications Enabled', {
                body: 'You will receive notifications for new requests'
            });
        } else if (Notification.permission === 'denied') {
            alert('Notifications are blocked. Please enable them in your browser settings.');
        } else {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    btn.classList.add('active');
                    new Notification('Notifications Enabled!', {
                        body: 'You will now receive notifications for new requests'
                    });
                }
            });
        }
    } else {
        alert('Your browser does not support notifications');
    }
}

// Logout confirmation functions
function confirmLogout() {
    document.getElementById('logout-modal').style.display = 'flex';
}

function closeLogoutModal() {
    document.getElementById('logout-modal').style.display = 'none';
}

function confirmLogoutAction() {
    closeLogoutModal();
    logout();
}

// Toast notification function
function showToast(title, message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'check',
        error: 'times',
        info: 'info'
    };
    
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas fa-${icons[type]}"></i>
        </div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => container.removeChild(toast), 300);
    }, 4000);
}

// Password change functions
function showPasswordModal() {
    document.getElementById('password-modal').style.display = 'block';
}

function closePasswordModal() {
    document.getElementById('password-modal').style.display = 'none';
    document.getElementById('password-form').reset();
}

async function changePassword(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('current-password').value;
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    if (newPassword !== confirmPassword) {
        showToast('Password Mismatch', 'New passwords do not match', 'error');
        return;
    }
    
    if (newPassword.length < 6) {
        showToast('Invalid Password', 'Password must be at least 6 characters long', 'error');
        return;
    }
    
    try {
        // Verify current password
        const currentHash = await hashPassword(currentPassword);
        const storedHash = localStorage.getItem('admin_password_hash') || '60cc2ea893627a541ee8508bf43b28cf85c696beed1e36e725fc587a14c9984f';
        
        if (currentHash !== storedHash) {
            showToast('Invalid Password', 'Current password is incorrect', 'error');
            return;
        }
        
        // Generate new password hash
        const newHash = await hashPassword(newPassword);
        
        // Store new password hash securely
        localStorage.setItem('admin_password_hash', newHash);
        localStorage.setItem('password_updated', new Date().toISOString());
        
        // Update the hash in memory for current session
        window.CURRENT_ADMIN_HASH = newHash;
        
        showToast('Password Updated', 'Password changed successfully! Please login again.', 'success');
        closePasswordModal();
        setTimeout(() => logout(), 2000);
        
    } catch (error) {
        showToast('Update Failed', 'Error updating password: ' + error.message, 'error');
    }
}

// Make adminPanel globally available for main website
window.adminPanel = adminPanel;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing admin panel...');
    
    // Re-initialize after DOM is ready
    if (typeof adminPanel !== 'undefined') {
        adminPanel.requests = adminPanel.loadRequests();
        adminPanel.updateStats();
        adminPanel.displayRequests();
        adminPanel.updateRequestCount();
        console.log('Admin panel initialized after DOM ready');
    }
    
    // Update notification button state
    const notificationBtn = document.getElementById('notification-btn');
    if (notificationBtn && 'Notification' in window) {
        if (Notification.permission === 'granted') {
            notificationBtn.classList.add('active');
        }
    }
});

// Gas price management functions
function showGasPriceModal() {
    const modal = document.getElementById('gas-price-modal');
    
    // Load current prices
    const refillPrices = JSON.parse(localStorage.getItem('gasPrices') || '{"3kg":800,"6kg":1400,"13kg":2500,"25kg":4500}');
    const buyPrices = JSON.parse(localStorage.getItem('gasBuyPrices') || '{"6kg":4500,"13kg":7500,"25kg":12000}');
    
    // Set form values
    document.getElementById('refill-3kg').value = refillPrices['3kg'];
    document.getElementById('refill-6kg').value = refillPrices['6kg'];
    document.getElementById('refill-13kg').value = refillPrices['13kg'];
    document.getElementById('refill-25kg').value = refillPrices['25kg'];
    document.getElementById('buy-6kg').value = buyPrices['6kg'];
    document.getElementById('buy-13kg').value = buyPrices['13kg'];
    document.getElementById('buy-25kg').value = buyPrices['25kg'];
    
    modal.style.display = 'block';
}

function closeGasPriceModal() {
    document.getElementById('gas-price-modal').style.display = 'none';
}

function updateGasPrices(e) {
    e.preventDefault();
    
    const refillPrices = {
        '3kg': parseInt(document.getElementById('refill-3kg').value),
        '6kg': parseInt(document.getElementById('refill-6kg').value),
        '13kg': parseInt(document.getElementById('refill-13kg').value),
        '25kg': parseInt(document.getElementById('refill-25kg').value)
    };
    
    const buyPrices = {
        '6kg': parseInt(document.getElementById('buy-6kg').value),
        '13kg': parseInt(document.getElementById('buy-13kg').value),
        '25kg': parseInt(document.getElementById('buy-25kg').value)
    };
    
    localStorage.setItem('gasPrices', JSON.stringify(refillPrices));
    localStorage.setItem('gasBuyPrices', JSON.stringify(buyPrices));
    
    showToast('Prices Updated', 'Gas prices have been updated successfully', 'success');
    closeGasPriceModal();
}
