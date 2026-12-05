"""
Low-poly assets for "Triton – Deep Survey".

Builds a simple, flat-shaded Triton AUV plus a few seafloor props and exports
each one as .glb for three.js. Proportions are placeholders: adjust the
PARAMS below (or ask Claude Code with the Blender skill) to match the photos
in references/.

Run headless from the repo root:
    blender --background --python tools/blender/build_assets.py -- assets/models
or paste into Blender's Scripting tab (exports to ./assets/models next to the .blend).
"""
import math
import os
import sys

import bmesh
import bpy

# ---------- parameters (meters, Blender units) ----------
# Based on references/glider-top.webp + glider-side.webp ("NAUTUM GLIDER" renders).
# Forward = -Y in Blender (= +Z in three.js after glTF export).
PARAMS = {
    "segments": 12,           # around the hull; low = more low-poly
    # hull profile, nose tip -> tail: (y, radius)
    "profile": [(-2.00, 0.00), (-1.97, 0.07), (-1.88, 0.15), (-1.72, 0.23),
                (-1.50, 0.285), (-1.25, 0.30), (0.90, 0.30), (1.25, 0.26),
                (1.55, 0.19), (1.72, 0.15)],
    "thruster": (0.15, 0.22),               # radius, length behind the hull
    # wings: root front/back y, tip front/back y, half span, z offset
    "wing": {"root": (-0.35, 0.25), "tip": (0.20, 0.42), "span": 1.15, "z": -0.10},
    "stab": {"root": (1.18, 1.50), "tip": (1.42, 1.58), "span": 0.48, "z": 0.0},
    "fin":  {"root": (0.95, 1.48), "tip": (1.42, 1.66), "height": 0.62},
    "thickness": 0.035,
    "mast": {"y": -1.05, "radius": 0.035, "height": 0.08},
    "hatch": {"y": 0.35, "radius": 0.11},
    "light": {"y": -1.55, "length": 0.12},
}

COLORS = {
    "hull": (0.55, 0.58, 0.62, 1),       # light grey hull
    "dark": (0.10, 0.11, 0.13, 1),       # thruster, mast, slots
    "accent": (0.06, 0.20, 0.50, 1),     # nautum blue (logo)
    "glow": (0.35, 0.80, 1.00, 1),       # cyan nav light
    "rock": (0.30, 0.33, 0.38, 1),
    "vent": (0.22, 0.20, 0.22, 1),
    "coral": (0.95, 0.35, 0.45, 1),
    "nodule": (0.15, 0.13, 0.12, 1),
    "robot": (0.95, 0.66, 0.08, 1),      # mining robots: industrial yellow
    "robot_dark": (0.13, 0.13, 0.14, 1),
    "eye": (1.00, 0.12, 0.08, 1),        # threat red, emissive
    "rust": (0.42, 0.24, 0.15, 1),
    "manta": (0.07, 0.12, 0.26, 1),      # nautum logo navy
    "belly": (0.80, 0.85, 0.90, 1),
    "beacon": (0.98, 0.85, 0.20, 1),
    "battery": (0.25, 0.90, 0.45, 1),
    "patch": (0.98, 0.50, 0.12, 1),
    # deep-sea species for the Field Guide
    "shell": (0.93, 0.86, 0.72, 1),
    "stripe": (0.55, 0.28, 0.14, 1),
    "isopod": (0.74, 0.70, 0.78, 1),
    "angler": (0.20, 0.15, 0.13, 1),
    "tooth": (0.95, 0.95, 0.90, 1),
    "lure": (0.55, 1.00, 0.75, 1),
    "vampire": (0.45, 0.06, 0.10, 1),
    "dumbo": (0.98, 0.62, 0.55, 1),
    "yeti": (0.93, 0.91, 0.86, 1),
    "pupil": (0.03, 0.03, 0.04, 1),
}

EMISSIVE = {"glow": 2.0, "eye": 3.0, "battery": 1.0, "lure": 4.0}


def out_dir():
    argv = sys.argv
    if "--" in argv and len(argv) > argv.index("--") + 1:
        return os.path.abspath(argv[argv.index("--") + 1])
    base = bpy.path.abspath("//") or os.getcwd()
    return os.path.join(base, "assets", "models")


def mat(name):
    m = bpy.data.materials.get(name)
    if m is None:
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        bsdf = m.node_tree.nodes["Principled BSDF"]
        bsdf.inputs["Base Color"].default_value = COLORS[name]
        bsdf.inputs["Roughness"].default_value = 0.8
        if name in EMISSIVE:
            bsdf.inputs["Emission Color"].default_value = COLORS[name]
            bsdf.inputs["Emission Strength"].default_value = EMISSIVE[name]
    return m


