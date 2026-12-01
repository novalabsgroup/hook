#!/usr/bin/env bash
# Render several .blend shots one after another, each in a visible Blender window.
for f in "$@"; do echo "START $f $(date +%T)"; bash "D:/nova labs/hook/tools/blender/bl_gui.sh" "$f"; echo "END $f $(date +%T)"; done
