# Lab 6: CSS Fundamentals and Layout: Flexbox/Grid and Git Branching

**Your code space for this lab:** `lab-06/` is the project as it should stand at the end of this lab. You can open it in VS Code on its own to study it.

## 1. Prepare Git
Run this in the VS Code terminal inside `dynamic-student-portal`:
```bash
git status
git checkout -b styling
```

## 2. Bring in this lab's code
Copy everything inside `lab-06/` into your `dynamic-student-portal` folder and let it replace files with the same name.

## 3. What is new in this lab
- `styles.css`: Flexbox navigation, mobile-first two-column Grid, hover states
- `index.html`: main area split into a section and an aside

## 4. Test it
- Nav links sit in a row.
- Above 700px wide the page has two columns. Below that it stacks.
- Use DevTools (F12) and the device toolbar to test widths, and inspect the box model of two elements.

## 5. Git checkpoint
```bash
git add styles.css index.html
git commit -m "Add Flexbox nav and Grid layout"
git push -u origin styling
git checkout main
git merge styling
git push
```

**Note:** Create the branch BEFORE copying the lab files in. `git status` should be clean first.

Then open your repository on GitHub and refresh. Your new commit should be at the top of the history.
