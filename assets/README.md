# Profile assets

## Lens correction

The alternate lens illustrations `vision.svg` and `vision-compact.svg` show the same
synthetic grid and point as the [interactive example](../docs/lens.js).
The grid uses a single radial coefficient of 0.13. Both grids in the banner
are scaled to the same outer width for legibility. The interactive version
uses one shared coordinate system so the sampling offset can be inspected.

To run locally, open `docs/index.html` in a browser. Click or drag on the
right grid or focus it and use the arrow keys. Home centers the probe.
Run `node --test tests/lens.test.js` from the repository root to check the
mapping with Node.js 20 or newer. The math uses synthetic coordinates and
does not depend on a specific camera or calibration file.

## Profile banner and research footage

- `hello.gif`: Custom profile introduction using Armin Eshaghi's existing public GitHub avatar. The animation cycles through “AI/ML Systems Engineer” and “From models to machines” with typing, reading pauses, and deletion. No external animation service is required.
- `hello-still.png`: Static alternative for visitors who prefer reduced motion.
- `microsurgery.gif`: Supplementary Video 1 from [R-M77/Automated_Microsurgery](https://github.com/R-M77/Automated_Microsurgery/blob/main/Supplementary%20Video%201.mp4), presented as a lightweight six-second excerpt at its original playback speed. Only the black letterbox bars are cropped. The tracking overlays come from the source footage.
- `microsurgery-still.png`: Still frame from the same experiment.

Research: [Automation of single cell surgery in real-time using a vision-based control system](https://www.inderscience.com/info/inarticle.php?artid=118413), Armin Eshaghi and James K. Mills, 2021.

## Contact and technology graphics

The `link-*.svg` files are small local contact/navigation labels made for this profile. They do not rely on an external badge service.

The `tech-*.svg` icons are from [Devicon](https://github.com/devicons/devicon), used under its MIT license. See `DEVICON-LICENSE.txt`. Source paths are `icons/<name>/<name>-original.svg`, except Python, which uses `icons/python/python-plain.svg`. Brand names and logos belong to their respective owners.

The [skills strip](skills.svg) pairs five local Devicon marks with examples of their use. The compact version stacks the logos over their labels. Both link to the technical skills section of the résumé.

## Project diagrams

The profile and project demo page share SVGs in `docs/figures/`.
Each diagram has desktop and compact layouts. Files ending in `-motion.svg` add animation. The profile and viewer select stills when reduced motion is enabled. The viewer also lets readers switch manually.

In the tensor comparison, amber pulses mark the separate write and read. The violet path highlights fusion. The animation illustrates data flow. Timing has no relation to measured hardware performance.

In the gait demo, the near knee, chart cursor and selected frame follow one synthetic second over 2.5 seconds of playback. The joint angles and chart share 240 intervals. Ground marks travel at the stance foot’s speed. The arc measures the bend between the extended thigh axis and the shin. The still shows the fourth frame at 0.75 seconds. The pose model and SVG helpers come from [gait-capture-demo](https://github.com/R-M77/gait-capture-demo/tree/ea5c6bf5fd6c70b6c73ec5ebce3fe66ed96d8c96) under [its MIT license](GAIT-LICENSE.txt).

| Figure | Source |
| --- | --- |
| `tensor-memory-traffic*.svg` | Read and write counts from the [matmul, bias add, and ReLU example](https://github.com/R-M77/mlir-cost-model-lab/blob/1897cea0bc73f615484ec030ac35c2d0295c31a7/examples/matmul_bias_relu.json). |
| `gait-capture-system*.svg` | Schematic overview of the original research workflow. The [public Python example](https://github.com/R-M77/gait-capture-demo#run-it) provides the four synthetic poses, timestamps and knee angles shown below the workflow. The [stride model](https://github.com/R-M77/gait-capture-demo/blob/ea5c6bf5fd6c70b6c73ec5ebce3fe66ed96d8c96/gait.py) generates the poses. These samples are illustrative and contain no resident data. |

## Animated project figures

Cyan marks the microscope feedback loop and burnt orange marks the JetsonCast signal path. The original footage and banner retain their colors. The README selects a static SVG companion when reduced motion is enabled. Compact layouts use the same evidence as their desktop versions.

| Figure | Source and meaning |
| --- | --- |
| `figures/control-loop*.svg` | The microscope filmstrip uses the 36 frames and frame durations of `microsurgery.gif`. After the excerpt, it holds on the final frame. The arrows summarize position tracking and feedback. |
| `figures/jetsoncast.svg` | Plays the frames of the [public JetsonCast banner](https://github.com/R-M77/JetsonCast/blob/73675d73422fdc0a0f52283cd4232fd86f1a11a8/assets/previews/banner.gif) on an SVG timeline that repeats every 4.8 seconds. The artwork and step labels advance together above the signal path. Reduced motion uses the project's banner poster. |