def finish(obj, material, parent=None):
    obj.data.materials.clear()
    obj.data.materials.append(mat(material))
    for p in obj.data.polygons:
        p.use_smooth = False
    if parent:
        bpy.context.view_layer.update()
        obj.parent = parent
        obj.matrix_parent_inverse = parent.matrix_world.inverted()  # keep world position
    return obj


def clear_scene():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete()
    for block in (bpy.data.meshes, bpy.data.materials):
        for item in list(block):
            if item.users == 0:
                block.remove(item)


def mesh_object(name, verts, faces):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)  # outward normals for three.js
    bm.to_mesh(me)
    bm.free()
    me.update()
    obj = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(obj)
    return obj


def lathe(name, profile, seg):
    """Revolve (y, r) points around the Y axis into a closed low-poly hull."""
    verts, faces, rings = [], [], []
    for y, r in profile:
        if r == 0:
            rings.append([len(verts)])
            verts.append((0, y, 0))
            continue
        ring = []
        for i in range(seg):
            a = 2 * math.pi * i / seg
            ring.append(len(verts))
            verts.append((math.cos(a) * r, y, math.sin(a) * r))
        rings.append(ring)
    for a, b in zip(rings, rings[1:]):
        if len(a) == 1:
            faces += [(a[0], b[(i + 1) % seg], b[i]) for i in range(seg)]
        else:
            faces += [(a[i], a[(i + 1) % seg], b[(i + 1) % seg], b[i]) for i in range(seg)]
    if len(rings[-1]) > 1:
        faces.append(tuple(reversed(rings[-1])))
    return mesh_object(name, verts, faces)


def plate(name, outline, normal, t):
    """Flat surface (wing/fin) from a 4-point outline, extruded by t along normal."""
    nx, ny, nz = (n * t / 2 for n in normal)
    top = [(x + nx, y + ny, z + nz) for x, y, z in outline]
    bot = [(x - nx, y - ny, z - nz) for x, y, z in outline]
    k = len(outline)
    faces = [tuple(range(k)), tuple(range(2 * k - 1, k - 1, -1))]
    faces += [(i, k + i, k + (i + 1) % k, (i + 1) % k) for i in range(k)]
    return mesh_object(name, top + bot, faces)


def build_triton():
    P = PARAMS
    seg = P["segments"]
    hull = finish(lathe("Triton", P["profile"], seg), "hull")
    t = P["thickness"]

    tail_y, tail_r = P["profile"][-1]
    tr, tl = P["thruster"]
    bpy.ops.mesh.primitive_cylinder_add(vertices=seg, radius=tr, depth=tl,
                                        rotation=(math.radians(90), 0, 0),
                                        location=(0, tail_y + tl / 2, 0))
    finish(bpy.context.object, "dark", hull).name = "Thruster"

    def radius_at(y):
        pts = P["profile"]
        for (y0, r0), (y1, r1) in zip(pts, pts[1:]):
            if y0 <= y <= y1:
                return r0 + (r1 - r0) * (y - y0) / (y1 - y0)
        return pts[-1][1]

    # swept main wings, slightly below the centre line
    w = P["wing"]
    for side in (1, -1):
        r = radius_at(sum(w["root"]) / 2) * 0.9
        outline = [(side * r, w["root"][0], w["z"]), (side * w["span"], w["tip"][0], w["z"]),
                   (side * w["span"], w["tip"][1], w["z"]), (side * r, w["root"][1], w["z"])]
        finish(plate(f"Wing_{'R' if side > 0 else 'L'}", outline, (0, 0, 1), t), "hull", hull)

    # horizontal stabilisers at the tail
    st = P["stab"]
    for side in (1, -1):
        r = radius_at(sum(st["root"]) / 2) * 0.9
        outline = [(side * r, st["root"][0], st["z"]), (side * st["span"], st["tip"][0], st["z"]),
                   (side * st["span"], st["tip"][1], st["z"]), (side * r, st["root"][1], st["z"])]
        finish(plate(f"Stab_{'R' if side > 0 else 'L'}", outline, (0, 0, 1), t), "hull", hull)

    # swept vertical fin on top
    f = P["fin"]
    r = radius_at(sum(f["root"]) / 2) * 0.9
    outline = [(0, f["root"][0], r), (0, f["tip"][0], f["height"]),
               (0, f["tip"][1], f["height"]), (0, f["root"][1], r)]
    fin = finish(plate("Fin", outline, (1, 0, 0), t), "hull", hull)

    # nautum logo badge on both sides of the fin
    for side in (1, -1):
        bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=0.07, depth=0.01,
                                            rotation=(0, math.radians(90), 0),
                                            location=(side * (t / 2 + 0.005), f["tip"][0] + 0.02, f["height"] * 0.72))
        finish(bpy.context.object, "accent", fin).name = f"FinBadge_{side}"

    # antenna mast on top, front
    m = P["mast"]
    r = radius_at(m["y"])
    bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=m["radius"] * 2.2, depth=0.02,
                                        location=(0, m["y"], r))
    finish(bpy.context.object, "accent", hull).name = "MastBase"
    bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=m["radius"], depth=m["height"],
                                        location=(0, m["y"], r + m["height"] / 2))
    finish(bpy.context.object, "dark", hull).name = "Mast"

    # round blue hatch on top
    h = P["hatch"]
    bpy.ops.mesh.primitive_cylinder_add(vertices=10, radius=h["radius"], depth=0.02,
                                        location=(0, h["y"], radius_at(h["y"])))
    finish(bpy.context.object, "accent", hull).name = "Hatch"

    # cyan navigation lights on both sides of the nose
    li = P["light"]
    r = radius_at(li["y"])
    for side in (1, -1):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(side * r * 0.97, li["y"], -r * 0.1))
        o = bpy.context.object
        o.scale = (0.02, li["length"], 0.02)
        finish(o, "glow", hull).name = f"NavLight_{side}"

    # dark sensor slot under the nose
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, -1.6, -radius_at(-1.6) * 0.85))
    o = bpy.context.object
    o.scale = (0.3, 0.35, 0.05)
    finish(o, "dark", hull).name = "SensorSlot"
    return hull


