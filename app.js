// اضافه کردن این کد در ابتدای app.js
/*(function() {
    'use strict';
    
    // منع باز کردن Developer Tools
    function detectDevTools() {
        let devtools = {
            open: false,
            orientation: null
        };
        
        setInterval(function() {
            if (window.outerHeight - window.innerHeight > 160 || 
                window.outerWidth - window.innerWidth > 160) {
                if (!devtools.open) {
                    devtools.open = true;
                    document.body.innerHTML = '<div style="text-align:center;padding:50px;font-size:24px;color:red;">دسترسی غیرمجاز!</div>';
                }
            } else {
                devtools.open = false;
            }
        }, 100);
    }
    
    // غیرفعال کردن کلیدهای میانبر
    document.addEventListener('keydown', function(e) {
        // F12
        if (e.keyCode === 123) {
            e.preventDefault();
            return false;
        }
        
        // Ctrl+Shift+I، Ctrl+Shift+J، Ctrl+U
        if (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74)) {
            e.preventDefault();
            return false;
        }
        
        // Ctrl+U (View Source)
        if (e.ctrlKey && e.keyCode === 85) {
            e.preventDefault();
            return false;
        }
    });
    
    // غیرفعال کردن راست کلیک
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        return false;
    });
    
    // منع انتخاب متن
    document.addEventListener('selectstart', function(e) {
        e.preventDefault();
        return false;
    });
    
    detectDevTools();
    
    // پاک کردن console
    if (typeof console !== 'undefined') {
        console.clear();
        console.log = function() {};
        console.warn = function() {};
        console.error = function() {};
        console.info = function() {};
        console.debug = function() {};
    }
})();*/

// ==================== APPLICATION CONSTANTS ====================
const APP_CONFIG = {
    version: '2.5.0',
    dbName: 'VibrateDataDB',
    dbVersion: 4,
    
    // Equipment data
    equipments: [
        { id: 'GB-cp48A', name: 'گیربکس کمپرسور 48A', code: 'GB-cp 48A', icon: 'fas fa-cog', color: '#8b5cf6' },
        { id: 'CP-cp48A', name: 'کمپرسور 48A', code: 'CP-cp 48A', icon: 'fas fa-compress', color: '#06b6d4' },
        { id: 'GB-cp48B', name: 'گیربکس کمپرسور 48B', code: 'GB-cp 48B', icon: 'fas fa-cog', color: '#8b5cf6' },
        { id: 'CP-cp48B', name: 'کمپرسور 48B', code: 'CP-cp 48B', icon: 'fas fa-compress', color: '#06b6d4' },
        { id: 'GB-cp51', name: 'گیربکس کمپرسور 51', code: 'GB-cp 51', icon: 'fas fa-cog', color: '#8b5cf6' },
        { id: 'CP-cp51', name: 'کمپرسور 51', code: 'CP-cp 51', icon: 'fas fa-compress', color: '#06b6d4' },
        { id: 'GB-cp71', name: 'گیربکس کمپرسور 71', code: 'GB-cp 71', icon: 'fas fa-cog', color: '#8b5cf6' },
        { id: 'CP-cp71', name: 'کمپرسور 71', code: 'CP-cp 71', icon: 'fas fa-compress', color: '#06b6d4' },
        { id: 'CP-cpSGC', name: 'کمپرسور سیل گس', code: 'CP-cp SGC', icon: 'fas fa-compress', color: '#06b6d4' },
        { id: 'FN-fnESF', name: 'فن استک', code: 'FN-fn ESF', icon: 'fas fa-fan', color: '#10b981' },
        { id: 'FN-fnAUX', name: 'فن اگزیلاری', code: 'FN-fn AUX', icon: 'fas fa-fan', color: '#10b981' },
        { id: 'FN-fnMAB', name: 'فن هوای اصلی', code: 'FN-fn MAB', icon: 'fas fa-fan', color: '#10b981' }
    ],
    
    // Parameter data
    parameters: [
        { id: 'V1', name: 'سرعت عمودی متصل', code: 'V1', icon: 'fas fa-arrow-up', color: '#ec4899', type: 'velocity', category: 'connected', maxValue: 20, order: 1 },
        { id: 'GV1', name: 'شتاب عمودی متصل', code: 'GV1', icon: 'fas fa-arrow-up', color: '#f59e0b', type: 'acceleration', category: 'connected', maxValue: 2, order: 2 },
        { id: 'H1', name: 'سرعت افقی متصل', code: 'H1', icon: 'fas fa-arrow-right', color: '#ec4899', type: 'velocity', category: 'connected', maxValue: 20, order: 3 },
        { id: 'GH1', name: 'شتاب افقی متصل', code: 'GH1', icon: 'fas fa-arrow-right', color: '#f59e0b', type: 'acceleration', category: 'connected', maxValue: 2, order: 4 },
        { id: 'A1', name: 'سرعت محوری متصل', code: 'A1', icon: 'fas fa-arrows-alt', color: '#ec4899', type: 'velocity', category: 'connected', maxValue: 20, order: 5 },
        { id: 'GA1', name: 'شتاب محوری متصل', code: 'GA1', icon: 'fas fa-arrows-alt', color: '#f59e0b', type: 'acceleration', category: 'connected', maxValue: 2, order: 6 },
        { id: 'V2', name: 'سرعت عمودی آزاد', code: 'V2', icon: 'fas fa-arrow-up', color: '#6366f1', type: 'velocity', category: 'free', maxValue: 20, order: 7 },
        { id: 'GV2', name: 'شتاب عمودی آزاد', code: 'GV2', icon: 'fas fa-arrow-up', color: '#8b5cf6', type: 'acceleration', category: 'free', maxValue: 2, order: 8 },
        { id: 'H2', name: 'سرعت افقی آزاد', code: 'H2', icon: 'fas fa-arrow-right', color: '#6366f1', type: 'velocity', category: 'free', maxValue: 20, order: 9 },
        { id: 'GH2', name: 'شتاب افقی آزاد', code: 'GH2', icon: 'fas fa-arrow-right', color: '#8b5cf6', type: 'acceleration', category: 'free', maxValue: 2, order: 10 },
        { id: 'A2', name: 'سرعت محوری آزاد', code: 'A2', icon: 'fas fa-arrows-alt', color: '#6366f1', type: 'velocity', category: 'free', maxValue: 20, order: 11 },
        { id: 'GA2', name: 'شتاب محوری آزاد', code: 'GA2', icon: 'fas fa-arrows-alt', color: '#8b5cf6', type: 'acceleration', category: 'free', maxValue: 2, order: 12 }
    ],
    
    // Units
    units: [
        { id: 'DRI1', name: 'واحد احیا مستقیم 1', code: 'DRI 1', color: '#3b82f6' },
        { id: 'DRI2', name: 'واحد احیا مستقیم 2', code: 'DRI 2', color: '#ef4444' }
    ]
};

// ==================== PERSIAN DATE UTILITY FUNCTIONS ====================
class PersianDateUtils {
    static persianMonths = [
        'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
        'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
    ];
    
    static persianDays = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'];

    static isLeapPersianYear(year) {
        const breaks = [
            -61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210,
            1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178
        ];
        const gy = year + 1595;
        let leap = -14;
        let jp = breaks[0];
        
        let j = 1;
        do {
            const jm = breaks[j];
            const jump = jm - jp;
            if (year < jm) break;
            leap += Math.floor(jump / 33) * 8 + Math.floor(((jump % 33) + 3) / 4);
            for (let k = 0; k < jump; k++) {
                year--;
                if (year === 0) {
                    return leap % 4 === 0;
                }
            }
            jp = jm;
            j++;
        } while (j < breaks.length);
        
        return ((leap + Math.floor((year * 682) / 1029)) % 4) === 0;
    }

    static persianToGregorian(persianYear, persianMonth, persianDay) {
        const daysInMonth = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 29];
        if (this.isLeapPersianYear(persianYear) && persianMonth === 12) {
            daysInMonth[11] = 30;
        }
        
        let totalDays = 0;
        
        // Days from years
        for (let y = 1; y < persianYear; y++) {
            totalDays += this.isLeapPersianYear(y) ? 366 : 365;
        }
        
        // Days from months
        for (let m = 1; m < persianMonth; m++) {
            totalDays += daysInMonth[m - 1];
        }
        
        // Days from current month
        totalDays += persianDay;
        
        // Persian epoch in Julian days
        const persianEpoch = 1948321; // March 22, 622 CE
        const julianDay = persianEpoch + totalDays - 1;
        
        // Convert Julian day to Gregorian
        const a = julianDay + 32044;
        const b = Math.floor((4 * a + 3) / 146097);
        const c = a - Math.floor((146097 * b) / 4);
        const d = Math.floor((4 * c + 3) / 1461);
        const e = c - Math.floor((1461 * d) / 4);
        const m = Math.floor((5 * e + 2) / 153);
        
        const day = e - Math.floor((153 * m + 2) / 5) + 1;
        const month = m + 3 - 12 * Math.floor(m / 10);
        const year = 100 * b + d - 4800 + Math.floor(m / 10);
        
        return new Date(year, month - 1, day);
    }

    static gregorianToPersian(gregorianDate) {
        const gy = gregorianDate.getFullYear();
        const gm = gregorianDate.getMonth() + 1;
        const gd = gregorianDate.getDate();
        
        const g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
        
        let jy = (gy <= 1600) ? 0 : 979;
        const gy_adjusted = gy - ((gy <= 1600) ? 621 : 1600);
        
        let gy2 = (gm > 2) ? (gy_adjusted + 1) : gy_adjusted;
        let days = 365 * gy_adjusted + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) + 
                  Math.floor((gy2 + 399) / 400) - 80 + gd + g_d_m[gm - 1];
        
        jy += 33 * Math.floor(days / 12053);
        days %= 12053;
        jy += 4 * Math.floor(days / 1461);
        days %= 1461;
        
        if (days >= 366) {
            jy += Math.floor((days - 1) / 365);
            days = (days - 1) % 365;
        }
        
        let jm, jd;
        if (days < 186) {
            jm = 1 + Math.floor(days / 31);
            jd = 1 + (days % 31);
        } else {
            jm = 7 + Math.floor((days - 186) / 30);
            jd = 1 + ((days - 186) % 30);
        }
        
        return { year: jy, month: jm, day: jd };
    }

    static formatPersianDate(persianObj) {
        return `${persianObj.year}/${String(persianObj.month).padStart(2, '0')}/${String(persianObj.day).padStart(2, '0')}`;
    }

    static parsePersianDate(dateString) {
        const parts = dateString.split('/');
        if (parts.length !== 3) return null;
        
        return {
            year: parseInt(parts[0]),
            month: parseInt(parts[1]),
            day: parseInt(parts[2])
        };
    }

    static getCurrentPersianDate() {
        return this.gregorianToPersian(new Date());
    }

    static persianDateToString(persianObj) {
        const monthName = this.persianMonths[persianObj.month - 1];
        return `${persianObj.day} ${monthName} ${persianObj.year}`;
    }
}

// ==================== DEXIE DATABASE SETUP ====================
const db = new Dexie(APP_CONFIG.dbName);

db.version(APP_CONFIG.dbVersion).stores({
    vibrateData: '++id, unit, equipment, date, parameters, timestamp, userName, notes, [unit+equipment+date]',
    settings: '++id, key, value',
    users: '++id, name, role, avatar, createdAt'
});

// ==================== PWA FUNCTIONALITY ====================
let deferredPrompt;
let swRegistration = null;

// Register Service Worker
async function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        try {
            swRegistration = await navigator.serviceWorker.register('/service-worker.js', {
                scope: '/'
            });
            
            console.log('Service Worker registered successfully:', swRegistration);
            
            // Check for updates
            swRegistration.addEventListener('updatefound', () => {
                const newWorker = swRegistration.installing;
                
                newWorker.addEventListener('statechange', () => {
                    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                        showUpdateBanner();
                    }
                });
            });
            
            // Listen for messages from SW
            navigator.serviceWorker.addEventListener('message', event => {
                if (event.data.type === 'SYNC_DATA') {
                    showNotification('داده‌ها همگام‌سازی شدند', 'success');
                }
            });
            
        } catch (error) {
            console.error('Service Worker registration failed:', error);
        }
    }
}

// PWA Install Banner
function initPWAInstall() {
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        showInstallBanner();
    });
    
    window.addEventListener('appinstalled', () => {
        hideInstallBanner();
        showNotification('اپلیکیشن با موفقیت نصب شد!', 'success');
        deferredPrompt = null;
    });
    
    // Install button handler
    document.getElementById('pwa-install-button')?.addEventListener('click', async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            
            if (outcome === 'accepted') {
                console.log('User accepted the install prompt');
            } else {
                console.log('User dismissed the install prompt');
            }
            
            deferredPrompt = null;
            hideInstallBanner();
        }
    });
    
    // Dismiss button handler
    document.getElementById('pwa-dismiss-button')?.addEventListener('click', () => {
        hideInstallBanner();
        localStorage.setItem('pwa-install-dismissed', Date.now().toString());
    });
}

function showInstallBanner() {
    const banner = document.getElementById('pwa-install-banner');
    const dismissed = localStorage.getItem('pwa-install-dismissed');
    
    // Don't show if dismissed in last 7 days
    if (dismissed && (Date.now() - parseInt(dismissed)) < 7 * 24 * 60 * 60 * 1000) {
        return;
    }
    
    if (banner) {
        banner.classList.remove('d-none');
        banner.style.animation = 'slideInFromTop 0.3s ease-out';
    }
}

function hideInstallBanner() {
    const banner = document.getElementById('pwa-install-banner');
    if (banner) {
        banner.style.animation = 'slideOutToTop 0.3s ease-out';
        setTimeout(() => {
            banner.classList.add('d-none');
        }, 300);
    }
}

// Update Banner
function showUpdateBanner() {
    const banner = document.getElementById('update-available-banner');
    if (banner) {
        banner.classList.remove('d-none');
        banner.style.animation = 'slideInFromBottom 0.3s ease-out';
    }
    
    document.getElementById('update-button')?.addEventListener('click', () => {
        if (swRegistration && swRegistration.waiting) {
            swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
            window.location.reload();
        }
    });
    
    document.getElementById('update-dismiss-button')?.addEventListener('click', () => {
        hideUpdateBanner();
    });
}

function hideUpdateBanner() {
    const banner = document.getElementById('update-available-banner');
    if (banner) {
        banner.style.animation = 'slideOutToBottom 0.3s ease-out';
        setTimeout(() => {
            banner.classList.add('d-none');
        }, 300);
    }
}

// Network Status
function initNetworkStatus() {
    const indicator = document.getElementById('offline-indicator');
    const connectionIcon = document.getElementById('connection-icon');
    
    function updateNetworkStatus() {
        if (navigator.onLine) {
            indicator?.classList.add('d-none');
            if (connectionIcon) {
                connectionIcon.className = 'fas fa-wifi';
                connectionIcon.style.color = 'var(--success-color)';
            }
        } else {
            indicator?.classList.remove('d-none');
            if (connectionIcon) {
                connectionIcon.className = 'fas fa-wifi-slash';
                connectionIcon.style.color = 'var(--error-color)';
            }
        }
    }
    
    window.addEventListener('online', updateNetworkStatus);
    window.addEventListener('offline', updateNetworkStatus);
    updateNetworkStatus();
}

// ==================== GLOBAL VARIABLES ====================
let currentSettings = {
    theme: 'light',
    primaryColor: '#2563eb',
    dri1Color: '#3b82f6',
    dri2Color: '#ef4444',
    dataEntryEquipmentPriority: {},
    dataEntryParameterPriority: {},
    dataEntryParameterMode: 'default',
    analysisThreshold: 20,
    analysisTimeRange: 7,
    analysisComparisonDays: 1,
    // تنظیمات جدید برای نمایش جدول
    viewParameterOrder: {},
    parameterColors: {
        velocityConnected: '#ec4899',
        accelerationConnected: '#f59e0b',
        velocityFree: '#6366f1',
        accelerationFree: '#8b5cf6'
    }
};

let currentUser = {
    name: 'کاربر میهمان',
    role: 'اپراتور تجهیزات',
    avatar: null,
    isGuest: true
};

let dataEntryState = {
    mode: 'new',
    selectedUnit: null,
    currentEquipmentIndex: 0,
    currentParameterIndex: 0,
    currentData: {},
    dateData: {},
    editSelectedUnit: null,
    editSelectedEquipment: null,
    editSelectedParameter: null,
    editCurrentValue: null,
    currentEquipmentNote: ''
};

let chartInstance = null;

