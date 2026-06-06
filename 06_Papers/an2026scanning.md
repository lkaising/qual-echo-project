# Automatic Robotic Scanning System for Echocardiography: Patient Posture Identification and Respiratory Compensation Using Deep Learning

**Authors:** Siheon An<sup>a</sup>, Seong Young Ko<sup>b,\*</sup>

**Affiliations:**
a. Department of Mechanical Engineering, Graduate School, Chonnam National University, Yongbong-ro, Buk-gu, Gwangju, 61186, Republic of Korea
b. School of Mechanical Engineering, Chonnam National University, Yongbong-ro, Buk-gu, Gwangju, 61186, Republic of Korea

**\*Corresponding author.** E-mail addresses: anjp3030@naver.com (S. An), sko@jnu.ac.kr (S.Y. Ko).

**Journal:** Mechatronics 117 (2026) 103513
**Received:** 7 May 2025
**Received in revised form:** 13 February 2026
**Accepted:** 16 March 2026
**Available online:** 17 March 2026
**DOI:** https://doi.org/10.1016/j.mechatronics.2026.103513
**Publisher:** Elsevier Ltd. All rights reserved, including those for text and data mining, AI training, and similar technologies. © 2026.
**Recommended for publication by:** Associate Editor Chris Manzie.
**Funding note:** This paper was supported by Korea Institute for Advancement of Technology (KIAT) grant funded by the Korean Government (MOTIE) (RS-2024-00406796), and by the Regional Innovation System & Education (RISE) through the Gwangju RISE Center, funded by the Ministry of Education (MOE) and the Gwangju Metropolitan Government, Republic of Korea (2025-RISE-05-011).

**Keywords:** Echocardiography, Robotic ultrasound, Robot control, Deep learning, Respiratory compensation

---

## Abstract

Echocardiography is essential for diagnosing cardiovascular diseases, but conventional scanning is manual, labor-intensive, and operator-dependent. This paper presents an automated robotic scanning system for echocardiography that integrates advanced localization, path planning, and respiratory compensation to enhance diagnostic accuracy and reduce operator workload. Using 2D human pose estimation and point cloud data, the system automatically identifies the key echocardiographic examination regions with minimized manual intervention. A hybrid force–position control scheme incorporating Cartesian impedance control and force feedback ensures stable probe–skin contact and consistent force. To address chest motion during breathing, a deep learning-based predictive model enables real-time compensation for dynamic displacements. Experiments demonstrate effectiveness in force stability and reducing force deviations during respiratory motion (root-mean-square error = 0.332 N). The proposed system automates echocardiographic scanning process and enhances control under respiratory motion, offering a pathway toward fully autonomous echocardiography systems.

---

## 1. Introduction

Ultrasonography has become an essential tool in the diagnosis of various diseases because it carries a lower risk of radiation exposure and enables real-time examination. However, obtaining clear ultrasound (US) images can be a challenging and laborious process as it requires the examiner to apply a constant force on the US probe and move it smoothly and continuously for extended periods of time (ranging from 20 min to an hour) [1]. Furthermore, in the wake of the COVID-19 pandemic, concerns about the transmission of infections have highlighted the need for safer and more efficient diagnostic methods [2]. To address the aforementioned challenges, researchers have recently begun exploring the use of robots to acquire US images automatically. The development of such technology began with the introduction of tele-echography systems [3–6] and teach/replay systems [7–9]. Tele-echography systems provide a joystick or haptic device to control the robot, while teach/replay systems require the examiner to move the robot manually along the scanning trajectory based on the patient's characteristic.

A notable example of such technology is the robotic system developed by Nakadate et al. [10], which automatically detects and scans the longitudinal section of the carotid artery using existing medical US diagnosis equipment. The researchers developed a real-time image-processing algorithm to detect the tissue layer and wall of the carotid artery in B-mode US images and delineated a US probe trajectory to scan the surface of the neck and obtain images of the carotid artery. Similarly, Huang et al. [11] developed an automatic diagnostic robot system capable of obtaining 3D images through human skin color recognition. They used an RGB-D camera to capture point cloud data and two force sensors to fine-tune the posture of the robot manipulator based on the contact force from the US probe. Kojcev et al. [12] proposed an automatic diagnostic robot system comprising three parts. First, the examiner observes the patient using an RGB-D camera and designates a region of interest (ROI). The system then automatically plans the robot's path, and the robot subsequently moves along the designated trajectory, recording US images and collecting data to acquire 3D US images.

Researchers have also explored the use of US and depth cameras in magnetic resonance imaging to create reliability maps and compensate for probe posture. For instance, Virga et al. [13] designed an automated diagnostic robot system to evaluate the vessel diameter for diagnosing abdominal aortic aneurysms. Su et al. [14] developed a fully autonomous robotic US system for thyroid scanning, which locates the thyroid region using human skeleton recognition from a depth camera and reinforcement learning, and adjusts the probe orientation via Bayesian optimization. The system performs real-time thyroid gland and nodule segmentation using deep learning, enabling autonomous detection and ACR TI-RADS classification of thyroid nodules.

To ensure safe examinations and maintain a consistent force during scanning, Wang et al. [15] proposed a compliant joint-based robotic US system to image the human spine. This system integrates a compliant actuator at the joints to enable adaptive force control, ensuring a consistent probe–skin contact force and preventing excessive force from being exerted during scanning.

Despite significant advances in the automated acquisition and diagnosis of US images for various organs and structures, fully autonomous echocardiography systems remain challenging. Echocardiography is a critical tool for diagnosing heart conditions, such as valve dysfunction, ischemic heart disease, and pericardial disease, by evaluating the function of the heart valves and the heart's ability to circulate blood. To obtain high-quality echocardiographic images, examiners must apply a constant force on the probe's contact surface while accurately locating specific areas of the heart and assessing blood flow and valve movement. Recent efforts have explored integrated approaches for autonomous cardiac imaging. For instance, Tang et al. [16] developed an autonomous cardiac ultrasound scanning system that combines human posture recognition-based ROI localization with real-time image servo control, where probe orientation is adjusted by analyzing grayscale distributions in the ultrasound window to maintain main cardiac structures at the image center. However, their system does not account for the distinct standard echocardiographic views — such as parasternal, apical, and subcostal windows — each requiring different probe positions, orientations, and patient-specific anatomical considerations. Moreover, while such approaches address high-level scanning guidance through image feedback, maintaining stable and consistent probe–skin contact under respiratory motion remains a fundamental low-level control challenge that has not been addressed in these systems. This paper focuses on this low-level control problem by proposing a deep learning-based predictive respiratory compensation system integrated with hybrid force–position control for autonomous echocardiography.

