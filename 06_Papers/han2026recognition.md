# From Recognition to Action: Integrating Deep Learning and Robotic Control in Transthoracic Echocardiography

**Article type:** Review

**Authors:** Yu Han<sup>a</sup>, Panpan Wen<sup>b</sup>, Zhuoying Liu<sup>c</sup>, Rui Yi<sup>d</sup>, Yinuo Chen<sup>a</sup>, Sheng Cao<sup>a,\*</sup>

**Affiliations:**
a. Renmin Hospital of Wuhan University, Hubei, China
b. School of Remote Sensing and Information Engineering, Wuhan University, Hubei, China
c. School of Computer Science, Wuhan University, Hubei, China
d. School of Public Health, Wuhan University, Hubei, China

**\*Corresponding author:** Sheng Cao, Renmin Hospital of Wuhan University, Department of Ultrasound, Renmin Hospital of Wuhan University, Wuhan 430060, Hubei Province, P.R. China. E-mail: caosheng209@126.com

**Journal:** Ultrasound in Medicine & Biology 52 (2026) 727−746
**Received:** 18 April 2025
**Revised:** 1 November 2025
**Accepted:** 15 December 2025
**DOI:** https://doi.org/10.1016/j.ultrasmedbio.2025.12.007
**Publisher:** 0301-5629/© 2025 World Federation for Ultrasound in Medicine and Biology. All rights reserved, including those for text and data mining, AI training, and similar technologies.

**Keywords:** Transthoracic echocardiography, Deep learning for medical imaging, Robotic ultrasound scanning, Semantic-guided control, Multimodal intelligence

**Abbreviations:** TTE, transthoracic echocardiography; AI, artificial intelligence; DL, deep learning; EF, ejection fraction; ML, machine learning; SVM, support vector machines; CNNs, convolutional neural networks; RNNs, recurrent neural networks; LSTM, long short-term memory; GRU, gated recurrent units; EHRs, electronic health records; VLP, Vision-language pretraining; LVEF, left ventricular ejection fraction; HFpEF, heart failure with preserved ejection fraction; A4Ch, apical four-chamber; PLAX, parasternal long-axis; CURS, cardiac ultrasound robotic system; DRL, deep reinforcement learning; RL, reinforcement learning; IL, imitation learning.

---

## Abstract

Population aging has driven a rise in heart failure cases, increasing the clinical burden on cardiac diagnostics. As a first-line imaging method, transthoracic echocardiography (TTE) faces limitations due to operator dependence, patient variability, and workflow inefficiencies. Meanwhile, advances in artificial intelligence (AI) and robotic ultrasound systems offer new potential pathways toward automated diagnosis. This review examines the current landscape of AI-based image analysis and robotic-assisted echocardiography. It presents a detailed analysis of advancements in artificial intelligence (AI) applied to echocardiography and the evolution of robotic ultrasound systems, aiming to introduce a discussion on semantic-to-motion mapping. By synthesizing recent progress and outlining future directions, we can correctly recognize the current maturity level of artificial intelligence development in the field of ultrasound examination and prepare well for the subsequent work.

---

## Introduction

With global population aging accelerating, the prevalence of heart failure and related cardiovascular diseases continues to rise, placing greater demands on healthcare systems for timely and accurate diagnostics. As a first-line, non-invasive cardiac imaging tool, transthoracic echocardiography (TTE) plays a crucial role in both routine assessments and emergency care. However, despite its clinical utility, TTE remains heavily dependent on operator expertise for both image acquisition and interpretation. This dependency leads to substantial variability, prolongs procedure time, and contributes to operator fatigue and musculoskeletal injuries [1,2]. Together, these factors constrain workflow efficiency and scalability in high-demand settings.

In response to these challenges, two distinct yet complementary technological pathways have emerged: artificial intelligence (AI)-assisted image analysis and robot-assisted ultrasound examination. AI models enable automated image interpretation and enhance diagnostic consistency, while robotic systems are essential for standardizing scanning procedures and alleviating physical burdens on clinicians.

In recent years, integrated systems combining AI and robotic control have achieved remarkable breakthroughs across various fields. In autonomous driving, for instance, visual recognition models interpret road environments in real-time and dynamically guide vehicles in path planning and obstacle avoidance. In surgical robotics, visual systems are integrated with robotic arms to perform high-precision tasks such as suturing and tissue manipulation [3]. Currently, robotic ultrasound systems used in clinical researches are increasingly demonstrating semi-automated examination capabilities [4–7]. However, research on the autonomous closed-loop integration of AI perception and robotic actuation remains at an early stage. A complete semantic-perceptual control loop refers to an integrated system capable of analyzing anatomical structures through semantic segmentation, making intelligent motion decisions, and delivering real-time control feedback. Such a system could autonomously and adaptively adjust probe position, angle, and contact parameters based on current imaging conditions to acquire high-quality ultrasound views in a stable and self-directed manner.

To better understand the development of such intelligent systems, this review seeks to systematically examine the two key technological threads: image analysis and robotic probe control. By analyzing representative techniques from both clinical and engineering perspectives, we aim to clarify the capabilities and appropriate application contexts of each, and to provide insights for achieving deeper integration in future intelligent cardiac imaging workflows.

---

## Image Analysis

As a fundamental modality in cardiovascular imaging, transthoracic echocardiography (TTE) offers non-invasive, real-time, and high-resolution visualization of cardiac structures and functions. In recent years, breakthroughs in deep learning (DL) for medical image analysis have laid a solid foundation for the intelligent interpretation of TTE. DL-based methods now support a range of key tasks, including valvular disease identification and quantitative estimation of left ventricular ejection fraction (EF), significantly improving diagnostic efficiency and consistency while reducing the manual workload for clinicians.

Although prior reviews have systematically examined the clinical applications of artificial intelligence in echocardiography from a task-oriented perspective [8–10], there remains a lack of comprehensive integration regarding the iterative development of deep learning techniques in response to practical challenges and their current status of clinical validation. Therefore, this section aims to review the key advances in deep learning techniques for TTE image analysis, with a focus on their evolving roles in image recognition, structural quantification, and temporal modeling. To provide a clear summary of the evaluation methods used in related studies across subsequent tables, Table 1 presents commonly adopted model validation approaches, metrics, and their statistical interpretations in deep learning-based image analysis. We hope this section also helps clarify the functions and processing depth that future artificial intelligence should possess when integrated into image processing.

**Table 1.** Model validation methods, metrics, and corresponding statistical interpretations.

| Validation category | Statistical explanation | Typical indicators | Clinical use |
|---|---|---|---|
| Discrimination | Assesses model's ability to separate positive and negative cases | AUROC, AUPRC, PPV, NPV, MCC, F1, Sensitivity, Specificity, Accuracy | Diagnosis and screening performance evaluation |
| Calibration | Checks agreement between predicted probabilities and observed outcomes | ECE, MCE, Brier score | Decisions based on probability and risk communication |
| Agreement | Measures error and bias between continuous predictions and reference values | Bland–Altman bias and 95% LOA, MAE, RMSE, MAPE, R² | Assess numeric agreement |
| Correlation | Evaluates strength and direction of relationships between variables | Pearson, Spearman, Kendall | Validation metric correlation or substitutability |
| Repeatability | Assesses consistency across repeated measurements or raters | ICC, Cohen's, Fleiss' κ, Within-subject SD, Coefficient of variation, Repeatability coefficient | Measurement stability and test–retest reliability |
| Segmentation quality | Measures overlap and boundary errors for segmentation tasks | Dice, IoU, mAP, 95% Hausdorff, Average/Median Surface Distance, Landmark error | Accuracy of organ or tumor segmentation and localization |
| Clinical utility | Quantifies net benefit and reclassification impact on decisions | NRI, IDI, NNS, NNB | Determine clinical benefit and improvement of making decision |
| External validity | Assesses model performance across sites, populations, and settings | AUROC, AUPRC | Generalizability across centers and populations |

Abbreviation: AUROC, area under the receiver operating characteristic curve; AUPRC, area under the precision-recall curve; PPV, positive predictive value; NPV, negative predictive value; F1, F1 score; MCC, Matthews correlation coefficient; ECE, expected calibration error; MCE, maximum calibration error; 95% LOA, 95% limits of agreement; MAE, mean absolute error; RMSE, root mean squared error; MAPE, mean absolute percentage error; R², coefficient of determination; ICC, intraclass correlation coefficient; Cohen's κ, Cohen's Kappa; Fleiss' κ, Fleiss' Kappa; SD, standard deviation; Dice, dice similarity coefficient; IoU, intersection over union; mAP, mean average precision; NRI, net reclassification improvement; IDI, integrated discrimination improvement; NNS, number needed to screen; NNB, number needed to benefit.

### Image-Centric Machine Learning Techniques

Deep learning is a subset of machine learning, with multi-layer neural networks serving as its core model family. Before the widespread application of deep learning in ultrasound image analysis, traditional machine learning (ML) methods had already explored preliminary pathways for automatic recognition, classification and quantitative modeling in TTE. Early studies employed machine learning algorithm such as support vector machines (SVM), random forests, and decision trees, often in conjunction with handcrafted features, to estimate left ventricular functional parameters or classify valvular diseases. These approaches demonstrated a degree of stability and interpretability in clinical scenarios [11].

With the success of convolutional neural networks (CNNs) like AlexNet in the broader image domain [12], deep learning has gradually become a mainstream approach in medical image analysis. In transthoracic echocardiography, deep learning was initially used for standard view classification, but their applications quickly expanded to include automated segmentation of the left ventricle and extraction of functional parameters. Table 2 summarizes representative tasks and core technical features spanning from traditional ML to some deep learning models applied in TTE. Beyond analyzing cardiac motion, Kim et al. suggest that accurate assessment of valve condition is a key research priority [13]. By learning valve movements from ultrasound videos, machines can effectively distinguish between different types of valvular diseases (Table 3).

To improve recognition accuracy and computational efficiency, researchers have continuously advanced convolutional neural network (CNN) architectures. Figure 1 lists several mainstream deep learning algorithms that remain popular today. Each has its own strengths and weaknesses, along with subsequent "patches" developed by later researchers. These architectural innovations have catalyzed a wave of interdisciplinary evaluation studies, focusing on the performance of such networks across various cardiac chamber recognition tasks in TTE (Table 4). This trend highlights the rapid integration of cutting-edge computer vision techniques into medical image analysis and underscores ongoing efforts to adapt these methods to the specific demands of clinical applications.

For frame-by-frame 2D model variants such as FCN, U-Net, DeepLab, or Mask R-CNN, which lack explicit temporal constraints, sequence-level stability can drop significantly when severe artifacts or non-ideal views occur in the image frames. In practice, cardiac motion and acquisition variability (*e.g.*, poor acoustic windows, probe misalignment, soft-tissue occlusion) may render endocardial borders blurred or non-visualizable. To enable AI systems to utilize information from the entire cardiac cycle, a growing number of researchers are introducing architectures with temporal modeling capabilities to address such issues. For example, explicit cross-frame feature fusion mechanisms are being designed [14,15], or other neural networks such as recurrent neural networks and video Transformers [16,17] are being utilized.

Traditional recurrent neural networks (RNNs) capture temporal dependencies by propagating hidden states across time steps, but they are prone to vanishing gradients in long sequences, which limits their applicability. To address this issue, improved variants such as long short-term memory (LSTM) and gated recurrent units (GRU) have been widely adopted, often in combination with attention mechanisms to enhance long-range temporal modeling capabilities [18].

More recently, the Transformer architecture has gained attention due to its strong capability in modeling long-range dependencies and its advantages in parallel processing. As mentioned earlier, several studies have begun to explore its performance in the field of ultrasound examination [19–21]. Objectively speaking, Transformers can demonstrate superior performance compared to RNN structures, but they require a large amount of data—typically thousands of annotated video clips. At the same time, their deployment is often hindered by high computational and architectural overhead. As such, striking an optimal balance between performance gains and model complexity remains a critical and unresolved challenge in temporal modeling for echocardiographic applications. Table 5 provides a summary of key content and data from selected relevant studies.

> **Figure 1.** Some representative deep learning models and their optimization in medical image segmentation.

**Table 2.** Representative machine learning and convolutional neural networks methods for echocardiographic image analysis.

| Author (Year) | Technique type | Method | Task description | Technical highlights |
|---|---|---|---|---|
| Alvarez et al. (2006) [105] | Traditional Machine Learning | SVM | Estimation of LV indices: Emax, Tau | Handcrafted features combined with regression modeling |
| Comak et al. (2008) [106] | Traditional Machine Learning | SVM | Disease classification: mitral and aortic valve disease | High sensitivity and specificity; faster training than BP networks |
| Berikol et al. (2016) [107] | Traditional Machine Learning | SVM, ANN, Naïve Bayes, Logistic Regression | Disease classification: acute coronary syndrome | Compared with ANN, Naïve Bayes, and Logistic Regression; SVM achieved highest accuracy (99.13%) with multimodal clinical input |
| Samad et al. (2019) [108] | Traditional Machine Learning | Random Forest | Survival prediction: 1–5 year outcomes based on multivariable modeling | Integrated EHR and echocardiographic quantitative variables; nonlinear modeling; interpretable variable importance |
| Berchialla et al. (2011) [109] | Traditional Machine Learning | Bayesian Network | Risk prediction: cardiovascular events based on stress-related ventricular functional and angiographic data | Models nonlinear and mediated relationships between variables; explains 70% variance |
| Madani et al. (2018) [110] | Deep Learning | 2D CNN | View classification: 15 standard TTE views | Achieved over 90% classification accuracy |
| Naser et al. (2024) [111] | Deep Learning | 2D + 3D CNN | View classification: multi-view TTE including POCUS | Generalizable to POCUS |
| Yu et al. (2017) [112] | Deep Learning | Dynamic CNN | Structure segmentation: LV boundary detection | Deep fine-tuning on first frame, shallow tuning on others |

Abbreviation: LV, left ventricular; Emax, maximum elastance; Tau, Time constant of isovolumetric relaxation; SVM, support vector machine; ANN, artificial neural network; TTE, transthoracic echocardiography; ACS, acute coronary syndrome; EHR, electronic health record; CNN, convolutional neural network; POCUS, point-of-care ultrasound.

**Table 3.** Deep learning models for valvular disease identification and severity estimation.

