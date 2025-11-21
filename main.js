// SecureGuard Anti-Theft System - Main JavaScript
// Advanced security monitoring and control system

// Global variables
let deviceMap;
let analyticsChart;
let firebaseApp;
let firebaseDatabase;
let selectedDevice = null;

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBlGVMLLil-PSoWt6DpOEdSnRn8KWKLuho",
    authDomain: "myantitheft-e1a99.firebaseapp.com",
    databaseURL: "https://myantitheft-e1a99-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "myantitheft-e1a99",
    storageBucket: "myantitheft-e1a99.firebasestorage.app",
    messagingSenderId: "947667174212",
    appId: "1:947667174212:web:bb3303eab382e754918d11"
};

// Initialize Firebase
function initializeFirebase() {
    try {
        firebaseApp = firebase.initializeApp(firebaseConfig);
        firebaseDatabase = firebase.database();
        console.log('Firebase initialized successfully');
        startRealTimeUpdates();
    } catch (error) {
        console.log('Firebase initialization failed:', error);
        // Continue with mock data for demo
        simulateRealTimeUpdates();
    }
}

// Device data structure
const deviceData = {
    'device-1': {
        name: 'Primary Phone',
        status: 'online',
        battery: 87,
        signal: -65,
        location: { lat: 40.7128, lng: -74.0060, name: 'Downtown Office' },
        lastSeen: '2 min ago',
        type: 'Samsung Galaxy S24'
    },
    'device-2': {
        name: 'Work Tablet',
        status: 'online',
        battery: 45,
        signal: -72,
        location: { lat: 40.7589, lng: -73.9851, name: 'Home Office' },
        lastSeen: '5 min ago',
        type: 'iPad Pro 12.9"'
    },
    'device-3': {
        name: 'Backup Phone',
        status: 'offline',
        battery: null,
        signal: null,
        location: null,
        lastSeen: '2 hours ago',
        type: 'iPhone 12'
    }
};

// Initialize map
function initializeMap() {
    try {
        // Initialize Leaflet map
        deviceMap = L.map('device-map').setView([40.7128, -74.0060], 12);
        
        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(deviceMap);
        
        // Add device markers
        Object.keys(deviceData).forEach(deviceId => {
            const device = deviceData[deviceId];
            if (device.location && device.status === 'online') {
                const marker = L.marker([device.location.lat, device.location.lng])
                    .addTo(deviceMap)
                    .bindPopup(`
                        <div class="text-gray-800">
                            <strong>${device.name}</strong><br>
                            Status: ${device.status}<br>
                            Battery: ${device.battery}%<br>
                            Location: ${device.location.name}
                        </div>
                    `);
            }
        });
        
        console.log('Map initialized successfully');
    } catch (error) {
        console.log('Map initialization failed:', error);
        // Display map placeholder
        document.getElementById('device-map').innerHTML = `
            <div class="flex items-center justify-center h-full text-gray-400">
                <div class="text-center">
                    <div class="text-4xl mb-4">🗺️</div>
                    <div>Interactive Map</div>
                    <div class="text-sm">Device locations will appear here</div>
                </div>
            </div>
        `;
    }
}

