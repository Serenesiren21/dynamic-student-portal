# Lab 9: Objects, DOM Manipulation and Consuming APIs

**Your code space for this lab:** `lab-09/` is the project as it should stand at the end of this lab. You can open it in VS Code on its own to study it.

## 1. Prepare Git
Run this in the VS Code terminal inside `dynamic-student-portal`:
```bash
git checkout -b api-integration
```

## 2. Bring in this lab's code
Copy everything inside `lab-09/` into your `dynamic-student-portal` folder and let it replace files with the same name.

## 3. What is new in this lab
- `students.json`: student data
- `script.js`: array of objects replaced by a `fetch()` call, with error handling
- `index.html`: count heading and an error message area

## 4. Test it
- Use Live Server, since `fetch()` does not work from a double-clicked file.
- Click the button: the list fills and the heading shows the total.
- Temporarily rename `students.json` and click again to see the error message, then rename it back.

## 5. Git checkpoint
```bash
git add script.js students.json index.html
git commit -m "Consume student data via Fetch API/JSON"
git push -u origin api-integration
git checkout main
git merge api-integration
git push
```

**Note:** Create the branch BEFORE copying the lab files in. The file includes an `email` field now so Lab 10 needs no data change.

Then open your repository on GitHub and refresh. Your new commit should be at the top of the history.
