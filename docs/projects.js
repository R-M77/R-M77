const github = "https://github.com/R-M77/";
const assets = "https://raw.githubusercontent.com/R-M77/R-M77/main/assets/";
const jetson = "https://raw.githubusercontent.com/R-M77/JetsonCast/b7670309d9d972963afda0f91640bddec4719c20/assets/previews/";
const items = {
  lens: {},
  gait: {
    title: "Matching frames to sensor readings",
    intro: "The gold arc shows the bend at the knee. Follow the angle on the curve as the walker takes one stride. The underline marks the latest of four synthetic camera frames.",
    diagram: "gait-capture-system",
    alt: "Networked cameras, RFID sensors and hardware triggers feed synchronized recording management and OpenCV analysis for fall-detection research. A synthetic walker and knee angle plot share a clock. The fourth sample at 0.75 seconds shows 60.76 degrees.",
    repo: "gait-capture-demo#use-the-timing-example", action: "Try matching a frame in Python"
  },
  fusion: {
    title: "Where did the 64 bytes go?",
    intro: "Each block represents eight bytes of modeled traffic. Fusing bias addition with ReLU removes four blocks of writes and four blocks of reads. Both plans use 64 scalar operations.",
    diagram: "tensor-memory-traffic",
    alt: "Modeled traffic falls from 248 to 184 bytes with 64 scalar operations in both plans.",
    repo: "mlir-cost-model-lab#run-a-reproducible-example", action: "Reproduce the byte counts"
  },
  clip: {
    title: "Tracking a tool under the microscope",
    intro: "Follow the green box in this six-second recording from my graduate research. The tool approaches the red target as the controller corrects its motion.",
    video: "./microsurgery-clip.mp4", repo: "Automated_Microsurgery#try-template-matching",
    action: "Try the OpenCV tracker", links: [["Measure the gap", "?play=control"], ["Research note", "./notes/microscope-feedback/"]]
  },
  control: {
    group: "clip", title: "How the tool closes the gap",
    intro: "The bracket measures the horizontal gap between the red target’s center and the left edge of the green box. The values are approximate pixel counts from the 480-pixel-wide clip.",
    figure: "control-loop", alt: "The horizontal gap between the two overlays shrinks from about 238 to 42 pixels over six seconds.",
    repo: "Automated_Microsurgery", links: [["Watch the original clip", "?play=clip"]]
  },
  jetson: {
    title: "YouTube on an older TV",
    intro: "I connected a Jetson Orin Nano to my TV over HDMI. I can search and queue videos in the YouTube app on my phone while VacuumTube plays them on the TV and blocks ads. Ad blocking can change as YouTube updates.",
    video: jetson + "demo-landscape.mp4", repo: "JetsonCast#quick-start", action: "Set up a receiver on Ubuntu",
    links: [["Vertical video", "?play=vertical"], ["How it works", "?play=cast"]]
  },
  vertical: {
    group: "jetson", title: "JetsonCast in portrait",
    intro: "A phone-sized version of the receiver demo.",
    video: jetson + "demo-vertical.mp4", repo: "JetsonCast", links: [["Landscape video", "?play=jetson"]]
  },
  cast: {
    group: "jetson", title: "Keep the TV you already own",
    intro: "Cast from the YouTube app on your phone. VacuumTube handles playback and ad blocking on the Linux receiver. Your TV just needs an HDMI input. The “Ad blocked” message is an illustration.",
    figure: "jetsoncast", alt: "The phone casts to a Jetson Orin Nano. The older HDMI TV shows a sunset and an illustrated Ad blocked message.",
    repo: "JetsonCast", links: [["Watch the demo", "?play=jetson"]]
  },
  banner: {
    title: "Profile animation", intro: "Embedded vision, ML systems and robotics.",
    image: "hello", alt: "Armin Eshaghi, AI/ML systems engineer.", repo: "R-M77"
  }
};

function displayProject() {
  const id = new URLSearchParams(location.search).get("play");
  const key = Object.hasOwn(items, id) ? id : "lens";
  const item = items[key];
  const active = document.querySelector('#projects a[href="?play=' + (item.group || key) + '"]');
  if (active) active.setAttribute("aria-current", "page");
  if (key === "lens") return startLens();

  const get = id => document.getElementById(id);
  const stage = get("screen");
  const extras = get("extras");
  stage.replaceChildren();
  document.title = item.title + " · Armin Eshaghi";
  get("title").textContent = item.title;
  get("intro").textContent = item.intro;
  get("project").href = github + item.repo;
  get("project").textContent = item.action || "View project on GitHub";
  for (const [label, url] of item.links || []) {
    const link = document.createElement("a");
    link.textContent = label;
    link.href = url;
    extras.append(link);
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function failed() {
    get("message").textContent = "This media couldn’t load. Open the project below for the source material.";
  }
  if (item.video) {
    const video = document.createElement("video");
    video.controls = video.playsInline = video.muted = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", item.title);
    video.onerror = failed;
    video.src = item.video;
    stage.append(video);
    if (!reduced) video.play().catch(() => {
      if (!video.error) get("message").textContent = "Select Play to start the video.";
    });
    video.onplaying = () => { get("message").textContent = ""; };
    return;
  }
  const picture = document.createElement("picture");
  const small = document.createElement("source");
  small.media = "(max-width: 550px)";
  const img = new Image();
  img.alt = item.alt;
  img.onerror = failed;
  if (!item.image) picture.append(small);
  picture.append(img);
  stage.append(picture);
  if (item.diagram) picture.className = "diagram";
  const button = document.createElement("button");
  extras.prepend(button);
  let playing = !reduced;
  function animate() {
    if (item.diagram) {
      const prefix = "./figures/" + item.diagram;
      const suffix = playing ? "-motion.svg" : ".svg";
      small.srcset = prefix + "-compact" + suffix;
      img.src = prefix + suffix;
    } else if (item.image) {
      img.src = assets + item.image + (playing ? ".gif" : "-still.png");
    } else {
      const prefix = assets + "figures/" + item.figure;
      const suffix = playing ? ".svg" : "-still.svg";
      small.srcset = prefix + "-compact" + suffix;
      img.src = prefix + suffix;
    }
    button.textContent = playing ? "Show still" : "Play animation";
  }
  button.onclick = () => { playing = !playing; animate(); };
  animate();
}

displayProject();