def build_rock():
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=1.0)
    o = bpy.context.object
    o.scale = (1.4, 1.0, 0.6)
    o.name = "Rock"
    return finish(o, "rock")


def build_vent():
    bpy.ops.mesh.primitive_cone_add(vertices=7, radius1=0.9, radius2=0.35, depth=2.2, location=(0, 0, 1.1))
    v = finish(bpy.context.object, "vent")
    v.name = "Vent"
    bpy.ops.mesh.primitive_cylinder_add(vertices=7, radius=0.3, depth=0.1, location=(0, 0, 2.22))
    finish(bpy.context.object, "glow", v).name = "VentGlow"
    return v


def build_coral():
    bpy.ops.mesh.primitive_cylinder_add(vertices=5, radius=0.12, depth=1.0, location=(0, 0, 0.5))
    c = finish(bpy.context.object, "coral")
    c.name = "Coral"
    for i, (ang, h) in enumerate(((35, 0.5), (-40, 0.7), (60, 0.35))):
        a = math.radians(ang)
        bpy.ops.mesh.primitive_cylinder_add(vertices=5, radius=0.08, depth=0.6,
                                            location=(math.sin(a) * 0.25, 0, h + 0.25),
                                            rotation=(0, a, 0))
        finish(bpy.context.object, "coral", c).name = f"CoralBranch_{i}"
    return c


def build_nodule():
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.25)
    n = bpy.context.object
    n.scale = (1.0, 1.0, 0.7)
    n.name = "Nodule"
    return finish(n, "nodule")


def add(op, material, parent, name, scale=None, **kw):
    """Add a primitive with bpy.ops.mesh.<op>, colour and parent it."""
    getattr(bpy.ops.mesh, op)(**kw)
    o = bpy.context.object
    if scale:
        o.scale = scale
    finish(o, material, parent).name = name
    return o


# Robots face -Y in Blender (= +Z in three.js), like Triton; the game turns them.

def build_drill_drone():
    bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=0.35, depth=1.4,
                                        rotation=(math.radians(90), 0, 0))
    body = finish(bpy.context.object, "robot")
    body.name = "DrillDrone"
    add("primitive_cone_add", "robot_dark", body, "Drill", vertices=8, radius1=0.35, radius2=0.0,
        depth=0.8, rotation=(math.radians(90), 0, 0), location=(0, -1.1, 0))
    add("primitive_cylinder_add", "robot_dark", body, "Band", vertices=8, radius=0.37, depth=0.12,
        rotation=(math.radians(90), 0, 0), location=(0, 0.3, 0))
    for side in (1, -1):
        add("primitive_cube_add", "robot_dark", body, f"Fin_{side}", scale=(0.5, 0.35, 0.05),
            size=1, location=(side * 0.55, 0.45, 0))
    add("primitive_cube_add", "eye", body, "Eye", scale=(0.3, 0.06, 0.08), size=1,
        location=(0, -0.55, 0.3))
    return body


