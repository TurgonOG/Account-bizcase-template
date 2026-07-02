#!/bin/bash
cd "$(dirname "$0")"
echo "Starting Account Case Workspace at http://localhost:8765/index.html"
echo "Press Ctrl+C to stop."
open "http://localhost:8765/index.html" 2>/dev/null || true
python3 -m http.server 8765