| Author (Year) | Echo views involved | Dataset / Data source | Model | Task description | Validation method | Key results |
|---|---|---|---|---|---|---|
| Ginsberg et al. (2021) [113] | PLAX, PSAX | 9,117 echo sequences from 2,247 patients collected at Vancouver General Hospital | ResNet-18 with (2+1)D spatiotemporal convolutions | Disease classification: AS detection and grading with AVA regression and uncertainty modeling | Discrimination | F1 (AS detection) = 96.3%, F1 (AS grading) = 73.2%, Recall improved with AVA uncertainty filter |
| Holste et al. (2023) [114] | PLAX | 17,570 videos from 5,257 studies (Yale-New Haven Health System, 2016−2020) for training; 3 external cohorts: 2040 (2021), 3072 (New England), 4226 (Cedars-Sinai) | 3D ResNet-18 ensemble | Disease screening: severe AS detection from single-view PLAX 2D videos without Doppler | Discrimination, Calibration, Correlation, External Validity | AUROC = 0.978 (temporal), 0.942 (regional), 0.952 (Cedars-Sinai); high NPV > 99% |
| Cheng et al. (2022) [115] | A4C | 3554 echocardiograms from LUMC (Leiden University Medical Center) (1888 normal, 928 impaired LV function, 738 AV regurgitation) | R(2+1)D CNN | Functional assessment: detection of LV dysfunction and AV regurgitation from A4C cine loops | Discrimination | Impaired LV: Accuracy = 86%, Recall (substantial) = 92%, Recall (mild) = 67%; AV regurgitation: Accuracy = 83%, Recall (substantial) = 71%, Recall (mild) = 25% |
| Vrudhula et al. (2024) [116] | A4C | 58,614 TTEs from CSMC (Cedars-Sinai Medical Center) (2.58M videos), 915 TTEs from SHC (Stanford Healthcare) | R(2+1)D CNN | Disease stratification: MR severity detection using color Doppler A4C videos from TTE | Discrimination, Correlation, External Validity | CSMC: AUC (≥ moderate MR) = 0.916, AUC(severe MR) = 0.934; SHC: AUC (≥ moderate MR) = 0.951, AUC (severe MR) = 0.969 |
| Deepika & Jaisankar (2025) [117] | Not specified | 3000 3D echo videos from 2500 patients | CNN + RNN hybrid, Dual Attention (spatial + temporal) | Disease classification: normal vs. abnormal heart status with enhanced spatial-temporal modeling using attention and volumetric fusion | Discrimination | Accuracy = 98.7%, F1 = 92.3%, AUC = 0.85 |

Abbreviation: PLAX, parasternal long-axis view; PSAX, parasternal short-axis view; A4C, apical four-chamber view; TTE, transthoracic echocardiography; LV, left ventricle; AV, aortic valve; AVA, aortic valve area; AS, aortic stenosis; MR, mitral regurgitation; EHR, electronic health record; CNN, convolutional neural network; RNN, recurrent neural network; AUROC / AUC, area under the receiver operating characteristic curve; PPV, positive predictive value; NPV, negative predictive value.

**Table 4.** Deep learning methods for cardiac chamber segmentation and structural modeling in echocardiography.

| Author (Year) | Echo views involved | Sample size | Task description | Model / Architecture | Validation method | Key results |
|---|---|---|---|---|---|---|
| Arafati et al. (2020) [118] | A2C, A4C | 1600 images from 450 patients | Structure segmentation: two-dimensional cardiac chamber segmentation | FCN | Segmentation Quality | Dice = 92.1% (LV), 86.3% (RV), 89.6% (LA), 91.4% (RA) |
| Dong et al. (2018) [119] | 3D | 45 patients | Structure segmentation: three-dimensional LV segmentation | FCN | Segmentation Quality | Pixel accuracy = 0.991, Mean accuracy = 0.981, Mean IoU = 0.918 |
| Lei et al. (2021) [120] | A2C, A4C | 1600 images from 450 patients | Structure segmentation: two-dimensional cardiac chamber segmentation | Seg-Net | Segmentation Quality | LV<sub>endo</sub>: DSC = 0.952 (ED), 0.939 (ES); LV<sub>epi</sub>: DSC = 0.965 (ED), 0.959 (ES) |
| Huang et al. (2020) [121] | PSAX, A4C, A2C, SAX | 6454 images | Functional assessment: detection of LV wall motion abnormalities | U-Net, 3D CNN | Segmentation Quality, Discrimination | AUROC = 0.891; Sensitivity = 81.8%, Specificity = 81.6% (External validation) |
| Liu et al. (2021) [122] | A2C, A4C | 2500 images | Structure modeling: cardiac chamber shape reconstruction and inter-structure comparison | PLANet | Segmentation Quality | LA: Dice = 0.951, df = 4.2; LV: Dice = 0.962, df = 4.6 |
| Yu et al. (2021) [22] | PSAX, A4C | 1610 images from 724 patients | Disease classification: etiology differentiation of LV hypertrophy | ResNet, U-Net++ | Segmentation Quality, Discrimination | HCM: AUC = 0.90; CA: AUC = 0.94; HHD: AUC = 0.88; LWH: 75.7% accuracy; Dice = 0.86 ± 0.02, IoU = 0.77 |
| Ouyang et al. (2020) [123] | A4C | 10,030 video clips | Structure and function analysis: LV segmentation and ejection fraction estimation | DeepLabv3 + ResNet-50 | Segmentation Quality, Agreement, Correlation, Repeatability | External test: MAE = 6.0%, RMSE = 7.7%, R² = 0.77; Retest: median Δ = 2.6%, SD = 6.4; DSC = 0.903 |
| Batool et al. (2023) [124] | A4C | 10,030 video clips | Structure and function analysis: LV segmentation and ejection fraction estimation | DeepLab | Segmentation Quality, Agreement | Dice = 0.92; MAE = 5.736% |
| Shoaib et al. (2022) [125] | A4C | 6000 images | Benchmarking: comparative evaluation of model performance | Mask R-CNN, FCN, SegNet | Segmentation Quality | Mask R-CNN > FCN > SegNet; Mask R-CNN (Dice = 92.21%, Jaccard = 85.55%, Accuracy = 93.15%, Recall = 96.81%, Specificity = 96.58%) |
| Nurmaini et al. (2020) [126] | A4C | 764 labeled images (ASDs, VSDs, AVSDs, normal) | Disease detection: identification of septal wall defects | Mask R-CNN, FRCNN | Segmentation Quality | ResNet50 > ResNet101 > MobileNetV1 (mIoU = 76%, mAP = 99.48%, DSC = 87.78%) |
| Leclerc et al. (2019) [127] | A2C, A4C | 500 patients | Benchmarking: performance comparison of deep learning and traditional (non-deep) models | Deep: U-Net, ACNN, SHG, U-Net++; Non-deep: SRF, BEASM | Segmentation Quality | U-Net family best overall; BEASM achieved lowest Hausdorff distance among non-deep methods |

Abbreviation: PSAX, parasternal short-axis; SAX, short-axis; A2C, apical 2-chamber; A4C, apical 4-chamber; ASD, atrial septal defect; VSD, ventricular septal defect; AVSD, atrioventricular septal defect; LV, left ventricle; LA, left atrium; RA, right atrium; RV, right ventricle; AV, aortic valve; HCM, hypertrophic cardiomyopathy; CA, concentric hypertrophy; HHD, hypertensive heart disease; LWH, hypertensive ventricular hypertrophy; IoU, intersection over union; MAE, mean absolute error; RMSE, root mean square error; mAP, mean average precision; DSC, dice similarity coefficient; R-CNN, region-based convolutional neural network; BEASM, boundary enhanced active shape model; SRF, structured random forest.

### Multimodal Learning

Traditional image analysis methods often treat medical ultrasound as a single-modality input. However, in real-world clinical settings, diagnostic decision-making typically relies on the integration of multiple sources of information, ranging from images and text to structured medical records and physiological signals. In the context of medical imaging, these modalities may include B-mode ultrasound images, color Doppler images, structured variables from electronic health records (EHRs), physician-generated text interpretations and voice inputs.

Recent studies have proposed various multimodal learning strategies to incorporate such information sources [22,23]. These models commonly use the image modality as the backbone and augment it with non-image supervisory signals or auxiliary input features to enhance task performance. In echocardiographic research, Ouyang et al. [24] investigated the use of structured variables (demographics, vital signs, lab tests) to complement image data for predictive tasks. Later, attention turned to fusing free-text data such as imaging reports and EHR content with ultrasound images. According to some researches [25,26], this text-image fusion helped enhance the alignment between anatomy, function, and semantics, and also boosted performance in related tasks, including report generation and structure-function interpretation.

Vision-language pretraining (VLP) frameworks offer a new approach, enabling AI models to learn from natural language inputs—such as diagnostic reports and interpretive narratives—thereby enhancing their ability to associate anatomical features with semantic meaning in medical images [26]. A relatively recent research architecture using Contrastive Language–Image Pretraining (CLIP). It is a two-tower vision-language alignment framework that uses contrastive learning to map images and text into a shared semantic space. This approach enables open-vocabulary capabilities, allowing the model to "understand images based on textual descriptions. EchoCLIP represents the first multimodal echocardiography model inspired by the CLIP framework. It introduces cosine similarity−based attention visualization mechanism (PromptCAM) and is trained on over 1.03 million ultrasound video clips paired with expert interpretation texts. The model supports tasks such as left ventricular ejection fraction (LVEF) estimation and detection of pacemakers or prosthetic valves, achieving a mean absolute error of 7.1% for EF estimation and AUCs ranging from 0.84 to 0.98 for device recognition [27]. Following this trend of vision-language integration in echocardiographic analysis, Zhang et al. proposed a multilevel image-text alignment mechanism for text-guided structural segmentation. Among 22 benchmarked methods, their approach achieved the Dice score of 95.2%, showing the expanded potential of CLIP-based architectures in precise visual tasks [28].

Dialectically, there are certain considerations in the development process of multimodal models. Pairing echo videos with expert reports from the same examination can quickly expand samples and shorten the annotation cycle through weak supervision, but ambiguous expressions, time mismatches, and template language in reports may introduce noise and label drift. Additionally, researchers need to mask numerical values in reports to prevent the model from "peeking at answers" and adhere to patient-level data splitting to suppress data leakage. It should be acknowledged that self-supervised and contrastive pre-training do improve cross-task transferability, yet their sensitivity to continuous quantification and subtle deformations remains insufficient. Finally, for model evaluation, priority can be given to exploring and verifying indicators directly related to clinical consistency, rather than merely pursuing general AUC or Dice coefficients. To facilitate a clearer understanding of the distinctions between unimodal and multimodal models, Table 6 presents a structured comparison across performance, robustness, interpretability, and clinical applicability.

**Table 5.** Temporal modeling approaches for echocardiographic video analysis using deep learning.

| Author (Year) | Echo views involved | Data source | Model | Task description | Validation method | Key results |
|---|---|---|---|---|---|---|
| Wahlang et al. (2021) [23] | Not specified | 2D (1,108 images), 3D Doppler (550 images), 120 patients with videos | LSTM(RNN) | Disease classification: multi-class classification of echocardiographic images and cine frames into normal and six valvular regurgitation categories | Discrimination | 2D (VAE-CNN): Dice = 0.88, F1 = 0.88; 3D Doppler (VAE-CNN): F1 = 0.72; Video (LSTM): 6-class classification accuracy = 0.95 |
| Muraki et al. (2022) [128] | LAX, SAX | 202 cine loops (99 AMI, 103 normal) from Fujita Health University | LSTM(RNN) | Acute event detection: identify acute myocardial infarction via cine echo sequence classification with deep spatiotemporal modeling | Discrimination | Accuracy = 0.851 (LX view), 0.832 (PM view); AUC = 0.943 (both views) |
| Liao et al. (2023) [21] | A4C | EchoNet-Dynamic subset | Transformer, K-Net; SegFormer | Segmentation: LV segmentation | Segmentation Quality | Swin + K-Net: IoU = 86.78%, Dice = 92.92%; SegFormer: IoU = 86.56%, Dice = 92.79% |
| Chung et al. (2024) [20] | A4C | EchoNet-Dynamic subset | ResNet18, Transformer | Parameter regression: classification based on EF | Discrimination | Accuracy = 0.875, AUC = 0.916, Precision = 0.789, Recall = 0.604, Specificity = 0.954, F1 = 0.684, AUPRC = 0.798, BCE = 0.279 |
| Ahmadi et al. (2024) [129] | PLAX, PSAX | Private: 2247 patients, 9117 videos; Public (TMED-2): 577 patients, ~50–100 images each | ResNet-18, Transformer | Disease severity classification: transformer-based spatiotemporal modeling of 2D echocardiographic cine sequences for aortic stenosis classification | Discrimination | Private: AS detection 95.2%, Severity 78.1%; TMED-2: AS detection 91.5%, Severity 83.8% |
| Holste et al. (2025) [130] | PLAX, PSAX, A4C, A2C, A5C, Subcostal | 1.2M videos from 32,265 TTEs, 24,405 patients (YNHHS, RVENet+, EchoNet-Dynamic, EchoNet-LVH, POCUS) | Multitask CNN, Transformer | Multitask modeling: automated diagnosis (18 tasks) and parameter estimation (21 tasks) using multi-view TTE | Discrimination, Agreement, Correlation, Calibration | AUC = 1.00; LVEF MAE = 4.2% (internal), 4.5% (external) |
| Akan et al. (2025) [19] | A4C | EchoNet-Dynamic subset | Transformer | Parameter regression: End-to-end LVEF regression, HFrEF classification | Agreement, Discrimination | MAE = 6.14%, RMSE = 8.4%, R² = 0.55; AUC = 0.83, Accuracy = 0.87 |

Abbreviation: AS, aortic stenosis; MI, myocardial infarction; AMI, acute myocardial infarction; TMED-2, public echocardiography dataset; PLAX, parasternal long-axis; PSAX, parasternal short-axis; LAX, long-axis; SAX, short-axis; A2C, apical 2-chamber; A4C, apical 4-chamber; A5C, apical 5-chamber; Subcostal, subcostal view; PM level, papillary muscle level; LSTM, long short-term memory; TDA, temporal difference attention; POCUS, point-of-care ultrasound; YNHHS, Yale-New Haven Health System; MAE, mean absolute error.

