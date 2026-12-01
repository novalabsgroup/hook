"""Reel «الباب يلي ما بيفتح» — shot 1 (hook): night street, the customer walks to OUR shop's glass door, stops,
a buffering spinner appears over the door, the door stays shut. Neighbour shop glows warm at the right edge.
Run (isolated profile!):  bash tools/blender/bl.sh --python tools/blender/door_hook.py -- OUT_DIR [preview]
Writes OUT_DIR/####.png (1080×1920, 30 fps) and OUT_DIR/hook.blend."""
import bpy, sys, math, os
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1:]
OUT = args[0]; PREVIEW = len(args) > 1 and args[1] == "preview"
G = "D:/nova labs/hook/brand/elements/door/glb/"
os.makedirs(OUT, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = 30
sc.frame_start, sc.frame_end = 1, 105
W_SHOP = 5.0

def imp(path):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    return [o for o in bpy.data.objects if o not in before]

def place_shop(path, x):
    objs = imp(path); m = [o for o in objs if o.type == "MESH"][0]
    s = W_SHOP / m.dimensions.x
    m.scale = (s, s, s); bpy.context.view_layer.update()
    # put the base on the ground and the facade front at y = 0
    mn = Vector((1e9,) * 3); mx = Vector((-1e9,) * 3)
    for c in m.bound_box:
        w = m.matrix_world @ Vector(c); mn = Vector(map(min, mn, w)); mx = Vector(map(max, mx, w))
    m.location += Vector((x - (mn.x + mx.x) / 2, -mn.y, -mn.z))
    bpy.context.view_layer.update()
    return m, (mx - mn)

ours, ours_dim = place_shop(G + "shop-ours-sam.glb", 0.0)
nxt, nxt_dim = place_shop(G + "shop-next-sam.glb", W_SHOP + 0.35)
print("OURS", tuple(round(v, 2) for v in ours_dim), "NEXT", tuple(round(v, 2) for v in nxt_dim))
DOOR_Z = ours_dim.z * 0.62  # top of the door, roughly

# ---------- ground: wet dark cobble street + a sidewalk strip ----------
def mat(name, color, rough=0.5, emit=None, strength=0.0, metal=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1); b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if emit:
        b.inputs["Emission Color"].default_value = (*emit, 1); b.inputs["Emission Strength"].default_value = strength
    return m

bpy.ops.mesh.primitive_plane_add(size=60, location=(0, -10, 0))
street = bpy.context.object; street.name = "street"
sm = mat("street", (0.035, 0.035, 0.04), rough=0.28)
nt = sm.node_tree; b = nt.nodes["Principled BSDF"]
tex = nt.nodes.new("ShaderNodeTexVoronoi"); tex.inputs["Scale"].default_value = 9
bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.35
nt.links.new(tex.outputs["Distance"], bump.inputs["Height"]); nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
noise = nt.nodes.new("ShaderNodeTexNoise"); noise.inputs["Scale"].default_value = 3
ramp = nt.nodes.new("ShaderNodeMapRange"); ramp.inputs["To Min"].default_value = 0.12; ramp.inputs["To Max"].default_value = 0.55
nt.links.new(noise.outputs["Fac"], ramp.inputs["Value"]); nt.links.new(ramp.outputs["Result"], b.inputs["Roughness"])
street.data.materials.append(sm)

bpy.ops.mesh.primitive_cube_add(location=(2.5, -1.3, 0.06)); walk = bpy.context.object
walk.scale = (8, 1.3, 0.06); walk.data.materials.append(mat("sidewalk", (0.16, 0.15, 0.14), rough=0.6))

# ---------- customer: in-place walk cycle, moved along the sidewalk ----------
cobj = imp(G + "customer-walk.glb")
for o in cobj:
    if o.type == "MESH" and o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
arm = [o for o in bpy.data.objects if o.type == "ARMATURE"][0]
act = arm.animation_data.action
arm.animation_data.action = None
tr = arm.animation_data.nla_tracks.new(); st = tr.strips.new("walk", 1, act)
st.action_frame_start, st.action_frame_end = 1, 49   # ends mid-stance (feet under the hips)
st.scale = 30 / 24                                    # keep real speed at 30 fps → 60 scene frames
st.extrapolation = "HOLD"
bpy.context.preferences.edit.keyframe_new_interpolation_type = "LINEAR"
arm.rotation_mode = "XYZ"   # glTF imports with QUATERNION → rotation_euler keys were ignored (he moonwalked facing the camera)
P1 = Vector((-0.25, -1.05, 0.12)); P0 = P1 - Vector((0.777, 0.629, 0)) * 1.75   # 1.75 m in 2 s = the clip's own walking speed (no skating)
d = P1 - P0; yaw = math.atan2(d.y, d.x) + math.radians(90)            # model faces -Y at rest
WALK_END = 60
arm.location = P0; arm.rotation_euler = (0, 0, yaw)
arm.keyframe_insert("location", frame=1); arm.keyframe_insert("rotation_euler", frame=1)
arm.location = P1; arm.keyframe_insert("location", frame=WALK_END)
arm.rotation_euler = (0, 0, yaw); arm.keyframe_insert("rotation_euler", frame=WALK_END)
bpy.context.preferences.edit.keyframe_new_interpolation_type = "BEZIER"
arm.location = P1 + Vector((0.05, 0.08, 0)); arm.keyframe_insert("location", frame=WALK_END + 12)
arm.rotation_euler = (0, 0, math.radians(180)); arm.keyframe_insert("rotation_euler", frame=WALK_END + 12)  # turns to face the door
# (Blender 5 layered actions: no action.fcurves; linear walk set via the new-key default above)

# ---------- the buffering spinner: a 260° arc that always faces the camera, beside his head on the door glass ----------
SP = Vector((0.6, -0.35, 1.98))
pivot = bpy.data.objects.new("spinpivot", None); sc.collection.objects.link(pivot); pivot.location = SP
cd = bpy.data.curves.new("spinarc", "CURVE"); cd.dimensions = "3D"; cd.bevel_depth = 0.03; cd.bevel_resolution = 4
spl_ = cd.splines.new("POLY"); N = 40; spl_.points.add(N - 1)
for i in range(N):
    a_ = math.radians(260) * i / (N - 1); spl_.points[i].co = (0.22 * math.cos(a_), 0.22 * math.sin(a_), 0, 1)
cd.use_fill_caps = True
sp = bpy.data.objects.new("spinner", cd); sc.collection.objects.link(sp); sp.parent = pivot
sp.data.materials.append(mat("spin", (1, 1, 1), emit=(1, 1, 1), strength=8))
sp.scale = (0.001,) * 3; sp.keyframe_insert("scale", frame=62)
sp.scale = (1.0,) * 3; sp.keyframe_insert("scale", frame=68)
for f in range(1, 106, 3):
    sp.rotation_euler = (0, 0, math.radians(-(f - 1) * 14)); sp.keyframe_insert("rotation_euler", frame=f)
spl = bpy.data.lights.new("spinglow", "POINT"); spl.energy = 0; spl.color = (0.8, 0.85, 1)
slo = bpy.data.objects.new("spinglow", spl); sc.collection.objects.link(slo); slo.location = SP + Vector((0, -0.5, 0))
spl.keyframe_insert("energy", frame=62); spl.energy = 12; spl.keyframe_insert("energy", frame=68)

# ---------- city behind: dark blocks with a few lit windows (soft in the DOF) ----------
wm = bpy.data.materials.new("city"); wm.use_nodes = True; nt2 = wm.node_tree; bb = nt2.nodes["Principled BSDF"]
bb.inputs["Base Color"].default_value = (0.015, 0.016, 0.02, 1); bb.inputs["Roughness"].default_value = 0.8
br = nt2.nodes.new("ShaderNodeTexBrick"); br.inputs["Scale"].default_value = 1.4; br.inputs["Mortar Size"].default_value = 0.06
br.inputs["Color1"].default_value = (1.0, 0.62, 0.3, 1); br.inputs["Color2"].default_value = (0, 0, 0, 1); br.inputs["Mortar"].default_value = (0, 0, 0, 1)
br.offset = 0.0; br.squash = 1.6
nz = nt2.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 6
mul = nt2.nodes.new("ShaderNodeMath"); mul.operation = "GREATER_THAN"; mul.inputs[1].default_value = 0.55
mix = nt2.nodes.new("ShaderNodeMix"); mix.data_type = "RGBA"
nt2.links.new(nz.outputs["Fac"], mul.inputs[0]); nt2.links.new(mul.outputs[0], mix.inputs["Factor"])
mix.inputs["A"].default_value = (0, 0, 0, 1); nt2.links.new(br.outputs["Color"], mix.inputs["B"])
nt2.links.new(mix.outputs["Result"], bb.inputs["Emission Color"]); bb.inputs["Emission Strength"].default_value = 7
import random; random.seed(4)
x = -14
while x < 22:
    w = random.uniform(3, 6); h = random.uniform(7, 14)
    bpy.ops.mesh.primitive_cube_add(location=(x + w / 2, random.uniform(7, 10), h / 2)); o = bpy.context.object
    o.scale = (w / 2, 1.5, h / 2); o.data.materials.append(wm); x += w + random.uniform(0.3, 1.2)

# ---------- night lighting ----------
world = bpy.data.worlds.new("night"); sc.world = world; world.use_nodes = True
bg = world.node_tree.nodes["Background"]; bg.inputs[0].default_value = (0.006, 0.009, 0.02, 1); bg.inputs[1].default_value = 1.0

def area(name, loc, rot, energy, color, size):
    l = bpy.data.lights.new(name, "AREA"); l.energy = energy; l.color = color; l.size = size
    o = bpy.data.objects.new(name, l); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    return o

moon = bpy.data.lights.new("moon", "SUN"); moon.energy = 0.35; moon.color = (0.55, 0.65, 1.0)
mo = bpy.data.objects.new("moon", moon); sc.collection.objects.link(mo); mo.rotation_euler = (math.radians(50), 0, math.radians(-35))
area("neighbour_spill", (W_SHOP + 0.35, -1.2, 1.4), (90, 0, 0), 1600, (1.0, 0.62, 0.28), 3.5)    # warm glow from its windows
area("neighbour_awning", (W_SHOP + 0.35, -2.2, 3.4), (60, 0, 0), 300, (1.0, 0.7, 0.4), 2.0)
area("ours_cold", (0, -3.5, 3.2), (55, 0, 0), 120, (0.55, 0.65, 1.0), 3.0)                       # our shop: cold, unwelcoming
lamp = bpy.data.lights.new("streetlamp", "POINT"); lamp.energy = 500; lamp.color = (1.0, 0.72, 0.42); lamp.shadow_soft_size = 0.3
lo = bpy.data.objects.new("streetlamp", lamp); sc.collection.objects.link(lo); lo.location = (-4.2, -2.6, 3.0)
bpy.ops.mesh.primitive_cylinder_add(radius=0.06, depth=3.0, location=(-4.2, -2.6, 1.5)); bpy.context.object.data.materials.append(mat("pole", (0.02, 0.02, 0.02), rough=0.35, metal=1.0))
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.16, location=(-4.2, -2.6, 3.05)); bpy.context.object.data.materials.append(mat("bulb", (1, 0.8, 0.5), emit=(1.0, 0.72, 0.42), strength=25))
rim = area("rim", (-3.5, 1.5, 2.5), (-60, 0, -120), 250, (0.4, 0.8, 0.85), 2.0)                  # teal rim on the customer