// ==================== PERSIAN DATE PICKER INITIALIZATION ====================
function initPersianDatePickers() {
    // Initialize all Persian date pickers
    const dateInputs = document.querySelectorAll('.persian-date');
    
    dateInputs.forEach(input => {
        // Remove existing event listeners
        const newInput = input.cloneNode(true);
        input.parentNode.replaceChild(newInput, input);
        
        // Add Persian date functionality
        newInput.addEventListener('click', function() {
            showPersianDatePicker(this);
        });
        
        newInput.addEventListener('focus', function() {
            showPersianDatePicker(this);
        });
        
        newInput.readOnly = true;
        
        // Set default value to current Persian date
        if (!newInput.value) {
            const currentPersian = PersianDateUtils.getCurrentPersianDate();
            newInput.value = PersianDateUtils.formatPersianDate(currentPersian);
            newInput.setAttribute('data-gregorian', getCurrentDate());
        }
    });
}

function showPersianDatePicker(input) {
    // Remove existing picker
    const existingPicker = document.querySelector('.persian-date-picker');
    if (existingPicker) {
        existingPicker.remove();
    }
    
    const picker = document.createElement('div');
    picker.className = 'persian-date-picker';
    
    const currentPersian = input.value ? 
        PersianDateUtils.parsePersianDate(input.value) : 
        PersianDateUtils.getCurrentPersianDate();
    
    picker.innerHTML = createPersianDatePickerHTML(currentPersian);
    
    // Position picker
    const rect = input.getBoundingClientRect();
    picker.style.position = 'absolute';
    picker.style.top = (rect.bottom + window.scrollY + 5) + 'px';
    picker.style.left = (rect.left + window.scrollX) + 'px';
    picker.style.zIndex = '10000';
    
    document.body.appendChild(picker);
    
    // Add event listeners
    addPersianDatePickerListeners(picker, input);
    
    // Close picker when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closePicker(e) {
            if (!picker.contains(e.target) && e.target !== input) {
                picker.remove();
                document.removeEventListener('click', closePicker);
            }
        });
    }, 100);
}

function createPersianDatePickerHTML(persianDate) {
    const { year, month, day } = persianDate;
    const monthName = PersianDateUtils.persianMonths[month - 1];
    
    // Calculate days in month
    const daysInMonth = month <= 6 ? 31 : (month <= 11 ? 30 : (PersianDateUtils.isLeapPersianYear(year) ? 30 : 29));
    
    // Get first day of month
    const firstDayOfMonth = PersianDateUtils.persianToGregorian(year, month, 1);
    const firstDayWeekday = (firstDayOfMonth.getDay() + 4) % 7; // Convert to Persian week (Saturday = 0)
    
    let html = `
        <div class="persian-picker-header">
            <button class="picker-nav-btn" onclick="changePersianMonth(-1)">❮</button>
            <div class="picker-month-year">
                <select class="picker-month-select" onchange="changePersianMonthYear()">
    `;
    
    for (let i = 0; i < 12; i++) {
        html += `<option value="${i + 1}" ${month === i + 1 ? 'selected' : ''}>${PersianDateUtils.persianMonths[i]}</option>`;
    }
    
    html += `
                </select>
                <input type="number" class="picker-year-input" value="${year}" min="1300" max="1500" onchange="changePersianMonthYear()">
            </div>
            <button class="picker-nav-btn" onclick="changePersianMonth(1)">❯</button>
        </div>
        <div class="persian-picker-weekdays">
    `;
    
    PersianDateUtils.persianDays.forEach(dayName => {
        html += `<div class="picker-weekday">${dayName.charAt(0)}</div>`;
    });
    
    html += '</div><div class="persian-picker-days">';
    
    // Empty cells for days before month starts
    for (let i = 0; i < firstDayWeekday; i++) {
        html += '<div class="picker-day picker-day-empty"></div>';
    }
    
    // Days of the month
    for (let d = 1; d <= daysInMonth; d++) {
        const isToday = (year === PersianDateUtils.getCurrentPersianDate().year && 
                        month === PersianDateUtils.getCurrentPersianDate().month && 
                        d === PersianDateUtils.getCurrentPersianDate().day);
        const isSelected = (d === day);
        
        html += `<div class="picker-day ${isToday ? 'picker-day-today' : ''} ${isSelected ? 'picker-day-selected' : ''}" 
                      onclick="selectPersianDate(${year}, ${month}, ${d})">${d}</div>`;
    }
    
    html += '</div>';
    
    return html;
}

function addPersianDatePickerListeners(picker, input) {
    picker.setAttribute('data-target-input', input.id || input.className);
    
    // Store reference for navigation functions
    window.currentPicker = picker;
    window.currentInput = input;
}

function changePersianMonth(direction) {
    const picker = window.currentPicker;
    const input = window.currentInput;
    
    const currentValue = input.value || PersianDateUtils.formatPersianDate(PersianDateUtils.getCurrentPersianDate());
    const persianDate = PersianDateUtils.parsePersianDate(currentValue);
    
    persianDate.month += direction;
    
    if (persianDate.month > 12) {
        persianDate.month = 1;
        persianDate.year++;
    } else if (persianDate.month < 1) {
        persianDate.month = 12;
        persianDate.year--;
    }
    
    // Adjust day if necessary
    const daysInMonth = persianDate.month <= 6 ? 31 : 
                       (persianDate.month <= 11 ? 30 : 
                       (PersianDateUtils.isLeapPersianYear(persianDate.year) ? 30 : 29));
    
    if (persianDate.day > daysInMonth) {
        persianDate.day = daysInMonth;
    }
    
    picker.innerHTML = createPersianDatePickerHTML(persianDate);
}

function changePersianMonthYear() {
    const picker = window.currentPicker;
    const input = window.currentInput;
    
    const monthSelect = picker.querySelector('.picker-month-select');
    const yearInput = picker.querySelector('.picker-year-input');
    
    const newMonth = parseInt(monthSelect.value);
    const newYear = parseInt(yearInput.value);
    
    if (newYear < 1300 || newYear > 1500) {
        yearInput.value = 1400; // Default to 1400
        return;
    }
    
    const currentValue = input.value || PersianDateUtils.formatPersianDate(PersianDateUtils.getCurrentPersianDate());
    const persianDate = PersianDateUtils.parsePersianDate(currentValue);
    
    persianDate.month = newMonth;
    persianDate.year = newYear;
    
    // Adjust day if necessary
    const daysInMonth = persianDate.month <= 6 ? 31 : 
                       (persianDate.month <= 11 ? 30 : 
                       (PersianDateUtils.isLeapPersianYear(persianDate.year) ? 30 : 29));
    
    if (persianDate.day > daysInMonth) {
        persianDate.day = daysInMonth;
    }
    
    picker.innerHTML = createPersianDatePickerHTML(persianDate);
}

function selectPersianDate(year, month, day) {
    const input = window.currentInput;
    const picker = window.currentPicker;
    
    const persianDate = { year, month, day };
    const persianDateStr = PersianDateUtils.formatPersianDate(persianDate);
    
    input.value = persianDateStr;
    
    // Convert to Gregorian for storage
    const gregorianDate = PersianDateUtils.persianToGregorian(year, month, day);
    const gregorianStr = gregorianDate.toISOString().split('T')[0];
    input.setAttribute('data-gregorian', gregorianStr);
    
    // Trigger change event
    const changeEvent = new Event('change', { bubbles: true });
    input.dispatchEvent(changeEvent);
    
    picker.remove();
    
    // Clean up global references
    window.currentPicker = null;
    window.currentInput = null;
}

// ==================== UTILITY FUNCTIONS ====================
function getCurrentDate() {
    const now = new Date();
    return now.toISOString().split('T')[0];
}

function getCurrentPersianDateString() {
    const persianDate = PersianDateUtils.getCurrentPersianDate();
    return PersianDateUtils.formatPersianDate(persianDate);
}

function formatDate(dateString) {
    // If it's already Persian format, return as is
    if (dateString.includes('/') && dateString.split('/')[0].length === 4) {
        const persianDate = PersianDateUtils.parsePersianDate(dateString);
        return PersianDateUtils.persianDateToString(persianDate);
    }
    
    // Convert Gregorian to Persian
    const date = new Date(dateString);
    const persianDate = PersianDateUtils.gregorianToPersian(date);
    return PersianDateUtils.persianDateToString(persianDate);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10000;
        box-shadow: var(--shadow-lg);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    if (type === 'error') {
        notification.style.background = 'var(--error-color)';
    } else if (type === 'warning') {
        notification.style.background = 'var(--warning-color)';
    }
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas fa-${type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'check-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function validateValue(value, parameterId) {
    const num = parseFloat(value);
    
    if (isNaN(num) || num < 0) return false;
    
    const parameter = APP_CONFIG.parameters.find(p => p.id === parameterId);
    if (!parameter) return false;
    
    const maxValue = parameter.type === 'velocity' ? 20 : 2;
    const decimalPlaces = (num.toString().split('.')[1] || '').length;
    
    return decimalPlaces <= 2 && num <= maxValue;
}

function getParameterMaxValue(parameterId) {
    const parameter = APP_CONFIG.parameters.find(p => p.id === parameterId);
    return parameter ? (parameter.type === 'velocity' ? 20 : 2) : 20;
}

function getParameterType(parameterId) {
    const parameter = APP_CONFIG.parameters.find(p => p.id === parameterId);
    return parameter ? parameter.type : 'velocity';
}

// ==================== IMPROVED ERROR HANDLING ====================
function handleGlobalErrors() {
    window.addEventListener('error', (event) => {
        console.error('Global error:', event.error);
        showNotification('خطای غیرمنتظره‌ای رخ داد', 'error');
        
        if (typeof event.error === 'object') {
            console.error('Error details:', {
                message: event.error.message,
                stack: event.error.stack,
                filename: event.filename,
                lineno: event.lineno,
                colno: event.colno
            });
        }
    });
    
    window.addEventListener('unhandledrejection', (event) => {
        console.error('Unhandled promise rejection:', event.reason);
        showNotification('خطا در پردازش درخواست', 'error');
        event.preventDefault();
    });
}

// ==================== DATABASE IMPROVEMENTS ====================
async function initDatabase() {
    try {
        await db.open();
        console.log('Database initialized successfully');
        await checkDatabaseMigration();
        await loadDatabaseStats();
        return true;
    } catch (error) {
        console.error('Error initializing database:', error);
        showNotification('خطا در راه‌اندازی پایگاه داده', 'error');
        throw error;
    }
}

async function checkDatabaseMigration() {
    try {
        const version = await db.settings.where('key').equals('dbVersion').first();
        const currentVersion = APP_CONFIG.dbVersion;
        
        if (!version || version.value < currentVersion) {
            console.log('Running database migration...');
            await runDatabaseMigration(version ? version.value : 0, currentVersion);
            await db.settings.put({ key: 'dbVersion', value: currentVersion });
            console.log('Database migration completed');
        }
    } catch (error) {
        console.error('Error in database migration:', error);
    }
}

async function runDatabaseMigration(fromVersion, toVersion) {
    console.log(`Migrating database from version ${fromVersion} to ${toVersion}`);
    
    if (fromVersion < 2) {
        const allData = await db.vibrateData.toArray();
        for (const record of allData) {
            if (!record.hasOwnProperty('notes')) {
                record.notes = '';
                await db.vibrateData.put(record);
            }
        }
    }
    
    if (fromVersion < 4) {
        console.log('Migrating to version 4 - Persian date support and parameter ordering');
    }
}

async function loadDatabaseStats() {
    try {
        const totalRecords = await db.vibrateData.count();
        const allData = await db.vibrateData.toArray();
        
        const uniqueDates = new Set(allData.map(d => d.date));
        const totalDays = uniqueDates.size;
        
        const lastRecord = await db.vibrateData.orderBy('timestamp').last();
        const lastUpdate = lastRecord ? formatDate(lastRecord.date) : '--';
        const lastUser = lastRecord ? lastRecord.userName : '--';
        
        // Estimate database size
        const dataSize = JSON.stringify(allData).length;
        const dbSizeKB = Math.round(dataSize / 1024);
        
        // Separate stats for DRI1 and DRI2
        const dri1Data = allData.filter(d => d.unit === 'DRI1');
        const dri2Data = allData.filter(d => d.unit === 'DRI2');
        
        const dri1UniqueDates = new Set(dri1Data.map(d => d.date));
        const dri2UniqueDates = new Set(dri2Data.map(d => d.date));
        
        const dri1LastRecord = dri1Data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0];
        const dri2LastRecord = dri2Data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0];
        
        // Update UI - Combined stats
        const totalDaysElement = document.getElementById('totalDays');
        const totalRecordsElement = document.getElementById('totalRecords');
        const dbSizeElement = document.getElementById('dbSize');
        const lastUpdateElement = document.getElementById('lastUpdate');
        const lastUserElement = document.getElementById('lastUser');
        
        if (totalDaysElement) totalDaysElement.textContent = totalDays;
        if (totalRecordsElement) totalRecordsElement.textContent = totalRecords;
        if (dbSizeElement) dbSizeElement.textContent = `${dbSizeKB} KB`;
        if (lastUpdateElement) lastUpdateElement.textContent = lastUpdate;
        if (lastUserElement) lastUserElement.textContent = lastUser;
        
        // Update UI - DRI1 stats
        const dri1DaysElement = document.getElementById('dri1Days');
        const dri1RecordsElement = document.getElementById('dri1Records');
        const dri1LastUpdateElement = document.getElementById('dri1LastUpdate');
        const dri1LastUserElement = document.getElementById('dri1LastUser');
        
        if (dri1DaysElement) dri1DaysElement.textContent = dri1UniqueDates.size;
        if (dri1RecordsElement) dri1RecordsElement.textContent = dri1Data.length;
        if (dri1LastUpdateElement) dri1LastUpdateElement.textContent = dri1LastRecord ? formatDate(dri1LastRecord.date) : '--';
        if (dri1LastUserElement) dri1LastUserElement.textContent = dri1LastRecord ? dri1LastRecord.userName : '--';
        
        // Update UI - DRI2 stats
        const dri2DaysElement = document.getElementById('dri2Days');
        const dri2RecordsElement = document.getElementById('dri2Records');
        const dri2LastUpdateElement = document.getElementById('dri2LastUpdate');
        const dri2LastUserElement = document.getElementById('dri2LastUser');
        
        if (dri2DaysElement) dri2DaysElement.textContent = dri2UniqueDates.size;
        if (dri2RecordsElement) dri2RecordsElement.textContent = dri2Data.length;
        if (dri2LastUpdateElement) dri2LastUpdateElement.textContent = dri2LastRecord ? formatDate(dri2LastRecord.date) : '--';
        if (dri2LastUserElement) dri2LastUserElement.textContent = dri2LastRecord ? dri2LastRecord.userName : '--';
        
    } catch (error) {
        console.error('Error loading database stats:', error);
    }
}

// ==================== DATABASE FUNCTIONS ====================
async function saveDataToDB(data) {
    try {
        data.userName = currentUser.name;
        data.timestamp = new Date().toISOString();
        await db.vibrateData.put(data);
        await loadDatabaseStats();
        return true;
    } catch (error) {
        console.error('Error saving data:', error);
        throw error;
    }
}

async function getDataFromDB(filters = {}) {
    try {
        let collection = db.vibrateData;
        
        if (filters.unit && filters.equipment && filters.date) {
            collection = collection.where('[unit+equipment+date]').equals([filters.unit, filters.equipment, filters.date]);
        } else if (filters.unit && filters.date) {
            collection = collection.where('unit').equals(filters.unit).and(item => item.date === filters.date);
        } else if (filters.unit) {
            collection = collection.where('unit').equals(filters.unit);
        } else if (filters.date) {
            collection = collection.where('date').equals(filters.date);
        }
        
        let results = await collection.toArray();
        
        if (filters.equipment && !filters.unit) {
            results = results.filter(r => r.equipment === filters.equipment);
        }
        if (filters.dateFrom) {
            results = results.filter(r => r.date >= filters.dateFrom);
        }
        if (filters.dateTo) {
            results = results.filter(r => r.date <= filters.dateTo);
        }
        
        return results;
    } catch (error) {
        console.error('Error getting data:', error);
        throw error;
    }
}

async function getLastUserFromDB() {
    try {
        const result = await db.vibrateData.orderBy('timestamp').last();
        return result ? result.userName : null;
    } catch (error) {
        console.error('Error getting last user:', error);
        return null;
    }
}

async function saveSettingsToDB(settings) {
    try {
        await db.settings.put({ key: 'appSettings', value: settings });
        return true;
    } catch (error) {
        console.error('Error saving settings:', error);
        throw error;
    }
}

async function getSettingsFromDB() {
    try {
        const result = await db.settings.where('key').equals('appSettings').first();
        return result ? result.value : null;
    } catch (error) {
        console.error('Error getting settings:', error);
        throw error;
    }
}

async function saveUserToDB(user) {
    try {
        await db.users.put({ ...user, createdAt: new Date() });
        return true;
    } catch (error) {
        console.error('Error saving user:', error);
        throw error;
    }
}

async function getUserFromDB() {
    try {
        const result = await db.users.orderBy('createdAt').last();
        return result || null;
    } catch (error) {
        console.error('Error getting user:', error);
        throw error;
    }
}

