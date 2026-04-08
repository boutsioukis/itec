const riskAnalysisQuestions = [
  {
    id: "ra_1",
    module: "Risk Analysis",
    topic: "Key Definitions",
    question: "Which of the following best defines a risk bearer (also called risk-exposed)?",
    options: {
      a: "A person who profits from the risk being taken, such as a shareholder",
      b: "A person who can control or manage the risk source directly",
      c: "A person or entity that runs the risk, directly or indirectly",
      d: "A person who identifies, calculates, and assesses risks professionally"
    },
    answer: "c",
    explanation: "Risk bearers (or risk-exposed) are those who run the risk — such as residents near a fireworks depot. Option (a) describes risk beneficiaries. Option (b) describes risk owners / risk decision-makers. Option (d) describes risk analysts."
  },
  {
    id: "ra_2",
    module: "Risk Analysis",
    topic: "Key Definitions",
    question: "The basic definition of risk in quantitative risk analysis is:",
    options: {
      a: "The probability that a hazardous event will occur within one year",
      b: "Probability of occurrence multiplied by the magnitude or severity of harm",
      c: "The frequency of accidents at a given location times the number of people present",
      d: "The severity of harm divided by the number of risk bearers exposed"
    },
    answer: "b",
    explanation: "The reader states explicitly: Risk = probability of occurrence × (magnitude / severity of) harm. This is the foundation of quantitative risk analysis."
  },
  {
    id: "ra_3",
    module: "Risk Analysis",
    topic: "Key Definitions",
    question: "A new deep-sea mineral extraction technology is being proposed. There is no historical data on leak frequencies, experts disagree by several orders of magnitude, and the technology has never been deployed before. The probability of a major environmental spill is best classified as:",
    options: {
      a: "A hazard",
      b: "A tolerable risk",
      c: "An uncertainty",
      d: "A group risk"
    },
    answer: "c",
    explanation: "When the probability cannot be quantified — no reliable data exists, no comparable systems exist, and experts cannot agree — the event should be treated as an uncertainty rather than a risk. This matches the reader's three rules of thumb: the event does not occur repeatedly, reliable data are not available, and experts do not agree on the probability."
  },
  {
    id: "ra_4",
    module: "Risk Analysis",
    topic: "Key Definitions",
    question: "A chemical plant near a residential area is the risk source for local residents. Which of the following correctly identifies what the term \"risk source\" means?",
    options: {
      a: "The type of harm (e.g., chemical burns) that residents may suffer",
      b: "The residents themselves, who bear the risk of being harmed",
      c: "The system or its features that may lead to harmful effects",
      d: "The government agency that sets safety regulations for the plant"
    },
    answer: "c",
    explanation: "A risk source is the system (or features of it) that might cause harmful effects. The type of harm is the risk type. Residents are risk bearers. The government agency is neither — it may be a risk decision-maker."
  },
  {
    id: "ra_5",
    module: "Risk Analysis",
    topic: "Key Definitions",
    question: "In the Enschede fireworks disaster, SE Fireworks met all governmental safety regulations. Which role best describes the Dutch government ministry that set those regulations?",
    options: {
      a: "Risk bearer (exposed to the hazard)",
      b: "Risk beneficiary (profits from operations)",
      c: "Risk analyst (assesses the hazard levels)",
      d: "Risk owner / risk decision-maker"
    },
    answer: "d",
    explanation: "Risk owners (or risk decision-makers) are those who can control or manage the risk source. The ministry set the regulations that governed the storage facility, giving them authority to manage the risk. Residents were risk bearers. The company profiting from operations could be considered a risk beneficiary."
  },
  {
    id: "ra_6",
    module: "Risk Analysis",
    topic: "Key Definitions",
    question: "According to the reader, which of the following is NOT a rule of thumb for treating an event as a risk (as opposed to an uncertainty)?",
    options: {
      a: "The event occurs repeatedly, such as seasonal outbreaks of a disease",
      b: "Reliable data are available on the frequency",
      c: "Experts agree on at least the order of magnitude of the probability",
      d: "The potential harm would be extremely large if the event occurred"
    },
    answer: "d",
    explanation: "The magnitude of potential harm is not one of the three rules of thumb for classifying something as a risk. The reader's three criteria are: repeated occurrence, available reliable frequency data, and expert agreement on probability. Events with large potential harm that fail the other criteria should still be treated as uncertainties — though the reader notes they should not be ignored."
  },
  {
    id: "ra_7",
    module: "Risk Analysis",
    topic: "Key Definitions",
    question: "Risk analysts at a consultancy firm are hired by a chemical company to assess risks to nearby residents. Which statement about the analysts' role is most accurate according to the reader?",
    options: {
      a: "Risk analysts are typically also risk owners, as they must implement their own recommendations",
      b: "Risk analysts identify, calculate, and assess risks, but the decisions about what to do are taken by others",
      c: "Risk analysts are always risk bearers, because their work directly exposes them to the same hazards they assess",
      d: "Risk analysts must obtain informed consent from risk bearers before beginning an analysis"
    },
    answer: "b",
    explanation: "The reader is explicit: risk analysts \"identify, calculate, and assess risks\" and \"work for risk decision-makers, who need to know whether and how to manage risks.\" The decisions themselves are left to risk owners. Analysts are not typically risk owners or bearers in this scenario."
  },
  {
    id: "ra_8",
    module: "Risk Analysis",
    topic: "Risk Matrix",
    question: "A 5×5 risk matrix uses the numbers 1–5 on both the probability axis and the severity axis, with labels such as \"Rare,\" \"Unlikely,\" \"Possible,\" \"Probable,\" and \"Almost Certain.\" A risk analyst multiplies the scores to get a priority number. What is the fundamental problem with this approach?",
    options: {
      a: "A 5×5 matrix is too large; only 3×3 matrices give reliable results",
      b: "The scales are ordinal, so multiplication of the ranks is meaningless",
      c: "Frequency and severity should be added, not multiplied, to give valid scores",
      d: "The matrix can only be used for health risks, not environmental or financial risks"
    },
    answer: "b",
    explanation: "The reader explicitly states: \"Because the scales are ordinal, multiplication is meaningless.\" Number labels are merely ordered labels (ordinal), not measurements on interval or ratio scales. A \"Probable\" event does not happen twice as often as an \"Unlikely\" one. This is a fundamental pitfall of risk matrices."
  },
  {
    id: "ra_9",
    module: "Risk Analysis",
    topic: "Risk Matrix",
    question: "In a colour-coded 5×5 risk matrix, what does a yellow or orange cell typically indicate?",
    options: {
      a: "The risk is broadly acceptable and no action is needed, similar to the green zone",
      b: "The risk is unacceptable and the facility must be shut down immediately pending redesign",
      c: "The risk is in need of further inspection or mitigation; it is not yet ALARP",
      d: "The risk cannot be justified under any circumstances and must be eliminated at any cost"
    },
    answer: "c",
    explanation: "According to the reader's colour-coding convention: Red = Unacceptable, Green = Acceptable, Yellow/Orange = In need of further inspection or mitigation / Not yet ALARP. These are the three categories shown in the matrix colour scheme."
  },
  {
    id: "ra_10",
    module: "Risk Analysis",
    topic: "Risk Matrix",
    question: "A risk matrix is most appropriately used in which of the following situations?",
    options: {
      a: "When precise probability values are available for all hazardous events from reliable databases",
      b: "When regulations require a full quantitative risk analysis for a chemical plant near residents",
      c: "When there is a clear lack of data or when the priority is to flag sources that are clearly too large",
      d: "When FN curves need to be plotted on a Farmer diagram to compare them against national criterion lines"
    },
    answer: "c",
    explanation: "The reader states risk matrices are appropriate \"when there is a clear lack of data and/or benchmark system\" or \"when the priority is to identify any sources of risk that are clearly too large.\" They are a qualitative or semi-quantitative tool, not a substitute for full QRA when precise values are needed."
  },
  {
    id: "ra_11",
    module: "Risk Analysis",
    topic: "Risk Matrix",
    question: "Consider two risks in a 5×5 risk matrix with numerical labels 1–5: Risk X: Severity = 4 (Major), Likelihood = 3 (Possible) → score = 12; Risk Y: Severity = 2 (Minor), Likelihood = 5 (Almost Certain) → score = 10. A colleague argues that Risk X should be prioritised because it scores higher. What is the correct response?",
    options: {
      a: "The colleague is right; higher numerical scores always indicate higher priority",
      b: "Risk Y should always be prioritised because high-likelihood events are more important",
      c: "The numerical scores are meaningless for prioritisation; both risks deserve independent investigation",
      d: "The matrix should be converted to an FN curve before any prioritisation is done"
    },
    answer: "c",
    explanation: "The reader uses exactly this type of example: \"In practice, you should never prioritize one over the other: both are worth investigating in further detail.\" The reader explicitly says \"Never use number-labels to draw this kind of conclusion\" because the scales are ordinal. A \"Catastrophic + Unlikely\" risk must not be ranked below a \"Moderate + Probable\" risk based on multiplication."
  },
  {
    id: "ra_12",
    module: "Risk Analysis",
    topic: "Risk Matrix",
    question: "The ranks on both axes of a risk matrix are described in the reader as being on what type of scale?",
    options: {
      a: "Ratio scale",
      b: "Interval scale",
      c: "Ordinal scale",
      d: "Nominal scale"
    },
    answer: "c",
    explanation: "The reader explicitly states the severity levels are \"ordinal scales rather than interval or ratio scales.\" The numbers are \"mere labels\" — they indicate order but do not support arithmetic operations like multiplication or subtraction."
  },
  {
    id: "ra_13",
    module: "Risk Analysis",
    topic: "ALARP",
    question: "ALARP stands for \"As Low As Reasonably Practicable.\" According to the reader, a risk is classified as tolerable (rather than acceptable) if:",
    options: {
      a: "The risk exceeds all relevant national standards for both individual and group risk simultaneously",
      b: "Further risk-reducing measures would cost more than the benefits they would bring",
      c: "The probability of the hazardous event is below 10⁻⁶ per year",
      d: "The risk is in the broadly acceptable (green) zone of an ALARP diagram"
    },
    answer: "b",
    explanation: "The reader defines ALARP precisely: \"A risk is only tolerable rather than acceptable if the benefits of any further risk-reducing measures would outweigh the costs. As soon as any further measures have more costs than benefits, the risk is called 'ALARP'.\" A tolerable risk is not acceptable — it still requires checking whether further reductions are cost-effective."
  },
  {
    id: "ra_14",
    module: "Risk Analysis",
    topic: "ALARP",
    question: "In the ALARP \"carrot diagram\" (as described in the reader), which zone is at the top of the diagram?",
    options: {
      a: "Broadly acceptable risk — no action required, as the risk is negligible",
      b: "Tolerable risk — risk reduction is required if and only if found reasonably practicable",
      c: "Intolerable risk — cannot be justified except in extraordinary circumstances",
      d: "ALARP zone — cost-benefit analysis should be applied to all measures"
    },
    answer: "c",
    explanation: "In the carrot diagram (inverted triangle), the top (widest) zone is Intolerable Risk — \"Risk cannot be justified except in extraordinary circumstances.\" The middle is Tolerable Risk (the ALARP zone), and the bottom (narrowest) is Broadly Acceptable Risk."
  },
  {
    id: "ra_15",
    module: "Risk Analysis",
    topic: "ALARP",
    question: "The broadly accepted standard for individual risk for involuntary risk bearers (e.g., residents near a hazardous facility) is:",
    options: {
      a: "IR ≤ 1 × 10⁻⁴ per year",
      b: "IR ≤ 1 × 10⁻⁵ per year",
      c: "IR ≤ 1 × 10⁻⁶ per year",
      d: "IR ≤ 1 × 10⁻³ per year"
    },
    answer: "c",
    explanation: "The reader states: \"A broadly used standard for individual risk is: IRx ≤ 1×10⁻⁶\" per year. This applies to ordinary civilians who are involuntarily exposed. The 10⁻⁴ standard applies to voluntary risks at hazardous facilities (e.g., workers at a chemical plant)."
  },
  {
    id: "ra_16",
    module: "Risk Analysis",
    topic: "ALARP",
    question: "A rock-climbing facility is found to have individual risk levels at some locations that exceed the 1×10⁻⁶ per year standard. Should these locations automatically be classified as unacceptable?",
    options: {
      a: "Yes, because IR > 10⁻⁶ always means unacceptable risk regardless of context or voluntary choice",
      b: "No, because the 10⁻⁶ standard only applies to involuntary risks; climbers voluntarily accept higher risks",
      c: "No, because the ALARP principle overrides all individual risk standards whenever reduction is impractical",
      d: "Yes, because rock climbing is an engineered facility and the 10⁻⁶ standard always applies to it"
    },
    answer: "b",
    explanation: "The reader explains that the 10⁻⁶ standard \"applies to 'ordinary' civilians who are exposed to involuntary risks.\" For voluntary risks like rock climbing and bungee jumping, \"even higher individual risks may be considered tolerable\" because those exposed are also beneficiaries who choose to take the risk."
  },
  {
    id: "ra_17",
    module: "Risk Analysis",
    topic: "ALARP",
    question: "Individual risk (IR) is defined in the reader as:",
    options: {
      a: "The total expected number of casualties per year from a hazardous installation, summed over all persons",
      b: "The probability that a randomly selected person in the exposed population dies per year from the hazard",
      c: "The probability of death of an average, unprotected person constantly present at a given location",
      d: "The annual frequency of accidents at a facility weighted by severity and divided by population size"
    },
    answer: "c",
    explanation: "The reader gives this precise definition: \"Individual risk IRx = the probability of death of an average, unprotected person who is constantly present at a given location x.\" Because it applies to a location, individual risk is used to draw risk contours on maps."
  },
  {
    id: "ra_18",
    module: "Risk Analysis",
    topic: "FN Curves",
    question: "In an FN curve, the vertical axis represents F(N). What does F represent?",
    options: {
      a: "The annual frequency of an accident causing exactly N casualties",
      b: "The cumulative annual frequency of accidents causing at least N casualties",
      c: "The conditional probability of N casualties given that an accident has occurred",
      d: "The reciprocal of the expected number of casualties per event"
    },
    answer: "b",
    explanation: "F is the cumulative frequency — the annual frequency of events with at least N casualties. The graph is therefore monotonically decreasing as N increases. This is confirmed throughout the reader."
  },
  {
    id: "ra_19",
    module: "Risk Analysis",
    topic: "FN Curves",
    question: "The standard for group risk in the Netherlands uses the formula F × N^a = c. Which values of a and c apply to the Netherlands?",
    options: {
      a: "a = 1, c = 10⁻²",
      b: "a = 2, c = 10⁻²",
      c: "a = 2, c = 10⁻³",
      d: "a = 1, c = 10⁻³"
    },
    answer: "c",
    explanation: "The reader's table shows: Netherlands: a = 2, c = 10⁻³; Denmark: a = 2, c = 10⁻²; United Kingdom: a = 1, c = 10⁻². The Netherlands has the strictest standard (lowest c, highest a), meaning the same risk is less likely to be acceptable in the Netherlands than in the UK."
  },
  {
    id: "ra_20",
    module: "Risk Analysis",
    topic: "FN Curves",
    question: "In the FN curve formula F × N^a = c, a higher value of the risk-aversion factor a means:",
    options: {
      a: "Large-scale accidents with many casualties are treated the same as small-scale accidents with few",
      b: "Large-scale accidents are treated more leniently by the standard, since the curve slopes less steeply",
      c: "The same risk level is less likely to be acceptable (the standard is more risk-averse about mass casualties)",
      d: "The constant c must also increase proportionally to maintain the same criterion boundary on the diagram"
    },
    answer: "c",
    explanation: "The reader states: \"a higher value of a means that the same risk level is less likely to be acceptable.\" A value of a = 2 (Netherlands, Denmark) reflects greater risk aversion about large-accident scenarios compared to a = 1 (UK), meaning the standard penalises high-casualty events more severely."
  },
  {
    id: "ra_21",
    module: "Risk Analysis",
    topic: "FN Curves",
    question: "To construct an FN curve from raw event data (pairs of frequency f and casualty count N for individual scenarios), what is the correct procedure?",
    options: {
      a: "Plot each (f, N) point directly and connect them with a straight line on linear axes, sorting events by ascending frequency values",
      b: "Order scenarios by decreasing N, then sum frequencies cumulatively to obtain F values for each N level",
      c: "Calculate the arithmetic mean of all event frequencies and all casualty counts, then plot a single representative mean point",
      d: "Multiply each scenario frequency f by its corresponding casualty count N to compute a risk score, then rank all scenarios by this product"
    },
    answer: "b",
    explanation: "The reader explains the construction step-by-step: \"ordering by decreasing N and, then, successively adding the frequencies of events with decreasing N to obtain cumulative frequencies.\" This ensures F represents the frequency of events with at least N casualties. The axes are logarithmic, not linear."
  },
  {
    id: "ra_22",
    module: "Risk Analysis",
    topic: "FN Curves",
    question: "An FN curve for a chemical plant is plotted on a Farmer diagram alongside the Dutch, Danish, and UK criterion curves. The plant's data points fall below the Dutch criterion curve but above the UK criterion curve. What does this mean?",
    options: {
      a: "The risk is acceptable under all three national standards, since it falls below the most lenient of them",
      b: "The risk is unacceptable under the Dutch standard but would be acceptable under the UK standard",
      c: "The risk is acceptable under the Dutch standard but unacceptable under the UK standard",
      d: "The FN curve needs to be recalculated because mathematically it cannot fall between two criterion curves"
    },
    answer: "b",
    explanation: "The criterion curve represents the boundary: if F × N^a > c, the risk is unacceptable. \"Falling above\" a criterion curve means the data point exceeds that standard. The Dutch standard is stricter (lower c), so the plant fails the Dutch standard but passes the UK standard. The reader notes that \"the very same installation...may well be acceptable in the UK and unacceptable in the Netherlands.\""
  },
  {
    id: "ra_23",
    module: "Risk Analysis",
    topic: "FMEA",
    question: "In an FMEA table, the column labelled OCC (Occurrence) measures:",
    options: {
      a: "The severity of the harm if the failure mode leads to an accident",
      b: "The probability or frequency of the failure mode occurring",
      c: "The effectiveness of existing controls in detecting the failure mode",
      d: "The overall risk priority score computed from the other ratings"
    },
    answer: "b",
    explanation: "OCC stands for Occurrence, which represents the probability of the failure mode occurring. SEV (Severity) measures the harm if the failure leads to an accident. DET (Detection) measures how effectively existing controls can detect the failure mode. The reader is explicit: \"Probability, mostly under the heading of 'Occurrence' (OCC).\""
  },
  {
    id: "ra_24",
    module: "Risk Analysis",
    topic: "FMEA",
    question: "Which of the following is the correct set of three ratings used in FMEA?",
    options: {
      a: "Frequency, Magnitude, Detectability",
      b: "Severity, Occurrence, Detection",
      c: "Probability, Consequence, Reversibility",
      d: "Likelihood, Impact, Control"
    },
    answer: "b",
    explanation: "The reader specifies the three FMEA ratings as SEV (Severity), OCC (Occurrence), and DET (Detection/non-detection). These are the standard FMEA dimensions used to assign ranks and compute the Risk Priority Number."
  },
  {
    id: "ra_25",
    module: "Risk Analysis",
    topic: "FMEA",
    question: "The Risk Priority Number (RPN) in FMEA is computed as OCC × SEV × DET. According to the reader, this calculation is:",
    options: {
      a: "The standard way to prioritise failure modes in all FMEA variants",
      b: "Strictly speaking nonsensical, because the scales are ordinal, not numerical",
      c: "Valid only when all three ratings use the same scale (e.g., all 1–10)",
      d: "Recommended by the reader as the single best method for comparing all failure modes"
    },
    answer: "b",
    explanation: "The reader states explicitly: \"Some FMEAs use the so-called risk priority number, which is defined as (OCC × SEV × DET). This definition is, strictly speaking, nonsensical.\" This follows from the same logic as the risk matrix: the ratings are ordinal labels, so arithmetic operations on them are meaningless."
  },
  {
    id: "ra_26",
    module: "Risk Analysis",
    topic: "FMEA",
    question: "In the FMEA five generic failure modes (as listed in the reader), which option is NOT one of the five?",
    options: {
      a: "Untimely operation of the component (active when it should not be)",
      b: "Failure to operate when required",
      c: "Complete physical destruction of the component",
      d: "Erroneous output (outside its specified range)"
    },
    answer: "c",
    explanation: "The five generic failure modes in the reader are: (1) Untimely operation, (2) Failure to operate when required, (3) Loss of output, (4) Intermittent output, (5) Erroneous output. Complete physical destruction is not listed as one of the five generic modes, though it could fall under structural failure in the more detailed IEC 812-1985 list."
  },
  {
    id: "ra_27",
    module: "Risk Analysis",
    topic: "FMEA",
    question: "In FMEA, \"type-2 controls\" are defined as measures that:",
    options: {
      a: "Prevent failure modes from occurring by addressing the design at source",
      b: "Monitor the causes of failure modes so preventive action can be taken",
      c: "Detect failure modes after they have occurred, enabling corrective action",
      d: "Replace failed components with backup units automatically"
    },
    answer: "b",
    explanation: "The reader defines three types of controls: type-1 controls prevent failure modes at the design stage; type-2 controls monitor causes of failure modes so preventive action can be taken; type-3 controls detect failure modes when they occur. DET in the FMEA table represents how effective type-2 and type-3 controls are."
  },
  {
    id: "ra_28",
    module: "Risk Analysis",
    topic: "FMEA",
    question: "An FMEA team is reviewing a fuel injection valve. They identify the failure mode \"fails to close completely.\" What is the most appropriate next step according to FMEA procedure?",
    options: {
      a: "Immediately assign an RPN of 10 because valve failures are always critical in fuel systems",
      b: "Identify causes of the failure mode (e.g., contaminants, design flaw), its effects, and any existing controls",
      c: "Replace the valve with a redundant backup system before continuing, to eliminate the failure mode first",
      d: "Skip to quantitative fault tree analysis instead, as FMEA cannot adequately handle partial-state valve failures"
    },
    answer: "b",
    explanation: "FMEA procedure after identifying a failure mode is to: identify its causes (e.g., manufacturing flaw, human error, fatigue), describe its effects (local and system-level), identify existing controls, and then assign SEV, OCC, DET ratings. Immediate replacement or skipping to FTA is not the FMEA procedure."
  },
  {
    id: "ra_29",
    module: "Risk Analysis",
    topic: "FMEA",
    question: "FMEA was originally developed at which organisation?",
    options: {
      a: "The UK Health and Safety Executive (HSE), as part of its Major Hazards framework",
      b: "The Nuclear Regulatory Committee, for reactor safety case requirements",
      c: "NASA, where it saw heavy use in the Apollo program",
      d: "The Dutch government, as part of post-Enschede process safety reforms"
    },
    answer: "c",
    explanation: "The reader states: \"Failure Mode and Effect Analysis (FMEA) is one of the oldest and most widespread risk-identification techniques. It originated at NASA, where it saw heavy use in the Apollo program.\" It later diffused to automotive, ICT, and other sectors."
  },
  {
    id: "ra_30",
    module: "Risk Analysis",
    topic: "HAZOP",
    question: "HAZOP (Hazard and Operability Analysis) reviews a system by examining its nodes. How does a node in HAZOP differ from a component in FMEA?",
    options: {
      a: "A node is a single mechanical part reviewed in isolation; a component in FMEA is always an assembly",
      b: "A node is a larger discrete part of the system — often a distinct process step — whereas FMEA reviews every individual component",
      c: "A node only applies to electrical systems with signal paths; FMEA applies to mechanical systems",
      d: "There is no difference; node and component are interchangeable terms used across risk identification methods"
    },
    answer: "b",
    explanation: "The reader explains that \"FMEA...reviews every single component\" whereas \"HAZOP reviews every single node.\" Nodes are \"distinct parts that have well-defined functions or contributions to the overall process\" — often \"distinct process steps.\" A HAZOP reviews \"larger 'chunks' of the system as its nodes.\""
  },
  {
    id: "ra_31",
    module: "Risk Analysis",
    topic: "HAZOP",
    question: "In a HAZOP study of a gas storage tank, a team selects \"pressure\" as a parameter and applies the guideword \"No.\" What does this combination investigate?",
    options: {
      a: "Whether the tank has no structural damage visible on inspection, such as cracks or corrosion",
      b: "A deviation where there is no pressure in the node — i.e., complete absence of the parameter",
      c: "Whether the safety valve has no detectable faults that prevent opening at the design set-point",
      d: "The probability that pressure measurements read zero due to instrument calibration errors"
    },
    answer: "b",
    explanation: "In HAZOP, a guideword is combined with a parameter to suggest a deviation. \"No\" + \"Pressure\" = a deviation where there is no pressure (complete loss of pressure in the node). The team then asks: could this happen, what would cause it, and what are its effects?"
  },
  {
    id: "ra_32",
    module: "Risk Analysis",
    topic: "HAZOP",
    question: "Which of the following is a standard guideword used in HAZOP?",
    options: {
      a: "Broken",
      b: "Reverse",
      c: "Damaged",
      d: "Absent"
    },
    answer: "b",
    explanation: "The reader lists standard HAZOP guidewords: No (not/none), More (high/higher/greater), Less (low/lower/smaller), And (as well as), Part of, Reverse, Other than. \"Reverse\" means \"the opposite of the design intention happens (e.g., something opens rather than closes).\" \"Broken,\" \"Damaged,\" and \"Absent\" are not standard HAZOP guidewords."
  },
  {
    id: "ra_33",
    module: "Risk Analysis",
    topic: "HAZOP",
    question: "HAZOP is described in the reader as \"the technique of choice in especially\" which field?",
    options: {
      a: "Nuclear power engineering, where fault tree analysis is more common",
      b: "Civil / structural engineering, where structural load deviations are the focus",
      c: "Chemical engineering",
      d: "Information technology, where guidewords are applied to data flows"
    },
    answer: "c",
    explanation: "The reader states explicitly: \"A Hazard and Operability Analysis (HAZOP) is another frequently used risk-identification technique. It is the technique of choice in especially chemical engineering, where a safety study or risk analysis is almost equivalent to doing a HAZOP.\""
  },
  {
    id: "ra_34",
    module: "Risk Analysis",
    topic: "HAZOP",
    question: "A HAZOP table entry records the following: Node = \"Reactor feed line,\" Guideword = \"More,\" Parameter = \"Flow rate,\" Deviation = \"Increased flow rate in reactor feed line.\" A team member argues this deviation is itself the cause of the accident. Is this correct?",
    options: {
      a: "Yes, a deviation and its cause are the same thing in HAZOP since guidewords describe mechanisms",
      b: "No, the deviation describes the problem in the node's performance; causes are what lead to the deviation",
      c: "Yes, because HAZOP identifies deviations as root causes by definition, so they serve the same purpose",
      d: "No, because the deviation should describe the system-level effect, not the performance of the node itself"
    },
    answer: "b",
    explanation: "The reader distinguishes: \"When describing a deviation, make sure that it is not equivalent to a cause or to its effects: the deviation is the problem in the performance of the node's function.\" Causes explain why the deviation occurs; the deviation itself is the abnormal operating condition."
  },
  {
    id: "ra_35",
    module: "Risk Analysis",
    topic: "Fault Tree Analysis — Structure and Minimal Cut Sets",
    question: "In a fault tree, an AND gate means that the output event occurs only if:",
    options: {
      a: "At least one of the input events occurs",
      b: "All of the input events occur simultaneously",
      c: "The most probable of the input events occurs",
      d: "None of the input events is prevented by a control"
    },
    answer: "b",
    explanation: "AND gates require all input events to occur for the output event to occur. This corresponds to Boolean multiplication (X · Y). OR gates (option a) require only one input event. In fault tree notation, the AND gate has a rounded, beehive-like shape and the OR gate has a pointed, arrow-like shape."
  },
  {
    id: "ra_36",
    module: "Risk Analysis",
    topic: "Fault Tree Analysis — Structure and Minimal Cut Sets",
    question: "Consider the following fault tree: The top-level event T is connected via an OR gate to three branches: (1) basic event A; (2) an AND gate with inputs B and C; (3) an AND gate with inputs D, E, and F. Which of the following is a minimal cut set?",
    options: {
      a: "{A, B, C}",
      b: "{A, D}",
      c: "{D, E, F}",
      d: "{B, C, D}"
    },
    answer: "c",
    explanation: "The Boolean expression for T is: T = A + (B·C) + (D·E·F). The minimal cut sets are exactly the terms in this sum-of-products form: {A}, {B,C}, and {D,E,F}. {A} is a singleton MCS. {A,B,C} is a cut set but not minimal (removing B or C still leaves A as a cut set). {D,E,F} is minimal because removing any single element breaks it. {B,C,D} contains events from different AND gates and is not a cut set at all."
  },
  {
    id: "ra_37",
    module: "Risk Analysis",
    topic: "Fault Tree Analysis — Structure and Minimal Cut Sets",
    question: "Consider this fault tree: Top-level event T feeds into an OR gate. The OR gate has two inputs: (1) basic event F; (2) an AND gate with inputs: basic event G, and an AND gate with inputs H and I. Which of the following is NOT a minimal cut set?",
    options: {
      a: "{F}",
      b: "{G, H, I}",
      c: "{H, I}",
      d: "Both {F} and {G, H, I} are not minimal cut sets"
    },
    answer: "c",
    explanation: "T = F + G·(H·I) = F + G·H·I. The minimal cut sets are {F} (singleton) and {G,H,I}. The set {H,I} alone is NOT a cut set at all — even if H and I fail, the top event does not occur unless G also fails. So {H,I} cannot be a minimal cut set."
  },
  {
    id: "ra_38",
    module: "Risk Analysis",
    topic: "Fault Tree Analysis — Structure and Minimal Cut Sets",
    question: "A fault tree has the following Boolean expression after simplification: T = A + B·C + D·E. How many minimal cut sets does this tree have, and what are they?",
    options: {
      a: "2 minimal cut sets: {A} and {B,C,D,E}",
      b: "3 minimal cut sets: {A}, {B,C}, and {D,E}",
      c: "3 minimal cut sets: {A,B}, {C,D}, and {E}",
      d: "1 minimal cut set: {A,B,C,D,E}"
    },
    answer: "b",
    explanation: "In the sum-of-products (disjunctive normal form) Boolean expression T = A + B·C + D·E, each product term corresponds to one minimal cut set. {A} is a singleton MCS (single event causes top event). {B,C} requires both B and C. {D,E} requires both D and E. Each is minimal because removing any element from any set eliminates that particular cut set."
  },
  {
    id: "ra_39",
    module: "Risk Analysis",
    topic: "Fault Tree Analysis — Structure and Minimal Cut Sets",
    question: "A reactor protection system has: top event \"No timely intervention by protection system\" caused by an AND gate requiring BOTH \"No intervention by P1\" AND \"No intervention by P2\". \"No intervention by P1\" feeds an OR gate with three inputs: \"Internal failure of P1\" (basic), \"No power from E1\" (basic), and \"No signal from alarm A\" (basic). Which correctly describes a singleton minimal cut set in the P1 subtree?",
    options: {
      a: "{Internal failure of P1, No signal from alarm A}",
      b: "{Internal failure of P1} alone",
      c: "{No power from E1, No signal from alarm A}",
      d: "There are no singleton MCSs because the top of this branch is an AND gate"
    },
    answer: "b",
    explanation: "The subtree \"No intervention by P1\" is connected via an OR gate. Each input to an OR gate is itself a minimal cut set (singleton MCS) — any single input is sufficient to cause the output. Therefore {Internal failure of P1}, {No power from E1}, and {No signal from alarm A} are all singleton MCSs for this intermediate event. Options (a) and (c) are not cut sets because they combine events from different branches of the OR gate. Option (d) is wrong about the gate type — this branch is under an OR gate."
  },
  {
    id: "ra_40",
    module: "Risk Analysis",
    topic: "Fault Tree Analysis — Structure and Minimal Cut Sets",
    question: "Which of the following describes a bad structure in a fault tree, according to the reader?",
    options: {
      a: "Having both AND and OR gates in the same fault tree",
      b: "Directly connecting a gate to another gate without an intermediate event",
      c: "Having more than two inputs to a single gate",
      d: "Using the same basic event label in two different branches of the fault tree"
    },
    answer: "b",
    explanation: "The reader's table of bad structures includes: \"Directly connecting gates to gates, without intermediate events\" — the problem being that \"Gates connect events, not gates.\" Other bad structures include: not adding all ingoing events, connecting branches (reticulations), multiple outgoing events, and unclosed branches. Having more than two inputs is valid (n-ary gates). Repeated events should be listed again, not connected."
  },
  {
    id: "ra_41",
    module: "Risk Analysis",
    topic: "Probability Calculations",
    question: "A component has a failure rate λ = 4 × 10⁻⁶ failures per hour. It operates continuously for t = 8,000 hours (approximately one year). What is the approximate probability of failure over this period, and under what condition is this approximation valid?",
    options: {
      a: "P ≈ 0.032; valid when λt > 0.1 (only for high-rate components)",
      b: "P ≈ 0.032; valid when λt < 0.001 (a condition mistakenly thought to be met here)",
      c: "P ≈ 3.2 × 10⁻²; valid when λt < 0.001 — which is NOT satisfied here",
      d: "P ≈ 3.2 × 10⁻³; valid when λt < 0.001 (incorrect by one order of magnitude)"
    },
    answer: "c",
    explanation: "P ≈ λt = 4×10⁻⁶ × 8×10³ = 3.2×10⁻² = 0.032. However, the approximation P ≈ λt is only valid when λt < 0.001. Here λt = 0.032, which is much greater than 0.001, so the approximation is not valid and the exact exponential formula P = 1 − e^(−λt) should be used. Option (d) has the wrong numerical answer."
  },
  {
    id: "ra_42",
    module: "Risk Analysis",
    topic: "Probability Calculations",
    question: "A safety valve has a failure rate of λ = 1 × 10⁻⁶ per hour. The plant operates for t = 100 hours between maintenance checks. Using the approximation P ≈ λt (which is valid here since λt << 0.001), what is the probability the valve fails to open during this interval?",
    options: {
      a: "1 × 10⁻⁴",
      b: "1 × 10⁻⁶",
      c: "1 × 10⁻³",
      d: "1 × 10⁻⁸"
    },
    answer: "a",
    explanation: "P ≈ λt = 1×10⁻⁶ × 100 = 1×10⁻⁴. Check: λt = 10⁻⁴ << 0.001, so the approximation is valid. The failure rate is not itself a probability (option b); it is the rate parameter of an exponential distribution."
  },
  {
    id: "ra_43",
    module: "Risk Analysis",
    topic: "Probability Calculations",
    question: "The failure rate λ of a component is described in the reader as the rate parameter of which probability distribution?",
    options: {
      a: "Normal (Gaussian) distribution",
      b: "Binomial distribution",
      c: "Poisson distribution",
      d: "Exponential distribution"
    },
    answer: "d",
    explanation: "The reader states: \"failure rates are...the rate parameters λ of an exponential distribution representing the probability that the basic component fails: f(t) = λe^(−λt).\" The exponential distribution gives the probability that a component has not yet failed by time t."
  },
  {
    id: "ra_44",
    module: "Risk Analysis",
    topic: "Probability Calculations",
    question: "Failure rates in reliability databases are typically expressed in:",
    options: {
      a: "Failures per year, used in annual risk calculations",
      b: "Failures per million hours",
      c: "Failures per kilometre, used for pipeline or rail systems",
      d: "Failures per 1,000 cycles, used for demand-based components"
    },
    answer: "b",
    explanation: "The reader states: \"Usually, λ is expressed in failures per million hours.\" The Smith (2022) database used in the reader lists values such as 2–50 failures per million hours for a fan, and 200–500 per million hours for an electrical pump."
  },
  {
    id: "ra_45",
    module: "Risk Analysis",
    topic: "Risk Reduction Strategies",
    question: "In risk analysis, a singleton minimal cut set in a fault tree is particularly important for risk reduction because:",
    options: {
      a: "It represents the only failure scenario that needs consideration in the quantitative analysis at all",
      b: "It is the single component whose failure alone is sufficient to cause the top-level event, dominating the total risk probability",
      c: "It allows the analyst to safely ignore all non-singleton cut sets without any loss of accuracy in the total",
      d: "It is always caused by a human error rather than a hardware failure, making procedural remediation easier"
    },
    answer: "b",
    explanation: "The reader explains with the example T = A + B·C + B·D + E·F·G: if all probabilities are of order p, then P(T) ≈ p + p² + p³ ≈ p. The singleton MCS {A} dominates. Reducing the probability of singleton MCS events is therefore the most effective intervention. Non-singleton MCSs contribute terms of order p², p³, etc., which are negligible when p << 1."
  },
  {
    id: "ra_46",
    module: "Risk Analysis",
    topic: "Risk Reduction Strategies",
    question: "Which of the following best describes the risk-reduction technique of introducing redundancies?",
    options: {
      a: "Adding more sensors to detect failures after they occur, enabling operator intervention",
      b: "Installing parallel components that each individually serve the same function",
      c: "Replacing all human operators with automated control systems to remove human error",
      d: "Adding additional layers of physical containment around a hazardous material to limit dispersion"
    },
    answer: "b",
    explanation: "The reader defines redundancies as \"parallel components that serve the same function, and that each individually is sufficient to realize this function.\" In a fault tree, redundancies introduce AND gates — both redundant components must fail for the system to fail — substantially reducing failure probability. Option (a) is a type-3 control. Option (d) describes layers of protection (LOPA), a different strategy."
  },
  {
    id: "ra_47",
    module: "Risk Analysis",
    topic: "Risk Reduction Strategies",
    question: "In the process industry, LOPA (Layers of Protection Analysis) is used as a semi-quantitative technique. Which sequence best represents the layers of protection from first to last, as described in the reader?",
    options: {
      a: "Emergency response → Physical barriers → Automated shutdown → Process design (ordered from outermost reactive layer to innermost preventive design layer)",
      b: "Process design → Process control → Alarm → Operator intervention → Automated trip → Active protection → Passive protection → Emergency response",
      c: "Emergency response → Evacuation plan → Alarm → Process control → Process design (fastest to slowest response time)",
      d: "Active protection → Process design → Alarm → Physical barriers → Emergency response (ordered cheapest to costliest)"
    },
    answer: "b",
    explanation: "The reader lists the layers in order from innermost (prevention) to outermost (mitigation): Process design → Process control (loop) → Alarm → Operator intervention → Trip/automated shutdown → Active protection (relief valves) → Passive protection (blast walls, bunds) → Emergency response. The LOPA diagram illustrates this sequence."
  },
  {
    id: "ra_48",
    module: "Risk Analysis",
    topic: "Risk Reduction Strategies",
    question: "According to the reader, which of the three main risk-reduction strategies is generally the most costly?",
    options: {
      a: "Replacing or removing the weakest link (component substitution)",
      b: "Introducing redundancies (adding parallel backup components)",
      c: "Adding additional layers of protection",
      d: "All three strategies cost approximately the same in practice"
    },
    answer: "c",
    explanation: "The reader states: \"adding physical layers of protection is, of the three types of measures discussed here, generally the most costly.\" This is because physical barriers such as blast walls, bund walls, and containment structures require substantial physical construction and ongoing maintenance."
  },
  {
    id: "ra_49",
    module: "Risk Analysis",
    topic: "Risk Reduction Strategies",
    question: "A fault tree analysis identifies basic event A as a singleton minimal cut set, basic events B and C forming an AND-gate MCS, and basic events D, E, F forming another AND-gate MCS. All basic events have approximately the same failure probability p = 10⁻⁴. A design team proposes to replace component A with a more reliable component A' that has p = 10⁻⁶. What is the approximate effect on P(T)?",
    options: {
      a: "P(T) drops from roughly 10⁻⁴ to roughly 10⁻⁸ (all cut sets scale together)",
      b: "P(T) drops from roughly 10⁻⁴ to roughly 10⁻⁶",
      c: "P(T) drops from roughly 3×10⁻⁴ to roughly 3×10⁻⁶ (all three cut sets improve equally)",
      d: "P(T) drops from roughly 10⁻⁴ to roughly 10⁻⁴ (negligible change, since B,C and D,E,F dominate)"
    },
    answer: "b",
    explanation: "P(T) ≈ P(A) + P(B)P(C) + P(D)P(E)P(F) = 10⁻⁴ + 10⁻⁸ + 10⁻¹² ≈ 10⁻⁴. After replacing A: P(T) ≈ 10⁻⁶ + 10⁻⁸ + 10⁻¹² ≈ 10⁻⁶. The singleton MCS dominates, so reducing A from 10⁻⁴ to 10⁻⁶ reduces P(T) by approximately two orders of magnitude. This illustrates why targeting singleton MCSs is so effective."
  },
  {
    id: "ra_50",
    module: "Risk Analysis",
    topic: "Risk Reduction Strategies",
    question: "According to the reader, which of the five characteristic steps of risk analysis corresponds to FMEA and HAZOP?",
    options: {
      a: "Quantitative analysis",
      b: "Risk assessment",
      c: "Recommendations",
      d: "Risk identification"
    },
    answer: "d",
    explanation: "The reader's five steps are: (1) Identification, (2) Quantitative analysis, (3) Assessment, (4) Recommendations, (5) Communication. FMEA and HAZOP are \"qualitative techniques\" that \"help the team to avoid various biases and be as complete as possible\" — they belong to Step 1, Risk Identification (Module 3). Fault tree analysis belongs to Step 2, Quantitative Analysis."
  },
  {
    id: "ra_51",
    module: "Risk Analysis",
    topic: "Mixed / Application Questions",
    question: "In the Bhopal disaster (1984), water entered a storage tank with 42 tons of liquid MIC, triggering a runaway reaction and releasing a toxic cloud. From a risk-analysis perspective, the event \"water entering the tank via a leaky side pipe\" is best described as:",
    options: {
      a: "The top-level event of the fault tree",
      b: "The risk type (category of chemical harm)",
      c: "The initiating event in a layers-of-protection analysis",
      d: "A minimal cut set containing only the harm measure"
    },
    answer: "c",
    explanation: "In a LOPA context, the reader specifically labels the water-entry via leaky pipe as \"the initiating event\" for the Bhopal disaster. The top-level event would be something like \"massive release of toxic MIC gas.\" The layers of protection should have prevented the initiating event from escalating to the catastrophic outcome."
  },
  {
    id: "ra_52",
    module: "Risk Analysis",
    topic: "Mixed / Application Questions",
    question: "A risk analysis of a hydrogen fuel cell vehicle uses FMEA. For the component \"Cathode Air Blower\" (function: forces ambient air into the cathode), which of the following would be the most appropriate failure mode description?",
    options: {
      a: "\"Air blower causes membrane failure\" — describes a downstream system-level effect",
      b: "\"Air blower fails to provide sufficient air flow to cathode\" — describes a loss-of-output failure mode",
      c: "\"Air blower is poorly designed\" — describes a root cause or design deficiency",
      d: "\"Cathode pressure drops dangerously\" — describes a system-level consequence of the blower failure"
    },
    answer: "b",
    explanation: "A failure mode should describe what is wrong with the component's performance, not the cause (option c) or the downstream effect (options a and d). \"Fails to provide sufficient air flow\" is a \"loss of output\" (generic failure mode 3) for this component. The reader emphasises that failure modes should describe failures to realise the component's function."
  },
  {
    id: "ra_53",
    module: "Risk Analysis",
    topic: "Mixed / Application Questions",
    question: "Which of the following is an example of the availability bias in risk identification?",
    options: {
      a: "Underestimating the risk of routine workplace accidents because they are so familiar and expected",
      b: "Focusing risk analysis only on a catastrophic scenario that recently made headlines, while ignoring other risks",
      c: "Overestimating the risk of a new technology because there is no historical data and experts extrapolate",
      d: "Refusing to do a risk analysis because the system has never failed before, treating past history as proof of safety"
    },
    answer: "b",
    explanation: "The reader defines availability bias as \"only considering the first example of a risk source that comes to mind, e.g., focusing only on what recently made headlines.\" This causes analysts to over-weight salient, memorable events and ignore risks that are common but unglamorous. Option (a) describes normalcy bias."
  },
  {
    id: "ra_54",
    module: "Risk Analysis",
    topic: "Mixed / Application Questions",
    question: "A company performs a qualitative risk analysis using FMEA and finds that every single failure mode in the system scores either 1 or 2 on severity (on a 1–10 scale). What should the risk analysts conclude?",
    options: {
      a: "A full quantitative fault tree analysis must still be performed, because FMEA alone is never sufficient",
      b: "The system can be decommissioned, because low severity scores indicate unacceptable risk",
      c: "A detailed quantitative analysis is probably a waste of time, as it is unlikely to reveal any risk worth reducing",
      d: "The system must be redesigned from scratch, because a maximum severity of 2 indicates design flaws"
    },
    answer: "c",
    explanation: "The reader states: \"suppose that every single failure mode in your FMEA scores a '1' or a '2'. Then, a detailed quantitative analysis is a waste of time: it will not reveal any risk that is worth reducing.\" This reflects the FMEA's use as a screening tool — if all risks are clearly marginal, full quantitative analysis adds little value."
  },
  {
    id: "ra_55",
    module: "Risk Analysis",
    topic: "Mixed / Application Questions",
    question: "The reader defines individual risk as applying to locations, not persons. What practical tool does this enable?",
    options: {
      a: "FN curves plotted on logarithmic axes in a Farmer diagram to show group risk",
      b: "Risk contours drawn on a map connecting locations with the same individual risk level",
      c: "FMEA tables that list components ordered by location within the facility for spatial analysis",
      d: "HAZOP nodes defined by geographical zones rather than process steps or functions"
    },
    answer: "b",
    explanation: "Because individual risk is defined for a location (not a specific person), it enables the drawing of risk contours — lines on a map connecting locations with the same IR value. The reader compares these to height lines on a topographical map. They are used to determine which residential or commercial areas around a hazardous installation face unacceptable individual risks."
  },
  {
    id: "ra_56",
    module: "Risk Analysis",
    topic: "Mixed / Application Questions",
    question: "A simplified fault tree has top event T connected via an OR gate to: event I₁ (an AND of events A and B) and event I₂ (an AND of events B and C). Using Boolean algebra, the minimal cut sets of this tree are:",
    options: {
      a: "{A,B} and {B,C}",
      b: "{A,B,C} as one three-element set",
      c: "{B} and {A,C} using factored form",
      d: "{A,B}, {B,C}, and {A,C} as three sets"
    },
    answer: "a",
    explanation: "T = (A·B) + (B·C). Applying Boolean algebra — distribution: T = B·(A+C). However, this is a factored form, not a sum of products of individual events. The MCSs are read from the expanded form: A·B and B·C. Neither absorbs the other (removing A from {A,B} gives {B}, which is not a cut set by itself since T = B·(A+C) requires A or C). So MCSs are {A,B} and {B,C}."
  },
  {
    id: "ra_57",
    module: "Risk Analysis",
    topic: "Mixed / Application Questions",
    question: "According to the reader, FTA assumes that all events in the fault tree are binary. What does this mean, and what limitation does it create?",
    options: {
      a: "Events can only be labelled with two-digit numbers; this limits how many basic events the tree can include",
      b: "Events either occur or they do not — no partial failures can be modelled; this is a shortcoming compared to Bayesian Belief Networks",
      c: "Only two types of gates (AND, OR) are permitted; more complex logical relationships like inhibit cannot be modelled",
      d: "The tree can only have two levels of depth; deeper causal chains require a separate event tree analysis"
    },
    answer: "b",
    explanation: "The reader states a key shortcoming of FTA: \"FTA cannot model partial failures. It assumes that all included events are binary: they either occur or they do not.\" Real components can degrade gradually, operate below specification, or fail partially. Bayesian Belief Networks (BBNs) are mentioned as an alternative that can model more nuanced causal relationships, though at greater computational cost."
  },
  {
    id: "ra_58",
    module: "Risk Analysis",
    topic: "Mixed / Application Questions",
    question: "In the Barendrecht CCS project, the Dutch government concluded that no exact prediction could be made about the risks of underground CO₂ storage. From the reader's framework, this situation is best described as:",
    options: {
      a: "A group risk that exceeds the Dutch FN curve standard, since CO₂ release scenarios plot above it",
      b: "An uncertainty, since no comparable projects existed and probability could not be quantified",
      c: "An individual risk that exceeds the 10⁻⁶ per year threshold for involuntary risk bearers nearby",
      d: "A tolerable risk in the ALARP zone that requires a cost-benefit analysis of mitigation measures"
    },
    answer: "b",
    explanation: "The reader uses the Barendrecht case explicitly to illustrate uncertainty: \"no exact prediction could be made, for lack of comparable projects nationally and internationally.\" This matches the definition of uncertainty in the reader — events for which the probability cannot be quantified due to lack of data, unique circumstances, and expert disagreement. The reader recommends listing such uncertainties in the Discussion section of a risk analysis."
  },
  {
    id: "ra_59",
    module: "Risk Analysis",
    topic: "Mixed / Application Questions",
    question: "Which of the following costs should a risk analyst consider when recommending that a chemical plant install a redundant pump to reduce the failure probability of its cooling system?",
    options: {
      a: "Only the purchase price of the new pump, as that is the primary capital expenditure",
      b: "Only the cost of downtime during installation, since production loss is the main concern",
      c: "Purchase price, installation downtime, ongoing operational and maintenance costs, and design/testing costs",
      d: "The purchase price minus any insurance premium savings that result from reduced risk exposure"
    },
    answer: "c",
    explanation: "The reader lists multiple cost categories: acquisition and installation costs, downtime of the facility, operational and maintenance costs (extra resources, wear-out), design and testing costs, and personnel/productivity costs. A recommendation that ignores most of these costs is incomplete and less likely to be taken seriously by risk decision-makers."
  },
  {
    id: "ra_60",
    module: "Risk Analysis",
    topic: "Mixed / Application Questions",
    question: "According to the reader, the Weibull distribution is described as particularly useful in reliability engineering because:",
    options: {
      a: "It models the probability of exactly k failures in a given time interval, like the Poisson distribution",
      b: "It is a generalised version of the exponential distribution that can model failures occurring at a changing rate",
      c: "It always gives more conservative (higher) failure probability estimates than the exponential distribution",
      d: "It is the standard distribution used in all IEEE and MIL-HDBK failure-rate databases worldwide"
    },
    answer: "b",
    explanation: "The reader states: \"The Weibull distribution — in many ways a generalized version of the exponential distribution — is particularly useful, because it allows modelling failures that occur at a changing rate.\" The exponential distribution assumes a constant failure rate (memoryless property), which is unrealistic for components that wear out over time. Option (a) describes the Poisson distribution."
  }
];

