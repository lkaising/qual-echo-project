# Deep Reinforcement Learning-Based Ultrasound Visual Servoing Scheme for Autonomous Robotic Echocardiography

Ehsan Zakeri, *Member, IEEE*, Amanda Spilkin, Hanae Elmekki, Antonela Zanuttini, Wen-Fang Xie, *Senior Member, IEEE*, Lyes Kadem, Jamal Bentahar, and Philippe Pibarot

*IEEE Transactions on Medical Robotics and Bionics*, Vol. 8, No. 1, February 2026, pp. 151–166. Digital Object Identifier 10.1109/TMRB.2025.3646715

Received 8 March 2025; revised 14 November 2025; accepted 10 December 2025. Date of publication 22 December 2025; date of current version 9 March 2026. This article was recommended for publication by Associate Editor T. Haidegger and Editor P. Dario upon evaluation of the reviewers' comments. This work was supported in part by the Natural Sciences and Engineering Research Council of Canada (NSERC) (Discovery Horizons Grant), and in part by the Fonds de recherche du Québec Nature et technologies (FRQNT) Doctoral Scholarship. *(Corresponding author: Wen-Fang Xie.)*

Ehsan Zakeri, Amanda Spilkin, Wen-Fang Xie, and Lyes Kadem are with the Department of Mechanical, Industrial and Aerospace Engineering, Concordia University, Montreal, QC H3G 1M8, Canada (e-mail: ehsan.zakeri@concordia.ca; amanda.spilkin@mail.concordia.ca; wenfang.xie@concordia.ca; lyes.kadem@concordia.ca).

Hanae Elmekki is with the Institute for Information Systems Engineering, Concordia University, Montreal, QC H3G 1M8, Canada (e-mail: hanae.elmekki@mail.concordia.ca).

Antonela Zanuttini and Philippe Pibarot are with the Department of Medicine, Laval University, Quebec City, QC G1V 0A6, Canada (e-mail: antonela-mariel.zanuttini.1@ulaval.ca; Philippe.Pibarot@med.ulaval.ca).

Jamal Bentahar is with the Department of Computer Science and 6G Research Center, Khalifa University, Abu Dhabi, UAE, and also with the Concordia Institute for Information Systems Engineering, Concordia University, Montreal, QC H3G 1M8, Canada (e-mail: jamal.bentahar@ku.ac.ae).

## Abstract

This study develops a deep reinforcement learning (DRL)-based ultrasound visual servoing (DBUVS) scheme for an autonomous robotic echocardiography system. The proposed approach aims to replace remote cardiac sonographers with a newly developed AI agent, Cardiac Sonographer Net (CS-Net), trained using DRL based on the Soft Actor-Critic (SAC) algorithm. To train CS-Net, a robotic echocardiography environment is simulated in GAZEBO simulator using a two-stage generative AI (GenAI) approach to produce high-fidelity synthetic ultrasound images. In the first stage, multiple convolutional neural networks (CNNs) generate initial ultrasound images based on different parameter settings from a given probe pose. A fuzzy inference system (FIS) then fuses these images into a single low-quality representation. In the second stage, a super-resolution generative adversarial network with gradient penalty (SRGAN-GP) enhances image quality. Compared with low-quality images, the GenAI-based outputs show an 11.37% improvement in learned perceptual image patch similarity (LPIPS) and higher resolution (256×256 to 500×500 pixels), closely matching real ultrasound images. CS-Net is initially trained in the simulation environment and deployed on the real experimental robotic system with an ultrasound probe mounted on the end effector and a cardiac phantom for testing, using sim-to-real transfer learning. Experimental results demonstrate that the robotic echocardiography system powered by CS-Net performs autonomous scanning with higher accuracy and efficiency than the echocardiography system remotely operated by the sonographer. Specifically, the system achieves faster convergence by reaching an image feature error norm of 0.176 in 25 seconds, compared with 0.253 in 50 seconds for remote operation.

*Index Terms*—Autonomous echocardiography, generative AI, CS-Net, DRL, ultrasound visual servoing, SRGAN-GP.

## I. Introduction

CARDIOVASCULAR diseases are among the leading causes of death worldwide, posing significant public health challenges [1]. Therefore, reliable and accessible diagnostic techniques are essential. Ultrasound (US) imaging is widely used for cardiac examination and diagnosis due to its portability, non-ionizing nature, and versatility [2], [3], [4]. However, its dependency on sonographer skills hampers its accessibility and consistency in the results of examination for different applications [5]. To address this issue, researchers have suggested the development of ultrasound robotic systems allowing remote or autonomous ultrasound examination [5], [6], [7], [8], [9], [10].

The development of a remote ultrasound robotic system relies on interaction force control and position control (pose control) of the probe [11], [12], [13], [14]. In [11], a robotic arm was developed for remote ultrasound scanning. An inertial measurement unit (IMU)-equipped probe allowed doctors to manipulate the probe locally, sending desired poses to the robotic arm at patient's side over the Internet using inverse kinematics. A 6-axis force/torque sensor monitored contact forces to prevent injuries by maintaining them below a threshold. In [12], force and position control of an ultrasound robotic arm was proposed using feedback linearization, with online estimation of the stiffness coefficient for enhanced accuracy. However, the robustness against potential uncertainties was not addressed. Furthermore, the desired force value was assumed to be constant across the entire body which affected the quality of ultrasound images from different views. In [13], imitation learning was employed to estimate the interaction force while scanning the arm's vessels using a robotic ultrasound system that mimics a sonographer. Although this method produced promising results, the impact of existing uncertainties on the system's performance was not investigated. Moreover, the system lacks the intelligence to determine the optimal interaction force, merely mimicking the sonographer without adaptation. In [14], a compliance force control approach based on the virtual solid technique was designed for robotic sonography of pregnant women. The primary objective of this research was to address work-related musculoskeletal disorders resulting from manual sonography. Although the results demonstrated the effectiveness of the proposed method, the robustness against uncertainties and stability proof were not considered.

To make the ultrasound robotic system autonomous, the pose of the probe should be controlled based on ultrasound image feedback eliminating the need for the remote sonographer. Accordingly, many remote and autonomous ultrasound robotic systems have been developed for different medical applications [6], [9], and [15]. In [15], a control approach was developed to maintain the ultrasound probe normal to the body surface for the improved ultrasound imaging for general applications without considering a specific desired view as the target. This was achieved by using the measured interaction force and pixel map optimization to adjust the probe's in-plane and out-of-plane rotations. In [6], an ultrasound robotic system was developed for spine scan and 3D reconstruction. To this end, admittance control was employed for interaction force control, and a predefined path was planned for scanning. U-net was used for segmentation of the spine and 3D reconstruction. The method, however, lacks the intelligence to scan the spine autonomously. In [8], an autonomous 3D reconstruction of the female breast was proposed based on 3D point clouds captured by a depth camera to generate the desired trajectory for the probe. However, the feedback from ultrasound images was not considered in this study. In [9], an autonomous robotic system was developed for thyroid scans and nodule detection. Powered by U-net, the system could detect the nodules if there were any then. Deep reinforcement learning (DRL) based on deep Q-network (DQN) was employed to steer the probe towards the area of scanning, with a very low accuracy. A simple force control based on stiffness model of the body was developed to keep the force in a safe zone ensuring safety of the patient without strict stability proof.

Recently, some studies have been done on the development of a cardiac ultrasound robotic system for scanning the heart. In [16], a robotic system is proposed for autonomous scanning of the heart. The objective of the research was to scan the heart merely for recording the ultrasound images, covering the heart. However, for diagnostic purpose, the cardiologists need some specific views such as a parasternal short axis (PSAX), parasternal long axis (PLAX), subcostal (SC) and Apical-four-chamber (A4C) views. In our previous work [10], an AI-powered cardiac ultrasound robotic system was developed for remote echocardiography, in which an expert sonographer is needed to generate the command served as the desired pose for the low-level hybrid force/position control (HPFC). An adaptive filtered quasi–sliding-mode controller (AFQSMC) was employed in HPFC, providing robustness against uncertainties and feedback noise. Additionally, an AI model, called ultrasound cardiac feature Net (UCF-Net), was developed to determine the desired force value based on ultrasound image feedback. This approach simplifies remote ultrasound scanning for the operator, as it removes the need to manually adjust force values to achieve high-quality images. Strictly speaking, the cardiac ultrasound robotic system in [10] is not fully autonomous, which means the robot's HPFC still needs expert sonographer's input to move the robot toward the intended view.

This research aims to fill the existing gap by developing a fully autonomous visual servo control scheme that can generate the desired pose command guiding the ultrasound probe attached to the robot towards the intended cardiac views without sonographer's involvement. The proposed approach takes advantage of DRL based on soft critic-actor (SAC) to train an AI agent, named cardiac sonographer net (CS-Net), to replace the remote sonographer in [10]. To this end, UCF-Net extracts the ultrasound image features and provides them to CS-Net, which not only replicates but also improves upon the remote sonographer's scanning pose trajectory to achieve superior performance, in terms of accuracy, repeatability, and duration of finding the intended view. Compared to other DRL methods, SAC is the preferred method for robotics since it can handle continuous state and action. It is sample efficient and has an acceptable performance for high dimension actions [20]. However, DRL methods are typically data-hungry, requiring a vast amount of reliable training data. Generating such a dataset would require frequent physical interactions between the robotic system and the phantom, which is not feasible in a real robotic setup, as it risks damaging both the robotic system and the phantom. Additionally, real-time training would limit the training speed due to scalability constraints. Thus, training is usually done in a simulation environment and then the trained AI agent is transferred to a real setup [21]. To make DRL feasible, it is necessary to simulate the entire system, including the cardiac phantom and the ultrasound robotic platform.

To realize the simulation of the entire system, first, the acquisition of the ultrasound image from the cardiac phantom is simulated based on a two-stage generative AI (GenAI) technique. In the first stage, multiple convolutional neural networks (CNNs) models and a fuzzy inference system (FIS) [17] are developed to generate a low-quality/resolution ultrasound image corresponding to the given probe pose and ultrasound parameters (such as depth, gain, power, and dynamic range). In the second stage, the low-quality image is scaled up to have a high quality and high-resolution ultrasound image using super-resolution adversarial generative adversarial network with gradient penalty (SRGAN-GP) [23]. To the best of our knowledge, such realistic simulation is conducted in the cardiac measurement for the first time. This simulation has been incorporated into the Gazebo/ROS software framework [35], [36], which provides an appropriate platform for modeling and simulating robotic systems. Within this environment, the robotic arm is modeled, enabling the simulation of the complete cardiac ultrasound robotic system, including the cardiac phantom and the robot arm. Subsequently, SAC training is performed in the simulated environment until it converges to a fully trained CS-Net policy that directs the ultrasound probe toward the desired primary cardiac views. The CS-Net is then deployed on the real system based on sim-to-real transfer concept [18]. Overall, the main contributions of this study are summarized as follows:

