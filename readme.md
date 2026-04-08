# 📝 Job Status Tracker

[![Live Demo](https://img.shields.io/badge/Live-Demo-blue?style=for-the-badge\&logo=github)](https://sohanur-rahman-coding.github.io/Job-Tracker/)

## Project Overview

Job Status Tracker is a **dynamic web application** that allows users to manage job applications by categorizing them as **Interview**, **Rejected**, or viewing **All Jobs**. The app features real-time status updates, responsive design, and interactive buttons for easy workflow management.

Live Demo: 👉 [https://sohanur-rahman-coding.github.io/Job-Tracker/](https://sohanur-rahman-coding.github.io/Job-Tracker/)

GitHub Repository: 👉 [https://github.com/sohanur-rahman-coding/Job-Tracker](https://github.com/sohanur-rahman-coding/Job-Tracker)

---

## ✨ Key Features

* **Dynamic Counters:** Tracks total jobs, interviews, and rejected applications in real time.
* **Interactive Buttons:** Toggle between `All`, `Interview`, and `Rejected` jobs.
* **Status Updates:** Click `Interview` or `Rejected` on a job card to update its status instantly.
* **Delete Functionality:** Remove any job card from the list.
* **Responsive UI:** Optimized for mobile, tablet, and desktop devices.
* **No Jobs Placeholder:** Shows a friendly message when no jobs are available in a category.

---

## 🛠️ Technology Stack

* **HTML5** for markup
* **CSS3 & Tailwind CSS** for styling
* **JavaScript (ES6+)** for DOM manipulation and logic

---

## 🔧 How It Works

1. **Counters:** The app keeps separate arrays for `interviewCount` and `rejectedCount` to manage status counts.
2. **Button Toggle:** Clicking `All`, `Interview`, or `Rejected` changes the button styles and displays the relevant jobs.
3. **Update Job Status:** Clicking `INTERVIEW` or `REJECTED` updates the job card, its status, and moves it to the respective category.
4. **Delete Job:** Clicking the trash button removes a job from all lists and updates the counters.
5. **UI Display:** Separate sections show filtered jobs based on their status.

---

## 💻 Local Installation

1. Clone the repository:

```bash
git clone https://github.com/sohanur-rahman-coding/Job-Tracker.git
```

2. Open the `index.html` file in a browser.

---

## Usage

* Click the **All**, **Interview**, or **Rejected** buttons to filter job cards.
* Click **INTERVIEW** or **REJECTED** on a job card to change its status.
* Click the **trash icon** to delete a job.
* Counters at the top dynamically update based on the changes.

---

## ⚙️ Customization

* You can add new job cards in the HTML.
* Update the CSS to match your preferred design.
* Modify JavaScript logic to add additional features like sorting or priority levels.
