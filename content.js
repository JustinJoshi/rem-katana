window.MEDIA_SIZES = {
  "r7_c": "1.5 MB",
  "r7_d": "1.9 MB",
  "r_face_full": "2.2 MB",
  "r5_5H1": "4.1 MB",
  "s0_orbit": "0.95 MB",
  "r2_e_vs_f": "1.4 MB",
  "r2_timing_grid": "2.0 MB",
  "r1_5up": "1.6 MB",
  "r1_spotfix_sbs": "2.6 MB",
  "s0_sidebyside": "5.4 MB",
  "r2_draft_vs_full": "1.6 MB",
  "r4_cbe_3up": "1.7 MB",
  "r4_1J2_camera": "1.2 MB",
  "r2_step2_sbs": "1.7 MB",
  "r4_1I2_neon": "2.5 MB",
  "r4_step2_sbs": "2.3 MB",
  "r5_b_5up": "1.6 MB",
  "r5_cde_4up": "1.9 MB",
  "r5_5H3": "4.1 MB",
  "r5_5H2": "2.5 MB",
  "r5_5H4": "1.6 MB",
  "r6_4up": "1.8 MB",
  "r5_5H5": "4.8 MB",
  "r6_1e_vs_6a": "2.1 MB",
  "r6_d": "1.7 MB",
  "r7_4up": "1.9 MB",
  "r7_a": "1.5 MB",
  "r7_b": "1.5 MB",
  "r7_1e_vs_7d": "2.1 MB",
  "rf_phase1_compare": "1.0 MB",
  "rf_phase2_compare": "1.1 MB",
  "next_cel3d_vs_r7c": "0.79 MB",
  "rf_6d_vs_rface": "2.5 MB"
};