- Develop a two-stage GenAI-based cardiac ultrasound simulation environment (First time, to the best of our knowledge) to train the CS-Net via DRL.
- Design an intelligent and robust DBUVS using DRL (utilizing SAC) for autonomous echocardiography.
- Implement the proposed approach on a real setup using sim-to-real transfer learning and conduct experimental evaluations to validate performance.

The rest of the paper is organized as follows: Section II describes the problem statement. The system modeling is presented in Section III. Section IV deals with simulation of the cardiac ultrasound robotic system. The development of the proposed DBUVS method is described in Section V. Simulations and experimental results are presented in Section VI, and finally conclusion remarks are drawn in Section VII.

> **Fig. 1.** The schematic of the cardiac ultrasound robotic system.

> **Fig. 2.** a) Remote echocardiography robotic system; b) Autonomous echocardiography robotic system.

## II. Problem Statement

Consider a cardiac ultrasound robotic system composed of a 6-DOF robotic arm equipped with an ultrasound probe and a force sensor as illustrated in Figure 1. Interaction force and position force control are crucial to perform autonomous echocardiography. Thus, HPFC should be developed to satisfy the following relations:

$$\lim_{t \to \infty} (\mathbf{I}_{6 \times 6} - \mathbf{Q}_\mathbf{f}) {}_\mathbf{R}^\mathbf{T}\overline{\mathbf{R}} e_X = 0, \quad \lim_{t \to \infty} \mathbf{Q}_\mathbf{f} e_F = 0 \quad (1)$$

where, $e_F \in \mathbb{R}^6$ is the vector of interaction force errors, $e_X \in \mathbb{R}^6$ is the pose error, all defined in (2). $\mathbf{Q}_\mathbf{f} \in \mathbb{R}^{6 \times 6}$ is the diagonal interaction direction selection matrix defined in (3), and ${}_\mathbf{R}^\mathbf{T}\overline{\mathbf{R}} e_X \in \mathbb{R}^{6 \times 6}$ is the rotation matrix from the reference frame {**R**} to the ultrasound frame {**T**}.

$$\begin{aligned} e_F &= F - F_d, \\ e_X &= X - X_d \end{aligned} \quad (2)$$

$$\mathbf{Q}_\mathbf{f} = DD^\mathbf{T} \quad (3)$$

In the relations above, $F \in \mathbb{R}^6$ is the vector of measured interaction forces/torques, $X \in \mathbb{R}^6$ is the vector of the end-effector's pose (ultrasound probe's pose) in the Cartesian space. Subscript '$d$' denoted the desired value. Also, $D \in \mathbb{R}^6$ is the interaction selection vector is determined as follows:

$$D = \begin{bmatrix} 0 & 0 & 1 & 0 & 0 & 0 \end{bmatrix}^\mathbf{T} \quad (4)$$

In the previous research [10], AFQSMC integrated with orthogonal sliding manifold (OSM) was suggested as the solution to HPFC problem addressing uncertainty and robustness issues as well. Besides, the desired interaction force value was determined in an external loop. The desired pose command was sent by an expert sonographer who was monitoring the ultrasound image remotely (Figure 2.a).

The main objective of this study is to address the automation problem in echocardiography by developing a new AI-agent, i.e., CS-Net, that can replace a remote sonographer as shown in Figure 2.b. The CS-Net should take the ultrasound image as feedback and generate the desired pose command to robotic platform tracking which leads the probe towards the predefined main cardiac imaging views (desired views), such as PSAX, PLAX, SC, and A4C, defined by the user.

## III. Modeling the Ultrasound Robotic System

### A. Kinematics of the Robot

One may define the kinematic relation between the US probe's velocity screw and the robot's joints' velocities as [29]:

$$V = \mathbf{J_q} \dot{q} \quad (5)$$

where, $\mathbf{J_q} \in \mathbb{R}^{6 \times 6}$ is the Jacobian matrix mapping the velocity screw $V \in \mathbb{R}^6$ of the ultrasound probe to the robot's joint space, and $q \in \mathbb{R}^6$ is the joint vector. Considering existing uncertainties (i.e., $\mathbf{J_q} = \hat{\mathbf{J}}_\mathbf{q} + \Delta_q$ where $\hat{\mathbf{J}}_\mathbf{q}$ and $\Delta_q$ denote the nominal and uncertain part of $\mathbf{J_q}$), (4) can be rewritten as:

$$V = \hat{\mathbf{J}}_\mathbf{q} \dot{q} + \delta_q \quad (6)$$

where $\delta_q = \Delta_\mathbf{q} \dot{q}$.

### B. Modeling the Normal Interaction Force

One may model the normal interaction force as follows:

$$F_n = -(c_t \dot{d}_n + k_t d_n) \quad (7)$$

where, $F_n \in \mathbb{R}$ is the interaction force, $c_t$ and $k_t$ are the tool's mass, damping coefficient, and stiffness coefficient between the tool and the surface of the interacting phantom, $d_n \in \mathbb{R}$ is the normal displacement defined as,

$$d_n = D^\mathbf{T} \Delta_X \quad (8)$$

where $\Delta_X \in \mathbb{R}^6$ is the displacement of the tool emanating from the deformation of the tooltip (end-effector) and/or the phantom. Taking time derivative of both sides of (7) yields:

$$\dot{F}_n = -D^\mathbf{T}(c_t \dot{V} + k_t V) \quad (9)$$

By substituting (5) into (9), the following relation yields:

$$\dot{F}_n = -D^\mathbf{T} \mathbf{J_q}(c_t \ddot{q} + k_t \dot{q}) - D^\mathbf{T} \dot{\mathbf{J}}_\mathbf{q}(c_t \dot{q}) \quad (10)$$

where, $\dot{\mathbf{J}}_\mathbf{q}$ are assumed to be too small and thus can be neglected or counted as uncertainty. Thus, one may rewrite (10) as:

$$\dot{F}_n = L_f(c_t \ddot{q} + k_t \dot{q}) \quad (11)$$

where $L_f = -D^\mathbf{T} \mathbf{J_q}$. Considering the uncertainty in the system (i.e., $L_f = \hat{L}_f + \delta_f$ where $\hat{L}_f$ and $\delta_f$ denote the nominal and uncertain part of the interaction force system, $c_t = \hat{c}_t + \delta_c$, and $k_t = \hat{k}_t + \delta_k$), (11) can be rewritten as follows:

$$\dot{F}_n = \hat{L}_f(\hat{c}_t \ddot{q} + \hat{k}_t \dot{q}) + \delta_f \quad (12)$$

where,

$$\delta_f = (\hat{L}_f + \delta_l)(\ddot{q} \delta_c + \dot{q} \delta_k) + \delta_l(\hat{c}_t \ddot{q} + \hat{k}_t \dot{q}) \quad (13)$$

In the relation above, hat ^ denotes the nominal values.

## IV. GenAI-Based Simulation of the System

To train CS-Net via DRL, a fully simulated platform is required, as real-world training is limited by real-time constraints and the risk of hardware damage due to instability. The robotic system is modeled in GAZEBO/ROS [35], [36], while a two-stage GenAI approach simulates the complex ultrasound imaging process from the phantom. Integrating these simulations results in a complete cardiac ultrasound robotic system environment.

### A. Stage I: Generating Low Quality Ultrasound Image

In the first stage, a CNN including deconvolutional layers and residual blocks is designed that takes the pose of the ultrasound probe $X_P \in \mathbb{R}^6$ and returns the corresponding ultrasound image $\mathbf{I}_{US} \in \mathbb{R}^{256 \times 256}$. This model is called low-quality cardiac-pose-to-US image-net (LQ-CP2USI-Net). LQ-CP2USI-Net consists of 5 main components: 1 fully connected input layer that takes the input vector, 4 residual hidden blocks, and 1 output layer that generates the ultrasound image with the desired resolution. Each residual block contains two transposed (deconvolutional) layers, each of which is followed by batch normalization and a ReLU activation function. These layers are summed with the identity residual connection, which is then followed by another ReLU activation. The architecture of the LQ-CP2USI-Net is depicted in Figure 3.

To generate a low-quality image corresponding to a given probe pose and ultrasound parameters, a weighted fuzzy averaging technique is proposed. Specifically, twenty individual LQ-CP2USI-Net models are trained, each associated with a distinct set of ultrasound parameters. Accordingly, twenty datasets are collected, each corresponding to different ultrasound imaging parameter settings (e.g., depth, gain, power, and dynamic range). Each dataset includes pairs of ultrasound probe poses and their corresponding ultrasound images for training, defined as follows:

$$\mathcal{D}_{LQ_i}: \left\{ ({}^iX_1, {}^i\mathbf{I}_{real_1}) \ldots ({}^iX_{n_{LQ_i}}, {}^i\mathbf{I}_{real_{n_{LQ_i}}}) \right\} \quad (14)$$

where $\mathcal{D}_{LQ_i}$ is the dataset collected for the $i^{th}$ ultrasound parameter set; $({}^iX_j, {}^i\mathbf{I}_{real_j})$ represents the $j^{th}$ pair of probe pose and corresponding compounding ultrasound image collected under the $i^{th}$ parameter configuration; and $n_{LQ_i}$ denotes the total number of samples in the dataset. Each CNN model is trained on its corresponding dataset, resulting in twenty individual models (i.e., LQ-CP2USI-Net-1 to LQ-CP2USI-Net-20). The loss function used for training is defined as:

$$\mathcal{L}_{Ci} = \mathbb{E}\left[ |G_{LQ_i}(X) - {}^i\mathbf{I}_{real}| \right], \quad i = 1, \ldots, 20 \quad (15)$$

where, ${}^i\mathbf{I}_{real}$ is the resized image (picked from the $i^{th}$ data set associated to the $i^{th}$ ultrasound image parameters) to match the image generated by the $i^{th}$ low-quality generator model $G_{LQ_i}(X)$. The adaptive moment estimation (ADAM) optimizer is employed for supervised training with a learning rate $l_{LQ}$.

