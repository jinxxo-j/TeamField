<h1 align="center">TeamField: Reinforcement Learning for Humanoid Teams with Cooperative Motion Fields</h1>

<p align="center">
  <a href="https://jinxxo-j.github.io/TeamField/"><img src="https://img.shields.io/badge/Project%20Page-TeamField-4F7FBF?style=flat-square" alt="Project page"></a>&nbsp;
  <a href="https://arxiv.org/abs/2612.01924"><img src="https://img.shields.io/badge/arXiv-2612.01924-b31b1b?logo=arxiv&logoColor=white&style=flat-square" alt="arXiv 2612.01924"></a>
</p>

<p align="center">
  <img src="img/teaser.jpg" alt="Four methods carrying a table at a sharp corner (top) and around a corner (bottom). TeamHOI, HumanoidPF, and HOTICE touch a wall. TeamField turns the whole team and passes.">
</p>

<p align="center">
  <b>Jinwoo Jang</b><sup>1</sup>&nbsp;&nbsp;
  <a href="https://lee-jaewon.github.io/ljw_cv_page/"><b>Jaewon Lee</b></a><sup>1</sup>&nbsp;&nbsp;
  <a href="https://kmk97.github.io/"><b>Mangyu Kong</b></a><sup>1</sup>&nbsp;&nbsp;
  <b>Minsu Jeon</b><sup>1</sup>&nbsp;&nbsp;
  <a href="https://sites.google.com/view/airlab-jbnu/home"><b>HyungGi Jo</b></a><sup>2</sup>&nbsp;&nbsp;
  <a href="https://cilab.yonsei.ac.kr/"><b>Euntai Kim</b></a><sup>1,*</sup><br>
  <sup>1</sup>Yonsei University&nbsp;&nbsp;&nbsp;<sup>2</sup>Jeonbuk National University<br>
  <sup>*</sup>Corresponding author
</p>

## Overview

As a human needs collaboration to complete challenging tasks, a humanoid also needs collaboration to expand its individual capabilities.
Despite its importance, such collaboration remains underexplored in challenging environments.
Existing methods focus on cooperation in open spaces or obstacle avoidance by a single humanoid.
We present **TeamField**, a reinforcement learning framework that orchestrates the motion of an entire humanoid team in challenging environments.
TeamField models the object and all humanoids as a single rigid body and introduces a novel field that jointly guides the team's translation and rotation toward the goal through collision-free space.
TeamField converts this motion into distinct commands for individual humanoids.
Through two-stage training, the policy first learns to follow diverse team commands in open space, then learns to execute TeamField's commands in cluttered environments.
To evaluate humanoid collaboration, we also introduce CarryBench, a benchmark for cooperative carrying through narrow passages, sharp corners, and cluttered environments.
TeamField outperforms existing methods on unseen layouts and course types, particularly in confined spaces that require precise team motion.

Videos, figures, and results are on the [project page](https://jinxxo-j.github.io/TeamField/).

## Code

The code and CarryBench will be released in this repository.
The project page is kept on the [`website`](https://github.com/jinxxo-j/TeamField/tree/website) branch.

## Citation

```bibtex
@article{jang2026teamfield,
  title   = {TeamField: Reinforcement Learning for Humanoid Teams with Cooperative Motion Fields},
  author  = {Jinwoo Jang and Jaewon Lee and Mangyu Kong and Minsu Jeon and HyungGi Jo and Euntai Kim},
  journal = {arXiv preprint arXiv:2612.01924},
  year    = {2026}
}
```
