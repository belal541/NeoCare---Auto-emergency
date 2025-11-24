// بيانات ديناميكية للنظام
const systemData = {
    sugar: {
        value: 95,
        min: 70,
        max: 140,
        unit: 'mg/dL'
    },
    pressure: {
        systolic: 120,
        diastolic: 80,
        minSystolic: 90,
        maxSystolic: 140,
        minDiastolic: 60,
        maxDiastolic: 90,
        unit: 'mmHg'
    },
    pulse: {
        value: 72,
        min: 60,
        max: 100,
        unit: 'نبضة/دقيقة'
    },
    userStatus: 'طبيعي',
    deviceStatus: 'متصل',
    lastUpdate: new Date(),
    simulationActive: false
};

// تحديث الوقت
function updateTime() {
    const now = new Date();
    systemData.lastUpdate = now;
    
    const timeElement = document.getElementById('last-update');
    if (timeElement) {
        timeElement.textContent = now.toLocaleTimeString('ar-EG');
    }
}

// تحديث قيم العلامات الحيوية
function updateVitals() {
    // تحديث قيمة السكر
    const sugarElement = document.getElementById('sugar-value');
    if (sugarElement) {
        sugarElement.textContent = systemData.sugar.value;
        
        // تحديث حالة المؤشر
        const sugarIndicator = document.querySelector('#sugar-value').closest('.vital-card').querySelector('.status-indicator');
        if (systemData.sugar.value < systemData.sugar.min || systemData.sugar.value > systemData.sugar.max) {
            sugarIndicator.classList.remove('normal');
            sugarIndicator.classList.add('danger');
        } else {
            sugarIndicator.classList.remove('danger');
            sugarIndicator.classList.add('normal');
        }
    }
    
    // تحديث قيمة الضغط
    const pressureElement = document.getElementById('pressure-value');
    if (pressureElement) {
        pressureElement.textContent = `${systemData.pressure.systolic}/${systemData.pressure.diastolic}`;
        
        // تحديث حالة المؤشر
        const pressureIndicator = document.querySelector('#pressure-value').closest('.vital-card').querySelector('.status-indicator');
        if (systemData.pressure.systolic < systemData.pressure.minSystolic || 
            systemData.pressure.systolic > systemData.pressure.maxSystolic ||
            systemData.pressure.diastolic < systemData.pressure.minDiastolic || 
            systemData.pressure.diastolic > systemData.pressure.maxDiastolic) {
            pressureIndicator.classList.remove('normal');
            pressureIndicator.classList.add('danger');
        } else {
            pressureIndicator.classList.remove('danger');
            pressureIndicator.classList.add('normal');
        }
    }
    
    // تحديث قيمة النبض
    const pulseElement = document.getElementById('pulse-value');
    if (pulseElement) {
        pulseElement.textContent = systemData.pulse.value;
        
        // تحديث حالة المؤشر
        const pulseIndicator = document.querySelector('#pulse-value').closest('.vital-card').querySelector('.status-indicator');
        if (systemData.pulse.value < systemData.pulse.min || systemData.pulse.value > systemData.pulse.max) {
            pulseIndicator.classList.remove('normal');
            pulseIndicator.classList.add('danger');
        } else {
            pulseIndicator.classList.remove('danger');
            pulseIndicator.classList.add('normal');
        }
    }
    
    // تحديث حالة المستخدم
    const userStatusElement = document.getElementById('user-status');
    if (userStatusElement) {
        userStatusElement.textContent = systemData.userStatus;
        
        // تحديث لون الحالة
        if (systemData.userStatus === 'طبيعي') {
            userStatusElement.className = 'user-status normal';
        } else if (systemData.userStatus === 'تحذير') {
            userStatusElement.className = 'user-status warning';
        } else if (systemData.userStatus === 'خطر') {
            userStatusElement.className = 'user-status danger';
        }
    }
    
    // تحديث حالة الجهاز
    const deviceStatusElement = document.getElementById('device-status');
    if (deviceStatusElement) {
        deviceStatusElement.textContent = systemData.deviceStatus;
        
        // تحديث لون الحالة
        if (systemData.deviceStatus === 'متصل') {
            deviceStatusElement.className = 'device-status connected';
        } else {
            deviceStatusElement.className = 'device-status disconnected';
        }
    }
}