# ---------- camera: low, slow push-in, shallow DOF (miniature feel) ----------
cam = bpy.data.cameras.new("cam"); cam.lens = 30; cam.sensor_fit = "VERTICAL"; cam.sensor_height = 24
co = bpy.data.objects.new("cam", cam); sc.collection.objects.link(co); sc.camera = co
cam.dof.use_dof = True; cam.dof.aperture_fstop = 2.2; cam.dof.focus_object = arm
target = bpy.data.objects.new("look", None); sc.collection.objects.link(target)
target.location = (1.0, -0.4, 1.35)
tc = co.constraints.new("TRACK_TO"); tc.target = target; tc.track_axis = "TRACK_NEGATIVE_Z"; tc.up_axis = "UP_Y"
pc = pivot.constraints.new("TRACK_TO"); pc.target = co; pc.track_axis = "TRACK_Z"; pc.up_axis = "UP_Y"
co.location = (-6.0, -8.4, 2.3); co.keyframe_insert("location", frame=1)
co.location = (-4.5, -6.7, 2.0); co.keyframe_insert("location", frame=105)

# ---------- render ----------
sc.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "OPTIX"; prefs.get_devices()
for d in prefs.devices: d.use = d.type == "OPTIX"
sc.cycles.device = "GPU"; sc.cycles.samples = 24 if PREVIEW else 96
sc.cycles.use_denoising = True; sc.cycles.denoiser = "OPTIX"
sc.render.resolution_x, sc.render.resolution_y = 1080, 1920
sc.render.resolution_percentage = 50 if PREVIEW else 100
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
sc.render.filepath = os.path.join(OUT, "####")
sc.render.image_settings.file_format = "PNG"
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "hook.blend"))
if PREVIEW:
    for f in (1, 40, 66, 100):
        sc.frame_set(f); sc.render.filepath = os.path.join(OUT, f"p{f:03d}"); bpy.ops.render.render(write_still=True)
else:
    bpy.ops.render.render(animation=True)
print("DONE")
