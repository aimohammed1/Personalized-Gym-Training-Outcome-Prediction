// API Configuration
const API_URL = window.location.origin.includes('localhost') ? window.location.origin : 'http://localhost:5000';

// App State
let currentLang = 'en';
let uploadedData = [];

// Translation Dictionary
const translations = {
    en: {
        appTitle: 'Gym AI Predictor',
        appSubtitle: 'Predict calories burned using advanced machine learning models',
        formTitle: 'Training Parameters',
        uploadTitle: 'Upload CSV Activity',
        tableTitle: 'Activity Data',
        sectionPersonal: '👤 Personal Information',
        sectionBody: '⚖️ Body Metrics',
        sectionWorkout: '🏋️ Workout Details',
        sectionHealth: '❤️ Heart Rate & Hydration',
        labelAge: 'Age',
        labelGender: 'Gender',
        labelWeight: 'Weight (kg)',
        labelHeight: 'Height (m)',
        labelBMI: 'BMI',
        labelFat: 'Fat Percentage (%)',
        labelWorkoutType: 'Workout Type',
        labelDuration: 'Session Duration (hours)',
        labelFrequency: 'Workout Frequency (days/week)',
        labelExperience: 'Experience Level',
        labelMaxBPM: 'Max BPM',
        labelAvgBPM: 'Average BPM',
        labelRestingBPM: 'Resting BPM',
        labelWater: 'Water Intake (liters)',
        optionMale: 'Male',
        optionFemale: 'Female',
        optionCardio: 'Cardio',
        optionStrength: 'Strength',
        optionHIIT: 'HIIT',
        optionYoga: 'Yoga',
        optionBeginner: '1 - Beginner',
        optionIntermediate: '2 - Intermediate',
        optionAdvanced: '3 - Advanced',
        btnText: 'Predict Calories',
        btnUploadText: 'Process CSV Data',
        btnPredictAll: 'Predict All',
        resultTitle: 'Prediction Result',
        caloriesUnit: 'KCAL',
        resultMessage: 'Estimated calories burned based on exercise intensity and user metrics.',
        footerText: 'Made with ❤️ using Machine Learning | Random Forest Model (R² = 0.98)',
        uploadHint: 'Drag & drop your CSV file here or <span>browse</span>',
        emptyStateTitle: 'No Data to Show',
        emptyStateText: 'Enter your workout details or upload a CSV file to see AI predictions and insights.',
        apiStatusOnline: 'API Online',
        apiStatusOffline: 'API Offline'
    },
    ar: {
        appTitle: 'متنبئ الجيم الذكي',
        appSubtitle: 'توقع السعرات الحرارية المحروقة باستخدام نماذج تعلم الآلة المتقدمة',
        formTitle: 'معايير التدريب',
        uploadTitle: 'رفع ملف CSV',
        tableTitle: 'بيانات النشاط',
        sectionPersonal: '👤 المعلومات الشخصية',
        sectionBody: '⚖️ مقاييس الجسم',
        sectionWorkout: '🏋️ تفاصيل التمرين',
        sectionHealth: '❤️ نبض القلب والترطيب',
        labelAge: 'العمر',
        labelGender: 'الجنس',
        labelWeight: 'الوزن (كجم)',
        labelHeight: 'الطول (م)',
        labelBMI: 'مؤشر الكتلة',
        labelFat: 'نسبة الدهون (%)',
        labelWorkoutType: 'نوع التمرين',
        labelDuration: 'المدة (ساعات)',
        labelFrequency: 'التكرار (أيام/أسبوع)',
        labelExperience: 'مستوى الخبرة',
        labelMaxBPM: 'أقصى نبض',
        labelAvgBPM: 'متوسط النبض',
        labelRestingBPM: 'النبض وقت الراحة',
        labelWater: 'شرب الماء (لتر)',
        optionMale: 'ذكر',
        optionFemale: 'أنثى',
        optionCardio: 'كارديو',
        optionStrength: 'قوة',
        optionHIIT: 'هييت',
        optionYoga: 'يوغا',
        optionBeginner: '1 - مبتدئ',
        optionIntermediate: '2 - متوسط',
        optionAdvanced: '3 - متقدم',
        btnText: 'توقع السعرات',
        btnUploadText: 'تحويل بيانات CSV',
        btnPredictAll: 'توقع الكل',
        resultTitle: 'نتيجة التوقع',
        caloriesUnit: 'س.حرارية',
        resultMessage: 'السعرات الحرارية المحروقة المقدرة بناءً على شدة التمرين ومقاييس المستخدم.',
        footerText: 'صنع بـ ❤️ باستخدام تعلم الآلة | نموذج الغابة العشوائية (R² = 0.98)',
        uploadHint: 'اسحب ملف CSV هنا أو <span>تصفح</span>',
        emptyStateTitle: 'لا توجد بيانات',
        emptyStateText: 'أدخل تفاصيل تمرينك أو ارفع ملف CSV لمشاهدة توقعات الذكاء الاصطناعي.',
        apiStatusOnline: 'المتصل',
        apiStatusOffline: 'غير متصل'
    }
};