// ==================== PARAMETER ORDERING FUNCTIONS ====================
function getParametersByOrderForView() {
    if (Object.keys(currentSettings.viewParameterOrder).length > 0) {
        return Object.entries(currentSettings.viewParameterOrder)
            .sort(([,a], [,b]) => a - b)
            .map(([id]) => APP_CONFIG.parameters.find(p => p.id === id))
            .filter(Boolean);
    }
    
    return getParametersByPriorityForDataEntry();
}

function initViewParameterOrder() {
    if (Object.keys(currentSettings.viewParameterOrder).length === 0) {
        APP_CONFIG.parameters.forEach((parameter, index) => {
            currentSettings.viewParameterOrder[parameter.id] = index + 1;
        });
    }
}

function initializeParameterOrderSettings() {
    const container = document.getElementById('viewParameterOrder');
    if (!container) return;
    
    container.innerHTML = '';
    
    const parameters = getParametersByOrderForView();
    
    parameters.forEach((parameter, index) => {
        const item = document.createElement('div');
        item.className = `parameter-order-item draggable-item parameter-${parameter.type} category-${parameter.category}`;
        item.draggable = true;
        item.dataset.parameterId = parameter.id;
        
        item.innerHTML = `
            <div class="drag-handle">
                <i class="fas fa-grip-vertical"></i>
            </div>
            <div class="parameter-order-content">
                <div class="parameter-order-info">
                    <i class="${parameter.icon}" style="color: ${getParameterColor(parameter)}"></i>
                    <span class="parameter-name">${parameter.name}</span>
                    <span class="parameter-code">(${parameter.code})</span>
                </div>
                <div class="parameter-order-meta">
                    <span class="parameter-type ${parameter.type}">${parameter.type === 'velocity' ? 'سرعت' : 'شتاب'}</span>
                    <span class="parameter-category ${parameter.category}">${parameter.category === 'connected' ? 'متصل' : 'آزاد'}</span>
                </div>
            </div>
            <div class="parameter-order-controls">
                <button class="btn btn-sm btn-secondary" onclick="moveParameterOrder('${parameter.id}', -1)" title="بالا">
                    <i class="fas fa-arrow-up"></i>
                </button>
                <button class="btn btn-sm btn-secondary" onclick="moveParameterOrder('${parameter.id}', 1)" title="پایین">
                    <i class="fas fa-arrow-down"></i>
                </button>
            </div>
        `;
        
        container.appendChild(item);
    });
    
    // Add drag and drop functionality
    initDragAndDrop(container);
}

function getParameterColor(parameter) {
    const colorKey = `${parameter.type}${parameter.category.charAt(0).toUpperCase() + parameter.category.slice(1)}`;
    return currentSettings.parameterColors[colorKey] || parameter.color;
}

function moveParameterOrder(parameterId, direction) {
    const currentOrder = currentSettings.viewParameterOrder[parameterId];
    const allOrders = Object.values(currentSettings.viewParameterOrder);
    const maxOrder = Math.max(...allOrders);
    const minOrder = Math.min(...allOrders);
    
    let targetOrder;
    if (direction === -1 && currentOrder > minOrder) {
        targetOrder = currentOrder - 1;
    } else if (direction === 1 && currentOrder < maxOrder) {
        targetOrder = currentOrder + 1;
    } else {
        return; // Can't move
    }
    
    // Find parameter with target order
    const targetParameterId = Object.keys(currentSettings.viewParameterOrder)
        .find(id => currentSettings.viewParameterOrder[id] === targetOrder);
    
    if (targetParameterId) {
        // Swap orders
        currentSettings.viewParameterOrder[parameterId] = targetOrder;
        currentSettings.viewParameterOrder[targetParameterId] = currentOrder;
        
        initializeParameterOrderSettings();
        showNotification('ترتیب پارامتر تغییر کرد', 'success');
    }
}

function initDragAndDrop(container) {
    let draggedElement = null;
    
    container.addEventListener('dragstart', (e) => {
        if (e.target.classList.contains('draggable-item')) {
            draggedElement = e.target;
            e.target.classList.add('dragging');
        }
    });
    
    container.addEventListener('dragend', (e) => {
        if (e.target.classList.contains('draggable-item')) {
            e.target.classList.remove('dragging');
            draggedElement = null;
        }
    });
    
    container.addEventListener('dragover', (e) => {
        e.preventDefault();
        const draggingItem = container.querySelector('.dragging');
        const siblings = [...container.querySelectorAll('.draggable-item:not(.dragging)')];
        
        const nextSibling = siblings.find(sibling => {
            return e.clientY <= sibling.getBoundingClientRect().top + sibling.offsetHeight / 2;
        });
        
        container.insertBefore(draggingItem, nextSibling);
    });
    
    container.addEventListener('drop', (e) => {
        e.preventDefault();
        updateParameterOrderFromDOM();
    });
}

function updateParameterOrderFromDOM() {
    const container = document.getElementById('viewParameterOrder');
    const items = container.querySelectorAll('.draggable-item');
    
    items.forEach((item, index) => {
        const parameterId = item.dataset.parameterId;
        currentSettings.viewParameterOrder[parameterId] = index + 1;
    });
    
    showNotification('ترتیب پارامترها به‌روزرسانی شد', 'success');
}

// ==================== PARAMETER COLOR SETTINGS ====================
function initializeParameterColorSettings() {
    const container = document.getElementById('parameterColorSettings');
    if (!container) return;
    
    const colorSettings = [
        { key: 'velocityConnected', label: 'سرعت متصل', icon: 'fas fa-arrow-up' },
        { key: 'accelerationConnected', label: 'شتاب متصل', icon: 'fas fa-arrow-up' },
        { key: 'velocityFree', label: 'سرعت آزاد', icon: 'fas fa-arrow-right' },
        { key: 'accelerationFree', label: 'شتاب آزاد', icon: 'fas fa-arrow-right' }
    ];
    
    container.innerHTML = '';
    
    colorSettings.forEach(setting => {
        const colorItem = document.createElement('div');
        colorItem.className = 'color-setting-item';
        
        colorItem.innerHTML = `
            <div class="color-setting-label">
                <i class="${setting.icon}" style="color: ${currentSettings.parameterColors[setting.key]}"></i>
                <span>${setting.label}</span>
            </div>
            <input type="color" class="form-control color-input" 
                   value="${currentSettings.parameterColors[setting.key]}" 
                   onchange="updateParameterColor('${setting.key}', this.value)">
        `;
        
        container.appendChild(colorItem);
    });
}

function updateParameterColor(colorKey, newColor) {
    currentSettings.parameterColors[colorKey] = newColor;
    applyTheme();
    
    // Update the icon color immediately
    const icon = event.target.parentElement.querySelector('i');
    if (icon) {
        icon.style.color = newColor;
    }
    
    showNotification('رنگ پارامتر تغییر کرد', 'success');
}

// ==================== CSV EXPORT/IMPORT FUNCTIONS ====================
async function exportData(format = 'csv') {
    try {
        const data = await db.vibrateData.toArray();
        
        if (data.length === 0) {
            showNotification('هیچ داده‌ای برای خروجی وجود ندارد', 'warning');
            return;
        }
        
        if (format === 'csv') {
            exportToCSV(data);
        } else {
            exportToJSON(data);
        }
        
    } catch (error) {
        console.error('Error exporting data:', error);
        showNotification('خطا در خروجی گرفتن داده‌ها', 'error');
    }
}

