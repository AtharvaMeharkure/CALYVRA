#!/usr/bin/env python3
"""
CALYVRA launcher script.

Usage:
  python run.py            # Start development server (http://localhost:3000)
  python run.py dev        # Start development server
  python run.py prod       # Build (if needed) and start production server
  python run.py build      # Run production build only
  python run.py --port 4000 --open
"""

from __future__ import annotations

import argparse
import os
import shutil
import subprocess
import sys
import threading
import time
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def find_npm() -> str:
    npm = shutil.which("npm.cmd" if os.name == "nt" else "npm")
    if not npm:
        sys.exit("Error: npm was not found in PATH. Please install Node.js first.")
    return npm


def run_cmd(cmd: list[str]) -> int:
    return subprocess.run(cmd, cwd=ROOT).returncode


def ensure_dependencies(npm: str) -> None:
    if not (ROOT / "node_modules").exists():
        print("Installing npm dependencies...")
        code = run_cmd([npm, "install"])
        if code != 0:
            sys.exit(code)


def open_browser_later(url: str, delay: float = 2.0) -> None:
    def _open() -> None:
        time.sleep(delay)
        webbrowser.open(url)

    threading.Thread(target=_open, daemon=True).start()


def main() -> int:
    parser = argparse.ArgumentParser(description="Run the CALYVRA storefront.")
    parser.add_argument(
        "mode",
        nargs="?",
        default="dev",
        choices=["dev", "prod", "build"],
        help="Execution mode (default: dev)",
    )
    parser.add_argument("-p", "--port", type=int, default=3000, help="Port number (default: 3000)")
    parser.add_argument("--open", action="store_true", help="Open the site in your default browser")
    args = parser.parse_args()

    npm = find_npm()
    ensure_dependencies(npm)

    if args.mode == "build":
        return run_cmd([npm, "run", "build"])

    if args.mode == "prod":
        if not (ROOT / ".next" / "BUILD_ID").exists():
            print("No production build found. Running 'npm run build'...")
            code = run_cmd([npm, "run", "build"])
            if code != 0:
                return code
        cmd = [npm, "run", "start", "--", "-p", str(args.port)]
    else:
        cmd = [npm, "run", "dev", "--", "-p", str(args.port)]

    url = f"http://localhost:{args.port}"
    print(f"Starting CALYVRA ({args.mode}) at {url} ...")
    if args.open:
        open_browser_later(url)

    try:
        return run_cmd(cmd)
    except KeyboardInterrupt:
        print("\nStopped.")
        return 0


if __name__ == "__main__":
    raise SystemExit(main())
