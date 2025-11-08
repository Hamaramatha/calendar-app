🗓️ Calendar App (2025–2026)

A simple and modern calendar web app inspired by Google Calendar.
Built using React, Tailwind CSS, and Day.js — with a clean, glassmorphic design and smooth navigation for years 2025 and 2026.

✨ Features

View months between Jan 2025 – Dec 2026

Next / Previous month navigation

🎯 Today button to jump back to the current month instantly

Modern frosted-glass UI with smooth transitions

🎉 Events loaded from a static JSON file

💬 Event popup modal with details (title, time, duration)

. Handles overlapping or multiple events on the same day

. Responsive layout for all screen sizes

. Tech Stack

React JS (create-react-app)

Tailwind CSS for styling

Day.js for date handling

JSON for event data

🗂️ Folder Structure
src/
 ├── components/
 │    ├── Calendar.js
 │    ├── CalendarHeader.js
 │    ├── CalendarGrid.js
 │    └── EventModal.js
 ├── data/
 │    └── events.json
 ├── App.js
 └── index.js

How to statrt- 

Clone or download the repository

Open the project folder in VS Code

Run the following commands:

npm install
npm start


App runs on
http://localhost:3000

Design Notes :

The layout takes inspiration from Google Calendar’s month view

Uses a frosted glass background for a modern look

Each event is color-coded automatically

The Today button is always visible near the month navigation arrows

🧾 Event Data

Events are stored in src/data/events.json and include a mix of:

Indian national holidays

International days

Personal & work reminders

Example:

{
  "title": "Independence Day (India)",
  "date": "2025-08-15",
  "time": "00:00",
  "duration": "Full Day"
}


Inspired by Google Calendar’s layout

Built with using React and Tailwind