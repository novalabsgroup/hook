#!/usr/bin/env bash
# Run Blender headless with an ISOLATED user folder, so our runs never touch Salah's Blender prefs/extensions.
# (A --factory-startup run on his real profile wiped the Higgsfield add-on's wheels on 27/11.)
export BLENDER_USER_RESOURCES="D:/nova labs/hook/tools/blender/.userres"
exec "D:/blende/blender.exe" -b --factory-startup "$@"
