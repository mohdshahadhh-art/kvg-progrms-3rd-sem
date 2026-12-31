const GIT_PROGRAMS = [
  {
    id: "git-1",
    category: "git",
    categoryLabel: "Git Lab",
    number: "Git 1",
    title: "Setting Up and Basic Commands",
    lang: "git",
    filename: "git_program1.sh",
    description: "1. Initialize a new Git repository in a directory. Create a new file, add it to the staging area, and commit the changes with an appropriate commit message.",
    steps: [
      { label: "Create directory and enter it", code: "mkdir exp1_basic_repo\ncd exp1_basic_repo" },
      { label: "Initialize a new Git repository", code: "git init" },
      { label: "Create a new file", code: "touch sample.txt" },
      { label: "Add file to staging area", code: "git add sample.txt" },
      { label: "Commit staged changes", code: "git commit -m \"Initial commit: Add sample.txt\"" },
      { label: "Verify status and commit log", code: "git status\ngit log --oneline" }
    ],
    code: `# 1. Create directory and enter it
mkdir exp1_basic_repo
cd exp1_basic_repo

# 2. Initialize a new Git repository
git init

# 3. Create a new file
touch sample.txt

# 4. Add file to staging area (use 'git add .' for all files)
git add sample.txt

# 5. Commit staged changes
git commit -m "Initial commit: Add sample.txt"

# 6. Verify status and commit log
git status
git log --oneline`
  },
  {
    id: "git-2",
    category: "git",
    categoryLabel: "Git Lab",
    number: "Git 2",
    title: "Create, Switch & Merge Branches",
    lang: "git",
    filename: "git_program2.sh",
    description: "2. Create a new branch named “feature-branch.” Switch to the “master” branch. Merge the “feature-branch” into “master.”",
    steps: [
      { label: "Setup workspace and initialize repo", code: "mkdir exp2_branching\ncd exp2_branching\ngit init" },
      { label: "Create initial commit on master", code: "git checkout -B master\necho \"Initial content on master\" > main_file.txt\ngit add main_file.txt\ngit commit -m \"Initial commit on master\"" },
      { label: "Create feature-branch", code: "git branch feature-branch" },
      { label: "Switch to feature-branch and commit", code: "git checkout feature-branch\necho \"New feature content\" > feature.txt\ngit add feature.txt\ngit commit -m \"Add feature.txt in feature-branch\"" },
      { label: "Switch back to master", code: "git checkout master" },
      { label: "Merge feature-branch into master", code: "git merge feature-branch" },
      { label: "Verify merge history", code: "git log --oneline --graph\nls" }
    ],
    code: `# 1. Setup workspace and initialize repo
mkdir exp2_branching
cd exp2_branching
git init

# 2. Create initial commit on master
git checkout -B master
echo "Initial content on master" > main_file.txt
git add main_file.txt
git commit -m "Initial commit on master"

# 3. Create feature-branch
git branch feature-branch

# 4. Switch to feature-branch and commit
git checkout feature-branch
echo "New feature content" > feature.txt
git add feature.txt
git commit -m "Add feature.txt in feature-branch"

# 5. Switch back to master
git checkout master

# 6. Merge feature-branch into master
git merge feature-branch

# 7. Verify merge history
git log --oneline --graph
ls`
  },
  {
    id: "git-3",
    category: "git",
    categoryLabel: "Git Lab",
    number: "Git 3",
    title: "Stash Changes, Switch & Reapply",
    lang: "git",
    filename: "git_program3.sh",
    description: "3. Write the commands to stash your changes, switch branches, and then apply the stashed changes.",
    steps: [
      { label: "Setup workspace and initialize repo", code: "mkdir exp3_stashing\ncd exp3_stashing\ngit init" },
      { label: "Create initial commit and bugfix-branch", code: "git checkout -B master\necho \"Base code for application\" > app.txt\ngit add app.txt\ngit commit -m \"Base commit: Add app.txt\"\ngit branch bugfix-branch" },
      { label: "Modify file (uncommitted work)", code: "echo \"Work-in-progress draft code...\" >> app.txt\ngit status" },
      { label: "Stash uncommitted changes", code: "git stash" },
      { label: "Switch to bugfix-branch", code: "git checkout bugfix-branch" },
      { label: "Switch back to master", code: "git checkout master" },
      { label: "Apply stashed changes", code: "git stash apply" },
      { label: "Verify restored changes", code: "git status\ncat app.txt" }
    ],
    code: `# 1. Setup workspace and initialize repo
mkdir exp3_stashing
cd exp3_stashing
git init

# 2. Create initial commit and bugfix-branch
git checkout -B master
echo "Base code for application" > app.txt
git add app.txt
git commit -m "Base commit: Add app.txt"
git branch bugfix-branch

# 3. Modify file (uncommitted work)
echo "Work-in-progress draft code..." >> app.txt
git status

# 4. Stash uncommitted changes
git stash

# 5. Switch to bugfix-branch
git checkout bugfix-branch

# 6. Switch back to master
git checkout master

# 7. Apply stashed changes (or use 'git stash pop')
git stash apply

# 8. Verify restored changes
git status
cat app.txt`
  },
  {
    id: "git-4",
    category: "git",
    categoryLabel: "Git Lab",
    number: "Git 4",
    title: "Clone a Remote Repository",
    lang: "git",
    filename: "git_program4.sh",
    description: "4. Clone a remote Git repository to your local machine (includes offline local bare-repo simulation).",
    steps: [
      { label: "Create workspace directory", code: "mkdir exp4_cloning\ncd exp4_cloning" },
      { label: "Clone remote repository via HTTPS", code: "git clone https://github.com/octocat/Hello-World.git" },
      { label: "Enter cloned repository", code: "cd Hello-World" },
      { label: "Verify remote connection", code: "git remote -v" },
      { label: "Check commit history", code: "git log --oneline -5" },
      { label: "Offline alternative: bare remote simulation", code: "mkdir exp4_local_remote\ncd exp4_local_remote\ngit init --bare central_remote.git\ngit clone central_remote.git local_copy\ncd local_copy\ngit remote -v" }
    ],
    code: `# 1. Create workspace directory
mkdir exp4_cloning
cd exp4_cloning

# 2. Clone remote repository via HTTPS
git clone https://github.com/octocat/Hello-World.git

# 3. Enter cloned repository
cd Hello-World

# 4. Verify remote connection
git remote -v

# 5. Check commit history
git log --oneline -5

# --- Alternative: Offline Local Remote Simulation ---
mkdir exp4_local_remote
cd exp4_local_remote
git init --bare central_remote.git
git clone central_remote.git local_copy
cd local_copy
git remote -v`
  },
  {
    id: "git-5",
    category: "git",
    categoryLabel: "Git Lab",
    number: "Git 5",
    title: "Fetch and Rebase from Remote",
    lang: "git",
    filename: "git_program5.sh",
    description: "5. Fetch the latest changes from a remote repository and rebase your local branch onto the updated remote branch.",
    steps: [
      { label: "Create simulated central bare remote", code: "mkdir exp5_fetch_rebase\ncd exp5_fetch_rebase\ngit init --bare central_remote.git" },
      { label: "Clone teammate repo and push initial commit", code: "git clone central_remote.git teammate_clone\ncd teammate_clone\ngit checkout -B master\necho \"Initial shared content\" > shared.txt\ngit add shared.txt\ngit commit -m \"Initial commit on master\"\ngit push origin master\ncd .." },
      { label: "Clone local repo and make local commit", code: "git clone central_remote.git my_local_repo\ncd my_local_repo\necho \"My personal local work\" >> local_work.txt\ngit add local_work.txt\ngit commit -m \"Local commit: Add local_work.txt\"" },
      { label: "Simulate teammate pushing upstream update", code: "cd ../teammate_clone\necho \"Teammate update from upstream\" >> remote_update.txt\ngit add remote_update.txt\ngit commit -m \"Upstream commit: Add remote_update.txt\"\ngit push origin master\ncd ../my_local_repo" },
      { label: "Fetch latest remote changes", code: "git fetch origin" },
      { label: "Rebase local branch onto origin/master", code: "git rebase origin/master" },
      { label: "Verify rebased history", code: "git log --oneline --graph" }
    ],
    code: `# 1. Create simulated central bare remote
mkdir exp5_fetch_rebase
cd exp5_fetch_rebase
git init --bare central_remote.git

# 2. Clone teammate repo and push initial commit
git clone central_remote.git teammate_clone
cd teammate_clone
git checkout -B master
echo "Initial shared content" > shared.txt
git add shared.txt
git commit -m "Initial commit on master"
git push origin master
cd ..

# 3. Clone local repo and make local commit
git clone central_remote.git my_local_repo
cd my_local_repo
echo "My personal local work" >> local_work.txt
git add local_work.txt
git commit -m "Local commit: Add local_work.txt"

# 4. Simulate teammate pushing upstream update
cd ../teammate_clone
echo "Teammate update from upstream" >> remote_update.txt
git add remote_update.txt
git commit -m "Upstream commit: Add remote_update.txt"
git push origin master
cd ../my_local_repo

# 5. Fetch latest remote changes
git fetch origin

# 6. Rebase local branch onto origin/master
git rebase origin/master

# 7. Verify rebased history
git log --oneline --graph`
  },
  {
    id: "git-6",
    category: "git",
    categoryLabel: "Git Lab",
    number: "Git 6",
    title: "Merge with Custom Commit Message",
    lang: "git",
    filename: "git_program6.sh",
    description: "6. Write the command to merge “feature-branch” into “master” while providing a custom commit message for the merge.",
    steps: [
      { label: "Setup workspace and initialize repo", code: "mkdir exp6_merge_custom_msg\ncd exp6_merge_custom_msg\ngit init" },
      { label: "Create initial commit on master", code: "git checkout -B master\necho \"Project baseline structure\" > index.html\ngit add index.html\ngit commit -m \"Initial commit: Set up project structure\"" },
      { label: "Create and switch to feature-branch", code: "git checkout -b feature-branch" },
      { label: "Add and commit changes on feature-branch", code: "echo \"Adding user authentication module\" > auth.js\ngit add auth.js\ngit commit -m \"Feat: Add authentication module\"" },
      { label: "Switch back to master", code: "git checkout master" },
      { label: "Merge with custom commit message", code: "git merge feature-branch --no-ff -m \"Merge branch 'feature-branch' into master: Integrated auth module\"" },
      { label: "Verify custom merge commit", code: "git log --oneline --graph -n 3" }
    ],
    code: `# 1. Setup workspace and initialize repo
mkdir exp6_merge_custom_msg
cd exp6_merge_custom_msg
git init

# 2. Create initial commit on master
git checkout -B master
echo "Project baseline structure" > index.html
git add index.html
git commit -m "Initial commit: Set up project structure"

# 3. Create and switch to feature-branch
git checkout -b feature-branch

# 4. Add and commit changes on feature-branch
echo "Adding user authentication module" > auth.js
git add auth.js
git commit -m "Feat: Add authentication module"

# 5. Switch back to master
git checkout master

# 6. Merge with custom commit message
git merge feature-branch --no-ff -m "Merge branch 'feature-branch' into master: Integrated auth module"

# 7. Verify custom merge commit
git log --oneline --graph -n 3`
  },
  {
    id: "git-7",
    category: "git",
    categoryLabel: "Git Lab",
    number: "Git 7",
    title: "Create a Lightweight Git Tag",
    lang: "git",
    filename: "git_program7.sh",
    description: "7. Write the command to create a lightweight Git tag named “v1.0” for a commit in your local repository.",
    steps: [
      { label: "Setup workspace and initialize repo", code: "mkdir exp7_git_tags\ncd exp7_git_tags\ngit init" },
      { label: "Create initial commit on master", code: "git checkout -B master\necho \"Release ready source code\" > app.py\ngit add app.py\ngit commit -m \"feat: complete initial release version\"" },
      { label: "Create lightweight tag v1.0", code: "git tag v1.0" },
      { label: "List tags to verify", code: "git tag" },
      { label: "Inspect tagged commit", code: "git show v1.0" },
      { label: "Verify tag in commit log", code: "git log --oneline --decorate -n 1" }
    ],
    code: `# 1. Setup workspace and initialize repo
mkdir exp7_git_tags
cd exp7_git_tags
git init

# 2. Create initial commit on master
git checkout -B master
echo "Release ready source code" > app.py
git add app.py
git commit -m "feat: complete initial release version"

# 3. Create lightweight tag v1.0
git tag v1.0

# 4. List tags to verify
git tag

# 5. Inspect tagged commit
git show v1.0

# 6. Verify tag in commit log
git log --oneline --decorate -n 1`
  },
  {
    id: "git-8",
    category: "git",
    categoryLabel: "Git Lab",
    number: "Git 8",
    title: "Cherry-Pick a Range of Commits",
    lang: "git",
    filename: "git_program8.sh",
    description: "8. Write the command to cherry-pick a range of commits from “source-branch” to the current branch.",
    steps: [
      { label: "Setup workspace and initialize repo", code: "mkdir exp8_cherry_pick\ncd exp8_cherry_pick\ngit init" },
      { label: "Create base commit on master", code: "git checkout -B master\necho \"Initial baseline system\" > base.txt\ngit add base.txt\ngit commit -m \"Initial commit on master\"" },
      { label: "Create and switch to source-branch", code: "git checkout -b source-branch" },
      { label: "Add three commits on source-branch", code: "echo \"Feature part 1\" > part1.txt\ngit add part1.txt\ngit commit -m \"Feat: Add part 1\"\n\necho \"Feature part 2\" > part2.txt\ngit add part2.txt\ngit commit -m \"Feat: Add part 2\"\n\necho \"Feature part 3\" > part3.txt\ngit add part3.txt\ngit commit -m \"Feat: Add part 3\"" },
      { label: "View commit IDs on source-branch", code: "git log --oneline" },
      { label: "Switch back to master", code: "git checkout master" },
      { label: "Cherry-pick range of commits", code: "git cherry-pick <start-commit-id>^..<end-commit-id>" },
      { label: "Verify cherry-picked commits", code: "git log --oneline --graph\nls" }
    ],
    code: `# 1. Setup workspace and initialize repo
mkdir exp8_cherry_pick
cd exp8_cherry_pick
git init

# 2. Create base commit on master
git checkout -B master
echo "Initial baseline system" > base.txt
git add base.txt
git commit -m "Initial commit on master"

# 3. Create and switch to source-branch
git checkout -b source-branch

# 4. Add three commits on source-branch
echo "Feature part 1" > part1.txt
git add part1.txt
git commit -m "Feat: Add part 1"

echo "Feature part 2" > part2.txt
git add part2.txt
git commit -m "Feat: Add part 2"

echo "Feature part 3" > part3.txt
git add part3.txt
git commit -m "Feat: Add part 3"

# 5. View commit IDs on source-branch
git log --oneline

# 6. Switch back to master
git checkout master

# 7. Cherry-pick range (or 'git cherry-pick master..source-branch')
git cherry-pick <start-commit-id>^..<end-commit-id>

# 8. Verify cherry-picked commits
git log --oneline --graph
ls`
  },
  {
    id: "git-9",
    category: "git",
    categoryLabel: "Git Lab",
    number: "Git 9",
    title: "View Specific Commit Details",
    lang: "git",
    filename: "git_program9.sh",
    description: "9. Given a commit ID, view the details of that specific commit, including author, date, and commit message.",
    steps: [
      { label: "Setup workspace and initialize repo", code: "mkdir exp9_view_commit\ncd exp9_view_commit\ngit init" },
      { label: "Configure local author details", code: "git config user.name \"Student Author\"\ngit config user.email \"student@example.com\"" },
      { label: "Create a sample commit", code: "echo \"Important project configuration data\" > config.json\ngit add config.json\ngit commit -m \"feat(config): add primary system configuration file\"" },
      { label: "Get the commit ID", code: "git log --oneline" },
      { label: "View full details of the commit", code: "git show <commit-id>" },
      { label: "View metadata only (no diff)", code: "git show -s <commit-id>" }
    ],
    code: `# 1. Setup workspace and initialize repo
mkdir exp9_view_commit
cd exp9_view_commit
git init

# 2. Configure local author details
git config user.name "Student Author"
git config user.email "student@example.com"

# 3. Create a sample commit
echo "Important project configuration data" > config.json
git add config.json
git commit -m "feat(config): add primary system configuration file"

# 4. Get the commit ID
git log --oneline

# 5. View full details of the commit
git show <commit-id>

# 6. View metadata only (no diff)
git show -s <commit-id>`
  },
  {
    id: "git-10",
    category: "git",
    categoryLabel: "Git Lab",
    number: "Git 10",
    title: "Filter Commits by Author & Date",
    lang: "git",
    filename: "git_program10.sh",
    description: "10. Display all commits made by author “JohnDoe” between January 1, 2025 and December 31, 2025.",
    steps: [
      { label: "Setup workspace and initialize repo", code: "mkdir exp10_filter_history\ncd exp10_filter_history\ngit init" },
      { label: "Create sample commits (Git Bash / Linux / macOS)", code: "GIT_AUTHOR_NAME=\"JohnDoe\" GIT_AUTHOR_EMAIL=\"johndoe@example.com\" \\\nGIT_AUTHOR_DATE=\"2024-06-15T10:00:00\" GIT_COMMITTER_DATE=\"2024-06-15T10:00:00\" \\\ngit commit --allow-empty -m \"JohnDoe commit in 2024\"\n\nGIT_AUTHOR_NAME=\"JohnDoe\" GIT_AUTHOR_EMAIL=\"johndoe@example.com\" \\\nGIT_AUTHOR_DATE=\"2025-03-20T11:00:00\" GIT_COMMITTER_DATE=\"2025-03-20T11:00:00\" \\\ngit commit --allow-empty -m \"JohnDoe commit in March 2025\"\n\nGIT_AUTHOR_NAME=\"AliceSmith\" GIT_AUTHOR_EMAIL=\"alice@example.com\" \\\nGIT_AUTHOR_DATE=\"2025-07-10T14:30:00\" GIT_COMMITTER_DATE=\"2025-07-10T14:30:00\" \\\ngit commit --allow-empty -m \"Alice commit in July 2025\"\n\nGIT_AUTHOR_NAME=\"JohnDoe\" GIT_AUTHOR_EMAIL=\"johndoe@example.com\" \\\nGIT_AUTHOR_DATE=\"2025-11-05T09:15:00\" GIT_COMMITTER_DATE=\"2025-11-05T09:15:00\" \\\ngit commit --allow-empty -m \"JohnDoe commit in November 2025\"" },
      { label: "Display commits by JohnDoe in 2025", code: "git log --author=\"JohnDoe\" --since=\"2025-01-01\" --until=\"2025-12-31\"" },
      { label: "Display in single-line format", code: "git log --author=\"JohnDoe\" --since=\"2025-01-01\" --until=\"2025-12-31\" --pretty=format:\"%h - %an (%ad): %s\" --date=short" }
    ],
    code: `# 1. Setup workspace and initialize repo
mkdir exp10_filter_history
cd exp10_filter_history
git init

# 2. Create sample commits with authors & dates (Git Bash / Linux / macOS)
GIT_AUTHOR_NAME="JohnDoe" GIT_AUTHOR_EMAIL="johndoe@example.com" \\
GIT_AUTHOR_DATE="2024-06-15T10:00:00" GIT_COMMITTER_DATE="2024-06-15T10:00:00" \\
git commit --allow-empty -m "JohnDoe commit in 2024"

GIT_AUTHOR_NAME="JohnDoe" GIT_AUTHOR_EMAIL="johndoe@example.com" \\
GIT_AUTHOR_DATE="2025-03-20T11:00:00" GIT_COMMITTER_DATE="2025-03-20T11:00:00" \\
git commit --allow-empty -m "JohnDoe commit in March 2025"

GIT_AUTHOR_NAME="AliceSmith" GIT_AUTHOR_EMAIL="alice@example.com" \\
GIT_AUTHOR_DATE="2025-07-10T14:30:00" GIT_COMMITTER_DATE="2025-07-10T14:30:00" \\
git commit --allow-empty -m "Alice commit in July 2025"

GIT_AUTHOR_NAME="JohnDoe" GIT_AUTHOR_EMAIL="johndoe@example.com" \\
GIT_AUTHOR_DATE="2025-11-05T09:15:00" GIT_COMMITTER_DATE="2025-11-05T09:15:00" \\
git commit --allow-empty -m "JohnDoe commit in November 2025"

# 3. Display commits by JohnDoe in 2025
git log --author="JohnDoe" --since="2025-01-01" --until="2025-12-31"

# 4. Display in single-line format
git log --author="JohnDoe" --since="2025-01-01" --until="2025-12-31" --pretty=format:"%h - %an (%ad): %s" --date=short`
  },
  {
    id: "git-11",
    category: "git",
    categoryLabel: "Git Lab",
    number: "Git 11",
    title: "Display Last Five Commits",
    lang: "git",
    filename: "git_program11.sh",
    description: "11. Write the command to display the last five commits in the repository’s history.",
    steps: [
      { label: "Setup workspace and initialize repo", code: "mkdir exp11_last_commits\ncd exp11_last_commits\ngit init" },
      { label: "Create 7 sample commits", code: "for i in {1..7}; do\n  echo \"Log entry $i\" > \"file_$i.txt\"\n  git add \"file_$i.txt\"\n  git commit -m \"Commit number $i: Add file_$i.txt\"\ndone" },
      { label: "Display last 5 commits (full details)", code: "git log -n 5" },
      { label: "Display last 5 commits (one-line format)", code: "git log --oneline -5" }
    ],
    code: `# 1. Setup workspace and initialize repo
mkdir exp11_last_commits
cd exp11_last_commits
git init

# 2. Create 7 sample commits
for i in {1..7}; do
  echo "Log entry $i" > "file_$i.txt"
  git add "file_$i.txt"
  git commit -m "Commit number $i: Add file_$i.txt"
done

# 3. Display last 5 commits (full details)
git log -n 5

# 4. Display last 5 commits (one-line format)
git log --oneline -5`
  },
  {
    id: "git-12",
    category: "git",
    categoryLabel: "Git Lab",
    number: "Git 12",
    title: "Undo a Commit with git revert",
    lang: "git",
    filename: "git_program12.sh",
    description: "12. Write the command to undo the changes introduced by the commit with the ID “abc123”.",
    steps: [
      { label: "Setup workspace and initialize repo", code: "mkdir exp12_revert_commit\ncd exp12_revert_commit\ngit init" },
      { label: "Create stable base commit", code: "echo \"Stable production code\" > app.js\ngit add app.js\ngit commit -m \"feat: stable production code\"" },
      { label: "Introduce faulty commit", code: "echo \"Unwanted buggy line\" >> app.js\ngit add app.js\ngit commit -m \"fix: faulty bug patch\"" },
      { label: "Add subsequent unrelated commit", code: "echo \"Subsequent unrelated feature\" > feature.js\ngit add feature.js\ngit commit -m \"feat: add unrelated feature\"" },
      { label: "Find commit hash to undo", code: "git log --oneline" },
      { label: "Undo changes using git revert", code: "git revert abc123" },
      { label: "Verify revert commit and file contents", code: "git log --oneline -n 3\ncat app.js" }
    ],
    code: `# 1. Setup workspace and initialize repo
mkdir exp12_revert_commit
cd exp12_revert_commit
git init

# 2. Create stable base commit
echo "Stable production code" > app.js
git add app.js
git commit -m "feat: stable production code"

# 3. Introduce faulty commit
echo "Unwanted buggy line" >> app.js
git add app.js
git commit -m "fix: faulty bug patch"

# 4. Add subsequent unrelated commit
echo "Subsequent unrelated feature" > feature.js
git add feature.js
git commit -m "feat: add unrelated feature"

# 5. Find commit hash to undo
git log --oneline

# 6. Undo changes using git revert (replace abc123 with real hash; add --no-edit to skip editor)
git revert abc123

# 7. Verify revert commit and file contents
git log --oneline -n 3
cat app.js`
  }
];
