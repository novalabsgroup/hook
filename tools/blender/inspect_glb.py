import bpy, sys
from mathutils import Vector
src = sys.argv[sys.argv.index("--") + 1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
for o in bpy.context.scene.objects:
    print("OBJ", o.name, o.type, tuple(round(v,3) for v in o.dimensions), tuple(round(v,3) for v in o.location), tuple(round(v,3) for v in o.rotation_euler), o.parent.name if o.parent else None)
    if o.type == "ARMATURE":
        print("BONES", [b.name for b in o.data.bones][:40])
        if o.animation_data and o.animation_data.action: print("ACTIVE", o.animation_data.action.name)
for a in bpy.data.actions: print("ACTION", a.name, tuple(a.frame_range))
print("FPS", bpy.context.scene.render.fps)