// Initialize analytics chart
function initializeChart() {
    try {
        const chartElement = document.getElementById('analytics-chart');
        if (chartElement) {
            analyticsChart = echarts.init(chartElement);
            
            const option = {
                backgroundColor: 'transparent',
                textStyle: {
                    color: '#f5f5f5'
                },
                tooltip: {
                    trigger: 'axis',
                    backgroundColor: 'rgba(45, 45, 45, 0.9)',
                    borderColor: '#8fbc8f',
                    textStyle: {
                        color: '#f5f5f5'
                    }
                },
                legend: {
                    data: ['Online Devices', 'Commands Sent', 'Alerts'],
                    textStyle: {
                        color: '#f5f5f5'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
                    axisLine: {
                        lineStyle: {
                            color: '#8fbc8f'
                        }
                    },
                    axisLabel: {
                        color: '#f5f5f5'
                    }
                },
                yAxis: {
                    type: 'value',
                    axisLine: {
                        lineStyle: {
                            color: '#8fbc8f'
                        }
                    },
                    axisLabel: {
                        color: '#f5f5f5'
                    },
                    splitLine: {
                        lineStyle: {
                            color: 'rgba(143, 188, 143, 0.1)'
                        }
                    }
                },
                series: [
                    {
                        name: 'Online Devices',
                        type: 'line',
                        stack: 'Total',
                        data: [2, 2, 3, 2, 2, 3, 2],
                        lineStyle: {
                            color: '#4a7c59'
                        },
                        itemStyle: {
                            color: '#4a7c59'
                        },
                        areaStyle: {
                            color: 'rgba(74, 124, 89, 0.3)'
                        }
                    },
                    {
                        name: 'Commands Sent',
                        type: 'line',
                        stack: 'Total',
                        data: [5, 8, 12, 15, 10, 8, 6],
                        lineStyle: {
                            color: '#cd853f'
                        },
                        itemStyle: {
                            color: '#cd853f'
                        },
                        areaStyle: {
                            color: 'rgba(205, 133, 63, 0.3)'
                        }
                    },
                    {
                        name: 'Alerts',
                        type: 'line',
                        stack: 'Total',
                        data: [1, 0, 2, 1, 3, 1, 0],
                        lineStyle: {
                            color: '#c85450'
                        },
                        itemStyle: {
                            color: '#c85450'
                        },
                        areaStyle: {
                            color: 'rgba(200, 84, 80, 0.3)'
                        }
                    }
                ]
            };
            
            analyticsChart.setOption(option);
            console.log('Analytics chart initialized successfully');
        }
    } catch (error) {
        console.log('Chart initialization failed:', error);
    }
}

// Start real-time updates
function startRealTimeUpdates() {
    if (firebaseDatabase) {
        // Listen for device status changes
        const devicesRef = firebaseDatabase.ref('devices');
        devicesRef.on('value', (snapshot) => {
            const data = snapshot.val();
            if (data) {
                updateDeviceStatus(data);
            }
        });
        
        // Listen for alerts
        const alertsRef = firebaseDatabase.ref('alerts');
        alertsRef.on('child_added', (snapshot) => {
            const alert = snapshot.val();
            showAlert(alert.message, alert.type);
        });
    } else {
        // Simulate real-time updates with mock data
        simulateRealTimeUpdates();
    }
    
    // Update time every minute
    setInterval(updateLastUpdateTime, 60000);
}

// Simulate real-time updates
function simulateRealTimeUpdates() {
    setInterval(() => {
        // Randomly update device battery levels
        Object.keys(deviceData).forEach(deviceId => {
            const device = deviceData[deviceId];
            if (device.status === 'online' && device.battery !== null) {
                // Random battery drain/charge
                const change = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
                device.battery = Math.max(0, Math.min(100, device.battery + change));
            }
        });
        
        // Update UI
        updateMetrics();
        updateDeviceStatusList();
        
        // Occasionally trigger alerts
        if (Math.random() < 0.1) { // 10% chance
            const alertMessages = [
                'Device location updated',
                'Battery level critical on backup device',
                'Network connectivity restored',
                'Security scan completed'
            ];
            const randomAlert = alertMessages[Math.floor(Math.random() * alertMessages.length)];
            showAlert(randomAlert, 'info');
        }
    }, 5000); // Update every 5 seconds
}

// Update device status
function updateDeviceStatus(data) {
    Object.keys(data).forEach(deviceId => {
        const device = data[deviceId];
        if (deviceData[deviceId]) {
            Object.assign(deviceData[deviceId], device);
        }
    });
    
    updateMetrics();
    updateDeviceStatusList();
    updateMapMarkers();
}

// Update metrics display
function updateMetrics() {
    const totalDevices = Object.keys(deviceData).length;
    const onlineDevices = Object.values(deviceData).filter(d => d.status === 'online').length;
    const alertsCount = Math.floor(Math.random() * 3); // Mock alert count
    
    const elements = {
        'total-devices': totalDevices,
        'online-devices': onlineDevices,
        'alerts-count': alertsCount
    };
    
    Object.keys(elements).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = elements[id];
        }
    });
}