**Table 6.** Comparative summary of unimodal and multi-task models for echocardiographic analysis.

|  | Unimodal models | Multimodal models |
|---|---|---|
| Performance | Achieve high accuracy on single tasks with sufficient data [123]. Performance declines when image quality is poor or when there are variations in imaging devices. | Benefit from complementary information and task synergy. Joint models improve both quantification and classification accuracy [28,131,132]. |
| Robustness | No fallback if the image is poor or unrepresentative. Generalization often requires extensive augmentation or domain-specific tuning [133,134]. | More robust to noise/incomplete data: if one modality/view is noisy, other modalities can compensate [135]. |
| Interpretability | Segmentation outputs are directly interpretable with mask and visualize saliency or attention maps to explain decisions [136]. Pure classification models have limited interpretability without additional mask. | Attention mechanisms in multi-image models show which views the model deemed important, aligning AI decisions with clinical reasoning [137]. Interpretability methods must cover each modality and task. |
| Clinical Applicability | Easy to apply for targeted tasks [138], multiple single-task tools might be needed for a full exam. Generally faster to develop and validate for specific indications. | Need multi-annotated datasets for training, which can be harder to obtain. Higher computational and integration complexity. When implemented, these systems can reduce diagnostic steps [139]. The entire model can output multiple types of results [27]. |

### Clinical Validation

Although existing studies have demonstrated the technical feasibility of AI-based ultrasound image analysis methods, systematic clinical validation remains relatively limited. Some large-scale investigations have attempted to address this gap. For instance, one study recruited 600 patients, in which three expert clinicians independently performed measurements. Using Bland−Altman plots and equivalence testing, the agreement between the AI model and human experts was assessed across 23 key echocardiographic parameters. The results showed that the AI's measurement error did not exceed inter-observer variability among experts and even outperformed human readers in critical metrics such as LVEF and E/e' ratio [29]. The study further established a complete AI workflow, which was subsequently validated using real-world multicenter datasets from Asia and North America. Without additional retraining, the model achieved consistent measurements across over 40,000 echocardiographic studies, with correlation coefficients ranging from 0.75 to 0.92 [30]. Other studies have independently confirmed the clinical applicability and scalability of AI models for cardiac function assessment from various perspectives, as summarized in Table 7.

Beyond consistency, some studies have further evaluated the prognostic relevance of AI-derived measurements. One model, trained on over 60,000 echocardiographic images, was validated using multi-institutional EHR data, confirming that AI-predicted structural parameters of the left heart were significantly associated with adverse outcomes including heart failure, atrial fibrillation, myocardial infarction, and all-cause mortality [31]. In addition, a range of phenotypic classification tasks has been explored, including rapid screening for heart failure with preserved ejection fraction (HFpEF) based on ultrasound-derived hemodynamic patterns [32], differentiation of Takotsubo syndrome from myocardial infarction [33], and prediction of late gadolinium enhancement in hypertrophic cardiomyopathy [34]. In some cases, the AI models have demonstrated performance exceeding the average level of clinical experts.

Despite these encouraging findings, most current studies are retrospective in design. Preliminary results from prospective trials have been less conclusive [35], highlighting the need for more interventional studies to rigorously evaluate the actual impact of AI systems on clinical decision-making and patient outcomes.

**Table 7.** Summary of large-scale clinical evaluations of AI-based echocardiographic systems.

| Author (Year) | Task type | Sample size & data source | Validation method | Core clinical indicators | Expert comparison | Clinical endpoints included |
|---|---|---|---|---|---|---|
| Holste et al. (2025) [130] | Multitask (39 tasks) | Development (YNHHS, 2016–2022): *n* = 27,135 TTE studies; 1.08M videos; split: train 25,130/999,727; tuning 2,005/79,869; Internal temporal test (YNHHS, 2022): *n* = 5,130 studies (14,280 videos); External test(s) (RVENet+, Budapest, 2013–2021): *n* = 944 studies; 18,862 videos; Additional cohorts/subsets (external single-view cohorts): EchoNet-Dynamic, Stanford, 2016–2018; A4C *n* = 10,030 videos; EchoNet-LVH, Stanford, 2008–2020; PLAX *n* = 12,000 videos | Discrimination, Agreement, Correlation, Calibration | LVEF, E/e', chamber diameters, valvular lesions, wall motion abnormalities | Yes | No |
| Olaisen et al. (2024) [140] | LVEF regression | Development (not reported); External test(s) (Tromsø7, Norway): *n* = 849 single TTE); Additional cohorts/subsets (Prospective real-time clinical *n* = 50; Test–retest reproducibility *n* = 40; Internal population cohort HUNT4 *n* = 1,881; Expert reread subsets: HUNT4 *n* = 100, Tromsø7 *n* = 100). | Agreement, Repeatability, Correlation, External Validity | LVEF, EDV, ESV | Yes | No |
| He et al. (2023) [141] | LVEF regression | Single-center randomized controlled trial (*n* = 3,495 echocardiographic studies). | Agreement, Clinical Utility, External Validity | LVEF | Yes | No |
| Holste et al. (2023) [114] | AS severity classification | Development (YNHH, 2016–2020): *n* = 5,257 studies; 17,570 PLAX videos; Internal temporal test (YNHH, 2021): *n* = 2,040 studies; External test(s) (geographic: Cedars-Sinai, 2018–2019): *n* = 4,226 studies; other New England hospitals, 2016–2020): *n* = 3,072 studies. | Discrimination, Calibration, Correlation, External Validity | V<sub>max</sub>, ΔP<sub>mean</sub>, AVA, E/e', LAVI | No | No |
| Vrudhula et al. (2024) [116] | MR severity classification | Development (Cedars-Sinai, 2011–2022): *n* = 58,614 TTE studies; 2.5M videos; A4C color-Doppler *n* = 374,714; Internal temporal test (CSMC): *n* = 1,800 studies; 80,833 videos; External test(s) (Stanford; *n* = 915 studies; 46,890 videos); Additional cohorts/subsets (MRI comparison subset *n* = 831 TTE studies; serial monitoring subset *n* = 3,538 TTE studies; 768 patients). | Discrimination, Correlation, External Validity | LVEF, EROA | Yes | No |
| Vrudhula et al. (2025) [142] | TR severity classification | Development (Cedars-Sinai, 2011–2021): *n* = 47,312 TTE studies; 2.08M videos; A4C TR-Doppler *n* = 57,701; patient-level split 95%/5%); Internal temporal test (CSMC, 2022): *n* = 2,462 studies); External test(s) (Stanford Health Care, 2018): *n* = 5,549 studies. | Discrimination, Repeatability, External Validity | LVEF, RA/RV pressure gradient, RVSP, pulmonary artery pressure | Yes | No |
| Duffy et al. (2022) [143] | LVH etiology classification | Development (Stanford Health Care, 2008–2020); PLAX measurement *n* = 12,001 patients; A4C classification split dev/val/test = 6,215/787/765; External test(s) (external measurement tests: Unity Imaging Collaborative, *n* = 1,791 PLAX videos; CSMC *n* = 3,660 videos; external patient-level tests: CSMC, 2008–2020); PLAX *n* = 1,309 patients; A4C classification *n* = 2,351 patients). | Discrimination, Correlation, Repeatability, External Validity | IVS, LVPW, LVIDd | Yes | No |
| Slivnick et al. (2025) [144] | Cardiac amyloidosis screening | Development (Mayo Clinic Health System, 2010–2022); training *n* = 2,612 A4C clips); External test(s) (multi-site external validation across 18 sites in US/UK/Japan/Brazil, 2010–2022); *n* = 2,719). | Discrimination, Calibration, Clinical Utility, External Validity | LVEF, LV wall thickness, RWT, LV mass index | No | No |

Abbreviation: LVEF, left ventricular ejection fraction; E/e', E wave to e' wave ratio; EDV, end-diastolic volume; ESV, end-systolic volume; YNHHS, Yale–New Haven Health System; HUNT4, The Fourth Survey of the Trøndelag Health Study; V<sub>max</sub>, peak aortic valve velocity; ΔP<sub>mean</sub>, transvalvular mean gradient; AVA, aortic valve area; LAVI, left atrial volume index; EROA, effective regurgitant orifice area; RVSP, right ventricular systolic pressure; LVH, Left ventricular hypertrophy; IVS, interventricular septal thickness; LVPW, left ventricular posterior wall thickness; LVIDd, left ventricular internal diameter in diastole; RWT, relative wall thickness; AS, aortic stenosis; MR, mitral regurgitation; TR, tricuspid regurgitation; PLAX, parasternal long-axis (view); A4C, apical four-chamber (view); A2C, apical two-chamber (view); CSMC, Cedars-Sinai medical center; TTE, transthoracic echocardiography.

---

## Robotic Arm-Assisted Scanning

Comprehensive TTE examinations are often time-consuming and physically demanding, placing sonographers at increased risk for repetitive strain injuries. This section primarily reviews the current technological advancements in medical ultrasound robots. Taking cardiac ultrasound examinations as an example, it elaborates on the technical foundations required to transition from human-computer interactive remote control to automation [6,36]. Ranging from remotely controlled systems to more autonomous platforms, most clinical trials remain in the early stages due to technical bottlenecks and medical ethical issues, particularly in evaluating the reliability and safety of semi- or fully automated robotic operations. Nonetheless, several medical device manufacturers have actively engaged in the development of such systems (Table 8), laying a technological foundation for future large-scale clinical deployment of intelligent robotic platforms.

### Remote-Controlled Systems

#### Technical Foundations

Remote echocardiography relies fundamentally on robotic systems. Robotic tele-echocardiography refers to a network-connected operation setup that enables medical specialists to manually control transthoracic ultrasound examinations from a distance. A typical remote operation system consists of a master control interface operated by the physician and a slave robotic arm positioned bedside with the patient. One of the primary technological challenges in such systems lies in achieving responsive control and reliable feedback mechanisms.

Most existing remote ultrasound systems employ articulated robotic arms with six or seven degrees of freedom, allowing them to replicate the complex hand movements required for precise probe manipulation. The master control interface is usually a simulated ultrasound probe or a specialized haptic controller (Fig. 2a). When the expert manipulates the control device, the corresponding motion is transmitted in real time to the robotic arm, which replicates the movement on the patient's body surface [37]. The MELODY system developed by AdEchoTech exemplifies this approach. It features a controllable virtual probe on the operators' end and a robotic arm paired with an electronic control unit on the patient side. A local assistant is responsible for roughly positioning the robotic arm and adjusting the baseline contact pressure (meaning the assistant gently presses the probe against the skin to make sure it stays in place and gets a clear starting image) (Fig. 2b), while the physician performs fine control operations remotely, such as rotation, tilt, and angular adjustments, through the simulated probe interface (Fig. 2c) [38,39].