To meet these challenges, this study proposes an Automatic Robotic Scanning System for Echocardiography (ARSSE). To maintain a stable, constant force on the patient's skin using ARSSE, a hybrid force–position control scheme was implemented that combines Cartesian impedance control with force feedback (FF) to prevent excessive force. However, pure force control suffers from significant performance degradation due to unpredictable variations in the contact surface caused by respiratory motion. Thus, the respiratory motion can be predictively modeled to enhance force control performance. By anticipating the movement patterns, the system can proactively adjust the end-effector's position, preventing excessive force fluctuations and ensuring consistent US image quality. Additionally, ARSSE improves workflow efficiency by automating the scanning process. The details of the implementation of ARSSE are presented in Section 2, followed by a description of the experimental procedures and a discussion of the results in Section 3. Finally, Section 4 summarizes the conclusion and highlights directions for future work.

---

## 2. Materials and Methods

ARSSE performs four key functions: 2.1 target localization, 2.2 path planning, 2.3 force control, and 2.4 respiratory compensation. The mechanical hardware system, illustrated in Fig. 1, comprises a high-degree-of-freedom (DoF) robot, a US diagnostic system, and a control computer, with a force/torque sensor and a 3D camera mounted on the robot for precise force control and tracking of the patient's skin surface.

> **Fig. 1.** Proposed automatic robotic scanning system for echocardiography.

### 2.1. Target Localization

The first function of ARSSE is target localization, which involves identifying the initial location for echocardiographic scanning. The primary echocardiographic views used in disease diagnosis are the parasternal, apical, and subcostal views (Fig. 2). The subcostal view includes the four-chamber view and the inferior vena cava (IVC) longitudinal view, which are obtained by placing the probe below the sternum. The parasternal view comprises the long-axis and short-axis views and is obtained with the probe positioned adjacent to the sternum. The apical view represents a four-chamber view and is captured by placing the probe near the apex of the heart. These views are essential for diagnosing heart conditions and assessing chamber size, valve function, and fluid status [17].

While previous research has relied on setting the examination region manually or using pre-obtained data, the objective of this study was to recognize the examination regions (such as the parasternal, apical, and subcostal regions) automatically. For this purpose, a 2D human pose estimation algorithm was implemented. Specifically, the MediaPipe Pose machine learning solution [18], which uses BlazePose [19] to infer 33 2D landmarks on the human body, was employed to recognize the face and upper body and to estimate the 2D human pose. The estimated 2D image was then converted into depth pixels using depth information, and these depth pixels were further transformed into 3D point cloud data ($P \in \mathbb{R}^{3\times 1}$) representing positions with respect to the camera coordinate system.

The MediaPipe Pose algorithm can determine the shoulder's position accurately from 2D camera images. Thus, the positions of the parasternal, apical, and subcostal regions were determined based on the identified shoulder positions. As shown in Fig. 3, optical markers for an optical tracking system (OTS) were attached to both shoulders (black) and the parasternal (red), apical (green), and subcostal (blue) regions, and their relative positions were measured.

These markers were used to analyze the spatial relationship between the shoulder positions and the examination regions. Data were collected from a mannequin and ten human subjects (five males and five females), as shown in Fig. 3(b) and (c).

> **Fig. 2.** Basic echocardiographic views and corresponding probe placements. The subcostal view (blue) includes the 4-chamber view and the IVC longitudinal view, obtained by placing the probe below the sternum. The parasternal view (red) comprises the long-axis and short-axis views, with the probe positioned adjacent to the sternum. The apical view (green) provides a 4-chamber view and is captured by placing the probe near the apex of the heart.

> **Fig. 3.** (a) Identification of shoulder landmarks (black circles) using 2D human pose estimation algorithm to determine reference points. (b, c) Placement of OTS markers for parasternal (red), apical (green), and subcostal (blue) regions and shoulders (black) on a mannequin and human subject. (d) Detailed view of OTS markers used to determine relative positions of parasternal ($^{OTS}P_{P_a}$), apical ($^{OTS}P_{A_p}$), and subcostal ($^{OTS}P_{S_u}$) regions based on shoulder landmarks ($^{OTS}P_{R_s}$ and $^{OTS}P_{L_s}$, for right and left shoulders, respectively) as reference points. The coordinate axes represent the OTS's coordinate frame for spatial analysis.

The shoulder length ($L$) was calculated as the Euclidean distance between the right shoulder marker ($^{OTS}P_{R_s}$) and the left shoulder marker ($^{OTS}P_{L_s}$):

$$L = \|{}^{R_s}_{OTS}R \cdot ({}^{OTS}P_{R_s} - {}^{OTS}P_{L_s})\| = \|({}^{OTS}P_{R_s} - {}^{OTS}P_{L_s})\| \quad (1)$$

The relative positions of the parasternal ($P_{P_a}$), apical ($P_{A_p}$), and subcostal ($P_{S_u}$) regions with respect to the right shoulder were calculated as

$$^{R_s}\hat{P}_A = \frac{{}^{OTS}_{R_s}R^T \cdot ({}^{OTS}P_A - {}^{OTS}P_{R_s})}{L}, \quad (2)$$

where $^{OTS}_{R_s}R^T = ({}^{OTS}_{R_s}R)^{-1}$ represents the inverse transformation from the OTS coordinate frame to the right shoulder frame. The transpose is used instead of the explicit inverse because rotation matrices are orthogonal, satisfying $R^T = R^{-1}$. In Eq. (2), $^{OTS}P_A$ represents the position of $\mathcal{A}$ region that are measured using the OTS; $\mathcal{A}$ denotes the region; and $^{OTS}P_{P_a}$, $^{OTS}P_{A_p}$, and $^{OTS}P_{S_u}$ represent the positions of the parasternal, apical, and subcostal regions, respectively. The $^{R_s}\hat{P}_A$ values were normalized with respect to $L$ to ensure consistency between subjects.

To account for the orientation of each region, a rotation matrix $^{R_s}_{OTS}R$ ($R \in \mathbb{R}^{3\times 3}$) was also computed. Table 1 lists the average values of $^{R_s}\hat{P}_A$, which ensure consistent and scalable positioning of the examination regions on individuals with different body dimensions.

As shown in Fig. 4, the examination regions were determined using the shoulder information obtained from the stereo camera. The position of each examination region is calculated as follows:

$$^CP_A = {}^CP_{R_s} + {}^C_{R_s}R \cdot {}^{R_s}\hat{P}_A \cdot L, \quad (3)$$

where $^CP_{R_s}$ represents the position of the right shoulder in the camera coordinate system.

> **Fig. 4.** Front view (left) and lateral view (right) of the positions of the parasternal (red box), apical (green box), and subcostal (blue box) regions identified using 3D point cloud data. The estimated landmark positions of the 2D human pose were combined with the point cloud to determine these regions initially for echocardiographic examination.

**Table 1.** Normalized positions of parasternal, apical, and subcostal regions relative to right shoulder.

|  | $^{R_s}\hat{P}_{P_a}$ | $^{R_s}\hat{P}_{A_p}$ | $^{R_s}\hat{P}_{S_u}$ |
|---|---|---|---|
| Mean(x, y) | (0.5617, 0.1752) | (0.8025, 0.4713) | (0.4608, 0.5592) |
| SD(x, y)   | (0.0442, 0.0748) | (0.0428, 0.1047) | (0.0510, 0.0885) |

### 2.2. Path Planning

