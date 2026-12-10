# Fast Attendance

A quick attendance app for teachers. It is one web page (`index.html`) that runs entirely in your browser and works offline once opened.

- **Home:** greeting, today's date and the number of learners in your section.
- **Learners:** add your sections and paste your list of male and female learners.
- **Roll call:** swipe each learner's card right for present, left for absent.
- **Monthly:** mark holidays and class suspensions, then print the monthly report or download it as CSV.
- **Records:** each learner's attendance by month for the school year, with print and CSV.

Several teachers can use the same device, and each teacher can keep several sections.

## Install it

Open the app's link in Chrome (Android or laptop) and tap **Install app**, or in Safari on iPhone tap **Share → Add to Home Screen**.

## Your data stays on your device

- Sections, learner names and attendance are saved only in the browser you use (its local storage). They are never sent to this repository or to any server.
- Use **Back up data** in the app's menu now and then, and keep the `.json` file on your own devices. Use **Restore from backup** to bring it back or move it to another device. Do not upload backup files here (`.gitignore` blocks them).
- This repository holds only the app's code.