function exportToCSV(data) {
    // Create CSV headers
    const headers = [
        'تاریخ میلادی', 'تاریخ شمسی', 'واحد', 'تجهیز', 'کاربر', 'یادداشت', 'زمان ثبت'
    ];
    
    // Add parameter headers in custom order
    const parameters = getParametersByOrderForView();
    parameters.forEach(param => {
        headers.push(`${param.name} (${param.code})`);
    });
    
    // Create CSV rows
    const rows = [headers];
    
    data.forEach(record => {
        // Convert date to Persian
        const persianDate = formatDate(record.date);
        
        const row = [
            record.date,
            persianDate,
            record.unit,
            record.equipment,
            record.userName || '',
            record.notes || '',
            record.timestamp || ''
        ];
        
        // Add parameter values in custom order
        parameters.forEach(param => {
            row.push(record.parameters[param.id] || '');
        });
        
        rows.push(row);
    });
    
    // Convert to CSV string
    const csvContent = rows.map(row => 
        row.map(cell => `"${cell}"`).join(',')
    ).join('\n');
    
    // Download file
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `vibrate_data_${getCurrentPersianDateString()}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification(`${data.length} رکورد به فایل CSV صادر شد`, 'success');
}

function exportToJSON(data) {
    const jsonContent = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `vibrate_data_${getCurrentPersianDateString()}.json`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification(`${data.length} رکورد به فایل JSON صادر شد`, 'success');
}

async function importData() {
    const fileInput = document.getElementById('importFile');
    const file = fileInput?.files[0];
    
    if (!file) {
        showNotification('لطفاً فایل را انتخاب کنید', 'error');
        return;
    }
    
    if (!file.name.toLowerCase().endsWith('.csv')) {
        showNotification('لطفاً فایل CSV انتخاب کنید', 'error');
        return;
    }
    
    try {
        const text = await readFileAsText(file);
        const parsedData = parseCSV(text);
        
        let importedCount = 0;
        let errorCount = 0;
        
        for (const row of parsedData) {
            try {
                // Validate and convert row to database format
                const record = convertCSVRowToRecord(row);
                if (record) {
                    await db.vibrateData.put(record);
                    importedCount++;
                }
            } catch (error) {
                console.error('Error importing row:', error);
                errorCount++;
            }
        }
        
        await loadDatabaseStats();
        
        if (importedCount > 0) {
            showNotification(`${importedCount} رکورد وارد شد${errorCount > 0 ? ` (${errorCount} خطا)` : ''}`, 'success');
        } else {
            showNotification('هیچ رکورد معتبری وارد نشد', 'error');
        }
        
        // Clear file input
        fileInput.value = '';
        
    } catch (error) {
        console.error('Error importing data:', error);
        showNotification('خطا در وارد کردن داده‌ها', 'error');
    }
}

function readFileAsText(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = e => resolve(e.target.result);
        reader.onerror = e => reject(e);
        reader.readAsText(file, 'UTF-8');
    });
}

function parseCSV(text) {
    // Remove BOM if present
    if (text.charCodeAt(0) === 0xFEFF) {
        text = text.slice(1);
    }
    
    const rows = [];
    const lines = text.split('\n');
    
    for (let i = 1; i < lines.length; i++) { // Skip header row
        const line = lines[i].trim();
        if (line) {
            const columns = parseCSVRow(line);
            if (columns.length > 0) {
                rows.push(columns);
            }
        }
    }
    
    return rows;
}

function parseCSVRow(row) {
    const columns = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < row.length; i++) {
        const char = row[i];
        
        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
            columns.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }
    
    columns.push(current.trim());
    return columns;
}

function convertCSVRowToRecord(row) {
    if (row.length < 7) return null; // At least date, persian date, unit, equipment, user, notes, timestamp
    
    const [gregorianDate, persianDate, unit, equipment, userName, notes, timestamp, ...paramValues] = row;
    
    // Validate required fields
    if (!gregorianDate || !unit || !equipment) return null;
    
    // Validate date format
    if (!/^\d{4}-\d{2}-\d{2}$/.test(gregorianDate)) return null;
    
    // Validate unit and equipment
    if (!APP_CONFIG.units.find(u => u.id === unit)) return null;
    if (!APP_CONFIG.equipments.find(e => e.id === equipment)) return null;
    
    // Convert parameters
        const parameters = {};
    const orderedParameters = getParametersByOrderForView();
    
    orderedParameters.forEach((param, index) => {
        const value = paramValues[index];
        if (value && value !== '' && !isNaN(value)) {
            parameters[param.id] = parseFloat(value);
        }
    });
    
    return {
        id: undefined, // Let Dexie auto-generate
        date: gregorianDate,
        unit,
        equipment,
        userName: userName || currentUser.name,
        notes: notes || '',
        timestamp: timestamp || new Date().toISOString(),
        parameters
    };
}

async function exportSettings() {
    try {
        const settingsData = {
            settings: currentSettings,
            user: currentUser,
            exportDate: new Date().toISOString(),
            version: APP_CONFIG.version
        };
        
        const jsonContent = JSON.stringify(settingsData, null, 2);
        const blob = new Blob([jsonContent], { type: 'application/json' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        
        link.setAttribute('href', url);
        link.setAttribute('download', `vibrate_settings_${getCurrentPersianDateString()}.json`);
        link.style.visibility = 'hidden';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showNotification('تنظیمات صادر شد', 'success');
        
    } catch (error) {
        console.error('Error exporting settings:', error);
        showNotification('خطا در صادر کردن تنظیمات', 'error');
    }
}

async function importSettings() {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.json';
    
    fileInput.onchange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        try {
            const text = await readFileAsText(file);
            const settingsData = JSON.parse(text);
            
            if (settingsData.settings) {
                currentSettings = { ...currentSettings, ...settingsData.settings };
                await saveSettingsToDB(currentSettings);
            }
            
            if (settingsData.user) {
                currentUser = { ...currentUser, ...settingsData.user };
                await saveUserToDB(currentUser);
                updateUserDisplay();
            }
            
            // Apply settings
            applyTheme();
            updateThemeIcon();
            initSettings();
            
            showNotification('تنظیمات وارد شد', 'success');
            
        } catch (error) {
            console.error('Error importing settings:', error);
            showNotification('خطا در وارد کردن تنظیمات', 'error');
        }
    };
    
    fileInput.click();
}

async function mergeDatabase() {
    const fileInput = document.getElementById('mergeFile');
    const file = fileInput?.files[0];
    
    if (!file) {
        showNotification('لطفاً فایل دیتابیس را انتخاب کنید', 'error');
        return;
    }
    
    if (!file.name.toLowerCase().endsWith('.csv')) {
        showNotification('لطفاً فایل CSV انتخاب کنید', 'error');
        return;
    }
    
    try {
        const text = await readFileAsText(file);
        const parsedData = parseCSV(text);
        
        let mergedCount = 0;
        let duplicateCount = 0;
        
        for (const row of parsedData) {
            try {
                const record = convertCSVRowToRecord(row);
                if (record) {
                    // Check if record already exists
                    const existing = await db.vibrateData
                        .where('[unit+equipment+date]')
                        .equals([record.unit, record.equipment, record.date])
                        .first();
                    
                    if (existing) {
                        duplicateCount++;
                    } else {
                        await db.vibrateData.add(record);
                        mergedCount++;
                    }
                }
            } catch (error) {
                console.error('Error merging row:', error);
            }
        }
        
        await loadDatabaseStats();
        
        showNotification(
            `ادغام کامل شد: ${mergedCount} رکورد جدید، ${duplicateCount} رکورد تکراری`, 
            'success'
        );
        
        // Clear file input
        fileInput.value = '';
        
    } catch (error) {
        console.error('Error merging database:', error);
        showNotification('خطا در ادغام دیتابیس', 'error');
    }
}

// ==================== PRIORITY FUNCTIONS ====================
function getEquipmentByPriorityForDataEntry() {
    if (!dataEntryState.selectedUnit) {
        return APP_CONFIG.equipments;
    }
    
    const unitId = dataEntryState.selectedUnit;
    
    if (Object.keys(currentSettings.dataEntryEquipmentPriority).length > 0) {
        const priorityEntries = Object.entries(currentSettings.dataEntryEquipmentPriority)
            .filter(([key]) => key.includes(unitId))
            .sort(([,a], [,b]) => a - b);
        
        if (priorityEntries.length > 0) {
            return priorityEntries.map(([key]) => {
                const equipmentId = key.replace(`_${unitId}`, '');
                return APP_CONFIG.equipments.find(e => e.id === equipmentId);
            }).filter(Boolean);
        }
    }
    
    return APP_CONFIG.equipments;
}

function getParametersByPriorityForDataEntry() {
    if (currentSettings.dataEntryParameterMode === 'default') {
        return APP_CONFIG.parameters.sort((a, b) => a.order - b.order);
    } else if (currentSettings.dataEntryParameterMode === 'velocity-first') {
        const velocityParams = APP_CONFIG.parameters.filter(p => p.type === 'velocity');
        const accelerationParams = APP_CONFIG.parameters.filter(p => p.type === 'acceleration');
        return [...velocityParams, ...accelerationParams];
    } else if (currentSettings.dataEntryParameterMode === 'custom' && Object.keys(currentSettings.dataEntryParameterPriority).length > 0) {
        return Object.entries(currentSettings.dataEntryParameterPriority)
            .sort(([,a], [,b]) => a - b)
            .map(([id]) => APP_CONFIG.parameters.find(p => p.id === id))
            .filter(Boolean);
    }
    
    return APP_CONFIG.parameters.sort((a, b) => a.order - b.order);
}

function initializeDefaultPriorities() {
    if (Object.keys(currentSettings.dataEntryParameterPriority).length === 0) {
        APP_CONFIG.parameters.forEach((parameter) => {
            currentSettings.dataEntryParameterPriority[parameter.id] = parameter.order;
        });
    }
    
    if (Object.keys(currentSettings.dataEntryEquipmentPriority).length === 0) {
        ['DRI1', 'DRI2'].forEach(unit => {
            APP_CONFIG.equipments.forEach((equipment, index) => {
                currentSettings.dataEntryEquipmentPriority[`${equipment.id}_${unit}`] = index + 1;
            });
        });
    }
}

// ==================== CACHE MANAGEMENT ====================
async function clearPreviousDaysCache() {
    try {
        const today = getCurrentDate();
        
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.includes('dateData') && !key.includes(today)) {
                keysToRemove.push(key);
            }
        }
        
        keysToRemove.forEach(key => localStorage.removeItem(key));
        
        dataEntryState.dateData = {};
        dataEntryState.currentData = {};
        dataEntryState.currentEquipmentIndex = 0;
        dataEntryState.currentParameterIndex = 0;
        
        showNotification('کش روزهای قبل با موفقیت پاک شد', 'success');
        
        if (dataEntryState.selectedUnit) {
            await loadTodayData();
            updateCurrentDisplay();
        }
        
    } catch (error) {
        console.error('Error clearing previous days cache:', error);
        showNotification('خطا در پاک کردن کش روزهای قبل', 'error');
    }
}

async function clearAllCache() {
    try {
        console.log('Starting complete cache clear...');
        
        localStorage.clear();
        sessionStorage.clear();
        
        try {
            if (db.isOpen()) {
                db.close();
            }
            
            await Dexie.delete(APP_CONFIG.dbName);
            
            const newDb = new Dexie(APP_CONFIG.dbName);
            newDb.version(APP_CONFIG.dbVersion).stores({
                vibrateData: '++id, unit, equipment, date, parameters, timestamp, userName, notes, [unit+equipment+date]',
                settings: '++id, key, value',
                users: '++id, name, role, avatar, createdAt'
            });
            
            await newDb.open();
            window.db = newDb;
            
        } catch (dbError) {
            console.error('Error clearing IndexedDB:', dbError);
        }
        
        if ('caches' in window) {
            const cacheNames = await caches.keys();
            await Promise.all(
                cacheNames.map(cacheName => caches.delete(cacheName))
            );
        }
        
        dataEntryState = {
            mode: 'new',
            selectedUnit: null,
            currentEquipmentIndex: 0,
            currentParameterIndex: 0,
            currentData: {},
            dateData: {},
            editSelectedUnit: null,
            editSelectedEquipment: null,
            editSelectedParameter: null,
            editCurrentValue: null,
            currentEquipmentNote: ''
        };
        
        currentSettings = {
            theme: 'light',
            primaryColor: '#2563eb',
            dri1Color: '#3b82f6',
            dri2Color: '#ef4444',
            dataEntryEquipmentPriority: {},
            dataEntryParameterPriority: {},
            dataEntryParameterMode: 'default',
            analysisThreshold: 20,
            analysisTimeRange: 7,
            analysisComparisonDays: 1,
            viewParameterOrder: {},
            parameterColors: {
                velocityConnected: '#ec4899',
                accelerationConnected: '#f59e0b',
                velocityFree: '#6366f1',
                accelerationFree: '#8b5cf6'
            }
        };
        
        currentUser = {
            name: 'کاربر میهمان',
            role: 'اپراتور تجهیزات',
            avatar: null,
            isGuest: true
        };
        
        showNotification('تمام داده‌ها و کش پاک شد. صفحه بازنشانی می‌شود...', 'success');
        
        setTimeout(() => {
            window.location.reload(true);
        }, 2000);
        
        return true;
        
    } catch (error) {
        console.error('Error in clearAllCache:', error);
        showNotification('خطا در پاک کردن کش', 'error');
        return false;
    }
}

async function resetApplicationCompletely() {
    if (!confirm('آیا می‌خواهید تمام داده‌ها، تنظیمات و کش را پاک کنید؟ این عمل قابل بازگشت نیست!')) {
        return;
    }
    
    try {
        await clearAllCache();
        
        document.cookie.split(";").forEach(function(c) { 
            document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
        });
        
        if ('serviceWorker' in navigator) {
            const registrations = await navigator.serviceWorker.getRegistrations();
            for (let registration of registrations) {
                await registration.unregister();
            }
        }
        
        window.location.href = window.location.href.split('?')[0] + '?nocache=' + Date.now();
        
    } catch (error) {
        console.error('Error in complete reset:', error);
        window.location.reload(true);
    }
}

// ==================== THEME FUNCTIONS ====================
function toggleTheme() {
    currentSettings.theme = currentSettings.theme === 'light' ? 'dark' : 'light';
    applyTheme();
    updateThemeIcon();
}

function applyTheme() {
    document.documentElement.setAttribute('data-theme', currentSettings.theme);
    
    const root = document.documentElement;
    root.style.setProperty('--primary-color', currentSettings.primaryColor);
    root.style.setProperty('--dri1-color', currentSettings.dri1Color);
    root.style.setProperty('--dri2-color', currentSettings.dri2Color);
    
    // Apply parameter colors
    Object.entries(currentSettings.parameterColors).forEach(([key, color]) => {
        root.style.setProperty(`--parameter-${key.toLowerCase()}`, color);
    });
}

function updateThemeIcon() {
    const themeIcon = document.querySelector('.theme-toggle i');
    if (themeIcon) {
        themeIcon.className = currentSettings.theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// ==================== NAVIGATION FUNCTIONS ====================
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    
    document.getElementById(sectionId).classList.add('active');
    
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => tab.classList.remove('active'));
    
    const activeTab = document.querySelector(`.nav-tab[onclick*="${sectionId}"]`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    switch(sectionId) {
        case 'data-entry':
            initDataEntry();
            break;
        case 'view-data':
            initViewData();
            break;
        case 'charts':
            initCharts();
            break;
        case 'analysis':
            initAnalysis();
            break;
        case 'database':
            loadDatabaseStats();
            break;
        case 'settings':
            initSettings();
            break;
    }
}

// ==================== USER MANAGEMENT FUNCTIONS ====================
function showUserModal() {
    document.getElementById('userNameInput').value = currentUser.name === 'کاربر میهمان' ? '' : currentUser.name;
    document.getElementById('userRole').value = currentUser.role;
    showModal('userModal');
}

async function saveUser() {
    const name = document.getElementById('userNameInput').value.trim();
    const role = document.getElementById('userRole').value;
    
    if (!name) {
        showNotification('لطفاً نام کاربری را وارد کنید', 'error');
        return;
    }
    
    currentUser.name = name;
    currentUser.role = role;
    currentUser.isGuest = false;
    
    try {
        await saveUserToDB(currentUser);
        updateUserDisplay();
        closeModal('userModal');
        showNotification('اطلاعات کاربر ذخیره شد', 'success');
    } catch (error) {
        showNotification('خطا در ذخیره اطلاعات کاربر', 'error');
    }
}

function updateUserDisplay() {
    const userNameElement = document.getElementById('userName');
    if (userNameElement) {
        userNameElement.textContent = currentUser.name;
    }
    
    const userDisplayElements = [
        'currentUserDisplay',
        'currentUserDisplayCharts',
        'currentUserDisplayAnalysis'
    ];
    
    userDisplayElements.forEach(elementId => {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = currentUser.name;
        }
    });
    
    const avatar = document.getElementById('userAvatar'); 
    if (avatar) {
        if (currentUser.name !== 'کاربر میهمان') {
            avatar.textContent = currentUser.name.charAt(0).toUpperCase();
        } else {
            avatar.innerHTML = '<i class="fas fa-user"></i>';
        }
    }
}

// ==================== DATA ENTRY FUNCTIONS ====================
function switchDataEntryMode(mode) {
    dataEntryState.mode = mode;
    
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    const targetTab = document.getElementById(`${mode}EntryTab`);
    if (targetTab) {
        targetTab.classList.add('active');
    }
    
    const newEntryMode = document.getElementById('newEntryMode');
    const editMode = document.getElementById('editMode');
    
    if (mode === 'new') {
        if (newEntryMode) newEntryMode.classList.remove('d-none');
        if (editMode) editMode.classList.add('d-none');
    } else {
        if (newEntryMode) newEntryMode.classList.add('d-none');
        if (editMode) editMode.classList.remove('d-none');
    }
    
    resetDataEntryState();
}

function resetDataEntryState() {
    document.querySelectorAll('.unit-btn').forEach(btn => btn.classList.remove('selected'));
    document.querySelectorAll('.equipment-card').forEach(card => card.classList.remove('selected'));
    document.querySelectorAll('.parameter-card').forEach(card => card.classList.remove('selected'));
    
    const elementsToHide = [
        'entryHeader', 'inputArea', 'newEntryControls',
        'editEquipmentSection', 'editParameterSection', 
        'editInputArea', 'editControls'
    ];
    
    elementsToHide.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.classList.add('d-none');
        }
    });
    
    dataEntryState.selectedUnit = null;
    dataEntryState.currentEquipmentIndex = 0;
    dataEntryState.currentParameterIndex = 0;
    dataEntryState.dateData = {};
    dataEntryState.currentData = {};
    dataEntryState.editSelectedUnit = null;
    dataEntryState.editSelectedEquipment = null;
    dataEntryState.editSelectedParameter = null;
    dataEntryState.editCurrentValue = null;
    dataEntryState.currentEquipmentNote = '';
}

async function setNextIncompletePosition() {
    const equipments = getEquipmentByPriorityForDataEntry();
    const parameters = getParametersByPriorityForDataEntry();
    
    for (let i = 0; i < equipments.length; i++) {
        const equipment = equipments[i];
        const equipmentData = dataEntryState.dateData[equipment.id];
        
        if (!equipmentData) {
            dataEntryState.currentEquipmentIndex = i;
            dataEntryState.currentParameterIndex = 0;
            return;
        }
        
        const validParams = parameters.filter(param => 
            equipmentData[param.id] !== undefined && 
            equipmentData[param.id] !== null && 
            equipmentData[param.id] !== '' &&
            !isNaN(equipmentData[param.id])
        );
        
        if (validParams.length < parameters.length) {
            dataEntryState.currentEquipmentIndex = i;
            dataEntryState.currentParameterIndex = validParams.length;
            return;
        }
    }
    
    dataEntryState.currentEquipmentIndex = 0;
    dataEntryState.currentParameterIndex = 0;
}

function showEntryInterface(unitId) {
    document.querySelectorAll('.unit-btn').forEach(btn => btn.classList.remove('selected'));
    const selectedBtn = document.querySelector(`.unit-btn.${unitId.toLowerCase()}`);
    if (selectedBtn) {
        selectedBtn.classList.add('selected');
    }
    
    const entryHeader = document.getElementById('entryHeader');
    if (entryHeader) {
        entryHeader.classList.remove('d-none');
        entryHeader.className = `data-entry-header ${unitId.toLowerCase()}`;
    }
    
    const elementsToShow = ['inputArea', 'newEntryControls'];
    elementsToShow.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.classList.remove('d-none');
        }
    });
    
    updateCurrentDisplay();
    
    setTimeout(() => {
        const dataInput = document.getElementById('dataInput');
        if (dataInput) {
            dataInput.focus();
        }
    }, 100);
}

async function selectUnit(unitId) {
    const today = getCurrentDate();
    
    try {
        dataEntryState = {
            ...dataEntryState,
            selectedUnit: null,
            currentEquipmentIndex: 0,
            currentParameterIndex: 0,
            dateData: {},
            currentData: {},
            currentEquipmentNote: ''
        };
        
        dataEntryState.selectedUnit = unitId;
        
        const possibleCacheKeys = [
            `dateData_${unitId}_${today}`,
            `data_${unitId}_${today}`,
            `cache_${unitId}_${today}`,
            `entry_${unitId}_${today}`
        ];
        
        possibleCacheKeys.forEach(key => {
            localStorage.removeItem(key);
            sessionStorage.removeItem(key);
        });
        
        const dateData = await getDataFromDB({ 
            unit: unitId, 
            date: today 
        });
        
        const equipmentIds = APP_CONFIG.equipments.map(e => e.id);
        let allCompleted = true;
        
        for (const equipmentId of equipmentIds) {
            const equipmentData = dateData.find(d => d.equipment === equipmentId);
            
            if (!equipmentData) {
                allCompleted = false;
                continue;
            }
            
            let equipmentComplete = true;
            
            for (const param of APP_CONFIG.parameters) {
                const value = equipmentData.parameters[param.id];
                const isValid = value !== undefined && 
                              value !== null && 
                              value !== '' && 
                              !isNaN(value) &&
                              value >= 0 && 
                              value <= (param.type === 'velocity' ? 20 : 2);
                
                if (!isValid) {
                    equipmentComplete = false;
                    break;
                }
            }
            
            if (!equipmentComplete) {
                allCompleted = false;
            }
        }
        
        if (allCompleted && dateData.length === equipmentIds.length) {
            showNotification('تمام تجهیزات این واحد برای امروز تکمیل شده. به حالت ویرایش منتقل می‌شوید.', 'info');
            switchDataEntryMode('edit');
            selectEditUnit(unitId);
            return;
        }
        
        await loadTodayData();
        showEntryInterface(unitId);
        
    } catch (error) {
        console.error('Error selecting unit:', error);
        showNotification('خطا در انتخاب واحد', 'error');
    }
}

async function loadTodayData() {
    try {
        const today = getCurrentDate();
        
        dataEntryState.dateData = {};
        
        const data = await getDataFromDB({ 
            unit: dataEntryState.selectedUnit, 
            date: today 
        });
        
        data.forEach(item => {
            dataEntryState.dateData[item.equipment] = { ...item.parameters };
        });
        
        await setNextIncompletePosition();
        
    } catch (error) {
        console.error('Error loading today data:', error);
    }
}

function updateCurrentDisplay() {
    const equipments = getEquipmentByPriorityForDataEntry();
    const parameters = getParametersByPriorityForDataEntry();
    const currentEquipment = equipments[dataEntryState.currentEquipmentIndex];
    const currentParameter = parameters[dataEntryState.currentParameterIndex];
    
    if (!currentEquipment || !currentParameter) return;
    
    const unitInfo = APP_CONFIG.units.find(u => u.id === dataEntryState.selectedUnit);
    
    const currentUnitElement = document.getElementById('currentUnit');
    if (currentUnitElement) {
        currentUnitElement.textContent = unitInfo?.name || dataEntryState.selectedUnit;
    }
    
    const currentDateElement = document.getElementById('currentDate');
    if (currentDateElement) {
        currentDateElement.textContent = formatDate(getCurrentDate());
    }
    
    const equipmentElement = document.getElementById('currentEquipment');
    if (equipmentElement) {
        equipmentElement.innerHTML = `
            <i class="${currentEquipment.icon}" style="color: ${currentEquipment.color}"></i>
            ${currentEquipment.name}
        `;
    }
    
    const parameterElement = document.getElementById('currentParameter');
    if (parameterElement) {
        parameterElement.innerHTML = `
            <i class="${currentParameter.icon}" style="color: ${getParameterColor(currentParameter)}"></i>
            ${currentParameter.name} (${currentParameter.code})
        `;
    }
    
    const totalParams = equipments.length * parameters.length;
    const currentProgress = (dataEntryState.currentEquipmentIndex * parameters.length) + dataEntryState.currentParameterIndex;
    const progressPercent = Math.round((currentProgress / totalParams) * 100);
    
    const progressFill = document.getElementById('progressFill');
    if (progressFill) {
        progressFill.style.width = `${progressPercent}%`;
    }
    
    const existingValue = dataEntryState.dateData[currentEquipment.id]?.[currentParameter.id];
    const input = document.getElementById('dataInput');
    
    if (input) {
        if (existingValue !== undefined) {
            input.value = existingValue;
        } else {
            input.value = '';
        }
        
        const maxValue = currentParameter.type === 'velocity' ? 20 : 2;
        input.max = maxValue;
        
        input.className = input.className.replace(/parameter-\w+/g, '');
        input.classList.add(`parameter-${currentParameter.type}`);
    }
    
    const rangeInfo = document.getElementById('rangeInfo');
    if (rangeInfo) {
        const maxValue = currentParameter.type === 'velocity' ? 20 : 2;
        rangeInfo.innerHTML = `
            <small class="range-info ${currentParameter.type}-range">
                <i class="fas fa-info-circle"></i>
                حداکثر مقدار: ${maxValue} | Enter برای ثبت
            </small>
        `;
    }
}

// ==================== NOTE POPUP FUNCTIONS ====================
function showEquipmentNotePopup(equipmentId, equipmentName) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'equipmentNotePopup';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3 class="modal-title">
                    <i class="fas fa-sticky-note"></i>
                    یادداشت تجهیز
                </h3>
            </div>
            <div class="modal-body">
                <div class="equipment-note-info">
                    <div class="d-flex align-center gap-2 mb-3">
                        <i class="fas fa-cog text-primary"></i>
                        <strong>${equipmentName}</strong>
                    </div>
                    <p class="text-secondary mb-3">
                        آیا برای این تجهیز یادداشتی دارید؟
                    </p>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-success" onclick="showNoteInput('${equipmentId}', '${equipmentName}')">
                    <i class="fas fa-edit"></i>
                    بله، یادداشت دارم
                </button>
                <button class="btn btn-secondary" onclick="skipNoteAndSaveEquipment('${equipmentId}')">
                    <i class="fas fa-times"></i>
                    خیر، بدون یادداشت ذخیره کن
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function showNoteInput(equipmentId, equipmentName) {
    const existingModal = document.getElementById('equipmentNotePopup');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'equipmentNoteInputPopup';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3 class="modal-title">
                    <i class="fas fa-edit"></i>
                    یادداشت - ${equipmentName}
                </h3>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label class="form-label">یادداشت تجهیز:</label>
                    <textarea 
                        class="note-textarea" 
                        id="popupNoteTextarea"
                        placeholder="یادداشت مربوط به این تجهیز را اینجا بنویسید..."
                        maxlength="500"
                        rows="5">${dataEntryState.currentEquipmentNote || ''}</textarea>
                    <div class="note-info" id="popupNoteInfo">
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <i class="fas fa-info-circle"></i>
                            <span>حداکثر 500 کاراکتر</span>
                        </div>
                        <span id="popupCharCounter" style="font-weight: 600; color: var(--text-muted);">
                            ${(dataEntryState.currentEquipmentNote || '').length} / 500
                        </span>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-success" onclick="saveNoteAndEquipment('${equipmentId}')">
                    <i class="fas fa-save"></i>
                    ذخیره با یادداشت
                </button>
                <button class="btn btn-secondary" onclick="skipNoteAndSaveEquipment('${equipmentId}')">
                    <i class="fas fa-times"></i>
                    ذخیره بدون یادداشت
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listener for character counter
    const textarea = document.getElementById('popupNoteTextarea');
    const charCounter = document.getElementById('popupCharCounter');
    
    if (textarea && charCounter) {
        textarea.addEventListener('input', function() {
            const currentLength = this.value.length;
            charCounter.textContent = `${currentLength} / 500`;
            
            if (currentLength > 450) {
                charCounter.style.color = 'var(--error-color)';
            } else if (currentLength > 400) {
                charCounter.style.color = 'var(--warning-color)';
            } else {
                charCounter.style.color = 'var(--text-muted)';
            }
        });
        
        setTimeout(() => {
            textarea.focus();
        }, 100);
    }
}

async function saveNoteAndEquipment(equipmentId) {
    const textarea = document.getElementById('popupNoteTextarea');
    const noteText = textarea ? textarea.value.trim() : '';
    
    dataEntryState.currentEquipmentNote = noteText;
    closeNotePopup();
    await finalizeEquipmentSave(equipmentId, noteText);
}

async function skipNoteAndSaveEquipment(equipmentId) {
    closeNotePopup();
    await finalizeEquipmentSave(equipmentId, '');
}

function closeNotePopup() {
    const popups = [
        document.getElementById('equipmentNotePopup'),
        document.getElementById('equipmentNoteInputPopup')
    ];
    
    popups.forEach(popup => {
        if (popup) {
            popup.remove();
        }
    });
}

async function finalizeEquipmentSave(equipmentId, noteText) {
    const today = getCurrentDate();
    const equipmentData = dataEntryState.dateData[equipmentId];
    
    const data = {
        unit: dataEntryState.selectedUnit,
        equipment: equipmentId,
        date: today,
        parameters: equipmentData,
        notes: noteText,
        timestamp: new Date().toISOString(),
        userName: currentUser.name
    };
    
    try {
        await saveDataToDB(data);
        
        const equipment = APP_CONFIG.equipments.find(e => e.id === equipmentId);
        const equipmentName = equipment ? equipment.name : equipmentId;
        
        if (noteText) {
            showNotification(`${equipmentName} با یادداشت ذخیره شد`, 'success');
        } else {
            showNotification(`${equipmentName} ذخیره شد`, 'success');
        }
        
        dataEntryState.currentEquipmentNote = '';
        proceedToNextEquipment();
        
    } catch (error) {
        console.error('Error saving equipment data:', error);
        showNotification('خطا در ذخیره داده‌ها', 'error');
    }
}

function proceedToNextEquipment() {
    const equipments = getEquipmentByPriorityForDataEntry();
    
    dataEntryState.currentParameterIndex = 0;
    dataEntryState.currentEquipmentIndex++;
    
    if (dataEntryState.currentEquipmentIndex >= equipments.length) {
        showNotification('تمام تجهیزات تکمیل شد!', 'success');
        dataEntryState.currentEquipmentIndex = 0;
        setTimeout(() => {
            switchDataEntryMode('edit');
            showNotification('اکنون می‌توانید داده‌ها را ویرایش کنید', 'info');
        }, 1000);
        return;
    }
    
    updateCurrentDisplay();
    
    const dataInput = document.getElementById('dataInput');
    if (dataInput) {
        dataInput.focus();
    }
}

function handleDataInput() {
    const input = document.getElementById('dataInput');
    if (!input) return;
    
    const value = input.value.trim();
    const equipments = getEquipmentByPriorityForDataEntry();
    const parameters = getParametersByPriorityForDataEntry();
    const currentParameter = parameters[dataEntryState.currentParameterIndex];
    const currentEquipment = equipments[dataEntryState.currentEquipmentIndex];
    
    if (!value || !validateValue(value, currentParameter.id)) {
        input.classList.add('shake');
        setTimeout(() => input.classList.remove('shake'), 500);
        const maxValue = currentParameter.type === 'velocity' ? 20 : 2;
        showNotification(`لطفاً مقدار صحیح (0-${maxValue}) وارد کنید`, 'error');
        return;
    }
    
    // Save parameter value
    if (!dataEntryState.dateData[currentEquipment.id]) {
        dataEntryState.dateData[currentEquipment.id] = {};
    }
    dataEntryState.dateData[currentEquipment.id][currentParameter.id] = parseFloat(value);
    
    // Move to next parameter
    dataEntryState.currentParameterIndex++;
    
    if (dataEntryState.currentParameterIndex >= parameters.length) {
        // Last parameter of this equipment - show note popup
        const equipmentName = currentEquipment.name;
        showEquipmentNotePopup(currentEquipment.id, equipmentName);
    } else {
        // Continue with next parameter of same equipment
        updateCurrentDisplay();
        if (input) {
            input.value = '';
            input.focus();
        }
    }
}

function saveCurrentData() {
    const input = document.getElementById('dataInput');
    if (!input) return;
    
    const value = input.value.trim();
    const parameters = getParametersByPriorityForDataEntry();
    const currentParameter = parameters[dataEntryState.currentParameterIndex];
    
    if (value && validateValue(value, currentParameter.id)) {
        handleDataInput();
    } else {
        const maxValue = currentParameter.type === 'velocity' ? 20 : 2;
        showNotification(`لطفاً مقدار صحیح (0-${maxValue}) وارد کنید`, 'error');
    }
}

function resetEntry() {
    dataEntryState.currentEquipmentIndex = 0;
    dataEntryState.currentParameterIndex = 0;
    updateCurrentDisplay();
    const dataInput = document.getElementById('dataInput');
    if (dataInput) {
        dataInput.focus();
    }
}

function initDataEntry() {
    const input = document.getElementById('dataInput');
    if (input) {
        const newInput = input.cloneNode(true);
        input.parentNode.replaceChild(newInput, input);
        
        newInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleDataInput();
            }
        });
        
        newInput.addEventListener('input', (e) => {
            const value = e.target.value;
            const parameters = getParametersByPriorityForDataEntry();
            const currentParameter = parameters[dataEntryState.currentParameterIndex];
            
            if (currentParameter && value && !validateValue(value, currentParameter.id)) {
                e.target.style.borderColor = 'var(--error-color)';
                e.target.classList.add('invalid');
            } else {
                e.target.style.borderColor = 'var(--border-color)';
                e.target.classList.remove('invalid');
                if (value) {
                    e.target.classList.add('valid');
                } else {
                    e.target.classList.remove('valid');
                }
            }
        });
    }
    
    const editInput = document.getElementById('editDataInput');
    if (editInput) {
        editInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                saveEditedData();
            }
        });
        
        editInput.addEventListener('input', (e) => {
            const value = e.target.value;
            const parameterId = dataEntryState.editSelectedParameter;
            
            if (parameterId && value && !validateValue(value, parameterId)) {
                e.target.style.borderColor = 'var(--error-color)';
                e.target.classList.add('invalid');
            } else {
                e.target.style.borderColor = 'var(--border-color)';
                e.target.classList.remove('invalid');
                if (value) {
                    e.target.classList.add('valid');
                } else {
                    e.target.classList.remove('valid');
                }
            }
        });
    }

    const currentDateDisplay = document.getElementById('currentDateDisplay');
    if (currentDateDisplay) {
        currentDateDisplay.textContent = formatDate(getCurrentDate());
    }
}

// ==================== EDIT MODE FUNCTIONS ====================
async function selectEditUnit(unitId) {
    dataEntryState.editSelectedUnit = unitId;
    dataEntryState.editSelectedEquipment = null;
    dataEntryState.editSelectedParameter = null;
    
    document.querySelectorAll('#editMode .unit-btn').forEach(btn => btn.classList.remove('selected'));
    const selectedBtn = document.querySelector(`#editMode .unit-btn.${unitId.toLowerCase()}`);
    if (selectedBtn) {
        selectedBtn.classList.add('selected');
    }
    
    const equipmentSection = document.getElementById('editEquipmentSection');
    if (equipmentSection) {
        equipmentSection.classList.remove('d-none');
    }
    
    renderEditEquipmentCards(unitId);
    
    const elementsToHide = ['editParameterSection', 'editInputArea', 'editControls'];
    elementsToHide.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.classList.add('d-none');
        }
    });
}

