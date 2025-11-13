# Copilot / AI agent instructions for this repository

Purpose: Help AI coding agents become immediately productive in this repository.

**Repository Snapshot**
- **Files:** `README.md` (contains header + "nothing") and `.gitattributes` (`* text=auto`).
- **Status:** Minimal documentation-only repo — no source code or CI workflows detected.

**Primary Guidance for an AI Agent**
- **Start by asking**: If a task requires running, building, or testing, ask the repo owner for the language/runtime and the commands to run — none are discoverable here.
- **Confirm intent before large changes**: This repo currently has no source files — open a short question to the user before adding new code or scaffolding.

**Where to look next (actionable file search)**
- **Look for these files** to discover build/test flows: `package.json`, `pyproject.toml`, `requirements.txt`, `setup.py`, `Makefile`, `Cargo.toml`, `go.mod`, `pom.xml`.
- **Check CI and policy**: search for `.github/workflows/**`, `.gitlab-ci.yml`, Dockerfiles, and `azure-pipelines.yml` to infer CI commands.

**Project-specific notes discovered here**
- `README.md` currently has no implementation details — treat it as a placeholder.
- `.gitattributes` sets `text=auto` (normalizes line endings). No other repo-level conventions were found.

**When you find code later — how to behave**
- **Small, reversible changes**: create a tiny PR that touches only necessary files and includes a clear description.
- **Search for patterns**: prefer existing patterns the repo uses (e.g., code layout, tests, naming) instead of imposing new structures.
- **Run tests locally**: if tests exist, provide the exact command you intend to run and get permission before running or modifying test harnesses.

**Examples / templates**
- **Branch name:** `feature/add-foo-docs` or `fix/readme-typo` (short-lived and descriptive).
- **Commit message:** `docs: add copilot instructions`.
- **PR description template:**
  - Summary: one-sentence description
  - Why: short justification
  - Changes: bullet list of files changed
  - How to test: commands to run (if any)

**Constraints for automated edits**
- Do not create large scaffolding or add significant new dependencies without explicit owner approval.
- Avoid pushing secrets or environment-specific files. If you need credentials, ask for secure delivery.

If anything in these notes is unclear or you'd like the instructions tuned for a specific language or workflow, tell me what to target and I'll update this file.

**Python Templates (example)**
- **Detect a Python project:** look for `pyproject.toml`, `requirements.txt`, `setup.py`, or a `tests/` directory.
- **Create a venv & install deps (PowerShell):**

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

- **Run tests (common):**

```powershell
pytest -q
```

- **Formatting and linting (examples):**

```powershell
pip install black flake8
python -m black .
python -m flake8
```

- **Packaging / build hints:**
  - If `pyproject.toml` exists prefer `python -m build` (requires `build` package).
  - Provide exact commands in PR descriptions before running on CI.

- **What to include in PRs for Python work:**
  - The `venv` commands you used to reproduce locally (PowerShell lines above).
  - Exact `pip`/`pipx` commands if you added dev tools.
  - Any non-standard environment variables or native dependencies.

**Notes**
- Tailor the above to other shells (e.g., macOS/Linux use `source .venv/bin/activate`) when requested.
- If you want a different language template (Node/Python/Go/Rust), tell me which and I'll add one.