Another critical component of such systems is the feedback mechanism. Visual feedback is provided through real-time ultrasound imaging and patient video (a live video stream showing the patient's body and positioning during scanning), while force feedback forms the core of the remote control interface. Force feedback is typically achieved via high-sensitivity force sensors (Fig. 2d), which allow real-time transmission of the contact force between the probe and the patient's body surface. In conventional manual scanning, sonographers rely on tactile sensation to adjust probe pressure and navigate around obstacles such as ribs. Advanced robotic systems integrate haptic feedback mechanisms that simulate the counterforce corresponding to the actual pressure exerted by the robotic probe. This enhancement significantly improves the intuitiveness of remote manipulation and helps prevent issues such as insufficient or excessive contact pressure [40].

> **Figure 2.** Robotic ultrasound system for remote scanning. (a) Remote robotic system performing a carotid artery examination: the physician controls the probe via a teleoperation interface while the patient-side robotic arm autonomously executes the scan; real-time imaging/video feedback supports precise maneuvering and diagnostic assessment. (b) Patient-side setup showing physician-guided probe motion on the thorax with synchronized video monitoring between sites. (c) Physician-side console with a simulated ultrasound probe and a visual–haptic feedback interface for real-time control and visualization. (d) Torque sensor integrated into the robotic arm to transmit contact force for force-feedback control. (b, c) Reprinted with permission from ref [39].

**Table 8.** Overview of telerobotic and automated ultrasound products from leading manufacturers.

| Company | Country | Representative products & key technologies |
|---|---|---|
| AdEchoTech | France | MELODY: Telerobotic diagnostic scanning [38,39] |
| ROPCA ApS + KUKA | Denmark | ARTHUR: (Semi-)autonomous diagnostic scanning [78] |
| MGI Tech | China | MGIUS-R3: Telerobotic diagnostic scanning [145] |

#### Clinical Applications

Ensuring high-frame-rate image transmission and real-time haptic response in remote ultrasound systems requires high-speed communication infrastructure. In recent years, the development of 5G wireless communication has brought transformative potential to tele-echocardiography. With bandwidth exceeding 100 Mbps and latency reduced to the millisecond level, 5G networks are capable of supporting the real-time responsiveness required for high-fidelity remote scanning [41]. Several clinical studies have validated the effectiveness of remote ultrasound under such conditions. In one study, patients located on an offshore island underwent echocardiographic examinations remotely controlled by specialists over a distance of 72 kilometers. All 401 examinations were successfully completed, with image quality comparable to that of conventional bedside scanning, demonstrating the system's reliability [42]. Another study by Ren et al. reported 522 physical examinations conducted using a 5G-enabled remote ultrasound system, which significantly improved patient satisfaction due to enhanced real-time interaction, examination comfort, and reduced need for patient travel, and expanded the reach of diagnostic services [43].

During outbreaks of high-risk infectious diseases such as COVID-19, remote ultrasound emerged as a key tool for reducing healthcare worker exposure while ensuring diagnostic imaging. Multiple studies have confirmed the feasibility and safety of remote echocardiography in such contexts [44–47]. Growing evidence also suggests that the image quality of tele-echocardiography can match that of traditional methods [48,49]. For example, the study by Duan et al. showed that the image quality at the patient end was nearly identical to the image received by the remote operator [48], with probe positioning accuracy reaching the millimeter level and angular error within 1 degree. Because transthoracic echocardiography involves multiple anatomical regions and is among the most complex ultrasound procedures, published clinical applications to date have primarily focused on scenarios during the COVID-19 pandemic, particularly for assessing myocardial systolic and diastolic function and detecting pericardial effusion [45,50]. Regarding the broader clinical value of remote ultrasound, Hidalgo et al. emphasized that such systems can help bridge the gap in healthcare access between urban and remote areas, enabling high-quality diagnostic services across geographical boundaries [41].

> **Figure 3.** Comparison of ultrasound images acquired simultaneously from the Physician's side and the patient's side, Reprint from ref [48].

### Robotic Automation and Standardized Scanning

#### Technical Foundations

In the absence of human operators' subjective judgment and tactile adjustment, automated ultrasound examination devices must rely on precise control algorithms to regulate probe orientation and contact pressure. It should be framed as a three-part closed loop: Perception (learned view and quality assessment with a calibration chain that ties sonographic and photographic image spaces into the robot frame for safe reachability and accurate targeting), Adjustment (turning perception outputs into differentiable control targets and enforcing a dual objective which is to maximize view and quality while keeping contact force within a patient-specific safe band, with recontact and replanning when quality gradients vanish), and Planning and Execution (training a scanning policy from data such as imitation learning and reinforcement learning and deploying it at runtime via offline initialization like teach-and-repeat or surface and atlas paths and online visual and force servoing, layered on impedance and admittance control, to issue end-effector pose and force commands and locate targets through anatomical cues) [51].

##### Perception

The perception system is quite complex, and ultrasound robots typically follow a hierarchical closed-loop process of "external perception → coarse positioning → internal perception → precise alignment → integrated force-position control". External cameras provide the patient's body surface geometry, the target area, and the relative pose between the probe and the target, which are used to plan collision-free scanning trajectories and the desired surface normal. Videos transmitted back by the ultrasound probe carry information such as whether the window position is correct, whether the target anatomy is in the frame, and whether the image quality meets standards. In other words, two image spaces must be tied to the robot: (i) sonographic image space, which requires probe calibration to convert pixels/voxels into physical coordinates in the probe frame and then into the robot frame; and (ii) photographic image space, which requires hand–eye calibration to relate the camera to the robot and registration of image features to pre-operative data to define targets and safe approach paths. This calibration chain underpins safe reachability and accurate view targeting (Fig. 4).

To turn this hierarchical loop into executable control, the two image spaces must be consistently mapped into the robot's operational space. Image space and the robotic manipulator's operational space inherently reside in heterogeneous coordinate systems. Establishing a reliable mapping from visual signals to control commands is therefore a prerequisite for image-driven control mechanisms [52]. A common route is offline extrinsic calibration using trackers or phantoms. Phantoms are traditional and the most widely used calibration tools. They provide the system with known geometric references for visual recognition and alignment [53,54]. Some studies further propose that, without the need for external trackers, camera reconstruction technology can be used as a "map" [55,56]. In parallel, perception driven navigation frameworks combine image quality and view classifiers with camera based probe localization to guide motion [57]. In addition to visual servoing, body surface mapping techniques have also been explored. These approaches register ultrasound images to patient-specific models (*e.g.*, derived from Computed Tomography scans or Red-Green-Blue camera data), and project the image data onto the surface to estimate the relative position and orientation of the probe [58,59].

> **Figure 4.** Schematic diagram of an integrated medical abdominal automated ultrasound robot platform.

##### Adjustment

Once mapping and registration are completed, the system enters a state of fine adjustment. Image feedback is the most informative signal and it should rely on learned view classifiers and quality predictors (*e.g.*, confidence maps [60–62]) that expose smooth gradients for control. Force and torque sensing closes the loop on acoustic coupling with an optimal window: under pressure increases speckle noise and dropouts, whereas over pressure causes rib shadowing and motion artefacts [63]. Controllers thus regulate along a dual objective. This objective is to maximize view and quality confidence while keeping force within a patient-specific safe band, and to trigger recontact or replanning when the gradient vanishes or refers to a flat confidence relative to added pressure. In practice, ultrasound visual servoing can be image-based (IBVS) using view and landmark features, or pose-based (PBVS) when a proxy target is available; both are layered over impedance and admittance control so that small pose corrections do not induce unsafe pressure spikes [64,65].

Force feedback, meanwhile, is enabled by force or torque sensors mounted on the robot's wrist or probe tip. Figure 5 shows the structure of an autonomously operating ultrasound scanning arm. Sensors detect the contact force between the probe and the patient's body. Maintaining appropriate contact is essential for stable acoustic coupling (to avoid image dropout) and for ensuring patient comfort and safety. The clinical value of force feedback is thus twofold: it safeguards comfort and stabilizes the acoustic window under respiration. Evidence is promising [66,67], but broader adoption will hinge on studies that relate force envelopes and real-time control performance to diagnostic endpoints (view-acquisition success, exam time, and agreement with experts) using common metrics. What has been confirmed now is that compared to human operators, robots can perform repetitive tasks over extended periods without fatigue, thus minimizing intra-operator variability—a benefit confirmed in multiple studies [68,69].

> **Figure 5.** Schematic diagram of an autonomous ultrasound robotic arm.

##### Planning and Execution

Planning and execution are treated as one pipeline: learn a scanning policy from data, then deploy it with runtime strategies under safety and quality constraints.

Execution is achieved through data-driven learning. Delving into the essence, data-driven learning is divided into imitation learning (IL) and reinforcement learning (RL). RL and IL can complement each other. Typically, IL is used first, followed by RL for gradual adjustments. RL searches for optimal strategies through trial and error, making it suitable for solving decision-making problems with feedback delays such as probe positioning. Currently, RL is mostly applied to subtasks like finding specific anatomical windows, and it needs to be combined with other strategies including confidence maps and visual servoing to ensure robustness [70,71]. For example, Li et al. constructed a reinforcement learning agent based on Deep Q-Network and Long Short-Term Memory for autonomously locating the standard view of the abdominal aorta [72]. They defined the state (including the current ultrasound cross-sectional area, etc.) and discrete action space, allowing the agent to try different probe movements. The reward function was designed based on the cross-sectional area of the aorta in the image and whether its position was centered. After extensive virtual training, the agent learned to gradually adjust the probe from any initial position and finally capture the standard longitudinal view image. However, its limitations include sensitivity to the design of the reward function and a complex, time-consuming training process, which may lead to low efficiency and limited generalization.

Compared with the random exploration of RL, imitation learning acquires strategies by learning from the demonstrations of human experts. Studies by Jiang et al. have shown that its core components include: (1) large-scale expert demonstration data used to train a decision-making network with strong generalization ability; (2) a hierarchical strategy combining anatomical detection and path planning to ensure complete scanning coverage. In clinical validation, the IL-based UltraBot achieved a success rate of over 90% across different subjects, with measurement accuracy reaching the expert level and image reproducibility improved by 5.5 times. The corresponding model code has also been made public [73]. Recently, several researches have focused on joint modeling of image semantic states and operator actions. Studies suggest that combining probe pose sequences with patterns of image variation can help simulate the interactive loop in which clinicians adjust probe motion based on image feedback. For example, some teams have proposed attention-based learning models that direct the system to focus on critical anatomical structures and generate control suggestions aligned with diagnostic intent [74]. Other models such as EchoWorld [75], have introduced dynamic learning frameworks that integrate image and action sequences, enabling the system to predict the imaging outcome of a given probe motion, effectively mimicking the cognitive process by which clinicians adjust scanning in real time.

Other data-driven strategies may be effective for lesion search (*e.g.*, tumor localization) because they can balance exploration and exploitation. However, due to the randomness of ultrasound feedback and tissue heterogeneity, it is difficult to construct accurate probabilistic models, and their current applications remain limited. Overall, data-driven methods provide a new idea for path planning: enabling robots to learn "Where to Scan" and "How to Scan" from data. With the emergence of more open datasets and simulation platforms, more breakthroughs are expected in this field. Nevertheless, before clinical application, the verification of the reliability and safety of algorithms is an indispensable step. In summary, training produces a scanning policy; the next step is to operationalize it with runtime execution strategies.

At runtime, the learned policy operates alongside two complementary strategy classes. One of them is model-based offline planning, which is the most straightforward automation strategy. This approach plans the entire trajectory prior to scanning. A common implementation is the teach-and-repeat method, in which an expert manually guides the robot through a standard scanning sequence. The system records the complete probe motion trajectory, including pose and approximate contact force, and repeats it during automated operation [5,76]. While intuitive and easy to understand, this approach is essentially repetitive and does not accommodate anatomical variations between patients or minor patient movements such as breathing. Some systems attempt to mitigate this limitation by acquiring a 3D surface model of the patient using external sensors (*e.g.*, depth cameras) or registering a general anatomical atlas onto the patient model. An algorithm then calculates a theoretically optimal scanning path over the virtual model prior to execution [57].

To overcome the inflexibility of offline strategies, recent efforts have shifted toward online planning, also known as reactive planning. This method establishes a closed-loop system integrating the robot, sensors, and control algorithms to dynamically adjust probe behavior based on real-time feedback. From this perspective, the real-time analysis technology of online planning is more suitable for examination sites with respiratory disturbances, such as the chest and abdomen. Additionally, when key views are difficult to maintain temporarily or image quality degrades, the system can immediately perform small-scale re-search and re-fitting, reducing interruptions and restoring normal operation more quickly. It should be acknowledged that online planning is still limited by on-site computing capabilities and control delays. Moreover, it is challenging to balance safety and efficiency in real time, and the costs of system integration and maintenance are relatively high [77]. Therefore, offline trajectories provide initialization and standardization, while online visual−force servoing maintains accuracy and safety under respiration, slip, and minor patient motion.

All in all, implementing automated robotic ultrasound requires the integration of multiple technical modules, as summarized in Table 9. A single study may incorporate several different intelligent components. For instance, Soemantoro et al. proposed a multi-module integrated architecture that tightly combines perception, intelligence, and control to enable online planning (Figure 6) [57]. This framework exemplifies the potential of learning-based motion planning in robotic ultrasound systems.

**Table 9.** Specific control strategies in automated ultrasound scanning systems.

| Technique class | Method type | Description | Limitations | References |
|---|---|---|---|---|
| Pre-scan perception | Anatomical landmark-based localization | Used anatomical features such as the umbilicus and nipples to estimate ROI location based on spatial ratios | Rely on surface proportioning and fixed anatomical landmarks and are prone to ROI drift in the setting of obesity, post-surgical scarring, or changes in patient positioning. | [83,146,147] |
|  | RGB-D / point cloud registration | Aligned prior anatomical models with real-time RGB-D point clouds using the ICP algorithm | Be sensitive to initial alignment and noise; the deformation of soft tissues after compression leads to mismatch with the static model; breathing and slight movement cause gradual drift in registration. | [148,149] |
| Image-feedback-driven scanning | Gray-level intensity change detection | Used grayscale intensity changes to detect probe-skin contact and adjust orientation for optimal images | Tend to misjudge "better contact", leading to excessive pressure, patient discomfort, and poor image consistency; speckles create local false peaks, and chasing brightness frame by frame easily causes jitter and ROI drift. | [150] |
|  | Image moment feature matching | Adjusted probe pose by aligning extracted image features with desired image patterns | Be unstable in the presence of speckles, shadows, and soft tissue deformation; cannot operate when the target is out of the field of view; this also increases processing latency and reduces effective control bandwidth. | [151] |
|  | Learning-based no reference image adequacy scoring | Used machine learning methods to classify whether an image matches sufficiently well based on pixel value differences | Require a large amount of expert annotated samples; performance degrades with changes in scanners, presets, and centers; the output lacks explainable signals. | [47,152] |
| Force control | Basic normal force control | Maintained comfortable probe-skin contact force within predefined safe ranges | Ignore shear force and tangential force as well as attitude coupling; be sensitive to control delay and respiration. | [147,152,153] |
|  | Hybrid force control | Controlled both normal and tangential forces for smoother motion and better image consistency | Rely on high-precision six-axis torque and motion identification; balancing multiple objectives and analyzing stability are difficult; computational and communication loads limit effective bandwidth. | [65] |
| Scan path planning | Path planning based on point clouds | Used RGB-D-derived point clouds to plan paths toward and across the ROI | Cannot guarantee acoustic window quality or uniform compression depth; any patient movement will invalidate pre-planned procedures. | [148,154–156] |
|  | Real-time path correction | Motion compensation through step-wise pose adjustment | Unstable tracking and delayed response | [83] |

Abbreviation: ROI, region of interest; RGB-D, Red Green Blue + Depth (An image format with spatial depth); ICP, iterative closest point; PM, papillary muscle.

#### Clinical Applications

Evidence already supports feasibility (acquisition reliability, patient acceptance) for robotic tele-ultrasound [38,39,48,78] and AI-guided cardiac acquisition [79]; however, end-to-end AI-robot platforms lack larger prospective comparisons. We have summarized key integration challenges and representative studies in a table (Table 10), highlighting how these two technological domains converge in echocardiography. To reflect the degree of system maturity, we divide the development stages of vision-robot integration into three levels (Table 11):

Level 1: Early stage exploration, often limited to proof-of-concept studies or simulation environments, with limited applicability to real-world systems;

Level 2: Experimental stability, characterized by validated prototype systems with preliminary robustness and active research interest;

Level 3: Clinical validation, referring to technologies that have been tested in real-world clinical workflows and demonstrate the potential for practical deployment.

Validation of automated robotic ultrasound systems requires integration within simulated or real-world clinical settings, as their effectiveness depends not only on algorithmic accuracy but also on the physical execution of probe control and real-time feedback in complex anatomical environments. While robotic scanning of superficial organs such as the thyroid [80], breast [81,82], and cervical blood vessels [73,83] has been studied extensively, echocardiography-focused applications remain scarce due to the unique challenges of cardiac imaging. As noted by Shida et al., a major distinction between the heart and other internal organs lies in its continuous and vigorous motion and morphological variability, which makes target view localization far more challenging than for static anatomical structures [6,7]. In their study on automated acquisition of the apical four-chamber (A4Ch) view, the team observed that rib and lung interference often restricted the acoustic window and degraded image quality. To address these issues, they developed an image quality−driven path optimization algorithm. The system first performed a full chest scan to locate the mitral valve center and then used real-time image feedback to estimate the optimal probe deflection angle. In a feasibility study involving five healthy subjects, the method achieved a target view identification rate of 63.3 ± 5.3% [6]. In subsequent efforts to acquire the parasternal long-axis (PLAX) view, the team encountered increased artifact interference. To mitigate this, they introduced a brightness distribution−based method to identify multiple reflection patterns, achieving a classification accuracy of 66.7% [84].

Another study proposed a system framework integrating a novel parallel-mechanism robotic arm, image recognition, path planning, and deep learning, designed to automate the acquisition of standard cardiac ultrasound views. In testing with five volunteers, the system successfully acquired both PLAX and PSSA views, and the resulting images were structurally consistent with those acquired manually by clinicians [58]. Similarly, a separate study introduced a robust interaction force control method tailored for a cardiac ultrasound robotic system (CURS). Unlike systems with fixed interaction force, this method adjusted probe force dynamically based on image feedback—a feature critical for adapting to varying clinical views [85].

The realization of such interdisciplinary systems heavily depends on engineers for technical implementation. However, sonographers play a crucial role in defining clinical requirements and guiding system design. For instance, standardizing anatomical models and operational workflows, providing annotated demonstration datasets, and participating in the selection of key variables are all tasks best informed by clinical expertise. Sonographers also define diagnostic quality thresholds. They distinguish images that are diagnostically meaningful despite imperfections from those deemed clinically unacceptable, and help evaluate integration with existing clinical workflows. In a study by Zhang et al., robotic measurement results were compared against those of clinical experts and non-experts [86]. As shown in Figure 7a and 7b, the robotic system demonstrated acquisition consistency and volumetric measurement reproducibility comparable to expert operators, and significantly outperformed non-experts. In addition to accuracy, the system's integrated force feedback mechanism ensured stable contact between the probe and the skin, preventing both excessive compression and insufficient coupling. This is essential not only for patient comfort but also for maintaining consistent image quality. As shown in Figure 7c, the system demonstrated robust performance in this regard. Based on the above cross-organ research experience and the characteristics of cardiac ultrasound, we have summarized a set of clinically oriented key points for research evaluation. These include View Achievement Rate, Completion Time, Quantitative Consistency, Image Adequacy Score, Safety and Acceptability, Process Robustness, and Research Design Advancement Path (Fig. 8).

> **Figure 6.** Learning-based probe navigation using image quality feedback. (a) Experimental setup for manual simulation of 2D probe trajectories. The probe is maneuvered across the chest of a phantom while ultrasound images and movement data are recorded for model training. (b) An overhead camera system positioned 76 cm above the phantom captures probe motion in real time. These recordings enable pixel-to-surface coordinate mapping for image-position pair dataset construction. (c) Flowchart illustrating the learning-based probe navigation algorithm. The system iteratively evaluates image quality at candidate positions and adjusts movement direction and step size to autonomously identify the optimal acoustic window. Modified with admission from ref [57].

> **Figure 7.** Comparison between AI-based measurements and expert measurements. (a) Comparison of radiomic feature reproducibility among three groups: autonomous robotic ultrasound system (Auto-RUSS), expert operators, and non-experts. (b) Box plot showing the reproducibility of thyroid volume measurements. (c) Time-series analysis of probe contact force during scanning. Modified with admission from ref [86].

> **Figure 8.** Key points for automated ultrasound research evaluation.

**Table 10.** Summary of clinical bottlenecks and corresponding technical solutions in intelligent ultrasound systems.

| Problems | Solutions |
|---|---|
| Image intelligence | Deep learning network improvements for imaging [70,97,98,121,122]; Modality enhancement and multimodal fusion [26–28]; Domain adaptation [110,134,156–158]; Generative adversarial network [84,159,160] |
| Scanning intelligence | Confidence-map based visual servoing [60–62]; Image-guided navigation with real-time feedback [57,70,161] |
| Measurement consistency | Robotic scanning module [6,37,48,58,64,86]; Image model module [30,31,108,130,140,141] |

**Table 11.** Key image-driven challenges and integration barriers in automated ultrasound systems.

| Technical description | Core challenge | Key to integration | Research maturity | References |
|---|---|---|---|---|
| Alignment between visual coordinates and control coordinates | image robot coordinate scale mismatch | probe and camera calibration, spatial registration | 2 | [57,66,148,162] |
| Task-relevant modeling of image content | task region identification amid anatomical variability | structure detection, ROI extraction, task-specific perception | 2 | [146,163] |
| Temporal modeling and control synchronization | perception action temporal misalignment | perception action synchronization, sequence modeling, control tuning | 1 | [75] |

---

## Challenge and Direction

### Safety

Safety is always a priority consideration. Aspects related to automated ultrasound examinations include probe pressure, probe position, and compression duration. Poor control of probe pressure poses potential risks to patients, such as discomfort or even tenderness. Existing mechanical quantification studies indicate that during routine abdominal scans, the average contact force is usually in the range of several newtons to more than ten newtons, and transient peaks close to 22 N may occur in some body types and regions [87]. In contrast, recent abdominal robotic systems have also featured an adjustable force range of 3 to 40 N and a dual-channel safety design, and the force is usually maintained at a lower range during the clinical validation phase to ensure comfort [88]. Probe position is also critical: micro-slip can easily occur at the intercostal and rib junctions of the chest wall, leading to loss of the imaging window and excessive force compensation. Beyond affecting patient experience, compression duration may carry significant risks in certain specific areas. For example, during neck ultrasound examinations, even iatrogenic carotid artery massage, when performed under controlled force, can induce significant bradycardia or a sudden drop in blood pressure. Sustained pressure in this area may further trigger transient cerebral hypoperfusion and syncope. What matters most is that safety should not be evaluated merely by "whether data exceeds the standard", but more importantly, it must take into account the operator's operational boundaries and practical scenarios. The interface must allow operators to clearly know at all times whether the current operation is fully automated by the machine, machine-assisted, or manually controlled by a human. Moreover, if the image becomes unclear or the patient feels uncomfortable, the operator must be able to take over control immediately.

### Ethics

Ethical approval remains a crucial prerequisite for the application of science and technology in human society. For patients, consent and communication should make automation visible and understandable: patients are told that a robot assists acquisition, whether any operator is remote, and what data beyond images are recorded. During the exam, they should always know who is in control and how to summon help; interfaces and room workflows therefore display the current automation mode and hand-over status, and on-site staff can override immediately without delay. Equity is part of experience: studies and deployments report performance stratified by body habitus, acoustic-window quality, rhythm, sex, age, site and vendor to reveal disparities; when a subgroup faces more overrides or longer exam times, mitigation plans are communicated and implemented.

For sonographers, systems must surface automation transparently and safely: the console makes control state explicit, supports instant manual takeover, and presents vision−language or quality model outputs with calibrated confidence and simple rationales rather than "hidden automation." Sonographers receive training to interpret these signals critically, recognize failure patterns, and decide when to intervene. Additionally, during the scientific research phase, protocols and reports should conform to SPIRIT-AI (protocol) [89–91], CONSORT-AI (trial report) [92,93], and for early live evaluations, DECIDE-AI [94,95], enabling transparent description of AI components, data provenance, human–AI interaction, failure modes, and updates.

### Regulation

When implemented at the individual level, supervision requires the joint collaboration of device manufacturers, hospital deployment parties, and practicing physicians. Manufacturers of robotic arms shall provide documentation to demonstrate the safety of their equipment. This documentation must include the upper limits of power, speed, and force for both the robotic arm itself and its end-effectors. It shall also provide evidence that the equipment can achieve a safe shutdown and is equipped with two independent emergency stop functions. Additionally, in accordance with relevant standards for collaborative robots, the documentation should specify the safe force range during human-machine contact and outline the verification methods for this range. Parties responsible for integrating these safety devices into medical systems shall combine the aforementioned safety boundaries with actual medical scenarios. Furthermore, they must conduct a supplementary assessment of the impact of device components that come into contact with patients, including inspection probes, contact coupling surfaces, and device fixation methods. The assessment shall cover the magnitude of force and friction these components may exert on patients. Finally, from the perspective of the entire equipment system, potential hazards shall be analyzed, and the safety of the equipment shall be verified under simulated real clinical conditions, such as patient respiration, posture changes, and slight body movements.

Healthcare professionals operating medical devices directly shall bear primary responsibility for the patient's immediate safety, which specifically requires them to initiate immediate manual intervention if the patient shows signs of discomfort or syncope, or if the device exhibits force or angle deviations or irregular operational rhythms, to exercise critical judgment regarding recommendations generated by artificial intelligence and avoid unintended over-reliance on the device's automated functions, and to document explicitly in medical records and research reports which key operations were completed automatically by the device and which were performed manually. Institutions such as hospitals shall provide training for healthcare professionals and issue qualification certificates upon passing assessments, with these measures ensuring that professionals fully understand the device's capabilities, limitations, potential failure modes, and corresponding manifestations, and the responsibility for such training and qualification assurance typically requires collaboration between clinical institutions (*e.g.*, hospitals) and device manufacturers.

### Technology

Despite significant technological advancements, robotic ultrasound systems continue to face substantial challenges in clinical translation. These challenges include insufficient large-scale validation, a lack of standardized safety mechanisms, poor integration with existing clinical workflows, difficulty in achieving real-time control, and limited adaptability across diverse clinical scenarios. Overcoming these obstacles is essential for transitioning these technologies from experimental platforms to clinically deployable solutions [96]. With the continuous advancement of current technologies, the availability of high-quality annotated data has become a key factor in determining the performance of intelligent models. Put in more philosophical terms, AI can be seen as an outstanding student capable of achieving top scores, while physicians act as the coaches whose role is to impart correct and distilled knowledge and to evaluate the outcomes of its learning. Table 12 summarizes the publicly available echocardiography datasets for image-based learning, which can be used by researchers to conduct preliminary model training.

Moreover, as deployment moves toward clinical environments, the challenge is no longer focused on optimizing isolated technical components. Researchers must now navigate multi-dimensional trade-offs, such as balancing image model accuracy and inference speed, the intelligence of path planning and real-time responsiveness, as well as system complexity and clinical acceptability. On one hand, image model accuracy directly determines the reliability of anatomical structure recognition and lesion localization. However, high-accuracy models often require complex deep neural network architectures, which increase inference time and computational burden [97]. This can result in system latency during real-time ultrasound navigation tasks, adversely affecting control precision and safety. To address this, some studies have adopted lightweight network architectures or prior-guided strategies to strike a balance between perceptual accuracy and processing speed [98]. On the other hand, the more intelligent the path planning algorithm, the better it can adapt to the dynamic features of target tissues and spatial obstacles. For example, the use of deep reinforcement learning (DRL) enables robotic systems to autonomously learn probe manipulation strategies across a wide range of scanning environments, significantly enhancing robustness and generalization [99]. However, these methods typically require large-scale training and thorough validation of policy stability, which increases system deployment complexity.

In addition, a central, clinic-facing difficulty is temporal consistency across imaging, perception, and control: when sensing, inference, and actuation are not time-aligned, physiological motion is "seen late," and the controller acts on stale or sampled observations—turning delay into apparent tracking error, view loss, and over/under-pressure events. Most existing robotic ultrasound systems adopt a single frame driven control paradigm, where each image frame triggers an immediate control command without accounting for the temporal continuity of tissue motion or the delays inherent in system response. This can compromise control accuracy, particularly in dynamic settings. Taking the UR5 tele-ultrasound system as an example: its force control bandwidth reaches 16.6 Hz, and the image stream runs at approximately 23.9 fps (targeting 25 fps). The haptic loop supports position and force bandwidths of 65.4 Hz and 13.4 Hz, respectively. Nevertheless, latency and transparency limitations reduce tracking performance during non-static motions. For instance, this system maintains good transparency during soft tissue contact only up to about 1.2 Hz. Due to communication constraints, the haptic control loop operates at 700 Hz instead of 1 kHz. When combined with image acquisition and processing fluctuations (around 23.9 fps) and limited control bandwidth, these factors amplify lag and errors in non-stationary scenarios such as respiratory motion [100]. In tele-ultrasound practice, diagnostic video is commonly targeted at approximately 1080p/30 fps, with lower frame rates (approximately 10–15 fps) tolerated only when bandwidth is constrained [101,102]. What is the difference between a low frame rate (15fps) and a higher frame rate (30fps)? During quiet breathing, the diaphragm typically displaces approximately 1–3 cm per cycle at 12–20 breaths per minute (200–333 ms per breath). Under this motion budget, the expected per-frame tissue drift is approximately 0.6–1.3 mm at 25 fps (40 ms per frame), approximately 1.0–2.1 mm at 15 fps (66.7 ms per frame), and approximately 1.6−3.1 mm at 10 fps (100 ms per frame). Consequently, "small-structure" alignment and quantitative measurements are more vulnerable to respiratory motion at 10−15 fps, whereas at roughly 25 fps the ROI typically drifts by less than approximately 1 mm per frame, which is more conducive to stable acquisition. Some studies have provided results regarding the impact of frame rate on image recognition tasks. For instance, 2D speckle tracking strain is highly sensitive to frame rate. In human and simulation studies, a frame rate of approximately 40−80 fps has been proven to yield more stable and reproducible Global Longitudinal Strain measurements [103]. When the frame rate is less than 40 fps, the identification of peak velocity and strain deteriorates significantly [104]. Compared with the previous 30fps standard for remote ultrasound and the frame rate setting consistent with manual processing (often 50fps), there is still a gap. The fundamental reason is that a higher frame rate means the computer needs to process more images within one second, which will cause greater latency. Therefore, if fully automated ultrasound examinations are used, the time required for patients to complete the examination may increase significantly. It is indeed necessary to assess the net benefit of applying these technologies to the most common in vitro ultrasound examinations.

**Table 12.** Publicly available cardiac ultrasound datasets.

| Dataset | Year | Views | Link |
|---|---|---|---|
| EchoNet-Synthetic | 2024 | 2D TTE (A4C) | https://github.com/HReynaud/EchoNet-Synthetic |
| MITEA | 2023 | 3D TTE | https://www.cardiacatlas.org/mitea/ |
| MIMIC-IV-ECHO | 2023 | 2D/3D TTE | https://physionet.org/content/mimic-iv-echo/ |
| TMED-2 | 2022 | 2D TTE | https://tmed.cs.tufts.edu/tmed_v2.html |
| RVENet | 2022 | 2D TTE (A4C) | https://rvenet.github.io/dataset/ |
| EchoNet-LVH | 2022 | 2D TTE (PLAX) | https://echonet.github.io/lvh/ |
| EchoNet-Pediatric | 2022 | 2D TTE | https://echonet.github.io/pediatric/ |
| EchoNet-Dynamic | 2020 | 2D TTE (A4C) | https://echonet.github.io/dynamic/ |
| HMC-QU | 2020 | 2D TTE | https://www.kaggle.com/datasets/aysendegerli/hmcqu-dataset |
| CAMUS | 2019 | 2D TTE | https://www.creatis.insa-lyon.fr/Challenge/camus |
| CETUS | 2014 | 3D TTE | https://www.creatis.insa-lyon.fr/Challenge/CETUS |
| Unity Imaging | No specified | 2D TTE | https://data.unityimaging.net/ |
| First Trimester Fetal Echo | 2022 | Fetal echo frames | https://figshare.com/articles/figure/21215492 |
| NInFEA | 2021 | Fetal PWD Doppler + fECG | https://physionet.org/content/ninfea/ |

---

## Discussion

The convergence of artificial intelligence and robotic control holds transformative potential for the future of transthoracic echocardiography. This review has mapped the dual trajectories of progress in AI-based image analysis and robotic-assisted ultrasound scanning. While AI models have demonstrated remarkable success in view recognition, structural segmentation, and parameter estimation, the clinical translation of robotic platforms still faces challenges in real-time responsiveness, adaptability, and workflow integration.

By structuring existing research around key functional components, such as motion planning, image-force coordination, and temporal consistency, we have clarified where current systems excel and where critical gaps remain. As emphasized in the discussion of challenges, inherent tensions and trade-offs remain, we encourage readers to seek answers through the progression of the manuscript and to select techniques appropriate to their specific context. Truly effective advancement will require interdisciplinary evaluation and collaboration. As the field moves forward, we hope this review provides both a conceptual foundation and a practical roadmap for enabling intelligent, scalable, and clinically meaningful automation in cardiac ultrasound.

---

## Availability of Data and Materials

Not applicable.

## Author Contributions

**Yu H.:** Writing − original draft, Writing − review & editing, Conceptualization, Visualization, Project administration. **Panpan W.:** Conceptualization, Methodology, Formal analysis, Investigation, Resources, Writing − review & editing. **Zhuoying L.:** Conceptualization, Investigation, Resources. **Yinuo C.:** Literature curation, Literature data validation. **Rui Y.:** Table preparation, Visualization, Literature data validation. **Sheng C.:** Supervision, Writing − review & editing.

## Ethics Approval and Consent to Participate

Not applicable.

## Patient Consent for Publication

Not applicable.

## Declaration of Generative AI and AI-Assisted Technologies in the Writing Process

During the preparation of this work, the authors used ChatGPT (OpenAI) for language editing, in order to improve the readability of the manuscript. After using the tool, the authors thoroughly reviewed and edited the text and take full responsibility for the content of the publication.

## Conflict of Interest

The authors declare that they have no competing interests.

## Acknowledgments

This project was funded by the Undergraduate Training Programs for Innovation of Wuhan University (Project No. 202510486148), the Natural Science Foundation of Hubei Province (No. 2024AFB883), the Health and Science Technology Project of Hubei Province (No. WJ2025M122) and the Teaching Research Program of the Medical School of Wuhan University (Grant No. 2025YB19). We would like to thank Wuhan University for providing team and technical support for this study. Meanwhile, we also need to express our gratitude to the researchers who have freely shared their intellectual property rights, as they have facilitated the citation of some images in this manuscript.

---

## References

[1] Vanderpool HE, Friis EA, Smith BS, Harms KL. Prevalence of carpal tunnel syndrome and other work-related musculoskeletal problems in cardiac sonographers. *J Occup Med* 1993;35(6):604–10.

[2] Harrison G, Harris A. Work-related musculoskeletal disorders in ultrasound: Can you reduce risk? *Ultrasound* 2015;23(4):224–30.

[3] Saeidi H, Opfermann JD, Kam M, Wei S, Leonard S, Hsieh MH, et al. Autonomous robotic laparoscopic surgery for intestinal anastomosis. *Sci Robot* 2022;7(62):eabj2908.

[4] Fang TY, Zhang HK, Finocchi R, Taylor RH, Boctor EM. Force-assisted ultrasound imaging system through dual force sensing and admittance robot control. *Int J Comput Assist Radiol Surg* 2017;12(6):983–91.

[5] Janvier MA, Durand LG, Cardinal MH, Renaud I, Chayer B, Bigras P, et al. Performance evaluation of a medical robotic 3D-ultrasound imaging system. *Med Image Anal* 2008;12(3):275–90.

[6] Shida Y, Kumagai S, Tsumura R, Iwata H. Automated Image Acquisition of Parasternal Long-Axis View With Robotic Echocardiography. *IEEE Robot Automation Lett* 2023;8(8):5228–35.

[7] Shida Y, Morita M, Shiotani T, Iwata H. Development of a seat positioning system for guiding users to an appropriate posture in a seated-style echocardiography robot. *Robotica* 2025;43(1):368–84.

[8] Zamzmi G, Hsu LY, Li W, Sachdev V, Antani S. Harnessing Machine Intelligence in Automatic Echocardiogram Analysis: Current Status, Limitations, and Future Directions. *IEEE Rev Biomed Eng* 2021;14:181–203.

[9] Sanjeevi G, Gopalakrishnan U, Parthinarupothi RK, Madathil T. Deep learning supported echocardiogram analysis: a comprehensive review. *Artif Intell Med* 2024;151:102866.

[10] Hirata Y, Kusunose K. AI in Echocardiography: State-of-the-art Automated Measurement Techniques and Clinical Applications. *JMA J* 2025;8(1):141–50.

[11] Alsharqi M, Woodward WJ, Mumith JA, Markham DC, Upton R, Leeson P. Artificial intelligence and echocardiography. *Echo Res Pract* 2018;5(4):R115–25.

[12] Krizhevsky A, Sutskever I, Hinton GE. ImageNet classification with deep convolutional neural networks. *Communications of the ACM* 2017;60(6):84–90.

[13] Kim T, Hedayat M, Vaikus VV, Belohlavek M, Krishnamurthy V, Borazjani I. Automatic segmentation of the left ventricle in echocardiographic images using convolutional neural networks. *Quantitative Imaging Med Surg* 2021;11(5):1763–81.

[14] Painchaud N, Duchateau N, Bernard O, Jodoin PM. Echocardiography Segmentation With Enforced Temporal Consistency. *IEEE Trans Med Imaging* 2022;41(10):2867–78.

[15] Wei H, Ma J, Zhou Y, Xue W, Ni D. Co-learning of appearance and shape for precise ejection fraction estimation from echocardiographic sequences. *Med Image Anal* 2023;84:102686.

[16] Muhtaseb R, Yaqub M. EchoCoTr: Estimation of the Left Ventricular Ejection Fraction from Spatiotemporal Echocardiography. *Med Image Comput Comp Assist Interv, MICCAI 2022, PT IV* 2022;13434:370–9.

[17] Reynaud H, Vlontzos A, Hou B, Beqiri A, Leeson P, Kainz B. Ultrasound Video Transformers for Cardiac Ejection Fraction Estimation. *Med Image Comput Comp Assist Interv - MICCAI 2021, PT VI* 2021;12906:495–505.

[18] Hochreiter S, Schmidhuber J. Long short-term memory. *Neural Comput* 1997;9(8):1735–80.

[19] Akan T, Alp S, Bhuiyan MS, Helmy T, Orr AW, Bhuiyan MMR, et al. ViViEcho-former: Deep Video Regressor Predicting Ejection Fraction. *J Imaging Inform Med* 2025;38(4):2041–52.

[20] Chung DJ, Lee SM, Kaker V, Zhao Y, Bin I, Perera S, et al. Echocardiogram Vector Embeddings Via R3D Transformer for the Advancement of Automated Echocardiography. *JACC Adv* 2024;3(9):101196.

[21] Liao M, Lian Y, Yao Y, Chen L, Gao F, Xu L, et al. Left Ventricle Segmentation in Echocardiography with Transformer. *Diagnostics (Basel)* 2023;13(14):2365.

[22] Yu X, Yao X, Wu B, Zhou H, Xia S, Su W, et al. Using deep learning method to identify left ventricular hypertrophy on echocardiography. *Int J Cardiovasc Imaging* 2022;38(4):759–69.

[23] Wahlang I, Maji AK, Saha G, Chakrabarti P, Jasinski M, Leonowicz Z, et al. Deep Learning Methods for Classification of Certain Abnormalities in Echocardiography. *ELECTRONICS* 2021;10(4):495.

[24] Hughes JW, Yuan N, He B, Ouyang J, Ebinger J, Botting P, et al. Deep learning evaluation of biomarkers from echocardiogram videos. *EBioMedicine* 2021;73:103613.

[25] Lai C, Yin M, Kholmovski EG, Popescu DM, Lu D, Scherer E, et al. Multimodal AI to forecast arrhythmic death in hypertrophic cardiomyopathy. *Nature Cardiovasc Res* 2025;4(7):891–903.

[26] Chen X, Xe J, Zhang Y, Gou J, Shen A, Wan S. Multimodal Bidirectional Pre-Training Model for Ultrasound Dynamic Images Annotation. *IEEE J Biomed Health Inform* 2025;29(5):3124–36.

[27] Christensen M, Vukadinovic M, Yuan N, Ouyang D. Vision - language foundation model for echocardiogram interpretation. *Nature Med* 2024;30(5):1481–8.

[28] Zhang Z, Zhang H, Zeng T, Yang G, Shi Z, Gao Z. Bridging multilevel gaps: Bidirectional reciprocal cycle framework for text-guided label-efficient segmentation in echocardiography. *Med Image Anal* 2025;102:103536.

[29] Tromp J, Bauer D, Claggett BL, Frost M, Iversen MB, Prasad N, et al. A formal validation of a deep learning-based automated workflow for the interpretation of the echocardiogram. *Nat Commun* 2022;13(1):6776.

[30] Tromp J, Seekings PJ, Hung CL, Iversen MB, Frost MJ, Ouwerkerk W, et al. Automated interpretation of systolic and diastolic function on the echocardiogram: a multicohort study. *Lancet Digit Health* 2022;4(1):e46–54.

[31] Lau ES, Di Achille P, Kopparapu K, Andrews CT, Singh P, Reeder C, et al. Deep Learning-Enabled Assessment of Left Heart Structure and Function Predicts Cardiovascular Outcomes. *J Am Coll Cardiol* 2023;82(20):1936–48.

[32] Chiou YA, Hung CL, Lin SF. AI-Assisted Echocardiographic Prescreening of Heart Failure With Preserved Ejection Fraction on the Basis of Intrabeat Dynamics. *JACC Cardiovasc Imaging* 2021;14(11):2091–104.

[33] Laumer F, Di Vece D, Cammann VL, Wurdinger M, Petkova V, Schonberger M, et al. Assessment of Artificial Intelligence in Echocardiography Diagnostics in Differentiating Takotsubo Syndrome From Myocardial Infarction. *JAMA Cardiol* 2022;7(5):494–503.

[34] Akita K, Kusunose K, Haga A, Shimomura T, Kosaka Y, Ishiyama K, et al. Deep learning of echocardiography distinguishes between presence and absence of late gadolinium-enhancement on cardiac magnetic resonance in patients with hypertrophic cardiomyopathy. *Echo Res Pract* 2024;11(1):23.

[35] Louart B, Muller L, Emond B, Boulet N, Roger C. Agreement between manual and automatic ultrasound measurement of the velocity-time integral in the left ventricular outflow tract in intensive care patients: evaluation of the AUTO-VTI(R) tool. *J Clin Monit Comput* 2025;39(2):355–64.

[36] Tsumura R, Hardin JW, Bimbraw K, Grossestreuer AV, Odusanya OS, Zheng Y, et al. Tele-Operative Low-Cost Robotic Lung Ultrasound Scanning Platform for Triage of COVID-19 Patients. *IEEE Robot Autom Lett* 2021;6(3):4664–71.

[37] Zhang P, Deng Z, Hou X, Wang S. Development of a Parallel-Mechanism-Based Robotic Wrist With Remote Center of Motion Capability to Assist Ultrasound Scanning. *IEEE J Radio Freq Identification* 2024;8:341–7.

[38] Delestrain C, Jung C, Malterre A, Jourdain C, Vassel-Amzallag C, Shum M, et al. Comparison of telerobotic and conventional ultrasonography in children: a cross-over bicentric pilot study. *Transl Pediatr* 2023;12(5):816–26.

[39] Adams SJ, Burbridge BE, Badea A, Langford L, Vergara V, Bryce R, et al. Initial Experience Using a Telerobotic Ultrasound System for Adult Abdominal Sonography. *Can Assoc Radiol J* 2017;68(3):308–14.

[40] Schreiter J, Semshchikov V, Hansen M, Elkmann N, Hansen C. Towards a real-time control of robotic ultrasound using haptic force feedback. *Current Directions in Biomedical Engineering* 2022;8(1):81–4.

[41] Hidalgo EM, Wright L, Isaksson M, Lambert G, Marwick TH. Current Applications of Robot-Assisted Ultrasound Examination. *JACC Cardiovasc Imaging* 2023;16(2):239–47.

[42] Zhang Y, Sun L, He T, Guo L, Liu H, Xu G, et al. A 5G-based telerobotic ultrasound system provides qualified additional ultrasound services to patients on a rural island: a prospective and comparative study of 401 patients. *Abdominal Radiol* 2024;49(3):942–57.

[43] Ren JY, Lei YM, Lei BS, Peng YX, Pan XF, Ye HR, et al. The feasibility and satisfaction study of 5G-based robotic teleultrasound diagnostic system in health checkups. *J Public Health* 2023;31(11):4996–4.

[44] Wu S, Wu D, Ye R, Li K, Lu Y, Xu J, et al. Pilot Study of Robot-Assisted Teleultrasound Based on 5G Network: A New Feasible Strategy for Early Imaging Assessment During COVID-19 Pandemic. *IEEE Transact Ultrasonics Ferroelectr Freq Cntrl* 2020;67(11):2241–8.

[45] Ye R, Zhou X, Shao F, Xiong L, Hong J, Huang H, et al. Feasibility of a 5G-Based Robot-Assisted Remote Ultrasound System for Cardiopulmonary Assessment of Patients With Coronavirus Disease 2019. *Chest* 2021;159(1):270–81.

[46] Bucolo M, Buscarino A, Fortuna L, Gagliano S. Force Feedback Assistance in Remote Ultrasound Scan Procedures. *Energies* 2020;13(13):3376.

[47] Akbari M, Carriere J, Meyer T, Sloboda R, Husain S, Usmani N, et al. Robotic Ultrasound Scanning With Real-Time Image-Based Force Adjustment: Quick Response for Enabling Physical Distancing During the COVID-19 Pandemic. *Front Robot AI* 2021;8:645424.

[48] Duan B, Xiong L, Guan X, Fu Y, Zhang Y. Tele-operated robotic ultrasound system for medical diagnosis. *Biomed Signal Process Control* 2021;70:102900.

[49] Fu Y, Lin W, Yu X, Rodriguez-Andina JJ, Gao H. Robot - Assisted Teleoperation Ultrasound System Based on Fusion of Augmented Reality and Predictive Force. *IEEE Transact Indust Elect* 2023;70(7):7449–56.

[50] Wu S, Wu D, Ye R, Li K, Lu Y, Xu J, et al. Pilot Study of Robot-Assisted Teleultrasound Based on 5G Network: A New Feasible Strategy for Early Imaging Assessment During COVID-19 Pandemic. *IEEE Transact Ultrason Ferroelectrics Freq Control* 2020;67(11):2241–8.

[51] Chaumette F, Hutchinson S. Visual servo control, Part I: Basic approaches. *IEEE robotics & automation magazine* 2006;13(4):82–90.

[52] Li R, Cai Y, Niu K, Poorten EV. Comparative Quantitative Analysis of Robotic Ultrasound Image Calibration Methods. *2021 20th International Conference on Advanced Robotics (ICAR)* 2021;511–6.

[53] Oliveira J, Coelho RM, Carvalho H, Martins J. A Calibration Procedure for Robotic Ultrasound Systems. *IEEE Transact Med Robot Bionics* 2025;7(2):793–801.

[54] Liu J, Sun W, Zhao Y, Zheng G. Ultrasound Probe and Hand-Eye Calibrations for Robot-Assisted Needle Biopsy. *SENSORS* 2022;22(23):9465.

[55] Sun S, Gilbertson M, Anthony BW. Probe Localization for Freehand 3D Ultrasound by Tracking Skin Features. *Med Image Comput Comp-Assist Interv - MICCAI 2014 II* 2014;8674:365–72.

[56] Wang J, Che C, Galeotti J, Horvath S, Gorantla V, Stetten G. Ultrasound tracking using ProbeSight: Camera pose estimation relative to external anatomy by inverse rendering of a prior high-resolution 3D surface map. *2017 IEEE Winter Conference on Applications of Computer Vision (WACV 2017)* 2017;825–33.

[57] Soemantoro R, Kardos A, Tang G, Zhao Y. An AI-powered navigation framework to achieve an automated acquisition of cardiac ultrasound images. *Sci Rep* 2023;13(1):15008.

[58] Hao M, Zhang P, Hou X, Gu S, Zhou X, Hou Z, et al. Towards Autonomous Cardiac Ultrasound Scanning: Combining Physician Expertise and Machine Intelligence. *IEEE Transact Med Robot Bionics* 2025;7(2):782–92.

[59] Hao M, Guo J, Liu C, Chen C, Wang S. Development and preliminary testing of a prior knowledge-based visual navigation system for cardiac ultrasound scanning. *Biomed Eng Letters* 14(2):307–16.

[60] Karamalis A, Wein W, Klein T, Navab N. Ultrasound confidence maps using random walks. *Med Image Analysis* 2012;16(6):1101–12.

[61] Chatelain P, Krupa A, Navab N. Optimization of ultrasound image quality via visual servoing. *2015 IEEE International Conference on Robotics and Automation (ICRA)* 2015;5997–6002.

[62] Chatelain P, Krupa A, Navab N. Confidence-Driven Control of an Ultrasound Probe. *IEEE Transactions on Robotics* 2017;33(6):1410–24.

[63] Wu Z, Wang X, Cao Y, Zhang W, Xu Q. Robotic Ultrasound Scanning End-Effector with Adjustable Constant Contact Force. *Cyborg and Bionic Systems* 2025;6:0251.

[64] Lin X, Li M, Ruan S, Ke W, Zhang H, Huang H, et al. Autonomous robotic ultrasound scanning system: a key to enhancing image analysis reproducibility and observer consistency in ultrasound imaging. *Front Robot AI* 2025;12:1527686.

[65] Ning G, Zheng S, Liao H. Autonomic Robotic Ultrasound Imaging System Based on Reinforcement Learning. *IEEE Transact Biomed Eng* 2021;68(9):2787–97.

[66] Huang Q, Lan J, Li X. Robotic Arm Based Automatic Ultrasound Scanning for Three-Dimensional Imaging. *IEEE Transact Industrial Inform* 2019;15(2):1173–82.

[67] Kim R, Schloen J, Campbell N, Horton S, Zderic V, Efimov I, et al. Robot-Assisted Semi-Autonomous Ultrasound Imaging With Tactile Sensing and Convolutional Neural-Networks. *IEEE Transact Med Robot Bionics* 2021;3(1):96–105.

[68] Kojcev R, Khakzar A, Fuerst B, Zettinig O, Fahkry C, DeJong R, et al. On the reproducibility of expert-operated and robotic ultrasound acquisitions. *Int J Comput Assist Radiol Surg* 2017;12(6):1003–11.

[69] Zielke J, Eilers C, Busam B, Weber W, Navab N, Wendler T. RSV: Robotic Sonography for Thyroid Volumetry. *IEEE Robot Automat Lett* 2022;7(3):3342–8.

[70] Bi Y, Jiang Z, Gao Y, Wendler T, Karlas A, Navab N. VesNet-RL: Simulation-Based Reinforcement Learning for Real-World US Probe Navigation. *IEEE Robot Automat Lett* 2022;7(3):6638–45.

[71] Zhao B, Zhang S, Liu D. Self-Triggered Approximate Optimal Neuro-Control for Nonlinear Systems Through Adaptive Dynamic Programming. *IEEE Trans Neural Netw Learn Syst* 2025;36(3):4713–23.

[72] Li C, Zhang T, Zhou Z, Zhao B, Zhang P, Qi X. Reinforcement Learning for Robot Assisted Live Ultrasound Examination. *Electronics* 2025;14(18):3709.

[73] Jiang H, Zhao A, Yang Q, Yan X, Wang T, Wang Y, et al. Towards expert-level autonomous carotid ultrasonography with large-scale learning-based robotic system. *Nat Commun* 2025;16(1):7893.

[74] Li K, Li A, Xu Y, Xiong H, Meng MQH. RL-TEE: Autonomous Probe Guidance for Transesophageal Echocardiography Based on Attention-Augmented Deep Reinforcement Learning. *IEEE Transact Autom Sci Eng* 2024;21(2):1526–38.

[75] Yue Y, Wang Y, Jiang H, Liu P, Song S, Huang G. EchoWorld: Learning motion-aware world models for echocardiography probe guidance. *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 25993−26003.

[76] Mylonas GP, Giataganas P, Chaudery M, Vitiello V, Darzi A, Yang G. Autonomous eFAST ultrasound scanning by a Robotic Manipulator using Learning from Demonstrations. *2013 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)* 2013; p. 3251–6.

