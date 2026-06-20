# Logan Kaising – PhD Qualifier – 6/10/26

**Committee:** Noshir Langrana, Noelle Stiles, Mark Pierce

## Feedback on Qualifier Written Proposal and Presentation

Please use simple language to write this proposal. This is a biomedical engineering qualifier. Please stay in our domain to describe your work.

Primary focus should be on benchmark technical questions/issues regarding control theory, signal latency, and physical safety of closing the loop on a human subject.

How to define predictability of AI/machine learning model in a closed-loop system. The models output classifications or confidence scores that are notoriously non-linear, discontinuous, and prone to unexplainable "jumps." What are the thought processes?

Between robotic arm and image model identify the engineering bottleneck: runtime perception-control integration within the moving human chest. A thick chest wall or high body mass index (BMI) will cause severe acoustic attenuation. How to prevent the robot from overshooting the optimal acoustic window and hurting the patient? How will the robot distinguish between a drop in image quality caused by moving off the window versus a drop caused by a sudden loss of ultrasound gel (acoustic coupling)?

Any recommendations on specific adaptive control law will you use to handle the unknown and changing stiffness (compliance) of different human chest walls. If you press harder to get a better image, you change the compliance and contour of the chest wall, which shifts the optimal pose. They are highly coupled, non-linear variables. How to decouple and/or couple compliance and applied force?

Possibly, ultrasound, Hybrid Force/Motion control system, you control normal force to the chest wall (to maintain acoustic coupling safety) while using the image-derived signal to control pose/velocity along the tangent planes to find the acoustic window.

Possibly, can you briefly state on the kinematics of your robotic arm, the force-sensor integration, and the derivative-free optimization algorithm on a static phantom.

---

The robotic arm algorithm and implementation are not well defined and should be further developed. In particular the differences in surface elasticity and firmness across the chest, ribs and intercostal spaces was not considered in the force algorithm development. In addition, the use of variable force and probe angle to improve images was also not motivated well.

In the problem statement it is unclear whether the robotic arm approach is the most financially efficient way to solve the challenge of a decreased operator population. Is there another imaging modality that costs the same amount as this research, is already available, and would provide better images? Is there a long term benefit to the development this technology even if there is a higher short term cost?

The writing in the proposal is dense and jargon heavy. Acronyms and shortened phrases for complex methodologies make it difficult to understand without reading the full proposal.

Databases are used for the initial testing of the algorithm but non-uniformity in ultrasound devices as well as operators was not considered. In addition, the image quality rating may not be included in all databases, and a procedure for generating quality assessments for that data was not proposed.

A better description of the role of the human operator with the proposed semi-automatic system would improve the argument for the efficiency provided by this system. In addition, it would be helpful to have a discussion of the cost and benefits of a semi-automated system vs fully-automated system.

---

Model your proposal off the examples provided in the graduate writing course. It’s OK to use AI but make sure the final proposal is in your words and your style. This is important to convince the readers that you know what you’re talking about.

Use figures / graphics to help explain concepts or prior work. Refer to each from the appropriate place in the text. It’s fine to use portions of figures from journal papers, just acknowledge (cite) the source. Label the figures as needed and add a caption that explains the figure to a person who has not necessarily read the main document. The background section may show some prior work in the field, the methods section may show some existing prototype or setup diagram. Try to prioritize real pictures or your own designs – AI generated figures with cool-looking icons can turn out rather sterile.

Demonstrate solid technical knowledge where it relates to the proposed work. E.g. if you’re going to use a CNN in aim 1, don’t feel like it’s “too complicated” to explain how this will be done. Use it as an opportunity to demonstrate that you understand the key points in deploying a CNN in this context. I.e. data (training and validation sets, how to best organize / split?), pre-processing requirements (how to handle images from different sources / instruments? Augmentation?), model design (e.g. pick one that’s known to be good with image data, like one of the ResNet models), model training (show that you understand transfer learning), etc. No need in a proposal to go as deep as e.g. hyperparameter tuning, but if a component is crucial to an aim (like the CNN) then it’s good to go into the basic technical detail.

Similar for the robotic integration aim, what are the basic elements of feedback control and how will your image-based signal drive adjustments in the (eight?) free parameters from the arm position / orientation and force?

Try to identify when a topic or term is common enough to be understood by a general engineering audience (e.g. “closed-loop control”) and when it’s a more specialized term that needs to be explained or defined first for most readers (e.g. “pose-response envelope”). Related to an earlier comment, try to simplify some of the language, shorten some sentences, to avoid your intended message being missed by the reader.

Try to define target metrics for the research, where possible. E.g. you have a table with metrics like latency, stability,... which is good. But values for these should be driven by the intended use of the technology. E.g. the image resolution metric would be determined by the smallest relevant anatomical detail. Quantify these metrics to the extent possible, define acceptable ranges, use the literature to help you get to sensible values.

Get another graduate student to read your proposal (or at least the specific aims page). Listen to their feedback and think about how to revise your proposal to address their comments.