async function renderEditEquipmentCards(unitId) {
    const container = document.getElementById('editEquipmentGrid');
    if (!container) return;
    
    container.innerHTML = '';
    
    for (const equipment of APP_CONFIG.equipments) {
        const card = document.createElement('div');
        card.className = `equipment-card ${unitId.toLowerCase()}-style`;
        card.setAttribute('data-equipment-id', equipment.id);
        
        const today = getCurrentDate();
        let hasNote = false;
        try {
            const data = await getDataFromDB({
                unit: unitId,
                equipment: equipment.id,
                date: today
            });
            hasNote = data.length > 0 && data[0].notes && data[0].notes.trim() !== '';
        } catch (error) {
            console.error('Error checking note:', error);
        }
        
        card.innerHTML = `
            <div class="equipment-header">
                <div class="equipment-icon">
                    <i class="${equipment.icon}"></i>
                </div>
                <div class="equipment-info">
                    <h3>${equipment.name}</h3>
                    <p>${equipment.code}</p>
                </div>
                <div class="equipment-note-indicator">
                    ${hasNote ? '<i class="fas fa-sticky-note" style="color: var(--warning-color); font-size: 1.2rem;" title="دارای یادداشت"></i>' : ''}
                </div>
            </div>
            <div class="equipment-actions">
                <button class="btn btn-sm btn-secondary" onclick="event.stopPropagation(); showEditEquipmentNote('${equipment.id}', '${unitId}')">
                    <i class="fas fa-sticky-note"></i>
                    یادداشت
                </button>
                <button class="btn btn-sm btn-primary" onclick="selectEditEquipment('${equipment.id}')">
                    <i class="fas fa-edit"></i>
                    ویرایش
                </button>
            </div>
        `;
        
        container.appendChild(card);
    }
}

async function showEditEquipmentNote(equipmentId, unitId) {
    try {
        const today = getCurrentDate();
        const data = await getDataFromDB({
            unit: unitId,
            equipment: equipmentId,
            date: today
        });
        
        const equipment = APP_CONFIG.equipments.find(e => e.id === equipmentId);
        const currentNote = (data.length > 0 && data[0].notes) ? data[0].notes : '';
        
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title">
                        <i class="fas fa-edit"></i>
                        یادداشت - ${equipment.name}
                    </h3>
                    <button class="modal-close" onclick="closeEditNoteModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <label class="form-label">یادداشت تجهیز:</label>
                        <textarea 
                            id="editNoteTextarea" 
                            class="note-textarea" 
                            placeholder="یادداشت مربوط به این تجهیز را اینجا بنویسید..."
                            maxlength="500">${currentNote}</textarea>
                        <div class="note-info" id="noteInfo">
                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                                <i class="fas fa-info-circle"></i>
                                <span>حداکثر 500 کاراکتر</span>
                            </div>
                            <span id="charCounter" style="font-weight: 600; color: var(--text-muted);">
                                ${currentNote.length} / 500
                            </span>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-success" onclick="saveEditEquipmentNote('${equipmentId}', '${unitId}')">
                        <i class="fas fa-save"></i>
                        ذخیره یادداشت
                    </button>
                    <button class="btn btn-secondary" onclick="closeEditNoteModal()">
                        <i class="fas fa-times"></i>
                        انصراف
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add event listener for character counter
        const textarea = document.getElementById('editNoteTextarea');
        const charCounter = document.getElementById('charCounter');
        
        if (textarea && charCounter) {
            textarea.addEventListener('input', function() {
                const currentLength = this.value.length;
                charCounter.textContent = `${currentLength} / 500`;
                
                if (currentLength > 450) {
                    charCounter.style.color = 'var(--error-color)';
                } else if (currentLength > 400) {
                    charCounter.style.color = 'var(--warning-color)';
                } else {
                    charCounter.style.color = 'var(--text-muted)';
                }
                
                if (currentLength > 0) {
                    this.classList.add('has-content');
                } else {
                    this.classList.remove('has-content');
                }
            });
            
            setTimeout(() => {
                textarea.focus();
            }, 100);
        }
        
    } catch (error) {
        console.error('Error showing edit note:', error);
        showNotification('خطا در نمایش یادداشت', 'error');
    }
}

async function saveEditEquipmentNote(equipmentId, unitId) {
    const textarea = document.getElementById('editNoteTextarea');
    if (!textarea) return;
    
    const noteText = textarea.value.trim();
    
    try {
        const today = getCurrentDate();
        const existingData = await getDataFromDB({
            unit: unitId,
            equipment: equipmentId,
            date: today
        });
        
        let dataToSave;
        if (existingData.length > 0) {
            dataToSave = {
                ...existingData[0],
                notes: noteText,
                timestamp: new Date().toISOString(),
                userName: currentUser.name
            };
        } else {
            dataToSave = {
                unit: unitId,
                equipment: equipmentId,
                date: today,
                parameters: {},
                notes: noteText,
                timestamp: new Date().toISOString(),
                userName: currentUser.name
            };
        }
        
        await saveDataToDB(dataToSave);
        showNotification('یادداشت ذخیره شد', 'success');
        closeEditNoteModal();
        
        renderEditEquipmentCards(unitId);
        
    } catch (error) {
        console.error('Error saving edit note:', error);
        showNotification('خطا در ذخیره یادداشت', 'error');
    }
}

function closeEditNoteModal() {
    const modal = document.querySelector('.modal.active');
    if (modal) {
        modal.remove();
    }
}

async function selectEditEquipment(equipmentId) {
    dataEntryState.editSelectedEquipment = equipmentId;
    dataEntryState.editSelectedParameter = null;
    
    document.querySelectorAll('#editEquipmentGrid .equipment-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    const selectedCard = document.querySelector(`#editEquipmentGrid .equipment-card[data-equipment-id="${equipmentId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    const parameterSection = document.getElementById('editParameterSection');
    if (parameterSection) {
        parameterSection.classList.remove('d-none');
        // Auto scroll to parameter section
        parameterSection.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }
    
    renderEditParameterCards();
    
    const elementsToHide = ['editInputArea', 'editControls'];
    elementsToHide.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.classList.add('d-none');
        }
    });
}

function renderEditParameterCards() {
    const container = document.getElementById('editParameterGrid');
    if (!container) return;
    
    container.innerHTML = '';
    
    const parameters = getParametersByPriorityForDataEntry();
    parameters.forEach(parameter => {
        const card = document.createElement('div');
        card.className = `parameter-card ${dataEntryState.editSelectedUnit.toLowerCase()}-style`;
        card.setAttribute('data-parameter-id', parameter.id);
        card.onclick = () => selectEditParameter(parameter.id);
        
        card.innerHTML = `
            <div class="parameter-icon">
                <i class="${parameter.icon}"></i>
            </div>
            <div class="parameter-name">${parameter.name}</div>
            <div class="parameter-code">${parameter.code}</div>
        `;
        
        container.appendChild(card);
    });
}

