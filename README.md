<img src="media/profile.jpg" width="160" alt="Galym Satybaldin">

# Galym Satybaldin

**Robotics and Mechatronics Student**

I'm a third-year student at Kazakh-British Technical University (KBTU) in Almaty. I work on robotics, embedded systems, automation, drone simulation and machine learning.

**[Read my CV (PDF)](Galym-Satybaldin-CV.pdf)** | [galym.satybaldin01@gmail.com](mailto:galym.satybaldin01@gmail.com) | [GitHub profile](https://github.com/Galym-Satybaldin)

## Education

**Kazakh-British Technical University (KBTU)**, Almaty, Kazakhstan

BSc in Robotics and Mechatronics, third-year student

## Skills

| Area | Skills |
| --- | --- |
| Programming and data | Python, C++, NumPy, pandas, scikit-learn, XGBoost, Streamlit, data analysis, model evaluation |
| Robotics and embedded systems | ROS 2 (Humble), ESP32, Arduino, motor drivers, sensors, LiDAR, PWM, PID control |
| Simulation and computer vision | NVIDIA Isaac Sim, OpenCV, MediaPipe |
| Automation and control | Siemens S7-1200 PLC, TIA Portal, WinCC/HMI, timers, counters, motion-control concepts |
| Engineering tools | Fusion 360, Ubuntu/Linux, Git, pytest, Vitest |
| Foundations | Electronics, control systems, connecting sensors and actuators, testing and debugging |

## Projects

### VTOL fixed-wing drone

*NVIDIA Isaac Sim, 3D model, flight simulation*

A simulated aircraft that flies like a quadcopter in hover mode and like a plane in cruise mode. I imported my 3D model of the drone into NVIDIA Isaac Sim and made it fly in both modes.

Videos: [Hover mode](https://www.youtube.com/shorts/uiLvu6RPG6k) | [Cruise mode](https://www.youtube.com/shorts/b3feguMiPB4)

### Line follower

*C++, ESP32, infrared sensors*

<a href="media/line-follower.mp4"><img src="media/line-follower.jpg" width="200" alt="The line-following robot on a test track. Open the video."></a>

A real robot that follows a black line. Four infrared sensors estimate how far it has drifted, and the controller adjusts the left and right motor speeds to bring it back. It currently uses PD control: Kp is 45, Kd is 35, and Ki is 0. The code is labelled 11 Vipers.

[Video (no sound)](media/line-follower.mp4) | [Code](https://github.com/Galym-Satybaldin/Line_Follower_Sirius1)

### Maze solver

*Python, ROS 2, LiDAR*

A ROS 2 node written to steer a robot through a maze by following the wall on its right. It checks LiDAR distances in five directions and aims to stay 0.32 m from the wall.

[Code](https://github.com/Galym-Satybaldin/MicroControllersInRobotics)

### PL Style Predictor (in progress)

*Python, scikit-learn, XGBoost, Streamlit*

A machine learning pipeline for estimating the chances of a home win, draw or away win in Premier League matches. It includes a season simulator, a dashboard, and tests for data leakage and time-based data splits.

[Code](https://github.com/Galym-Satybaldin/pl-style-predictor)

### Python labs

My early Python exercises, covering strings, collections, loops, functions and classes.

[Code](https://github.com/Galym-Satybaldin/PP2_labs)

## Coursework

- **Camera-based gesture control** (ROS 2, MediaPipe, OpenCV, TurtleBot3): connected hand-gesture recognition to ROS 2 commands that move a robot forward and backward.
- **Audio classification** (MFCC features, K-nearest neighbors, Random Forest): compared two models. The best recorded result was 0.479 test accuracy and 0.4783 macro F1, using Random Forest with 13 MFCC features.
- **PLC and HMI automation** (Siemens S7-1200, TIA Portal, WinCC): built and simulated control tasks with start/stop logic, timers, counters, alarms and HMI controls.
- **Smart Campus booking system** (TypeScript, Vitest): worked on booking rules, acceptance criteria and automated tests for room scheduling.

## Experience and languages

- **English language tutor:** online and private lessons
- **Languages:** Kazakh, Russian and English (IELTS Academic 7.5, C1)

## Website version

This repository also contains my portfolio website, with a line follower simulation. To view it, choose **Code > Download ZIP**, extract the files, and open `index.html` in a browser.