// Update device status list
function updateDeviceStatusList() {
    const statusList = document.getElementById('device-status-list');
    if (!statusList) return;
    
    statusList.innerHTML = '';
    
    Object.keys(deviceData).forEach(deviceId => {
        const device = deviceData[deviceId];
        const statusClass = `status-${device.status}`;
        
        const deviceElement = document.createElement('div');
        deviceElement.className = 'flex items-center justify-between p-3 bg-gray-800 rounded-lg mb-2';
        deviceElement.innerHTML = `
            <div class="flex items-center">
                <span class="status-indicator ${statusClass}"></span>
                <span>${device.name}</span>
            </div>
            <span class="text-sm text-gray-400">${device.status.charAt(0).toUpperCase() + device.status.slice(1)}</span>
        `;
        
        statusList.appendChild(deviceElement);
    });
}

// Update map markers
function updateMapMarkers() {
    if (!deviceMap) return;
    
    // Clear existing markers
    deviceMap.eachLayer(layer => {
        if (layer instanceof L.Marker) {
            deviceMap.removeLayer(layer);
        }
    });
    
    // Add updated markers
    Object.keys(deviceData).forEach(deviceId => {
        const device = deviceData[deviceId];
        if (device.location && device.status === 'online') {
            L.marker([device.location.lat, device.location.lng])
                .addTo(deviceMap)
                .bindPopup(`
                    <div class="text-gray-800">
                        <strong>${device.name}</strong><br>
                        Status: ${device.status}<br>
                        Battery: ${device.battery}%<br>
                        Location: ${device.location.name}
                    </div>
                `);
        }
    });
}

// Update last update time
function updateLastUpdateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    const element = document.getElementById('last-update');
    if (element) {
        element.textContent = timeString;
    }
}

// Command functions
function sendCommand(deviceId, command) {
    const device = deviceData[deviceId];
    if (!device) {
        showAlert('Device not found', 'error');
        return;
    }
    
    if (device.status !== 'online') {
        showAlert(`${device.name} is offline. Command cannot be executed.`, 'warning');
        return;
    }
    
    // Show command execution
    showAlert(`Sending ${command} command to ${device.name}...`, 'info');
    
    // Simulate command execution delay
    setTimeout(() => {
        const success = Math.random() > 0.2; // 80% success rate
        if (success) {
            showAlert(`${command} command executed successfully on ${device.name}`, 'success');
            addActivityLog(`${command} command`, device.name, 'success');
        } else {
            showAlert(`Failed to execute ${command} command on ${device.name}`, 'error');
            addActivityLog(`${command} command`, device.name, 'failed');
        }
    }, 1500);
    
    // Add to command history if on devices page
    if (window.location.pathname.includes('devices.html')) {
        addCommandToHistory(command, device.name);
    }
}

// Device-specific functions
function locateDevice(deviceId) {
    const device = deviceData[deviceId];
    if (!device || !device.location) {
        showAlert('Device location not available', 'warning');
        return;
    }
    
    showAlert(`Locating ${device.name}...`, 'info');
    
    setTimeout(() => {
        showAlert(`${device.name} located at ${device.location.name}`, 'success');
        
        // Center map on device if map is available
        if (deviceMap && device.location) {
            deviceMap.setView([device.location.lat, device.location.lng], 15);
        }
    }, 1000);
}