async function selectEditParameter(parameterId) {
    dataEntryState.editSelectedParameter = parameterId;
    
    document.querySelectorAll('#editParameterGrid .parameter-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    const selectedCard = document.querySelector(`#editParameterGrid .parameter-card[data-parameter-id="${parameterId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    try {
        const today = getCurrentDate();
        const data = await getDataFromDB({
            unit: dataEntryState.editSelectedUnit,
            equipment: dataEntryState.editSelectedEquipment,
            date: today
        });
        
        let currentValue = '--';
        if (data.length > 0 && data[0].parameters[parameterId] !== undefined) {
            currentValue = data[0].parameters[parameterId];
        }
        
        dataEntryState.editCurrentValue = currentValue;
        
        const elementsToShow = ['editInputArea', 'editControls'];
        elementsToShow.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.classList.remove('d-none');
            }
        });
        
        const parameter = APP_CONFIG.parameters.find(p => p.id === parameterId);
        const maxValue = parameter ? (parameter.type === 'velocity' ? 20 : 2) : 20;
        
        const currentValueElement = document.getElementById('currentValue');
        const editDataInput = document.getElementById('editDataInput');
        const editRangeInfo = document.getElementById('editRangeInfo');
        
        if (currentValueElement) {
            currentValueElement.textContent = currentValue;
        }
        
        if (editDataInput) {
            editDataInput.value = currentValue === '--' ? '' : currentValue;
            editDataInput.max = maxValue;
            editDataInput.focus();
        }
        
        if (editRangeInfo) {
            editRangeInfo.textContent = `حداکثر مقدار: ${maxValue}`;
        }
        
    } catch (error) {
        console.error('Error getting current value:', error);
        showNotification('خطا در دریافت مقدار فعلی', 'error');
    }
}

async function saveEditedData() {
    const editDataInput = document.getElementById('editDataInput');
    if (!editDataInput) return;
    
    const value = editDataInput.value.trim();
    const parameterId = dataEntryState.editSelectedParameter;
    
    if (!value || !validateValue(value, parameterId)) {
        const maxValue = getParameterMaxValue(parameterId);
        showNotification(`لطفاً مقدار صحیح (0-${maxValue}) وارد کنید`, 'error');
        return;
    }
    
    try {
        const today = getCurrentDate();
        
        const existingData = await getDataFromDB({
            unit: dataEntryState.editSelectedUnit,
            equipment: dataEntryState.editSelectedEquipment,
            date: today
        });
        
        let dataToSave;
        if (existingData.length > 0) {
            dataToSave = {
                ...existingData[0],
                parameters: {
                    ...existingData[0].parameters,
                    [parameterId]: parseFloat(value)
                },
                timestamp: new Date().toISOString(),
                userName: currentUser.name
            };
        } else {
            dataToSave = {
                unit: dataEntryState.editSelectedUnit,
                equipment: dataEntryState.editSelectedEquipment,
                date: today,
                parameters: {
                    [parameterId]: parseFloat(value)
                },
                timestamp: new Date().toISOString(),
                userName: currentUser.name
            };
        }
        
        await saveDataToDB(dataToSave);
        showNotification('داده با موفقیت ویرایش شد', 'success');
        
        dataEntryState.editCurrentValue = parseFloat(value);
        const currentValueElement = document.getElementById('currentValue');
        if (currentValueElement) {
            currentValueElement.textContent = parseFloat(value);
        }
        
    } catch (error) {
        console.error('Error saving edited data:', error);
        showNotification('خطا در ذخیره داده', 'error');
    }
}

function cancelEdit() {
    dataEntryState.editSelectedUnit = null;
    dataEntryState.editSelectedEquipment = null;
    dataEntryState.editSelectedParameter = null;
    dataEntryState.editCurrentValue = null;
    
    const elementsToHide = [
        'editEquipmentSection', 'editParameterSection', 
        'editInputArea', 'editControls'
    ];
    
    elementsToHide.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.classList.add('d-none');
        }
    });
    
    document.querySelectorAll('#editMode .unit-btn').forEach(btn => btn.classList.remove('selected'));
    document.querySelectorAll('#editEquipmentGrid .equipment-card').forEach(card => card.classList.remove('selected'));
    document.querySelectorAll('#editParameterGrid .parameter-card').forEach(card => card.classList.remove('selected'));
}

// ==================== VIEW DATA FUNCTIONS ====================
async function initViewData() {
    await loadViewFilters();
    await loadViewData();
    updateUserDisplay();
    initPersianDatePickers(); // Initialize Persian date pickers
}

async function loadViewFilters() {
    const equipmentSelect = document.getElementById('viewEquipment');
    if (equipmentSelect) {
        equipmentSelect.innerHTML = '<option value="">همه تجهیزات</option>';
        
        APP_CONFIG.equipments.forEach(equipment => {
            const option = document.createElement('option');
            option.value = equipment.id;
            option.textContent = equipment.name;
            equipmentSelect.appendChild(option);
        });
    }
    
    const viewDate = document.getElementById('viewDate');
    if (viewDate) {
        // Set current Persian date as default
        const currentPersian = PersianDateUtils.getCurrentPersianDate();
        viewDate.value = PersianDateUtils.formatPersianDate(currentPersian);
        viewDate.setAttribute('data-gregorian', getCurrentDate());
    }
    
    const viewUnit = document.getElementById('viewUnit');
    const viewEquipment = document.getElementById('viewEquipment');
    
    if (viewUnit) viewUnit.addEventListener('change', loadViewData);
    if (viewDate) viewDate.addEventListener('change', loadViewData);
    if (viewEquipment) viewEquipment.addEventListener('change', loadViewData);
}

async function loadViewData() {
    const viewUnit = document.getElementById('viewUnit');
    const viewDate = document.getElementById('viewDate');
    const viewEquipment = document.getElementById('viewEquipment');
    
    if (!viewUnit || !viewDate || !viewEquipment) return;
    
    const unit = viewUnit.value;
    const persianDate = viewDate.value;
    const equipment = viewEquipment.value;
    
    // Convert Persian date to Gregorian for database query
    let gregorianDate = '';
    if (persianDate) {
        const gregorianAttr = viewDate.getAttribute('data-gregorian');
        if (gregorianAttr) {
            gregorianDate = gregorianAttr;
        } else {
            // Fallback conversion
            const parsedPersian = PersianDateUtils.parsePersianDate(persianDate);
            if (parsedPersian) {
                const gregorianDateObj = PersianDateUtils.persianToGregorian(
                    parsedPersian.year, 
                    parsedPersian.month, 
                    parsedPersian.day
                );
                gregorianDate = gregorianDateObj.toISOString().split('T')[0];
            }
        }
    }
    
    const filters = {};
    if (unit) filters.unit = unit;
    if (gregorianDate) filters.date = gregorianDate;
    if (equipment) filters.equipment = equipment;
    
    try {
        const data = await getDataFromDB(filters);
        
        if (unit === '') {
            renderSeparateUnitTables(data, persianDate);
        } else {
            renderDataTable(data, unit, persianDate);
        }
    } catch (error) {
        console.error('Error loading view data:', error);
        showNotification('خطا در بارگذاری داده‌ها', 'error');
    }
}

function renderSeparateUnitTables(data, persianDate) {
    const container = document.getElementById('dataTablesContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    ['DRI1', 'DRI2'].forEach(unitId => {
        const unitData = data.filter(d => d.unit === unitId);
        const unitInfo = APP_CONFIG.units.find(u => u.id === unitId);
        
        const tableContainer = document.createElement('div');
        tableContainer.className = `table-container mobile-scroll table-${unitId.toLowerCase()}`;
        
        const title = document.createElement('div');
        title.className = `table-title ${unitId.toLowerCase()}`;
        title.innerHTML = `
            <div class="d-flex justify-between align-center">
                <span>${unitInfo.name} - ${persianDate ? formatDate(persianDate) : 'همه تاریخ‌ها'}</span>
                <span style="font-size: 0.9rem;">کاربر: ${currentUser.name}</span>
            </div>
        `;
        tableContainer.appendChild(title);
        
        const table = document.createElement('table');
        table.className = 'table table-transposed';
        
        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');
          headerRow.innerHTML = '<th class="equipment-header sticky-equipment">تجهیزات</th>';
        
        const parameters = getParametersByOrderForView();
        parameters.forEach(parameter => {
            const th = document.createElement('th');
            th.className = 'parameter-header sticky-parameter';
            th.innerHTML = `
                <div class="parameter-header-content">
                    <i class="${parameter.icon}" style="color: ${getParameterColor(parameter)}"></i>
                    <div class="parameter-text">
                        <div class="parameter-name">${parameter.name}</div>
                        <div class="parameter-code">(${parameter.code})</div>
                    </div>
                </div>
            `;
            headerRow.appendChild(th);
        });

        const notesHeader = document.createElement('th');
        notesHeader.className = 'notes-header sticky-notes';
        notesHeader.innerHTML = `
            <div class="notes-header-content">
                <i class="fas fa-sticky-note" style="color: var(--warning-color)"></i>
                <span>یادداشت</span>
            </div>
        `;
        headerRow.appendChild(notesHeader);

        thead.appendChild(headerRow);
        table.appendChild(thead);

        const tbody = document.createElement('tbody');

        if (unitData.length === 0) {
            const row = document.createElement('tr');
            row.innerHTML = `<td colspan="${parameters.length + 2}" class="text-center">داده‌ای موجود نیست</td>`;
            tbody.appendChild(row);
        } else {
            const equipments = [...new Set(unitData.map(d => d.equipment))].sort();

            equipments.forEach(equipmentId => {
                const equipment = APP_CONFIG.equipments.find(e => e.id === equipmentId);
                const equipmentData = unitData.find(d => d.equipment === equipmentId);

                const row = document.createElement('tr');

                const equipmentCell = document.createElement('td');
                equipmentCell.className = 'equipment-name-cell sticky-equipment';
                equipmentCell.innerHTML = `
                    <div class="equipment-info">
                        <i class="${equipment?.icon || 'fas fa-cog'}" style="color: ${equipment?.color || 'var(--primary-color)'}"></i>
                        <span class="equipment-name">${equipment?.name || equipmentId}</span>
                        <small class="equipment-code">${equipment?.code || equipmentId}</small>
                    </div>
                `;
                row.appendChild(equipmentCell);

                parameters.forEach(parameter => {
                    const td = document.createElement('td');
                    td.className = `parameter-value-cell ${parameter.type} ${parameter.category}`;
                    const value = equipmentData?.parameters?.[parameter.id];

                    if (value !== undefined) {
                        td.innerHTML = `<span class="parameter-value">${value}</span>`;
                        td.classList.add('has-value');
                    } else {
                        td.innerHTML = `<span class="parameter-value no-value">--</span>`;
                        td.classList.add('no-value');
                    }

                    row.appendChild(td);
                });

                const notesCell = document.createElement('td');
                notesCell.className = 'equipment-notes-cell sticky-notes';
                const note = equipmentData?.notes || '';

                if (note.trim()) {
                    notesCell.innerHTML = `
                        <div class="equipment-note-content">
                            <i class="fas fa-comment" style="color: var(--info-color)"></i>
                            <span class="note-text">${note}</span>
                        </div>
                    `;
                    notesCell.classList.add('has-note');
                } else {
                    notesCell.innerHTML = `
                        <div class="no-equipment-note">
                            <i class="fas fa-minus" style="color: var(--text-muted)"></i>
                            <span class="no-note-text">بدون یادداشت</span>
                        </div>
                    `;
                    notesCell.classList.add('no-note');
                }

                row.appendChild(notesCell);
                tbody.appendChild(row);
            });
        }

        table.appendChild(tbody);
        tableContainer.appendChild(table);
        container.appendChild(tableContainer);
    });
}