The path-planning of the manipulator involves designing a trajectory for the end-effector between its starting point and its target point. Path-planning methods are typically divided into geometric methods and sampling-based methods. Geometric methods, such as visibility graphs, Voronoi diagrams, and the potential field method, generate paths through precise modeling and computation of the environment. Contrarily, sampling-based methods, such as the rapidly exploring random tree and probabilistic roadmap methods, offer advantages in terms of computational efficiency and scalability by efficiently generating paths in complex environments through probabilistic approaches. In this study, a geometric method for generating paths perpendicular to the patient's skin surface was employed to ensure consistent US imaging. The point cloud data around the examination regions identified during target localization represent the patient's skin surface. The procedure begins with defining an ROI within the point cloud data to specify the examination region, followed by noise removal through outlier detection. Next, to calculate the normal vectors, a neighbor-based method is introduced, which involves identifying neighboring points around a reference point, analyzing their distribution, and extracting the normal vector for each point. Thus, each point is represented by a directional normal vector.

When the examination region is chosen, the top-left corner and bottom-right corner are selected as the starting point and target point, respectively, and the contour of the inspection path is defined based on these boundary points. The point cloud data along this contour are extracted, as illustrated in Fig. 5(c). Each extracted point is saved together with its corresponding normal vectors, for example, $(P_i, \vec{N}_i)$. The distance between adjacent points is denoted as $d_i$, and the reference threshold ($\epsilon$) is set as half of the average value of these distances. If the distance between any two adjacent points exceeds $\epsilon$, intermediate points are added between them via interpolation as in (4). The positions of the interpolated points are calculated linearly, while their normal vectors are interpolated through spherical linear interpolation (SLERP) as in (5)–(6) [20].

The interpolated points are calculated as

$$P_{interp} = (1-r)P_i + rP_{i+1}. \quad (4)$$

The interpolated normal vector is expressed as

$$\vec{N}_{interp} = \frac{\sin((1-r)\theta)}{\sin \theta}\vec{N}_i + \frac{\sin(r\theta)}{\sin \theta}\vec{N}_{i+1}. \quad (5)$$

To avoid singularity when $\theta \to 0$, linear interpolation is used:

$$\vec{N}_{interp} = (1-r)\vec{N}_i + r\vec{N}_{i+1}, \quad \text{when } \theta < 0.01\,rad \quad (6)$$

where $r = \frac{j}{m+1}$, $j$ represents the current interpolation step, and $\theta$ is the angle between consecutive normal vectors. The total step ($m$) is calculated as in (7).

$$m = \left\lceil \frac{d_i}{\epsilon} \right\rceil \quad (7)$$

The total length along the interpolated points was checked by checking the distance between consecutive points and their average was compared with the threshold $\epsilon$ as in (8).

$$\epsilon = \frac{L_{total}}{n} = \frac{\sum_{i=1}^{n}(P_i - P_{i-1})}{n}. \quad (8)$$

> **Fig. 5.** Path-planning process: (a) Target localization identifies the examination region on the patient's skin. (b) Starting and target points are selected to define the inspection path within the designated region. (c) Normal vectors ($\vec{N}_z$) are calculated for each extracted point ($P_i$) along the path contour. (d) Intermediate points are interpolated linearly to ensure a smooth and dense path, with normal vectors interpolated using SLERP. (e) Difference between consecutive points ($P_{i+1} - P_i$) is used to determine the tangent direction. (f) Cross-product of tangent vector and normal vector ($\vec{N}_z$) yields $\vec{N}_y$. (g) Orthogonal vector ($\vec{N}_x$) is obtained by computing cross-product of $\vec{N}_y$ and $\vec{N}_z$.

To produce the motion of the robotic arm along the planned path, the point normal vectors ($P_i, \vec{N}_i$) are converted into homogeneous transformation matrices, as follows:

$$^C_AT_i = \begin{bmatrix} ^C_AR_i & P_i \\ 0 & 1 \end{bmatrix}, \quad (9)$$

where $^C_AR_i$ is the rotation matrix defined as

$$^C_AR_i = [\vec{N}_x(i), \vec{N}_y(i), \vec{N}_z(i)]. \quad (10)$$

Here, $\vec{N}_z(i)$ is the normal vector at point $P_i$. The tangent vector $(P_{i+1} - P_i)$ is used to compute $\vec{N}_y(i)$ by normalizing its cross-product with respect to $\vec{N}_z(i)$, as shown in Fig. 5(f):

$$\vec{N}_y(i) = \frac{\vec{N}_z(i) \times (P_{i+1} - P_i)}{\|\vec{N}_z(i) \times (P_{i+1} - P_i)\|}. \quad (11)$$

Finally, $\vec{N}_x(i)$ is calculated as the cross-product of $\vec{N}_y(i)$ and $\vec{N}_z(i)$, which ensures an orthonormal frame for robot motion, as shown in Fig. 5(g):

$$\vec{N}_x(i) = \vec{N}_y(i) \times \vec{N}_z(i). \quad (12)$$

This method generates a smooth, continuous path suitable for echocardiography inspection, ensuring precise alignment of the US probe with the patient's skin surface.

To enable the robot to execute the designated motion, the path-planning data obtained from the camera must be calibrated. For this purpose, homogeneous transformations $^B_PT$, $^P_CT$, and $^C_AT$ are defined (Fig. 6). $^B_PT$ represents the transformation from the robot base to the US probe, $^P_CT$ represents the transformation from the US probe to the RGB-D camera, and $^C_AT$ represents the transformation from the RGB-D camera to the examination regions. These transformations were calculated using Craig's method [21], which involves the use of the homogeneous transformation and the Denavit–Hartenberg parameters. The transformations were computed using the following equation:

$$^B_PT \cdot {}^P_CT \cdot {}^C_AT = {}^B_AT. \quad (13)$$

> **Fig. 6.** Hand-eye calibration via homogeneous transformations from the robot base to the probe, to the RGB-D camera, and finally to the body surface.

### 2.3. Force Control

The robot used in this study is a 7-DoF manipulator, which provides significant flexibility and redundancy for performing complex tasks such as US imaging. Maintaining a constant contact force between the US probe and the patient's skin surface while moving the probe vertically along the surface is crucial for obtaining high-quality US images. These requirements necessitate simultaneous position and force control to compensate for external disturbances, such as breathing motion, while maintaining precise positioning.

To address the aforementioned challenge, a hybrid force–position control scheme based on FF was implemented in this study. The algorithm utilizes two techniques: (1) Cartesian impedance control with FF and (2) position control enhanced with deep learning-based respiratory compensation with FF. Fig. 8 presents a block diagram of the proposed algorithm. This study employed the Cartesian impedance control scheme proposed in [22], which provides a unified framework for control in both joint and Cartesian spaces. The dynamics model representing the Cartesian impedance control for the redundant robot is presented in Eqs. (17)–(20):

$$\tau_d = \tau_{imp} + \tau_{null} + \tau_c, \quad (17)$$

where the desired torque ($\tau_d$) is obtained by summing the impedance torque ($\tau_{imp}$), the null-space torque ($\tau_{null}$), and the Cartesian torque ($\tau_c$).

