# Push Each Cursor Agent Version to Its Own Repo

One branch per agent, one remote per repo. Each agent’s work lives on its own branch and pushes only to its repo.

| Agent           | Branch        | Remote  | GitHub repo (you create) |
|----------------|---------------|---------|---------------------------|
| Composer 1     | `composer1`   | `repo1` | e.g. `schools-expo-composer1` |
| Gemini 3 Flash | `gemini3flash`| `repo2` | e.g. `schools-expo-gemini3flash` |
| Agent 3        | `agent3`      | `repo3` | e.g. `schools-expo-agent3` |
| Agent 4        | `agent4`      | `repo4` | e.g. `schools-expo-agent4` |

Rename **Agent 3** / **Agent 4** and branches `agent3` / `agent4` to match your other two Cursor agents if you like.

---

## 1. Create 4 empty repos on GitHub

Create 4 repositories (e.g. https://github.com/new).  
Do **not** add README, .gitignore, or license.

Example names: `schools-expo-composer1`, `schools-expo-gemini3flash`, `schools-expo-agent3`, `schools-expo-agent4`.

---

## 2. One-time setup in your project

Run from your project folder (replace `YOUR_USERNAME` and repo names with yours):

```powershell
cd "c:\Users\wasim\Documents\schools-expo-site"
```

**Commit current work (so all branches start from the same state):**

```powershell
git add .
git commit -m "Base before agent branches"
```

**Create one branch per agent (from current `main`):**

```powershell
git branch composer1
git branch gemini3flash
git branch agent3
git branch agent4
```

**Add one remote per repo:**

```powershell
git remote add repo1 https://github.com/YOUR_USERNAME/schools-expo-composer1.git
git remote add repo2 https://github.com/YOUR_USERNAME/schools-expo-gemini3flash.git
git remote add repo3 https://github.com/YOUR_USERNAME/schools-expo-agent3.git
git remote add repo4 https://github.com/YOUR_USERNAME/schools-expo-agent4.git
```

**Push each branch to its repo (first time):**

```powershell
git push -u repo1 composer1:main
git push -u repo2 gemini3flash:main
git push -u repo3 agent3:main
git push -u repo4 agent4:main
```

Each GitHub repo will have a `main` branch with that agent’s branch content.  
(If you prefer the branch name on GitHub to match, use e.g. `git push -u repo1 composer1:composer1` and set that branch as default in GitHub.)

---

## 3. Daily workflow: which agent → which branch → which repo

- **Using Composer 1**  
  - `git checkout composer1`  
  - Do your work (and commit).  
  - `git push repo1 composer1:main`

- **Using Gemini 3 Flash**  
  - `git checkout gemini3flash`  
  - Do your work (and commit).  
  - `git push repo2 gemini3flash:main`

- **Using Agent 3**  
  - `git checkout agent3`  
  - Do your work (and commit).  
  - `git push repo3 agent3:main`

- **Using Agent 4**  
  - `git checkout agent4`  
  - Do your work (and commit).  
  - `git push repo4 agent4:main`

So: **Composer 1 → repo1, Gemini 3 Flash → repo2, etc.**

---

## 4. Push all four agent versions (after you’ve worked on each branch)

```powershell
git push repo1 composer1:main
git push repo2 gemini3flash:main
git push repo3 agent3:main
git push repo4 agent4:main
```

Or in PowerShell:

```powershell
git push repo1 composer1:main; git push repo2 gemini3flash:main; git push repo3 agent3:main; git push repo4 agent4:main
```

---

## 5. Check setup

```powershell
git branch -a
git remote -v
```

You should see branches `composer1`, `gemini3flash`, `agent3`, `agent4` and remotes `repo1`–`repo4` pointing to your four GitHub repos.
