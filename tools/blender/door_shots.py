"""Reel «الباب يلي ما بيفتح» — every 3D shot on one shared miniature night street (Cycles, RTX OptiX).
  bash tools/blender/bl.sh --python tools/blender/door_shots.py -- SHOT OUT_DIR [preview]
SHOT = s2 | s3 | s4 | s5 | s6   (the hook is tools/blender/door_hook.py)
Writes OUT_DIR/SHOT.blend and, with 'preview', 4 half-res stills; without it, the .blend only
(render it live with: bash tools/blender/bl_gui.sh OUT_DIR/SHOT.blend).
Timing (voice audio/reel-door/final.wav): s2 3.2–6.9, s3 6.9–11.0, s4 11.0–18.0, s5 18.0–22.6, s6 22.6–27.6."""
import bpy, sys, math, os, random
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1:]
SHOT, OUT = args[0], args[1]; PREVIEW = len(args) > 2 and args[2] == "preview"
G = "D:/nova labs/hook/brand/elements/door/glb/"
os.makedirs(OUT, exist_ok=True)
FR = {"s2": 111, "s3": 123, "s4": 210, "s5": 138, "s6": 150}[SHOT]

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.fps = 30; sc.frame_start, sc.frame_end = 1, FR
W_SHOP = 5.0
random.seed(7)

def imp(path):
    before = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=path)
    return [o for o in bpy.data.objects if o not in before]

def mat(name, color, rough=0.5, emit=None, strength=0.0, metal=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    if emit: b.inputs["Emission Color"].default_value = (*emit, 1); b.inputs["Emission Strength"].default_value = strength
    return m

def place_shop(path, x):
    m = [o for o in imp(path) if o.type == "MESH"][0]
    s = W_SHOP / m.dimensions.x; m.scale = (s, s, s); bpy.context.view_layer.update()
    mn = Vector((1e9,) * 3); mx = Vector((-1e9,) * 3)
    for c in m.bound_box:
        w = m.matrix_world @ Vector(c); mn = Vector(map(min, mn, w)); mx = Vector(map(max, mx, w))
    m.location += Vector((x - (mn.x + mx.x) / 2, -mn.y, -mn.z)); bpy.context.view_layer.update()
    return m, (mx - mn)

ours, ours_dim = place_shop(G + "shop-ours-sam.glb", 0.0)
nxt, nxt_dim = place_shop(G + "shop-next-sam.glb", W_SHOP + 0.35)
NEXT_DOOR = Vector((W_SHOP + 0.35 + 0.05, -0.9, 0.12))

# ---------- street, sidewalk, background city ----------
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, -10, 0)); street = bpy.context.object
sm = mat("street", (0.035, 0.035, 0.04), rough=0.28); nt = sm.node_tree; b = nt.nodes["Principled BSDF"]
tex = nt.nodes.new("ShaderNodeTexVoronoi"); tex.inputs["Scale"].default_value = 9
bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.35
nt.links.new(tex.outputs["Distance"], bump.inputs["Height"]); nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
noise = nt.nodes.new("ShaderNodeTexNoise"); noise.inputs["Scale"].default_value = 3
rr = nt.nodes.new("ShaderNodeMapRange"); rr.inputs["To Min"].default_value = 0.12; rr.inputs["To Max"].default_value = 0.55
nt.links.new(noise.outputs["Fac"], rr.inputs["Value"]); nt.links.new(rr.outputs["Result"], b.inputs["Roughness"])
street.data.materials.append(sm)
bpy.ops.mesh.primitive_cube_add(location=(2.5, -1.3, 0.06)); walk = bpy.context.object
walk.scale = (12, 1.3, 0.06); walk.data.materials.append(mat("sidewalk", (0.13, 0.125, 0.12), rough=0.55))

