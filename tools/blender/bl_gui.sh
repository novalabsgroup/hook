#!/usr/bin/env bash
# Open a .blend in a VISIBLE Blender window and render its animation live (isolated profile, never Salah's prefs).
#   bash tools/blender/bl_gui.sh path/to/scene.blend
export BLENDER_USER_RESOURCES="D:/nova labs/hook/tools/blender/.userres"
exec "D:/blende/blender.exe" "$1" --python "D:/nova labs/hook/tools/blender/render_gui.py"
