# Lab 1: Web Fundamentals, Developer Tools, Git and GitHub Setup

**Your code space for this lab:** `lab-01/` is the project as it should stand at the end of this lab. You can open it in VS Code on its own to study it.

## 1. Bring in this lab's code
Create a folder named `dynamic-student-portal`, open it in VS Code (File, Open Folder), then copy `lab-01/index.html` into it.

## 2. What is new in this lab
- `index.html`: the minimal HTML skeleton

## 3. Test it
- Open any website, press F12, click the Network tab, refresh, and click one request to note its status code and headers.
- Right-click `index.html` and choose Open with Live Server.

## 4. Git checkpoint
```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git init
git add index.html
git commit -m "Initial commit: basic HTML skeleton"
git branch -M main
git remote add origin https://github.com/<your-username>/dynamic-student-portal.git
git push -u origin main
```

**Note:** Do the one-time setup in `START-HERE.md` first. Use the email address on your GitHub account.

Then open your repository on GitHub and refresh. Your new commit should be at the top of the history.