wm = bpy.data.materials.new("city"); wm.use_nodes = True; n2 = wm.node_tree; bb = n2.nodes["Principled BSDF"]
bb.inputs["Base Color"].default_value = (0.015, 0.016, 0.02, 1); bb.inputs["Roughness"].default_value = 0.8
br = n2.nodes.new("ShaderNodeTexBrick"); br.inputs["Scale"].default_value = 1.4; br.inputs["Mortar Size"].default_value = 0.06
br.inputs["Color1"].default_value = (1.0, 0.62, 0.3, 1); br.inputs["Color2"].default_value = (0, 0, 0, 1); br.inputs["Mortar"].default_value = (0, 0, 0, 1)
nz = n2.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 6
gt = n2.nodes.new("ShaderNodeMath"); gt.operation = "GREATER_THAN"; gt.inputs[1].default_value = 0.55
mx_ = n2.nodes.new("ShaderNodeMix"); mx_.data_type = "RGBA"; mx_.inputs["A"].default_value = (0, 0, 0, 1)
n2.links.new(nz.outputs["Fac"], gt.inputs[0]); n2.links.new(gt.outputs[0], mx_.inputs["Factor"]); n2.links.new(br.outputs["Color"], mx_.inputs["B"])
n2.links.new(mx_.outputs["Result"], bb.inputs["Emission Color"]); bb.inputs["Emission Strength"].default_value = 7
x = -16
while x < 26:
    w = random.uniform(3, 6); h = random.uniform(7, 14)
    bpy.ops.mesh.primitive_cube_add(location=(x + w / 2, random.uniform(7, 10), h / 2)); o = bpy.context.object
    o.scale = (w / 2, 1.5, h / 2); o.data.materials.append(wm); x += w + random.uniform(0.3, 1.2)

# ---------- light ----------
world = bpy.data.worlds.new("night"); sc.world = world; world.use_nodes = True
bg = world.node_tree.nodes["Background"]; bg.inputs[0].default_value = (0.006, 0.009, 0.02, 1)
def area(name, loc, rot, energy, color, size):
    l = bpy.data.lights.new(name, "AREA"); l.energy = energy; l.color = color; l.size = size
    o = bpy.data.objects.new(name, l); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    return o
moon = bpy.data.lights.new("moon", "SUN"); moon.energy = 0.35; moon.color = (0.55, 0.65, 1.0)
mo = bpy.data.objects.new("moon", moon); sc.collection.objects.link(mo); mo.rotation_euler = (math.radians(50), 0, math.radians(-35))
area("neighbour_spill", (W_SHOP + 0.35, -1.2, 1.4), (90, 0, 0), 1600, (1.0, 0.62, 0.28), 3.5)
area("neighbour_awning", (W_SHOP + 0.35, -2.2, 3.4), (60, 0, 0), 300, (1.0, 0.7, 0.4), 2.0)
area("ours_cold", (0, -3.5, 3.2), (55, 0, 0), 120, (0.55, 0.65, 1.0), 3.0)
lamp = bpy.data.lights.new("streetlamp", "POINT"); lamp.energy = 500; lamp.color = (1.0, 0.72, 0.42); lamp.shadow_soft_size = 0.3
lo = bpy.data.objects.new("streetlamp", lamp); sc.collection.objects.link(lo); lo.location = (-4.2, -2.6, 3.0)
bpy.ops.mesh.primitive_cylinder_add(radius=0.06, depth=3.0, location=(-4.2, -2.6, 1.5)); bpy.context.object.data.materials.append(mat("pole", (0.02, 0.02, 0.02), rough=0.35, metal=1.0))
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.16, location=(-4.2, -2.6, 3.05)); bpy.context.object.data.materials.append(mat("bulb", (1, 0.8, 0.5), emit=(1.0, 0.72, 0.42), strength=25))
area("rim", (-3.5, 1.5, 2.5), (-60, 0, -120), 250, (0.4, 0.8, 0.85), 2.0)