$$\tau_{imp} = J^T(D\dot{e} + Ke). \quad (18)$$

$$\tau_{null} = (I - J^T J^{+T}) J^T (D_n \dot{e}_n + K_n e_n). \quad (19)$$

$$\tau_c = J^T [A(x)\ddot{x}_d + \mu(x, \dot{x})\dot{x}_d + p(x)]. \quad (20)$$

Eqs. (18)–(20) explain the terms used in Eq. (17). In Eq. (18), the damping and stiffness coefficients $D$ and $K$ are used to calculate the impedance torque ($\tau_{imp}$), which represents the resistive impedance to external forces. In Eq. (19), the Jacobian pseudoinverse transpose $J^{+T}$ is used to calculate the null-space torque ($\tau_{null}$), which allows the robot to maintain a desired configuration while performing the relevant task in Cartesian space. The null-space damping coefficient ($D_n$) and null-space stiffness coefficients ($K_n$) are used in this equation. The error values $e$, $\dot{e}$, and $\ddot{e}_n$ in Eq. (19) denote the differences between the desired and actual values in the Cartesian and null-space control coordinate systems, respectively. The null-space error $e_n$ drives the joints toward a predefined configuration that avoids joint limits while maximizing manipulability, set to the robot's default home position.

The impedance control parameters were selected to balance safety, stability, and force tracking performance. The stiffness coefficient $K$ determines the restoring force ($F = K\Delta x$) in response to respiratory motion. If $K$ is too high, excessive force may cause patient discomfort; if too low, the probe may lose contact or compromise image quality. Based on typical ultrasound requirements (3–10 N contact force, 6–10 mm respiratory displacement), $K = [800, 800, 600]$ N/m was selected, with a lower *z*-axis stiffness for compliant control. The damping coefficient $D$ was designed for near-critical damping ($\zeta \approx 1$) using $D = 2\sqrt{MK}$, resulting in $D = [150, 150, 100]$ Ns/m to prevent oscillations while maintaining responsive tracking. These theoretical values were fine-tuned through step response experiments (5 N target force), achieving force overshoot <1 N, settling time <0.5 s, and stable operation. Null-space parameters ($D_n = [50, …, 50]$ Ns/m, $K_n = [200, …, 200]$ N/m) were similarly tuned to maintain joint configurations without interfering with the primary task.

In Eq. (20), the inertia matrix ($A(x)$), Coriolis and centrifugal matrix ($\mu(x, \dot{x})$), and gravitational torque ($p(x)$) are used to calculate the Cartesian torque ($\tau_c$), which is the torque required to achieve the desired motion in Cartesian space.

> **Fig. 7.** Force measurements with (up) and without (down) gravity compensation during tilting, rocking, and rotational motion, each lasting 20 s.

To execute precise positioning and motion control in the proposed system, gravity compensation is essential. Without it, the weight of the end-effector, including any attachments (such as probes and cameras), can cause drifting or sagging, leading to inaccuracies and potential safety risks. Specifically, gravity compensation accounts for the wrench exerted on the end-effector due to gravity, based on the following equations:

$$^f F_g = \left[\mathrm{Ad}_{{}^f_{cog}T}\right]^T \cdot {}^{cog}F_g, \quad (14)$$

$$\begin{bmatrix} {}^f f_g \\ {}^f \tau_g \end{bmatrix} = \begin{bmatrix} {}^{cog}_f R^T & 0 \\ {}^{cog}_f R^T \cdot {}^{cog}\hat{P}_f^T & {}^{cog}_f R^T \end{bmatrix} \cdot \begin{bmatrix} {}^{cog} f_g \\ {}^{cog} \tau_g \end{bmatrix}. \quad (15)$$

In Eqs. (14) and (15), $^fF_g$, $^ff_g$, and $^f\tau_g$ respectively represent the wrench, force, and torque produced by gravity with respect to the external sensor's coordinate system, while $^{cog}F_g$, $^{cog}f_g$, and $^{cog}\tau_g$ represent the corresponding parameters with respect to the center-of-gravity (COG) coordinate system. $^{cog}_fR$ and $^{cog}\hat{P}_f$ represent a rotation matrix and a position vector between the two coordinate systems, respectively. Based on these equations, the force and torque exerted on the end-effector due to gravity can be compensated for considering the system's COG and its orientation. To compute the COG accurately, the force and torque values were measured for 10 poses of the robot's end-effector. In each pose, the robot was positioned appropriately, and the forces and torques were measured to estimate the COG location. By combining the data from these 10 poses, the COG position was accurately determined, which enabled precise gravity compensation.

The compensated force and torque were then obtained by subtracting the gravity compensation values calculated using Eqs. (14) and (15) from the measured force and torque, as shown below:

$$\mathbf{f} = {}^f \mathbf{f}_m - {}^f \mathbf{f}_g, \quad \tau = {}^f \tau_m - {}^f \tau_g. \quad (16)$$

Fig. 7 illustrates the compensated values obtained using Eq. (16) during tilting, rocking, and rotational motion. The results demonstrate that the gravity compensation method, including the COG estimation based on 10 poses, appropriately accounted for the impact of gravity, ensuring accurate robotic operation. Dynamic parameter identification was not implemented, as the inertial forces generated by slow respiratory motion (4–5 s cycles, <10 mm displacement) were assumed to be minimal compared to the contact force.

FF was implemented based on the position identified from the RGB-D camera, the rotation matrix, and a unit vector ($z$) with proportional control. The proportional gain $\alpha = 0.001$ m/N was selected to satisfy the stability condition $\alpha < 1/K_{contact}$. The contact stiffness of human chest wall is estimated in the range of 500–800 N/m based on reported Young's modulus values of 20–50 kPa for soft tissue [23], providing a safety factor of 1.25 to 2.0 against instability. The inner product of the unit vector ($\hat{z}$) at the rotation value ($^P_CR \cdot {}^C_AR$) is first obtained, and the force error ($f_d - f$) multiplied by $\alpha$ generates the position compensation. The desired position $x_d = {}^P_CT \cdot {}^CP_A$ is then compensated as shown in Eq. (21):

$$\tilde{x}_d = x_d + \Delta x = {}^P_CT \cdot {}^CP_A + (f_d - f) \cdot \alpha \cdot {}^P_CR \cdot {}^C_AR \cdot \hat{z}. \quad (21)$$

The hybrid force–position control scheme was implemented based on a combination of Eqs. (17) and (21), as shown in Fig. 8.

> **Fig. 8.** Block diagram of proposed hybrid control architecture for US imaging. The desired trajectory ($x_d$) is input to the system and adjusted through respiratory compensation to account for breathing-induced motion. The adjusted trajectory is then sent to both the position controller and impedance controller, which regulate the robot's motion. The external force ($f$) measured from the robot is compared with the desired force ($f_d$), and the resulting error is modulated using a gain ($\alpha$) to ensure precise contact positioning and force application along the patient's skin surface.

### 2.4. Respiratory Compensation