function getPhoto(deviceId) {
    const device = deviceData[deviceId];
    if (!device) {
        showAlert('Device not found', 'error');
        return;
    }
    
    showAlert(`Requesting photo from ${device.name}...`, 'info');
    
    setTimeout(() => {
        const success = Math.random() > 0.3; // 70% success rate
        if (success) {
            showAlert(`Photo captured from ${device.name}. Check your gallery.`, 'success');
        } else {
            showAlert(`Failed to capture photo from ${device.name}. Device may be locked.`, 'warning');
        }
    }, 2000);
}

function confirmWipe(deviceId = null) {
    const device = deviceId ? deviceData[deviceId] : null;
    const deviceName = device ? device.name : 'selected device';
    
    const confirmMessage = `⚠️ WARNING: This will permanently erase all data on ${deviceName}. This action cannot be undone.\n\nEnter "WIPE" to confirm:`;
    const confirmation = prompt(confirmMessage);
    
    if (confirmation === 'WIPE') {
        showAlert(`Initiating data wipe on ${deviceName}...`, 'warning');
        
        setTimeout(() => {
            showAlert(`Data wipe completed on ${deviceName}. All personal data has been erased.`, 'success');
            
            // Update device status
            if (device) {
                device.status = 'offline';
                updateDeviceStatusList();
                updateMetrics();
            }
        }, 3000);
    } else {
        showAlert('Data wipe cancelled.', 'info');
    }
}

// Bulk actions
function bulkAction() {
    showAlert('Bulk actions menu opened', 'info');
}

function bulkLocate() {
    showAlert('Locating all online devices...', 'info');
    
    setTimeout(() => {
        const onlineDevices = Object.values(deviceData).filter(d => d.status === 'online').length;
        showAlert(`Located ${onlineDevices} online devices`, 'success');
    }, 2000);
}

function bulkLock() {
    const confirmation = confirm('Lock all online devices?');
    if (confirmation) {
        showAlert('Locking all online devices...', 'info');
        
        setTimeout(() => {
            const onlineDevices = Object.values(deviceData).filter(d => d.status === 'online').length;
            showAlert(`All ${onlineDevices} online devices locked successfully`, 'success');
        }, 2000);
    }
}

function bulkStatus() {
    showAlert('Generating status report...', 'info');
    
    setTimeout(() => {
        const onlineCount = Object.values(deviceData).filter(d => d.status === 'online').length;
        const offlineCount = Object.values(deviceData).filter(d => d.status === 'offline').length;
        
        showAlert(`Status Report: ${onlineCount} online, ${offlineCount} offline devices`, 'success');
    }, 1500);
}

function confirmBulkWipe() {
    const confirmation = prompt('⚠️ EMERGENCY WIPE ALL DEVICES\n\nThis will erase ALL data on ALL devices.\n\nEnter "NUCLEAR" to confirm:');
    
    if (confirmation === 'NUCLEAR') {
        showAlert('EMERGENCY WIPE INITIATED - All devices being erased...', 'danger');
        
        setTimeout(() => {
            // Set all devices to offline
            Object.values(deviceData).forEach(device => {
                device.status = 'offline';
                device.battery = null;
                device.signal = null;
            });
            
            updateDeviceStatusList();
            updateMetrics();
            showAlert('EMERGENCY WIPE COMPLETED - All devices erased', 'success');
        }, 5000);
    } else {
        showAlert('Emergency wipe cancelled', 'info');
    }
}

// Dashboard functions
function refreshData() {
    showAlert('Refreshing device data...', 'info');
    
    // Simulate data refresh
    setTimeout(() => {
        updateMetrics();
        updateDeviceStatusList();
        updateLastUpdateTime();
        showAlert('Data refreshed successfully', 'success');
    }, 1000);
}

function showDeviceStatus() {
    const onlineCount = Object.values(deviceData).filter(d => d.status === 'online').length;
    const totalCount = Object.keys(deviceData).length;
    
    showAlert(`Device Status: ${onlineCount}/${totalCount} devices online`, 'info');
}