# ---------- camera ----------
cam = bpy.data.cameras.new("cam"); cam.lens = 30; cam.sensor_fit = "VERTICAL"; cam.sensor_height = 24
co = bpy.data.objects.new("cam", cam); sc.collection.objects.link(co); sc.camera = co
target = bpy.data.objects.new("look", None); sc.collection.objects.link(target)
tc = co.constraints.new("TRACK_TO"); tc.target = target; tc.track_axis = "TRACK_NEGATIVE_Z"; tc.up_axis = "UP_Y"
cam.dof.use_dof = True; cam.dof.aperture_fstop = 2.2
def cam_key(f, loc, look, fstop=None):
    co.location = loc; co.keyframe_insert("location", frame=f)
    target.location = look; target.keyframe_insert("location", frame=f)
    if fstop: cam.dof.aperture_fstop = fstop; cam.dof.keyframe_insert("aperture_fstop", frame=f)

# ---------- spinner (camera-facing 260° arc) ----------
def spinner(pos, on=1, off=None, r=0.22):
    pivot = bpy.data.objects.new("spinpivot", None); sc.collection.objects.link(pivot); pivot.location = pos
    pc = pivot.constraints.new("TRACK_TO"); pc.target = co; pc.track_axis = "TRACK_Z"; pc.up_axis = "UP_Y"
    cd = bpy.data.curves.new("spinarc", "CURVE"); cd.dimensions = "3D"; cd.bevel_depth = 0.03 * r / 0.22; cd.bevel_resolution = 4; cd.use_fill_caps = True
    sp_ = cd.splines.new("POLY"); N = 40; sp_.points.add(N - 1)
    for i in range(N):
        a = math.radians(260) * i / (N - 1); sp_.points[i].co = (r * math.cos(a), r * math.sin(a), 0, 1)
    sp = bpy.data.objects.new("spinner", cd); sc.collection.objects.link(sp); sp.parent = pivot
    sp.data.materials.append(mat("spin", (1, 1, 1), emit=(1, 1, 1), strength=8))
    sp.scale = (0.001,) * 3 if on > 1 else (1,) * 3; sp.keyframe_insert("scale", frame=max(1, on - 6)); sp.scale = (1,) * 3; sp.keyframe_insert("scale", frame=on)
    if off:
        sp.keyframe_insert("scale", frame=off); sp.scale = (1.5,) * 3; sp.keyframe_insert("scale", frame=off + 2)
        sp.scale = (0.001,) * 3; sp.keyframe_insert("scale", frame=off + 5)
    for f in range(1, FR + 1, 3):
        sp.rotation_euler = (0, 0, math.radians(-(f - 1) * 14)); sp.keyframe_insert("rotation_euler", frame=f)
    return sp
SPIN_DOOR = Vector((0.6, -0.35, 1.98))

# ---------- customers ----------
src = imp(G + "customer-walk.glb")
for o in src:
    if o.type == "MESH" and o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
ARM0 = [o for o in bpy.data.objects if o.type == "ARMATURE"][0]
WALK = ARM0.animation_data.action; ARM0.animation_data.action = None
MESH0 = [o for o in bpy.data.objects if o.type == "MESH" and o.parent == ARM0][0]
ARM0.hide_render = True; MESH0.hide_render = True; ARM0.location = (0, 50, 0)
CYCLE = 36  # action frames per walk cycle (24 fps)

def customer(stand_frame=49):
    """a fresh figurine: its own armature (linked mesh data) with a HOLD strip at a standing-ish pose"""
    a = ARM0.copy(); a.data = ARM0.data; sc.collection.objects.link(a); a.animation_data_clear(); a.animation_data_create()
    m = MESH0.copy(); sc.collection.objects.link(m); m.parent = a
    for md in m.modifiers:
        if md.type == "ARMATURE": md.object = a
    a.hide_render = False; m.hide_render = False; a.rotation_mode = "XYZ"
    t = a.animation_data.nla_tracks.new(); s = t.strips.new("stand", 1, WALK)
    s.action_frame_start, s.action_frame_end = stand_frame, stand_frame + 0.01; s.extrapolation = "HOLD"
    a["_t"] = 0
    return a, m