To compensate for the chest movements caused by breathing during echocardiography, a predictive model is essential. Although respiratory motion exhibits periodic patterns, it is subject to significant inter- and intra-subject variability in amplitude (6–10 mm), frequency (12–20 breaths/min), and phase transitions. Conventional mathematical models (e.g., sinusoidal fitting, Fourier series) assume consistent periodicity and struggle to capture these real-time variations and abrupt changes in breathing patterns. Deep learning models, particularly recurrent architectures, can adaptively learn patient-specific breathing patterns and provide robust predictions even under varying conditions.

Recently, significant advancements have been achieved in integrating deep learning with biosignal processing to predict and compensate for respiratory motion. Kumar et al. [24] utilized biosignals such as ECG, PPG, and sEMG as datasets to predict respiratory patterns using various deep learning models, including convolutional neural network, long short-term memory, and bidirectional LSTM (Bi-LSTM). Specifically, models such as Bi-LSTM and LSTM have performed strongly in predicting both short-term and long-term respiratory motions, demonstrating superior performance over traditional signal processing methods. This study utilizes deep learning-based techniques as part of the robot's position control to compensate for breathing-induced motion.

#### 2.4.1. Respiratory Simulation

To develop a model that can compensate for breathing-induced motion, data on human chest movements caused by respiration must be acquired. Therefore, the proposed system designed a simulation platform that mimics chest movements during breathing via a rack-and-pinion mechanism and a set of linear guides (Fig. 9). Additionally, a phantom was placed on the rack-and-pinion mechanism to replicate the deformation and stiffness of the skin when it is contacted by the US probe. The motor was programmed to simulate a human breathing cycle, which comprises inhalation, a pause, exhalation, and another pause in sequence. The varying breathing rate and movement range were set to 12–20 breaths/min and 6–10 mm, respectively. Fig. 9(b) and (c) depict the inhalation and exhalation phases, respectively. One breathing cycle was assumed to last 4–5 *s*, and the durations of the inhalation ($time_{in}$), exhalation ($time_{ex}$), and pause ($time_{stop}$) phases were calculated as follows:

$$time_{total} = 4 + \mathrm{rand}(0, 1) \quad (22)$$

$$time_{stop} = 0.5 + \mathrm{rand}(0, 0.5) \quad (23)$$

$$time_{in}, time_{ex} = \frac{time_{total} - time_{stop}}{2} \quad (24)$$

> **Fig. 9.** Simulation platform designed to replicate chest movements caused by breathing. (a) Rack-and-pinion mechanism and a set of linear guides to replicate respiratory motion. (b, c) Demonstration of inhalation and exhalation phases simulating chest expansion and contraction during a typical breathing cycle.

#### 2.4.2. Dataset & Preprocessing

The dataset employed in this study was obtained using the proposed control system (Fig. 8) in conjunction with the simulation platform (Fig. 9). The force-feedback system was configured to maintain a constant force, while real-time displacement data were sent to the simulation platform to compensate for respiratory motion. This ensured that the US probe could maintain a consistent force during the breathing cycle.

The robot was operated at a control frequency of 1 kHz, and the probe's positional data were recorded over 10 min, which yielded a dataset containing 600,000 data points representing the probe's position during respiratory motion. Fig. 10 shows a subset of the recorded positions and the corresponding measured forces. From the acquired dataset, 80% of the data were used for training, while the remaining 20% were used for evaluation. To reduce noise and minimize the data-processing load, the dataset was downsampled every 100 data points using a moving-average filter, which significantly mitigates sensor noise while preserving the underlying trends. The downsampled data were subsequently divided into TrainX and TrainY pairs for model training. Each TrainX set comprised 10 consecutive data points, which served as input sequences for predicting the next positional values. The corresponding TrainY data represented the ground truth for the model's predictions. To enhance performance and prevent overfitting, the TrainX–TrainY pairs were randomly shuffled during the training process. This randomization ensured that the model could generalize better to unseen data and would not memorize specific patterns in the sequential input data.

> **Fig. 10.** Graphs representing US probe position data recorded during 1 min of respiratory motion (top) and the corresponding measured force (bottom). The probe's position fluctuates in response to breathing, and the proposed system maintains a desired force of 5 N throughout the breathing cycle.

#### 2.4.3. Models & Training

Four neural network architectures were implemented to predict respiratory motion: feedforward neural network (FNN) [25], LSTM [26], Bi-LSTM [27], and Bi-LSTM with attention (Bi-LSTM-Attn) [28]. FNN comprises fully connected (FC) layers and processes input data without considering temporal flow. LSTM, a type of recurrent neural network, addresses the vanishing-gradient problem, enabling effective learning of long-term dependencies in sequential data. Bi-LSTM extends LSTM by processing data in both forward and backward directions, enhancing the model's ability to capture bidirectional dependencies. Bi-LSTM-Attn further improves the Bi-LSTM by incorporating an attention mechanism, which allows the model to focus on the most important parts of the input sequence. As these models are designed to handle sequential data, they are well-suited for respiratory compensation tasks during US imaging. Fig. 11 and Table 2 illustrate the overall architecture and training workflow. The models were trained using the Adam optimizer with a learning rate of 1e−3. Early stopping was employed with a minimum of 30 epochs to prevent overfitting and ensure that the best-performing models would be saved. A batch size of 128 was used, and gradient accumulation was performed every two batches to stabilize the training process. Table 3 lists the training and validation performance metrics, namely training loss, test loss, root-mean-square error (RMSE), and mean absolute error (MAE). Based on the evaluation results, Bi-LSTM was found to be the best architecture. Fig. 12 illustrates the Bi-LSTM model's predictive performance on the test dataset.

> **Fig. 11.** Overview of the model training process of the respiration motion. The dataset, prepared from probe position data during respiratory simulation, is preprocessed and divided into training pairs (trainX and trainY). These pairs are randomly shuffled to improve generalization. Four models (FNN, LSTM, Bi-LSTM, and Bi-LSTM-Attn) are trained. The models undergo training, evaluation, and comparison to determine the best performing architecture.

> **Fig. 12.** Bi-LSTM model predictions on test dataset. The blue line represents the true values, while the red line indicates the predicted values.

**Table 2.** Model architectures and hyperparameters.

| Model | Layers (Neurons) |
|---|---|
| FNN | FC1(1-1000) → FC2(1000-1000) → FC3(1000-1) |
| LSTM | LSTM1 (1-512) → LSTM2(512-512) → FC1(512-1000) → FC2(1000-1000) → FC3(1000-1) |
| Bi-LSTM | Bi-LSTM1 (1-512) → Bi-LSTM2(512-256) → FC1(512-1000) → FC2(1000-1000) → FC3(1000-1) |
| Bi-LSTM-Attn | Bi-LSTM1 (1-512) → Bi-LSTM2(512-256) → Attention → FC1(512-1000) → FC2(1000-1000) → FC3(1000-1) |

**Table 3.** Training and evaluation results of models.

| | Train loss | Test loss | RMSE | MAE |
|---|---|---|---|---|
| Bi-LSTM-Attn | 0.00079 | 0.00100 | 0.0316 | 0.0271 |
| Bi-LSTM | **0.00046** | 0.00024 | **0.0155** | **0.0127** |
| LSTM | **0.00046** | 0.00025 | 0.0159 | 0.0128 |
| FNN | 0.00095 | 0.00034 | 0.0186 | 0.0146 |

