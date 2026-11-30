# Lab 5: Introduction to CSS: Styling the Homepage and Form

**Your code space for this lab:** `lab-05/` is the project as it should stand at the end of this lab. You can open it in VS Code on its own to study it.

## 1. Bring in this lab's code
Copy everything inside `lab-05/` into your `dynamic-student-portal` folder and let it replace files with the same name.

## 2. What is new in this lab
- `styles.css`: new shared stylesheet
- All three pages now link `styles.css`
- `index.html` also has one internal `<style>` block and one inline style, to demonstrate precedence

## 3. Test it
- All three pages should look consistent.
- Right-click the welcome paragraph, choose Inspect, and see which `font-size` wins. Inline beats internal, which beats external.

## 4. Git checkpoint
```bash
git add styles.css index.html timetable.html register.html
git commit -m "Add base CSS styling for homepage and form"
git push
```

Then open your repository on GitHub and refresh. Your new commit should be at the top of the history.
