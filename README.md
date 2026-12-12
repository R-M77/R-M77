<a href="https://r-m77.github.io/R-M77/"><picture><source media="(max-width: 550px)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/vision-compact.svg"><img src="assets/vision.svg" width="100%" alt="Armin Eshaghi · Embedded vision and ML systems. Try the interactive lens correction demo."></picture></a>

**[Demos](https://r-m77.github.io/R-M77/)** · [Résumé (PDF)](https://github.com/R-M77/Resume/blob/main/Resume_Armin_Eshaghi.pdf) · [Publications](https://github.com/R-M77/Resume/blob/main/Publications.md) · [LinkedIn](https://www.linkedin.com/in/armineshaghi)

I’m Armin, a senior perception algorithm engineer in Toronto. At **indie Semiconductor**, I write embedded C libraries that correct camera images for automotive systems. I build Python tools to simulate camera views and check how closely simulated timings match measurements on a vision DSP.

[**Try the lens correction demo**](https://r-m77.github.io/R-M77/?play=lens) to see where each pixel in a straightened image comes from. Move the orange point from the center to a corner and watch how the sampling position changes.

## [Gait analysis for fall detection](https://github.com/R-M77/gait-capture-demo)

Which sensor reading goes with the frame where a foot hits the ground?

At **Toronto Rehab (UHN)**, I built a capture system for fall-detection research in an elder care home. I networked cameras and RFID sensors, used hardware triggers to synchronize video, still images and sensor readings, and built Linux tools to organize the recordings for gait analysis in OpenCV.

<a href="https://r-m77.github.io/R-M77/?play=gait"><picture><source media="(max-width: 550px)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/docs/figures/gait-capture-system-compact.svg"><img src="docs/figures/gait-capture-system.svg" width="100%" alt="Hardware triggers provide a shared timing reference. The capture system aligns camera and sensor data, organizes recordings and passes them to OpenCV for gait analysis."></picture></a>

[Run the timing demo](https://github.com/R-M77/gait-capture-demo#run-it) with `python sync.py` from the project directory. It pairs four camera frames with motion samples from a **synthetic stride**. [See how missing samples are handled](https://github.com/R-M77/gait-capture-demo#use-the-timing-example).

## [What does one tensor cost to move?](https://github.com/R-M77/mlir-cost-model-lab)

I built **MLIR Cost Model Lab** to compare the work and memory traffic of different tensor execution plans. In this example, a bias addition writes eight 32-bit values and ReLU reads them back. Fusing those operations saves 32 bytes each way.

<a href="https://r-m77.github.io/R-M77/?play=fusion"><picture><source media="(max-width: 550px)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/docs/figures/tensor-memory-traffic-compact.svg"><img src="docs/figures/tensor-memory-traffic.svg" width="100%" alt="Modeled traffic falls from 248 to 184 bytes when bias addition and ReLU are fused. Both plans count 64 scalar operations."></picture></a>

[Compare the plans](https://github.com/R-M77/mlir-cost-model-lab#run-a-reproducible-example) with and without `--optimize`. Both count 64 scalar operations. The graph’s **modeled memory traffic drops 25.8%**, from 248 to 184 bytes. [Check the arithmetic by hand](https://gist.github.com/R-M77/d473a24becf85af5ce83941cb51230c2).

## [Robotic vision under the microscope](https://github.com/R-M77/Automated_Microsurgery)

Watch the green box track the tool tip as it lines up with the red target. For my M.A.Sc. at the **University of Toronto**, I developed methods to locate cell features in 3D and tested a C++ controller that used each new frame to correct the tool’s motion.

<a href="https://r-m77.github.io/R-M77/notes/microscope-feedback/"><picture><source media="(max-width: 550px) and (prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/control-loop-compact-still.svg"><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/control-loop-still.svg"><source media="(max-width: 550px)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/control-loop-compact.svg"><img src="assets/figures/control-loop.svg" width="640" alt="Microscope footage shows the tool approaching a target. Tracking, correcting motion and observing the next frame form the feedback loop."></picture></a>

[Watch the six-second experiment](https://r-m77.github.io/R-M77/notes/microscope-feedback/) · [Read my first-author paper](https://www.inderscience.com/info/inarticle.php?artid=118413) · [Try the OpenCV tracker](https://github.com/R-M77/Automated_Microsurgery#try-template-matching)

## [JetsonCast](https://github.com/R-M77/JetsonCast)

My TV had HDMI but no YouTube app. I turned a Jetson Orin Nano into a receiver, built the Linux installer and routed audio to the TV. VacuumTube handles playback. I tested casting from my phone with video and sound over a single DisplayPort-to-HDMI connection.

[Watch the 27-second demo](https://r-m77.github.io/R-M77/?play=jetson) · [Set up a receiver on Ubuntu](https://github.com/R-M77/JetsonCast#quick-start)
