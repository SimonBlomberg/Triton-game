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
}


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
        if name == "glow":
            bsdf.inputs["Emission Color"].default_value = COLORS[name]
            bsdf.inputs["Emission Strength"].default_value = 2.0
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
    builders = (build_triton, build_rock, build_vent, build_coral, build_nodule)
    written = []
    for i, build in enumerate(builders):
        root = build()
        written.append(export(root, folder))
        root.location.x = i * 5  # spread out for viewing in the UI
    print("Exported:", *written, sep="\n  ")


main()