The distribution of the ultrasound parameters (only 20 sets) is not sufficient to train a single model that takes both the probe pose and ultrasound parameters as inputs to generate the corresponding ultrasound image. Therefore, as mentioned previously, a FIS based on a zero-order Takagi-Sugeno-Kang (TSK) model is designed to generate low-quality images corresponding to the given ultrasound parameters by performing a weighted averaging of the 20 low-quality images produced by the LQ-CP2USI-Net models for the same probe pose.

Specifically, the FIS model takes four ultrasound parameters as input and outputs twenty coefficients, which serve as the weights for averaging the generated ultrasound images of the given pose. The resulting output is a low-quality ultrasound image corresponding to the specified ultrasound parameters. In other words, the FIS model computes image weights based on the distance between the given ultrasound parameters and those associated with each model. Consequently, the closer the given parameter values are to a particular model's parameter set, the higher the corresponding weight assigned to that model.

The FIS input vector $P_{US} \in \mathbb{R}^4$, i.e., the ultrasound parameter set, is as follows:

$$P_{US} = \{p_{de}, \, p_{ga}, \, p_{po}, \, p_{dr}\} \quad (16)$$

where $p_{de} \in \{14 \ldots 16\}$, $p_{ga} \in \{37 \ldots 96\}$, $p_{po} \in \{11 \ldots 18\}$, and $p_{dr} \in \{11 \ldots 18\}$ are the index of depth, gain, power, and dynamic range, respectively. The membership functions associated with each input are Gaussian ones whose variances are 1/3 and centers are the possible values of the ultrasound parameters whose combination can make the twenty collected sets of data, as follows:

$$\begin{aligned} MF_{de_i}(p_{de}) &= \left\{ \left( p_{de}, e^{-\frac{1}{2}\left(\frac{p_{de} - c_{de_i}}{1/3}\right)^2} \right) \mid p_{de} \in \mathbb{R} \right\}, \, i = \{1, 2\}, \\ MF_{ga_j}(p_{ga}) &= \left\{ \left( p_{ga}, e^{-\frac{1}{2}\left(\frac{p_{ga} - c_{ga_j}}{1/3}\right)^2} \right) \mid p_{ga} \in \mathbb{R} \right\}, \, j = \{1, \ldots, 9\}, \\ MF_{po_k}(p_{po}) &= \left\{ \left( p_{po}, e^{-\frac{1}{2}\left(\frac{p_{po} - c_{po_k}}{1/3}\right)^2} \right) \mid p_{po} \in \mathbb{R} \right\}, \, k = \{1, \ldots, 8\}, \\ MF_{dr_l}(p_{dr}) &= \left\{ \left( p_{dr}, e^{-\frac{1}{2}\left(\frac{p_{dr} - c_{dr_l}}{1/3}\right)^2} \right) \mid p_{dr} \in \mathbb{R} \right\}, \, l = \{1, \ldots, 6\}. \end{aligned} \quad (17)$$

where, $c_{de_*}$, $c_{ga_*}$, $c_{po_*}$, and $c_{dr_*}$ represent the centers of the Gaussian membership functions corresponding to the depth, gain, power, and dynamic range inputs, respectively. $MF_{de_*}$, $MF_{ga_*}$, $MF_{po_*}$, and $MF_{dr_*}$ denote linguistic fuzzy variables (taking advantage of the Gaussian membership functions) related to the depth, gain, power, and dynamic range inputs, respectively. Twenty fuzzy rules ($R_m$ for $m = 1, \ldots, 20$) are described in such a way that each rule represents a combination of ultrasound parameters for each data set as follows:

$$R_m: \text{If}\begin{cases} p_{de} \text{ is } MF_{de(\tilde{i}_m)} \\ \& \\ p_{ga} \text{ is } MF_{ga(\tilde{j}_m)} \\ \& \\ p_{po} \text{ is } MF_{po(\tilde{k}_m)} \\ \& \\ p_{dr} \text{ is } MF_{dr(\tilde{l}_m)} \end{cases} \text{Then} \left\{ o_m = \begin{bmatrix} 0 & \ldots & \overset{i^{th} \text{ entry}}{1} & \ldots & 0 \end{bmatrix}^\mathbf{T} \right\}, \quad m = \{1, \ldots, 20\}, \, (\tilde{i}_m, \tilde{j}_m, \tilde{k}_m, \tilde{l}_m) \in \mathcal{D}_{USSm} \quad (18)$$

where $o_* \in \{0, 1\}^{20}$ are constant vectors of the consequences part of the fuzzy rules and $\mathcal{D}_{USSm}$ contains the 20 sets of ultrasound parameters attributed to each collected data set. Based on the zero-order TSK method, the fuzzy rule value of the $i^{th}$ rule is calculated as follows:

$$\mu_i = \min\left\{ MF_{de_i}(p_{de}), MF_{ga_j}(p_{ga}), \, MF_{po_k}(p_{po}), MF_{dr_l}(p_{ga}) \right\} \quad (19)$$

Accordingly, the output of the FIS, i.e., the vector of the averaging weights $\eta$, is computed as follows:

$$f_{FIS}(P_{US}) = \eta = [\eta_1, \eta_2 \ldots, \eta_{20}]^\mathbf{T} = \sum_{i=1}^{20} \mu_i o_i / \sum_{i=1}^{20} \mu_i \quad (20)$$

where $f_{FIS}: \mathbb{R}^4 \to \mathbb{R}^{20}$ is the fuzzy function that takes the given ultrasound parameters and returns the averaging weight vector. The schematic of the developed FIS is depicted in Figure 4.

The developed FIS works as follows: when a set of ultrasound parameters is given as input to the FIS, the rule that is closest to the set fires with the highest value, while the rest fire with lower values depending on their distance from the given values. For example, if the set of ultrasound values of the $i^{th}$ data set is provided as the fuzzy input, the $i^{th}$ rule fires with a strength value of 1 (highest value), while the remaining rules fire with the minimum value (≈ 0). Eventually, the low-quality US image, $\mathbf{I}_{LQ} \in \mathbb{R}^{256 \times 256}$, related to the given probe pose and US parameters is generated as follows:

$$\mathbf{I}_{LQ} = \sum_{i=1}^{20} \left( \{f_{FIS}(P_{US})\}_i (G_{LQ_i}(X)) \right) \quad (21)$$

The flowchart of generating $\mathbf{I}_{LQ}$ is shown in Figure 5. Overall, this fuzzification method helps reduce the required number of pairs of data in the dataset for ultrasound images and smooths the effects of changing parameters on the generated images.

> **Fig. 3.** Architecture of the LQ-CP2USI-Net with four residual blocks using deconvolution, batch normalization, and ReLU layers to reconstruct 226 × 226 pixels ultrasound images from six probe-pose parameters.

> **Fig. 4.** The schematic of the FIS structure.

> **Fig. 5.** The flowchart of generating the low-quality ultrasound image.

### B. Stage II: Generating High-Quality Ultrasound Image

In the second stage, SRGAN-GP is utilized to increase the resolution and quality of the ultrasound image realistically. To this end, generator and discriminator models are designed to make adversarial training possible. The generator takes generated low-quality image $\mathbf{I}_{LQ} \in \mathbb{R}^{256 \times 256}$ and returns a high-quality image $\mathbf{I}_{HQ} \in \mathbb{R}^{500 \times 500}$. Thus, the generator is named high-quality cardiac-US image-to-US image-net (HQ-CUSI2USI-Net). The generator model comprises of 1 input layer, 5 residual blocks, and 1 output layer. The architecture of the HQ-CUSI2USI-Net is depicted in Figure 6. The discriminator is based on Resnet18 but with one output.

The HQ-CUSI2USI-Net is trained on a dataset consisting of the low-quality images generated by the LQ-CP2USI-Net and their corresponding real images from the datasets collected in the first stage. Accordingly, a new dataset, composed of pairs of low-quality and real (high-quality) ultrasound images, $\mathcal{D}_{HQ}$, is constructed for training the HQ-CUSI2USI-Net, as follows:

$$\mathcal{D}_{HQ} = \bigcup_{i=1}^{20} \{\mathcal{D}_{HQ_i}\} \quad (22)$$

where,

$$\mathcal{D}_{HQ_i}: \left\{ (G_{LQ_i}({}^iX_1), {}^i\mathbf{I}_{real_1}) \ldots (G_{LQ_i}({}^iX_{n_{LQ_i}}), {}^i\mathbf{I}_{real_{n_{LQ_i}}}) \right\} \quad (23)$$

The adversarial training is to minimize the following loss functions at the same time.

$$\mathcal{L}_G = \mathcal{L}_C - \lambda_c \log(D(G_{HQ}(\mathbf{I}_{LQ}))) + \lambda_{gp} \mathcal{L}_{GP} \quad (24)$$

$$\mathcal{L}_D = -\log(D(\mathbf{I}_{real})) - \log(1 - D(G_{HQ}(\mathbf{I}_{LQ}))) \quad (25)$$

where $G_{HQ}(\mathbf{I}_{LQ})$ and $D(\mathbf{I}_{real})$ are the generator and discriminator models and $\mathbf{I}_{real}$ is the real image. $\mathcal{L}_D$ and $\mathcal{L}_G$ are the discriminator and generator losses, respectively. $\lambda_{gp}$ (= 5) is the weight for gradient penalty function $\mathcal{L}_{GP}$ defined as:

$$\mathcal{L}_{GP} = \left( \|\nabla(D(\alpha_r \mathbf{I}_{real} - (1 - \alpha_r) G_{HQ}(\mathbf{I}_{LQ})))\|_2 - 1 \right)^2 \quad (26)$$

where, $\alpha_r$ is a random weight sampled from the interval [0 1] using a uniform probability distribution. In (24), $\mathcal{L}_C$ is the auxiliary loss of the image content that is added to the $\mathcal{L}_G$, enhancing the accuracy of the generated image in addition to being realistic and high quality. $\mathcal{L}_C$ is defined as:

$$\mathcal{L}_C = \mathbb{E}\left[ \|G_{HQ}(I_{LQ}) - I_{real}\|_2 \right] \quad (27)$$

The SRGAN block diagram is depicted in Figure 7.