---

## 3. Results

### 3.1. Experimental Setup

ARSSE was experimentally evaluated in the following respects: overall system performance and respiratory compensation performance. The configuration of the experimental setup is illustrated in Fig. 13. The main computer managed the target localization, path planning, and respiratory compensation processes, while a secondary computer handled the real-time robotic control. A 7-DoF Franka Emika Panda robot, equipped with torque sensors at each joint, performed the main US probe manipulation. Additionally, an ATI Gamma six-axis force/torque sensor with a force resolution of 0.025 N in the $F_x$ and $F_y$ directions and 0.05 N in the $F_z$ direction was installed on the last joint of the robot to provide the FF.

The robot control loop was operated at a frequency of 1 kHz. The RGB-D camera (Intel RealSense D455) captured the patient geometry and generated 3D point cloud data at a resolution of 1280 × 720 pixels, with a depth error below 2% at distances of up to 4 m. These data were processed using MediaPipe Pose, RealSense SDK [29], Point Cloud Library [30], and OpenCV [31] to identify the target regions for US probe scanning.

A respiratory simulation platform was employed to replicate the chest movement during breathing. This platform simulates the expansion and contraction of the chest wall within a range of 6–10 mm and mimics normal breathing patterns at a rate of 12–20 breaths/min. The simulated motion resembles the breathing data used during model training but is not identical, allowing for a more robust evaluation of the system's generalization capabilities.

The main computer, responsible for executing the deep learning and path-planning processes, was equipped with an Intel Core i5-12600K CPU, 32 GB RAM, and an NVIDIA RTX 4070Ti GPU. The model inference and robot control, which were based on franka_ros [32], were handled by the secondary computer, which featured an Intel Core i7-7700HQ CPU and 16 GB RAM and ran on the Ubuntu 20.04 (RT Kernel) operating system with ROS Foxy middleware.

The model training was conducted using PyTorch 2.4, CUDA 12.4, and cuDNN 8.9 and was implemented in both Python and C++. All models were trained with an input sequence length of 10, which corresponds to 10 consecutive downsampled data points representing approximately 1 s of probe trajectory history. While a full respiratory cycle lasts 4–5 *s*, the 1-*s* window is sufficient for this application because: (1) the model predicts only the next time step (0.1 s ahead), not the entire cycle; (2) respiratory motion exhibits strong temporal autocorrelation at short time scales, making recent history highly informative; and (3) computational efficiency is critical for real-time control at 100 Hz inference rate. To validate this design choice, a comparative study was conducted with input sequence lengths of 10, 20, 30, 40, and 50 data points (corresponding to 1–5 *s*). As shown in Table 4, the 10-point input achieved the lowest RMSE of 0.00977, while longer sequences progressively degraded performance — the 50-point yielded an RMSE of 0.04170, a 4.3 times increase. This is attributed to the increased input dimensionality introducing older, less relevant respiratory states that hinder the model's ability to capture the immediate motion trend. Thus, the 1-*s* window provides an optimal balance between temporal context and prediction accuracy.

While the training results showed minimal differences between the two implementations, a significant disparity in the inference update rate was observed. The Python implementation predicted positions at a rate of 10 Hz, whereas the C++ implementation achieved a frequency of 100 Hz. Due to its real-time processing performance, the C++ implementation was selected for the experimental validation.

> **Fig. 13.** System architecture. The main computer manages target localization, path planning, and compensation, while a secondary computer is responsible for robot control.

**Table 4.** Bi-LSTM prediction performance for different input sequence lengths.

| Sequence length | Time (s) | Train loss | Test loss | RMSE | MAE |
|---|---|---|---|---|---|
| **10** | **1.0** | 3.33e−4 | 9.55e−5 | **0.00977** | **0.00717** |
| 20 | 2.0 | 3.54e−4 | 2.17e−4 | 0.01472 | 0.01046 |
| 30 | 3.0 | 9.68e−4 | 6.01e−4 | 0.02451 | 0.01925 |
| 40 | 4.0 | 1.80e−3 | 1.11e−3 | 0.03328 | 0.02597 |
| 50 | 5.0 | 1.98e−3 | 1.74e−3 | 0.04170 | 0.03172 |

Regarding real-time performance, the proposed system employs a predictive rather than reactive compensation strategy, thereby effectively mitigating the constraints imposed by system latency. The Bi-LSTM model generates predictions at 100 Hz (every 10 ms), and these predictions are smoothly interpolated at the 1 kHz control loop frequency to produce continuous position commands. Because the model predicts the probe position rather than responding to detected motion, the system proactively compensates for respiratory displacement before it occurs. The 1 kHz control loop with force feedback further corrects any residual error between the predicted and actual positions within a single control cycle (1 ms). This predictive-interpolation architecture ensures that the compensation is not limited by pipeline delay, as demonstrated by the low force RMSE of 0.332 N achieved during respiratory motion experiments.

### 3.2. Results

The first experiment involved evaluating the system's ability to perform automated US scanning via target localization and path planning. A mannequin was used to simulate the human torso. The robot performed scans in the normal-vector orientation and with a consistent probe contact force.

In this experiment, the system initially performed target localization to identify the parasternal, apical, and subcostal regions based on the 2D human pose estimation algorithm and the point cloud data obtained from the RGB-D camera. Once the target areas had been detected, path planning was executed to generate a trajectory that would ensure that the US probe would move perpendicularly along the surface of the mannequin's body. The robot, guided by this trajectory, proceeded to scan the designated path while maintaining a constant contact force of 5 N on the probe. This was achieved through the FF mechanism with Cartesian impedance control, which ensured stable probe contact and minimized deviations during the scanning process.

Fig. 14(a) illustrates the probe path during US scanning, while Fig. 14(b) shows the force data collected in real time. The applied force remained stable at around 5.12 N, exhibiting minimal fluctuation, with an RMSE of 0.33 N.

These results confirm the system's capability to maintain stable contact force between the probe and rigid surfaces while following geometrically accurate paths. Although desired trajectory-tracking metrics (e.g., surface alignment error or path smoothness) were not measured independently, the path-planning accuracy is indirectly validated through the force control performance: maintaining a stable contact force of 5.12 ± 0.33 N across the entire scanning trajectory requires that the planned normal vectors be well-aligned with the actual skin surface, because misaligned normals would cause the probe to lose contact or generate excessive lateral forces, resulting in significantly larger force deviations.

The second experiment focused on assessing the respiratory compensation performance achieved by integrating the trained deep learning model with the simulation platform. This setup enabled real-time prediction and compensation for respiratory motion during US scanning. The control system continuously processed the input sequence, predicting the next probe position and adjusting the target pose accordingly to maintain stable contact with the phantom's surface. The input sequence comprised 1000 previously recorded data points representing the probe's trajectory over the past 1 s. To reduce computational load, the data were downsampled to 10 Hz (10 data points) before being input to the predictive model. The model then output its prediction, which represents the next estimated position. The target pose was then calculated to enable real-time respiratory compensation while ensuring synchronization with the robot's control loop frequency.

