<!-- Short, practical PR template for contributors -->
# Pull Request

## Summary

One-line summary of the change.

## Linked issue

- Closes: `#<issue-number>` (if applicable)

## Motivation

Why is this change needed? Provide context and any background for reviewers.

## Changes

- List the files, components, or high-level changes made.

## How to test

Provide exact steps and commands to verify the change locally. Example (PowerShell):

```powershell
# Create venv (if needed)
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Run unit tests
pytest -q

# Run the specific scenario to verify the change
# e.g. python -m mymodule --example
```

## Checklist

- [ ] Code builds and passes local checks
- [ ] Tests added or updated (or marked N/A)
- [ ] Documentation updated (or marked N/A)
- [ ] No secrets or credentials included
- [ ] Relevant reviewers / assignees added

## Risk / Rollback

- Briefly mention risk level and any steps to rollback if needed.

## Notes for reviewers

- Any non-obvious review guidance or things to pay attention to.

<!-- Example (delete before submitting):
Summary: Add Markdown linting workflow
Linked issue: Closes #123
Motivation: CI lacked consistent formatting; prevents noisy diffs
Changes: .github/workflows/markdown-lint.yml
How To Test: Push a branch with a markdown file that violates the linter and confirm the workflow fails
-->