// --- Core UI Functions ---

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    updateLanguageUI();
}

function updateLanguageUI() {
    const lang = translations[currentLang];
    Object.keys(lang).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            if (element.tagName === 'SPAN' || element.tagName === 'P' || element.tagName === 'H1' || element.tagName === 'H2' || element.tagName === 'H3' || element.tagName === 'DIV') {
                if (key === 'btnText' || key === 'btnUploadText' || key === 'btnPredictAll' || key === 'uploadHint') {
                    // Preserving icons if any
                    const icon = element.querySelector('i');
                    element.innerHTML = (icon ? icon.outerHTML + ' ' : '') + lang[key];
                } else {
                    element.textContent = lang[key];
                }
            } else {
                element.textContent = lang[key];
            }
        }
    });
    document.getElementById('langIcon').textContent = currentLang === 'en' ? '🇸🇦' : '🇬🇧';
    document.getElementById('langText').textContent = currentLang === 'en' ? 'العربية' : 'English';
}

function switchTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

    if (tab === 'manual') {
        document.getElementById('tabManual').classList.add('active');
        document.getElementById('manualSection').classList.add('active');
    } else {
        document.getElementById('tabUpload').classList.add('active');
        document.getElementById('uploadSection').classList.add('active');
    }
}

function showToast(message, type = 'primary') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas ${type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle'}"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// --- API Integration ---

async function checkBackendStatus() {
    const statusDot = document.querySelector('.status-dot');
    const statusText = document.getElementById('apiStatusText');

    try {
        const response = await fetch(`${API_URL}/`, { method: 'GET' });
        if (response.ok) {
            statusDot.className = 'status-dot online';
            statusText.textContent = translations[currentLang].apiStatusOnline;
        } else {
            throw new Error();
        }
    } catch (e) {
        statusDot.className = 'status-dot offline';
        statusText.textContent = translations[currentLang].apiStatusOffline;
        showToast('Backend server disconnected', 'error');
    }
}

// --- Manual Prediction ---

document.getElementById('predictionForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('btnPredict');
    const originalContent = btn.innerHTML;

    btn.disabled = true;
    btn.innerHTML = '<div class="spinner"></div>';

    const formData = new FormData(e.target);
    const data = {};
    formData.forEach((value, key) => {
        data[key] = (key === 'Gender' || key === 'Workout_Type') ? value : parseFloat(value);
    });

    try {
        const response = await fetch(`${API_URL}/predict`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        if (result.success) {
            document.getElementById('caloriesValue').textContent = Math.round(result.predicted_calories).toLocaleString();
            document.getElementById('resultCard').style.display = 'block';
            document.getElementById('emptyState').style.display = 'none';
            document.getElementById('resultCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
            showToast('Prediction generated!');
        } else {
            showToast(result.error, 'error');
        }
    } catch (error) {
        showToast('Failed to connect to AI server', 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = originalContent;
    }
});

function resetForm() {
    document.getElementById('predictionForm').reset();
    calculateBMI();
    document.getElementById('resultCard').style.display = 'none';
    if (!uploadedData.length) document.getElementById('emptyState').style.display = 'flex';
    showToast('Form cleared');
}

// --- CSV Logic ---

const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('csvFile');

dropzone.onclick = () => fileInput.click();

dropzone.ondragover = (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
};

dropzone.ondragleave = () => dropzone.classList.remove('dragover');

dropzone.ondrop = (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer.files.length) {
        handleFileSelect(e.dataTransfer.files[0]);
    }
};

fileInput.onchange = (e) => {
    if (e.target.files.length) {
        handleFileSelect(e.target.files[0]);
    }
};

function handleFileSelect(file) {
    if (!file.name.endsWith('.csv')) {
        showToast('Please select a CSV file', 'error');
        return;
    }

    document.getElementById('fileName').textContent = file.name;
    document.getElementById('fileInfo').style.display = 'flex';
    document.getElementById('btnUpload').disabled = false;
    showToast(`File selected: ${file.name}`);
}

function clearFile() {
    fileInput.value = '';
    document.getElementById('fileInfo').style.display = 'none';
    document.getElementById('btnUpload').disabled = true;
}

async function handleFileUpload() {
    const file = fileInput.files[0];
    if (!file) return;

    const btn = document.getElementById('btnUpload');
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<div class="spinner"></div>';

    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await fetch(`${API_URL}/upload`, {
            method: 'POST',
            body: formData
        });

        const result = await response.json();
        if (result.success) {
            uploadedData = result.data;
            displayTable(uploadedData);
            document.getElementById('tableCard').style.display = 'block';
            document.getElementById('emptyState').style.display = 'none';
            showToast(`Loaded ${result.count} rows successfully`);
        } else {
            showToast(result.error, 'error');
        }
    } catch (e) {
        showToast('Error uploading file', 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = originalText;
    }
}

function displayTable(data) {
    const header = document.getElementById('tableHeader');
    const body = document.getElementById('tableBody');

    // Display subset of columns for readability
    const displayCols = ['Age', 'Gender', 'Workout_Type', 'Session_Duration (hours)', 'Calories_Burned'];

    header.innerHTML = displayCols.map(col => `<th>${col}</th>`).join('') + '<th>AI Prediction</th>';

    body.innerHTML = data.slice(0, 10).map((row, index) => `
        <tr>
            ${displayCols.map(col => `<td>${row[col] || '-'}</td>`).join('')}
            <td id="pred-${index}" class="prediction-cell">-</td>
        </tr>
    `).join('');

    if (data.length > 10) {
        body.innerHTML += `<tr><td colspan="${displayCols.length + 1}" style="text-align:center; color:var(--text-muted)">+ ${data.length - 10} more rows...</td></tr>`;
    }
}

async function predictAllRows() {
    if (!uploadedData.length) return;

    const btn = document.getElementById('btnPredictAll');
    btn.disabled = true;
    btn.innerHTML = '<div class="spinner"></div>';

    try {
        // Prepare batch (max 10 for UI demo)
        const batch = uploadedData.slice(0, 10);
        const response = await fetch(`${API_URL}/predict-batch`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(batch)
        });

        const result = await response.json();
        if (result.success) {
            result.predictions.forEach((pred, i) => {
                const cell = document.getElementById(`pred-${i}`);
                if (cell) cell.textContent = Math.round(pred).toLocaleString();
            });
            showToast('Batch predictions complete!');
        }
    } catch (e) {
        showToast('Batch prediction failed', 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-play"></i> Predict All';
    }
}

function clearTable() {
    uploadedData = [];
    document.getElementById('tableCard').style.display = 'none';
    if (document.getElementById('resultCard').style.display === 'none') {
        document.getElementById('emptyState').style.display = 'flex';
    }
    showToast('Table cleared');
}

// --- Helper: BMI Calculation ---
function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    if (weight && height) {
        document.getElementById('bmi').value = (weight / (height * height)).toFixed(2);
    }
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    updateLanguageUI();
    checkBackendStatus();
    calculateBMI();

    document.getElementById('weight').oninput = calculateBMI;
    document.getElementById('height').oninput = calculateBMI;

    // Refresh status every 30s
    setInterval(checkBackendStatus, 30000);
});
