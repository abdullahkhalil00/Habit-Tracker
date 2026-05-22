const STORAGE_KEY = 'habitTrackerData';

class HabitTracker {
    constructor() {
        this.habits = [];
        this.checkmarks = {};
        this.currentWeekStart = this.getWeekStart(new Date());
        this.emptyState = document.getElementById('emptyState');
        this.trackerSection = document.getElementById('trackerSection');
        this.addHabitForm = document.getElementById('addHabitForm');
        this.habitInput = document.getElementById('habitInput');
        this.weekdayHeaders = document.getElementById('weekdayHeaders');
        this.habitsGrid = document.getElementById('habitsGrid');
        this.weekLabel = document.getElementById('weekLabel');
        this.btnPrevWeek = document.getElementById('btnPrevWeek');
        this.btnNextWeek = document.getElementById('btnNextWeek');
        this.btnToday = document.getElementById('btnToday');
        this.validateElements();
        this.loadData();
        this.render();
        this.events();
    }
    validateElements() {
        let requiredElements = {
            emptyState: this.emptyState,
            trackerSection: this.trackerSection,
            addHabitForm: this.addHabitForm,
            habitInput: this.habitInput,
            weekdayHeaders: this.weekdayHeaders,
            habitsGrid: this.habitsGrid,
            weekLabel: this.weekLabel,
            btnPrevWeek: this.btnPrevWeek,
            btnNextWeek: this.btnNextWeek,
            btnToday: this.btnToday
        };
        let missing = Object.entries(requiredElements)
            .filter(([, element]) => !element)
            .map(([id]) => `#${id}`);
        if (missing.length > 0) {
            throw new Error(`Missing required DOM elements: ${missing.join(', ')}`);
        }
    }
    loadData() {
        let saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return;
        let parsed = JSON.parse(saved);
        this.habits = parsed.habits || [];
        this.checkmarks = parsed.checkmarks || {};
    }
    saveData() {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
                habits: this.habits,
                checkmarks: this.checkmarks
            })
        );
    }
    getWeekStart(date) {
        let current = new Date(date);
        let day = current.getDay();
        let moveBack = day === 0 ? 6 : day - 1;
        current.setDate(current.getDate() - moveBack);
        current.setHours(0, 0, 0, 0);
        return current;
    }
    getWeekDates() {
        let week = [];
        for (let i = 0; i < 7; i++) {
            let day = new Date(this.currentWeekStart);
            day.setDate(day.getDate() + i);
            week.push(day);
        }
        return week;
    }
    formatDate(date) {
        let year = date.getFullYear();
        let month = String(date.getMonth() + 1).padStart(2, '0');
        let day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }
    isToday(date) {
        return this.formatDate(date) === this.formatDate(new Date());
    }
    isFuture(date) {
        let today = new Date();
        today.setHours(0, 0, 0, 0);
        return date > today;
    }
    addHabit(name) {
        if (!name.trim()) return;
        let newHabit = {
            id: Date.now().toString(),
            name: name.trim()
        };
        this.habits.push(newHabit);
        this.checkmarks[newHabit.id] = {};
        this.saveData();
        this.render();
    }

    deleteHabit(id) {
        this.habits = this.habits.filter(item => {
            return item.id !== id;
        });
        delete this.checkmarks[id];
        this.saveData();
        this.render();
    }

    toggleCheckmark(habitId, date) {
        if (this.isFuture(date)) return;
        let key = this.formatDate(date);
        if (!this.checkmarks[habitId]) {
            this.checkmarks[habitId] = {};
        }
        this.checkmarks[habitId][key] =
            !this.checkmarks[habitId][key];
        this.saveData();
        this.render();
    }

    getStreak(habitId) {
        let total = 0;
        let current = new Date();
        while (true) {
            let key = this.formatDate(current);
            if (this.checkmarks[habitId]?.[key]) {
                total++;
                current.setDate(current.getDate() - 1);
            } else {
                break;
            }
        }
        return total;
    }
    renderWeekdays() {
        this.weekdayHeaders.innerHTML = '';
        let blank = document.createElement('div');
        this.weekdayHeaders.appendChild(blank);
        let dates = this.getWeekDates();
        dates.forEach(date => {
            let item = document.createElement('div');
            item.className = 'weekday-header';
            if (this.isToday(date)) {
                item.classList.add('is-today');
            } else if (this.isFuture(date)) {
                item.classList.add('is-future');
            } else {
                item.classList.add('is-past');
            }
            let dayName = date.toLocaleDateString('en-US', {
                weekday: 'short'
            });
            item.innerHTML = `
                <div class="weekday-name">
                    ${dayName}
                </div>
                <div class="weekday-date">
                    ${date.getDate()}
                </div>
            `;
            this.weekdayHeaders.appendChild(item);
        });
    }
    renderHabits() {
        this.habitsGrid.innerHTML = '';
        let dates = this.getWeekDates();
        this.habits.forEach(habit => {
            let row = document.createElement('div');
            row.className = 'habit-row';
            let left = document.createElement('div');
            left.className = 'habit-name-cell';
            left.innerHTML = `
                <span class="habit-name">
                    ${habit.name}
                </span>

                <div class="habit-streak">
                    🔥
                    <span class="habit-streak-num">
                        ${this.getStreak(habit.id)}
                    </span>
                </div>

                <button 
                    class="btn-delete"
                    data-id="${habit.id}"
                >
                    ×
                </button>
            `;
            row.appendChild(left);
            dates.forEach(date => {
                let key = this.formatDate(date);
                let checked =
                    this.checkmarks[habit.id]?.[key];
                let disabled =
                    this.isFuture(date);
                let cell = document.createElement('div');
                cell.className = 'habit-cell';
                cell.innerHTML = `
                    <label class="habit-checkbox">
                        <input
                            type="checkbox"
                            ${checked ? 'checked' : ''}
                            ${disabled ? 'disabled' : ''}
                        >
                        <div class="habit-checkbox-visual">
                            ${checked ? '✓' : ''}
                        </div>
                    </label>
                `;
                let input = cell.querySelector('input');
                input.addEventListener('change', () => {
                    this.toggleCheckmark(habit.id, date);
                });
                row.appendChild(cell);
            });
            this.habitsGrid.appendChild(row);
        });
        let deleteButtons =
            document.querySelectorAll('.btn-delete');
        deleteButtons.forEach(button => {
            button.addEventListener('click', () => {
                let id = button.dataset.id;
                this.deleteHabit(id);
            });
        });
    }
    updateWeekLabel() {
        let start = this.currentWeekStart;
        let end = new Date(start);
        end.setDate(end.getDate() + 6);
        let startText =
            start.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
            });
        let endText =
            end.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
            });
        this.weekLabel.textContent =
            `${startText} - ${endText}`;
    }

    render() {
        let hasHabits = this.habits.length > 0;
        this.emptyState.style.display =
            hasHabits ? 'none' : 'flex';
        this.trackerSection.style.display =
            hasHabits ? 'block' : 'none';
        this.renderWeekdays();
        this.renderHabits();
        this.updateWeekLabel();
    }

    events() {
        this.addHabitForm.addEventListener('submit', e => {
            e.preventDefault();
            this.addHabit(this.habitInput.value);
            this.habitInput.value = '';
        });

        this.btnPrevWeek.addEventListener('click', () => {
            this.currentWeekStart.setDate(
                this.currentWeekStart.getDate() - 7
            );
            this.render();
        });

        this.btnNextWeek.addEventListener('click', () => {
            this.currentWeekStart.setDate(
                this.currentWeekStart.getDate() + 7
            );
            this.render();
        });

        this.btnToday.addEventListener('click', () => {
            this.currentWeekStart =
                this.getWeekStart(new Date());
            this.render();
        });
    }
}
document.addEventListener('DOMContentLoaded', () => {

    new HabitTracker();
});
