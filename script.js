    // School Events Calendar Application
    let currentDate = new Date();
    let currentView = 'month';
    let events = [];
    let categories = [];
    let selectedEvent = null;

    // Default events data - ALL IN 2026
    const defaultEvents = [
        {
            id: 1,
            title: "O'rta Maktab Matematika Olimpiadasi",
            category: "academic",
            date: "2026-01-25",
            time: "10:00",
            location: "Maktab 301-xona",
            grades: ["10-11"],
            description: "Viloyat bosqichi matematika olimpiadasi. Barcha 10-11 sinf o'quvchilari ishtirok etishi shart.",
            organizer: "Matematika fani o'qituvchisi",
            color: "#3b82f6",
            reminder: "60"
        },
        {
            id: 2,
            title: "Voleybol Turniri Finali",
            category: "sports",
            date: "2026-01-26",
            time: "15:00",
            location: "Maktab sport zali",
            grades: ["all-school"],
            description: "Maktab voleybol turnirining final o'yini. Barcha tomoshabinlar taklif etiladi.",
            organizer: "Jismoniy tarbiya o'qituvchisi",
            color: "#10b981",
            reminder: "30"
        },
        {
            id: 3,
            title: "'Yosh Ijodkorlar' Tanlovi",
            category: "cultural",
            date: "2026-01-28",
            time: "14:00",
            location: "Maktab akt zal",
            grades: ["1-4", "5-9"],
            description: "Respublika ijodiy tanlovining maktab bosqichi. She'r, qo'shiq va raqs yo'nalishlari.",
            organizer: "Madaniyat o'qituvchisi",
            color: "#f59e0b",
            reminder: "1440"
        },
        {
            id: 4,
            title: "4-chorak Ota-onalar Majlisi",
            category: "meetings",
            date: "2026-01-30",
            time: "16:00",
            location: "Har bir sinf xonasi",
            grades: ["all-school"],
            description: "4-chorak natijalari haqida ota-onalar bilan muhokama. Barcha ota-onalar ishtirok etishi shart.",
            organizer: "Sinflar rahbarlari",
            color: "#8b5cf6",
            reminder: "1440"
        },
        {
            id: 5,
            title: "Mustaqillik Kuni",
            category: "holidays",
            date: "2026-02-01",
            time: "09:00",
            location: "Maktab maydoni",
            grades: ["all-school"],
            description: "Mustaqillik kuni munosabati bilan bayram tadbiri. Barcha o'quvchilar va o'qituvchilar ishtirok etadi.",
            organizer: "Maktab ma'muriyati",
            color: "#ef4444",
            reminder: "none"
        },
        {
            id: 6,
            title: "Fizika Imtihoni",
            category: "exams",
            date: "2026-02-05",
            time: "09:00",
            location: "Sinflar xonalari",
            grades: ["10-11"],
            description: "4-chorak fizika fanidan yakuniy imtihon. 10-11 sinf o'quvchilari uchun.",
            organizer: "Fizika fani o'qituvchisi",
            color: "#6366f1",
            reminder: "30"
        },
        {
            id: 7,
            title: "Kitob Ko'rgazmasi",
            category: "academic",
            date: "2026-01-28",
            time: "11:00",
            location: "Maktab kutubxonasi",
            grades: ["all-school"],
            description: "Yangi kelgan kitoblarning ko'rgazmasi. Barcha sinflar uchun.",
            organizer: "Kutubxona mutaxassisi",
            color: "#3b82f6",
            reminder: "none"
        },
        {
            id: 8,
            title: "Futbol Musobaqasi",
            category: "sports",
            date: "2026-02-10",
            time: "14:00",
            location: "Maktab stadioni",
            grades: ["5-9", "10-11"],
            description: "Sinflar o'rtasida futbol musobaqasi. 5-11 sinflar ishtirok etadi.",
            organizer: "Jismoniy tarbiya o'qituvchisi",
            color: "#10b981",
            reminder: "60"
        },
        {
            id: 9,
            title: "Ingliz Tili Kuni",
            category: "academic",
            date: "2026-02-02",
            time: "13:00",
            location: "Maktab akt zal",
            grades: ["5-9", "10-11"],
            description: "Ingliz tili haftaligi doirasida o'tkaziladigan tadbir.",
            organizer: "Ingliz tili o'qituvchisi",
            color: "#3b82f6",
            reminder: "none"
        },
        {
            id: 10,
            title: "O'qituvchilar Kengashi",
            category: "meetings",
            date: "2026-02-06",
            time: "15:00",
            location: "Direktor kabineti",
            grades: ["teachers"],
            description: "Oylik o'qituvchilar kengashi majlisi.",
            organizer: "Maktab direktori",
            color: "#8b5cf6",
            reminder: "1440"
        }
    ];

    // Default categories
    const defaultCategories = [
        { id: 1, name: "academic", displayName: "O'quv", color: "#3b82f6", icon: "fa-book", count: 3 },
        { id: 2, name: "sports", displayName: "Sport", color: "#10b981", icon: "fa-futbol", count: 2 },
        { id: 3, name: "cultural", displayName: "Madaniy", color: "#f59e0b", icon: "fa-music", count: 1 },
        { id: 4, name: "meetings", displayName: "Majlislar", color: "#8b5cf6", icon: "fa-users", count: 2 },
        { id: 5, name: "holidays", displayName: "Bayramlar", color: "#ef4444", icon: "fa-gift", count: 1 },
        { id: 6, name: "exams", displayName: "Imtihonlar", color: "#6366f1", icon: "fa-graduation-cap", count: 1 }
    ];

    // Initialize the application
    function initApp() {
        // Set current date to 2026-01-25
        currentDate = new Date();
        
        // Load data from localStorage or use defaults
        loadData();
        
        // Initialize date picker
        initDatePicker();
        
        // Set current date display
        updateDateDisplay();
        
        // Load calendar
        loadCalendar();
        
        // Load categories
        loadCategories();
        
        // Load upcoming events
        loadUpcomingEvents();
        
        // Update statistics
        updateStatistics();
        
        // Set interval to update time
        setInterval(updateDateDisplay, 60000);
    }

    // Load data from localStorage
    function loadData() {
        // Load events
        const savedEvents = localStorage.getItem('schoolEvents');
        if (savedEvents) {
            events = JSON.parse(savedEvents);
        } else {
            events = [...defaultEvents];
            saveEvents();
        }
        
        // Load categories
        const savedCategories = localStorage.getItem('eventCategories');
        if (savedCategories) {
            categories = JSON.parse(savedCategories);
        } else {
            categories = [...defaultCategories];
            saveCategories();
        }
    }

    // Save events to localStorage
    function saveEvents() {
        localStorage.setItem('schoolEvents', JSON.stringify(events));
    }

    // Save categories to localStorage
    function saveCategories() {
        localStorage.setItem('eventCategories', JSON.stringify(categories));
    }

    // Initialize date picker
    function initDatePicker() {
        const datePicker = document.querySelector('.datepicker');
        if (datePicker) {
            flatpickr('.datepicker', {
                dateFormat: "Y-m-d",
                locale: "uz",
                minDate: "2026-01-01",
                defaultDate: currentDate,
                onChange: function(selectedDates, dateStr) {
                    document.getElementById('eventDate').value = dateStr;
                }
            });
        }
    }

    // Update date display
    function updateDateDisplay() {
        const now = new Date();
        
        // Uzbek month names
        const uzbekMonths = [
            'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
            'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'
        ];
        
        const month = uzbekMonths[currentDate.getMonth()];
        const year = currentDate.getFullYear();
        document.getElementById('currentMonthYear').textContent = `${month}, ${year}`;
        
        // Current date display
        const day = now.getDate().toString().padStart(2, '0');
        const currentMonth = uzbekMonths[now.getMonth()];
        const currentYear = now.getFullYear();
        document.getElementById('currentDate').textContent = `${day} ${currentMonth}, ${currentYear}`;
    }

    // Switch between views
    function showView(viewName, event) {
        // Hide all views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });
        
        // Remove active class from all nav items
        document.querySelectorAll('.navbar ul li a').forEach(link => {
            link.classList.remove('active');
        });
        
        // Show selected view
        const viewElement = document.getElementById(`${viewName}View`);
        if (viewElement) {
            viewElement.classList.add('active');
        }
        
        // Add active class to clicked nav item
        if (event && event.currentTarget) {
            event.currentTarget.classList.add('active');
        }
        
        // Update view-specific content
        switch(viewName) {
            case 'calendar':
                loadCalendar();
                break;
            case 'events':
                loadEventsList();
                break;
            case 'categories':
                loadCategories();
                break;
            case 'stats':
                updateStatistics();
                break;
            case 'addEvent':
                resetEventForm();
                break;
        }
    }

    // Reset event form
    function resetEventForm() {
        const form = document.getElementById('addEventForm');
        if (form) {
            form.reset();
            form.onsubmit = addNewEvent;
            const saveBtn = form.querySelector('.btn-save');
            if (saveBtn) {
                saveBtn.innerHTML = '<i class="fas fa-save"></i> Tadbirni Saqlash';
            }
            
            document.getElementById('eventTime').value = "10:00";
            document.getElementById('eventDate').value = currentDate.toISOString().split('T')[0];
            document.getElementById('eventColor').value = "#3b82f6";
            document.getElementById('eventOrganizer').value = "Maktab ma'muriyati";
            
            const gradesSelect = document.getElementById('eventGrades');
            if (gradesSelect) {
                Array.from(gradesSelect.options).forEach(option => {
                    option.selected = option.value === "all-school";
                });
            }
        }
    }

    // Change calendar view
    function changeCalendarView(view, event) {
        currentView = view;
        
        document.querySelectorAll('.btn-view').forEach(btn => {
            btn.classList.remove('active');
        });
        if (event && event.currentTarget) {
            event.currentTarget.classList.add('active');
        }
        
        loadCalendar();
    }

    // Go to today (2026-01-25)
    function goToToday() {
        currentDate = new Date();
        loadCalendar();
        updateDateDisplay();
    }

    // Change month
    function changeMonth(delta) {
        currentDate.setMonth(currentDate.getMonth() + delta);
        loadCalendar();
        updateDateDisplay();
    }

    // Load calendar
    function loadCalendar() {
        const calendarGrid = document.getElementById('calendarGrid');
        if (!calendarGrid) return;
        
        calendarGrid.innerHTML = '';
        
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const firstDayIndex = (firstDay.getDay() + 6) % 7; 
        const daysInMonth = lastDay.getDate();
        
        const prevMonthLastDay = new Date(year, month, 0).getDate();
        
        const today = new Date();
        const isToday = (day) => {
            return day === today.getDate() &&
                month === today.getMonth() &&
                year === today.getFullYear();
        };
        
        let dayCount = 0;
        
        for (let i = firstDayIndex - 1; i >= 0; i--) {
            const day = document.createElement('div');
            day.className = 'calendar-day other-month';
            day.innerHTML = `<div class="day-number">${prevMonthLastDay - i}</div>`;
            calendarGrid.appendChild(day);
            dayCount++;
        }
        
        for (let i = 1; i <= daysInMonth; i++) {
            const day = document.createElement('div');
            day.className = `calendar-day ${isToday(i) ? 'today' : ''}`;
            
            const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${i.toString().padStart(2, '0')}`;
            const dayEvents = getEventsForDate(dateStr);
            const displayEvents = dayEvents.slice(0, 2);
            const hasMoreEvents = dayEvents.length > 2;
            
            let eventsHTML = '';
            displayEvents.forEach(event => {
                const categoryColor = getCategoryColor(event.category);
                eventsHTML += `
                    <div class="day-event" style="background: ${categoryColor}" 
                        onclick="openEventModal(${event.id})" title="${event.title}">
                        ${event.time} - ${event.title}
                    </div>
                `;
            });
            
            if (hasMoreEvents) {
                eventsHTML += `<div class="event-more" onclick="showDayEvents('${dateStr}')">+${dayEvents.length - 2} boshqa</div>`;
            }
            
            day.innerHTML = `
                <div class="day-number">${i}</div>
                <div class="day-events">${eventsHTML}</div>
            `;
            
            calendarGrid.appendChild(day);
            dayCount++;
        }
        
        let nextMonthDay = 1;
        while (dayCount < 42) {
            const day = document.createElement('div');
            day.className = 'calendar-day other-month';
            day.innerHTML = `<div class="day-number">${nextMonthDay}</div>`;
            calendarGrid.appendChild(day);
            nextMonthDay++;
            dayCount++;
        }
    }

    // Get events for specific date
    function getEventsForDate(dateStr) {
        const categoryFilter = document.getElementById('categoryFilter')?.value || 'all';
        const gradeFilter = document.getElementById('gradeFilter')?.value || 'all';
        
        return events.filter(event => {
            if (event.date !== dateStr) return false;
            if (categoryFilter !== 'all' && event.category !== categoryFilter) return false;
            if (gradeFilter !== 'all') {
                if (gradeFilter === 'teachers' && !event.grades.includes('teachers')) return false;if (gradeFilter !== 'all') {
    if (gradeFilter === 'teachers' && !event.grades.includes('teachers')) return false;
    if (!event.grades.includes(gradeFilter) && !event.grades.includes('all-school')) return false;
}

            }
            return true;
        }).sort((a, b) => {
                const [ah, am] = a.time.split(':').map(Number);
                const [bh, bm] = b.time.split(':').map(Number);
                return ah - bh || am - bm;
            });

    }

    // Get category color
    function getCategoryColor(category) {
        const categoryObj = categories.find(cat => cat.name === category);
        return categoryObj ? categoryObj.color : '#3b82f6';
    }

    // Get category display name
    function getCategoryDisplayName(category) {
        const categoryObj = categories.find(cat => cat.name === category);
        return categoryObj ? categoryObj.displayName : category;
    }

    // Show all events for a day
    function showDayEvents(dateStr) {
        const dayEvents = getEventsForDate(dateStr);
        const date = new Date(dateStr);
        const day = date.getDate();
        const month = date.toLocaleString('uz-UZ', { month: 'long' });
        const year = date.getFullYear();
        
        let eventsHTML = '';
        dayEvents.forEach(event => {
            eventsHTML += `
                <div class="event-list-item">
                    <div class="event-date">
                        <span class="day">${event.time}</span>
                    </div>
                    <div class="event-info">
                        <h3>${event.title}</h3>
                        <p><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                        <p><i class="fas fa-users"></i> ${getGradesText(event.grades)}</p>
                    </div>
                    <div class="event-actions">
                        <button class="btn-action btn-edit" onclick="openEventModal(${event.id})">
                            <i class="fas fa-eye"></i> Ko'rish
                        </button>
                    </div>
                </div>
            `;
        });
        
        const modalContent = `
            <div class="modal-content" style="max-width: 600px;">
                <div class="modal-header">
                    <h2><i class="fas fa-calendar-day"></i> ${day} ${month}, ${year} - Tadbirlar</h2>
                    <button class="close-modal" onclick="closeModal()">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="events-list-view">
                        ${eventsHTML || '<p>Bu kunda tadbirlar mavjud emas</p>'}
                    </div>
                </div>
            </div>
        `;
        
        openModal(modalContent);
    }

    // Get grades as text
    function getGradesText(grades) {
        const gradeNames = {
            '1-4': '1-4 Sinflar',
            '5-9': '5-9 Sinflar',
            '10-11': '10-11 Sinflar',
            'teachers': 'O\'qituvchilar',
            'all-school': 'Barcha Maktab'
        };
        
        if (grades.includes('all-school')) return 'Barcha Maktab';
        return grades.map(grade => gradeNames[grade]).join(', ');
    }

    // Filter events
    function filterEvents() {
        loadCalendar();
    }

    // Load events list view
    function loadEventsList() {
        const eventsList = document.getElementById('eventsListView');
        if (!eventsList) return;
        
        eventsList.innerHTML = '';
        
        const sortedEvents = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
        
        if (sortedEvents.length === 0) {
            eventsList.innerHTML = '<p class="no-data">Hozircha tadbirlar mavjud emas</p>';
            return;
        }
        
        sortedEvents.forEach(event => {
            const date = new Date(event.date);
            const day = date.getDate().toString().padStart(2, '0');
            const month = date.toLocaleString('uz-UZ', { month: 'short' });
            
            const eventItem = document.createElement('div');
            eventItem.className = 'event-list-item';
            eventItem.style.borderLeftColor = getCategoryColor(event.category);
            
            eventItem.innerHTML = `
                <div class="event-date">
                    <span class="day">${day}</span>
                    <span class="month">${month}</span>
                </div>
                <div class="event-info">
                    <h3>${event.title}</h3>
                    <p><i class="fas fa-clock"></i> ${event.time} | <i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                    <p><i class="fas fa-users"></i> ${getGradesText(event.grades)} | <i class="fas fa-user-tie"></i> ${event.organizer}</p>
                </div>
                <div class="event-actions">
                    <button class="btn-action btn-edit" onclick="openEventModal(${event.id})">
                        <i class="fas fa-edit"></i> Tahrirlash
                    </button>
                    <button class="btn-action btn-delete" onclick="deleteEventFromList(${event.id})">
                        <i class="fas fa-trash"></i> O'chirish
                    </button>
                </div>
            `;
            
            eventsList.appendChild(eventItem);
        });
    }

    // Search events in list view
    function searchEventsList() {
        const searchTerm = document.getElementById('searchEvents').value.toLowerCase();
        const eventItems = document.querySelectorAll('.event-list-item');
        
        eventItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    }

    // Add new event
    function addNewEvent(e) {
        e.preventDefault();
        
        const title = document.getElementById('eventTitle').value;
        const category = document.getElementById('eventCategory').value;
        const date = document.getElementById('eventDate').value;
        const time = document.getElementById('eventTime').value;
        const location = document.getElementById('eventLocation').value;
        const gradesSelect = document.getElementById('eventGrades');
        const grades = Array.from(gradesSelect.selectedOptions).map(opt => opt.value);
        const description = document.getElementById('eventDescription').value;
        const organizer = document.getElementById('eventOrganizer').value;
        const color = document.getElementById('eventColor').value;
        const reminder = document.getElementById('eventReminder').value;
        
        if (!title.trim()) {
            alert('Iltimos, tadbir nomini kiriting!');
            return;
        }
        
        if (!date) {
            alert('Iltimos, sanani tanlang!');
            return;
        }
        
        if (!time) {
            alert('Iltimos, vaqtni tanlang!');
            return;
        }
        
        if (!location.trim()) {
            alert('Iltimos, manzilni kiriting!');
            return;
        }
        
        if (grades.length === 0) {
            alert('Iltimos, kamida bitta sinfni tanlang!');
            return;
        }
        
        if (!organizer.trim()) {
            alert('Iltimos, tashkilotchini kiriting!');
            return;
        }
        
        const newId = events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1;
        
        const newEvent = {
            id: newId,
            title: title.trim(),
            category: category,
            date: date,
            time: time,
            location: location.trim(),
            grades: grades,
            description: description.trim(),
            organizer: organizer.trim(),
            color: color,
            reminder: reminder
        };
        
        events.push(newEvent);
        saveEvents();
        
        updateCategoryCount(category, 1);
        
        resetEventForm();
        
        showNotification('Tadbir muvaffaqiyatli qo\'shildi!');
        
        loadCalendar();
        loadEventsList();
        loadUpcomingEvents();
        updateStatistics();
        
        showView('calendar');
    }

    // Open event modal
    function openEventModal(eventId) {
        const event = events.find(e => e.id === eventId);
        if (!event) return;
        
        selectedEvent = event;
        
        const date = new Date(event.date);
        const day = date.getDate().toString().padStart(2, '0');
        const month = date.toLocaleString('uz-UZ', { month: 'long' });
        const year = date.getFullYear();
        
        const modal = document.getElementById('eventModal');
        if (!modal) {
            console.error('Event modal element not found!');
            return;
        }
        
        document.getElementById('modalEventTitle').textContent = event.title;
        document.getElementById('modalEventCategory').textContent = getCategoryDisplayName(event.category);
        document.getElementById('modalEventDate').textContent = `${day} ${month}, ${year}`;
        document.getElementById('modalEventTime').textContent = event.time;
        document.getElementById('modalEventLocation').textContent = event.location;
        document.getElementById('modalEventGrades').textContent = getGradesText(event.grades);
        document.getElementById('modalEventOrganizer').textContent = event.organizer;
        document.getElementById('modalEventDescription').textContent = event.description || "Tavsif mavjud emas";
        
        const header = document.getElementById('eventModalHeader');
        if (header) {
            header.style.background = `linear-gradient(135deg, ${event.color}, ${darkenColor(event.color, 20)})`;
        }
        
        modal.style.display = 'flex';
    }

    // Close event modal
    function closeEventModal() {
        document.getElementById('eventModal').style.display = 'none';
        selectedEvent = null;
    }

    // Darken color
    function darkenColor(color, percent) {
        try {
            const num = parseInt(color.replace("#", ""), 16);
            const amt = Math.round(2.55 * percent);
            const R = (num >> 16) - amt;
            const G = (num >> 8 & 0x00FF) - amt;
            const B = (num & 0x0000FF) - amt;
            
            return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
                        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
                        (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
        } catch {
            return color;
        }
    }

    // Edit event
    function editEvent() {
        if (!selectedEvent) return;
        
        document.getElementById('eventTitle').value = selectedEvent.title;
        document.getElementById('eventCategory').value = selectedEvent.category;
        document.getElementById('eventDate').value = selectedEvent.date;
        document.getElementById('eventTime').value = selectedEvent.time;
        document.getElementById('eventLocation').value = selectedEvent.location;
        
        const gradesSelect = document.getElementById('eventGrades');
        Array.from(gradesSelect.options).forEach(option => {
            option.selected = selectedEvent.grades.includes(option.value);
        });
        
        document.getElementById('eventDescription').value = selectedEvent.description || '';
        document.getElementById('eventOrganizer').value = selectedEvent.organizer;
        document.getElementById('eventColor').value = selectedEvent.color;
        document.getElementById('eventReminder').value = selectedEvent.reminder;
        
        const form = document.getElementById('addEventForm');
        form.onsubmit = function(e) {
            e.preventDefault();
            updateEvent();
        };
        
        const saveBtn = form.querySelector('.btn-save');
        if (saveBtn) {
            saveBtn.innerHTML = '<i class="fas fa-save"></i> Tadbirni Yangilash';
        }
        
        showView('addEvent');
        
        closeEventModal();
    }

    // Update event
    function updateEvent() {
        if (!selectedEvent) return;
        
        const oldCategory = selectedEvent.category;
        
        selectedEvent.title = document.getElementById('eventTitle').value;
        selectedEvent.category = document.getElementById('eventCategory').value;
        selectedEvent.date = document.getElementById('eventDate').value;
        selectedEvent.time = document.getElementById('eventTime').value;
        selectedEvent.location = document.getElementById('eventLocation').value;
        selectedEvent.grades = Array.from(document.getElementById('eventGrades').selectedOptions).map(opt => opt.value);
        selectedEvent.description = document.getElementById('eventDescription').value;
        selectedEvent.organizer = document.getElementById('eventOrganizer').value;
        selectedEvent.color = document.getElementById('eventColor').value;
        selectedEvent.reminder = document.getElementById('eventReminder').value;
        
        saveEvents();
        
        if (oldCategory !== selectedEvent.category) {
            updateCategoryCount(oldCategory, -1);
            updateCategoryCount(selectedEvent.category, 1);
        }
        
        resetEventForm();
        
        showNotification('Tadbir muvaffaqiyatli yangilandi!');
        
        loadCalendar();
        loadEventsList();
        loadUpcomingEvents();
        updateStatistics();
        
        showView('calendar');
    }

    // Delete event
    function deleteEvent() {
        if (!selectedEvent || !confirm('Bu tadbirni o\'chirishni istaysizmi?')) return;
        
        const eventIndex = events.findIndex(e => e.id === selectedEvent.id);
        if (eventIndex !== -1) {
            updateCategoryCount(selectedEvent.category, -1);
            
            events.splice(eventIndex, 1);
            saveEvents();
            
            showNotification('Tadbir muvaffaqiyatli o\'chirildi!');
            
            closeEventModal();
            
            loadCalendar();
            loadEventsList();
            updateStatistics();
            loadUpcomingEvents();
        }
    }

    // Delete event from list
    function deleteEventFromList(eventId) {
        const event = events.find(e => e.id === eventId);
        if (!event || !confirm('Bu tadbirni o\'chirishni istaysizmi?')) return;
        
        updateCategoryCount(event.category, -1);
        
        events = events.filter(e => e.id !== eventId);
        saveEvents();
        
        showNotification('Tadbir muvaffaqiyatli o\'chirildi!');
        
        loadEventsList();
        loadCalendar();
        updateStatistics();
        loadUpcomingEvents();
    }

    // Update category count
    function updateCategoryCount(category, delta) {
        const categoryIndex = categories.findIndex(cat => cat.name === category);
        
        if (categoryIndex !== -1) {
            categories[categoryIndex].count += delta;
            if (categories[categoryIndex].count < 0) {
                categories[categoryIndex].count = 0;
            }
            saveCategories();
            loadCategories();
        }
    }

    // Set reminder
    function setReminder() {
        if (!selectedEvent || selectedEvent.reminder === 'none') {
            alert('Bu tadbir uchun eslatma o\'rnatilmagan!');
            return;
        }
        
        const minutes = parseInt(selectedEvent.reminder);
        const eventDate = new Date(`${selectedEvent.date}T${selectedEvent.time}`);
        const reminderTime = new Date(eventDate.getTime() - minutes * 60000);
        
        if ('Notification' in window && Notification.permission === 'granted') {
            const timeUntilReminder = reminderTime.getTime() - Date.now();
            if (timeUntilReminder > 0) {
                setTimeout(() => {
                    new Notification('Tadbir Eslatmasi', {
                        body: `${selectedEvent.title}\nVaqt: ${selectedEvent.time}\nManzil: ${selectedEvent.location}`,
                        icon: '/favicon.ico'
                    });
                }, timeUntilReminder);
                
                showNotification('Eslatma muvaffaqiyatli o\'rnatildi!');
            } else {
                alert('Bu tadbir uchun eslatma vaqti o\'tib bo\'lgan!');
            }
        } else if ('Notification' in window && Notification.permission !== 'denied') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    setReminder();
                }
            });
        }
    }

    // Load categories
    function loadCategories() {
        const categoriesGrid = document.getElementById('categoriesGrid');
        if (!categoriesGrid) return;
        
        categoriesGrid.innerHTML = '';
        
        if (categories.length === 0) {
            categoriesGrid.innerHTML = '<p class="no-data">Kategoriyalar mavjud emas</p>';
            return;
        }
        
        categories.forEach(category => {
            const categoryCard = document.createElement('div');
            categoryCard.className = 'category-card';
            categoryCard.style.borderTopColor = category.color;
            
            categoryCard.innerHTML = `
                <div class="category-icon" style="color: ${category.color};">
                    <i class="fas ${category.icon}"></i>
                </div>
                <h3>${category.displayName}</h3>
                <p class="category-count">${category.count} ta tadbir</p>
                <div class="category-actions">
                    <button class="btn-action btn-edit" onclick="editCategory(${category.id})">
                        <i class="fas fa-edit"></i> Tahrirlash
                    </button>
                    <button class="btn-action btn-delete" onclick="deleteCategory(${category.id})">
                        <i class="fas fa-trash"></i> O'chirish
                    </button>
                </div>
            `;
            
            categoriesGrid.appendChild(categoryCard);
        });
    }

    // Open add category modal
    function openAddCategoryModal() {
        document.getElementById('categoryModal').style.display = 'flex';
    }

    // Close category modal
    function closeCategoryModal() {
        document.getElementById('categoryModal').style.display = 'none';
        document.getElementById('addCategoryForm').reset();
    }

    // Add category
    function addCategory(e) {
        e.preventDefault();
        
        const name = document.getElementById('categoryName').value;
        const color = document.getElementById('categoryColor').value;
        const icon = document.getElementById('categoryIcon').value;
        
        const internalName = name.toLowerCase().replace(/\s+/g, '-');
        
        const newCategory = {
            id: categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1,
            name: internalName,
            displayName: name,
            color,
            icon,
            count: 0
        };
        
        categories.push(newCategory);
        saveCategories();
        
        closeCategoryModal();
        loadCategories();
        showNotification('Kategoriya muvaffaqiyatli qo\'shildi!');
    }

    // Edit category
    function editCategory(categoryId) {
        const category = categories.find(c => c.id === categoryId);
        if (!category) return;
        
        document.getElementById('categoryName').value = category.displayName;
        document.getElementById('categoryColor').value = category.color;
        document.getElementById('categoryIcon').value = category.icon;
        
        document.getElementById('addCategoryForm').onsubmit = function(e) {
            e.preventDefault();
            updateCategory(categoryId);
        };
        
        document.getElementById('addCategoryForm').querySelector('.btn-save').innerHTML = 
            '<i class="fas fa-save"></i> Kategoriyani Yangilash';
        
        openAddCategoryModal();
    }

    // Update category
    function updateCategory(categoryId) {
        const categoryIndex = categories.findIndex(c => c.id === categoryId);
        if (categoryIndex === -1) return;
        
        const name = document.getElementById('categoryName').value;
        const internalName = name.toLowerCase().replace(/\s+/g, '-');
        
        categories[categoryIndex].displayName = name;
        categories[categoryIndex].name = internalName;
        categories[categoryIndex].color = document.getElementById('categoryColor').value;
        categories[categoryIndex].icon = document.getElementById('categoryIcon').value;
        
        saveCategories();
        
        closeCategoryModal();
        loadCategories();
        showNotification('Kategoriya muvaffaqiyatli yangilandi!');
    }

    // Delete category
    function deleteCategory(categoryId) {
        const category = categories.find(c => c.id === categoryId);
        if (!category || !confirm('Bu kategoriyani o\'chirishni istaysizmi?')) return;
        
        const hasEvents = events.some(event => event.category === category.name);
        if (hasEvents) {
            alert('Bu kategoriyada tadbirlar mavjud. Avval tadbirlarni o\'chiring yoki boshqa kategoriyaga o\'tkazing!');
            return;
        }
        
        categories = categories.filter(c => c.id !== categoryId);
        saveCategories();
        
        loadCategories();
        showNotification('Kategoriya muvaffaqiyatli o\'chirildi!');
    }

    // Update statistics
    function updateStatistics() {
        if (!document.getElementById('statsView')?.classList.contains('active')) return;
        
        const totalEvents = events.length;
        document.getElementById('totalEvents').textContent = totalEvents;
        
        // Today's events
        const today = new Date('2026-01-25').toISOString().split('T')[0];
        const todayEvents = events.filter(e => e.date === today).length;
        document.getElementById('todayEvents').textContent = todayEvents;
        
        // Top category
        const categoryCounts = {};
        events.forEach(event => {
            categoryCounts[event.category] = (categoryCounts[event.category] || 0) + 1;
        });
        
        let topCategory = '-';
        let topCount = 0;
        Object.entries(categoryCounts).forEach(([category, count]) => {
            if (count > topCount) {
                topCount = count;
                topCategory = getCategoryDisplayName(category);
            }
        });
        
        document.getElementById('topCategory').textContent = topCategory;
        document.getElementById('topCategoryCount').textContent = `${topCount} ta tadbir`;
        
        // Upcoming events (next 7 days from current date)
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);
        const upcoming = events.filter(e => {
            const eventDate = new Date(e.date);
            const todayDate = new Date();
            return eventDate >= todayDate && eventDate <= nextWeek;
        }).length;
        document.getElementById('upcomingEvents').textContent = upcoming;
        
        // Update charts
        updateCharts();
    }

    // Update charts
    function updateCharts() {
        // Category distribution chart
        const categoryChart = document.getElementById('categoryChart');
        if (!categoryChart) return;
        
        categoryChart.innerHTML = '';
        
        const categoryCounts = {};
        events.forEach(event => {
            categoryCounts[event.category] = (categoryCounts[event.category] || 0) + 1;
        });
        
        const categoriesList = Object.keys(categoryCounts);
        const maxCount = Math.max(...Object.values(categoryCounts), 1);
        
        categoriesList.forEach(category => {
            const count = categoryCounts[category];
            const height = (count / maxCount) * 200;
            const color = getCategoryColor(category);
            
            const bar = document.createElement('div');
            bar.className = 'chart-bar';
            bar.style.height = `${height}px`;
            bar.style.background = `linear-gradient(to top, ${color}, ${darkenColor(color, 20)})`;
            bar.innerHTML = `<span>${getCategoryDisplayName(category)}</span>`;
            bar.title = `${getCategoryDisplayName(category)}: ${count} ta`;
            
            categoryChart.appendChild(bar);
        });
        
        // Monthly events chart
        const monthlyChart = document.getElementById('monthlyChart');
        if (!monthlyChart) return;
        
        monthlyChart.innerHTML = '';
        
        const monthCounts = {};
        const currentYear = 2026;
        events.forEach(event => {
            const eventYear = new Date(event.date).getFullYear();
            if (eventYear === currentYear) {
                const month = event.date.substring(5, 7); // MM
                monthCounts[month] = (monthCounts[month] || 0) + 1;
            }
        });
        
        // Fill all months
        const allMonths = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
        const monthNames = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
        
        const maxMonthCount = Math.max(...Object.values(monthCounts), 1);
        
        allMonths.forEach((month, index) => {
            const count = monthCounts[month] || 0;
            const height = (count / maxMonthCount) * 200;
            
            const bar = document.createElement('div');
            bar.className = 'chart-bar';
            bar.style.height = `${height}px`;
            bar.innerHTML = `<span>${monthNames[index]}</span>`;
            bar.title = `${monthNames[index]}: ${count} ta`;
            
            monthlyChart.appendChild(bar);
        });
    }

    // Load upcoming events panel
    function loadUpcomingEvents() {
        const panelContent = document.getElementById('upcomingPanelContent');
        if (!panelContent) return;
        
        const today = new Date().toISOString().split('T')[0];
        const nextWeek = new Date(today);
        nextWeek.setDate(nextWeek.getDate() + 7);
        
        const todayDate = stripTime(new Date());
        const nextWeekDate = stripTime(new Date());
        nextWeekDate.setDate(nextWeekDate.getDate() + 7);

        const upcomingEvents = events
            .map(e => ({
                ...e,
                _date: stripTime(new Date(e.date))
            }))
            .filter(e => e._date >= todayDate && e._date <= nextWeekDate)
            .sort((a, b) => {
                if (a._date - b._date !== 0) return a._date - b._date;
                return a.time.localeCompare(b.time);
            });


        
        let eventsHTML = '';
        
        if (upcomingEvents.length === 0) {
            eventsHTML = '<div class="upcoming-event"><p>Yaqin keladigan tadbirlar yo\'q</p></div>';
        } else {
            upcomingEvents.slice(0, 5).forEach(event => {
                const date = new Date(event.date);
                const day = date.getDate().toString().padStart(2, '0');
                const month = date.toLocaleString('uz-UZ', { month: 'short' });
                
                eventsHTML += `
                    <div class="upcoming-event" onclick="openEventModal(${event.id})">
                        <div class="upcoming-time">
                            <i class="far fa-calendar"></i> ${day} ${month} • ${event.time}
                        </div>
                        <h4>${event.title}</h4>
                        <div class="upcoming-location">
                            <i class="fas fa-map-marker-alt"></i> ${event.location}
                        </div>
                    </div>
                `;
            });
        }
        
        panelContent.innerHTML = eventsHTML;
    }

    // Toggle upcoming panel
    function toggleUpcomingPanel() {
        const panel = document.querySelector('.upcoming-panel');
        panel.classList.toggle('collapsed');
        
        const toggleBtn = document.querySelector('.panel-toggle i');
        if (panel.classList.contains('collapsed')) {
            toggleBtn.classList.remove('fa-chevron-down');
            toggleBtn.classList.add('fa-chevron-up');
        } else {
            toggleBtn.classList.remove('fa-chevron-up');
            toggleBtn.classList.add('fa-chevron-down');
        }
    }

    // Export calendar
    function exportCalendar() {
        const calendarData = {
            events: events,
            categories: categories,
            exportedAt: new Date().toISOString()
        };
        
        const dataStr = JSON.stringify(calendarData, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `maktab_tadbirlari_${new Date().toISOString().split('T')[0]}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        showNotification('Kalendar muvaffaqiyatli eksport qilindi!');
    }

    // Open modal (generic)
    function openModal(content) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'flex';
        modal.innerHTML = content;
        modal.onclick = function(e) {
            if (e.target === this) closeModal();
        };
        
        document.body.appendChild(modal);
    }

    // Close modal (generic)
    function closeModal() {
        const modal = document.querySelector('.modal');
        if (modal) {
            modal.remove();
        }
    }

    // Show notification
    function showNotification(message) {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(16, 185, 129, 0.4);
            z-index: 3000;
            animation: slideInRight 0.3s, fadeOut 0.3s 2.7s;
            font-weight: 600;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }

    // Add CSS for notifications
    const notificationStyles = document.createElement('style');
    notificationStyles.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes fadeOut {
            from {
                opacity: 1;
            }
            to {
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(notificationStyles);

    // Close modals when clicking outside
    window.onclick = function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
        
        if (event.target.classList.contains('notification')) {
            event.target.remove();
        }
    };

    // Initialize app when page loads
    window.onload = initApp;