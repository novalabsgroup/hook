# Opened inside a VISIBLE Blender window: switch Cycles to the RTX (OptiX), render the animation in the render
# window (Salah watches each frame being drawn), then quit so the next shot can open.
import bpy
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "OPTIX"; prefs.get_devices()
for d in prefs.devices: d.use = d.type == "OPTIX"
bpy.context.scene.cycles.device = "GPU"

def _quit(*_):
    bpy.app.timers.register(lambda: bpy.ops.wm.quit_blender() and None, first_interval=1.0)
bpy.app.handlers.render_complete.append(_quit)
bpy.app.handlers.render_cancel.append(_quit)

def go():
    bpy.ops.render.render("INVOKE_DEFAULT", animation=True)
    return None
bpy.app.timers.register(go, first_interval=1.5)