def build_mine_buoy():
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.6)
    core = finish(bpy.context.object, "robot_dark")
    core.name = "MineBuoy"
    dirs = [(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1),
            (0.7, 0.7, 0), (-0.7, -0.7, 0)]
    for i, (x, y, z) in enumerate(dirs):
        loc = (x * 0.7, y * 0.7, z * 0.7)
        rot = (0, 0, 0)
        if abs(x) > 0.5 or abs(y) > 0.5:
            yaw = math.atan2(y, x)
            rot = (0, math.radians(90), yaw)
        elif z < 0:
            rot = (math.radians(180), 0, 0)
        add("primitive_cone_add", "robot", core, f"Spike_{i}", vertices=5, radius1=0.12,
            radius2=0.0, depth=0.35, location=loc, rotation=rot)
    add("primitive_ico_sphere_add", "eye", core, "Light", subdivisions=1, radius=0.12,
        location=(0, 0, 0.62))
    return core


def build_crawler():
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0.55))
    body = bpy.context.object
    body.scale = (1.3, 1.8, 0.6)
    finish(body, "robot")
    body.name = "Crawler"
    for side in (1, -1):
        add("primitive_cube_add", "robot_dark", body, f"Track_{side}", scale=(0.35, 2.1, 0.45),
            size=1, location=(side * 0.8, 0, 0.25))
    add("primitive_cube_add", "robot_dark", body, "Cab", scale=(0.8, 0.6, 0.4), size=1,
        location=(0, 0.3, 1.05))
    add("primitive_cube_add", "eye", body, "Eye", scale=(0.6, 0.05, 0.12), size=1,
        location=(0, 0.0, 1.05))
    add("primitive_cube_add", "robot", body, "Arm", scale=(0.25, 0.9, 0.25), size=1,
        location=(0, -1.25, 0.75))
    add("primitive_cylinder_add", "robot_dark", body, "Cutter", vertices=8, radius=0.45, depth=0.5,
        rotation=(0, math.radians(90), 0), location=(0, -1.75, 0.45))
    return body


def build_sentinel():
    bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=0.9, depth=0.35, location=(0, 0, 0.18))
    base = finish(bpy.context.object, "robot_dark")
    base.name = "Sentinel"
    add("primitive_uv_sphere_add", "robot", base, "Dome", segments=8, ring_count=4, radius=0.6,
        location=(0, 0, 0.45))
    add("primitive_cylinder_add", "robot_dark", base, "Barrel", vertices=6, radius=0.12, depth=1.0,
        location=(0, 0, 1.25))
    add("primitive_cylinder_add", "eye", base, "Muzzle", vertices=6, radius=0.14, depth=0.08,
        location=(0, 0, 1.78))
    for i in range(3):
        a = 2 * math.pi * i / 3
        add("primitive_cube_add", "robot", base, f"Leg_{i}", scale=(0.25, 0.7, 0.12), size=1,
            location=(math.cos(a) * 0.95, math.sin(a) * 0.95, 0.06), rotation=(0, 0, a + math.pi / 2))
    return base


def build_manta():
    # Logo-like outline, seen from above: pointed wing tips curling back, small tail.
    outline = [(0, -0.9), (0.55, -0.55), (1.6, 0.05), (1.75, 0.35), (1.3, 0.25),
               (0.45, 0.45), (0.12, 0.75), (0, 0.6), (-0.12, 0.75), (-0.45, 0.45),
               (-1.3, 0.25), (-1.75, 0.35), (-1.6, 0.05), (-0.55, -0.55)]
    top = [(x, y, 0.12 if abs(x) < 0.5 else 0.03) for x, y in outline]
    bot = [(x, y, -0.06) for x, y in outline]
    k = len(outline)
    faces = [tuple(range(k)), tuple(range(2 * k - 1, k - 1, -1))]
    faces += [(i, (i + 1) % k, k + (i + 1) % k, k + i) for i in range(k)]
    m = finish(mesh_object("Manta", top + bot, faces), "manta")
    # belly on the underside, slightly smaller
    bverts = [(x * 0.7, y * 0.7, -0.065) for x, y in outline]
    me = mesh_object("Belly", bverts, [tuple(range(k - 1, -1, -1))])
    finish(me, "belly", m)
    add("primitive_cone_add", "manta", m, "Tail", vertices=4, radius1=0.05, radius2=0.0,
        depth=1.1, rotation=(math.radians(-90), 0, 0), location=(0, 1.2, 0))
    return m


