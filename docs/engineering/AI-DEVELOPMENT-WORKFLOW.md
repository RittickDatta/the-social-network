# Story lifecycle
Owner selects story → AI refines acceptance criteria → inspect repository/reuse → propose plan and tests → owner approves → isolated branch/worktree implementation → run checks and fix → fresh independent review → remediation/regression tests → human diff and functional review → docs/PR → CI → authorized merge/staging smoke → update status. Small changes can use abbreviated plan; security stories require explicit gates. Parallelize only independent files/contracts; avoid concurrent migrations. Limit remediation loops and escalate blockers. Track elapsed human and agent time, review rework and completed stories; reforecast after two weeks.

Use **Squash and merge** as the default pull request merge strategy. Human approval is required before merging.
