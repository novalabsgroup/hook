"""Quick look at a generated GLB: front / 3-4 / side renders on a grey studio (Cycles GPU, low samples).
blender -b --factory-startup --python tools/blender/preview_glb.py -- IN.glb OUT_PREFIX
→ OUT_PREFIX_0.png, _1.png, _2.png and prints the model's size in Blender units."""
import bpy, sys, math
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1:]
src, out = args[0], args[1]

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
objs = [o for o in bpy.context.scene.objects if o.type == "MESH"]
mn = Vector((1e9, 1e9, 1e9)); mx = Vector((-1e9, -1e9, -1e9))
for o in objs:
    for c in o.bound_box:
        w = o.matrix_world @ Vector(c)
        mn = Vector(map(min, mn, w)); mx = Vector(map(max, mx, w))
size = mx - mn; ctr = (mn + mx) / 2
print("SIZE", tuple(round(v, 3) for v in size), "CENTER", tuple(round(v, 3) for v in ctr), "MESHES", len(objs),
      "VERTS", sum(len(o.data.vertices) for o in objs))

sc = bpy.context.scene
sc.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "OPTIX"; prefs.get_devices()
for d in prefs.devices: d.use = d.type == "OPTIX"
sc.cycles.device = "GPU"; sc.cycles.samples = 48; sc.cycles.use_denoising = True
sc.render.resolution_x = 640; sc.render.resolution_y = 640
sc.view_settings.view_transform = "AgX"

world = bpy.data.worlds.new("w"); sc.world = world; world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.35, 0.35, 0.37, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.6
key = bpy.data.lights.new("key", "AREA"); key.energy = 1200 * max(size) ** 2; key.size = max(size) * 2
ko = bpy.data.objects.new("key", key); sc.collection.objects.link(ko)
ko.location = ctr + Vector((-1.2, -2.0, 1.6)) * max(size); ko.rotation_euler = (math.radians(55), 0, math.radians(-30))

cam = bpy.data.cameras.new("cam"); cam.lens = 50
co = bpy.data.objects.new("cam", cam); sc.collection.objects.link(co); sc.camera = co
dist = max(size) * 2.6
for i, ang in enumerate((0, 35, 90)):
    a = math.radians(ang)
    co.location = ctr + Vector((math.sin(a) * dist, -math.cos(a) * dist, size.z * 0.15))
    d = ctr - co.location
    co.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    sc.render.filepath = f"{out}_{i}.png"
    bpy.ops.render.render(write_still=True)
