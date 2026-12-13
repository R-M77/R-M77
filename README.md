<a href="https://r-m77.github.io/R-M77/?play=banner"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/hello-still.png"><img src="assets/hello.gif" width="100%" alt="Armin Eshaghi — AI/ML Systems Engineer. From models to machines."></picture></a>

# Embedded vision and ML systems

At **indie Semiconductor**, I write embedded C libraries that correct images from automotive cameras. I simulate camera views in Python and profile image processing on a vision DSP. [Try straightening a distorted grid](https://r-m77.github.io/R-M77/?play=lens).

<a href="https://github.com/R-M77/Resume#technical-skills"><picture><source media="(max-width: 550px)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/skills-compact.svg"><img src="assets/skills.svg" width="100%" alt="C and C++ for robotics, Python for cost models, OpenCV for tracking, PyTorch for inference and Linux on Jetson."></picture></a>

[Résumé (PDF)](https://github.com/R-M77/Resume/blob/main/Resume_Armin_Eshaghi.pdf) · [Publications](https://github.com/R-M77/Resume/blob/main/Publications.md) · [LinkedIn](https://www.linkedin.com/in/armineshaghi) · [Demos](https://r-m77.github.io/R-M77/)

## Vision-guided microsurgery

For my M.A.Sc. at the University of Toronto, I used stacks of microscope images to locate cell features in 3D. I wrote a C++ controller that adjusts the tool’s motion with each new frame.

In this clip, the horizontal gap between the **red target** and the **green tracking box** shrinks from about **238 to 42 pixels**. The bracket measures the overlays in the 480-pixel-wide recording.

<a href="https://r-m77.github.io/R-M77/?play=clip"><picture><source media="(max-width: 550px) and (prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/control-loop-compact-still.svg"><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/control-loop-still.svg"><source media="(max-width: 550px)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/control-loop-compact.svg"><img src="assets/figures/control-loop.svg" width="100%" alt="Six seconds of microscope footage with a synchronized plot of the horizontal gap between the red target center and the left edge of the green tracking box."></picture></a>

[Project](https://github.com/R-M77/Automated_Microsurgery) · [See the clip](https://r-m77.github.io/R-M77/notes/microscope-feedback/) · [Read the paper](https://www.inderscience.com/info/inarticle.php?artid=118413) · [Run the OpenCV tracker](https://github.com/R-M77/Automated_Microsurgery#try-template-matching)

## MLIR Cost Model Lab

I built a Python tool to compare tensor execution plans. Here, bias addition writes eight 32-bit values to memory and ReLU reads them back. **Fusing the operations saves 32 bytes each way.** Each block below represents eight bytes.

<a href="https://r-m77.github.io/R-M77/?play=fusion"><picture><source media="(max-width: 550px) and (prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/docs/figures/tensor-memory-traffic-compact.svg"><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/docs/figures/tensor-memory-traffic.svg"><source media="(max-width: 550px)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/docs/figures/tensor-memory-traffic-compact-motion.svg"><img src="docs/figures/tensor-memory-traffic-motion.svg" width="100%" alt="Separate operations write and read a 32-byte tensor. Fusion skips both transfers, taking the graph from 248 to 184 modeled bytes at 64 scalar operations."></picture></a>

[Project](https://github.com/R-M77/mlir-cost-model-lab) · [Reproduce the 25.8% reduction](https://github.com/R-M77/mlir-cost-model-lab#run-a-reproducible-example) · [Check the math](https://gist.github.com/R-M77/d473a24becf85af5ce83941cb51230c2)

## Gait capture for fall-detection research

**Which sensor reading belongs to this frame?** I networked cameras and RFID sensors in an elder care home for a fall-detection study. Hardware triggers synchronized video, still images and sensor readings. I built Linux tools to manage the recordings and used OpenCV to measure gait.

<a href="https://r-m77.github.io/R-M77/?play=gait"><picture><source media="(max-width: 550px) and (prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/docs/figures/gait-capture-system-compact.svg"><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/docs/figures/gait-capture-system.svg"><source media="(max-width: 550px)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/docs/figures/gait-capture-system-compact-motion.svg"><img src="docs/figures/gait-capture-system-motion.svg" width="100%" alt="Cameras, RFID and a hardware trigger feed synchronized recording and OpenCV analysis. In the synthetic stride, knee flexion reaches 60.76 degrees at the fourth camera sample, 0.75 seconds in."></picture></a>

[Project](https://github.com/R-M77/gait-capture-demo) · [Run the Python demo](https://github.com/R-M77/gait-capture-demo#run-it) · [Test a missing sample](https://github.com/R-M77/gait-capture-demo#use-the-timing-example)

## JetsonCast for older TVs

My TV had HDMI but no YouTube app. I plugged in a Jetson Orin Nano and turned my phone into the remote. Now I can **cast YouTube and block ads on the TV** without replacing it.

A spare Ubuntu PC can run JetsonCast too. I built the installer, set up TV audio and added four animated screensavers. VacuumTube handles playback and ad blocking, which can vary as YouTube changes.

<a href="https://r-m77.github.io/R-M77/?play=jetson"><picture><source media="(max-width: 550px) and (prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/jetsoncast-compact-still.svg"><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/jetsoncast-still.svg"><source media="(max-width: 550px)" srcset="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/jetsoncast-compact.svg"><img src="https://raw.githubusercontent.com/R-M77/R-M77/main/assets/figures/jetsoncast.svg" width="100%" alt="A phone casts YouTube to a Jetson Orin Nano. The older HDMI TV shows an illustrated Ad blocked message. No smart TV apps are needed."></picture></a>

[Project](https://github.com/R-M77/JetsonCast) · [Watch the demo](https://r-m77.github.io/R-M77/?play=jetson) · [Set up an Ubuntu receiver](https://github.com/R-M77/JetsonCast#quick-start) · [Compatible devices](https://github.com/R-M77/JetsonCast#which-computers-can-run-it)