[77] Sun D, Cappellari A, Lan B, Abayazid M, Stramigioli S, Niu K. Automatic Robotic Ultrasound for Musculoskeletal Applications: A Comprehensive Framework. *TECHNOLOGIES* 2025;13(2):70.

[78] Frederiksen BA, Schousboe M, Terslev L, Iversen N, Lindegaard H, Savarimuthu TR, et al. Ultrasound joint examination by an autonomous robot versus by a rheumatologist: from a patient perspective. *Adv Rheumatol* 2022;62(1):30.

[79] Narang A, Bae R, Hong H, Thomas Y, Surette S, Cadieu C, et al. Utility of a Deep-Learning Algorithm to Guide Novices to Acquire Echocardiograms for Limited Diagnostic Use. *JAMA Cardiol* 2021;6(6):624–32.

[80] Su K, Liu J, Ren X, Hio Y, Du G, Zhao W, et al. A fully autonomous robotic ultrasound system for thyroid scanning. *Nat Commun* 2024;15(1):4004.

[81] Shin HJ, Kim HN, Cha JH. Current status of automated breast ultrasonography. *Ultrasonography* 2015;34(3):165–72.

[82] Bene IB, Ciurea AI, Ciortea CA, Dudea SM. Pros and Cons for Automated Breast Ultrasound (ABUS): A Narrative Review. *J Personalized Med* 2021;11(8):703.