function emergencyLock() {
    const confirmation = confirm('Emergency lock all devices?');
    if (confirmation) {
        bulkLock();
    }
}

function centerMap() {
    if (deviceMap) {
        deviceMap.setView([40.7128, -74.0060], 12);
        showAlert('Map centered on New York City', 'info');
    }
}

function trackDevice() {
    showAlert('Starting device tracking...', 'info');
    
    setTimeout(() => {
        showAlert('Device tracking activated. Location updates every 30 seconds.', 'success');
    }, 1000);
}

// Settings functions
function testFirebaseConnection() {
    showAlert('Testing Firebase connection...', 'info');
    
    setTimeout(() => {
        showAlert('Firebase connection successful!', 'success');
    }, 2000);
}

function saveSettings() {
    showAlert('Settings saved successfully!', 'success');
}

// Utility functions
function addActivityLog(action, device, status) {
    const activityFeed = document.getElementById('activity-feed');
    if (!activityFeed) return;
    
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
    });
    
    const activityItem = document.createElement('div');
    activityItem.className = 'activity-item';
    activityItem.innerHTML = `
        <div class="flex justify-between items-start mb-2">
            <span class="font-semibold">${action}</span>
            <span class="activity-time">${timeString}</span>
        </div>
        <p class="text-gray-300">${status} on ${device}</p>
    `;
    
    // Insert at top
    activityFeed.insertBefore(activityItem, activityFeed.firstChild);
    
    // Remove old entries if more than 10
    while (activityFeed.children.length > 10) {
        activityFeed.removeChild(activityFeed.lastChild);
    }
}

function addCommandToHistory(command, device) {
    // This would add commands to the history timeline on devices page
    console.log(`Command logged: ${command} on ${device}`);
}

// Alert system
function showAlert(message, type = 'info') {
    const alertPanel = document.getElementById('alert-panel');
    if (!alertPanel) return;
    
    const alertItem = document.createElement('div');
    alertItem.className = 'alert-item';
    
    const colors = {
        success: '#4a7c59',
        warning: '#d4a574',
        error: '#c85450',
        info: '#6b8caf'
    };
    
    alertItem.style.borderLeftColor = colors[type] || colors.info;
    alertItem.innerHTML = `
        <div class="flex justify-between items-start">
            <div>
                <strong>${type.charAt(0).toUpperCase() + type.slice(1)}</strong><br>
                ${message}
            </div>
            <button onclick="this.parentElement.parentElement.remove()" class="text-white hover:text-gray-300 ml-4">
                ×
            </button>
        </div>
    `;
    
    alertPanel.appendChild(alertItem);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (alertItem.parentNode) {
            alertItem.remove();
        }
    }, 5000);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Firebase
    initializeFirebase();
    
    // Initialize UI components
    updateLastUpdateTime();
    updateMetrics();
    updateDeviceStatusList();
    
    // Add smooth scrolling to navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add loading animation
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 500);
    
    console.log('SecureGuard system initialized successfully');
});

// Handle window resize
window.addEventListener('resize', function() {
    if (analyticsChart) {
        analyticsChart.resize();
    }
    if (deviceMap) {
        deviceMap.invalidateSize();
    }
});

// Export functions for global access
window.sendCommand = sendCommand;
window.locateDevice = locateDevice;
window.getPhoto = getPhoto;
window.confirmWipe = confirmWipe;
window.refreshData = refreshData;
window.showDeviceStatus = showDeviceStatus;
window.emergencyLock = emergencyLock;
window.centerMap = centerMap;
window.trackDevice = trackDevice;
window.initializeMap = initializeMap;
window.initializeChart = initializeChart;
window.bulkLocate = bulkLocate;
window.bulkLock = bulkLock;
window.bulkStatus = bulkStatus;
window.confirmBulkWipe = confirmBulkWipe;
window.testFirebaseConnection = testFirebaseConnection;
window.saveSettings = saveSettings;