def walk_from(a, f0, n_cycles, start_at=49, speed=1.0):
    """switch the figurine to walking from scene frame f0 (continuing the cycle from action frame start_at)"""
    t = a.animation_data.nla_tracks.new()
    s = t.strips.new("walk", f0, WALK); s.action_frame_start, s.action_frame_end = start_at, start_at + CYCLE * n_cycles
    s.scale = 30 / 24 / speed; s.extrapolation = "HOLD"
    return s.frame_end

WALK_MS = 0.85  # metres per second at speed 1

def key(o, f, loc=None, yaw=None, scale=None):
    if loc is not None: o.location = loc; o.keyframe_insert("location", frame=f)
    if yaw is not None: o.rotation_euler = (0, 0, math.radians(yaw)); o.keyframe_insert("rotation_euler", frame=f)
    if scale is not None: o.scale = (ARM0.scale.x * scale,) * 3 if o.type == "ARMATURE" else (scale,) * 3; o.keyframe_insert("scale", frame=f)   # glTF rig comes in at 0.01

def glow_rect(name, x0, x1, z0, z1, y, f_on, f_full, strength=14):
    bpy.ops.mesh.primitive_plane_add(size=1, location=((x0 + x1) / 2, y, (z0 + z1) / 2), rotation=(math.radians(90), 0, 0))
    p = bpy.context.object; p.name = name; p.scale = (x1 - x0, z1 - z0, 1)
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree; n.nodes.clear()
    out = n.nodes.new("ShaderNodeOutputMaterial"); em = n.nodes.new("ShaderNodeEmission"); tr = n.nodes.new("ShaderNodeBsdfTransparent")
    mix = n.nodes.new("ShaderNodeMixShader"); em.inputs["Color"].default_value = (1.0, 0.68, 0.3, 1); em.inputs["Strength"].default_value = strength
    n.links.new(tr.outputs[0], mix.inputs[1]); n.links.new(em.outputs[0], mix.inputs[2]); n.links.new(mix.outputs[0], out.inputs["Surface"])
    fac = mix.inputs["Fac"]; fac.default_value = 0; fac.keyframe_insert("default_value", frame=f_on); fac.default_value = 1; fac.keyframe_insert("default_value", frame=f_full)
    p.data.materials.append(m); p.visible_shadow = False
    return p

def glass_y(x, z):
    hit, loc, *_ = sc.ray_cast(bpy.context.view_layer.depsgraph, Vector((x, -8, z)), Vector((0, 1, 0)))
    return loc.y if hit else 0.4

bpy.context.preferences.edit.keyframe_new_interpolation_type = "LINEAR"
DOOR_POS = Vector((-0.2, -0.97, 0.12))   # where the hook leaves him, facing the door (yaw 180)

# ================= shots =================
if SHOT == "s2":     # 3.2–6.9 «تلات ثواني بس… وراح عالمحل يلي جنبك»
    spinner(SPIN_DOOR)
    a, _ = customer(); key(a, 1, DOOR_POS, 180)
    TURN = 42; GO = 50                                   # turn on «وراح» (4.64 s → frame 43)
    bpy.context.preferences.edit.keyframe_new_interpolation_type = "BEZIER"
    key(a, TURN, DOOR_POS, 180); key(a, GO, DOOR_POS + Vector((0.1, -0.1, 0)), 90)
    bpy.context.preferences.edit.keyframe_new_interpolation_type = "LINEAR"
    walk_from(a, TURN + 2, 4, speed=1.25)
    dist = WALK_MS * 1.25 * (FR - GO) / 30
    key(a, FR, DOOR_POS + Vector((0.1 + dist, -0.1, 0)))
    cam.dof.focus_object = a
    cam_key(1, (-2.2, -5.6, 1.6), (0.1, -0.6, 1.4)); cam_key(GO, (-1.6, -5.4, 1.6), (0.6, -0.8, 1.3))
    cam_key(FR, (1.4, -5.6, 1.7), (3.2, -0.8, 1.3))
    STILLS = (1, 40, 70, 110)

