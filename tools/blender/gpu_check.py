import bpy, sys
print("BLENDER", bpy.app.version_string)
prefs = bpy.context.preferences.addons["cycles"].preferences
for t in ("OPTIX", "CUDA"):
    try:
        prefs.compute_device_type = t; prefs.get_devices()
        print(t, [d.name for d in prefs.devices if d.type == t])
    except Exception as e: print(t, "ERR", e)
print("ADDONS", [a for a in bpy.context.preferences.addons.keys() if "higgs" in a.lower()])