const lcaQuestions = [
  {
    id: "lca_1",
    module: "Life Cycle Analysis",
    topic: "Sustainable Development",
    question: "The Brundtland Report (1987) defines sustainable development as:",
    options: {
      a: "Growth that simultaneously maximizes economic profit while minimizing environmental damage and total resource consumption over the production cycle",
      b: "Development that meets the needs of the present without compromising the ability of future generations to meet their own needs",
      c: "Economic development that stays within safe planetary boundaries as defined by the United Nations Environment Programme Science Panel on global limits",
      d: "Development that strikes an equilibrium between social equity and environmental protection across all global regions, without explicitly addressing economic growth targets"
    },
    answer: "b",
    explanation: "This is the exact definition from the 1987 Brundtland Report (\"Our Common Future\"). It emphasizes intergenerational equity — not just environmental protection or economic growth alone."
  },
  {
    id: "lca_2",
    module: "Life Cycle Analysis",
    topic: "Sustainable Development",
    question: "The \"Triple Bottom Line\" framework, introduced by Elkington (1997), holds that sustainable organizations must account for performance across three pillars. Which set correctly identifies all three?",
    options: {
      a: "Economy, Ecology, Energy",
      b: "People, Planet, Profit",
      c: "Society, Resources, Innovation",
      d: "Efficiency, Equity, Environment"
    },
    answer: "b",
    explanation: "The Triple Bottom Line (TBL) consists of People (social), Planet (environmental), and Profit (economic). It is sometimes also called the three Ps or the three pillars of sustainability."
  },
  {
    id: "lca_3",
    module: "Life Cycle Analysis",
    topic: "Sustainable Development",
    question: "A government policy aims to reduce carbon emissions while also creating jobs in renewable energy and ensuring that low-income households can afford their energy bills. This policy is best described as addressing:",
    options: {
      a: "Only the \"Planet\" pillar of the Triple Bottom Line",
      b: "Only the \"Profit\" and \"People\" pillars of the Triple Bottom Line",
      c: "All three pillars of the Triple Bottom Line simultaneously",
      d: "The Brundtland definition of sustainability, but not the Triple Bottom Line"
    },
    answer: "c",
    explanation: "Reducing carbon emissions = Planet; creating jobs = People; affordable energy bills = People AND Profit (economic equity). The policy explicitly addresses all three TBL dimensions."
  },
  {
    id: "lca_4",
    module: "Life Cycle Analysis",
    topic: "Sustainable Development",
    question: "Which of the following statements is MOST consistent with the Brundtland definition of sustainable development?",
    options: {
      a: "Present generations should sacrifice economic development to preserve resources for future generations",
      b: "Future generations must find their own solutions to resource scarcity without intervention from today's engineers",
      c: "Current development decisions should not foreclose the options available to people in the future",
      d: "Sustainable development is only achievable in economies with low population growth"
    },
    answer: "c",
    explanation: "The Brundtland definition centres on not \"compromising the ability of future generations to meet their own needs.\" This means keeping future options open, not sacrificing present development entirely."
  },
  {
    id: "lca_5",
    module: "Life Cycle Analysis",
    topic: "Sustainable Development",
    question: "An engineering company prioritizes short-term profit by using a manufacturing process that depletes a non-renewable mineral resource significantly faster than any substitute can be developed. According to sustainability principles, this approach:",
    options: {
      a: "Is acceptable as long as the company pays taxes on its profits to fund public infrastructure",
      b: "Satisfies the \"Profit\" pillar of the Triple Bottom Line and is therefore sustainable overall",
      c: "Violates the Brundtland principle by compromising future generations' ability to meet their needs",
      d: "Is only unsustainable if the company also causes direct social harm to workers or communities"
    },
    answer: "c",
    explanation: "Depleting a non-renewable resource faster than a substitute can be found directly compromises future generations' ability to meet their needs — the core of the Brundtland definition. High profit does not override this."
  },
  {
    id: "lca_6",
    module: "Life Cycle Analysis",
    topic: "Sustainable Development",
    question: "According to the Triple Bottom Line framework, a company that generates high profit and has excellent employee welfare programs, but whose production process causes severe air pollution in nearby communities, is:",
    options: {
      a: "Fully sustainable, because two out of three pillars are satisfied",
      b: "Not fully sustainable, because the \"Planet\" pillar is not adequately addressed",
      c: "Fully sustainable, because economic and social performance outweigh environmental concerns",
      d: "Not fully sustainable, because the \"People\" pillar is not adequately addressed"
    },
    answer: "b",
    explanation: "All three TBL pillars must be satisfied for full sustainability. Severe air pollution is a failure of the \"Planet\" pillar. Two out of three is not sufficient."
  },
  {
    id: "lca_7",
    module: "Life Cycle Analysis",
    topic: "Material Flow Analysis (MFA)",
    question: "In a Material Flow Analysis (MFA) flow chart, what do the boxes and arrows represent respectively?",
    options: {
      a: "Resources and emissions",
      b: "Stocks and time periods",
      c: "Processes and flows",
      d: "Energy inputs and waste outputs respectively"
    },
    answer: "c",
    explanation: "This is the standard MFA convention. Boxes represent processes (where material is transformed, stored, or distributed) and arrows represent flows (mass transported per unit time between processes)."
  },
  {
    id: "lca_8",
    module: "Life Cycle Analysis",
    topic: "Material Flow Analysis (MFA)",
    question: "The MFA balance equation states:",
    options: {
      a: "Inputs = Outputs (mass always conserved instantaneously)",
      b: "Inputs = Outputs + Accumulation",
      c: "Outputs = Inputs + Losses (for dissipative processes)",
      d: "Inputs × Efficiency = Outputs (fraction converted to product)"
    },
    answer: "b",
    explanation: "The balance equation is Sum(inputs) = Sum(outputs) + Accumulation. If a process is at steady state (no change in stock), then Inputs = Outputs. Accumulation accounts for any material that builds up within the process over time."
  },
  {
    id: "lca_9",
    module: "Life Cycle Analysis",
    topic: "Material Flow Analysis (MFA)",
    question: "A coffee filter process takes in 10 g coffee beans, 250 g water, and 2 g filter paper. The outputs are 220 g coffee drink, 34 g wet coffee grounds, and 7 g used filter. Assuming no accumulation, what is the mass of residual powder remaining unaccounted for?",
    options: {
      a: "0 g",
      b: "1 g",
      c: "5 g",
      d: "8 g"
    },
    answer: "b",
    explanation: "Total input = 10 + 250 + 2 = 262 g. Total measured output = 220 + 34 + 7 = 261 g. By the balance equation (inputs = outputs + accumulation, with accumulation = 0), the remaining 1 g must be residual powder."
  },
  {
    id: "lca_10",
    module: "Life Cycle Analysis",
    topic: "Material Flow Analysis (MFA)",
    question: "Which of the following is the BEST example of a dissipative flow?",
    options: {
      a: "Steel beams stored in a warehouse",
      b: "Aluminum cans collected after use for recycling",
      c: "Fertilizer sprayed across agricultural fields",
      d: "Water stored in a municipal reservoir"
    },
    answer: "c",
    explanation: "Dissipative flows are materials deliberately dispersed into the environment during use, making them difficult or impossible to recover. Fertilizer sprayed on crops disperses into soil and water. The other options represent concentrated, containable materials."
  },
  {
    id: "lca_11",
    module: "Life Cycle Analysis",
    topic: "Material Flow Analysis (MFA)",
    question: "A city applies road salt (NaCl) during winter to prevent ice on roads. Once applied, the salt dissolves and washes into roadside soil and nearby waterways. This is an example of:",
    options: {
      a: "A concentrated use flow (material stays in a defined location)",
      b: "A direct flow (passes through one stage to the recipient)",
      c: "A dissipative flow",
      d: "An indirect (hidden) flow (mobilised upstream, not in the product)"
    },
    answer: "c",
    explanation: "Road salt intentionally disperses into the environment during use and cannot be recovered. This is the definition of a dissipative flow — material that is dispersed and lost during normal use."
  },
  {
    id: "lca_12",
    module: "Life Cycle Analysis",
    topic: "Material Flow Analysis (MFA)",
    question: "Which of the following is NOT a dissipative flow?",
    options: {
      a: "Tire rubber worn off onto road surfaces (disperses as particles)",
      b: "Paint solvent evaporating during application (lost to atmosphere)",
      c: "Copper piping installed in a building's walls",
      d: "Pesticide sprayed on crops (disperses into soil and water)"
    },
    answer: "c",
    explanation: "Copper piping installed in walls is a concentrated use — it remains in the building as infrastructure and can in principle be recovered. Tire wear, paint solvents, and pesticides are all dispersed into the environment during use (dissipative flows)."
  },
  {
    id: "lca_13",
    module: "Life Cycle Analysis",
    topic: "Material Flow Analysis (MFA)",
    question: "An MFA study of a mobile phone manufacturing supply chain reveals that for every 1 kg of phone produced, approximately 70 kg of rock must be excavated to access the rare earth metals required. This 70 kg of excavated rock is best classified as:",
    options: {
      a: "A dissipative flow (dispersed to environment)",
      b: "A direct flow (primary extraction material)",
      c: "An indirect (hidden) flow",
      d: "An accumulated stock (stored in tailings piles)"
    },
    answer: "c",
    explanation: "Indirect (hidden) flows are all materials mobilized in the production of a good that do not end up in the final product — such as mining overburden. The direct flow is just the 1 kg of phone material. The 70 kg of overburden is an indirect/hidden flow."
  },
  {
    id: "lca_14",
    module: "Life Cycle Analysis",
    topic: "Material Flow Analysis (MFA)",
    question: "A Sankey diagram of global steel production shows arrows of very different widths flowing from raw material extraction through steelmaking, fabrication, and use phases to end-of-life. What does the width of each arrow in a Sankey diagram represent?",
    options: {
      a: "The number of process steps involved",
      b: "The economic value of the material at that stage",
      c: "The quantity (mass or energy) of the flow",
      d: "The environmental impact associated with that stage"
    },
    answer: "c",
    explanation: "In a Sankey diagram, arrow widths are directly proportional to the magnitude of the flow — typically mass (kg/year) or energy (MJ/year). This makes it immediately visually apparent which flows are largest."
  },
  {
    id: "lca_15",
    module: "Life Cycle Analysis",
    topic: "Sankey Diagrams",
    question: "Which of the following statements about Sankey diagrams is correct?",
    options: {
      a: "Arrow widths are uniform to avoid visual bias, with numbers labelling actual magnitudes instead",
      b: "The sum of all incoming arrow widths at any node must equal the sum of outgoing arrow widths",
      c: "Sankey diagrams can only be used for energy flows, not material flows or substance tracking",
      d: "Time is shown on the horizontal axis of a Sankey diagram, with each column representing a period"
    },
    answer: "b",
    explanation: "A fundamental rule of Sankey diagrams is that all ingoing flows = all outgoing flows at each node (conservation of mass or energy). Arrow widths are proportional to flow magnitude, not uniform. Sankey diagrams can represent both energy and material flows."
  },
  {
    id: "lca_16",
    module: "Life Cycle Analysis",
    topic: "Sankey Diagrams",
    question: "An engineer wants to quickly visualize which stage of a product's life cycle consumes the most energy, using a diagram where the most energy-intensive stages are immediately obvious from the figure's appearance. Which diagram type is most appropriate?",
    options: {
      a: "Causal loop diagram (shows feedback, not magnitudes)",
      b: "Gantt chart (shows scheduling, not energy flows)",
      c: "Pedigree matrix (shows data quality, not flow sizes)",
      d: "Sankey diagram"
    },
    answer: "d",
    explanation: "Sankey diagrams use arrow widths proportional to flow quantities, making the largest flows immediately visually dominant. This is precisely why they are used for identifying hotspots in energy or material flows."
  },
  {
    id: "lca_17",
    module: "Life Cycle Analysis",
    topic: "Sankey Diagrams",
    question: "A Sankey diagram of a thermal power plant shows 100 units of fuel energy entering. Of this, 35 units emerge as electricity, 5 units are lost as flue gas, and the remaining units are lost as waste heat. What arrow width (in units) should represent waste heat?",
    options: {
      a: "35",
      b: "40",
      c: "60",
      d: "65"
    },
    answer: "c",
    explanation: "By conservation (all in = all out): 100 = 35 (electricity) + 5 (flue gas) + waste heat. Waste heat = 100 − 35 − 5 = 60 units. The Sankey diagram must balance."
  },
  {
    id: "lca_18",
    module: "Life Cycle Analysis",
    topic: "System Boundaries",
    question: "A steel manufacturer performs an LCA that covers only the activities within their factory gates — from raw steel billet entering the plant to finished steel beam leaving the plant. What type of system boundary is this?",
    options: {
      a: "Cradle-to-grave (to landfill)",
      b: "Cradle-to-gate (to factory)",
      c: "Gate-to-gate (single process)",
      d: "Cradle-to-cradle"
    },
    answer: "c",
    explanation: "Gate-to-gate (single process) covers only the manufacturing stage within the factory — from input materials arriving at the factory gate to finished products leaving. It excludes upstream (extraction, transport) and downstream (use, disposal) stages."
  },
  {
    id: "lca_19",
    module: "Life Cycle Analysis",
    topic: "System Boundaries",
    question: "An LCA of a plastic bottle covers raw material extraction (petroleum), polymer production, bottle manufacturing, filling, consumer use, and final disposal in landfill. This scope is best described as:",
    options: {
      a: "Gate-to-gate (single process)",
      b: "Cradle-to-gate (to factory)",
      c: "Cradle-to-cradle",
      d: "Cradle-to-grave (to landfill)"
    },
    answer: "d",
    explanation: "Cradle-to-grave (to landfill) covers the entire life cycle from raw material extraction (\"cradle\") through all life stages to final disposal (\"grave\"). Landfill disposal represents the end point — the \"grave.\""
  },
  {
    id: "lca_20",
    module: "Life Cycle Analysis",
    topic: "System Boundaries",
    question: "What is the KEY difference between a cradle-to-grave and a cradle-to-cradle system boundary?",
    options: {
      a: "Cradle-to-cradle includes upstream transport between all stages, while cradle-to-grave excludes these flows",
      b: "In cradle-to-cradle, the end-of-life disposal stage is replaced by reuse, remanufacturing, or recycling that starts a new product life cycle",
      c: "Cradle-to-grave (to landfill) covers a longer time horizon than cradle-to-cradle because it includes full landfill degradation",
      d: "Cradle-to-cradle excludes the consumer use phase from its scope entirely, reassigning those environmental impacts to the end-of-life disposal and recovery pathway"
    },
    answer: "b",
    explanation: "In cradle-to-grave, the product life ends at disposal (the \"grave\"). In cradle-to-cradle, the \"grave\" is replaced by a new \"cradle\" — end-of-life becomes the start of a new product life through recycling, reuse, or remanufacturing. This is the circular economy principle embedded in the system boundary."
  },
  {
    id: "lca_21",
    module: "Life Cycle Analysis",
    topic: "System Boundaries",
    question: "A packaging company wants to assess the environmental impact of producing its cardboard boxes but is only interested in impacts up to the point where finished boxes leave its factory. Which system boundary is appropriate?",
    options: {
      a: "Cradle-to-grave (to landfill)",
      b: "Cradle-to-gate (to factory)",
      c: "Cradle-to-cradle",
      d: "Gate-to-gate (single process)"
    },
    answer: "b",
    explanation: "Cradle-to-gate (to factory) covers from raw material extraction (\"cradle\") up to the factory gate (end of manufacturing), without including the use phase or end-of-life. This matches the company's interest."
  },
  {
    id: "lca_22",
    module: "Life Cycle Analysis",
    topic: "System Boundaries",
    question: "In a circular economy product system, after a consumer returns a worn-out electric motor to the manufacturer for remanufacturing, which system boundary concept BEST describes the overall life cycle scope being applied?",
    options: {
      a: "Cradle-to-gate (to factory), because the manufacturer controls the system",
      b: "Gate-to-gate (single process), because only the remanufacturing step is relevant",
      c: "Cradle-to-cradle, because end-of-life is the beginning of a new product cycle",
      d: "Cradle-to-grave (to landfill), because the original raw material extraction is still part of the history"
    },
    answer: "c",
    explanation: "Cradle-to-cradle is the system boundary that captures circular flows, where the end-of-life of one product becomes the input (cradle) of the next. Remanufacturing is a classic cradle-to-cradle scenario."
  },
  {
    id: "lca_23",
    module: "Life Cycle Analysis",
    topic: "Types of LCA",
    question: "A company performs a quick environmental assessment of its product portfolio using industry-average data from publicly available databases to identify which product category has the largest environmental footprint. This type of study is best classified as:",
    options: {
      a: "Full LCA (comprehensive, primary data)",
      b: "Consequential LCA (models decision impacts)",
      c: "Screening LCA",
      d: "Attributional LCA (describes current flows)"
    },
    answer: "c",
    explanation: "A screening LCA (quick scan) uses average data and simplified methods to identify hotspots — the major contributors to environmental impact. It does not require detailed primary data collection. The goal is rapid prioritization, not exhaustive analysis."
  },
  {
    id: "lca_24",
    module: "Life Cycle Analysis",
    topic: "Types of LCA",
    question: "A policy analyst wants to know how global greenhouse gas emissions would change if a country switched from coal-fired to wind power generation. The LCA model should reflect the system change caused by this decision. Which type of LCA is most appropriate?",
    options: {
      a: "Screening LCA",
      b: "Attributional LCA",
      c: "Consequential LCA",
      d: "Gate-to-gate (single process) LCA"
    },
    answer: "c",
    explanation: "Consequential LCA describes how flows to and from the environment change as a consequence of a decision. It models what happens in the broader system when a change is made. Attributional LCA describes current flows without modelling the consequences of change."
  },
  {
    id: "lca_25",
    module: "Life Cycle Analysis",
    topic: "Types of LCA",
    question: "An attributional LCA of a glass bottle describes the environmentally relevant flows (energy, materials, emissions) associated with producing and disposing of the bottle, based on current average data. The main purpose of attributional LCA is to:",
    options: {
      a: "Predict how the market will change if the bottle is replaced by a plastic alternative (consequential role)",
      b: "Describe the environmental burden attributable to the product system as it currently operates",
      c: "Identify which specific supplier in the production chain has the worst environmental performance",
      d: "Determine the economic cost of end-of-life treatment and compare it against recovered material value"
    },
    answer: "b",
    explanation: "Attributional LCA describes the environmentally relevant physical flows associated with a product system — it is a \"snapshot\" accounting approach. It does not model consequences of decisions or counterfactuals (that is consequential LCA)."
  },
  {
    id: "lca_26",
    module: "Life Cycle Analysis",
    topic: "Types of LCA",
    question: "Compared to a screening LCA, a full LCA:",
    options: {
      a: "Covers fewer life cycle stages to save time, focusing only on manufacturing and use phases",
      b: "Uses average industry data rather than site-specific data, making it faster but less precise",
      c: "Is more detailed and thorough, using extensive primary data collection",
      d: "Is only suitable for consequential analysis and cannot be applied to attributional studies"
    },
    answer: "c",
    explanation: "A full LCA is a comprehensive, detailed study with extensive data collection (often primary, site-specific data) and rigorous analysis of all relevant impact categories. A screening LCA is the quick, simplified version using average data."
  },
  {
    id: "lca_27",
    module: "Life Cycle Analysis",
    topic: "The 4 Phases of LCA",
    question: "According to the ISO 14040 standard, what are the four phases of an LCA, in the correct order?",
    options: {
      a: "Inventory Analysis → Goal and Scope → Impact Assessment → Interpretation",
      b: "Goal and Scope → Inventory Analysis → Impact Assessment → Interpretation",
      c: "Goal and Scope → Impact Assessment → Inventory Analysis → Interpretation",
      d: "Interpretation → Goal and Scope → Inventory Analysis → Impact Assessment"
    },
    answer: "b",
    explanation: "The ISO 14040 phases in order are: (1) Goal and Scope Definition, (2) Life Cycle Inventory (LCI) Analysis, (3) Life Cycle Impact Assessment (LCIA), (4) Interpretation. Each phase informs the next, though the process is iterative."
  },
  {
    id: "lca_28",
    module: "Life Cycle Analysis",
    topic: "The 4 Phases of LCA",
    question: "During which phase of LCA would an analyst build the product system model and quantify all material and energy flows (inputs and outputs) for each process in the system?",
    options: {
      a: "Goal and Scope Definition",
      b: "Life Cycle Inventory Analysis",
      c: "Life Cycle Impact Assessment",
      d: "Interpretation (results review and conclusions)"
    },
    answer: "b",
    explanation: "The Life Cycle Inventory (LCI) Analysis phase involves building the product system model and collecting/calculating all quantitative data on inputs (energy, materials) and outputs (products, emissions, waste) for each process."
  },
  {
    id: "lca_29",
    module: "Life Cycle Analysis",
    topic: "The 4 Phases of LCA",
    question: "An LCA analyst reviews the results and checks whether the data collected are consistent with the goal of the study, performs a sensitivity analysis on key assumptions, and draws conclusions for the decision-maker. This activity corresponds to which LCA phase?",
    options: {
      a: "Goal and Scope Definition (purpose, FU, boundaries)",
      b: "Life Cycle Inventory Analysis",
      c: "Life Cycle Impact Assessment",
      d: "Interpretation"
    },
    answer: "d",
    explanation: "The Interpretation phase involves completeness checks, consistency checks, sensitivity analysis, and drawing conclusions. It uses the results from LCI and LCIA to answer the study's original questions."
  },
  {
    id: "lca_30",
    module: "Life Cycle Analysis",
    topic: "The 4 Phases of LCA",
    question: "During which LCA phase would the analyst sort the inventory results (kg of CO2, kg of CH4, kg of NOx, etc.) into relevant environmental impact categories such as climate change, acidification, and eutrophication?",
    options: {
      a: "Goal and Scope Definition",
      b: "Life Cycle Inventory Analysis",
      c: "Life Cycle Impact Assessment",
      d: "Interpretation (conclusions and sensitivity checks)"
    },
    answer: "c",
    explanation: "Life Cycle Impact Assessment (LCIA) involves classification (sorting substances into impact categories) and characterization (calculating the magnitude of each impact using characterization factors). This happens after the inventory is compiled."
  },
  {
    id: "lca_31",
    module: "Life Cycle Analysis",
    topic: "The 4 Phases of LCA",
    question: "In the Goal and Scope Definition phase of LCA, which of the following elements is established?",
    options: {
      a: "The numerical values of characterization factors for each substance, such as GWP100 values",
      b: "The exact emissions data for each manufacturing process, collected from supplier declarations",
      c: "The functional unit, system boundaries, and impact categories to be assessed",
      d: "The sensitivity analysis results and final conclusions drawn from the completed assessment"
    },
    answer: "c",
    explanation: "Goal and Scope defines: the purpose of the study, the functional unit, system boundaries, which impact categories are relevant, and any assumptions or limitations. Numerical emission data and characterization factors are determined in later phases."
  },
  {
    id: "lca_32",
    module: "Life Cycle Analysis",
    topic: "Functional Unit",
    question: "Why is the functional unit the most important element in a comparative LCA?",
    options: {
      a: "It determines which characterization factors to use in LCIA for each impact category",
      b: "It allows valid comparison between alternative products or systems that deliver the same function",
      c: "It sets the budget and scope for data collection in the LCA study",
      d: "It defines which environmental impact categories are most relevant to include in the full assessment"
    },
    answer: "b",
    explanation: "The functional unit defines what is being delivered (the function) and at what scale. Two alternatives can only be compared fairly if they are assessed per the same unit of function — otherwise you might be comparing a small battery with a large one. The functional unit enables like-for-like comparison."
  },
  {
    id: "lca_33",
    module: "Life Cycle Analysis",
    topic: "Functional Unit",
    question: "A researcher is comparing the environmental impact of a latex paint versus a solvent-based paint for outdoor wall coverage. Which functional unit is MOST appropriate?",
    options: {
      a: "1 liter of paint (product-oriented, ignores spreading rate differences)",
      b: "1 kg of paint (mass-oriented, ignores density, coverage area, and durability differences)",
      c: "Complete coverage of 1 m² of primed outdoor wall surface for 10 years",
      d: "One can of paint (packaging-oriented, varies in volume across manufacturers)"
    },
    answer: "c",
    explanation: "A good functional unit describes the function (coverage), the amount (1 m²), the duration (10 years), and the conditions (primed outdoor wall). \"1 liter of paint\" is product-oriented and doesn't account for different spreading rates or durabilities of the two paints."
  },
  {
    id: "lca_34",
    module: "Life Cycle Analysis",
    topic: "Functional Unit",
    question: "Two car models are being compared by LCA: a two-seater sports car and a seven-seat minivan. The functional unit is defined as \"transporting one person by car for 1 km.\" What is the implication for the comparison?",
    options: {
      a: "The two-seater is excluded because it cannot carry seven people per trip as required",
      b: "Both vehicles are compared on the same basis, but seat capacity is irrelevant to the defined function",
      c: "The minivan has an unfair advantage because it carries more people, reducing its per-person-km impact",
      d: "The functional unit is invalid because it does not specify the type of car, road, or occupancy"
    },
    answer: "b",
    explanation: "\"Transporting one person by car for 1 km\" as the functional unit means seat capacity is irrelevant — both cars fulfil the function equally. If the functional unit were \"transporting four persons by car for 1 km,\" a two-seater could not deliver the function and would be excluded."
  },
  {
    id: "lca_35",
    module: "Life Cycle Analysis",
    topic: "Functional Unit",
    question: "Which of the following is an example of a POOR functional unit for comparing different types of lighting?",
    options: {
      a: "Providing 1,000 lumen-hours of illumination in a domestic setting",
      b: "One light bulb",
      c: "Providing equivalent lighting in a 20 m² room for 10 years",
      d: "1,000 hours of equivalent lighting at a specified 800 lumens"
    },
    answer: "b",
    explanation: "\"One light bulb\" is product-oriented — it does not specify the function (amount of light), duration, or conditions. Different bulbs have very different lifetimes and light outputs, so \"one bulb\" does not allow a fair comparison. A good functional unit defines what function is being delivered, for how long, and at what level."
  },
  {
    id: "lca_36",
    module: "Life Cycle Analysis",
    topic: "Impact Assessment — Classification, Characterization, GWP",
    question: "In the characterization step of LCIA, the impact of a substance on a specific category is calculated as:",
    options: {
      a: "Impact = Mass (kg) / Characterization Factor",
      b: "Impact = Characterization Factor / Reference Flow",
      c: "Impact = Mass (kg) × Characterization Factor",
      d: "Impact = Mass (kg) + Characterization Factor × Time"
    },
    answer: "c",
    explanation: "The characterization formula is Impact = Mass × Characterization Factor. For climate change, the characterization factor is the GWP (Global Warming Potential) expressed in kg CO2-equivalent per kg of substance. This converts diverse substances to a common unit."
  },
  {
    id: "lca_37",
    module: "Life Cycle Analysis",
    topic: "Impact Assessment — Classification, Characterization, GWP",
    question: "A process emits 50 kg of CO2 and 1 kg of methane (CH4). Using GWP100 factors (CO2 = 1, CH4 = 34), what is the total climate change impact in kg CO2-equivalent?",
    options: {
      a: "51 kg CO2-eq",
      b: "84 kg CO2-eq",
      c: "34 kg CO2-eq",
      d: "85 kg CO2-eq"
    },
    answer: "b",
    explanation: "CO2 contribution: 50 × 1 = 50 kg CO2-eq. CH4 contribution: 1 × 34 = 34 kg CO2-eq. Total = 50 + 34 = 84 kg CO2-eq. Despite CH4 being only 2% of the mass, it contributes 40% of the climate impact."
  },
  {
    id: "lca_38",
    module: "Life Cycle Analysis",
    topic: "Impact Assessment — Classification, Characterization, GWP",
    question: "A manufacturing process emits 100 kg CO2, 0.5 kg N2O, and 0.002 kg CFC-13 per tonne of product. Using GWP100 factors (CO2 = 1, N2O = 298, CFC-13 = 15,451), what is the total GWP of this process in kg CO2-equivalent?",
    options: {
      a: "100.5 kg CO2-eq",
      b: "179.8 kg CO2-eq",
      c: "279.8 kg CO2-eq",
      d: "≈ 101 kg CO2-eq"
    },
    answer: "c",
    explanation: "CO2: 100 × 1 = 100 kg CO2-eq. N2O: 0.5 × 298 = 149 kg CO2-eq. CFC-13: 0.002 × 15,451 = 30.9 kg CO2-eq. Total = 100 + 149 + 30.9 = 279.9 ≈ 279.8 kg CO2-eq. N2O is only 0.5 kg but contributes more than the 100 kg of CO2."
  },
  {
    id: "lca_39",
    module: "Life Cycle Analysis",
    topic: "Impact Assessment — Classification, Characterization, GWP",
    question: "Why is the characterization step in LCIA necessary, rather than simply comparing the raw masses of different emissions?",
    options: {
      a: "Because regulatory emission limits are set in CO2-equivalent units rather than raw mass",
      b: "Because different substances have very different potencies per unit mass for the same impact category",
      c: "Because raw mass data are considered confidential and must be converted to another form before external publication",
      d: "Because the LCA software cannot process raw mass data and requires pre-converted input values"
    },
    answer: "b",
    explanation: "Different substances can have vastly different environmental potencies. For example, 1 kg of CFC-13 has a GWP of 15,451 times that of 1 kg of CO2. Without characterization, a process emitting a tiny amount of a high-GWP substance would appear less impactful than one emitting large amounts of CO2, when the reverse is true."
  },
  {
    id: "lca_40",
    module: "Life Cycle Analysis",
    topic: "Impact Assessment — Classification, Characterization, GWP",
    question: "The normalization step in LCIA divides the characterized impact by a reference value (e.g., per person per year for a given region). What is the main purpose of normalization?",
    options: {
      a: "To eliminate uncertainty in the impact assessment by replacing modelled scores with measured values",
      b: "To convert all impacts to monetary values for direct cost comparison with economic performance",
      c: "To allow comparison of the magnitude of different impact categories relative to a common reference",
      d: "To assign weights to impact categories based on stakeholder preferences and policy priorities"
    },
    answer: "c",
    explanation: "Normalization converts impact scores to the same scale (e.g., \"fraction of one person's annual impact\") so that the relative magnitude of different impact categories can be compared. Without normalization, a score of 10 kg SO2-eq (acidification) cannot be directly compared with 5 kg CO2-eq (climate change) because they are in different units."
  },
  {
    id: "lca_41",
    module: "Life Cycle Analysis",
    topic: "Impact Assessment — Classification, Characterization, GWP",
    question: "Which GWP100 characterization factor is CORRECTLY matched to its substance?",
    options: {
      a: "CH4 (methane) = 298 kg CO2-eq/kg",
      b: "N2O (nitrous oxide) = 34 kg CO2-eq/kg",
      c: "CO2 = 15,451 kg CO2-eq/kg",
      d: "CFC-13 = 15,451 kg CO2-eq/kg"
    },
    answer: "d",
    explanation: "The GWP100 factors are: CO2 = 1, CH4 = 34, N2O = 298, CFC-13 = 15,451. Options a and b have CH4 and N2O swapped. Option c assigns 15,451 to CO2, which is wildly incorrect — CO2 is the reference substance (GWP = 1 by definition)."
  },
  {
    id: "lca_42",
    module: "Life Cycle Analysis",
    topic: "Impact Assessment — Classification, Characterization, GWP",
    question: "In the classification step of LCIA, what does the analyst do with the inventory data?",
    options: {
      a: "Calculates the numerical impact scores by multiplying each substance's mass by its characterization factor",
      b: "Sorts each substance in the inventory into the impact categories it contributes to",
      c: "Normalizes the impact scores against a reference system to allow cross-category comparison",
      d: "Assigns monetary values to environmental impacts for cost-benefit comparison with alternatives"
    },
    answer: "b",
    explanation: "Classification is the first step of LCIA. The analyst reviews the inventory list (substances and their masses) and assigns each substance to the relevant impact categories — e.g., CO2 goes to climate change; SO2 goes to acidification and possibly human health. Characterization (calculating scores) comes after classification."
  },
  {
    id: "lca_43",
    module: "Life Cycle Analysis",
    topic: "Pedigree Matrix",
    question: "What is the primary purpose of the pedigree matrix in LCA?",
    options: {
      a: "To rank impact categories by their severity relative to a regional reference value",
      b: "To track and document the quality of data used in the inventory analysis",
      c: "To calculate characterization factors for new substances not in existing databases",
      d: "To determine appropriate system boundaries based on sensitivity of results to inclusions"
    },
    answer: "b",
    explanation: "The pedigree matrix is a systematic tool for assessing and documenting data quality in the LCA inventory. It scores data across five dimensions, helping practitioners understand where data uncertainty is high and where results should be interpreted cautiously."
  },
  {
    id: "lca_44",
    module: "Life Cycle Analysis",
    topic: "Pedigree Matrix",
    question: "The pedigree matrix evaluates data quality across five dimensions. Which of the following is NOT one of the five pedigree matrix dimensions?",
    options: {
      a: "Reliability",
      b: "Temporal correlation",
      c: "Economic relevance",
      d: "Geographical correlation"

    },
    answer: "c",
    explanation: "The five pedigree matrix dimensions are: (1) Reliability, (2) Completeness, (3) Temporal correlation, (4) Geographical correlation, (5) Further technological correlation. Economic relevance is not a pedigree matrix dimension."
  },
  {
    id: "lca_45",
    module: "Life Cycle Analysis",
    topic: "Pedigree Matrix",
    question: "In the pedigree matrix, data for the \"Reliability\" dimension are scored 1 (best) to 5 (worst). Which description corresponds to a score of 1 (highest reliability)?",
    options: {
      a: "Estimates based on assumptions by the analyst rather than empirical measurement",
      b: "Data from a related but different process in a different country with differing technology",
      c: "Verified data based on measurements from the process under study",
      d: "Qualitative data obtained from expert opinion rather than direct measurement"
    },
    answer: "c",
    explanation: "A score of 1 for reliability indicates the highest data quality: verified data based on direct measurements from the specific process being studied. A score of 5 would represent non-qualified estimates or assumptions. The pedigree matrix score of 1 = best, 5 = worst across all five dimensions."
  },
  {
    id: "lca_46",
    module: "Life Cycle Analysis",
    topic: "Pedigree Matrix",
    question: "An LCA practitioner uses emission data for a European chemical plant that was measured 12 years ago. When scoring the pedigree matrix, this situation would most directly affect which dimension?",
    options: {
      a: "Reliability",
      b: "Completeness",
      c: "Geographical correlation",
      d: "Temporal correlation"
    },
    answer: "d",
    explanation: "Temporal correlation refers to the time difference between the year of data collection and the year under study. Data that is 12 years old has a poor temporal correlation score (close to 5), because technology, energy mixes, and processes may have changed significantly."
  },
  {
    id: "lca_47",
    module: "Life Cycle Analysis",
    topic: "Pedigree Matrix",
    question: "An analyst scores a dataset as follows using the pedigree matrix: Reliability=2, Completeness=1, Temporal correlation=4, Geographical correlation=3, Technological correlation=2. What does this score profile tell you?",
    options: {
      a: "The data are of excellent overall quality and no further investigation is needed for any dimension",
      b: "The data are particularly weak in temporal correlation — the data may be outdated relative to the study period",
      c: "The data are particularly weak in reliability — the measurements were poorly conducted or unverified",
      d: "The data are of uniformly poor quality across all five dimensions of the pedigree matrix"
    },
    answer: "b",
    explanation: "The highest (worst) score is Temporal correlation = 4, meaning the data are relatively old relative to the study period. This is the weakest dimension. The other scores are moderate to good. A practitioner should note that outdated data is the primary quality concern here."
  },
  {
    id: "lca_48",
    module: "Life Cycle Analysis",
    topic: "Circular Economy",
    question: "The circular economy model differs from the traditional linear economy model primarily because:",
    options: {
      a: "The circular economy eliminates all need for virgin raw material extraction entirely by relying exclusively on recovered secondary material stocks already in circulation",
      b: "Materials and products are kept in use at their highest value for as long as possible, and end-of-life is designed to feed back into new production",
      c: "The circular economy focuses primarily on improving energy efficiency and reducing waste within individual manufacturing processes, leaving consumption patterns and product lifespans unchanged",
      d: "The circular economy model relies primarily on direct government subsidies and mandatory producer levies rather than market-driven mechanisms such as extended producer responsibility"
    },
    answer: "b",
    explanation: "The core principle of the circular economy is that materials never become waste — products are designed for reuse, repair, remanufacturing, or recycling so that materials cycle back into new products. This contrasts with the linear \"take-make-dispose\" model."
  },
  {
    id: "lca_49",
    module: "Life Cycle Analysis",
    topic: "Circular Economy",
    question: "Which system boundary concept in LCA BEST reflects circular economy principles, where a product's end-of-life becomes the beginning of a new product life?",
    options: {
      a: "Gate-to-gate (single process)",
      b: "Cradle-to-gate (to factory)",
      c: "Cradle-to-grave (to landfill)",
      d: "Cradle-to-cradle (circular)"
    },
    answer: "d",
    explanation: "Cradle-to-cradle is the system boundary that reflects circular economy thinking — the \"grave\" (end-of-life) of one product cycle becomes the \"cradle\" (input material) of the next. Cradle-to-grave (to landfill) ends at disposal, which is the linear model."
  },
  {
    id: "lca_50",
    module: "Life Cycle Analysis",
    topic: "Circular Economy",
    question: "A smartphone manufacturer redesigns its device so that batteries, screens, and circuit boards can all be disassembled and refurbished to the same quality as new components, which are then used in new phones. This strategy is MOST consistent with which concept?",
    options: {
      a: "Cradle-to-grave (to landfill) life cycle management, tracking impacts to final disposal",
      b: "Dissipative flow reduction, preventing material losses during the use phase",
      c: "Circular economy through remanufacturing",
      d: "Screening LCA hotspot identification, finding which life stage has the greatest impact"
    },
    answer: "c",
    explanation: "Remanufacturing — returning used components to like-new condition for reuse in new products — is a core circular economy strategy. It keeps materials at their highest value (working components) rather than downcycling to raw material or disposing."
  },
  {
    id: "lca_51",
    module: "Life Cycle Analysis",
    topic: "Circular Economy",
    question: "How does LCA support circular economy decision-making?",
    options: {
      a: "LCA can identify which phase of a product's life cycle has the highest environmental burden, indicating where circular strategies (reuse, recycling) would have the greatest benefit",
      b: "LCA replaces the need for circular economy strategies entirely by fully quantifying all environmental impacts, making redesign decisions unnecessary once the study is complete and the hotspot is confirmed",
      c: "LCA is only applicable to linear, single-use supply chains and cannot be meaningfully extended to circular systems where end-of-life outputs re-enter as production inputs across multiple product generations",
      d: "LCA automatically identifies and recommends the most environmentally optimal circular strategy once characterization results are generated, eliminating the need for additional engineering judgment or stakeholder input"
    },
    answer: "a",
    explanation: "LCA identifies environmental hotspots across the life cycle. If the manufacturing or material extraction phase dominates, then recycling or reuse strategies that reduce virgin material demand will deliver the greatest environmental benefit. LCA is a decision-support tool, not a decision-maker."
  },
  {
    id: "lca_52",
    module: "Life Cycle Analysis",
    topic: "Mixed and Application Questions",
    question: "A researcher uses LCA to study the environmental impact of a reusable cotton shopping bag versus a single-use plastic bag. The study concludes that the cotton bag must be used at least 50 times to have a lower impact than the plastic bag. This conclusion depends critically on:",
    options: {
      a: "The pedigree matrix scores assigned to the cotton agricultural supply chain data, reflecting reliability and temporal representativeness",
      b: "The characterization factors applied to the acidification potential impact category in the selected life cycle impact assessment method",
      c: "The functional unit — specifically, that one \"use\" of each bag counts as delivering the same function",
      d: "Whether an attributional or consequential LCA modelling approach was chosen when defining the system boundary for background processes"
    },
    answer: "c",
    explanation: "The \"50 uses\" conclusion is entirely dependent on the functional unit (one delivery of the shopping function). If the functional unit is not carefully defined and consistently applied to both bags, the comparison is invalid. This is why the functional unit is the most critical element in a comparative LCA."
  },
  {
    id: "lca_53",
    module: "Life Cycle Analysis",
    topic: "Mixed and Application Questions",
    question: "Which type of diagram would be MOST useful for showing that a small amount of solvent evaporation during paint application, though tiny in mass, contributes 80% of the climate change impact of the entire painting process?",
    options: {
      a: "Sankey diagram, which shows mass flows but would hide the solvent's high climate impact",
      b: "Pedigree matrix, which scores data quality but does not quantify impact contributions",
      c: "Causal loop diagram, which maps feedback relationships but not environmental magnitudes",
      d: "Bar chart from characterization results, showing CO2-equivalent by process"
    },
    answer: "d",
    explanation: "After characterization (mass × GWP factor), a bar chart or table of CO2-equivalent contributions by process or substance reveals which small-mass but high-GWP substances dominate the climate change impact. The Sankey diagram would show mass, not environmental impact — it would actually hide this effect. The characterization results table/chart is the right tool."
  },
  {
    id: "lca_54",
    module: "Life Cycle Analysis",
    topic: "Mixed and Application Questions",
    question: "An LCA of two laundry detergent formulations uses the functional unit \"washing 100 kg of moderately soiled cotton fabric at 40°C in a European standard washing machine.\" A third detergent requires a 60°C wash to achieve the same cleaning result. What happens when this third detergent is assessed against the same functional unit?",
    options: {
      a: "It is excluded from the study because it requires a different wash temperature than specified in the functional unit",
      b: "Its higher energy consumption for the 60°C wash is captured within the functional unit, increasing its environmental impact",
      c: "The functional unit must be changed to 60°C, requiring the first two detergents to be reassessed",
      d: "The temperature difference is irrelevant to LCA since energy use is outside the detergent's scope"
    },
    answer: "b",
    explanation: "The functional unit specifies the function (washing 100 kg of fabric to the same cleanliness standard). If the third detergent requires 60°C to achieve that standard, then the higher energy use of the 60°C wash is automatically included in its life cycle inventory — this is captured by the functional unit. The functional unit does not need to be changed; it works correctly by including all inputs needed to deliver the function."
  },
  {
    id: "lca_55",
    module: "Life Cycle Analysis",
    topic: "Mixed and Application Questions",
    question: "A company performs an LCA of its product and finds that 95% of the total GWP impact occurs during the consumer use phase (electricity consumption). According to the LCA interpretation phase, this finding suggests that:",
    options: {
      a: "The LCA study should be repeated using a different functional unit that excludes the dominant use phase",
      b: "Improvements to manufacturing processes are the highest priority since the company directly controls them",
      c: "Product design changes that reduce energy consumption during use (e.g., more efficient motor) would have the greatest environmental benefit",
      d: "The system boundary should be narrowed to a gate-to-gate scope specifically to exclude the dominant consumer use phase and focus only on manufacturing improvements"
    },
    answer: "c",
    explanation: "If the use phase dominates GWP impact, then improvements to use-phase energy efficiency will deliver the greatest environmental benefit. This is exactly what LCA interpretation is for — identifying hotspots and directing improvement efforts. Narrowing the system boundary to exclude the dominant phase would give a misleading picture."
  },
  {
    id: "lca_56",
    module: "Life Cycle Analysis",
    topic: "Mixed and Application Questions",
    question: "Which of the following combinations describes a screening LCA most accurately?",
    options: {
      a: "Primary data, full impact assessment, all life cycle stages",
      b: "Average/secondary data, simplified analysis, focus on identifying hotspots",
      c: "Consequential modelling, market-level data, policy focus",
      d: "Site-specific data, single impact category, gate-to-gate boundary"
    },
    answer: "b",
    explanation: "A screening LCA uses average or secondary data (not primary site-specific data), applies simplified analysis methods, and focuses on identifying the major contributors to environmental impact (hotspots). The goal is speed and rough prioritization, not exhaustive accuracy."
  }
];