The system calculated the target pose ($pos_t$) based on the following equations:

$$pos_t = pos_{curr} + pos_e \cdot \frac{\Delta t}{t_{pred}} + \text{Force Feedback} \quad (25)$$

$$pos_e = pos_{pred} - pos_{curr} \quad (26)$$

$$t_{pred} = \sum_{i=1}^{1000} (dt_i)_{control} \cdot \frac{t_{output}}{t_{input}} \quad (27)$$

$$\Delta t = dt_{pred} + \sum_{i=0}^{n} (dt_i)_{control} \quad (28)$$

where $pos_{curr}$ represents the current position, while $pos_{pred}$ denotes the position predicted by the model. The error term ($pos_e$) is defined as the difference between the predicted and current positions. The predicted time ($t_{pred}$) is calculated by summing the control time intervals ($dt_i$)$_{control}$ over 1000 samples and scaling the result by the ratio $\frac{t_{output}}{t_{input}}$ (where $t_{input}$ indicates the sequence length of the downsampled input). Additionally, $\Delta t$ comprises the predicted time interval ($dt_{pred}$) and the sum of the additional control intervals. This formulation enables the robot control loop to synchronize accurately with the patient's respiratory motion, thereby ensuring real-time compensation. The visual representation of these variables is shown in Fig. 15.

During the experiment, three control methods were comparatively tested in terms of their ability to compensate for respiratory motion: (1) impedance control with FF, which serves as the baseline representing a purely reactive approach without predictive compensation, (2) predictive respiratory compensation using the deep learning model with FF, and (3) control based on the ground-truth data from the compiled dataset.

As shown in Fig. 16, the force variation measured during the experiment highlights differences between the first and second control methods. The impedance control method, which relies only on FF, led to substantial fluctuations in the probe force (2.6–7.7 N) with an RMSE of 1.54 N. This indicates that with impedance control alone, the robot has limitations in accurately following the simulated respiratory motion, which may lead to inconsistent probe–skin contact.

By comparison, the predictive respiratory compensation method performed better by leveraging the deep learning models to anticipate future probe displacements. This method consistently maintained the contact force within a narrower range of 4.03–6.16 N, achieving a significantly lower RMSE of 0.3320 N. The predictive respiratory compensation model synchronized the robot's motion with the respiratory patterns effectively, minimizing force deviation and ensuring stable probe–skin contact throughout breathing cycles with varying frequencies and amplitudes. Table 5 summarizes the quantitative results, comparing the mean, RMSE, and force range across the three control methods. Notably, the predictive respiratory compensation model closely aligns with the ground truth (0.2921 N), which underscores its accuracy in real-time respiratory compensation.

These results validate the effectiveness of integrating predictive respiratory compensation with force feedback, demonstrating that the proposed system can enhance the stability and accuracy of robotic ultrasound imaging in dynamic, respiration-influenced environments.

> **Fig. 14.** Overall force control performance: (a) Robot moving along the path determined through target localization and path planning in the sequence 1–6. (b) Force measured during the examination.

> **Fig. 15.** The blue shaded region represents the input period, during which input data are utilized to predict the next point. The red box highlights the output, while the green marker indicates the target point to be reached. The prediction aims to compensate for respiratory motion over the next time step.

> **Fig. 16.** Comparison of force measurements during respiratory motion compensation. The graph illustrates force data collected under two control methods: (1) FF + Respiratory Compensation (blue line): Predictive control using deep learning to compensate for respiratory-induced motion in real-time. (2) FF + Impedance Control (orange line): Cartesian impedance control with force feedback to adjust robot position based on measured forces.

**Table 5.** Comparison of different control methods.

| | Impedance + FF | Respiratory + FF | DataSet (GT) |
|---|---|---|---|
| Mean | 5.0727 | 5.0028 | 4.9996 |
| RMSE | 1.5366 | 0.3320 | 0.2920 |
| Max  | 7.7259 | 6.1608 | 5.8277 |
| Min  | 2.5900 | 4.0287 | 4.1336 |

---

## 4. Conclusions and Discussion

In this paper, the proposed system presented an automated robotic scanning system for echocardiography that enhances diagnostic accuracy and reduces manual effort. The system integrates four key functions — target localization, path planning, force control, and respiratory compensation — to achieve fully automated US scanning.

Target localization, achieved through 2D human pose estimation using RGB-D point cloud data, automatically identifies the examination regions (parasternal, apical, and subcostal) by detecting anatomical landmarks, thereby ensuring precise probe placement. The path-planning module computes the robot's trajectory based on the point cloud data, using normal vectors and interpolation methods to guide the probe smoothly along curved or irregular surfaces. Meanwhile, the robot control subsystem uses a hybrid force–position control strategy, combining Cartesian impedance control, FF, and deep learning-based respiratory compensation to adjust the probe's position in real time in response to respiratory chest motion.

Regarding the path-planning strategy, this study adopted a geometric approach based on point cloud surface normals, which is fundamentally different in methodology from data-driven approaches such as imitation learning. Imitation learning aims to replicate expert scanning behavior by learning from demonstration trajectories, making it inherently dependent on the quality and quantity of expert data and sensitive to distributional shifts in patient body shape or posture. In contrast, the geometric method does not learn from demonstrations but instead directly computes trajectories from the patient's own real-time point cloud data, ensuring mathematically guaranteed surface-normal alignment for each individual patient. These two approaches address different levels of the scanning problem: imitation learning focuses on replicating high-level scanning strategies (e.g., where and how an expert would move the probe), whereas the geometric approach solves the low-level trajectory generation problem of maintaining perpendicular probe–skin contact along a predefined region. Since the primary objective of this work is to ensure stable probe–skin contact with consistent normal-vector alignment for force control and respiratory compensation, the geometric approach is more appropriate. Incorporating high-level scanning strategies through learning-based methods to complement the current geometric framework remains an important direction for future work.

Experimental results verified the effectiveness of the proposed approach. The system achieved an RMSE of 0.33 N during US scanning of a mannequin phantom when impedance control was used, and an RMSE of 0.332 N for a simulation phantom with respiratory motion when the respiratory compensation algorithm was applied, which closely matched the ground-truth data.

Future work should include: validation with real human respiratory data and diverse body types, particularly high-BMI subjects; systematic comparison with manual operation by skilled sonographers to evaluate clinical utility through metrics such as image quality, examination time, and diagnostic accuracy; and integration of real-time image analysis for automated heart abnormality detection. Overall, this study highlights the potential of combining robotics and artificial intelligence for safer, faster, and more accurate echocardiographic examinations.

---

## CRediT Authorship Contribution Statement

**Siheon An:** Writing – original draft, Visualization, Validation, Software, Methodology, Formal analysis, Data curation, Conceptualization.
**Seong Young Ko:** Writing – original draft, Supervision, Methodology, Funding acquisition, Conceptualization.

## Declaration of Competing Interest