// إضافة رسالة إلى سجل الطوارئ
function addLogMessage(message, type = 'info') {
    const logMessages = document.getElementById('log-messages');
    if (!logMessages) return;
    
    const messageElement = document.createElement('div');
    messageElement.className = `log-message ${type}`;
    
    const timestamp = new Date().toLocaleTimeString('ar-EG');
    messageElement.textContent = `[${timestamp}] ${message}`;
    
    logMessages.appendChild(messageElement);
    logMessages.scrollTop = logMessages.scrollHeight;
}

// محاكاة حالة طارئة
function simulateEmergency() {
    if (systemData.simulationActive) return;
    
    systemData.simulationActive = true;
    const startButton = document.getElementById('start-simulation');
    if (startButton) {
        startButton.disabled = true;
    }
    
    addLogMessage('بدء محاكاة حالة الطوارئ...', 'warning');
    
    // تغيير حالة المستخدم إلى تحذير
    setTimeout(() => {
        systemData.userStatus = 'تحذير';
        updateVitals();
        addLogMessage('تم اكتشاف انخفاض في مستوى السكر', 'warning');
        
        // تغيير قيمة السكر
        systemData.sugar.value = 65;
        updateVitals();
    }, 2000);
    
    // تغيير حالة المستخدم إلى خطر
    setTimeout(() => {
        systemData.userStatus = 'خطر';
        updateVitals();
        addLogMessage('انخفاض حاد في مستوى السكر - خطر الإغماء', 'emergency');
        
        // تغيير قيمة السكر أكثر
        systemData.sugar.value = 50;
        updateVitals();
        
        // تفعيل الجهاز
        const device = document.getElementById('device');
        if (device) {
            device.classList.add('active');
        }
    }, 4000);
    
    // إغماء الشخص
    setTimeout(() => {
        const person = document.getElementById('person');
        if (person) {
            person.classList.add('fainted');
        }
        
        addLogMessage('المستخدم فقد الوعي - تفعيل نظام الطوارئ', 'emergency');
    }, 6000);
    
    // الاتصال بالإسعاف
    setTimeout(() => {
        addLogMessage('جاري الاتصال بالإسعاف...', 'emergency');
    }, 8000);
    
    // تأكيد الاتصال
    setTimeout(() => {
        addLogMessage('تم الاتصال بالإسعاف وإرسال الموقع', 'emergency');
        
        // إعادة تعيين المحاكاة بعد فترة
        setTimeout(() => {
            resetSimulation();
        }, 5000);
    }, 10000);
}

// إعادة تعيين المحاكاة
function resetSimulation() {
    systemData.simulationActive = false;
    
    // إعادة تعيين البيانات
    systemData.sugar.value = 95;
    systemData.pressure.systolic = 120;
    systemData.pressure.diastolic = 80;
    systemData.pulse.value = 72;
    systemData.userStatus = 'طبيعي';
    
    // تحديث الواجهة
    updateVitals();
    
    // إعادة تعيين الرسوم المتحركة
    const person = document.getElementById('person');
    if (person) {
        person.classList.remove('fainted');
    }
    
    const device = document.getElementById('device');
    if (device) {
        device.classList.remove('active');
    }
    
    // تفعيل زر البدء
    const startButton = document.getElementById('start-simulation');
    if (startButton) {
        startButton.disabled = false;
    }
    
    addLogMessage('تم إعادة تعيين النظام', 'info');
}