def build_wreck():
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0.7))
    hull = bpy.context.object
    hull.scale = (2.2, 6.0, 1.4)
    hull.rotation_euler = (0, math.radians(14), math.radians(8))
    finish(hull, "rust")
    hull.name = "Wreck"
    add("primitive_cone_add", "rust", hull, "Bow", vertices=4, radius1=1.6, radius2=0.0, depth=2.0,
        rotation=(math.radians(90), 0, math.radians(45)), location=(0.2, -4.0, 0.9))
    add("primitive_cube_add", "robot_dark", hull, "Cabin", scale=(1.4, 1.6, 1.0), size=1,
        location=(0.4, 1.4, 1.9))
    add("primitive_cylinder_add", "rust", hull, "Mast", vertices=5, radius=0.1, depth=3.2,
        location=(0.6, -1.2, 2.6), rotation=(math.radians(25), math.radians(15), 0))
    add("primitive_cube_add", "rust", hull, "Debris", scale=(1.0, 1.2, 0.4), size=1,
        location=(2.4, 3.6, 0.2), rotation=(0, 0, math.radians(30)))
    return hull


def build_beacon():
    bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=0.14, depth=0.4)
    b = finish(bpy.context.object, "beacon")
    b.name = "Beacon"
    add("primitive_cone_add", "robot_dark", b, "Tip", vertices=6, radius1=0.14, radius2=0.0,
        depth=0.2, location=(0, 0, -0.3), rotation=(math.radians(180), 0, 0))
    add("primitive_cylinder_add", "glow", b, "Lamp", vertices=6, radius=0.08, depth=0.08,
        location=(0, 0, 0.24))
    return b


def build_crate():
    bpy.ops.mesh.primitive_cube_add(size=0.9)
    c = finish(bpy.context.object, "beacon")
    c.name = "Crate"
    for z in (-0.25, 0.25):
        add("primitive_cube_add", "robot_dark", c, f"Band_{z}", scale=(0.95, 0.95, 0.12), size=1,
            location=(0, 0, z))
    add("primitive_cylinder_add", "glow", c, "Lamp", vertices=6, radius=0.12, depth=0.06,
        location=(0, 0, 0.47))
    return c


def build_battery():
    bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=0.3, depth=0.8)
    b = finish(bpy.context.object, "battery")
    b.name = "Battery"
    add("primitive_cylinder_add", "robot_dark", b, "Cap", vertices=8, radius=0.31, depth=0.15,
        location=(0, 0, -0.35))
    add("primitive_cylinder_add", "robot_dark", b, "Pole", vertices=6, radius=0.1, depth=0.12,
        location=(0, 0, 0.46))
    return b


def build_hull_patch():
    bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=0.5, depth=0.14,
                                        rotation=(math.radians(90), 0, 0))
    p = finish(bpy.context.object, "hull")
    p.name = "HullPatch"
    add("primitive_cube_add", "patch", p, "BarH", scale=(0.6, 0.18, 0.16), size=1)
    add("primitive_cube_add", "patch", p, "BarV", scale=(0.16, 0.18, 0.6), size=1)
    return p


# ---- Bosses: one per dive, several times the size of a robot, same yellow-and-black kit ----

def build_boss_queen():
    """Drill Queen (dive 1): a swimming drill mothership that launches drones."""
    bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=1.1, depth=4.4,
                                        rotation=(math.radians(90), 0, 0))
    body = finish(bpy.context.object, "robot")
    body.name = "BossQueen"
    add("primitive_cone_add", "robot_dark", body, "Drill", vertices=8, radius1=1.1, radius2=0.0,
        depth=2.4, rotation=(math.radians(90), 0, 0), location=(0, -3.4, 0))
    for y in (-1.2, 0.2, 1.5):
        add("primitive_cylinder_add", "robot_dark", body, f"Band_{y}", vertices=8, radius=1.14, depth=0.2,
            rotation=(math.radians(90), 0, 0), location=(0, y, 0))
    for side in (1, -1):
        add("primitive_cube_add", "robot_dark", body, f"Bay_{side}", scale=(0.8, 2.2, 0.7), size=1,
            location=(side * 1.5, 0.4, -0.1))
        add("primitive_cube_add", "eye", body, f"BayLight_{side}", scale=(0.05, 1.6, 0.18), size=1,
            location=(side * 1.92, 0.4, -0.1))
        add("primitive_cube_add", "robot", body, f"Wing_{side}", scale=(1.6, 1.0, 0.1), size=1,
            location=(side * 2.4, 1.3, 0.2), rotation=(0, side * math.radians(-12), 0))
        add("primitive_cylinder_add", "robot_dark", body, f"Thruster_{side}", vertices=8, radius=0.35,
            depth=0.9, rotation=(math.radians(90), 0, 0), location=(side * 0.6, 2.6, 0))
    add("primitive_cube_add", "robot", body, "Fin", scale=(0.12, 1.6, 1.0), size=1, location=(0, 1.0, 1.3))
    for x in (-0.5, 0, 0.5):
        add("primitive_cube_add", "eye", body, f"Eye_{x}", scale=(0.22, 0.08, 0.14), size=1,
            location=(x, -1.6, 0.85))
    return body