[83] Huang Y, Xiao W, Wang C, Liu H, Huang R, Sun Z. Towards Fully Autonomous Ultrasound Scanning Robot With Imitation Learning Based on Clinical Protocols. *IEEE Robot Automat Lett* 2021;6(2):3671–8.

[84] Yamauchi Y, Shida Y, Kumagai S, Iwata I. Identification and Avoidance of Multiple Reflections and Posterior Echo Enhancement using Robotic Echocardiography. *2024 IEEE International Conference on Advanced Intelligent Mechatronics, AIM 2024;* 2024, p. 404–9.

[85] Zakeri E, Spilkin A, Elmekki H, Zanuttini A, Kadem L, Bentahar J, et al. AI-Powered Robust Interaction Force Control of a Cardiac Ultrasound Robotic System. *IEEE Transact Industrial Elect* 2025;72(4):3972–83.

[86] Rivera SC, Liu X, Chan AW, Denniston AK, Calvert MJ. Guidelines for clinical trial protocols for interventions involving artificial intelligence: the SPIRIT-AI Extension. *BMJ* 2020;370:m3210.

[87] Cruz RS, Liu X, Chan AW, Denniston AK, Calvert MJ. Guidelines for clinical trial protocols for interventions involving artificial intelligence: the SPIRIT-AI extension. *Lancet Digit Health* 2020;2(10):e549–60.

