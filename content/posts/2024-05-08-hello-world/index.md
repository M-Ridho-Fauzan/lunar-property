---
title: Hello world
slug: hello-world
date: 2024-05-08 13:00:00
cover: cover.jpg
video: video.mp4
description: Sample Markdown post demonstrating local images, attachments, audio, and video.
categories:
  - Journal
---

[path to file](plain.txt)

<img src="./img.webp" alt="Sample WebP image" />
<img src="img.jpeg" alt="Sample JPEG image" />
<img src="img.jpg" alt="Sample JPG image" />
<a href="./pdf.pdf">link to file</a>
<a href="https://example.com/">Link to example.com</a>

![some svg image](img.svg)
![some gif image](img.gif)
![some png image](img.png)
![some jpg image](img.jpg)
![some jpeg image](img.jpeg)

<audio src="audio.mp3" controls preload="none"></audio>

<video width="100%" src="video.mp4" controls preload="none"></video>

<video width="100%" controls preload="none">

  <source type="video/mp4" src="video2.mp4"/>
  <p>Your browser does not support the video element.</p>
</video>

![sample][1]

[1]: img.png
