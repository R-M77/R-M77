<a href="https://r-m77.github.io/R-M77/?play=banner"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/hello-still.png"><img src="assets/hello.gif" width="100%" alt="Armin Eshaghi — AI/ML Systems Engineer. From models to machines."></picture></a>

# Embedded vision and ML systems

I build computer vision software for automotive edge processors at indie Semiconductor. I write image-correction libraries in C, simulate camera views in Python and measure how fast vision algorithms run on a DSP.

[Résumé](https://github.com/R-M77/Resume/blob/main/Resume_Armin_Eshaghi.pdf) · [Publications](https://github.com/R-M77/Resume/blob/main/Publications.md) · [LinkedIn](https://www.linkedin.com/in/armineshaghi) · [Lens demo](https://r-m77.github.io/R-M77/?play=lens)

## [Vision-guided microsurgery](https://github.com/R-M77/Automated_Microsurgery)

Watch the green box on the right as the tool approaches the red target. For my M.A.Sc. at the University of Toronto, I developed methods to locate cell features in 3D and guide a micromanipulator. Each new microscope frame lets the controller check the tool’s position and correct its motion.

<a href="https://github.com/R-M77/Automated_Microsurgery"><picture><source media="(max-width: 550px) and (prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/control-loop-compact-still.svg"><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/control-loop-still.svg"><source media="(max-width: 550px)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/control-loop-compact.svg"><img src="assets/figures/control-loop.svg" width="640" alt="Microscope footage and feedback loop. The controller tracks position, corrects the tool’s motion, and checks the next frame."></picture></a>

[Watch the 6-second clip](https://r-m77.github.io/R-M77/?play=clip) · [Read my first-author paper](https://www.inderscience.com/info/inarticle.php?artid=118413) · [Try the OpenCV tracker](https://github.com/R-M77/Automated_Microsurgery#try-template-matching)

## [MLIR Cost Model Lab · Saving a tensor round trip](https://github.com/R-M77/mlir-cost-model-lab)

I built a Python cost model to trace where tensor programs move data. Here, a bias addition writes eight 32-bit values and ReLU reads them back. Fusing the operations saves 32 bytes each way, cutting **modeled memory traffic by 25.8%** for the same 64 scalar operations.

<a href="https://github.com/R-M77/mlir-cost-model-lab"><picture><source media="(max-width: 550px)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/docs/figures/tensor-memory-traffic-compact.svg"><img src="docs/figures/tensor-memory-traffic.svg" width="724" alt="Bias add and ReLU write and read a 32-byte intermediate. The fused plan lowers modeled traffic from 248 to 184 bytes, with the same 64 scalar operations."></picture></a>

[Run the example](https://github.com/R-M77/mlir-cost-model-lab#run-a-reproducible-example) · [Walk through the byte counts](https://gist.github.com/R-M77/d473a24becf85af5ce83941cb51230c2)

## [Gait capture for fall-detection research](https://github.com/R-M77/gait-capture-demo)

At Toronto Rehab (UHN), I built a capture system for an elder care home. I networked cameras and RFID sensors, used hardware triggers to synchronize video, still images and sensor readings, and built Linux tools to manage the recordings. I used OpenCV to extract gait measurements for fall-detection research.

<a href="https://github.com/R-M77/gait-capture-demo"><picture><source media="(max-width: 550px)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/docs/figures/gait-capture-system-compact.svg"><img src="docs/figures/gait-capture-system.svg" width="724" alt="Networked cameras, RFID sensors, and hardware triggers feed synchronized capture and recording management. OpenCV analyzes gait for fall-detection research. Four synthetic frames illustrate how a camera timestamp maps to a knee angle."></picture></a>

[Run the Python demo](https://github.com/R-M77/gait-capture-demo#run-it) to match four frames from a synthetic stride to motion samples. [See how it handles missing samples](https://github.com/R-M77/gait-capture-demo#use-the-timing-example).

## [JetsonCast for older TVs](https://github.com/R-M77/JetsonCast)

My TV had HDMI but no YouTube app, so I turned an 8 GB Jetson Orin Nano into a receiver. VacuumTube handles playback. I built the Linux installer and audio setup, then tested casting from my phone with video and sound over the Jetson’s DisplayPort-to-HDMI connection.

<a href="https://github.com/R-M77/JetsonCast"><picture><source media="(max-width: 550px) and (prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/jetsoncast-compact-still.svg"><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/jetsoncast-still.svg"><source media="(max-width: 550px)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/jetsoncast-compact.svg"><img src="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/jetsoncast.svg" width="640" alt="The public JetsonCast demo banner and casting path from the phone through a Jetson Orin Nano to the TV."></picture></a>

[Watch the 27-second demo](https://r-m77.github.io/R-M77/?play=jetson) · [Set up a receiver on Ubuntu](https://github.com/R-M77/JetsonCast#quick-start)