> **Fig. 6.** Architecture of the HQ-CUSI2USI-Net with five residual blocks using convolution, batch normalization, ReLU, and pixel-shuffle layers to upscale 256 × 256 pixels inputs into 500 × 500 pixels high-quality ultrasound images.

> **Fig. 7.** SRGAN block diagram.

### C. Integrating GenAI-Driven Cardiac Ultrasound Imaging in GAZEBO/ROS

Once the cardiac ultrasound environment is simulated, it is integrated into the GAZEBO/ROS [35], [36] environment alongside the robotic arm equipped with an ultrasound probe. The probe's pose is passed through the two-stage cardiac ultrasound models to generate $\mathbf{I}_{HQ}$. Consequently, this simulated environment makes the robotic arm's joint velocity commands and returns $\mathbf{I}_{HQ}$ through ROS Topics and Nodes, as shown in Figure 8. Therefore, the CS-Net is trained within this environment.

> **Fig. 8.** The simulated cardiac robotic system in GAZEBO/ROS.

## V. DRL-Based Ultrasound Visual Servoing (DBUVS) Controller

DBUVS, in this study, is defined as a high-level controller based on DRL in an external loop, generating the desired probe pose trajectory that is then fed to the low-level controller, which is implemented in an HPFC scheme based on AFQSMC [10]. First, the HPFC scheme is implemented to guarantee a stable position and force interaction control. Next, CS-Net and other critic networks based on UCF-Net [10] are developed as the high-level controller, providing the desired probe pose trajectory. Consequently, UCF-Net and CS-Net are used for determining the desired force value and estimating the desired pose trajectory, respectively.

### A. UCF-Net

The UCF-Net was developed in [10] to extract a set of six image features $S \in \mathbb{R}^6$ that are unique for a given ultrasound probe pose. These features are suitable for use in adaptation mechanisms and for determining the desired interaction force value. UCF-Net is based on the VGG16 architecture [30], except that it takes a grayscale ultrasound image $\mathbf{I}_U \in \mathbb{R}^{224 \times 224}$ (after normalization and preprocessing) as input and returns a vector of six image features $S$, as shown in Figure 9. To ensure a unique set of image features, UCF-Net is trained on pairs of ultrasound B-mode images and corresponding image features that are related to the probe pose, evaluated as:

$$S = f_s(X_P) \quad (28)$$

where $f_s: \mathbb{R}^6 \to \mathbb{R}^6$ denotes a normalization function that maps the probe pose in Cartesian space to its corresponding unique image feature vector, defined as:

$$f_s(X_P) = (X_P - A_{\min})\mathbf{I}_{1 \times 6}((A_{Max} - A_{\min})\mathbf{I}_{1 \times 6})^{-1}\mathbf{I}_{1 \times 6} \quad (29)$$

where $A_{\min} \in \mathbb{R}^6$ and $A_{\max} \in \mathbb{R}^6$ are vectors representing the interval boundaries of the admissible scanning region. The training procedure of UCF-Net is described in detail in [10].

> **Fig. 9.** UCF-Net model architecture and preprocessing procedure: The output vector $S$ is used for adaptation and for determining the desired interaction force value, while the normalized feature vector $\overline{S}$ is used for CS-Net training through deep reinforcement learning (DRL).

### B. HPFC Based on AFQSMC

One may define the OSM as follows:

$$e_H = \lambda_f \mathbf{Q_f} e_F + (\mathbf{I}_{6 \times 6} - \mathbf{Q_f}) {}_\mathbf{R}^\mathbf{T}\overline{\mathbf{R}} e_X \quad (30)$$

where $e_H \in \mathbb{R}^6$ is the OSM and $\lambda_f \in \mathbb{R}^+$ is the force error coefficient. A controller is developed to make $e_H$ converge towards zero leading to convergence of the two orthogonal terms, i.e., $\lambda_f \mathbf{Q_f} e_F$ and $(\mathbf{I}_{6 \times 6} - \mathbf{Q_f}) {}_\mathbf{R}^\mathbf{T}\overline{\mathbf{R}} e_X$, towards zero as well, which is the objective of HPFC as presented in (1). One may compute $\dot{e}_H$ as follows:

$$\dot{e}_H = \ddot{e}_f \mathbf{Q_f} \dot{e}_F + (\mathbf{I}_{6 \times 6} - \mathbf{Q_f}) {}_\mathbf{R}^\mathbf{T}\overline{\mathbf{R}} \dot{e}_X + (\mathbf{I}_{6 \times 6} - \mathbf{Q_f}) {}_\mathbf{R}^\mathbf{T}\dot{\overline{\mathbf{R}}} e_X \quad (31)$$

Taking time derivative of (2) and substituting the result together with (6) and (12) into (31) yields:

$$\dot{e}_H = \lambda_f \mathbf{Q_f}(D\hat{L}_f(\hat{c}_t \ddot{q} + \hat{k}_t \dot{q}) + \delta_f - \dot{F}_d) + (\mathbf{I}_{6 \times 6} - \mathbf{Q_f}) {}_\mathbf{R}^\mathbf{T}\overline{\mathbf{R}}(\hat{\mathbf{J}}_\mathbf{q} \dot{q} + \delta_q - V_d) + (\mathbf{I}_{6 \times 6} - \mathbf{Q_f}) {}_\mathbf{R}^\mathbf{T}\dot{\overline{\mathbf{R}}} e_X \quad (32)$$

where $V_d = \dot{X}_d$. The relation above can be rewritten as follows:

$$\dot{e}_H = \nu + \gamma_d + \delta_D \quad (33)$$

where,

$$\nu = \left( \lambda_\mathbf{f} \mathbf{Q_f} D \hat{L}_f \hat{c}_t \dot{u} \right) + \left( \lambda_\mathbf{f} \mathbf{Q_f} D \hat{L}_f \hat{k}_t + (\mathbf{I}_{6 \times 6} - \mathbf{Q_f}) {}_\mathbf{R}^\mathbf{T}\overline{\mathbf{R}} \mathbf{J_q} \right) u \quad (34)$$

$$\gamma_d = -\left( \lambda_\mathbf{f} \mathbf{Q_f} \dot{F}_d + (\mathbf{I}_{6 \times 6} - \mathbf{Q_f}) {}_\mathbf{R}^\mathbf{T}\overline{\mathbf{R}} \mathbf{J_q} V_d \right) \quad (35)$$

$$\delta_D = (\mathbf{I}_{6 \times 6} - \mathbf{Q_f}) {}_\mathbf{R}^\mathbf{T}\overline{\mathbf{R}} e_X + \lambda_f \mathbf{Q_f} \delta_f + (\mathbf{I}_{6 \times 6} - \mathbf{Q_f}) {}_\mathbf{R}^\mathbf{T}\overline{\mathbf{R}} \delta_s \quad (36)$$

In the relations above, $\delta_D \in \mathbb{R}^6$ is considered as the uncertain part of the hybrid system and $u = \dot{q}$ is considered as the control input and $\nu$ is the virtual control input to be defined by AFQSMC. Then, solving (34) for $u$ yields the ultimate control command signal. The AFQSMC control law is defined as:

$$\nu = \eta - \gamma_d - \hat{L}_d \quad (37)$$

where,

$$\begin{cases} \eta = -\mathbf{\Lambda}_1^{-1} \mathbf{\Lambda}_3 \sigma_C - \mathbf{\Lambda}_1^{-1} \text{sat}(\boldsymbol{\phi}^{-1} \sigma_C) \\ \dot{\sigma}_C = -\mathbf{\Lambda}_2 \sigma_C + \mathbf{\Lambda}_1 e_H \end{cases} \quad (38)$$

$$\text{sat}(\boldsymbol{\phi}^{-1} \sigma_C) = \begin{cases} \boldsymbol{\phi}^{-1} \sigma_C, & \|\boldsymbol{\phi}^{-1} \sigma_C\| < K \\ K \, \text{sign}(\boldsymbol{\phi}^{-1} \sigma_C), & \|\boldsymbol{\phi}^{-1} \sigma_C\| \geq K \end{cases} \quad (39)$$

$\mathbf{\Lambda}_1 \in \mathbb{R}^{6 \times 6}$ to $\mathbf{\Lambda}_3 \in \mathbb{R}^{6 \times 6}$ are diagonal positive definite matrices representing control design parameters. The vector $K \in \mathbb{R}^6$ specifies the saturation threshold, chosen according to the system uncertainty bounds. $\boldsymbol{\phi}^{-1} \in \mathbb{R}^{6 \times 6}$ is diagonal positive definite matrix associated with the boundary layer thickness. The uncertainty compensator $\hat{L}_d$ is then defined as follows:

$$\hat{L}_d = \mathbf{W} H \quad (40)$$

where,

$$H = \begin{bmatrix} h_1, h_2, \ldots, h_{n_f}, 1 \end{bmatrix}^\mathbf{T}, \quad \mathbf{W} = \begin{bmatrix} w_{1,1}, w_{1,2}, \ldots, w_{1,n_f+1} \\ \vdots \\ w_{6,1}, w_{6,2}, \ldots, w_{6,n_f+1} \end{bmatrix} \quad (41)$$

In this expression, $w_{k,l} \in \mathbb{R}$ (for $k \in \{1, \ldots, 6\}$) represent the weights associated with the nonlinear and linear parts weights of the RBFNN and $h_i \in \mathbb{R}$ (for $i \in \{1, \ldots, n_f\}$) is calculated as:

$$h_i = \exp\left( -\|P - C_i\|^2 / 2G_i^2 \right) \quad (42)$$

where $C_i \in \mathbb{R}^7$ and $G_i \in \mathbb{R}^+$ ($i = 1, \ldots, n_f$) denote the centers and variances of the RBFNNs. The centers are assigned randomly, while the variances are determined using the c-means clustering algorithm. $P \in \mathbb{R}^7$ is a vector composed of the extracted image features from UCF-Net and the measured normal force value, i.e., $P = [S^\mathbf{T} \, f_n]^\mathbf{T}$, that is treated as the system states as the input of the RBFNNs [10]. The weight matrix $\mathbf{W}$ is updated based on the following adaptation law:

$$\hat{\mathbf{W}}^\mathbf{T} = 2r(\dot{\sigma}_c^\mathbf{T} + \omega \sigma_c^\mathbf{T}) \mathbf{\Lambda}_1 H^\mathbf{T} \quad (43)$$