def build_boss_harvester():
    """Harvester (dive 2): a giant sea-floor miner; beacons on its glowing hatch hurt it."""
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 1.3))
    body = bpy.context.object
    body.scale = (3.6, 5.0, 1.6)
    finish(body, "robot")
    body.name = "BossHarvester"
    for side in (1, -1):
        for y in (-1.4, 1.4):
            add("primitive_cube_add", "robot_dark", body, f"Track_{side}_{y}", scale=(0.9, 2.4, 1.0),
                size=1, location=(side * 2.3, y, 0.5))
        add("primitive_cube_add", "robot", body, f"Crane_{side}", scale=(0.3, 2.6, 0.3), size=1,
            location=(side * 1.4, 0.4, 2.6), rotation=(math.radians(-18), 0, 0))
    add("primitive_cylinder_add", "robot_dark", body, "Drum", vertices=10, radius=0.95, depth=4.2,
        rotation=(0, math.radians(90), 0), location=(0, -3.0, 0.95))
    for i in range(5):
        add("primitive_cube_add", "robot", body, f"Tooth_{i}", scale=(0.25, 0.3, 2.1), size=1,
            location=(-1.6 + i * 0.8, -3.0, 0.95), rotation=(math.radians(35), 0, 0))
    add("primitive_cube_add", "robot_dark", body, "Cab", scale=(1.8, 1.4, 0.9), size=1, location=(0, -1.2, 2.5))
    add("primitive_cube_add", "eye", body, "Eye", scale=(1.4, 0.06, 0.25), size=1, location=(0, -1.92, 2.55))
    add("primitive_cylinder_add", "robot_dark", body, "Stack", vertices=8, radius=0.35, depth=1.8,
        location=(1.1, 1.8, 2.9))
    add("primitive_cylinder_add", "robot_dark", body, "HatchRim", vertices=10, radius=1.15, depth=0.25,
        location=(0, 0.9, 2.2))
    add("primitive_cylinder_add", "eye", body, "Core", vertices=10, radius=0.9, depth=0.3,
        location=(0, 0.9, 2.25))
    return body


def build_boss_rig():
    """Deep Rig (dive 3): a hovering mining rig; two gun pods (BossPod) bolt on its arms."""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=1.5)
    core = finish(bpy.context.object, "robot_dark")
    core.name = "BossRig"
    add("primitive_torus_add", "robot", core, "Ring", major_segments=12, minor_segments=4,
        major_radius=2.1, minor_radius=0.25)
    add("primitive_ico_sphere_add", "eye", core, "Eye", subdivisions=1, radius=0.6, location=(0, -1.25, 0.1))
    for side in (1, -1):
        add("primitive_cube_add", "robot", core, f"Arm_{side}", scale=(2.2, 0.4, 0.35), size=1,
            location=(side * 2.6, 0, 0))
    for i in range(3):
        a = 2 * math.pi * i / 3 + math.pi / 2
        add("primitive_cone_add", "robot", core, f"Leg_{i}", vertices=6, radius1=0.3, radius2=0.0, depth=2.6,
            location=(math.cos(a) * 0.9, math.sin(a) * 0.9, -2.0), rotation=(math.radians(180), 0, 0))
    add("primitive_cylinder_add", "robot_dark", core, "Mast", vertices=6, radius=0.15, depth=1.6,
        location=(0, 0, 2.0))
    add("primitive_ico_sphere_add", "eye", core, "Beacon", subdivisions=1, radius=0.2, location=(0, 0, 2.85))
    return core


def build_boss_pod():
    """A gun pod of the Deep Rig; shot off one at a time."""
    bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=0.75, depth=1.6, rotation=(math.radians(90), 0, 0))
    pod = finish(bpy.context.object, "robot")
    pod.name = "BossPod"
    add("primitive_cylinder_add", "robot_dark", pod, "Barrel", vertices=6, radius=0.25, depth=1.0,
        rotation=(math.radians(90), 0, 0), location=(0, -1.2, 0))
    add("primitive_cylinder_add", "eye", pod, "Muzzle", vertices=6, radius=0.28, depth=0.1,
        rotation=(math.radians(90), 0, 0), location=(0, -1.72, 0))
    add("primitive_cube_add", "robot_dark", pod, "Band", scale=(1.6, 0.25, 1.6), size=1, location=(0, 0.3, 0))
    return pod