The authors declare the following financial interests/personal relationships which may be considered as potential competing interests: Seong Young Ko reports financial support was provided by Government of the Republic of Korea.

## Data Availability

Data will be made available on request.

---

## References

[1] Allinovi M, Parise A, Giacalone M, Amerio A, Delsante M, Odone A, et al. Lung ultrasound may support diagnosis and monitoring of COVID-19 pneumonia. *Ultrasound Med Biol* 2020;46(11):2908–17.

[2] Berg WA, Blume JD, Cormack JB, Mendelson EB. Operator dependence of physician-performed whole-breast US: Lesion detection and characterization. *Radiology* 2006;241(2):355–65.

[3] Kaminski J, Payne A, Roemer S, Ignatowski D, Khandheria BK. Answering the call of critically ill patients: Limiting sonographer exposure to COVID-19 with focused protocols. *J Am Soc Echocardiogr* 2020;33(7):902–3.

[4] Mikula-Curtis AM, Marshall JL, Bruno LM. Ultrasound imaging system with touch-pad pointing device. 2000, US Patent 6, 135, 958.

[5] Vilchis Gonzales A, Cinquin P, Troccaz J, et al. TER: A system for robotic tele-echography. In: *Medical Image Computing and Computer-Assisted Intervention − MICCAI 2001.* Berlin, Heidelberg: Springer Berlin Heidelberg; 2001, p. 326–34.

[6] Vilchis A, Troccaz J, Cinquin P, Masuda K, Pellissier F. A new robot architecture for tele-echography. *IEEE Trans Robot Autom* 2003;19(5):922–6.

[7] Pierrot F, Dombre E, Dégoulange E, Urbain L, Caron P, Boudet S, Gariépy J, Mégnien J-L. Hippocrate: A safe robot arm for medical applications with force feedback. *Med Image Anal* 1999;3(3):285–300.

[8] Janvier MA, Durand L-G, Cardinal M-HR, et al. Performance evaluation of a medical robotic 3D-ultrasound imaging system. *Med Image Anal* 2008;12(3):275–90.

[9] Mylonas GP, Giataganas P, et al. Autonomous eFAST ultrasound scanning by a robotic manipulator using learning from demonstrations. In: *2013 IEEE/RSJ int. conf. intell. robot. syst.*. 2013, p. 3251–6.

[10] Nakadate R, Solis J, et al. Implementation of an automatic scanning and detection algorithm for the carotid artery by an assisted-robotic measurement system. In: *2010 IEEE/RSJ int. conf. intell. robot. syst.*. 2010, p. 313–8.

[11] Huang Q, Lan J, Li X. Robotic arm based automatic ultrasound scanning for three-dimensional imaging. *IEEE Trans Ind Inf* 2018;15(2):1173–82.

[12] Kojcev R, Khakzar A, et al. On the reproducibility of expert-operated and robotic ultrasound acquisitions. *Int J Comput Assist Radiol Surg* 2017;12:1003–11.

[13] Virga S, Zettinig O, et al. Automatic force-compliant robotic ultrasound screening of abdominal aortic aneurysms. In: *2016 IEEE/RSJ int. conf. intell. robot. syst., IROS,* 2016, p. 508–13.

[14] Su K, Liu J, Ren X, Huo Y, Du G, Zhao W, Wang X, Liang B, Li D, Liu PX. A fully autonomous robotic ultrasound system for thyroid scanning. *Nat Commun* 2024;15:4004.

[15] Wang Y, Liu T, Hu X, Yang K, Zhu Y, Jin H. Compliant joint based robotic ultrasound scanning system for imaging human spine. *IEEE Robot Autom Lett* 2023;8(9):5966–73.

[16] Tang X, Wang H, Luo J, Jiang J, Nian F, Qi L, Gan Z. Autonomous ultrasound scanning robotic system based on human posture recognition and image servo control: An application for cardiac imaging. *Front Robot AI* 2024;11:1383732.

[17] Otto CM. *Textbook of Clinical Echocardiography.* Washington: Elsevier Health Sciences; 2013.

[18] Lugaresi C, Tang J, et al. MediaPipe: A framework for building perception pipelines. 2019, arXiv preprint arXiv:1906.08172.

[19] Bazarevsky V, BlazePose: On-device real-time body pose tracking. 2020, arXiv preprint arXiv:2006.10204.

[20] Shoemake K. Animating rotation with quaternion curves. In: *Proc. SIGGRAPH '85*. 1985, p. 245–54.

[21] Craig JJ. *Introduction to Robotics: Mechanics and Control.* New Jersey: Pearson; 2018.

[22] Khatib O. A unified approach for motion and force control of robot manipulators: The operational space formulation. *IEEE J Robot Autom* 1987;3(1):43–53.

[23] Krouskop TA, Wheeler TM, Kallel F, Garra BS, Hall T. Elastic moduli of breast and prostate tissues under compression. *Ultrason Imaging* 1998;20(4):260–74.

[24] Kumar AK, Ritam M, et al. Deep learning for predicting respiratory rate from biosignals. *Comput Biol Med* 2022;144:105338.

[25] Cybenko G. Approximation by superpositions of a sigmoidal function. *Math Control Signal* 1989;2(4):303–14.

[26] Hochreiter S, Schmidhuber J. Long short-term memory. *Neural Comput* 1997;9(8):1735–80.

[27] Graves A, Schmidhuber J. Framewise phoneme classification with bidirectional LSTM and other neural network architectures. *Neural Netw* 2005;18(5–6):602–10.

[28] Liu Z, Guo H, et al. Bidirectional LSTM with attention mechanism and convolutional layer for text classification. *Neurocomputing* 2019;337:325–38.

[29] Keselman L, Woodfill JI, et al. Intel RealSense stereoscopic depth cameras. In: *Proc. CVPR workshops*. 2017.

[30] Rusu RB, Cousins S. 3D is here: Point cloud library (PCL). In: *2011 IEEE int. conf. robot. autom..* 2011, p. 1–4.

[31] Bradski G, Kaehler A. *Learning OpenCV: Computer Vision with the OpenCV Library.* O'Reilly Media; 2008.

[32] Sidhik S. Franka ROS Interface. *Zenodo*; 2020, http://dx.doi.org/10.5281/zenodo.4320612.

---

## Author Biographies

**Siheon An** received the B.S. degree and the M.S. degree in the School of Mechanical Engineering from Chonnam National University, Gwangju, Korea, in 2019 and 2023, respectively. He is currently an intern researcher in Korea Institute of Industrial Technology (KITECH), Ansan, Korea. His research interests include medical robotics and intelligent systems.

**Seong Young Ko** received the B.S. degree, the M.S. degree, and the Ph.D. degree in Mechanical Engineering from KAIST, Daejeon, Korea, in 2000, 2002, and 2008, respectively. From 2009 to 2011, he was a research associate in the Mechatronics-In-Medicine Laboratory, the Department of Mechanical Engineering, Imperial College London, UK. He is currently a professor in the School of Mechanical Engineering, Chonnam National University, Gwangju, Korea. His research interests include medical robotics, human–robot interaction, and intelligent control.