window.PAGE_CONTENT = {
  tech: {
    nav: {
      best: "Best Takes",
      arch: "Pipeline",
      data: "Findings & Data",
      lineage: "Full Lineage",
      next: "What's Next"
    },
    eyebrow: "3D-First AI Anime R&D · 7 Iterative Rounds + Facial Acting · Dec 2026",
    h1: `Rem Katana: <span class="hl">Deterministic 3D-First</span> Anime Production R&D`,
    lead: `We took a 5.58-second real-life katana stunt reel (hurdle, mid-air twisting flip, low sweep, lunge, overhead celebration), reconstructed the exact 3D kinematics in <strong>Blender 5.3</strong> via monocular mocap (<code>GVHMR</code>), and iteratively engineered a two-stage generative pipeline (<strong>Wan 2.2 Animate 14B</strong> + character-matted <strong>Illustrious SDXL LoRA</strong> repaint) across 7 controlled rounds plus dedicated facial-acting R&D. Below are the <strong>settled best takes first</strong>, followed by measured findings and the complete chronological lineage.`,
    modeHint: `<strong>Technical mode active</strong> — exact model architectures, exposure-sheet timing, ControlNet weights, and measured metrics. Use the top-right switch for a plain-English breakdown.`,
    specs: [
      "Clip: 134 frames · 5.58 s @ 24 fps (Shot 4 trick run)",
      "Stage 1: Wan 2.2 Animate 14B (544×960, 6 steps, SageAttention)",
      "Stage 2: waiIllustriousSDXL_v170 + arc5_remmaid LoRA (dn=0.28, OpenPose + MiDaS Depth 0.5)",
      "Streaming: Fast-start H.264 High · 70.9 MB total (down from 555 MB raw)"
    ],
    kpis: [
      {
        label: "Structural Faults",
        val: "31 → 0",
        cls: "c-ok",
        sub: `<code>31</code> faults on twos &rarr; <code>12</code> on ones (<code>1·c</code>) &rarr; <strong>0</strong> clipped feet &amp; <strong>0</strong> twin swords by Round 7`
      },
      {
        label: "Hold Face Sharpness",
        val: "1.94×",
        cls: "c-rem",
        sub: `Measured in <code>5·a</code>: Laplacian <code>1,418</code> vs <code>730</code>; holds occupy <strong>93 / 134</strong> frames (69%)`
      },
      {
        label: "Directed Acting Overhead",
        val: "+2.6 s",
        cls: "c-purple",
        sub: `Full 134f LIA <code>face_video</code> (6 beats + 3f blink) adds <strong>+2.6 s</strong> Wan GPU over <code>6·d</code>`
      },
      {
        label: "Sheet-Driven FX Cost",
        val: "0 s GPU",
        cls: "c-warn",
        sub: `<code>5·H1–H5</code> fire deterministically off the exposure sheet on CPU (<code>53–238 s</code>)`
      }
    ],
    best: {
      kicker: "What We Ended Up On",
      title: "The Four Settled Best Takes",
      sub: `Every round solved a specific failure mode until four clear winners emerged across clean anime cinematography, maximum readability, frame-exact facial acting, and stylized post-production. Click any poster to stream on demand (<code>preload="none"</code> + HTTP Range).`,
      cards: [
        {
          slug: "r7_d",
          badge: "Anime Pick · 7·d",
          badgeCls: "ok",
          title: `Pure 3D "Upside-Down V" Arc`,
          desc: `Reconstructs <code>1·e</code>'s punchy 4-beat ending eye-flow natively in Blender 3D (<code>az=0°</code>, <code>roll=0°</code>): locked wide flip tripod &rarr; right lunge &rarr; rising center celebration &rarr; down-left sweep &rarr; subtle pull-out finish. Zero follow-cam jiggle, zero clipped feet, single katana.`,
          meta: `1,339 s GPU · bg_diff 0.24 · paint_diff 27.8`
        },
        {
          slug: "r7_c",
          badge: "Clarity Pick · 7·c",
          badgeCls: "rem",
          title: `Minimalist Outside-Observer Camera`,
          desc: `One completely frozen wide 3D tripod across all complex acrobatics (<code>t=0–70</code>), bridged into hero framing at <code>t=73–74</code> with smooth Gaussian rail tracking (<code>σ=8 f</code>) through the finish. Crystal-clear single katana even mid-flip and cleanest final silhouette.`,
          meta: `1,317 s GPU · bg_diff 0.23 · paint_diff 28.9`
        },
        {
          slug: "r_face_full",
          badge: "Facial Acting Pick · F·3a",
          badgeCls: "purple",
          title: `Full 134f Emotion-Directed Take`,
          desc: `6 deterministic emotional beats + a crisp 3-frame mid-lunge blink (<code>t=83–85</code>) on <code>6·a</code>'s 3D beat-cameras: crouch grit &rarr; flip battle cry &rarr; lunge grit + blink &rarr; overhead shout &rarr; closed-eye <code>^ ^</code> laugh &rarr; warm open-eye hero finish via Human Expression Bank + per-beat repaint + 512² Face-ROI.`,
          meta: `1,438 s GPU · Wan 265.6 s + paint + 91f Face-ROI`
        },
        {
          slug: "r5_5H1",
          badge: "Stylized FX Pick · 5·H1",
          badgeCls: "warn",
          title: `Sakuga Overdrive (Sheet-Triggered)`,
          desc: `Built on Round 5's flip-grammar base (<code>5·c</code>). Every ink impact frame, katakana slam, smear, and whip fires deterministically from the exposure sheet's beat types (<code>snap</code>, <code>key</code>, <code>impact</code>) rather than brittle optical-flow motion detectors. Zoom strictly capped <code>≤ 1.35×</code>.`,
          meta: `0 s extra GPU · 68 s CPU (+22 s prep)`
        }
      ],
      beforeAfterTitle: "Direct Before / After Proof",
      beforeAfterSub: `Side-by-side comparisons isolating the two biggest late-stage leaps: replacing accidental 2D follow-cam crops with grounded 3D cameras (left), and replacing static repaint with full two-stage facial direction (right).`,
      ba1Labels: ["1·e (2D crop on follow-cam)", "7·d (Grounded 3D V-arc)"],
      ba1Cap: `<strong>Camera leap (1·e &rarr; 7·d):</strong> eliminates the clipped flip foot on the right edge, removes up to 110 px of background drift during holds, and erases the persistent ending twin sword while keeping anime beat punch.`,
      ba2Labels: ["6·d (Ref swap only, static paint)", "F·3a (Human face_video + beat paint + Face-ROI)"],
      ba2Cap: `<strong>Facial acting leap (6·d &rarr; F·3a):</strong> watch 0:03–0:05. <code>6·d</code> smiles prematurely during the lunge and drifts into accidental closed eyes at finish; <code>F·3a</code> holds fierce grit with an exact 3-frame blink, shouts wide open, hits curved <code>^ ^</code> laugh eyes, and snaps wide open for the hero smile.`
    },
    arch: {
      kicker: "System Architecture",
      title: "Naive AI Video vs. Settled 3D-First Production Stack",
      sub: `Why generating anime directly from text/video breaks on acrobatics, and how decoupling 3D kinematics, anime timing, video diffusion, and character-matted repaint makes every lever deterministic.`,
      oldTitle: "Naive End-to-End AI Video (What Fails)",
      oldTag: "Entangled motion, camera & identity",
      oldSteps: [
        { t: "Raw Prompt / Single-Pass V2V", d: "Model invents joints, perspective, and background simultaneously from noise.", c: "Breaks on flips", hot: true },
        { t: "Uniform 24 fps or Naive Twos", d: "70°/frame mid-air rotation causes skirt bloom, vanished limbs, or game-cutscene float.", c: "31+ faults", hot: true },
        { t: "Static Follow-Cam + Global Repaint", d: "Background boils, ghost figures appear in trees, and static prompts shut open mouths.", c: "Zero control", hot: true }
      ],
      newTitle: "Settled Rem Katana Stack (Round 7 + Phase F)",
      newTag: "Decoupled & deterministic",
      newSteps: [
        { t: "1. GVHMR Mocap → Blender 5.3 Rig & Grounded 3D Beat-Cams", d: "Exact 3D skeleton, clean painted park plate, depth pass, and 0°-roll locked/rail cameras (r7_blender_cams.py).", c: "~80 s CPU", ok: true },
        { t: "2. Anime Exposure Sheet (e1_safesnap, 134 drawings on ones)", d: "Key holds become slow drifts; big post-flip teleports capped (+19f → +12f) to prevent twin-sword splits.", c: "Deterministic", ok: true },
        { t: "3. Stage 1: Wan 2.2 Animate 14B on Green Matte + LIA face_video", d: "Zero-overlap cut@74 with beat-matched refs + Human Expression Bank driving LIA motion_encoder (SageAttention on).", c: "265 s GPU", ok: true },
        { t: "4. Stage 2: Character-Only SDXL LoRA Repaint + 512² Face-ROI", d: "Keyed over clean Blender plate (0 bg boil). dn=0.28 + OpenPose + MiDaS depth 0.5 + per-beat emotion prompts + skin-guarded Face-ROI.", c: "~1,150 s GPU", ok: true },
        { t: "5. Sheet-Triggered 2D/3D Compositing & Sakuga FX", d: "Blender hand trails, ink impact frames, katakana slams, and virtual cameras fire off x-sheet metadata.", c: "0 s GPU", ok: true }
      ]
    },
    data: {
      kicker: "Measured Evidence & Takeaways",
      title: "Everything We Learned — Backed by Measurements",
      sub: `Instead of guessing by eye alone, we instrumented face crops, background drift, mouth/iris aperture ratios, and 1:1 fault audits across rounds.`,
      chartA: {
        title: "Chart 1 · Why Anime Holds Look Better (Round 5·a)",
        sub: "Every face cropped via blue-hair detection across all 134 frames of 1·e (93 hold frames vs. 41 snap/moving frames).",
        metrics: [
          {
            name: "Laplacian Sharpness (higher = crisper)",
            note: "1.94× sharper on holds",
            rows: [
              { lbl: "Hold frames", val: "1,418", pct: 100, cls: "ok" },
              { lbl: "Snap frames", val: "730", pct: 51.5, cls: "warn" }
            ]
          },
          {
            name: "Keyframe Color Distance (lower = on-model)",
            note: "Closer to reference keyframe",
            rows: [
              { lbl: "Hold frames", val: "0.70", pct: 70, cls: "rem" },
              { lbl: "Snap frames", val: "0.84", pct: 84, cls: "rose" }
            ]
          },
          {
            name: "Frame-to-Frame Face Flicker (lower = steadier)",
            note: "26% less temporal jitter",
            rows: [
              { lbl: "Hold frames", val: "29.0", pct: 64, cls: "ok" },
              { lbl: "Snap frames", val: "39.0", pct: 86, cls: "rose" }
            ]
          }
        ]
      },
      chartB: {
        title: "Chart 2 · Stage-2 Repaint & Facial Acting (Phase F·2)",
        sub: "Identical 60-frame Act 2 Wan output (r_face_2_human) painted three ways. Static prompting wiped out 80% of the open shout mouth.",
        metrics: [
          {
            name: "Shout Mouth Openness % (higher = expressive)",
            note: "Per-beat recovers 3.3× over static",
            rows: [
              { lbl: "Raw Wan", val: "19.1%", pct: 100, cls: "rem" },
              { lbl: "2A Static", val: "3.9%", pct: 20.4, cls: "rose" },
              { lbl: "2B Per-Beat", val: "12.8%", pct: 67.0, cls: "ok" },
              { lbl: "2C +Face-ROI", val: "12.5%", pct: 65.6, cls: "purple" }
            ]
          },
          {
            name: "Closed-Laugh Visible Iris % (lower = tighter shut)",
            note: "Clean curved ^ ^ shut eyes",
            rows: [
              { lbl: "Raw Wan", val: "6.44%", pct: 100, cls: "warn" },
              { lbl: "2A Static", val: "3.42%", pct: 53.1, cls: "rose" },
              { lbl: "2B Per-Beat", val: "2.30%", pct: 35.7, cls: "ok" },
              { lbl: "2C +Face-ROI", val: "2.33%", pct: 36.2, cls: "purple" }
            ]
          },
          {
            name: "Face Temporal Flicker (lower = smoother)",
            note: "Face-ROI sharpened & lowered flicker",
            rows: [
              { lbl: "Raw Wan", val: "34.86", pct: 100, cls: "warn" },
              { lbl: "2B Per-Beat", val: "27.70", pct: 79.5, cls: "rem" },
              { lbl: "2C +Face-ROI", val: "27.23", pct: 78.1, cls: "ok" }
            ]
          }
        ]
      },
      lessons: [
        {
          num: "Lesson 01 · Timing Physics",
          title: "Anime Holds Are an Error-Hiding Engine",
          body: `Hold frames score <strong>1.94× sharper</strong> and <strong>26% steadier</strong> than transition frames. Because holds occupy 93 of 134 frames while ugly snaps flash past in 1–2 frames, anime timing concentrates viewer attention on the diffusion model's highest-fidelity outputs.`
        },
        {
          num: "Lesson 02 · Ones vs. Twos",
          title: "Draw on Ones, But Keep Anime Spacing",
          body: `Classic twos (12 drawings/s) break 70°/frame mid-air flips and cause <code>31</code> faults. Redoing the shot on ones cut faults to <code>12</code> (-61%). Keeping <code>e</code>'s anime exposure sheet on ones—turning static holds into subtle slow drifts—gives TV-anime punch with zero choppiness.`
        },
        {
          num: "Lesson 03 · 3D Cinematography",
          title: "Grounded 3D Beat-Cameras Beat 2D Crops & Dutch Roll",
          body: `Cropping a moving Blender follow-cam left up to <code>110 px</code> of hold drift and clipped her flip foot. Moving to true 3D Blender cameras fixed parallax, but Round 6's alternating azimuths (<code>−9°/+7°</code>) and Dutch roll caused dizziness. Locking <code>az=0°, roll=0°</code> in Round 7 solved observer anchoring.`
        },
        {
          num: "Lesson 04 · Prop Coherence",
          title: "Cap Snap Teleports to Kill Twin Swords",
          body: `When a single-frame snap jumped <code>+19</code> rig frames (<code>t=95</code>), Wan hallucinated a persistent second sword in her left hand. Capping large transitions to a 3-frame eased snap (<code>max Δf +13</code>) plus MiDaS depth ControlNet at <code>0.5</code> and explicit empty-left-hand prompting eliminated the twin sword on the first try.`
        },
        {
          num: "Lesson 05 · Chunking & Ref Swaps",
          title: "Zero-Overlap Snap Cuts Beat Overlap Blending",
          body: `Cutting Wan cleanly on a major camera beat (<code>t=74</code>, the lunge crash-dolly) with zero frame overlap cut Wan GPU time from <code>292–356 s</code> down to <code>263 s</code> and enabled mid-shot expression reference swaps (focused battle ref &rarr; triumphant cheer ref) behind an invisible edit.`
        },
        {
          num: "Lesson 06 · Two-Stage Facial Acting",
          title: "Human Face Drivers + Per-Beat Repaint + Hybrid Blinks",
          body: `Legacy 1-frame full-body refs fed Wan's LIA <code>FaceEncoder</code> her apron instead of her face. A 512² Human Expression Bank drives macro apertures accurately, per-beat Stage-2 tags prevent static repaint from shutting mouths, and pairing a 4f Stage-1 lid dip with a 3f Stage-2 <code>closed eyes</code> beat overcomes stride-4 <code>CausalConv1d</code> damping to lock crisp 3-frame blinks.`
        }
      ]
    },
    lineage: {
      kicker: "Chronological R&D Lineage",
      title: "How We Grew: Stage 0 to Round 7 + Facial Acting",
      sub: `Walk through the exact order we built, broke, measured, and fixed the pipeline. Filter to any round or scroll chronologically—every video stays unloaded until scrolled near or clicked.`,
      filters: [
        { id: "all", label: "All Stages (8)" },
        { id: "s0", label: "0 · 3D Source" },
        { id: "r1", label: "R1 · First Pass" },
        { id: "r2", label: "R2 · Timing a–g" },
        { id: "r4", label: "R4 · On Ones" },
        { id: "r5", label: "R5 · Holds & FX" },
        { id: "r6", label: "R6 · 3D Beat-Cams" },
        { id: "r7", label: "R7 · Grounded 3D" },
        { id: "rf", label: "Phase F · Facial Acting" }
      ],
      chapters: [
        {
          id: "s0",
          badge: "Stage 0 · 8 Dec",
          title: "3D Kinematic Foundation (GVHMR → Blender 5.3)",
          meta: "915 frames @ 60 fps · 5 shots rebuilt · 0 GPU diffusion",
          boxCls: "",
          test: `Can we reconstruct complex real-world acrobatics (katana hurdle, mid-air twisting flip, low sweep, lunge, celebration) into an exact, inspectable 3D Blender rig before spending a single second on diffusion GPUs?`,
          how: `<code>GVHMR</code> extracts world-space 3D SMPL body motion from the source Instagram reel; Blender 5.3 retargets that motion onto a 3D mannequin with matched focal length, camera path, OpenPose skeleton projection, inverse depth, and clean background plate.`,
          result: `Exact joint continuity through every inverted flip frame. Because the motion lives in 3D, we can orbit the camera 360°, re-time frames arbitrarily, and render pixel-locked mattes and depth passes on demand.`,
          blocks: [
            {
              type: "grid2",
              items: [
                { slug: "s0_sidebyside", labels: ["Real-Life Source Reel", "Blender 3D Rebuild"], cap: "Full reel side-by-side. All Rem Katana rounds use Shot 4 (the second trick run, frames 474–809)." },
                { slug: "s0_orbit", labels: ["360° 3D Orbit Inspection"], cap: "Free-camera orbit around the reconstructed 3D motion confirming foot contact, twist axis, and weapon trajectory." }
              ]
            }
          ]
        },
        {
          id: "r1",
          badge: "Round 1 · 8 Dec",
          title: "First Pass on Twos: Base Wan, LoRA Paint-Over & Spot-Fix Audit",
          meta: "Wan 2.2 Animate 544×960 (~3 min) · SDXL LoRA paint 816×1440 (~9 min) · 68 drawings on twos",
          boxCls: "",
          test: `Compare three character strategies on the exact same 3D skeleton and seed: <b>A</b> (no LoRA), <b>A + LoRA paint-over</b> (redrawing only Rem via matte at 0.40 strength with OpenPose ControlNet), and <b>B</b> (starting Wan from a LoRA keyframe). Then test single-frame box inpainting to repair faults.`,
          how: `Trained a classic maid Rem LoRA (<code>arc5_remmaid</code>, kohya dim 16, 8 epochs, 42 curated Illustrious images, 19 min on PC). Keyed Wan output over a still painted park plate so the background cannot boil. Audited all 68 drawings for box spot-fixes (42 redraws, 199 s GPU).`,
          result: `<strong>A + LoRA paint-over won cleanly:</strong> crisp frills, headdress, and clean non-boiling park plate, whereas B let Wan stretch her hair into a blue streak mid-flip. Spot-fixing cleared <code>7/18</code> single-frame faults (ghost Rem, stray blobs), but proved that <strong>evaluating one drawing at a time misses multi-frame flicker</strong> (blinking trees, purple skirt lining) and box redraws at 0.45–0.65 can hallucinate pagodas or street signs.`,
          blocks: [
            {
              type: "wide",
              slug: "r1_5up",
              labels: ["Reel", "3D Motion", "A · No LoRA", "A + LoRA Paint (Best)", "B · LoRA Start"],
              cap: "All five passes synchronized frame-for-frame on the identical 3D skeleton, seed, and painted background plate."
            },
            {
              type: "spot_img",
              slug: "r1_spotfix_sbs",
              labels: ["Before (A + LoRA Paint)", "After Box Spot-Fixes"],
              cap: "Spot-fix A/B: catches isolated 1-frame artifacts (pop ≤ 1.6), but cannot fix structural multi-frame errors without playback checks.",
              img: "img/spotfix_sheet.jpg",
              imgCap: "Complete fault audit sheet (green = kept fix, orange = rejected for popping against neighbors)."
            }
          ]
        },
        {
          id: "r2",
          badge: "Round 2 · 8–9 Dec",
          title: "Anime Timing Matrix (a–g), Smear Physics & Step 2 Fixes",
          meta: "7 timing/FX drafts (384×672, 4 steps) · e picked (66 drawings, 61 s) · Step 2 full quality",
          boxCls: "",
          test: `Why did full-frame animation feel like a 3D video-game cutscene? We held the 3D motion, keyframe, and seed constant across 7 drafts (<code>a</code> twos, <code>b</code> mixed, <code>c</code> ones, <code>d</code> agent exposure sheet, <code>e</code> anime retime with held keys + snaps, <code>f</code> post smears, <code>g</code> Rem dance FX kit), plus draft-vs-full fidelity and wardrobe/framing fixes.`,
          how: `Retimed the 3D rig into held poses (3–6 frames), 1–2 frame snaps, anticipation dips before the hurdle and lunge, and moving holds. Tested diffusion smear tags (<code>e</code>, <code>dn=0.65</code>) against Blender hand trails + directional character blur (<code>f</code>). Added black bike shorts and 1.45× wider flip framing in Step 2, plus depth ControlNet at <code>0.28</code> paint-over.`,
          result: `<strong>Three major discoveries:</strong> (1) Twos (<code>a</code>) completely break the 70°/frame flip; (2) Retimed holds + snaps (<code>e</code>) looked most like TV anime at half the GPU cost (<code>61 s</code>); (3) <strong>Diffusion models do not draw real anime smears</strong>—post compositing (<code>f</code>/<code>g</code>) won decisively. Drafts (<code>61 s</code>) also matched full renders (<code>218 s</code>, 3.6× cost) on timing reads, validating fast draft iteration.`,
          blocks: [
            {
              type: "wide",
              slug: "r2_timing_grid",
              labels: ["Top: Reel · a (Twos) · b (Mixed)", "Mid: c (Ones) · d (Sheet) · e (Retime)", "Bot: f (Post FX) · g (Dance Kit)"],
              cap: "All seven timing & FX drafts playing simultaneously on the exact same motion, keyframe, and seed."
            },
            {
              type: "grid3",
              items: [
                { slug: "r2_e_vs_f", labels: ["e · Model Smears", "f · Post Layers"], cap: "Model smear tags only sharpen + add green fringe; Blender trails + blur read cleanly as toggleable layers." },
                { slug: "r2_draft_vs_full", labels: ["Draft (61 s)", "Full (218 s)"], cap: "3.6× GPU buys crisp lines and sword geometry, while timing reads identically in fast drafts." },
                { slug: "r2_step2_sbs", labels: ["Step 2 Clean", "Step 2 Light FX"], cap: "e at full quality with bike shorts under the skirt, 1.45× wider flip framing, and depth ControlNet." }
              ]
            }
          ]
        },
        {
          id: "r4",
          badge: "Round 4 · 9 Dec",
          title: "Everything Redone on Ones (1·c, 1·b, 1·e & Effects Portfolios)",
          meta: "134 drawings (ones) · 544×960, 6 steps, SageAttention on · Faults cut 31 → 12",
          boxCls: "",
          test: `When we render every frame as its own drawing (ones) at full quality with SageAttention, does <code>1·c</code> (smooth ones) beat <code>1·e</code> (anime spacing where holds become slow drifts)? And how do 15 CPU-only post-FX experiments (<code>1·H</code>, <code>1·I</code>, <code>1·J</code>) behave on a cleaner base?`,
          how: `Rebuilt <code>1·c</code> (1,501 s), <code>1·b</code> (1,158 s), and <code>1·e</code> (1,644 s) on ones with shorts keyframe, wide hurdle/flip, Rem-only repaint (<code>0.28 + depth</code>), and playback-checked spot fixes. Ported all 15 effects builds under a strict <code>zoom ≤ 1.35×</code> automated gate.`,
          result: `<strong>Ones changed the verdict on <code>e</code>:</strong> faults dropped from <code>31 → 12</code>, making <code>1·c</code> clean enough to stand alone—yet <strong><code>1·e</code> became the breakthrough</strong> because it kept anime hold/snap punch with zero twos choppiness. On ones, tracking-heavy FX like <code>1·I2</code> (Neon Grid) and <code>1·J2</code> (Camera Operator, hiding 9/12 faults) leaped ahead, while a remaining flaw surfaced: the Blender follow-cam still clipped her foot on the right edge mid-flip.`,
          blocks: [
            {
              type: "wide",
              slug: "r4_cbe_3up",
              labels: ["1·c · Smooth Ones", "1·b · Mixed (Ones→Twos)", "1·e · Anime Spacing on Ones"],
              cap: "Same frames, keyframe, and seed on full-quality ones. Notice how 1·e's ending hold-snap-hold-snap rhythm feels far punchier than 1·c."
            },
            {
              type: "grid3",
              items: [
                { slug: "r4_step2_sbs", labels: ["1·c Clean", "1·Step 2 Light FX"], cap: "On ones, ink impacts and katakana land on crisp single frames as pure style instead of hiding landing errors." },
                { slug: "r4_1I2_neon", labels: ["1·I2 · Neon Night Grid (Pick)"], cap: "From-scratch FX pick on ones: camera-matched 3D neon floor grid and Blender shockwave rings track smoothly at 24 fps." },
                { slug: "r4_1J2_camera", labels: ["1·J2 · Camera Operator (Pick)"], cap: "Fault-hiding pick on ones: 9 hidden, 1 reduced, 2 visible of 12 faults using pure framing & 1-frame holds." }
              ]
            }
          ]
        },
        {
          id: "r5",
          badge: "Round 5 · 9 Dec",
          title: "Measuring Holds, Flip Grammar (5·c–e) & Sheet-Triggered FX (5·H1–H5)",
          meta: "1·e baseline · CPU hold metrics · 5·c base (1,605 s) · 5·H1–H5 (0 GPU, 53–238 s CPU)",
          boxCls: "ok",
          test: `Quantify <em>why</em> <code>1·e</code>'s holds look better (<code>5·a</code>); test pure post-production camera locking/push/shake (<code>5·b</code>); extend <code>e</code>'s hold/snap grammar into the flip (<code>5·c</code>), design a separate locked camera (<code>5·d</code>), or add more keys (<code>5·e</code>); and drive all five H effects directly from the exposure sheet.`,
          how: `<code>5·a</code> scored all 134 faces by keyframe distance, Laplacian sharpness, and flicker. <code>5·b</code> undid background drift from the Blender plate in 8 s CPU. <code>5·c</code> added a 6-frame hang with slow drift at the flip apex. All <code>5·H1–H5</code> takes shared one timing module firing effects off sheet tags (<code>snap</code>, <code>key</code>, <code>impact</code>) with automated camera-lock verification inside holds.`,
          result: `<strong>Data confirmed the theory:</strong> holds are 1.94× sharper. <code>5·b</code> exposed that <code>1·e</code>'s follow-cam drifted up to <code>110 px</code> inside holds (needing 1.31× overscan to lock in 2D). <code>5·c</code> kept holds steady 54% of the time with lowest face flicker (<code>27.6</code>); <code>5·e</code> (20 keys) turned rhythm to mush (29% steady). Driving <code>5·H1–H5</code> from the sheet made every beat lock cleanly, establishing <strong><code>5·H1</code> Sakuga Overdrive</strong> as our stylized FX pick.`,
          blocks: [
            {
              type: "grid2",
              items: [
                { slug: "r5_b_5up", labels: ["As-Is", "Still Holds", "Face Push", "Snap Shake", "All Three"], cap: "5·b (8 s CPU): locking background drift in 2D post works, but long follow-cam drifts require up to 1.31× overscan." },
                { slug: "r5_cde_4up", labels: ["1·e", "5·c · Flip Grammar", "5·d · Designed Cam", "5·e · More Keys"], cap: "5·c wins on steady holds (54%) and big snaps (27 px); 5·e proves cramming in extra keys ruins anime spacing." }
              ]
            },
            {
              type: "details",
              summary: "Expand all 4 companion Round 5 Sheet-Triggered FX Takes (5·H2 Ice, 5·H3 Panels, 5·H4 Virtual Cam, 5·H5 Hyperpop)",
              items: [
                { slug: "r5_5H2", title: "5·H2 · Ice Magic", cap: "Light trails strictly on snaps; glow and spell titles in holds; ice erupts on landing key (109 s CPU)." },
                { slug: "r5_5H3", title: "5·H3 · Multicam Panels", cap: "Every comic page cut initiates on a snap frame and captions land on keys (53 s CPU)." },
                { slug: "r5_5H4", title: "5·H4 · Virtual Camera", cap: "Strictly locked camera inside every hold (verified by build gate), moving only on snaps (238 s CPU)." },
                { slug: "r5_5H5", title: "5·H5 · Hyperpop Arcade", cap: "Rhythm-game lane bars map 1:1 to the exposure sheet's holds and snaps (89 s CPU)." }
              ]
            }
          ]
        },
        {
          id: "r6",
          badge: "Round 6 · 9 Dec",
          title: "True 3D Beat-Cameras, Safe-Snap Sword Fix & Zero-Overlap Cut@74",
          meta: "4 isolated levers (6·a–6·d) · 1,243–1,329 s GPU · Wan fastest at 263 s · checks.py passed",
          boxCls: "",
          test: `Test four structural levers untouched in Rounds 1–5: <code>6·a</code> real 3D locked/cut Blender cameras (replacing 2D crops), <code>6·b</code> capped snap deltas + depth 0.5 to kill the twin sword, <code>6·c</code> Gaussian world-space pose pushing in Blender, and <code>6·d</code> zero-overlap Wan cutting at <code>t=74</code> with beat-matched expression refs.`,
          how: `<code>tools/r6_blender_shot.py</code> baked locked 3D tripods during the flip (0 clipped feet) and 2-frame 3D crash-dollies into the lunge. <code>6·b</code> split the +19f celebration teleport into a 3-frame eased snap <code>[0.44, 0.68, 0.88]</code>. <code>6·d</code> inpainted two face-only refs on the exact same green-key body (<code>focused</code> for 0–73, <code>cheer</code> for 74–133) and ran two zero-overlap Wan chunks.`,
          result: `<strong>Massive leap across all four levers:</strong> <code>6·a</code> delivered genuine 3D parallax and centered the flip; <code>6·b</code> killed the persistent twin sword on the first try; <code>6·c</code> proved Blender pose pushing gives dramatic silhouettes; and <strong><code>6·d</code></strong> ran Wan fastest (<code>263 s</code>) with an invisible edit hidden inside the <code>t=74</code> lunge crash-dolly. Remaining issue: <code>6·a</code>'s alternating azimuth swings (<code>−9°/+7°/−6°/+6°</code>) and 3.5° Dutch roll felt dizzying.`,
          blocks: [
            {
              type: "wide",
              slug: "r6_4up",
              labels: ["6·a · 3D Beat-Cams", "6·b · Safe-Snap Sword Fix", "6·c · Pushed Poses", "6·d · Cut@74 + Expr Refs"],
              cap: "All four Round 6 levers side-by-side. Every run passed automated checks.py (bg_diff 0.30–0.35)."
            },
            {
              type: "grid2",
              items: [
                { slug: "r6_1e_vs_6a", labels: ["1·e (2D Follow-Cam Crop)", "6·a (True 3D Blender Cams)"], cap: "Direct A/B: centered unclipped flip, real 3D parallax, and single katana—at the cost of slight Dutch-tilt dizziness." },
                { slug: "r6_d", labels: ["6·d · Round 6 Pick (Zero-Overlap Cut@74)"], cap: "Cleanest start-to-finish Round 6 take and fastest Wan pass (263 s) with mid-shot expression ref swap." }
              ]
            },
            {
              type: "image",
              img: "img/r6_refs_check.jpg",
              imgCap: "6·d face-only reference swaps on the exact same body, bike shorts, katana, and green matte: original | focused battle (t=0–73) | triumphant cheer (t=74–133)."
            }
          ]
        },
        {
          id: "r7",
          badge: "Round 7 · 9–10 Dec",
          title: "Grounded 3D Camera Mechanics & Deterministic Body-Vector Matrix",
          meta: "Identical clean baseline (e1_safesnap, taller backdrop, cut@74, depth 0.5) · ONLY camera model varies",
          boxCls: "ok",
          test: `Hold every non-camera fix constant (<code>e1_safesnap</code>, taller seamless backdrop, zero-overlap <code>cut@74</code>, focused/cheer refs, depth <code>0.5</code>, single-sword prompt) and isolate four grounded <code>0°</code>-roll 3D camera philosophies: <code>7·a</code> single-axis 0°, <code>7·b</code> deterministic Body-Vector <code>A(t)</code>, <code>7·c</code> minimalist tripod + rail, and <code>7·d</code> pure 3D Upside-Down V.`,
          how: `<code>tools/r7_blender_cams.py</code> implemented all four modes in Blender. For <code>7·b</code>, we computed a per-frame deterministic Intention Vector <code>A(t) = 0.40·Gaze + 0.30·MeshFrontNormal + 0.30·CoGLean</code> directly from <code>P0.body</code> polygon normals and <code>P0.rig</code> joints to open lead room and apply aligned glide (<code>≤ ±1.1°</code>, <code>0°</code> roll).`,
          result: `<strong>Completely cured 6·a's dizziness and sky-seam</strong> while keeping 0 clipped feet, 0 twin swords, and <code>bg_diff 0.23–0.24</code>. <code>7·b</code> validated that 3D body-surface normals deterministically reproduce natural eye-leading flow. <strong><code>7·c</code></strong> emerged as our overall <strong>Clarity Pick</strong> (effortless readability) and <strong><code>7·d</code></strong> as our <strong>Anime Pick</strong> (punchy 4-beat Upside-Down V rhythm perfected natively in 3D).`,
          blocks: [
            {
              type: "wide",
              slug: "r7_4up",
              labels: ["7·a · Grounded 0°", "7·b · Body-Vector A(t)", "7·c · Minimalist (Clarity Pick)", "7·d · 3D V-Arc (Anime Pick)"],
              cap: "Controlled 4-way matrix: identical pose, timing, seed, refs, and depth—only the Blender 3D camera model changes."
            },
            {
              type: "grid2",
              items: [
                { slug: "r7_a", labels: ["7·a · Grounded Single-Axis (0° az, 0° roll)"], cap: "Strips alternating azimuths and Dutch roll out of 6·a; dead-level hedge horizon throughout (1,322 s GPU)." },
                { slug: "r7_b", labels: ["7·b · Deterministic Body-Vector A(t)"], cap: "Evaluates 3D mesh front normals + gaze + CoG lean to open lead room smoothly without overshoot (1,318 s GPU)." }
              ]
            }
          ]
        },
        {
          id: "rf",
          badge: "Phase F · 9 Dec",
          title: "Facial Mapping, Guided Emotion & Hybrid 3-Frame Blink R&D",
          meta: "LIA FaceAdapter audit · 4 drivers A/B · 3 Stage-2 recipes · Full 134f validation (1,438 s GPU)",
          boxCls: "purple",
          test: `Solve frame-accurate anime facial acting inside a continuous Wan chunk without installing any extra models or LoRAs—covering fierce grit, a 3-frame mid-lunge blink, wide-open shout, curved <code>^ ^</code> closed-eye laugh, and warm open-eye hero finish.`,
          how: `<strong>Audit:</strong> discovered legacy <code>rk_animate.py</code> fed a 1-frame center-cropped full-body image into Wan's LIA <code>motion_encoder</code> (chopping off Rem's head and feeding her apron!). <strong>Phase 1:</strong> A/B tested Control vs. Anime2D vs. <strong>Human Expression Bank</strong> vs. <strong>CPU Blender 3D Face Puppet</strong> (35 s CPU) on neutral prompt. <strong>Phase 2:</strong> A/B tested Static vs. Per-Beat vs. Per-Beat + 512² Face-ROI Stage-2 paint-over. <strong>Phase 3:</strong> combined winners across all 134 frames + hybrid blink.`,
          result: `<strong>Human Expression Bank</strong> won Phase 1 cleanly (lowest flicker <code>34.86</code>, hitting all 4 orthogonal beats; Blender 3D Puppet was a strong 0-GPU runner-up). Phase 2 proved <strong>static paint-over erased 80% of the shout mouth</strong> (19.1% &rarr; 3.9%), while per-beat tags + Face-ROI restored 3.3× openness and lowered flicker to <code>27.23</code>. Because Wan's <code>FaceEncoder</code> stacks three stride-4 <code>CausalConv1d</code> layers, crisp 3-frame blinks require a <strong>Stage-1 4f eyelid dip + Stage-2 3f <code>closed eyes, blink</code> beat</strong>—producing 100% crisp frame-exact blinks at <code>t=83–85</code>.`,
          blocks: [
            {
              type: "grid2",
              items: [
                { slug: "rf_phase1_compare", labels: ["0 · Ctrl (Broken)", "1 · Anime2D", "2 · Human (Pick)", "3 · Blender 3D"], cap: "Phase 1 raw Wan A/B (zero emotion words in prompt): Human driver drives all 4 beats cleanly; Anime2D under-drives LIA." },
                { slug: "rf_phase2_compare", labels: ["Raw Wan", "2A · Static", "2B · Per-Beat", "2C · Beats + ROI"], cap: "Phase 2 Stage-2 A/B on identical Wan output: static prompt shuts the shout mouth; 2C sharpens brows, teeth & eyes with lowest flicker." }
              ]
            },
            {
              type: "grid2_img",
              items: [
                { img: "img/phase3_r6d_vs_rface_grid.jpg", cap: "12-beat painted face strip across all 134 frames: top row 6·d (static paint) vs. bottom row F·3a (full guided emotion + blink at t84)." },
                { img: "img/driver_human_sheet.jpg", cap: "Reusable 512×512 Human Expression Bank plates compiled dynamically to any shot's x-sheet via tools/r_face_bank.py." }
              ]
            },
            {
              type: "grid2_img",
              items: [
                { img: "img/blink_check_t80_89.jpg", cap: "Stage 1 raw Wan (t80–t89): 4f grit_blink pulse produces a subtle upper-lid dip damped by stride-4 CausalConv1d." },
                { img: "img/blink_painted_t80_89.jpg", cap: "Stage 2 hybrid painted + Face-ROI (t80–t89): exact 3-frame furrowed blink locked on t83–t85, snapping cleanly open on t86." }
              ]
            }
          ]
        }
      ]
    },
    next: {
      kicker: "Epilogue · Where This R&D Led Next",
      title: "Beyond Wan 14B: Cel-3D Direct on the Same 134-Frame Katana Flip",
      sub: `Once Round 7 proved how much fidelity comes from exact Blender 3D geometry and lighting, we asked the next logical question: for recurring hero characters with a 3D VRM rig, can we drop Wan 14B completely and stylize flattened MToon 3D renders directly with Illustrious + TV-anime <em>satsuei</em>?`,
      labels: ["Round 7 7·c · Wan+Paint (1,317 s)", "Cycle 2C · Cel-3D Direct 8-step (158 s · 8.3× faster)"],
      cap: `<strong>Honest trade-off:</strong> Cel-3D Direct runs <strong>8.3× faster</strong> (<code>158 s</code>, or <code>76 s</code> / <strong>17.3×</strong> on DMD2) with 100% locked weapon geometry, zero green-screen fringing, and unlimited shot length—while the Rem Katana Wan+Paint stack still wins whenever you need existing-IP characters without custom 3D VRM models or automatic billowing maid skirts.`,
      slug: "next_cel3d_vs_r7c"
    },
    footer: {
      left: `Rem Katana R&D Showcase · Built from <code>/home/justin/Projects/blender-motion</code> · Hosted on GitHub Pages`,
      right: `Streaming architecture: 33 web-transcoded H.264 High (<code>-movflags +faststart</code>, 2 s GOP) · 70.9 MB total · IntersectionObserver lazy-load + single-player audio mutex`
    }
  },

  plain: {
    nav: {
      best: "Best Results",
      arch: "How It Works",
      data: "What We Learned",
      lineage: "Step-by-Step Story",
      next: "What's Next"
    },
    eyebrow: "AI Anime Experiment · 7 Rounds of Trial & Error · Dec 2026",
    h1: `Rem Katana: How We Taught AI to Animate a <span class="hl">Real Stunt</span> Like TV Anime`,
    lead: `We started with a 5.6-second video of a real person doing a running katana backflip on grass. Instead of hoping an AI video generator wouldn't melt her limbs mid-flip, we rebuilt the stunt in <strong>3D (Blender)</strong> first and only let the AI draw the anime character on top. Over 7 rounds—plus a deep dive into facial expressions—we fixed broken flips, glitchy double swords, dizzy cameras, and frozen faces. Here are our <strong>best final clips first</strong>, followed by what we learned and how each round improved on the last.`,
    modeHint: `<strong>Plain English mode active</strong> — jargon-free breakdown for anyone curious how this works. Flip back to <strong>Technical</strong> anytime in the top-right bar for exact models, numbers, and pipeline specs.`,
    specs: [
      "Original clip: 5.6 seconds · 134 frames (running jump, twisting backflip, sweep, lunge, victory pose)",
      "Core trick: Rebuilt in 3D first so the body never melts, then painted into anime",
      "Fast web playback: All 33 videos compressed 7.8× (70.9 MB total) and only load when you play them"
    ],
    kpis: [
      {
        label: "Glitches Fixed",
        val: "31 → 0",
        cls: "c-ok",
        sub: `Started with <strong>31</strong> visual glitches &rarr; down to <strong>12</strong> &rarr; <strong>0</strong> cut-off feet &amp; <strong>0</strong> duplicate swords in Round 7`
      },
      {
        label: "Sharper Still Poses",
        val: "1.94×",
        cls: "c-rem",
        sub: `Holding hero poses like real TV anime makes her face <strong>nearly twice as sharp</strong> for 69% of the clip`
      },
      {
        label: "Directed Expressions",
        val: "6 Beats",
        cls: "c-purple",
        sub: `Fierce grit, an exact 3-frame blink, battle shout, happy laugh, and warm smile—for only <strong>+2.6 s</strong> extra AI time`
      },
      {
        label: "Anime Effects Cost",
        val: "0 GPU",
        cls: "c-warn",
        sub: `Ink flashes, manga panels, and speed lines run on regular CPU with <strong>zero extra AI rendering</strong>`
      }
    ],
    best: {
      kicker: "The Payoff First",
      title: "What We Ended Up On: Our 4 Best Takes",
      sub: `If you only watch four clips on this page, watch these. Each one represents the winning version of a different goal: punchy anime energy, ultra-clean readability, expressive acting, and over-the-top anime special effects. Click any thumbnail to play.`,
      cards: [
        {
          slug: "r7_d",
          badge: "Best Anime Feel · 7·d",
          badgeCls: "ok",
          title: `Punchy 3D Anime Camera`,
          desc: `Holds steady during the flip, then guides your eye in a bold, rhythmic V-shaped arc through the lunge, victory raise, and finish. Feels like a real anime fight cut—with a steady horizon, zero cut-off feet, and one clean sword.`,
          meta: `Cleanest anime rhythm · zero glitches`
        },
        {
          slug: "r7_c",
          badge: "Cleanest Overall · 7·c",
          badgeCls: "rem",
          title: `Calm Tripod + Smooth Glide`,
          desc: `Keeps the camera completely still during the crazy flip so your brain can effortlessly follow every move, then smoothly glides in for the hero finish. Arguably the most readable, mistake-free clip of the entire project.`,
          meta: `Maximum clarity · crystal-clear sword mid-flip`
        },
        {
          slug: "r_face_full",
          badge: "Best Facial Acting · F·3a",
          badgeCls: "purple",
          title: `Full Directed Emotions + Blink`,
          desc: `Instead of a blank AI smile, her face actually acts through the stunt: intense focus on the jump, a sharp 3-frame blink mid-lunge, a triumphant open-mouth shout, a joyful closed-eye laugh, and a warm hero smile at the end.`,
          meta: `6 choreographed expressions · frame-exact blink`
        },
        {
          slug: "r5_5H1",
          badge: "Best Special Effects · 5·H1",
          badgeCls: "warn",
          title: `Sakuga Overdrive (Action FX)`,
          desc: `Adds black-and-white ink impact frames, Japanese comic sound effects, motion smears, and a freeze-frame title card—all timed automatically to the animation's exact hit beats with zero extra AI drawing.`,
          meta: `Added in post on regular CPU (~1 min)`
        }
      ],
      beforeAfterTitle: "Seeing the Difference Side by Side",
      beforeAfterSub: `Two quick comparisons showing how far the final takes came compared to our earlier breakthroughs.`,
      ba1Labels: ["Earlier Favorite (2D Cropped Camera)", "Final 7·d (Real 3D Anime Camera)"],
      ba1Cap: `<strong>Fixing the camera:</strong> on the left, her foot gets chopped off during the flip, the background wobbles, and a fake second sword pops up at the end. On the right, building the camera directly in 3D fixes all three while keeping the snappy anime punch.`,
      ba2Labels: ["Before (Static Face Repaint)", "After (Full Directed Facial Acting)"],
      ba2Cap: `<strong>Fixing facial acting:</strong> watch the last 2 seconds closely. On the left, she smiles too early during the lunge and accidentally shuts her eyes at the end. On the right, every glare, blink, shout, laugh, and smile lands right on cue.`
    },
    arch: {
      kicker: "How It Actually Works",
      title: "Why Regular AI Video Breaks — And Our 5-Step Recipe",
      sub: `Asking an AI to generate a backflipping anime character from scratch usually turns into rubber limbs and morphing backgrounds. Splitting the job into five controlled steps fixes that.`,
      oldTitle: "Typical AI Video (Why It Looks Like AI)",
      oldTag: "AI has to guess everything at once",
      oldSteps: [
        { t: "One Giant AI Guess", d: "The AI tries to invent body physics, camera angles, sword shape, and scenery all at the same time.", c: "Melts mid-flip", hot: true },
        { t: "Wrong Frame Timing", d: "Too few frames break fast flips; too many evenly spaced frames feel like a floaty video game.", c: "31+ glitches", hot: true },
        { t: "Uncontrolled Redrawing", d: "Trees morph into houses, faces lose expressions, and fixing one glitch breaks the next frame.", c: "Hard to direct", hot: true }
      ],
      newTitle: "Our 3D-First Recipe (Why It Works)",
      newTag: "Lock the hard stuff in 3D, let AI paint",
      newSteps: [
        { t: "1. Rebuild the Stunt in 3D (Blender)", d: "Extract the real person's 3D body motion into Blender, set a clean painted park backdrop, and lock rock-steady 3D cameras.", c: "Exact physics", ok: true },
        { t: "2. Retime It Like Real Anime", d: "Hold cool hero poses longer and snap fast between them—just like Japanese animators do—while keeping smooth motion on big jumps.", c: "Anime punch", ok: true },
        { t: "3. Move the Character Over Green Screen", d: "An AI video model animates Rem strictly over a green screen following the 3D skeleton, plus a reference face video telling her what expression to make.", c: "Clean silhouette", ok: true },
        { t: "4. Paint Crisp Anime Details Only on Rem", d: "A dedicated anime art AI sharpens her dress, hair, sword, and face (with a close-up pass just for her face) while leaving the painted park untouched.", c: "Zero bg wobble", ok: true },
        { t: "5. Layer On Action FX Automatically", d: "Ink flashes, sword trails, and comic text trigger automatically on the exact hit frames—no manual frame-by-frame editing.", c: "0 extra AI time", ok: true }
      ]
    },
    data: {
      kicker: "What We Learned",
      title: "6 Big Lessons (With Proof)",
      sub: `Every time something looked better or worse, we measured why instead of guessing. These two charts and six rules capture almost everything we discovered.`,
      chartA: {
        title: "Proof 1 · Why Anime 'Holds' Look So Good",
        sub: "We measured every single face in the clip: frames where Rem holds a pose vs. fast transition frames.",
        metrics: [
          {
            name: "Face Sharpness (higher = crisper drawing)",
            note: "Nearly 2× sharper on holds",
            rows: [
              { lbl: "Held poses", val: "1,418", pct: 100, cls: "ok" },
              { lbl: "Fast snaps", val: "730", pct: 51.5, cls: "warn" }
            ]
          },
          {
            name: "Accuracy to Character Art (lower = closer match)",
            note: "Looks much more like Rem",
            rows: [
              { lbl: "Held poses", val: "0.70", pct: 70, cls: "rem" },
              { lbl: "Fast snaps", val: "0.84", pct: 84, cls: "rose" }
            ]
          },
          {
            name: "Frame-to-Frame Flicker (lower = steadier)",
            note: "26% less jittery",
            rows: [
              { lbl: "Held poses", val: "29.0", pct: 64, cls: "ok" },
              { lbl: "Fast snaps", val: "39.0", pct: 86, cls: "rose" }
            ]
          }
        ]
      },
      chartB: {
        title: "Proof 2 · Why Our Old Polish Step Erased Her Emotions",
        sub: "We tested three ways to polish the exact same expressive clip. Using one generic description shut her shouting mouth by 80%.",
        metrics: [
          {
            name: "How Wide Her Shouting Mouth Stays (higher = better)",
            note: "Beat-by-beat descriptions saved the shout",
            rows: [
              { lbl: "Before polish", val: "19.1%", pct: 100, cls: "rem" },
              { lbl: "Generic polish", val: "3.9%", pct: 20.4, cls: "rose" },
              { lbl: "Beat-by-beat", val: "12.8%", pct: 67.0, cls: "ok" },
              { lbl: "+ Face Zoom", val: "12.5%", pct: 65.6, cls: "purple" }
            ]
          },
          {
            name: "Eye Closure on Happy Laugh (lower = cleanly shut)",
            note: "Crisp happy anime ^ ^ eyes",
            rows: [
              { lbl: "Before polish", val: "6.44%", pct: 100, cls: "warn" },
              { lbl: "Generic polish", val: "3.42%", pct: 53.1, cls: "rose" },
              { lbl: "Beat-by-beat", val: "2.30%", pct: 35.7, cls: "ok" },
              { lbl: "+ Face Zoom", val: "2.33%", pct: 36.2, cls: "purple" }
            ]
          },
          {
            name: "Face Flicker After Polish (lower = smoother)",
            note: "Close-up face pass made it crisper & smoother",
            rows: [
              { lbl: "Before polish", val: "34.86", pct: 100, cls: "warn" },
              { lbl: "Beat-by-beat", val: "27.70", pct: 79.5, cls: "rem" },
              { lbl: "+ Face Zoom", val: "27.23", pct: 78.1, cls: "ok" }
            ]
          }
        ]
      },
      lessons: [
        {
          num: "Takeaway 01 · Why Anime Feels Snappy",
          title: "Holding Poses Naturally Hides AI Mistakes",
          body: `When the character holds a strong pose, the AI draws her face <strong>nearly twice as sharp</strong> and far steadier. Putting the messy in-between motion into super-fast 1–2 frame snaps means your eyes only ever linger on the best drawings.`
        },
        {
          num: "Takeaway 02 · Smoothness vs. Style",
          title: "Draw Every Frame—Just Time Them Like Anime",
          body: `Dropping half the frames (traditional anime "twos") made the backflip fall apart and caused <strong>31 glitches</strong>. Drawing every frame cut glitches to <strong>12</strong>—and keeping anime-style pose holds with tiny gentle drift gave us smooth motion <em>without</em> looking like a video-game cutscene.`
        },
        {
          num: "Takeaway 03 · Camera Comfort",
          title: "Keep the Horizon Level—Don't Over-Tilt the Camera",
          body: `Zooming and cropping flat 2D footage chopped off her foot and made the grass wobble. Moving to real 3D cameras felt huge, but swinging the camera left-right and tilting it sideways made viewers dizzy. Keeping the camera level on one grounded axis fixed it immediately.`
        },
        {
          num: "Takeaway 04 · Fixing Phantom Swords",
          title: "Huge Instant Pose Jumps Make AI Invent Extra Swords",
          body: `Whenever Rem jumped too far in a single frame, the AI got confused and drew a phantom second sword in her empty hand. Smoothing that one giant jump across 3 quick frames—plus feeding in a 3D depth map—cured the double-sword bug on the very first try.`
        },
        {
          num: "Takeaway 05 · Smarter Cuts",
          title: "Hide AI Scene Splits Inside Big Action Beats",
          body: `Instead of making the AI stitch overlapping video chunks together, we split the clip cleanly right on the big lunge zoom-in. That ran faster, hid the seam completely, and let us swap her reference picture from "battle focus" to "happy celebration" halfway through.`
        },
        {
          num: "Takeaway 06 · Real Acting",
          title: "Give the AI a Real Human Face Guide—And Match Your Polish",
          body: `We caught a hidden bug where the AI was accidentally looking at her apron instead of her face! Feeding it a simple human expression guide fixed her emotions, and matching the art-polish instructions beat-by-beat stopped it from accidentally erasing her shouts and blinks.`
        }
      ]
    },
    lineage: {
      kicker: "The Full Journey",
      title: "How We Grew: From First Test to Final Polish",
      sub: `Follow the whole story in order—every experiment, what went wrong, and the exact fix that pushed the next round forward. Jump to any chapter below or scroll right through.`,
      filters: [
        { id: "all", label: "All Chapters (8)" },
        { id: "s0", label: "0 · 3D Stunt" },
        { id: "r1", label: "R1 · First Try" },
        { id: "r2", label: "R2 · Anime Timing" },
        { id: "r4", label: "R4 · Full Smooth" },
        { id: "r5", label: "R5 · Holds & FX" },
        { id: "r6", label: "R6 · 3D Cameras" },
        { id: "r7", label: "R7 · Steady 3D" },
        { id: "rf", label: "Phase F · Facial Acting" }
      ],
      chapters: [
        {
          id: "s0",
          badge: "Start · 8 Dec",
          title: "Rebuilding the Real-Life Stunt in 3D",
          meta: "Original phone clip → 3D digital stunt double · No AI drawing yet",
          boxCls: "",
          test: `Can we capture a real person's running katana backflip off a regular phone video and turn it into an accurate 3D puppet before touching any anime AI?`,
          how: `We ran 3D motion-capture software on the original Instagram reel to extract the stuntman's exact 3D body positions, then played that motion back on a 3D figure in Blender with a matching camera.`,
          result: `It tracked the entire flip cleanly in 3D space. Because the stunt now lived in a 3D world, we could spin the camera all the way around it, slow it down, or re-frame shots whenever we wanted.`,
          blocks: [
            {
              type: "grid2",
              items: [
                { slug: "s0_sidebyside", labels: ["Original Phone Video", "Our 3D Blender Rebuild"], cap: "The full stunt reel next to its 3D digital twin. Every Rem animation below uses the second big trick run." },
                { slug: "s0_orbit", labels: ["Spinning Around the 3D Stunt"], cap: "Orbiting around the 3D body proves the flip, foot landings, and sword swing actually work in real 3D space." }
              ]
            }
          ]
        },
        {
          id: "r1",
          badge: "Round 1 · 8 Dec",
          title: "First Anime Drafts & Learning Why Patching One Frame Fails",
          meta: "First animated Rem clips · 12 drawings/sec · Tested AI touch-up patches",
          boxCls: "",
          test: `Can we turn that 3D skeleton into Rem—and is it better to start with a custom-trained Rem AI right away, or animate first and paint crisp Rem details on top afterward?`,
          how: `We trained a custom mini-model on 42 clean maid-Rem drawings, animated Rem over a still painted park so the grass wouldn't shimmer, and then tried having an AI spot and repaint individual glitches one box at a time.`,
          result: `<strong>Animating first and painting Rem details on top won easily</strong>—starting with the custom art model made her hair streak weirdly through the flip. Meanwhile, patching single frames caught small stray blobs, but taught us a huge lesson: <strong>looking at one still frame at a time misses flickering glitches</strong>, and repaint boxes can accidentally invent random street signs or buildings.`,
          blocks: [
            {
              type: "wide",
              slug: "r1_5up",
              labels: ["Original", "3D Body", "Basic AI", "+ Custom Art Polish (Best)", "Custom From Start"],
              cap: "All five early versions playing together on the exact same 3D motion."
            },
            {
              type: "spot_img",
              slug: "r1_spotfix_sbs",
              labels: ["Before Touch-Ups", "After Box Touch-Ups"],
              cap: "Patching tiny isolated spots worked for stray dots, but couldn't fix bigger repeating mistakes.",
              img: "img/spotfix_sheet.jpg",
              imgCap: "Every single glitch we tested patching: green means the fix helped, orange means it popped awkwardly in motion and was thrown out."
            }
          ]
        },
        {
          id: "r2",
          badge: "Round 2 · 8–9 Dec",
          title: "Cracking the Secret of 'Anime Timing' (7 Tests Side-by-Side)",
          meta: "7 timing styles compared · Tested AI vs. post-production motion smears",
          boxCls: "",
          test: `Why did smoothly copying a real human's timing look like a video-game cutscene instead of TV anime? We tested 7 different frame-timing recipes on the exact same flip, plus tried to get the AI to draw classic cartoon motion smears.`,
          how: `We compared traditional half-rate animation (<code>a</code>), full smooth frames (<code>c</code>), mixed speeds (<code>b</code>/<code>d</code>), and a hand-crafted anime rhythm (<code>e</code>) that holds cool poses for several frames and snaps quickly between them. We also added bike shorts under her skirt and widened the camera on the flip so nothing got awkward or cut off.`,
          result: `<strong>Three game-changers:</strong> (1) Dropping half the frames completely broke the fast backflip; (2) <strong>Holding poses and snapping between them (<code>e</code>) immediately felt like real TV anime</strong> and cost half the rendering time; (3) <strong>AI art models don't draw real cartoon smears</strong>—adding sword trails and speed lines afterwards in compositing worked way better. Fast low-res drafts also showed timing just as clearly as expensive full renders.`,
          blocks: [
            {
              type: "wide",
              slug: "r2_timing_grid",
              labels: ["Top: Real · Half-Rate · Mixed", "Mid: Full Smooth · Auto · Anime Retime", "Bot: + Post FX · + Full Anime FX"],
              cap: "All 7 timing & effects experiments playing at once so you can feel how timing changes the entire vibe."
            },
            {
              type: "grid3",
              items: [
                { slug: "r2_e_vs_f", labels: ["AI Smear Attempt", "Added in Post (Winner)"], cap: "Asking the AI for smears barely did anything; layering 3D sword trails and blur afterwards actually read as motion." },
                { slug: "r2_draft_vs_full", labels: ["Fast Draft (1 min)", "Full Quality (3.6 min)"], cap: "Full quality makes lines and the sword way sharper, but cheap drafts are plenty for judging timing." },
                { slug: "r2_step2_sbs", labels: ["Clean Finished Draft", "+ Light Anime FX"], cap: "Our winning anime timing with bike shorts fixed, wider flip framing, and crisp anime polish." }
              ]
            }
          ]
        },
        {
          id: "r4",
          badge: "Round 4 · 9 Dec",
          title: "Redoing Everything at Full Frame Rate (Glitches Cut by 61%)",
          meta: "Every single frame drawn cleanly · Glitches dropped from 31 → 12 · 15 style tests",
          boxCls: "",
          test: `What happens if we draw every single frame at full quality instead of repeating frames—can we keep that snappy TV-anime feel without any choppiness?`,
          how: `We re-rendered our top three timings at full 24-frames-per-second quality: smooth all the way (<code>1·c</code>), mixed (<code>1·b</code>), and our anime pose-hold timing (<code>1·e</code>) upgraded so held poses gently drift instead of freezing dead still. We also re-tested 15 wild special-effects styles on top of this cleaner footage.`,
          result: `<strong>Huge turning point:</strong> drawing every frame slashed visual glitches from <strong>31 down to 12</strong>. Even better, <strong><code>1·e</code> became our breakout favorite</strong>—it kept the punchy anime hold-and-snap rhythm with zero choppiness! The only stubborn flaw left: the camera followed too close during the flip and clipped her foot off the right edge.`,
          blocks: [
            {
              type: "wide",
              slug: "r4_cbe_3up",
              labels: ["Smooth All Through", "Smooth Action → Choppy End", "Anime Rhythm at Full Smoothness"],
              cap: "Compare the right panel (1·e) to the left panel (1·c): especially in the last 2 seconds, those rhythmic holds make the pose land way harder."
            },
            {
              type: "grid3",
              items: [
                { slug: "r4_step2_sbs", labels: ["Clean Full-Rate", "+ Light Anime FX"], cap: "Now that the base clip is clean, ink flashes and comic lettering feel like intentional polish instead of bandages." },
                { slug: "r4_1I2_neon", labels: ["Neon Grid Style (Favorite)"], cap: "One of our from-scratch effects tests: a 3D synthwave floor grid and shockwaves locked to her feet." },
                { slug: "r4_1J2_camera", labels: ["Smart Framing Test (Favorite)"], cap: "Testing how many glitches smart camera cuts alone can hide—it cleanly hid 9 of the 12 remaining flaws." }
              ]
            }
          ]
        },
        {
          id: "r5",
          badge: "Round 5 · 9 Dec",
          title: "Proving Why Holds Work & Tying Special Effects to the Beat Sheet",
          meta: "Measured every face · Tested 2D camera lock · Rebuilt 5 full anime FX styles",
          boxCls: "ok",
          test: `First, prove with hard numbers <em>why</em> held poses look sharper. Second, test whether we can stabilize the wobbly camera afterwards in 2D. Third, apply the hold-and-snap rhythm to the flip itself and connect all special effects directly to the animation's beat sheet.`,
          how: `We wrote a script to score sharpness and flicker on every single face frame. We tried locking the drifting background in 2D post-processing (8 seconds on CPU), tested adding a dramatic mid-air pause in the flip (<code>5·c</code>) vs. adding too many extra poses (<code>5·e</code>), and rewired 5 full anime FX styles so every flash and camera jump triggers directly from the timing sheet.`,
          result: `<strong>Measured proof:</strong> held poses are nearly <strong>2× sharper</strong>. We also learned two big things: trying to cram in too many extra poses (<code>5·e</code>) turns the rhythm into mush, and locking a wobbly camera in 2D forces heavy cropping. Connecting effects directly to the timing sheet made every style lock onto the beat—giving us our stylized FX champion, <strong><code>5·H1</code> Sakuga Overdrive</strong>.`,
          blocks: [
            {
              type: "grid2",
              items: [
                { slug: "r5_b_5up", labels: ["Original", "Locked Holds", "Zoom to Face", "Impact Shake", "All 3 Combined"], cap: "Testing camera tricks purely in 2D after rendering: proves the old camera drifted way too much during holds." },
                { slug: "r5_cde_4up", labels: ["Old 1·e", "5·c · Flip Rhythm", "5·d · Separate Cam", "5·e · Too Many Poses"], cap: "Adding a mid-air hang in the flip (5·c) made holds steadier; adding extra poses (5·e) made everything feel mushy." }
              ]
            },
            {
              type: "details",
              summary: "See the other 4 Beat-Locked Special Effects Styles (Ice Magic, Comic Panels, Virtual Camera, Arcade)",
              items: [
                { slug: "r5_5H2", title: "5·H2 · Ice Magic", cap: "Glowing trails appear only on fast snaps, with ice bursting out right on the landing impact." },
                { slug: "r5_5H3", title: "5·H3 · Comic Page Panels", cap: "Split-screen manga panels snap open on action beats with captions landing on hero poses." },
                { slug: "r5_5H4", title: "5·H4 · Virtual Camera", cap: "Locks completely still on every pose hold and whip-pans only during the fast snaps." },
                { slug: "r5_5H5", title: "5·H5 · Rhythm Game Arcade", cap: "Turns the animation's exact holds and snaps into a playable-looking arcade note track." }
              ]
            }
          ]
        },
        {
          id: "r6",
          badge: "Round 6 · 9 Dec",
          title: "Real 3D Cameras, Killing the Double Sword & Mid-Clip Face Swaps",
          meta: "4 brand-new upgrades tested separately · Fastest AI pass yet",
          boxCls: "",
          test: `Stop cropping a flat video and actually move real cameras inside Blender! Plus test three more upgrades: smoothing out giant pose jumps to stop phantom double swords, exaggerating her 3D poses, and splitting the clip cleanly on the lunge zoom-in to swap her expression halfway through.`,
          how: `We built real locked 3D cameras in Blender so the entire flip stays centered with zero clipped feet. We smoothed the huge pose jump before the victory cheer across 3 frames and gave the AI a stronger 3D depth guide. Finally, we split the AI render cleanly right on the big lunge beat—feeding a focused battle face for the first half and a cheerful grin for the second half.`,
          result: `<strong>Every single upgrade worked:</strong> real 3D cameras centered the flip and added genuine depth; smoothing that one big jump <strong>completely killed the phantom second sword</strong>; exaggerating 3D poses made her silhouettes pop; and splitting on the lunge beat actually ran <em>faster</em> with an invisible cut. The only catch: swinging the camera left-right and tilting it sideways made the clip feel slightly dizzying.`,
          blocks: [
            {
              type: "wide",
              slug: "r6_4up",
              labels: ["6·a · Real 3D Cams", "6·b · Double-Sword Fix", "6·c · Exaggerated Poses", "6·d · Clean Split + Swaps"],
              cap: "All four Round 6 upgrades side by side—each one isolated so we could see exactly what it contributed."
            },
            {
              type: "grid2",
              items: [
                { slug: "r6_1e_vs_6a", labels: ["Old 2D Camera Crop", "New Real 3D Cameras"], cap: "No more chopped-off foot mid-flip, real 3D background depth, and one clean sword—just a bit too much camera tilt." },
                { slug: "r6_d", labels: ["6·d · Round 6 Winner"], cap: "Swaps from intense battle focus to a triumphant celebration grin right on the lunge zoom-in." }
              ]
            },
            {
              type: "image",
              img: "img/r6_refs_check.jpg",
              imgCap: "The exact same outfit and green screen with only her face swapped: original | fierce focus (first half) | happy cheer (second half)."
            }
          ]
        },
        {
          id: "r7",
          badge: "Round 7 · 9–10 Dec",
          title: "Curing Camera Dizziness: 4 Grounded 3D Camera Styles",
          meta: "Everything else locked identical · Only the 3D camera rules change",
          boxCls: "ok",
          test: `Keep every winning fix from Round 6 locked in place (single sword, unclipped flip, clean split, seamless taller sky) and test four level-horizon 3D camera styles to find the sweet spot between calm clarity and anime punch.`,
          how: `We stripped out all sideways camera roll and back-and-forth swinging, then tested four distinct camera rules: (<code>7·a</code>) straight-on grounded beats, (<code>7·b</code>) an automatic camera that points wherever her body and gaze lean in 3D, (<code>7·c</code>) a rock-steady tripod through the flip with a smooth glide at the end, and (<code>7·d</code>) a pure 3D version of our favorite V-shaped anime ending arc.`,
          result: `<strong>Mission accomplished:</strong> dizziness completely vanished while keeping razor-sharp faces, a single clean sword, and zero clipped feet. Even our automated body-direction camera (<code>7·b</code>) naturally framed her gaze without manual tweaking. Out of this round came our two clean champions: <strong><code>7·c</code> (Clarity Pick)</strong> and <strong><code>7·d</code> (Anime Pick)</strong>.`,
          blocks: [
            {
              type: "wide",
              slug: "r7_4up",
              labels: ["7·a · Straight-On", "7·b · Body-Guided", "7·c · Calm Tripod (Pick)", "7·d · Anime Arc (Pick)"],
              cap: "A pure apples-to-apples comparison: same motion, same sword, same art—literally only the 3D camera math changes."
            },
            {
              type: "grid2",
              items: [
                { slug: "r7_a", labels: ["7·a · Level Straight-On Camera"], cap: "Proves removing sideways roll and left-right swings completely eliminates dizziness." },
                { slug: "r7_b", labels: ["7·b · Body-Guided Camera"], cap: "Automatically reads which way her 3D body and eyes face to open breathing room in front of her." }
              ]
            }
          ]
        },
        {
          id: "rf",
          badge: "Facial Acting · 9 Dec",
          title: "Cracking Frame-Accurate Emotions & Real 3-Frame Blinks",
          meta: "Found a hidden bug · Tested 4 face drivers · Full 134-frame acting performance",
          boxCls: "purple",
          test: `How do we direct Rem's exact facial expression on every beat—fierce grit, a quick 3-frame blink, an open-mouth battle shout, a laughing smile with closed eyes, and a warm finish—without the AI ignoring us or accidentally shutting her eyes?`,
          how: `First we dug into the code and found a wild bug: our old pipeline was cropping the center of the full-body reference and accidentally feeding the face AI her <strong>apron</strong> instead of her face! Next we tested 4 different face-guide videos (broken old ref, 2D anime crops, a reusable set of human expression photos, and a 3D Blender puppet face), then tested matching our final art-polish prompts to each emotion + adding a dedicated close-up pass just for her face.`,
          result: `<strong>Massive breakthrough:</strong> the <strong>Human Expression Bank</strong> drove all four emotions accurately (and a pure 3D Blender face puppet was a surprisingly strong runner-up). We also caught why earlier polished clips looked blank: <strong>a single static polish description shut her shouting mouth by 80%</strong>. Matching descriptions beat-by-beat + zooming in for a dedicated face polish brought studio-grade anime acting—and combining a gentle video eyelid dip with a 3-frame art-polish blink locked a razor-sharp 3-frame blink on exact frames.`,
          blocks: [
            {
              type: "grid2",
              items: [
                { slug: "rf_phase1_compare", labels: ["Old Broken Ref", "2D Anime Guide", "Human Guide (Pick)", "3D Puppet Guide"], cap: "Pure face-guide test (no emotion words in text): the human face guide hits every single expression cleanly." },
                { slug: "rf_phase2_compare", labels: ["Before Polish", "Generic Polish", "Beat-by-Beat", "+ Close-Up Face Pass"], cap: "Notice how Generic Polish (2nd panel) erases her open shout, while Beat-by-Beat + Close-Up Face Pass (right) sharpens every brow and tooth." }
              ]
            },
            {
              type: "grid2_img",
              items: [
                { img: "img/phase3_r6d_vs_rface_grid.jpg", cap: "12 close-up face moments across the whole clip: top row (before) vs. bottom row (our finished directed facial acting, including the blink at frame 84)." },
                { img: "img/driver_human_sheet.jpg", cap: "Our tiny reusable library of human expression images that can direct any future anime shot." }
              ]
            },
            {
              type: "grid2_img",
              items: [
                { img: "img/blink_check_t80_89.jpg", cap: "Step 1 (raw AI video): a quick blink signal gets smoothed into a gentle eyelid dip." },
                { img: "img/blink_painted_t80_89.jpg", cap: "Step 2 (paired with 3-frame art polish): locks a crisp, classic 3-frame anime blink and snaps cleanly back open." }
              ]
            }
          ]
        }
      ]
    },
    next: {
      kicker: "What Happened Next",
      title: "Skipping the Heavy Video AI Completely: 8×–17× Faster",
      sub: `After seeing how much quality came straight from Blender's 3D body, lighting, and cameras, we ran one more test on the exact same 134-frame katana flip: what if we put a full anime 3D character right in Blender and skip the giant video AI altogether?`,
      labels: ["Rem Katana 7·c (22 min GPU)", "Next-Gen Direct 3D-to-Anime (2.6 min · 8.3× faster)"],
      cap: `<strong>The real-world trade-off:</strong> skipping the video AI runs <strong>8.3× to 17.3× faster</strong> with zero green-screen hassle and a 100% solid sword—making it amazing for original characters you already have 3D models for. Meanwhile, the Rem Katana pipeline on this page still shines when you want existing characters without building custom 3D models from scratch.`,
      slug: "next_cel3d_vs_r7c"
    },
    footer: {
      left: `Rem Katana R&D Showcase · Hosted on GitHub Pages`,
      right: `Streaming setup: 33 fast-start MP4 clips (70.9 MB total, down from 555 MB raw) · Videos load only when needed and pause automatically as you scroll`
    }
  }
};