elif SHOT == "s3":   # 6.9–11.0 crane up: he reaches the neighbour, the warm door swallows him; our door still loading
    spinner(SPIN_DOOR, r=0.3)
    a, _ = customer(); start = Vector((1.9, -0.97, 0.12)); key(a, 1, start, 90)
    walk_from(a, 1, 6, speed=1.25)
    ARRIVE = 72; key(a, ARRIVE, Vector((NEXT_DOOR.x - 0.1, -0.97, 0.12)), 90)
    bpy.context.preferences.edit.keyframe_new_interpolation_type = "BEZIER"
    key(a, ARRIVE + 8, Vector((NEXT_DOOR.x, -0.85, 0.12)), 180)
    key(a, ARRIVE + 22, Vector((NEXT_DOOR.x, -0.3, 0.12)), 180, scale=1.0); key(a, ARRIVE + 28, Vector((NEXT_DOOR.x, -0.1, 0.12)), 180, scale=0.0)
    burst = area("door_burst", (NEXT_DOOR.x, -1.4, 1.2), (90, 0, 0), 0, (1.0, 0.65, 0.3), 1.2)
    burst.data.energy = 0; burst.data.keyframe_insert("energy", frame=ARRIVE + 6)
    burst.data.energy = 900; burst.data.keyframe_insert("energy", frame=ARRIVE + 18); burst.data.energy = 300; burst.data.keyframe_insert("energy", frame=FR)
    cam.dof.aperture_fstop = 4.0; cam.dof.focus_distance = 8.5
    cam_key(1, (3.4, -8.6, 1.6), (3.6, -0.6, 1.3)); cam_key(FR, (2.8, -8.2, 5.2), (3.0, -0.4, 0.9))
    cam.lens = 28
    STILLS = (1, 50, 85, 120)

elif SHOT == "s4":   # 11.0–18.0 a crowd at our door; on «بتنترك» (14.5 s) 53 % of them turn and walk away
    spinner(SPIN_DOOR, r=0.3)
    crowd = []
    spots = [(-1.9 + c * 0.95, -1.0) for c in range(5)] + [(-1.45 + c * 0.95, -1.85) for c in range(4)] + [(-1.9 + c * 0.95, -2.7) for c in range(4)]
    for sx, sy in spots:
            p = Vector((sx + random.uniform(-0.15, 0.15), sy + random.uniform(-0.12, 0.12), 0.12 if sy > -2.0 else 0.0))
            a, _ = customer(stand_frame=random.choice((1, 13, 37, 49)))
            yaw = 180 + math.degrees(math.atan2(-(0 - p.x), 0.5)) * 0.4 + random.uniform(-8, 8)
            key(a, 1, p, yaw); crowd.append((a, p, yaw))
    random.shuffle(crowd)
    leavers = crowd[:7]                      # 7 of 13 ≈ 54 % on screen; the number shown is the study's 53 %
    LEAVE = 105
    for i, (a, p, yaw) in enumerate(leavers):
        f0 = LEAVE + i * 6
        bpy.context.preferences.edit.keyframe_new_interpolation_type = "BEZIER"
        key(a, f0, p, yaw); key(a, f0 + 8, p, 85 + random.uniform(-10, 10))
        bpy.context.preferences.edit.keyframe_new_interpolation_type = "LINEAR"
        walk_from(a, f0 + 4, 5, start_at=random.choice((1, 19)), speed=1.25)
        key(a, FR, p + Vector((WALK_MS * 1.25 * (FR - f0 - 8) / 30, -0.2, 0)))
    cam.dof.aperture_fstop = 3.2; cam.dof.focus_distance = 7.5
    cam_key(1, (-4.2, -8.0, 3.4), (0.4, -1.2, 0.9)); cam_key(FR, (-3.2, -7.0, 3.0), (0.8, -1.0, 1.0))
    STILLS = (1, 100, 150, 205)