[88] Cruz RS, Liu X, Chan AW, Denniston AK, Calvert MJ. Guidelines for clinical trial protocols for interventions involving artificial intelligence: the SPIRIT-AI extension. *Nat Med* 2020;26(9):1351–63.

[89] Liu X, Cruz RS, Moher D, Calvert MJ, Denniston AK. Reporting guidelines for clinical trial reports for interventions involving artificial intelligence: the CONSORT-AI extension. *Lancet Digit Health* 2020;2(10):e537–48.

[90] Liu X, Cruz RS, Moher D, Calvert MJ, Denniston AK. Reporting guidelines for clinical trial reports for interventions involving artificial intelligence: the CONSORT-AI extension. *Nat Med* 2020;26(9):1364–74.

[91] Vasey B, Nagendran M, Campbell B, Clifton DA, Collins GS, Denxxxas S, et al. Reporting guideline for the early-stage clinical evaluation of decision support systems driven by artificial intelligence: DECIDE-AI. *Nat Med* 2022;28(5):924–33.

[92] Vasey B, Nagendran M, Campbell B, Clifton DA, Collins GS, Denxxxas S, et al. Reporting guideline for the early-stage clinical evaluation of decision support systems driven by artificial intelligence: DECIDE-AI. *BMJ* 2022;377:e070904.

[93] von Haxthausen F, Böttger S, Wulff D, Hagenah J, García-Vázquez V, Ipsen S. Medical Robotics for Ultrasound Imaging: Current Systems and Future Trends. *Current Robotics Reports* 2020;1(2):55–71.

[94] Zhou Z, Siddiquee MMR, Tajbakhsh N, Liang J. UNet plus plus: Redesigning Skip Connections to Exploit Multiscale Features in Image Segmentation. *IEEE Transact Med Imag* 2020;39(6):1856–67.

[95] Khened M, Kollerathu VA, Krishnamurthi G. Fully convolutional multi-scale residual DenseNets for cardiac segmentation and automated cardiac diagnosis using ensemble of classifiers. *Med Image Analysis* 2019;51:21–45.

[96] Maih V, Kavukcuoglu K, Silver D, Rusu AA, Veness J, Bellemare MG, et al. Human-level control through deep reinforcement learning. *Nature* 2015;518(7540):529–33.

[97] Mathiassen K, Fjellin JE, Glette K, Hol PK, Elle OJ. An Ultrasound Robotic System Using the Commercial Robot UR5. *Frontiers in Robotics and AI* 2016;3:00001.

[98] Monsky WL, James RC, Unni KA, Seslar SP. Remote and Telerobotic Ultrasound Imaging. *Methodist Debakey Cardiovasc J* 2025;21(5):60–70.

[99] Adams SJ, Burbridge B, Obaid H, Stoneham G, Babyn P, Mendez I. Telerobotic Sonography for Remote Diagnostic Imaging: Narrative Review of Current Developments and Clinical Applications. *J Ultrasound Med* 2021;40(7):1287–306.

[100] Rosner A, Barbosa D, Aarsaether E, Kjonas D, Schirmer H, D'Hooge J. The influence of frame rate on two-dimensional speckle-tracking strain measurements: a study on silico-simulated models and images recorded in patients. *Eur Heart J - Cardiovasc Imaging* 2015;16(10):1137–47.

[101] Negoita M, Zolgharni M, Dadkho E, Pernigo M, Mielewczik M, Cole GD, et al. Frame rate required for speckle tracking echocardiography: A quantitative clinical study with open-source, vendor-independent software. *Int J Cardiol* 2018;218:31–6.

[102] Rojo-Alvarez JL, Bermejo J, Juarez-Caballero VM, Yotti R, Cortina C, Garcia-Fernandez MA, et al. Support vector analysis of color-Doppler images: a new approach for estimating indices of left ventricular function. *IEEE Trans Med Imaging* 2006;25(8):1037–43.

[103] Comak E, Arslan A, Turkoglu I. A decision support system based on support vector machines for diagnosis of the heart valve diseases. *Comput Biol Med* 2007;37(1):21–7.