where, $r \in \mathbb{R}$ is the adaptation rate and $\omega \in \mathbb{R}$ is one of the control design parameters to be defined. The stability of the AFQSMC is investigated in Theorem 1.

*Assumption 1:* The following relation holds for $\delta_L$ and $\overline{L}_d$:

$$|\delta_L| \leq D_L \mid D_L \in \mathbb{R}^{6 \times 1}, \, D_L > 0, \, |\overline{L}_d| \leq \widetilde{D}_L \mid \widetilde{D}_L \in \mathbb{R}^{6 \times 1}, \, \widetilde{D}_L > 0 \quad (44)$$

where $\widetilde{L}_d \in \mathbb{R}^6$ is the exact solution error defined as $\widetilde{L}_d = \delta_L - L_*$ and $L_*$ is the optimal estimation of $\delta_L$ by UCF-Net-RBF-1.

*Theorem 1:* Under the condition of (45), applying the AFQSMC law of (37) to the system (33) leads to its stability with a quasi-sliding motion, i.e., $|\sigma| < \epsilon_\sigma$ for all $t \geq T_r$ where $\epsilon_\sigma > 0$ and $T_r > 0$ [32], provided that Assumption 1 is satisfied.

$$\mathbf{\Lambda}_1, \, \mathbf{\Lambda}_2, \, \mathbf{\Lambda}_3 > 0, \, \mathbf{K} > \mathbf{\Lambda}_1 \widetilde{D}_L, \, (\mathbf{\Lambda}_2 - \omega \mathbf{I}) > 0, \, \sqrt{2}(\mathbf{\Lambda}_2 - \omega \mathbf{I})^{\frac{1}{2}} \sqrt{2\omega} \mathbf{\Lambda}_3^{\frac{1}{2}} \geq |(\gamma \mathbf{I} - \omega \mathbf{\Lambda}_2 - \mathbf{\Lambda}_3)| + 2\boldsymbol{\phi}, \, \mathbf{\Lambda}_2^2 - 4(\mathbf{\Lambda}_3 + \boldsymbol{\phi}^{-1}) \geq 0, \, 0 < \omega < 1, \, \gamma > 1 \quad (45)$$

*Proof:* The proof of this theory is available in [10].

Note that experiments show that the required force depends largely on the probe's position. For instance, the force needed for a PSAX view is lower than that for a SC view. To address this, the deep features from UCF-Net are passed to an RBFNN, forming UCF-Net-RBF-2, which defines the desired force as:

$$f_{nd}(S) = \sum_{i=1}^{4} (\bar{f}_{nd_i} \bar{h}_i + \bar{f}_{nd_m} \bar{h}_m) / \left( \sum_{i=1}^{4} \bar{h}_i + \bar{h}_m \right) \quad (46)$$

where,

$$\bar{h}_i = \exp\left( \frac{\|S - \overline{C}_i\|^2}{2\overline{G}_i^2} \right), \, \bar{h}_m = 1 - \max\{\bar{h}_1, \bar{h}_2, \bar{h}_3, \bar{h}_4\} \quad (47)$$

The RBF centers $\overline{C}_i \in \mathbb{R}^6$ (for $i = 1, \ldots, 4$) capture the features of the main cardiac views, and $\overline{G}_i^2 \in \mathbb{R}^+$ (for $i = 1, \ldots, 4$) are their radii. The term $\bar{f}_{nd_m}$ represents the minimum allowable interaction force. $\bar{f}_{nd_i}$ (for $i = 1, \ldots, 4$) are the desired values associated to the main cardiac views. The procedure of defining the desired interaction force value for each cardiac view is explained in detail in the previous work [10].

### C. CS-Net

UCF-Net can be used to develop a high-level visual servo controller trained using deep reinforcement learning (DRL) by extracting suitable image features. However, to achieve a more precise control process, it is preferable to extract a larger number of image features rather than only a set of six. Therefore, the layer preceding the output layer of UCF-Net is utilized for this purpose. This layer produces a feature vector of length 4096, denoted by $\overline{S} \in \mathbb{R}^{4096}$ and indicated in Figure 9, which is not only unique to each image but also contains richer and more detailed information. Thus, $\overline{S}$ can be considered as the system state variable vector.

To implement DRL for desired trajectory generation and to enable autonomous operation of the echocardiography robotic system, a deep neural network is defined as the policy network $f_\pi: \mathbb{R}^{4096} \to \in \mathbb{R}^6$, referred to as CS-Net. This network takes the system state variables, represented by the ultrasound image features $\overline{S}$, as input and returns an action vector, corresponding to the desired velocity screw of the ultrasound probe $V_d$. By integrating $V_d$ over time, the desired trajectory toward the target cardiac image is generated. The CS-Net consists of six fully connected layers, each followed by a ReLU activation function, with 256, 30, 128, 128, and 128 neurons, respectively, for the first five layers. The final layer consists of two heads producing two vectors, the mean $\mu_{rl} \in \mathbb{R}^5$ and the standard deviation $\sigma_{rl} \in \mathbb{R}^5$, which together define a Gaussian distribution over the velocity screw of the ultrasound probe. During the training phase, an action is sampled from this distribution as:

$$V_d \sim \mathcal{N}(\mu_{rl}, \sigma_{rl}) \quad (48)$$

This will encourage exploration in the policy learning process in DLR algorithms such as SAC. During the deployment phase, the deterministic action is obtained by selecting the mean value of the distribution as:

$$V_d = \mu_{rl} \quad (49)$$

This represents the most probable action corresponding to the desired velocity screw of the ultrasound probe. The architecture of the CS-Net is shown in Figure 10.

> **Fig. 10.** Actor (CS-Net) and critic networks.

### D. Training the CS-Net Using DRL Based on SAC

To make the robotic echocardiography system autonomous, an external control loop is developed in the desired pose trajectory $X_d(t)$ is generated and fed to the HPFC. By tracking the generated desired pose, the probe reaches the intended pose that corresponds to the desired cardiac view.

Accordingly, the extracted features from the UCF-Net, i.e., $\overline{S}$, is considered as the state variable "$s$" of the system and $V_d$ is considered as the action variable "$a$" of the system for training by DRL. In this research, SAC algorithm, known for its sample efficiency and strong performance in robotic applications [20], is employed to train the CS-Net. SAC is a stochastic off-policy DRL method that can be used for training continuous state and action systems with the objective of maximizing the accumulated reward "$r$". Since SAC is an actor–critic DRL method, in addition to the CS-Net, which serves as the actor network $f_\pi$, a critic network $f_Q: \mathbb{R}^{35} \to \mathbb{R}$ is also defined and used during training.

As the input, the critic network $f_Q$ takes the output of the third layer of the actor network (which is reduced to 30 variables) concatenated with the action produced by the CS-Net and returns the corresponding soft Q-value. It consists of four fully connected layers, each followed by a ReLU activation function (except for the final layer), with 128, 128, 128, and 1 neurons, respectively. The architecture of the critic network is illustrated in Figure 10. However, to train the policy network, SAC takes advantage of using dual critic networks to estimate the soft Q-values, which improves training stability and prevents divergence. Two identical critic networks, denoted by $f_{Q_1}$ and $f_{Q_2}$, are employed to calculate the temporal-difference targets. In addition, each critic network maintains a corresponding target network, denoted by $f_{\overline{Q}_1}$ and $f_{\overline{Q}_2}$, which are used to update the soft Q-values and further enhance training stability [20].

Overall, the training process of the echocardiography robotic system based on SAC is as follows:

**Step #1:** Randomly initialize critic and actor network parameters, i.e., $\theta$ (the parameters of the actor network) and $\phi_1$ and $\phi_2$ (the parameters of the critic networks) as well as temperature coefficient ($\alpha$). The parameters of the target critic networks, i.e., $\overline{\phi}_1$ and $\overline{\phi}_2$ are equal to those of the critic networks, i.e., $\overline{\phi}_1 = \phi_1$ and $\overline{\phi}_2 = \phi_2$ at the beginning of the training process.

The target cardiac image $\overline{\mathbf{I}}_{US}$ (the desired image) is manually defined by an expert sonographer and is associated with the corresponding probe pose $X_C$ and image feature vector $\overline{S}_c$. These quantities are then used to calculate the reward value during the training process.

Next, the hyperparameters of the SAC algorithm are defined including number of episodes ($N_{eps}$), number of steps per episode ($N_{stp}$), replay buffer size ($N_B$), batch size ($B_{rl}$), the discount factor ($\gamma_{rl}$), and Polyak averaging factor ($\tau$).

**Step #2:** The robot should start from a random initial position, i.e., $s_0 = \text{Reset}()$, and take actions and move towards a new position, i.e., $s_{t+1} = \text{Step}(s_t, a_t)$, till it reaches the maximum allowable step $N_{stp}$ and the episode is finished. For each step, the SAC algorithm selects an action based on equation (48). After executing each action, the transition data $\{s_t, a_t, r_t, s_{t+1}\}$ are stored in the replay buffer $\mathcal{D}$, which has a capacity of $N_B$. Here, $s_t$ represents the system state (i.e., $\overline{S}$), $a_t$ denotes the action (i.e., $V_d$) at sample index $t$, and $r_t$ is the reward value, calculated as:

$$r_t(a_t, s_t) = N(s_t) - N(s_{t+1}) = N_t(s_t) - N(\text{Step}(s_t, a_t)) \quad (50)$$

where,

$$N(s_t) = \|X_d(s_t) - X_C(s_c)\| \quad (51)$$

In the relation above, $X_C(s_d)$ represents the pose of the probe corresponding to the target cardiac view, whose image feature is $s_c = \overline{S}_c$, and $X_d(s_t)$ denotes the pose of the probe corresponding to the current image features $\overline{S}_t = s_t$. The reward function is defined as the change in the norm of the distance to the desired pose (corresponding to the target view), which encourages CS-Net to take optimal steps toward the desired pose during DRL.

**Step #3:** Once an episode is completed, a batch of data $\mathcal{B}$ with size $B_{rl}$ is randomly sampled from the replay buffer $\mathcal{D}$. A gradient update step is then performed to optimize the parameters of the actor and critic networks in order to maximize the Q-value corresponding to the selected actions. SAC also seeks to maximize the policy entropy, encouraging exploration through the following objective. Accordingly, the policy is updated by minimizing the loss function:

$$J_\pi(\theta) = \mathbb{E}_{s_t \sim \mathcal{D}, \, a_t \sim \pi_\theta(\cdot|s_t)} [\alpha \log \pi_\theta(a_t|s_t) - \min(\overline{Q}_{\phi_1}(s_t, a_t), \overline{Q}_{\phi_2}(s_t, a_t))] \quad (52)$$

where $\pi_\theta(a|s)$ represents the probability of taking action $a$ under state $s$ according to the policy $\pi_\theta$; $Q_{\phi_i}(s, a) = f_{Q_i}(s, a), \, i = 1, 2$ are the Q values given by the critic networks under the same policy, while the Bar notation $^-$ indicates the target critic networks; $\alpha$ is the temperature parameter that controls the trade-off between reward maximization and policy entropy. The soft Q-functions are updated by minimizing the soft Bellman residual, defined as:

$$J_{Q_i}(\phi) = \mathbb{E}_{(s_t, a_t, r_t, s_{t+1}) \sim \mathcal{D}}\left[ \frac{1}{2} (Q_{\phi_i}(s_t, a_t) - y_t)^2 \right], \, i = 1, 2 \quad (53)$$

where,

$$y_t = r_t + \gamma_{rl} \mathbb{E}_{(a_{t+1}) \sim \pi_\theta} [\min(\overline{Q}_{\phi_1}(s_{t+1}, a_{t+1}), \overline{Q}_{\phi_2}(s_{t+1}, a_{t+1})) - \alpha \log \pi_\theta(a_{t+1}|s_{t+1})] \quad (54)$$

In the relation above, $\overline{Q}_{\phi_1}(s, a)$ and $\overline{Q}_{\phi_2}(s, a)$ are the target Q-networks, and $\phi_i$ (for $i = 1, 2$) denote the parameters of the Q-networks. Besides, the temperature parameter $\alpha$ is updated to match the target entropy $\overline{\mathcal{H}}$ by minimizing the following loss function:

$$J_A(\alpha) = \mathbb{E}_{a_t \sim \pi_\theta}\left[ -\alpha \log \pi_\theta(a_t|s_t) + \overline{\mathcal{H}} \right] \quad (55)$$

where $\overline{\mathcal{H}}$ is the target entropy. ADAM optimizer is used for all parameter updates with a learning rate $l_{rl}$. The target Q-networks are updated using Polyak averaging [20] as follows.

$$\overline{\phi}_i \leftarrow \tau \phi_i + (1 - \tau) \overline{\phi}_i, \, i = 1, 2 \quad (56)$$

where $\tau$ is the Polyak averaging factor.

**Step #4:** Steps #2 and #3 are iteratively repeated until a stopping condition is met, such as reaching the maximum number of episodes $N_{eps}$. Once the policy network has been trained through multiple episodes in the simulated environment, it is then deployed in the real setup. The DRL algorithm based on SAC is summarized in Algorithm 1. The block diagram of the DRL training based on SAC is presented in Figure 11.

The schematic diagram of the proposed DBUVS controller for autonomous echocardiography is illustrated in Figure 12.

*Remark 1:* The proposed autonomous echocardiography framework integrates multiple components, including robust and adaptive position and force controllers, as well as AI-driven models trained on data collected from a specific cardiac ultrasound phantom. To generalize this approach for clinical applications on real patients, the robustness of the overall system must be ensured. In the proposed scheme, the low-level control component, i.e., the HPFC, is inherently robust against uncertainties, with its stability proven in Theorem 1. However, the robustness of the AI-based models largely depends on the diversity of the training data. In other words, training the models with the data collected from multiple patients with varying anatomical and acoustic characteristics would significantly enhance their adaptability to patient variability. Therefore, extending the current work to clinical trials requires collecting data from a sufficiently diverse patient population. Furthermore, the pretrained models developed in this study can serve as an initialization for transfer learning on real patient data, enabling faster adaptation and improved performance during both online and offline training.

> **Fig. 11.** Training block diagram of the proposed DRL framework based on SAC for the autonomous echocardiography system.

> **Fig. 12.** The schematic of the proposed ultrasound visual servo controller.

### Algorithm 1: Training the Ultrasound Robotic System in the Simulated Environment Based on SAC

```
Set (N_eps, N_stp, B_rl, γ_rl, τ);
Set (inx_1 = 0, inx_2 = 0);
Initialize θ, φ_1, and φ_2 (Critics and Actor
hyperparameters and temperature coefficient)
φ_1 = φ_1bar; φ_2 = θbar; φ_1 = φ_1; φ_2 = φ_2; D = {};
while (inx_1 ≥ N_eps)
    t = 0;
    a_t = Rest();
    while (inx_2 ≥ N_stp)
        inx_2 += 1;
        a_t ← π(a_t|s_t); s_t+1 ← Step(s_t, a_t);
        r_t: evaluate the reward by (50);
        D = D ∪ {s_t, a_t, r_t, s_t+1};
        B = Randomly sample a batch of data with size N_B from D;
        Calculate y_t based on (54);
        Calculate J_Q1 and J_Q2 based on (53);
        Update φ_1 and φ_2 to minimize J_Q1 and J_Q2 by one step gradient descent (ADAM optimizer);
        Calculate J_π based on (52);
        Update θ to minimize J_π by one step gradient descent (ADAM optimizer);
        Calculate J_α based on (55);
        Update α to minimize J_α by one step gradient descent (ADAM optimizer);
        φ̄_1 ← τ φ_1 + (1 - τ) φ̄_1, φ̄_2 ← τ φ_2 + (1 - τ) φ̄_2;
    End
End
```

## VI. Results and Discussion

This section presents the implementation of the system in the simulation environment for training the CS-Net. Once trained, it is deployed on the real system for experimental tests.

### A. Experimental Setup

**1) The Experimental Setup Components:** The experimental setup consists of a Universal Robot UR5e, which is equipped with a built-in torque/force sensor and a phased-array ultrasound probe, Telemed P5-1S15-A6 connected to a Telemed ArtUs-H2 ultrasound system. To simulate the human body for cardiac ultrasound examinations, a Cardiac Ultrasound Training Block - Blue Phantom from Elevate Healthcare (Formerly CAE Healthcare) [33] is used which is designed for cardiac ultrasound training and features a heart cavity, enabling the capture of realistic cardiac ultrasound images. Additionally, OptiTrack vision system composed of four Flex13 cameras are provided to detect the pose of the ultrasound probe with respect to the phantom. All devices and sensors are integrated using Robot Operating System (ROS) Noetic [35]. The system is powered by a PC with an Intel Core i9-13900KE CPU, Nvidia RTX 4090 GPU, and 64GBRAM. Figure 13 illustrates the experimental setup.

**2) Safety Considerations:** The system has been designed with multiple layers of safety mechanisms to ensure reliable and secure operation. At the control level, a force controller and a switching mechanism are activated to regulate the interaction force within safe limits once the probe starts to contact with the phantom. The force controller continuously monitors and adjusts the applied contact force to prevent excessive pressure. At the user level, an activation button located on the joystick panel must be pressed for any robot motion, and releasing it immediately stops all movements, ensuring continuous operator supervision. At the hardware level, two independent emergency stop buttons are integrated into the system. One is accessible to the operator of the robotic system, and another is provided for the patient (in future clinical trials) to stop the system instantly in case of discomfort or any unexpected situation (Figure 13).

> **Fig. 13.** Experimental setup.

### B. Training in a Simulated Environment

**1) Data Collection:** To collect the data required for training the ultrasound image generator models, the cardiac phantom is scanned manually with the ultrasound probe at random positions around all four main views. During scanning, the pose of the probe is detected by the OptiTrack vision system and stored on the PC together with the corresponding ultrasound images. This procedure is repeated 20 times, each with a specific ultrasound parameter set, resulting in 20 datasets for training the models. It is important to note that the interaction force during scanning can affect image quality in two ways. If the applied force is insufficient, the resulting ultrasound images are unclear and of poor quality. Conversely, if the force is excessively high, it may deform the phantom and distort the captured images. Previous research using the same cardiac phantom [10] shows that there exists an optimal range of interaction forces that enables high-quality imaging without deformation. This consideration is considered during the manual scanning and data collection process in this study.

**2) Tuning the Training Parameters:** The training parameters, such as learning rate, loss function coefficients, batch size, and maximum steps (episode length), strongly influence the training speed, accuracy, and stability. Therefore, careful adjustment of these parameters is essential. In this study, the parameters are tuned empirically by conducting several experiments with different values to observe their effects on the training process, and the configurations that demonstrate the best performance are selected. The stopping conditions, including the maximum number of epochs or episodes, are determined based on the convergence behavior of the training process.

**3) Training the LQ-CP2USI-Net and HQ-CUSI2USI-Net:** To train the LQ-CP2USI-Net-1 to LQ-CP2USI-Net-20 models, twenty datasets are collected with different sets of ultrasound parameters, each containing approximately 10,000 ultrasound images and corresponding poses of the ultrasound probe. For model development, the data are divided into training and validation subsets. A larger training portion generally improves learning performance; however, sufficient validation data are required to monitor generalization and prevent overfitting. Following the parameter tuning procedure described earlier, a 95% to 5% ratio between training and validation data is selected. The ADAM optimizer is chosen for training, with a learning rate of 0.001 for 200 epochs. The batch size is set to 256. These values are determined empirically based on the parameter tuning procedure described earlier. The learning rate governs convergence speed and stability, while the batch size influences gradient smoothness and computational efficiency. The average training and validation losses for all models are plotted in Figure 14.a. The results show that the training loss converges to 0.0031 after almost 100 epochs. The validation loss also is decreasing and follows the training loss showing that the models are well trained.

Once the LQ-CP2USI-Net models are trained, low-quality ultrasound images are generated, and the dataset required for training the HQ-CUSI2USI-Net is constructed based on (23). The HQ-CUSI2USI-Net is trained on the constructed data set for 75 epochs, with learning rates of 0.00002 and 0.00001 for the generator and discriminator, respectively. These values are chosen to ensure stable adversarial training, as imbalanced learning rates can cause divergence between the generator and discriminator losses. The batch size is set to 8 due to hardware memory limitations. The training losses for the generator and discriminator are illustrated in Figure 14.b. The results show that the generator loss value reaches relative stability after 5 epochs, while the discriminator loss is decreased to about 50 which shows it can generate realistic images. Additionally, peak signal-to-noise ratio (PSNR) [23] and learned perceptual image patch similarity (LPIPS) [24] show convergence towards 27 (increased) and 0.11 (decreased) as plotted in Figure 15 indicating good fidelity of the HQ-CUSI2USI-Net.

