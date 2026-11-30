# Dynamic Student Portal

A three-page student portal built across the Web Application Development labs.

## Pages and files
- `index.html` - homepage with a Grid layout and the student list
- `timetable.html` - weekly timetable table
- `register.html` - registration form, admission requirements and steps
- `styles.css` - shared stylesheet (Flexbox navigation, Grid layout, form and table styles)
- `script.js` - welcome script, `Student` class, regex validation, Fetch API
- `students.json` - student data loaded with `fetch()`

## Running it
Open the folder in VS Code and use **Open with Live Server**. The student list uses `fetch()`, which does not work when `index.html` is opened directly from the file system.

## Labs covered
| Labs | What was built |
|------|----------------|
| 1-2 | Repository, HTML skeleton, homepage structure |
| 3-4 | Timetable table, registration form and lists |
| 5-6 | Shared stylesheet, Flexbox nav, Grid layout |
| 7-8 | Alerts, conditionals, loops, student list button |
| 9 | Objects and JSON loaded with the Fetch API |
| 10 | `Student` class and regex validation |
| 11 | Final review and `v1.0` tag |