elif SHOT == "s5":   # 18.0–22.6 calm wide of the street (the phone + comment is laid on top in Remotion)
    spinner(SPIN_DOOR, r=0.3)
    cam.dof.aperture_fstop = 2.8; cam.dof.focus_distance = 7.0
    cam_key(1, (-3.0, -8.5, 2.2), (1.6, -0.6, 1.4)); cam_key(FR, (-2.4, -8.0, 2.0), (2.0, -0.6, 1.4))
    STILLS = (1, 70, 137)

elif SHOT == "s6":   # 22.6–27.6 on «بيفتح بلمحة» (25.38 s → f 83) our shop lights up gold and he walks in
    ON = 83
    spinner(SPIN_DOOR, r=0.26, off=ON - 4)
    for nm, x0, x1, z0, z1 in (("winL", -2.2, -0.875, 0.75, 1.985), ("winR", 0.875, 2.2, 0.75, 1.985),
                               ("doorL", -0.575, -0.075, 0.86, 1.985), ("doorR", 0.185, 0.56, 0.86, 1.985)):
        glow_rect(nm, x0, x1, z0, z1, glass_y((x0 + x1) / 2, (z0 + z1) / 2) + 0.015, ON, ON + 6, strength=6)
    a, _ = customer(); key(a, 1, DOOR_POS, 180)
    spill = area("ours_warm", (0, -2.0, 1.4), (90, 0, 0), 0, (1.0, 0.66, 0.3), 4.0)
    spill.data.keyframe_insert("energy", frame=ON); spill.data.energy = 650; spill.data.keyframe_insert("energy", frame=ON + 8)
    flash = bpy.data.lights.new("flash", "POINT"); flash.color = (1.0, 0.78, 0.4); flash.energy = 0
    fo = bpy.data.objects.new("flash", flash); sc.collection.objects.link(fo); fo.location = (0, -0.6, 1.4)
    flash.keyframe_insert("energy", frame=ON - 1); flash.energy = 1500; flash.keyframe_insert("energy", frame=ON + 2); flash.energy = 0; flash.keyframe_insert("energy", frame=ON + 12)
    bpy.context.preferences.edit.keyframe_new_interpolation_type = "BEZIER"
    key(a, ON + 10, DOOR_POS, 180, scale=1.0)
    walk_from(a, ON + 10, 2, speed=1.0)
    key(a, ON + 40, DOOR_POS + Vector((0.2, 0.6, 0)), 180, scale=1.0); key(a, ON + 48, DOOR_POS + Vector((0.2, 0.9, 0)), 180, scale=0.0)
    cam.dof.focus_object = a
    cam_key(1, (-3.6, -6.8, 1.9), (0.2, -0.6, 1.4)); cam_key(FR, (-1.6, -4.6, 1.6), (0.1, -0.4, 1.4))
    STILLS = (1, 70, 92, 140)

# ---------- render settings ----------
sc.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "OPTIX"; prefs.get_devices()
for d in prefs.devices: d.use = d.type == "OPTIX"
sc.cycles.device = "GPU"; sc.cycles.samples = 96; sc.cycles.use_denoising = True; sc.cycles.denoiser = "OPTIX"
sc.render.resolution_x, sc.render.resolution_y = 1080, 1920; sc.render.resolution_percentage = 100
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
sc.render.image_settings.file_format = "PNG"
sc.render.filepath = os.path.join(OUT, SHOT, "####")
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, f"{SHOT}.blend"))
if PREVIEW:
    sc.cycles.samples = 24; sc.render.resolution_percentage = 50
    for f in STILLS:
        sc.frame_set(f); sc.render.filepath = os.path.join(OUT, f"{SHOT}_p{f:03d}"); bpy.ops.render.render(write_still=True)
print("DONE", SHOT)