[104] Berikol GB, Yildiz O, Ozcan IT. Diagnosis of Acute Coronary Syndrome with a Support Vector Machine. *J Med Syst* 2016;40(4):84.

[105] Samad MD, Ulloa A, Wehner GJ, Jing L, Hartzel D, Good CW, et al. Predicting Survival From Large Echocardiography and Electronic Health Record Datasets: Optimization With Machine Learning. *JACC Cardiovasc Imaging* 2019;12(4):681–9.

[106] Berchialla P, Foltran F, Bigi R, Gregori D. Integrating stress-related ventricular functional and angiographic data in preventive cardiology: a unified approach implementing a Bayesian network. *J Eval Clin Pract* 2012;18(3):637–43.

[107] Madani A, Arnaout R, Mofrad M, Arnaout R. Fast and accurate view classification of echocardiograms using deep learning. *NPJ Digit Med* 2018;1:6.

[108] Naser JA, Lee E, Pislaru S, Tsaban G, Malins JG, Jackson J, et al. Artificial intelligence-based classification of echocardiographic views. *Eur Heart J Digit Health* 2024;5(3):260–9.

[109] Yu L, Guo Y, Wang Y, Yu J, Chen P. Segmentation of Fetal Left Ventricle in Echocardiographic Sequences Based on Dynamic Convolutional Neural Networks. *IEEE Trans Biomed Eng* 2017;64(8):1886–95.

[110] Ginsberg T, Tal R, Tsang M, Macdonald C, Dezaki FT, van der Kuur J, et al. Deep Video Networks for Automatic Assessment of Aortic Stenosis in Echocardiography. *Simplifying Med Ultrasound* 2021;12967:202–10.

[111] Holste G, Oikonomou EK, Mortazavi BJ, Coppi A, Faridi KF, Miller EJ, et al. Severe aortic stenosis detection by deep learning applied to echocardiography. *Eur Heart J* 2023;44(45):4592–604.

[112] Cheng J, Boeh PRJ, Holman RFH, Brakenhoff TB, Bruggemans EF, van der Geest RJ, et al. Revealing Unforeseen Diagnostic Image Features With Deep Learning by Detecting Cardiovascular Diseases From Apical 4-Chamber Ultrasounds. *J Am Heart Assoc* 2022;11(16):e025100.

[113] Vrudhula A, Duffy G, Vukadinovic M, Liang D, Cheng S, Ouyang D. High-Throughput Deep Learning Detection of Mitral Regurgitation. *Circulation* 2024;150(12):923–33.

[114] Deepika S, Jaisankar N. Enhanced Heart Disease Classification Using Dual Attention Mechanisms and 3D-Echo Fusion Algorithm in Echocardiogram Videos. *IEEE Access* 2025;13:1609–20.

[115] Arafati A, Morisawa D, Avendi MR, Amini MR, Assadi RA, Jafarkhani H, et al. Generalizable fully automated multi-label segmentation of four-chamber view echocardiograms based on deep convolutional adversarial networks. *J R Soc Interface* 2020;17(169):20200267.

[116] Dong S, Luo G, Wang K, Cao S, Li Q, Zhang H. A Combined Fully Convolutional Networks and Deformable Model for Automatic Left Ventricle Segmentation Based on 3D Echocardiography. *BioMed Res Int* 2018;2018:1–16.

[117] Lei F, Fu Y, Roper J, Higgins K, Bradley JD, Curran WJ, et al. Echocardiographic image multi-structure segmentation using Cardiac-SegNet. *Med Phys* 2021;48(5):2426–37.

[118] Huang M, Wang C, Chiang J, Liu P, Tsai W. Automated Recognition of Regional Wall Motion Abnormalities Through Deep Neural Network Interpretation of Transthoracic Echocardiography. *Circulation* 2020;142(16):1510–20.

[119] Liu F, Wang K, Liu D, Yang X, Tian J. Deep pyramid local attention neural network for cardiac structure segmentation in two-dimensional echocardiography. *Med Image Analysis* 2021;67:101873.

[120] Ouyang D, He B, Ghorbani A, Yuan N, Ebinger J, Langlotz CP, et al. Video-based AI for beat-to-beat assessment of cardiac function. *Nature* 2020;580(7802):252–6.

[121] Batool S, Taj IA, Ghafoor M. Ejection Fraction Estimation from Echocardiograms Using Optimal Left Ventricle Feature Extraction Based on Clinical Methods. *Diagnostics (Basel)* 2023;13(13):2262.

[122] Shoaib MA, Lai KW, Chuah JH, Hum YC, Ali R, Dhanalakshmi S, et al. Comparative studies of deep learning segmentation models for left ventricle segmentation. *Front Public Health* 2022;10:981019.

[123] Nurmaini S, Rachmatullah MN, Sapitri AI, Darmawahyuni A, Jovandy A, Firdaus F, et al. Accurate Detection of Septal Defects With Fetal Ultrasonography Images Using Deep Learning-Based Multiclass Instance Segmentation. *IEEE Access* 2020;8:196160–74.

[124] Leclerc S, Smistad E, Pedrosa J, Ostvik A, Cervenansky F, Espinosa F, et al. Deep Learning for Segmentation Using an Open Large-Scale Dataset in 2D Echocardiography. *IEEE Trans Med Imaging* 2019;38(9):2198–210.

[125] Muraki R, Teramoto A, Sugimoto K, Sugimoto K, Yamada A, Watanabe K. Automated detection scheme for acute myocardial infarction using convolutional neural network and long short-term memory. *PLoS One* 2022;17(2):e0264002.

[126] Ahmadi N, Tsang MY, Gu AN, Tsang T, Abolmaesumi P. Transformer-based Spatio-Temporal Analysis for Classification of Aortic Stenosis Severity From Echocardiography Cine Series. *IEEE Transact Med Imag* 2024;43(1):366–76.

[127] Holste G, Oikonomou EK, Tokodi M, Kovacs A, Wang Z, Khera R. Complete AI-Enabled Echocardiography Interpretation With Multitask Deep Learning. *JAMA* 2025;334(21):1954–5.

[128] Duong SQ, Dominy CL, Argent J, Singh S, Croft L, Zaidi AN, et al. Ensemble Modeling of Multimodal Electrocardiogram and Echocardiogram Data Improves Quantitative Assessment of Right Ventricular Function. *JACC: Advances* 2024;3(9):101186.

[129] Soto JT, Hughes JWeston, Sanchez PA, Perez M, Ouyang D, Ashley EA. Multimodal deep learning enhances diagnostic precision in left ventricular hypertrophy. *European Heart Journal - Digital Health* 2022;3(3):380–9.

[130] Madani A, Ong JR, Tirrenval A, Mofrad MRK. Deep echocardiography: data-efficient supervised and semi - supervised deep learning towards automated diagnosis of cardiac disease. *NPJ Digital Med* 2018;1:59.

[131] Wang Y, Chen W, Tang T, Xie W, Jiang Y, Zhang H, et al. Cardiac Segmentation Method Based on Domain Knowledge. *Ultrasonic Imaging* 2022;44(2):105–17.

[132] Gao J, Bu B, Shen W, Feng T. Towards robust multimodal ultrasound image diagnosis for liver tumor diagnosis: A generative approach to modality missingness. *Comp Methods Prog Biomed* 2025;265:108620.

[133] Akerman AP, Porumb M, Scott CG, Beqiri A, Chartsias A, Ryu AJ, et al. Automated Echocardiographic Detection of Heart Failure With Preserved Ejection Fraction Using Artificial Intelligence. *JACC Adv* 2023;2(6):100452.

[134] Song K, Feng Z, Chen D. A survey on deep learning in medical ultrasound imaging. *Front Phys* 2024;12:1369325.

[135] Smistad E, Ostvik A, Salte IM, Melichova D, Nguyen TM, Haugaa K, et al. Real-Time Automatic Ejection Fraction and Foreshortening Detection Using Deep Learning. *IEEE Trans Ultrason Ferroelectr Freq Control* 2020;67(12):2595–604.

[136] Peng S, Liu Y, Lv W, Liu L, Zhou Q, Yang H, et al. Deep learning-based artificial intelligence model to assist thyroid nodule diagnosis and management: a multicentre diagnostic study. *Lancet Digital Health* 2021;3(4):E250–9.

[137] Olaisen S, Smistad E, Espeland T, Hu J, Pasdeloup D, Ostvik A, et al. Automated measurements of left ventricular volumes and ejection fraction by artificial intelligence: clinical validation in real time and large databases. *Eur Heart J Cardiovasc Imaging* 2024;25(3):383–95.

[138] He B, Kwan AC, Cho JH, Yuan N, Pollick C, Shiota T, et al. Blinded, randomized trial of sonographer versus AI cardiac function assessment. *Nature* 2023;616(7957):520–4.

[139] Vrudhula A, Vukadinovic M, Haeffele C, Kwan AC, Berman D, Liang D, et al. Automated Deep Learning Phenotyping of Tricuspid Regurgitation in Echocardiography. *JAMA Cardiology* 2025;10(6):595.

[140] Duffy G, Cheng PP, Yuan N, He B, Kwan AC, Shun-Shin MJ, et al. High-Throughput Precision Phenotyping of Left Ventricular Hypertrophy With Cardiovascular Deep Learning. *JAMA Cardiol* 2022;7(4):386–95.

[141] Slivnick JA, Hawkes W, Oliveira J, Woodward G, Akerman A, Gomez A, et al. Cardiac amyloidosis detection from a single echocardiographic video clip: a novel artificial intelligence-based screening tool. *European Heart Journal* 2025;ehaf383.

[142] Dian S, Liu L, Chen Y, Yang L, Zhang Y, Wang S, et al. A 5G-powered robot-assisted teleultrasound diagnostic system in an intensive care unit. *Critical Care* 2021;25(1):134.

[143] Mustafa ASbin, et al. Development of robotic system for autonomous liver screening using ultrasound scanning device. *2013 IEEE International Conference on Robotics and Biomimetics (ROBIO),* 2013, p. 804–9. doi: 10.1109/ROBIO.2013.6739561.

[144] Lee C, Truong T, Li P. Automated Conformal Ultrasound Scanning for Breast Screening. *J Med Biol Eng* 2018;38(1):116–28.

[145] Graumann C, Fuerst B, Hennersperger C, Bork F, Navab N. Robotic Ultrasound Trajectory Planning for Volume of Interest Coverage. *2016 IEEE International Conference on Robotics and Automation (ICRA)*, 2016, p. 736–41.

[146] Kaminski J, Rafatzand K, Zhang HK. Feasibility of Robot-Assisted Ultrasound Imaging with Force Feedback for Assessment of Thyroid Nodules. *Medical Imaging 2020: Image-Guided Procedures Robotic Interventions, and Modeling* 2020;11315 1131510.

[147] Nakadate R, Solis J, Takanishi A, Sugawara M, Niki K, Minagawa A, et al. Development of the Ultrasound Probe Holding Robot WTA-1RII and an Automated Scanning Algorithm based on Ultrasound Image Feedback. *Romansy 18: Robot Design Dynamics Cntrl* 2010;524:359–66.

[148] Nadeau C, Krupa A, Petr J, Barillot C. Moments-Based Ultrasound Visual Servoing: From a Mono - to Multiplane Approach. *IEEE Transact Robot* 2016;32(6):1558–64.

[149] Kim YJ, Seo JH, Kim HR, Kim RG. Development of a control algorithm for the ultrasound scanning robot (NCCUSR) using ultrasound image and force feedback. *Int J Med Robot Comput Assist Surg* 2017;13(2):e1734.

[150] Huang Q, Wu B, Lan J, Li X. Fully Automatic Three-Dimensional Ultrasound Imaging Based on Conventional B-Scan. *IEEE Transact Biomed Circuits Systems* 2018;12(2):426–36.

[151] Meng B, Liu J, Cao L. Robotic Ultrasound Scanning for Deep Venous Thrombosis Detection Using RGB-D Sensor. *2015 IEEE International Conference on Information, Automation, and Intelligent Systems (CYBER);* 2015. p. 482–6.

[152] Yao J, Huang Q, Li X. A Three-Dimensional Quasi-static Ultrasound Strain Imaging System Using A 6-DoF Robotic Arm. *2019 IEEE 4th International Conference on Advanced Robotics and Mechatronics (ICARM 2019);* 2019. p. 238–43.

[153] Chen T, Xia M, Huang Y, Jiao J, Wang Y. Cross-Domain Echocardiography Segmentation with Multi-Space Joint Adaptation. *Sensors (Basel)* 2023;23(3):1643.

[154] Yang J, Ding X, Zheng Z, Xu X, Li X. GraphEcho: Graph-Driven Unsupervised Domain Adaptation for Echocardiogram Video Segmentation. *2023 IEEE/CVF International Conference on Computer Vision (ICCV 2023);* 2023. p. 11844–53.

[155] Cui X, Wang B, Jiang S, Liu Z, Xu H, Cui L, et al. Unified bi-encoder bispace-discriminator disentanglement for cross-domain echocardiography segmentation. *303 Knowledge-Based Syst* 2024;112394.

[156] Ahmad W, Ali H, Shaz Z, Azmat S. A new generative adversarial network for medical images super resolution. *Sci Rep* 2022;12(1):1731.

[157] Chen R, Li D, Zhu F, Yan X, Wang H, Guan C, et al. Advanced Techniques in Dynamic Cardiac Ultrasound Imaging for Assessing Left Ventricular Function in Heart Failure Patients. *Traitement Du Signal* 2024;41(2):801–10.

[158] Hennersperger C, Fuerst B, Virga S, Zettinig O, Frisch B, Neff T, et al. Towards MRI-Based Autonomous Robotic US Acquisitions: A First Feasibility Study. *IEEE Transact Med Imaging* 2017;36(2):538–48.

[159] Tsai RY, Lenz RK. A new technique for fully autonomous and efficient 3D robotics hand/eye calibration. *IEEE transact robot automat* 1989;5(3):345–58.

[160] von Haxthausen F, Hagenah J, Kaschwich M, Kleemann M, García-Vázquez V, Ernst F. Robotized ultrasound imaging of the peripheral arteries – a phantom study. *Curr Direct Biomed Eng* 2020;6(1):20200033.