// تهيئة النظام عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تحديث الوقت والبيانات
    updateTime();
    updateVitals();
    
    // تحديث الوقت كل ثانية
    setInterval(updateTime, 1000);
    
    // إضافة مستمعي الأحداث للأزرار
    const startButton = document.getElementById('start-simulation');
    if (startButton) {
        startButton.addEventListener('click', simulateEmergency);
    }
    
    const resetButton = document.getElementById('reset-simulation');
    if (resetButton) {
        resetButton.addEventListener('click', resetSimulation);
    }
    
    // إضافة بعض الرسومات المتحركة البسيطة للصفحة الرئيسية
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        // تحريك قيم العلامات الحيوية بشكل عشوائي بسيط
        setInterval(() => {
            if (!systemData.simulationActive) {
                // تغيير طفيف في القيم لمحاكاة التغير الطبيعي
                systemData.sugar.value += Math.floor(Math.random() * 3) - 1;
                systemData.pulse.value += Math.floor(Math.random() * 3) - 1;
                
                // التأكد من بقاء القيم في النطاق الطبيعي
                systemData.sugar.value = Math.max(systemData.sugar.min, Math.min(systemData.sugar.max, systemData.sugar.value));
                systemData.pulse.value = Math.max(systemData.pulse.min, Math.min(systemData.pulse.max, systemData.pulse.value));
                
                updateVitals();
            }
        }, 3000);
    }
});

// دوال إضافية للصفحات الجديدة

// تفعيل الأسئلة الشائعة في صفحة عن النظام
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const toggle = item.querySelector('.faq-toggle');
        
        question.addEventListener('click', () => {
            // إغلاق جميع الإجابات الأخرى
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    const otherToggle = otherItem.querySelector('.faq-toggle');
                    otherAnswer.classList.remove('active');
                    otherToggle.textContent = '+';
                }
            });
            
            // تبديل الإجابة الحالية
            answer.classList.toggle('active');
            toggle.textContent = answer.classList.contains('active') ? '−' : '+';
        });
    });
}

// معالجة نموذج الاتصال
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // جمع بيانات النموذج
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // محاكاة إرسال النموذج (في التطبيق الحقيقي، سيتم إرسال البيانات إلى الخادم)
            console.log('بيانات النموذج:', { name, email, phone, subject, message });
            
            // عرض رسالة نجاح
            alert(`شكراً لك ${name}! تم استلام رسالتك بنجاح وسنقوم بالرد عليك في أقرب وقت.`);
            
            // إعادة تعيين النموذج
            contactForm.reset();
        });
    }
}

// تفعيل زر بدء المحادثة
function initChatButton() {
    const chatButton = document.getElementById('start-chat');
    
    if (chatButton) {
        chatButton.addEventListener('click', function() {
            alert('سيتم تفعيل نظام المحادثة المباشرة قريباً. في الوقت الحالي، يمكنك الاتصال بنا على الرقم 0123456789');
        });
    }
}

// تحديث التهيئة لتنشيط الدوال الجديدة
document.addEventListener('DOMContentLoaded', function() {
    // التهيئة الأساسية (موجودة مسبقاً)
    updateTime();
    updateVitals();
    setInterval(updateTime, 1000);
    
    // إضافة مستمعي الأحداث للأزرار (موجودة مسبقاً)
    const startButton = document.getElementById('start-simulation');
    if (startButton) {
        startButton.addEventListener('click', simulateEmergency);
    }
    
    const resetButton = document.getElementById('reset-simulation');
    if (resetButton) {
        resetButton.addEventListener('click', resetSimulation);
    }
    
    // الرسومات المتحركة للصفحة الرئيسية (موجودة مسبقاً)
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        setInterval(() => {
            if (!systemData.simulationActive) {
                systemData.sugar.value += Math.floor(Math.random() * 3) - 1;
                systemData.pulse.value += Math.floor(Math.random() * 3) - 1;
                
                systemData.sugar.value = Math.max(systemData.sugar.min, Math.min(systemData.sugar.max, systemData.sugar.value));
                systemData.pulse.value = Math.max(systemData.pulse.min, Math.min(systemData.pulse.max, systemData.pulse.value));
                
                updateVitals();
            }
        }, 3000);
    }
    
    // التهيئة الجديدة للصفحات الإضافية
    initFAQ();
    initContactForm();
    initChatButton();
});