**4) Comparison of the Simulated and Real Ultrasound Images:** Three different poses of the ultrasound probe and varying ultrasound parameters are considered for generating the simulated ultrasound images and comparing with the corresponding real images. The results are illustrated in Figure 16, where the low-quality images reproduce the overall structure of the real ones, although they appear somewhat blurry. In contrast, the high-quality images exhibit highly realistic features that are nearly indistinguishable from the real images.

Quantitatively, the image resolution increases from 256 × 256 pixels to 500 × 500 pixels. In addition to this improvement in resolution, the realism of image features is further evaluated using a perceptual similarity metric, namely the LPIPS [24]. The LPIPS values between the real images and both the low-quality and high-quality generated images are calculated and presented in Table I. Since LPIPS measures the distance between deep features extracted by a pretrained network (VGG16 in this study), a lower LPIPS value indicates greater feature similarity and therefore more realistic image reconstruction. As shown in Table I, the generated high-quality images achieve lower LPIPS scores, demonstrating their superiority over the low-quality counterparts. The LPIPS improvement achieved by the SRGAN in the second stage is illustrated in Figure 17, showing a minimum reduction of 7.74% and an average reduction of 11.37% in perceptual distance.

Videos comparing the simulated and real ultrasound images are available at the following link:

Comparison-Real-HQ: https://youtu.be/fWigflXFQoc
Image parameter change: https://youtu.be/lxKCyP1o58I

> **Fig. 14.** Training and validation loss curves: a) LQ-CP2USI-Net showing stable convergence; b) discriminator ($L_D$) and generator ($L_G$) losses of HQ-CUSI2USI-Net indicating stable GAN training.

> **Fig. 15.** Training performance of the HQ-CUSI2USI-Net: (a) PSNR and (b) LPIPS values for individual and averaged results over epochs, showing consistent improvement and stable convergence of image quality during training.

> **Fig. 16.** Comparison of the AI generated images to the real ones.

> **Fig. 17.** Indicator error percentage for DBUVS using CS-Net.

**TABLE I**
**The LPIPS Values of the Generate Images**

| | Case #1 | Case #2 | Case #3 | Case #4 | Case #5 |
|---|---|---|---|---|---|
| ($\mathbf{I}_{LQ}$ vs. $\mathbf{I}_{real}$) | 0.2645 | 0.2876 | 0.2784 | 0.2997 | 0.2752 |
| ($\mathbf{I}_{HQ}$ vs. $\mathbf{I}_{real}$) | 0.2365 | 0.2580 | 0.2375 | 0.2590 | 0.2539 |

**5) DRL-Agent Training in the Simulated Environment:** By combining the simulated ultrasound and robotic system in ROS, the system is ready to receive control command and give ultrasound image as the output. Remote control of the simulated system is shown in Figure 18. Then, the CS-Net is trained in the simulated environment for main cardiac views for 500 episodes and 200 steps for each. The replay buffer size, batch size, discount factor, and Polyak averaging factor are set to 10000, 1024, 0.8, and 0.005, respectively. The learning rate for both actor and critic networks is set to 0.0001. These parameters are tuned empirically to ensure stable convergence of the reinforcement learning process. The discount factor controls the trade-off between immediate and long-term rewards, the Polyak averaging factor regulates the smoothness of target network updates, and the learning rates determine the adaptation speed of the actor and critic networks, where excessively high values may lead to unstable learning. Note that the Stable-Baselines3 Python library [37] was used for the implementation of the SAC algorithm. The results are plotted in Figure 19. The results show that positive accumulative rewards are achieved after almost 200 episodes, showing that the policy is trained to converge towards the target view.

Then, the CS-Net is deployed to the simulated system to perform DBUVS on the main cardiac views (eight runs for each view). Figure 20 to Figure 23 present the time sequence of DBUVS for the main cardiac views showing that the robot moves towards the desired ultrasound image. The corresponding pose errors (i.e., $X - X_C$) are also presented in Figure 24 showing convergence towards the desired images for all main cardiac views for the present runs. Additionally, quantitative analyses were performed by calculating the root mean square (RMS) and standard deviation (STD) of the error norms for each view at both the initial and final poses across all runs and tabulated in Table II. The reduction percentages of these indicators are also shown in Figure 25. Accordingly, the minimum reduction is about 99.45% and 97.47% in terms of RMS and STD (PLAX case) and (SC case), while the mean reduction is 99.61% and 98.28% in terms of RMS and STD, showing stability, high precision, and reliability of the trained CS-Net. The video of the training/tests in the simulated environment are in the following links:

Remote echocardiography (sim): https://youtu.be/P51CXHJp0C0
Training (PSAX view - sim): https://youtu.be/sw7dspglMnw
DBUVS by CS-Net – PSAX – (sim): https://youtu.be/9H2NxTma25Y
DBUVS by CS-Net – PLAX – (sim): https://youtu.be/tNzgWCRLb90
DBUVS by CS-Net – SC – (sim): https://youtu.be/mtxR7GHllbc
DBUVS by CS-Net – A4C – (sim): https://youtu.be/7zC7j15hP4Y

> **Fig. 18.** Remotely control of the robotic system.

> **Fig. 19.** Accumulative reward of training process for the main cardiac views.

> **Fig. 20.** Training the robotic system using SAC for PSAX.

> **Fig. 21.** Training the robotic system using SAC for PLAX.

> **Fig. 22.** Training the robotic system using SAC for A4C.

> **Fig. 23.** Training the robotic system using SAC for SC.

> **Fig. 24.** DBUVS by CS-Net in simulation for a) PSAX; b PLAX; c) SC; d) A4C. The legends denote the translational components x (solid blue), (dashed red), (dotted cyan) and the rotational components $\theta_x$ (solid green), $\theta_y$ (dashed olive), and $\theta_z$ (dotted light blue).

**TABLE II**
**Numerical Indicator Values for Convergence Towards Cardiac Views**

| | | Cardiac view | | | |
|---|---|---|---|---|---|
| | Indicator | PSAX | PLAX | SC | A4C |
| Initial pose error (norm) | RMS | 0.2023 | 0.3419 | 0.3561 | 0.3515 |
| | STD | 0.01926 | 0.01071 | 0.01007 | 0.01708 |
| Final pose error (norm) | RMS | 0.0010230 | 0.0017507 | 0.0009128 | 0.0010660 |
| | STD | 0.0002238 | 0.0001076 | 0.0002544 | 0.0001133 |

> **Fig. 25.** Reduction percentage of error indicators (RMS and STD) for DBUVS using CS-Net in the simulated environment.

### C. Real Experiment on the Cardiac Phantom

**1) Experimental Results:** The developed method is implemented on the real robotic system for autonomous echocardiography. The robot initiates the interaction from random initial poses and moves toward the desired cardiac views in five independent trials for each view. These trials are conducted for different standard echocardiographic views, including the PSAX, PLAX, SC, and A4C views.

To demonstrate the efficiency of the proposed CS-Net in automation, a comparative experiment is performed between autonomous echocardiography using CS-Net and remotely operated echocardiography. This comparison evaluates the performance improvements achieved through automation with CS-Net. This comparison is performed on the PSAX view. In clinical practice, this view provides a direct visualization of the aortic valve, making it an ideal view to evaluate its condition (healthy or diseased) [38], [39]. The test is conducted by the same sonographer who defined the desired view during training, ensuring a fair and consistent comparison of the results. The results of moving the robot towards the desired view, i.e., PSAX, are demonstrated as sequential images in Figure 26 showing how the current ultrasound image changes and matches the desired view. Additionally, the results of remote echocardiography done by the sonographer are presented in Figure 27.

To avoid calibration errors between the real phantom and the robot, the image feature vector $S$ is used instead of the robot pose, since, according to (28) and (29), it has a linear relationship with the probe pose relative to the phantom and is therefore an appropriate variable for error computation. The desired image features, $S_d$, are extracted from the target ultrasound image. Thus, the norm of the image feature error ($|S - S_d|$) is plotted in Figure 28 and compared with the results from remote operation. According to this figure, the image features converge to the desired ones showing that CS-Net leads to successful DBUVS and autonomous echocardiography. Besides, overall, CS-Net reaches the target faster and with higher accuracy, compared to the remote operation. While CS-Net reaches the image feature error norm of 0.176 after 25 s, the remote operation reaches the error norm of 0.253 after 50 s in average. RMS and STD for these processes are presented in Table III showing 45.45% and 57.98% reduction, by CS-Net respectively. The results of the autonomous echocardiography experiments for the remaining cardiac views are presented in Figure 29, showing a reduction in the norm of the feature errors at a similar rate. Quantitative analyses are performed by calculating the RMS and STD of the error norms for each view at both the initial and final states across all runs, as summarized in Table IV. The reduction percentages of these indicators are illustrated in Figure 29. On average, the reductions in RMS and STD are 79.86% and 84.71%, respectively, demonstrating the reliability and feasibility of the proposed CS-Net in performing autonomous echocardiography across different cardiac views. The videos of this test for PSAX are available in the following links:

Video: Remote echocardiography for PSAX cardiac view: https://youtu.be/vcWHEd0sDHQ
Video: Autonomous echocardiography for PSAX cardiac view: https://youtu.be/7y3IuEvu9Nk

> **Fig. 26.** Moving towards PSAX view using CS-Net.

> **Fig. 27.** Moving towards PSAX view using remote echocardiography.

> **Fig. 28.** Norm of errors of the image features convergence based on remote echocardiography and CS-Net for PSAX.

**TABLE III**
**Numerical Indicator Values for Convergence Towards PSAX View**

| | | Remote | | CS-Net | |
|---|---|---|---|---|---|
| | | RMS | STD | RMS | STD |
| State | Initial | 0.07112 | 0.01721 | 0.09182 | 0.02395 |
| | End | 0.03819 | 0.00507 | 0.02083 | 0.00213 |

> **Fig. 29.** Norm of errors of the image features convergence based on CS-Net for: a) PLAX; b) SC; and c) A4C views.

**TABLE IV**
**Numerical Indicator Values for Convergence Towards PLAX, SC, and A4C Views**