# Deep-sea species: real animals, low-poly. Face -Y like everything else.

def eyes(parent, mat_name, x, y, z, r):
    for side in (1, -1):
        add("primitive_uv_sphere_add", mat_name, parent, f"Eye_{side}", segments=6, ring_count=4,
            radius=r, location=(side * x, y, z))


def build_sp_nautilus():
    bpy.ops.mesh.primitive_torus_add(major_segments=10, minor_segments=6, major_radius=0.42,
                                     minor_radius=0.3, rotation=(0, math.radians(90), 0))
    shell = finish(bpy.context.object, "shell")
    shell.name = "SpNautilus"
    for k, a in enumerate((20, 75, 130, 185)):
        r = math.radians(a)
        add("primitive_cube_add", "stripe", shell, f"Stripe_{k}", size=1, scale=(0.64, 0.08, 0.14),
            location=(0, math.cos(r) * 0.62, math.sin(r) * 0.62), rotation=(r, 0, 0))
    add("primitive_cone_add", "shell", shell, "Hood", vertices=6, radius1=0.3, radius2=0.18, depth=0.35,
        rotation=(math.radians(90), 0, 0), location=(0, -0.62, -0.15))
    for k in range(5):
        a = math.radians(-60 + k * 30)
        add("primitive_cone_add", "stripe", shell, f"Tentacle_{k}", vertices=4, radius1=0.05, radius2=0.0,
            depth=0.6, rotation=(math.radians(100), 0, a * 0.5), location=(math.sin(a) * 0.15, -0.95, -0.2))
    eyes(shell, "pupil", 0.22, -0.6, -0.05, 0.07)
    return shell


def build_sp_isopod():
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0.15))
    body = bpy.context.object
    body.scale = (0.01, 0.01, 0.01)  # an anchor; the plates make the body
    finish(body, "isopod")
    body.name = "SpIsopod"
    for k in range(7):
        y = -0.6 + k * 0.2
        w = 0.5 - abs(k - 2.5) * 0.06
        add("primitive_cylinder_add", "isopod", body, f"Plate_{k}", vertices=8, radius=w, depth=0.22,
            rotation=(math.radians(90), 0, 0), location=(0, y, 0.12), scale=(1.0, 0.5, 1.0))
    add("primitive_cone_add", "isopod", body, "Tail", vertices=6, radius1=0.35, radius2=0.1, depth=0.3,
        rotation=(math.radians(-90), 0, 0), location=(0, 0.95, 0.1), scale=(1.0, 1.0, 0.4))
    for side in (1, -1):
        add("primitive_cylinder_add", "isopod", body, f"Antenna_{side}", vertices=4, radius=0.025, depth=0.8,
            rotation=(math.radians(70), 0, side * math.radians(25)), location=(side * 0.2, -1.0, 0.25))
        for k in range(4):
            add("primitive_cylinder_add", "isopod", body, f"Leg_{side}_{k}", vertices=4, radius=0.03, depth=0.4,
                rotation=(0, side * math.radians(60), 0), location=(side * 0.45, -0.4 + k * 0.25, 0.0))
    eyes(body, "pupil", 0.25, -0.68, 0.22, 0.07)
    return body


def build_sp_angler():
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.55)
    body = finish(bpy.context.object, "angler")
    body.name = "SpAngler"
    body.scale = (0.9, 1.0, 0.85)
    add("primitive_cone_add", "angler", body, "Tail", vertices=4, radius1=0.35, radius2=0.0, depth=0.6,
        rotation=(math.radians(-90), 0, 0), location=(0, 0.75, 0), scale=(0.3, 1.0, 1.0))
    add("primitive_cube_add", "pupil", body, "Mouth", size=1, scale=(0.7, 0.2, 0.18), location=(0, -0.5, -0.12))
    for k in range(5):
        add("primitive_cone_add", "tooth", body, f"Tooth_{k}", vertices=3, radius1=0.04, radius2=0.0, depth=0.16,
            location=(-0.24 + k * 0.12, -0.6, -0.02), rotation=(math.radians(180), 0, 0))
    add("primitive_cylinder_add", "angler", body, "Stalk", vertices=4, radius=0.02, depth=0.7,
        rotation=(math.radians(-40), 0, 0), location=(0, -0.45, 0.65))
    add("primitive_ico_sphere_add", "lure", body, "Lure", subdivisions=1, radius=0.11, location=(0, -0.7, 0.95))
    for side in (1, -1):
        add("primitive_cone_add", "angler", body, f"Fin_{side}", vertices=3, radius1=0.2, radius2=0.0, depth=0.3,
            rotation=(0, side * math.radians(90), 0), location=(side * 0.55, 0.1, 0))
    eyes(body, "tooth", 0.3, -0.35, 0.25, 0.06)
    return body