function renderDataTable(data, unit, persianDate) {
    const container = document.getElementById('dataTablesContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    const unitInfo = APP_CONFIG.units.find(u => u.id === unit);
    
    const tableContainer = document.createElement('div');
    tableContainer.className = `table-container mobile-scroll table-${unit.toLowerCase()}`;
    
    const title = document.createElement('div');
    title.className = `table-title ${unit.toLowerCase()}`;
    title.innerHTML = `
        <div class="d-flex justify-between align-center">
            <span>${unitInfo.name} - ${persianDate ? formatDate(persianDate) : 'همه تاریخ‌ها'}</span>
            <span style="font-size: 0.9rem;">کاربر: ${currentUser.name}</span>
        </div>
    `;
    tableContainer.appendChild(title);
    
    const table = document.createElement('table');
    table.className = 'table table-transposed';
    
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    headerRow.innerHTML = '<th class="equipment-header sticky-equipment">تجهیزات</th>';
    
    const parameters = getParametersByOrderForView();
    parameters.forEach(parameter => {
        const th = document.createElement('th');
        th.className = 'parameter-header sticky-parameter';
        th.innerHTML = `
            <div class="parameter-header-content">
                <i class="${parameter.icon}" style="color: ${getParameterColor(parameter)}"></i>
                <div class="parameter-text">
                    <div class="parameter-name">${parameter.name}</div>
                    <div class="parameter-code">(${parameter.code})</div>
                </div>
            </div>
        `;
        headerRow.appendChild(th);
    });
    
    const notesHeader = document.createElement('th');
    notesHeader.className = 'notes-header sticky-notes';
    notesHeader.innerHTML = `
        <div class="notes-header-content">
            <i class="fas fa-sticky-note" style="color: var(--warning-color)"></i>
            <span>یادداشت</span>
        </div>
    `;
    headerRow.appendChild(notesHeader);
    
    thead.appendChild(headerRow);
    table.appendChild(thead);
    
    const tbody = document.createElement('tbody');
    
    if (data.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = `<td colspan="${parameters.length + 2}" class="text-center">داده‌ای موجود نیست</td>`;
        tbody.appendChild(row);
    } else {
        const equipments = [...new Set(data.map(d => d.equipment))].sort();
        
        equipments.forEach(equipmentId => {
            const equipment = APP_CONFIG.equipments.find(e => e.id === equipmentId);
            const equipmentData = data.find(d => d.equipment === equipmentId);
            
            const row = document.createElement('tr');
            
            const equipmentCell = document.createElement('td');
            equipmentCell.className = 'equipment-name-cell sticky-equipment';
            equipmentCell.innerHTML = `
                <div class="equipment-info">
                    <i class="${equipment?.icon || 'fas fa-cog'}" style="color: ${equipment?.color || 'var(--primary-color)'}"></i>
                    <span class="equipment-name">${equipment?.name || equipmentId}</span>
                    <small class="equipment-code">${equipment?.code || equipmentId}</small>
                </div>
            `;
            row.appendChild(equipmentCell);
            
            parameters.forEach(parameter => {
                const td = document.createElement('td');
                td.className = `parameter-value-cell ${parameter.type} ${parameter.category}`;
                const value = equipmentData?.parameters?.[parameter.id];
                
                if (value !== undefined) {
                    td.innerHTML = `<span class="parameter-value">${value}</span>`;
                    td.classList.add('has-value');
                } else {
                    td.innerHTML = `<span class="parameter-value no-value">--</span>`;
                    td.classList.add('no-value');
                }
                
                row.appendChild(td);
            });
            
            const notesCell = document.createElement('td');
            notesCell.className = 'equipment-notes-cell sticky-notes';
            const note = equipmentData?.notes || '';
            
            if (note.trim()) {
                notesCell.innerHTML = `
                    <div class="equipment-note-content">
                        <i class="fas fa-comment" style="color: var(--info-color)"></i>
                        <span class="note-text">${note}</span>
                    </div>
                `;
                notesCell.classList.add('has-note');
            } else {
                notesCell.innerHTML = `
                    <div class="no-equipment-note">
                        <i class="fas fa-minus" style="color: var(--text-muted)"></i>
                        <span class="no-note-text">بدون یادداشت</span>
                    </div>
                `;
                notesCell.classList.add('no-note');
            }
            
            row.appendChild(notesCell);
            tbody.appendChild(row);
        });
    }
    
    table.appendChild(tbody);
    tableContainer.appendChild(table);
    container.appendChild(tableContainer);
}

function printTable() {
    const viewUnit = document.getElementById('viewUnit');
    const viewDate = document.getElementById('viewDate');
    
    if (!viewUnit || !viewDate) return;
    
    const selectedUnit = viewUnit.value;
    const selectedDate = viewDate.value;
    
    let unitName = 'همه واحدها';
    if (selectedUnit) {
        const unit = APP_CONFIG.units.find(u => u.id === selectedUnit);
        unitName = unit ? unit.name : selectedUnit;
    }
    
    const printWindow = window.open('', '', 'width=800,height=600');
    const tablesContainer = document.getElementById('dataTablesContainer');
    
    if (printWindow && tablesContainer) {
        printWindow.document.write(`
            <html>
                <head>
                    <title>گزارش داده‌های ویبره</title>
                    <style>
                        body { font-family: 'Vazirmatn', sans-serif; direction: rtl; }
                        table { width: 100%; border-collapse: collapse; margin-bottom: 2rem; }
                        th, td { border: 1px solid #ddd; padding: 8px; text-align: center; }
                        th { background-color: #f2f2f2; font-weight: bold; }
                        .header { text-align: center; margin-bottom: 20px; }
                        .info { margin-bottom: 10px; color: #666; }
                        .table-title { background: #f0f0f0; padding: 10px; font-weight: bold; margin-bottom: 10px; }
                        .table-title.dri1 { background: #3b82f6; color: white; }
                        .table-title.dri2 { background: #ef4444; color: white; }
                        .user-info { text-align: left; font-size: 0.9rem; margin-top: 10px; }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <h2>گزارش داده‌های ویبره تجهیزات</h2>
                        <div class="info">واحد: ${unitName}</div>
                        <div class="info">تاریخ: ${selectedDate ? formatDate(selectedDate) : 'همه تاریخ‌ها'}</div>
                        <div class="user-info">کاربر: ${currentUser.name}</div>
                    </div>
                    ${tablesContainer.innerHTML}
                </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
    }
}

// ==================== CHARTS FUNCTIONS ====================
async function initCharts() {
    await loadChartFilters();
    initChartParameters();
    updateUserDisplay();
}

async function loadChartFilters() {
    const equipmentSelect = document.getElementById('chartEquipment');
    if (equipmentSelect) {
        equipmentSelect.innerHTML = '';
        
        APP_CONFIG.equipments.forEach(equipment => {
            const option = document.createElement('option');
            option.value = equipment.id;
            option.textContent = equipment.name;
            equipmentSelect.appendChild(option);
        });
    }
    
    const today = getCurrentDate();
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    
    const chartDateFrom = document.getElementById('chartDateFrom');
    const chartDateTo = document.getElementById('chartDateTo');
    
    if (chartDateFrom) {
        const weekAgoPersian = PersianDateUtils.gregorianToPersian(weekAgo);
        chartDateFrom.value = PersianDateUtils.formatPersianDate(weekAgoPersian);
        chartDateFrom.setAttribute('data-gregorian', weekAgo.toISOString().split('T')[0]);
    }
    if (chartDateTo) {
        const todayPersian = PersianDateUtils.getCurrentPersianDate();
        chartDateTo.value = PersianDateUtils.formatPersianDate(todayPersian);
        chartDateTo.setAttribute('data-gregorian', today);
    }
    
    const chartUnit = document.getElementById('chartUnit');
    const chartEquipment = document.getElementById('chartEquipment');
    
    if (chartUnit) chartUnit.addEventListener('change', updateChart);
    if (chartEquipment) chartEquipment.addEventListener('change', updateChart);
    if (chartDateFrom) chartDateFrom.addEventListener('change', updateChart);
    if (chartDateTo) chartDateTo.addEventListener('change', updateChart);
}

function initChartParameters() {
    const container = document.getElementById('chartParameters');
    if (!container) return;
    
    container.innerHTML = '';
    
    const parameters = getParametersByOrderForView();
    parameters.forEach(parameter => {
        const div = document.createElement('div');
        div.className = 'parameter-item';
        div.innerHTML = `
            <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                <input type="checkbox" value="${parameter.id}" onchange="updateChart()">
                <i class="${parameter.icon}" style="color: ${getParameterColor(parameter)}"></i>
                <span>${parameter.name}</span>
            </label>
        `;
        container.appendChild(div);
    });
}

async function updateChart() {
    const chartUnit = document.getElementById('chartUnit');
    const chartEquipment = document.getElementById('chartEquipment');
    const chartDateFrom = document.getElementById('chartDateFrom');
    const chartDateTo = document.getElementById('chartDateTo');
    
    if (!chartUnit || !chartEquipment || !chartDateFrom || !chartDateTo) return;
    
    const unit = chartUnit.value;
    const equipment = chartEquipment.value;
    
    // Convert Persian dates to Gregorian
    const dateFromGregorian = chartDateFrom.getAttribute('data-gregorian') || '';
    const dateToGregorian = chartDateTo.getAttribute('data-gregorian') || '';
    
    const selectedParameters = [];
    document.querySelectorAll('#chartParameters input[type="checkbox"]:checked').forEach(cb => {
        selectedParameters.push(cb.value);
    });
    
    if (!equipment || selectedParameters.length === 0) {
        if (chartInstance) {
            chartInstance.destroy();
            chartInstance = null;
        }
        return;
    }
    
    try {
        const data = await getDataFromDB({
            unit,
            equipment,
            dateFrom: dateFromGregorian,
            dateTo: dateToGregorian
        });
        
        renderChart(data, selectedParameters);
    } catch (error) {
        console.error('Error loading chart data:', error);
        showNotification('خطا در بارگذاری داده‌های نمودار', 'error');
    }
}

function renderChart(data, selectedParameters) {
    const canvas = document.getElementById('mainChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (chartInstance) {
        chartInstance.destroy();
    }
    
    const dates = [...new Set(data.map(d => d.date))].sort();
    const datasets = [];
    
    selectedParameters.forEach((paramId, index) => {
        const parameter = APP_CONFIG.parameters.find(p => p.id === paramId);
        if (!parameter) return;
        
        const values = dates.map(date => {
            const item = data.find(d => d.date === date);
            return item?.parameters?.[paramId] || null;
        });
        
        datasets.push({
            label: parameter.name,
            data: values,
            borderColor: getParameterColor(parameter),
            backgroundColor: getParameterColor(parameter) + '20',
            borderWidth: 2,
            fill: false,
            tension: 0.1
        });
    });
    
    chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: dates.map(date => formatDate(date)),
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        font: {
                            family: 'Vazirmatn'
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'تاریخ'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'مقدار'
                    },
                    beginAtZero: true
                }
            }
        }
    });
}

// ==================== ANALYSIS FUNCTIONS ====================
async function initAnalysis() {
    updateUserDisplay();
    await loadAnalysisData();
}

async function loadAnalysisData() {
    try {
        const anomalies = await findAnomalies();
        renderAnalysisCards(anomalies);
    } catch (error) {
        console.error('Error loading analysis data:', error);
        showNotification('خطا در بارگذاری داده‌های آنالیز', 'error');
    }
}

async function findAnomalies() {
    const anomalies = [];
    const today = new Date();
    const timeRangeEnd = new Date(today);
    
    const timeRangeStart = new Date(today);
    timeRangeStart.setDate(timeRangeStart.getDate() - currentSettings.analysisTimeRange);
    
    const allData = await getDataFromDB({
        dateFrom: timeRangeStart.toISOString().split('T')[0],
        dateTo: timeRangeEnd.toISOString().split('T')[0]
    });
    
    const dataGroups = {};
    allData.forEach(item => {
        const key = `${item.unit}_${item.equipment}`;
        if (!dataGroups[key]) {
            dataGroups[key] = {};
        }
        dataGroups[key][item.date] = item.parameters;
    });
    
    for (const [groupKey, dateData] of Object.entries(dataGroups)) {
        const [unit, equipment] = groupKey.split('_');
        const dates = Object.keys(dateData).sort();
        
        if (dates.length < 2) continue;
        
        const parameters = getParametersByOrderForView();
        for (const parameter of parameters) {
            const parameterId = parameter.id;
            const values = dates.map(date => dateData[date]?.[parameterId]).filter(v => v !== undefined);
            
            if (values.length < 2) continue;
            
            const latestValue = values[values.length - 1];
            const comparisonValue = values[values.length - 2];
            
            if (comparisonValue === 0) continue;
            
            const increasePercentage = ((latestValue - comparisonValue) / comparisonValue) * 100;
            
            if (increasePercentage >= currentSettings.analysisThreshold) {
                const equipmentInfo = APP_CONFIG.equipments.find(e => e.id === equipment);
                const unitInfo = APP_CONFIG.units.find(u => u.id === unit);
                
                anomalies.push({
                    unit,
                    unitName: unitInfo?.name || unit,
                    equipment,
                    equipmentName: equipmentInfo?.name || equipment,
                    parameter: parameterId,
                    parameterName: parameter?.name || parameterId,
                    parameterIcon: parameter?.icon || 'fas fa-chart-line',
                    parameterColor: getParameterColor(parameter),
                    currentValue: latestValue,
                    previousValue: comparisonValue,
                    increasePercentage: Math.round(increasePercentage * 100) / 100,
                    increaseAmount: Math.round((latestValue - comparisonValue) * 100) / 100,
                    latestDate: dates[dates.length - 1]
                });
            }
        }
    }
    
    return anomalies.sort((a, b) => b.increasePercentage - a.increasePercentage);
}

function renderAnalysisCards(anomalies) {
    const container = document.getElementById('analysisCardsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (anomalies.length === 0) {
        container.innerHTML = `
            <div class="no-anomalies">
                <div class="no-anomalies-icon">
                    <i class="fas fa-check-circle text-success"></i>
                </div>
                <div class="no-anomalies-text">
                    <h3>هیچ افزایش غیرعادی یافت نشد</h3>
                    <p>تمام پارامترها در محدوده طبیعی قرار دارند</p>
                </div>
            </div>
        `;
        return;
    }
    
    anomalies.forEach(anomaly => {
        const card = document.createElement('div');
        card.className = 'analysis-card';
        card.innerHTML = `
            <div class="analysis-card-header">
                <div class="analysis-icon" style="background: ${anomaly.parameterColor}20; color: ${anomaly.parameterColor}">
                    <i class="${anomaly.parameterIcon}"></i>
                </div>
                <div class="analysis-info">
                    <h4>${anomaly.equipmentName}</h4>
                    <p>${anomaly.unitName}</p>
                </div>
                <div class="analysis-percentage" style="color: ${anomaly.increasePercentage > 50 ? 'var(--error-color)' : 'var(--warning-color)'}">
                    +${anomaly.increasePercentage}%
                </div>
            </div>
            <div class="analysis-parameter">
                <span>${anomaly.parameterName}</span>
                <div class="analysis-values">
                    <span class="previous-value">${anomaly.previousValue}</span>
                    <i class="fas fa-arrow-left"></i>
                    <span class="current-value">${anomaly.currentValue}</span>
                </div>
            </div>
            <div class="analysis-card-footer">
                <span class="analysis-date">${formatDate(anomaly.latestDate)}</span>
                <span class="analysis-increase">افزایش: ${anomaly.increaseAmount}</span>
            </div>
        `;
        
        container.appendChild(card);
    });
}

function refreshAnalysis() {
    showNotification('در حال به‌روزرسانی آنالیز...', 'info');
    setTimeout(() => {
        loadAnalysisData();
    }, 500);
}

// ==================== SETTINGS FUNCTIONS ====================
async function initSettings() {
    const themeSelect = document.getElementById('themeSelect');
    const primaryColor = document.getElementById('primaryColor');
    const dri1Color = document.getElementById('dri1Color');
    const dri2Color = document.getElementById('dri2Color');
    const analysisThreshold = document.getElementById('analysisThreshold');
    const analysisTimeRange = document.getElementById('analysisTimeRange');
    const analysisComparisonDays = document.getElementById('analysisComparisonDays');
    
    if (themeSelect) themeSelect.value = currentSettings.theme;
    if (primaryColor) primaryColor.value = currentSettings.primaryColor;
    if (dri1Color) dri1Color.value = currentSettings.dri1Color;
    if (dri2Color) dri2Color.value = currentSettings.dri2Color;
    if (analysisThreshold) analysisThreshold.value = currentSettings.analysisThreshold;
    if (analysisTimeRange) analysisTimeRange.value = currentSettings.analysisTimeRange;
    if (analysisComparisonDays) analysisComparisonDays.value = currentSettings.analysisComparisonDays;
    
    const thresholdDisplay = document.getElementById('thresholdDisplay');
    const timeRangeDisplay = document.getElementById('timeRangeDisplay');
    const comparisonDisplay = document.getElementById('comparisonDisplay');
    
    if (thresholdDisplay) thresholdDisplay.textContent = `${currentSettings.analysisThreshold}%`;
    if (timeRangeDisplay) timeRangeDisplay.textContent = `${currentSettings.analysisTimeRange} روز`;
    if (comparisonDisplay) comparisonDisplay.textContent = `${currentSettings.analysisComparisonDays} روز قبل`;
    
    // Initialize priority settings
    initDataEntryPriorities();
    
    // Initialize parameter order settings
    initializeParameterOrderSettings();
    
    // Initialize parameter color settings
    initializeParameterColorSettings();
    
    // Add event listeners
    if (themeSelect) {
        themeSelect.addEventListener('change', (e) => {
            currentSettings.theme = e.target.value;
            applyTheme();
            updateThemeIcon();
        });
    }
    
    if (primaryColor) {
        primaryColor.addEventListener('change', (e) => {
            currentSettings.primaryColor = e.target.value;
            applyTheme();
        });
    }
    
    if (dri1Color) {
        dri1Color.addEventListener('change', (e) => {
            currentSettings.dri1Color = e.target.value;
            applyTheme();
        });
    }
    
    if (dri2Color) {
        dri2Color.addEventListener('change', (e) => {
            currentSettings.dri2Color = e.target.value;
            applyTheme();
        });
    }
    
    if (analysisThreshold) {
        analysisThreshold.addEventListener('input', (e) => {
            currentSettings.analysisThreshold = parseFloat(e.target.value);
            if (thresholdDisplay) {
                thresholdDisplay.textContent = `${currentSettings.analysisThreshold}%`;
            }
        });
    }
    
    if (analysisTimeRange) {
        analysisTimeRange.addEventListener('input', (e) => {
            currentSettings.analysisTimeRange = parseInt(e.target.value);
            if (timeRangeDisplay) {
                timeRangeDisplay.textContent = `${currentSettings.analysisTimeRange} روز`;
            }
        });
    }
    
    if (analysisComparisonDays) {
        analysisComparisonDays.addEventListener('input', (e) => {
            currentSettings.analysisComparisonDays = parseInt(e.target.value);
            if (comparisonDisplay) {
                comparisonDisplay.textContent = `${currentSettings.analysisComparisonDays} روز قبل`;
            }
        });
    }
}

function initDataEntryPriorities() {
    initDataEntryEquipmentPriority();
    initDataEntryParameterPriority();
}

function initDataEntryEquipmentPriority() {
    const container = document.getElementById('dataEntryEquipmentPriority');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Group by units and create separate sections
    ['DRI1', 'DRI2'].forEach(unitId => {
        const unitSection = document.createElement('div');
        unitSection.className = `unit-priority-section ${unitId.toLowerCase()}`;
        
        const unitTitle = document.createElement('h4');
        unitTitle.className = 'unit-title';
        unitTitle.textContent = APP_CONFIG.units.find(u => u.id === unitId)?.name || unitId;
        unitSection.appendChild(unitTitle);
        
        const unitContainer = document.createElement('div');
        unitContainer.className = 'priority-items-container';
        
        const equipmentsByPriority = Object.entries(currentSettings.dataEntryEquipmentPriority)
            .filter(([key]) => key.includes(unitId))
            .sort(([,a], [,b]) => a - b);
        
        equipmentsByPriority.forEach(([priorityId, priority]) => {
            const equipmentId = priorityId.replace(`_${unitId}`, '');
            const equipment = APP_CONFIG.equipments.find(e => e.id === equipmentId);
            
            if (!equipment) return;
            
            const item = document.createElement('div');
            item.className = `priority-item data-entry-equipment ${unitId.toLowerCase()}`;
            item.dataset.priorityId = priorityId;
            
            item.innerHTML = `
                <div class="priority-number">${priority}</div>
                <div class="priority-content">
                    <div class="equipment-name">
                        <i class="${equipment.icon}" style="color: ${equipment.color}"></i>
                        ${equipment.name}
                    </div>
                    <div class="equipment-code">${equipment.code}</div>
                </div>
                <div class="priority-controls">
                    <button class="btn btn-sm btn-secondary" onclick="moveDataEntryPriorityUp('equipment', '${priorityId}')">
                        <i class="fas fa-arrow-up"></i>
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="moveDataEntryPriorityDown('equipment', '${priorityId}')">
                        <i class="fas fa-arrow-down"></i>
                    </button>
                </div>
            `;
            
            unitContainer.appendChild(item);
        });
        
        unitSection.appendChild(unitContainer);
        container.appendChild(unitSection);
    });
}

function initDataEntryParameterPriority() {
    const container = document.getElementById('dataEntryParameterPriority');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Parameter Mode Selector
    const modeSelector = document.createElement('div');
    modeSelector.className = 'parameter-mode-selector';
    modeSelector.id = 'dataEntryParameterMode';
    modeSelector.innerHTML = `
        <label class="form-label">حالت اولویت‌بندی ثبت داده:</label>
        <div class="mode-options">
            <div class="mode-option ${currentSettings.dataEntryParameterMode === 'default' ? 'selected' : ''}" onclick="setDataEntryParameterMode('default')">
                <input type="radio" name="dataEntryParameterMode" value="default" ${currentSettings.dataEntryParameterMode === 'default' ? 'checked' : ''}>
                <span>ترتیب پیش‌فرض (V1→GV1→H1→...)</span>
            </div>
            <div class="mode-option ${currentSettings.dataEntryParameterMode === 'velocity-first' ? 'selected' : ''}" onclick="setDataEntryParameterMode('velocity-first')">
                <input type="radio" name="dataEntryParameterMode" value="velocity-first" ${currentSettings.dataEntryParameterMode === 'velocity-first' ? 'checked' : ''}>
                <span>ابتدا سرعت، سپس شتاب</span>
            </div>
            <div class="mode-option ${currentSettings.dataEntryParameterMode === 'custom' ? 'selected' : ''}" onclick="setDataEntryParameterMode('custom')">
                <input type="radio" name="dataEntryParameterMode" value="custom" ${currentSettings.dataEntryParameterMode === 'custom' ? 'checked' : ''}>
                <span>اولویت دلخواه</span>
            </div>
        </div>
    `;
    
    container.appendChild(modeSelector);
    
    // Add priority items if custom mode
    if (currentSettings.dataEntryParameterMode === 'custom') {
        const priorityContainer = document.createElement('div');
        priorityContainer.className = 'priority-items-container';
        
        const parametersByPriority = Object.entries(currentSettings.dataEntryParameterPriority)
            .sort(([,a], [,b]) => a - b);
        
        parametersByPriority.forEach(([parameterId, priority]) => {
            const parameter = APP_CONFIG.parameters.find(p => p.id === parameterId);
            
            if (!parameter) return;
            
            const item = document.createElement('div');
            item.className = `priority-item parameter-${parameter.type}`;
            item.dataset.parameterId = parameterId;
            
            item.innerHTML = `
                <div class="priority-number">${priority}</div>
                <div class="priority-content">
                    <div class="parameter-name">
                        <i class="${parameter.icon}" style="color: ${getParameterColor(parameter)}"></i>
                        ${parameter.name}
                    </div>
                    <div class="parameter-code">${parameter.code}</div>
                </div>
                <div class="priority-controls">
                    <button class="btn btn-sm btn-secondary" onclick="moveDataEntryPriorityUp('parameter', '${parameterId}')">
                        <i class="fas fa-arrow-up"></i>
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="moveDataEntryPriorityDown('parameter', '${parameterId}')">
                        <i class="fas fa-arrow-down"></i>
                    </button>
                </div>
            `;
            
            priorityContainer.appendChild(item);
        });
        
        container.appendChild(priorityContainer);
    }
}

async function saveSettings() {
    try {
        await saveSettingsToDB(currentSettings);
        showNotification('تنظیمات با موفقیت ذخیره شد', 'success');
    } catch (error) {
        console.error('Error saving settings:', error);
        showNotification('خطا در ذخیره تنظیمات', 'error');
    }
}

function resetSettings() {
    currentSettings = {
        theme: 'light',
        primaryColor: '#2563eb',
        dri1Color: '#3b82f6',
        dri2Color: '#ef4444',
        dataEntryEquipmentPriority: {},
        dataEntryParameterPriority: {},
        dataEntryParameterMode: 'default',
        analysisThreshold: 20,
        analysisTimeRange: 7,
        analysisComparisonDays: 1,
        viewParameterOrder: {},
        parameterColors: {
            velocityConnected: '#ec4899',
            accelerationConnected: '#f59e0b',
            velocityFree: '#6366f1',
            accelerationFree: '#8b5cf6'
        }
    };
    
    initializeDefaultPriorities();
    initViewParameterOrder();
    applyTheme();
    initSettings();
    showNotification('تنظیمات به حالت اولیه بازگردانده شد', 'info');
}

// ==================== PARAMETER MODE FUNCTIONS ====================
function setDataEntryParameterMode(mode) {
    currentSettings.dataEntryParameterMode = mode;
    
    // Update UI
    document.querySelectorAll('#dataEntryParameterMode .mode-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    const selectedOption = document.querySelector(`#dataEntryParameterMode .mode-option input[value="${mode}"]`)?.parentElement;
    if (selectedOption) {
        selectedOption.classList.add('selected');
        selectedOption.querySelector('input').checked = true;
    }
    
    // Update parameter priority display
    initDataEntryParameterPriority();
    
    showNotification(`حالت اولویت‌بندی ثبت داده به "${getParameterModeLabel(mode)}" تغییر کرد`, 'info');
}

function getParameterModeLabel(mode) {
    const labels = {
        'default': 'ترتیب پیش‌فرض',
        'velocity-first': 'ابتدا سرعت، سپس شتاب',
        'custom': 'اولویت دلخواه'
    };
    return labels[mode] || mode;
}

// ==================== PRIORITY MANAGEMENT FUNCTIONS ====================
function moveDataEntryPriorityUp(type, itemId) {
    const priorityObj = type === 'equipment' ? currentSettings.dataEntryEquipmentPriority : currentSettings.dataEntryParameterPriority;
    const currentPriority = priorityObj[itemId];
    
    if (type === 'equipment') {
        // For equipment, we need to consider unit-based priorities
        const unitId = itemId.includes('_DRI1') ? 'DRI1' : 'DRI2';
        const unitItems = Object.keys(priorityObj).filter(key => key.includes(`_${unitId}`));
        const unitPriorities = unitItems.map(key => priorityObj[key]).sort((a, b) => a - b);
        const minPriorityInUnit = Math.min(...unitPriorities);
        
        if (currentPriority <= minPriorityInUnit) {
            showNotification('این تجهیز در اولویت اول این واحد قرار دارد', 'warning');
            return;
        }
        
        // Find previous priority in same unit
        const targetPriority = currentPriority - 1;
        const upperItemId = unitItems.find(key => priorityObj[key] === targetPriority);
        
        if (upperItemId) {
            priorityObj[itemId] = targetPriority;
            priorityObj[upperItemId] = currentPriority;
            initDataEntryEquipmentPriority();
            showNotification('اولویت تجهیز تغییر کرد', 'success');
        }
    } else {
        // For parameters, normal priority handling
        if (currentPriority <= 1) {
            showNotification('این پارامتر در اولویت اول قرار دارد', 'warning');
            return;
        }
        
        const upperItemId = Object.keys(priorityObj).find(key => priorityObj[key] === currentPriority - 1);
        
        if (upperItemId) {
            priorityObj[itemId] = currentPriority - 1;
            priorityObj[upperItemId] = currentPriority;
            initDataEntryParameterPriority();
            showNotification('اولویت پارامتر تغییر کرد', 'success');
        }
    }
}

function moveDataEntryPriorityDown(type, itemId) {
    const priorityObj = type === 'equipment' ? currentSettings.dataEntryEquipmentPriority : currentSettings.dataEntryParameterPriority;
    const currentPriority = priorityObj[itemId];
    
    if (type === 'equipment') {
        // For equipment, we need to consider unit-based priorities
        const unitId = itemId.includes('_DRI1') ? 'DRI1' : 'DRI2';
        const unitItems = Object.keys(priorityObj).filter(key => key.includes(`_${unitId}`));
        const unitPriorities = unitItems.map(key => priorityObj[key]).sort((a, b) => a - b);
        const maxPriorityInUnit = Math.max(...unitPriorities);
        
        if (currentPriority >= maxPriorityInUnit) {
            showNotification('این تجهیز در آخرین اولویت این واحد قرار دارد', 'warning');
            return;
        }
        
        // Find next priority in same unit
        const targetPriority = currentPriority + 1;
        const lowerItemId = unitItems.find(key => priorityObj[key] === targetPriority);
        
        if (lowerItemId) {
            priorityObj[itemId] = targetPriority;
            priorityObj[lowerItemId] = currentPriority;
            initDataEntryEquipmentPriority();
            showNotification('اولویت تجهیز تغییر کرد', 'success');
        }
    } else {
        // For parameters, normal priority handling
        const maxPriority = Math.max(...Object.values(priorityObj));
        
        if (currentPriority >= maxPriority) {
            showNotification('این پارامتر در آخرین اولویت قرار دارد', 'warning');
            return;
        }
        
        const lowerItemId = Object.keys(priorityObj).find(key => priorityObj[key] === currentPriority + 1);
        
        if (lowerItemId) {
            priorityObj[itemId] = currentPriority + 1;
            priorityObj[lowerItemId] = currentPriority;
            initDataEntryParameterPriority();
            showNotification('اولویت پارامتر تغییر کرد', 'success');
        }
    }
}

// ==================== MODAL FUNCTIONS ====================
function showModal(modalId, message) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    modal.classList.add('active');
    
    if (message) {
        const messageElements = modal.querySelectorAll('#confirmMessage');
        messageElements.forEach(element => {
            if (element) {
                element.textContent = message;
            }
        });
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    modal.classList.remove('active');
}

let confirmCallback = null;

function showConfirmModal(message, callback) {
    showModal('confirmModal', message);
    confirmCallback = callback;
}

function confirmAction() {
    if (confirmCallback) {
        confirmCallback();
        confirmCallback = null;
    }
    closeModal('confirmModal');
}

// ==================== LOGIN POPUP FUNCTIONS ====================
function showLoginPopup() {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'loginModal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3 class="modal-title">
                    <i class="fas fa-sign-in-alt"></i>
                    ورود به سیستم
                </h3>
            </div>
            <div class="modal-body">
                <div class="login-options">
                    <div class="login-option">
                        <h4>ورود به عنوان میهمان</h4>
                        <p>دسترسی محدود - بدون ذخیره اطلاعات شخصی</p>
                        <button class="btn btn-secondary btn-lg" onclick="loginAsGuest()">
                            <i class="fas fa-user"></i>
                            ورود میهمان
                        </button>
                    </div>
                    
                    <div class="login-divider">یا</div>
                    
                    <div class="login-option">
                        <h4>ورود با نام کاربری</h4>
                        <div class="form-group">
                            <label class="form-label">نام کاربری:</label>
                            <input type="text" class="form-control" id="loginUsername" 
                                   placeholder="نام خود را وارد کنید">
                        </div>
                        <div class="form-group">
                            <label class="form-label">سمت:</label>
                            <select class="form-control" id="loginRole">
                                <option value="اپراتور تجهیزات">اپراتور تجهیزات</option>
                                <option value="تکنسین">تکنسین</option>
                                <option value="مهندس">مهندس</option>
                                <option value="سرپرست">سرپرست</option>
                            </select>
                        </div>
                        <button class="btn btn-primary btn-lg" onclick="loginWithUsername()">
                            <i class="fas fa-user-check"></i>
                            ورود کاربر
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Focus on username input
    setTimeout(() => {
        const usernameInput = document.getElementById('loginUsername');
        if (usernameInput) {
            usernameInput.focus();
        }
    }, 100);
}

async function loginAsGuest() {
    currentUser = {
        name: 'کاربر میهمان',
        role: 'اپراتور تجهیزات',
        avatar: null,
        isGuest: true
    };
    
    updateUserDisplay();
    closeLoginModal();
    showNotification('به عنوان میهمان وارد شدید', 'info');
}

async function loginWithUsername() {
    const username = document.getElementById('loginUsername')?.value.trim();
    const role = document.getElementById('loginRole')?.value;
    
    if (!username) {
        showNotification('لطفاً نام کاربری را وارد کنید', 'error');
        return;
    }
    
    currentUser = {
        name: username,
        role: role,
        avatar: null,
        isGuest: false
    };
    
    try {
        await saveUserToDB(currentUser);
        updateUserDisplay();
        closeLoginModal();
        showNotification(`${username} عزیز، خوش آمدید!`, 'success');
    } catch (error) {
        console.error('Error saving user:', error);
        showNotification('خطا در ذخیره اطلاعات کاربر', 'error');
    }
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.remove();
    }
}

// ==================== INITIALIZATION ====================
async function initApp() {
    try {
        console.log('Initializing application...');
        
        // Initialize PWA features
        await registerServiceWorker();
        initPWAInstall();
        initNetworkStatus();
        
        // Initialize error handling
        handleGlobalErrors();
        
        // Initialize database
        await initDatabase();
        
        // Load settings and user data
        const savedSettings = await getSettingsFromDB();
        if (savedSettings) {
            currentSettings = { ...currentSettings, ...savedSettings };
        }
        
        const savedUser = await getUserFromDB();
        if (savedUser) {
            currentUser = savedUser;
        }
        
        // Initialize default priorities
        initializeDefaultPriorities();
        initViewParameterOrder();
        
        // Apply theme and update UI
        applyTheme();
        updateThemeIcon();
        updateUserDisplay();
        
        // Initialize sections
        initDataEntry();
        
        // Initialize Persian date pickers
        setTimeout(() => {
            initPersianDatePickers();
        }, 500);
        
        // Add event listeners
        addGlobalEventListeners();
        
        console.log('Application initialized successfully');
        
        // Show login popup if user is guest or not logged in
        setTimeout(() => {
            if (currentUser.isGuest || currentUser.name === 'کاربر میهمان') {
                showLoginPopup();
            } else {
                showNotification('برنامه با موفقیت بارگذاری شد', 'success');
            }
        }, 1000);
        
    } catch (error) {
        console.error('Error initializing application:', error);
        showNotification('خطا در راه‌اندازی برنامه', 'error');
        
        // Try to continue with basic functionality
        try {
            applyTheme();
            updateThemeIcon();
            initDataEntry();
        } catch (fallbackError) {
            console.error('Fallback initialization failed:', fallbackError);
        }
    }
}

function addGlobalEventListeners() {
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            if (e.target.id !== 'loginModal') {
                closeModal(e.target.id);
            }
        }
    }, { passive: true });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal && activeModal.id !== 'loginModal') {
                closeModal(activeModal.id);
            }
            
            const existingPicker = document.querySelector('.persian-date-picker');
            if (existingPicker) {
                existingPicker.remove();
            }
        }
    });
    
    // Enter key handler for login
    document.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const loginModal = document.getElementById('loginModal');
            if (loginModal && loginModal.classList.contains('active')) {
                const usernameInput = document.getElementById('loginUsername');
                if (usernameInput && document.activeElement === usernameInput) {
                    loginWithUsername();
                }
            }
        }
    });
    
    let windowResizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(windowResizeTimeout);
        windowResizeTimeout = setTimeout(() => {
            if (chartInstance && typeof chartInstance.resize === 'function') {
                chartInstance.resize();
            }
            
            // Re-position any open Persian date picker
            const activePicker = document.querySelector('.persian-date-picker');
            if (activePicker && window.currentInput) {
                const rect = window.currentInput.getBoundingClientRect();
                activePicker.style.top = (rect.bottom + window.scrollY + 5) + 'px';
                activePicker.style.left = (rect.left + window.scrollX) + 'px';
            }
        }, 250);
    }, { passive: true });
    
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            const onclick = tab.getAttribute('onclick');
            if (onclick) {
                const sectionMatch = onclick.match(/showSection\('([^']+)'\)/);
                if (sectionMatch) {
                    showSection(sectionMatch[1]);
                }
            }
        });
    });
}

