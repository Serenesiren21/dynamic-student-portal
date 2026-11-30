# Dynamic Student Portal: Lab Kit

## What is in this kit
- `lab-01/` to `lab-11/`: one folder per lab, each holding the project exactly as it should look at the end of that lab.
- `guides/lab-01.md` to `guides/lab-11.md`: what changed in each lab, how to test it, and the Git commands from your lecturer's Git Checkpoint.

You keep ONE repository named `dynamic-student-portal` and commit at the end of each lab, as the lab manual requires. Labs 6 and 9 use a branch, then merge it back into `main`.

**Pace yourself.** GitHub records the real date of every commit. Do one lab per sitting. Lab 11 asks you to present your commit history as evidence of iterative development, and you will be asked to explain the code.

## One-time setup: link GitHub to VS Code
1. Install VS Code, the **Live Server** extension, and Git. Make a free GitHub account.
2. Check Git works in a terminal: `git --version`
3. Sign in to GitHub from VS Code: click the **Accounts** icon (bottom left), choose **Sign in with GitHub**, approve in the browser, and return to VS Code.
4. Tell Git who you are. Use the same email as your GitHub account:
```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```
5. On github.com click **New repository**. Name it `dynamic-student-portal`. Do NOT add a README, .gitignore or licence. Click **Create repository**.
6. Open your `dynamic-student-portal` folder in VS Code and open the terminal with Ctrl+` (backtick).
7. The Lab 1 guide gives the commands that connect the folder to GitHub: `git init`, `git remote add origin ...`, `git push -u origin main`. The first push opens a browser window to sign in. Approve it.
8. Confirm the link: `git remote -v` should show your GitHub address twice.

If Git asks for a password: GitHub no longer accepts your account password. Sign in through the browser window, or create a Personal Access Token (GitHub, Settings, Developer settings, Personal access tokens, with the `repo` scope) and paste it as the password.

## Commands you will use all the time
```bash
git status            # what has changed
git add <file>        # stage a file
git commit -m "..."   # save a snapshot
git push              # send commits to GitHub
git log --oneline     # list your commit history
git branch            # list branches
git checkout -b name  # create and switch to a new branch
git merge name        # merge a branch into the one you are on
```
The same actions are available as buttons in VS Code's **Source Control** panel (Ctrl+Shift+G): the plus stages a file, you type a message, click Commit, then Sync Changes.

## If something goes wrong
- `Author identity unknown`: run the two `git config` commands in step 4.
- `remote origin already exists`: `git remote set-url origin https://github.com/<your-username>/dynamic-student-portal.git`
- `src refspec main does not match any`: you have not committed yet. Run the `git add` and `git commit` lines first.
- Push rejected: run `git pull origin main --rebase`, then push again.
- The student list says it could not load: open the site with Live Server instead of double-clicking `index.html`.