def build_sp_vampire():
    bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=0.4, radius2=0.12, depth=0.9,
                                    rotation=(math.radians(-90), 0, 0))
    mantle = finish(bpy.context.object, "vampire")
    mantle.name = "SpVampire"
    add("primitive_cone_add", "vampire", mantle, "Web", vertices=8, radius1=0.85, radius2=0.35, depth=0.5,
        rotation=(math.radians(-90), 0, 0), location=(0, -0.65, 0))
    for side in (1, -1):
        add("primitive_cube_add", "vampire", mantle, f"Fin_{side}", size=1, scale=(0.4, 0.22, 0.04),
            location=(side * 0.38, 0.25, 0))
    eyes(mantle, "glow", 0.3, -0.3, 0.2, 0.09)
    return mantle


def build_sp_dumbo():
    bpy.ops.mesh.primitive_uv_sphere_add(segments=8, ring_count=5, radius=0.5)
    bell = finish(bpy.context.object, "dumbo")
    bell.name = "SpDumbo"
    bell.scale = (1.0, 1.0, 1.15)
    for side in (1, -1):
        add("primitive_uv_sphere_add", "dumbo", bell, f"Ear_{side}", segments=6, ring_count=4, radius=0.3,
            location=(side * 0.55, 0, 0.3), scale=(1.0, 0.6, 0.15), rotation=(0, side * math.radians(-25), 0))
    add("primitive_cone_add", "dumbo", bell, "Skirt", vertices=8, radius1=0.7, radius2=0.4, depth=0.35,
        location=(0, 0, -0.6))
    eyes(bell, "pupil", 0.25, -0.38, 0.05, 0.08)
    return bell


def build_sp_yeti():
    bpy.ops.mesh.primitive_uv_sphere_add(segments=8, ring_count=5, radius=0.4, location=(0, 0, 0.35))
    body = finish(bpy.context.object, "yeti")
    body.name = "SpYeti"
    body.scale = (1.0, 1.2, 0.6)
    for side in (1, -1):
        add("primitive_cylinder_add", "yeti", body, f"Arm_{side}", vertices=6, radius=0.12, depth=0.9,
            rotation=(math.radians(80), 0, side * math.radians(-30)), location=(side * 0.45, -0.6, 0.35))
        add("primitive_cone_add", "yeti", body, f"Hair_{side}", vertices=6, radius1=0.22, radius2=0.05, depth=0.5,
            rotation=(math.radians(80), 0, side * math.radians(-30)), location=(side * 0.62, -0.95, 0.33))
        for k in range(3):
            add("primitive_cylinder_add", "yeti", body, f"Leg_{side}_{k}", vertices=4, radius=0.04, depth=0.6,
                rotation=(0, side * math.radians(55), 0), location=(side * 0.5, -0.1 + k * 0.25, 0.15))
    eyes(body, "pupil", 0.12, -0.42, 0.5, 0.05)
    return body


def export(root, folder):
    bpy.ops.object.select_all(action="DESELECT")
    root.select_set(True)
    for child in root.children_recursive:
        child.select_set(True)
    bpy.context.view_layer.objects.active = root
    path = os.path.join(folder, root.name.lower() + ".glb")
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB",
                              use_selection=True, export_yup=True, export_apply=True)
    return path


def main():
    folder = out_dir()
    os.makedirs(folder, exist_ok=True)
    clear_scene()
    builders = (build_triton, build_rock, build_vent, build_coral, build_nodule,
                build_drill_drone, build_mine_buoy, build_crawler, build_sentinel,
                build_manta, build_wreck, build_beacon, build_crate, build_battery,
                build_hull_patch, build_boss_queen, build_boss_harvester, build_boss_rig,
                build_boss_pod, build_sp_nautilus, build_sp_isopod, build_sp_angler,
                build_sp_vampire, build_sp_dumbo, build_sp_yeti)
    written = []
    for i, build in enumerate(builders):
        root = build()
        written.append(export(root, folder))
        root.location.x = i * 6  # spread out for viewing in the UI
    print("Exported:", *written, sep="\n  ")


main()