| | | Desired cardiac view | | | | | |
|---|---|---|---|---|---|---|---|
| | | PLAX | | SC | | A4C | |
| | | RMS | STD | RMS | STD | RMS | STD |
| State | Initial | 0.1357 | 0.0314 | 0.08935 | 0.01864 | 0.09251 | 0.01392 |
| | End | 0.0215 | 0.0057 | 0.01812 | 0.00297 | 0.02011 | 0.00253 |

> **Fig. 30.** Reduction percentages of error indicators (RMS and STD) for DBUVS using CS-Net in the real experimental setup.

## VII. Conclusion

This paper proposed a DBUVS scheme for autonomous robotic echocardiography. It leveraged DRL based on SAC to train CS-Net, an AI agent that generates probe pose trajectories for the low-level HPFC to autonomously perform echocardiography. The training involved simulating the entire system, including a cardiac phantom and ultrasound robotic system. A two-stage GenAI approach first used CNN models, including a FIS, to generate low-quality ultrasound images with respect to the probe pose and parameters, then an SRGAN-GP enhanced them to high quality. The results show that the simulated phantom is highly realistic, and the generated ultrasound images achieve high quality with fidelity indistinguishable from real ones. CS-Net was trained in this environment for four main views with reward values converged. When implemented in a real setup, CS-Net performed comparably to expert sonographers, with higher accuracy and repeatability, confirming the simulation's effectiveness. As future work, the effect of interaction force on ultrasound image quality and image deflection will be investigated to achieve a more realistic simulation. In addition, training CS-Net on human participants and developing path/task planning strategies to enhance system autonomy will also be explored.

The data used in this study are available at: https://github.com/e-zakeri/echocardiography-robot-simulation.

## References

[1] M. Di Cesare et al., "The heart of the world," Glob. Heart, vol. 19, no. 1, p. 11, 2024.

[2] M. G. Andreassi, "The biological effects of diagnostic cardiac imaging on chronically exposed physicians: The importance of being non-ionizing," Cardiovasc. Ultrasound, vol. 2, pp. 1–12, Nov. 2004.

[3] T. Yamaguchi, "Basic concept and clinical applications of quantitative ultrasound (QUS) technologies," J. Med. Ultrason., vol. 48, no. 4, pp. 391–402, 2021.

[4] S. Jenkins et al., "Cardiovascular examination using hand-held cardiac ultrasound," J. Echocardiogr., vol. 20, no. 1, pp. 1–9, 2022.

[5] E. M. Hidalgo, L. Wright, M. Isaksson, G. Lambert, and T. H. Marwick, "Current applications of robot-assisted ultrasound examination," Cardiovasc. Imaging, vol. 16, no. 2, pp. 239–247, 2023.

[6] R. Li et al., "Robot-assisted ultrasound reconstruction for spine surgery: From bench-top to pre-clinical study," Int. J. Comput. Assist. Radiol. Surg., vol. 18, no. 9, pp. 1613–1623, 2023.

[7] H. Elmekki et al., "Comprehensive review of reinforcement learning for medical ultrasound imaging," 2025, arXiv:2503.16543.

[8] J. Tan et al., "Automatic generation of autonomous ultrasound scanning trajectory based on 3-D point cloud," IEEE Trans. Med. Robot. Bion., vol. 4, no. 6, pp. 976–990, Nov. 2022.

[9] K. Su et al., "A fully autonomous robotic ultrasound system for thyroid scanning," Nat. Commun., vol. 15, no. 1, p. 4004, 2024.

[10] E. Zakeri et al., "AI-powered robust interaction force control of a cardiac ultrasound robotic system," IEEE Trans. Ind. Electron., vol. 72, no. 4, pp. 3972–3983, Apr. 2025, doi: 10.1109/TIE.2024.3451138.

[11] X. Guan et al., "Study of a 6DOF robot assisted ultrasound scanning system and its simulated control handle," in Proc. IEEE Int. Conf. Cybern. Intell. Syst. (CIS) Conf. Robot., Autom. Mechatron. (RAM), 2017, pp. 469–474.

[12] L. Santos and R. Cortesão, "Computed-torque control for robotic-assisted tele-echography based on perceived stiffness estimation," IEEE Trans. Autom. Sci. Eng., vol. 15, no. 3, pp. 1337–1354, Jul. 2018.

[13] D. Dall'Alba, L. Busellato, T. R. Savarimuthu, Z. Cheng, and I. Iturrate, "Imitation learning of compression pattern in robotic assisted ultrasound examination using kernelized movement primitives," IEEE Trans. Med. Robot. Bion., vol. 6, no. 4, pp. 1567–1580, Nov. 2024.

[14] M. Bamaarouf, F. Paccot, L. Sarry, and H. Chanal, "Development of a robotic ultrasound system to assist ultrasound examination of pregnant women," IEEE Trans. Med. Robot. Bion., vol. 6, no. 3, pp. 796–805, Aug. 2024.

[15] Z. Jiang et al., "Automatic normal positioning of robotic ultrasound probe based only on confidence map optimization and force measurement," IEEE Robot. Autom. Lett., vol. 5, no. 2, pp. 1342–1349, Apr. 2020.

[16] X. Tang et al., "Autonomous ultrasound scanning robotic system based on human posture recognition and image servo control: An application for cardiac imaging," Front. Robot. AI, vol. 11, May 2024, Art. no. 1383732.

[17] T. J. Ross, Fuzzy Logic with Engineering Applications. Hoboken, NJ, USA: Wiley, 2005.

[18] W. Zhao, J. P. Queralta, and T. Westerlund, "Sim-to-real transfer in deep reinforcement learning for robotics: A survey," in Proc. IEEE Symp. Series Comput. Intell. (SSCI), 2020, pp. 737–744.

[19] E. Zakeri and W-F. Xie, "Robust photogrammetry sensor-based real-time pose control of industrial robots," IEEE/ASME Trans. Mechatronics, vol. 29, no. 5, pp. 3509–3521, Oct. 2024.

[20] T. Haarnoja et al., "Soft actor-critic algorithms and applications," 2018, arXiv:1812.05905.

[21] A. Alagha, R. Mizouni, J. Bentahar, H. Otrok, and S. Singh, "Multiagent deep reinforcement learning with demonstration cloning for target localization," IEEE Internet Things J., vol. 10, no. 15, pp. 13556–13570, Aug. 2023.

[22] V. Mnih et al., "Human-level control through deep reinforcement learning," Nature, vol. 518, no. 7540, pp. 529–533, 2015.

[23] C. Ledig et al., "Photo-realistic single image super-resolution using a generative adversarial network," in Proc. IEEE Conf. Comput. Vis. Pattern Recognit., 2017, pp. 4681–4690.

[24] R. Zhang, P. Isola, A. A. Efros, E. Shechtman, and O. Wang, "The unreasonable effectiveness of deep features as a perceptual metric," in Proc. IEEE Conf. Comput. Vis. Pattern Recognit., 2018, pp. 586–595.

[25] E. Zakeri and W-F. Xie, "Robust position-based visual servoing of industrial robots using feedforward kinematic approach based on integral quasi-super twisting algorithm," in Proc. 3rd Int. Conf. Electr., Comput., Commun. Mechatron. Eng. (ICECCME), 2023, pp. 1–6.

[26] B. Ahmadi, W.-F. Xie, and E. Zakeri, "Robust cascade vision/force control of industrial robots utilizing continuous integral sliding mode control method," IEEE/ASME Trans. Mechatronics, vol. 27, no. 1, pp. 524–536, Feb. 2022.

[27] E. Zakeri, S. A. Moezi, and M. Eghtesad, "Optimal interval type-2 fuzzy fractional order super twisting algorithm: A second order sliding mode controller for fully-actuated and under-actuated nonlinear systems," ISA Trans., vol. 85, pp. 13–32, Feb. 2019, doi: 10.1016/j.isatra.2018.10.013.

[28] T. Haarnoja, H. Tang, P. Abbeel, and S. Levine, "Reinforcement learning with deep energy-based policies," in Proc. Int. Conf. Mach. Learn., 2017, pp. 1352–1361.

[29] S. Hutchinson, G. D. Hager, and P. I. Corke, "A tutorial on visual servo control," IEEE Trans. Robot. Autom., vol. 12, no. 5, pp. 651–670, Oct. 1996.

[30] K. Simonyan and A. Zisserman, "Very deep convolutional networks for large-scale image recognition," 2014, arXiv:1409.1556.

[31] B. Ahmadi, E. Zakeri, and W.-F. Xie, "Optimal image-based task-sequence/path planning and robust hybrid vision/force control of industrial robots," IEEE Access, vol. 10, pp. 26347–26368, 2022.

[32] C.-F. Huang, T.-L. Liao, C.-Y. Chen, and J.-J. Yan, "The design of quasi-sliding mode control for a permanent magnet synchronous motor with unmatched uncertainties," Comput. Math. With Appl., vol. 64, no. 5, pp. 1036–1043, 2012.

[33] "Cardiac ultrasound training block (transparent)." Elevate Health. Accessed: Nov. 8, 2025. [Online]. Available: https://elevatehealth.net/product/cardiac-ultrasound-training-block-transparent/

[34] H. Elmekki et al., "CACTUS: An open dataset and framework for automated cardiac assessment and classification of ultrasound images using deep transfer learning," Comput. Biol. Med., vol. 190, May 2025, Art. no. 110003.

[35] M. Quigley et al., "ROS: An open-source robot operating system," in Proc. ICRA Workshop Open Source Softw., 2009, p. 5.

[36] "Gazebo—Robot simulation made easy." Open Robotics. Accessed: Nov. 8, 2025. [Online]. Available: https://gazebosim.org/

[37] A. Raffin, A. Hill, A. Gleave, A. Kanervisto, M. Ernestus, and N. Dormann, "Stable-baselines3: Reliable reinforcement learning implementations," J. Mach. Learn. Res., vol. 22, no. 268, pp. 1–8, 2021.

[38] J. Park et al., "Artificial intelligence-enhanced comprehensive assessment of the aortic valve stenosis continuum in echocardiography," EBioMedicine, vol. 112, Feb. 2025, Art. no. 105560.

[39] A. Saadat et al., "PRECISE-AS: Personalized reinforcement learning for efficient point-of-care echocardiography in aortic stenosis diagnosis," in Proc. Int. Conf. Med. Image Comput. Comput.-Assist. Intervent., 2025, pp. 474–484.
