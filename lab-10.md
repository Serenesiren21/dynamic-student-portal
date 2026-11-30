# Lab 10: OOP Basics and Form Validation with Regex

**Your code space for this lab:** `lab-10/` is the project as it should stand at the end of this lab. You can open it in VS Code on its own to study it.

## 1. Bring in this lab's code
Copy everything inside `lab-10/` into your `dynamic-student-portal` folder and let it replace files with the same name.

## 2. What is new in this lab
- `script.js`: `Student` class with `getSummary()`, email and name regex patterns, and the full submit validation
- `register.html`: message area for validation feedback

## 3. Test it
- Submit with valid details, an invalid email, and an empty name. Each case should show the right message.
- Click Show Registered Students on the homepage: the list now comes from `Student` objects.

## 4. Git checkpoint
```bash
git add script.js register.html
git commit -m "Add Student class and regex-based form validation"
git push
```

**Note:** You should be on `main` before starting.

Then open your repository on GitHub and refresh. Your new commit should be at the top of the history.