// ==================== START APPLICATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

// Export functions for global access
window.showSection = showSection;
window.toggleTheme = toggleTheme;
window.showUserModal = showUserModal;
window.saveUser = saveUser;
window.switchDataEntryMode = switchDataEntryMode;
window.selectUnit = selectUnit;
window.selectEditUnit = selectEditUnit;
window.selectEditEquipment = selectEditEquipment;
window.selectEditParameter = selectEditParameter;
window.saveEditedData = saveEditedData;
window.cancelEdit = cancelEdit;
window.saveCurrentData = saveCurrentData;
window.resetEntry = resetEntry;
window.showModal = showModal;
window.closeModal = closeModal;
window.showConfirmModal = showConfirmModal;
window.confirmAction = confirmAction;
window.clearPreviousDaysCache = clearPreviousDaysCache;
window.resetApplicationCompletely = resetApplicationCompletely;
window.initViewData = initViewData;
window.loadViewData = loadViewData;
window.printTable = printTable;
window.initCharts = initCharts;
window.updateChart = updateChart;
window.initAnalysis = initAnalysis;
window.refreshAnalysis = refreshAnalysis;
window.initSettings = initSettings;
window.saveSettings = saveSettings;
window.resetSettings = resetSettings;
window.exportData = exportData;
window.importData = importData;
window.exportSettings = exportSettings;
window.importSettings = importSettings;
window.mergeDatabase = mergeDatabase;
window.loginAsGuest = loginAsGuest;
window.loginWithUsername = loginWithUsername;
window.closeLoginModal = closeLoginModal;

// Persian date picker functions
window.changePersianMonth = changePersianMonth;
window.changePersianMonthYear = changePersianMonthYear;
window.selectPersianDate = selectPersianDate;

// Parameter ordering functions
window.moveParameterOrder = moveParameterOrder;
window.updateParameterColor = updateParameterColor;

// Note-related functions
window.showNoteInput = showNoteInput;
window.saveNoteAndEquipment = saveNoteAndEquipment;
window.skipNoteAndSaveEquipment = skipNoteAndSaveEquipment;
window.closeEditNoteModal = closeEditNoteModal;
window.showEditEquipmentNote = showEditEquipmentNote;
window.saveEditEquipmentNote = saveEditEquipmentNote;

// Priority management functions
window.setDataEntryParameterMode = setDataEntryParameterMode;
window.moveDataEntryPriorityUp = moveDataEntryPriorityUp;
window.moveDataEntryPriorityDown = moveDataEntryPriorityDown;