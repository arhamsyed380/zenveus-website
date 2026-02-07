## **Contribution Guidelines**

**Branching:** Create feature branches using the following format: \
**Feature:**` feature/{clickup-task-id}-{feature-name}`.\
**Fix:**` fix/{clickup-task-id}-{fix-name}`.\
**Revert:**` revert/{clickup-task-id}-{feature-name}`.

**Pull Requests:** Once your task is complete, initiate a pull request. This request will be merged after a review.

**Feature Creation Workflow:**

1. Create a new feature branch with the above naming convention

2. Commit your code (avoid large commits)

3. If the branch is private (meaning you are **the ONLY ONE** making contributions to that branch):

   - Checkout to your branch: `git checkout my-branch`

   - Rebase main to your branch & fix conflicts: `git rebase main`

   - Force-push **ON YOUR BRANCH**: `git push --force-with-lease`

4. If your branch includes other people’s contributions:

   - Checkout to your branch: `git checkout my-branch`

   - Merge main to your branch & fix conflicts: `git merge main`

5. Create your PR & assign for review

6. Once approved, **Squash & Merge** to main

**Commit Messages:** Follow these patterns for commit messages:\
\
&#x20;// If the commit includes new features

add: xyz

// If the commit includes updates

update: xyz

// If the commit includes a fix

fix: xyz

// If the commit includes deletions

remove: xyz

### **Task Management**

- **Task Selection:** Select tasks based on priority.

- **Task Status:**

  - Move tasks to `DEV IN PROGRESS` when you start working on them.

  - After completing a task, move it to `READY FOR QA`.

  - The SQA will verify the task. If there are no issues, the task will move to `READY TO MERGE`, indicating it can be merged into the staging or production environment.
