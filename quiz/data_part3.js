const designForValuesQuestions = [
  {
    id: "dfv_1",
    module: "Design for Values",
    topic: "Value Types: Intended, Embedded, Realized",
    question: "Which of the following best defines an embedded value?",
    options: {
      a: "The value a designer hopes to achieve when developing a product, representing the goal or aspiration at the time of conception",
      b: "The value that is realized when a technology is used according to its use plan under normal circumstances",
      c: "The value that actually results from how people use a product in practice, which may differ from what the design intended",
      d: "The value stated in the design brief by the client, which serves as the starting point for the entire design process"
    },
    answer: "b",
    explanation: "Embedded value is defined as the value realized when a technology is used according to its use plan under normal circumstances. It is distinct from both intended value (what the designer aims for) and realized value (what actually happens in practice)."
  },
  {
    id: "dfv_2",
    module: "Design for Values",
    topic: "Value Types: Intended, Embedded, Realized",
    question: "A pacemaker is designed to contribute to human health and well-being. Due to a design flaw, however, it does not regulate the heartbeat correctly even when used as directed. In this case, the intended value differs from the:",
    options: {
      a: "Realized value, which is the outcome that actually occurs when users interact with the device under real-world conditions",
      b: "Use plan, which is the set of instructions specifying how the technology is meant to be operated by its intended users",
      c: "Embedded value",
      d: "Normative value, which refers to the ethical or professional standard that the design is expected to conform to in its field"
    },
    answer: "c",
    explanation: "Because the device fails to embed the intended value even under correct use, the intended value differs from the embedded value. If the device worked as designed but users misused it, the issue would be with realized value."
  },
  {
    id: "dfv_3",
    module: "Design for Values",
    topic: "Value Types: Intended, Embedded, Realized",
    question: "Energy-saving light bulbs embed the value of sustainability. However, users in a particular household leave them on continuously, so no energy is saved in practice. This gap illustrates the difference between:",
    options: {
      a: "Intended value and embedded value, which occurs when the design itself fails to incorporate the value the designer was aiming for",
      b: "Embedded value and realized value",
      c: "Normative value and technical value, a distinction that concerns whether a value is ethically prescribed versus measurable in engineering parameters",
      d: "Realized value and intended value, which is the gap arising when designers aim for a certain outcome but the design itself does not achieve it structurally"
    },
    answer: "b",
    explanation: "The bulbs embed sustainability (they function sustainably when used correctly), but actual usage means sustainability is not realized in practice — the embedded value and realized value diverge."
  },
  {
    id: "dfv_4",
    module: "Design for Values",
    topic: "Value Types: Intended, Embedded, Realized",
    question: "According to the feedback model of value embedding, if the realized value differs from the embedded value, what is the most appropriate response?",
    options: {
      a: "Abandon the design project entirely, reassigning the budget to a different technological domain where the value gap is smaller",
      b: "Change the intended value to match what users actually want, so the new intended value aligns with observed behaviour",
      c: "Try to change how the product is used or redesign the product",
      d: "Accept the gap as an inevitable consequence of technology use, documenting it in the technical report without further action"
    },
    answer: "c",
    explanation: "The feedback model (Figure 2 in the reader) shows that when realized value diverges from embedded value, designers can either try to change how the product is used (e.g., by enforcing the use plan) or change the design itself."
  },
  {
    id: "dfv_5",
    module: "Design for Values",
    topic: "Value Types: Intended, Embedded, Realized",
    question: "Social media platforms were not designed with the intention of spreading hate speech. After deployment, hate speech became a widespread effect. This is best described as:",
    options: {
      a: "A difference between embedded value and normative value, because the platform's architecture fails to conform to externally set ethical norms of public discourse",
      b: "A difference between intended value and realized value — the realized value was unforeseen",
      c: "A difference between use plan and design requirements, since the platform's operating guidelines did not anticipate this category of user behaviour",
      d: "An example of value incommensurability in design, where conflicting values such as free expression and safety cannot be ranked on a single ethical scale"
    },
    answer: "b",
    explanation: "The designers never intended hate speech (intended value was something like connection and communication), but in actual use (realized value) harmful effects emerged. This is the unforeseen consequence scenario discussed in Module 2."
  },
  {
    id: "dfv_6",
    module: "Design for Values",
    topic: "Value Types: Intended, Embedded, Realized",
    question: "A speed bump is installed in a residential street. Which of the following correctly identifies the value it embeds?",
    options: {
      a: "Efficiency, because it speeds up traffic flow by signalling drivers to maintain a constant low speed through the neighbourhood",
      b: "Privacy, because it reduces through-traffic in residential areas by discouraging non-local vehicles from using the street as a shortcut",
      c: "Traffic safety, because it encourages drivers to slow down",
      d: "Sustainability, because it reduces fuel consumption by forcing vehicles to decelerate and thus operate at a more fuel-efficient engine speed"
    },
    answer: "c",
    explanation: "The reader explicitly uses the speed bump as an example of a design that embeds the value of traffic safety by structurally encouraging slower driving."
  },
  {
    id: "dfv_7",
    module: "Design for Values",
    topic: "Value Types: Intended, Embedded, Realized",
    question: "Robert Moses' low-clearance overpasses on Long Island parkways are cited in the reader as an example of:",
    options: {
      a: "A technology that embeds a disvalue (racism) through its design",
      b: "A technology whose realized value exceeded its intended value, since the roads became more widely used than Moses had originally planned for",
      c: "A successful application of Value Sensitive Design principles, where stakeholder values were systematically accounted for during the planning process",
      d: "A design where embedded and realized values perfectly matched, because the roads functioned exactly as Moses intended when drivers followed the use plan"
    },
    answer: "a",
    explanation: "The reader uses the Moses overpasses as a paradigmatic example of a negative value — a disvalue, racism — being embedded in an artifact's design, following Langdon Winner's analysis."
  },
  {
    id: "dfv_8",
    module: "Design for Values",
    topic: "Value Types: Intended, Embedded, Realized",
    question: "A designer intends a new bicycle helmet to promote safety. Tests show the helmet does protect riders effectively under normal use. However, when riders wear it, they cycle faster and take more risks, so injury rates do not fall. Which statement is most accurate?",
    options: {
      a: "The intended value equals the embedded value, but the realized value differs from both",
      b: "The embedded value equals the realized value, but both differ from the intended value, because riders' actual risk-taking reflects how the helmet genuinely functions in context",
      c: "All three values — intended, embedded, and realized — are identical, since the helmet performs as specified and any injury change is unrelated to the design",
      d: "The intended value differs from the embedded value because the helmet was poorly designed and does not protect riders effectively even under correct use"
    },
    answer: "a",
    explanation: "The designer intended safety; the helmet embeds safety (it works correctly under normal use); but in actual use, behavioural responses mean safety is not realized. Intended = embedded, but realized differs."
  },
  {
    id: "dfv_9",
    module: "Design for Values",
    topic: "Value Sensitive Design (VSD) — Three Investigations",
    question: "Value Sensitive Design (VSD) combines three kinds of investigations. Which of the following correctly describes an empirical investigation in VSD?",
    options: {
      a: "Analysing how well a design technically supports particular values by examining its architecture and operational principles",
      b: "Clarifying the meaning of values and making trade-offs between them through philosophical reasoning and stakeholder deliberation",
      c: "Understanding the contexts and experiences of people affected by technological designs",
      d: "Translating values into specific design requirements by moving from abstract principles down to concrete technical specifications"
    },
    answer: "c",
    explanation: "Empirical investigations in VSD aim at understanding the contexts and experiences of the people affected by technological designs, to appreciate what values are at stake and how they are affected by different designs."
  },
  {
    id: "dfv_10",
    module: "Design for Values",
    topic: "Value Sensitive Design (VSD) — Three Investigations",
    question: "A VSD team is debating whether \"privacy\" in an electronic health record system means confidentiality of data or user control over data sharing. They are consulting philosophical literature and working out what the value implies in this context. This activity belongs to which VSD investigation?",
    options: {
      a: "Empirical investigation, which would involve surveying patients and staff to understand how they experience and prioritise different aspects of privacy in daily use",
      b: "Technical investigation, which would analyse the system's access-control architecture to determine how well it structurally enforces each possible conception of privacy",
      c: "Conceptual investigation",
      d: "Normative specification, which is the step in which agreed values are translated into measurable design requirements for the system's developers"
    },
    answer: "c",
    explanation: "Conceptual investigations aim at clarifying the values at stake and their meaning. Deciding which conception of privacy is appropriate is a conceptual activity, independent of empirical data or technical implementation."
  },
  {
    id: "dfv_11",
    module: "Design for Values",
    topic: "Value Sensitive Design (VSD) — Three Investigations",
    question: "An engineering team analyses the architecture of a proposed autonomous vehicle system to assess how well it supports the value of human autonomy, and identifies design alternatives that better preserve driver agency. This is an example of which VSD investigation?",
    options: {
      a: "Empirical investigation, which would instead involve interviewing or observing drivers to understand how they experience autonomy when interacting with driver-assistance systems",
      b: "Conceptual investigation, which would instead focus on defining what human autonomy means philosophically and what trade-offs exist between autonomy and safety",
      c: "Normative investigation, which would involve evaluating the moral acceptability of different automation levels against an external ethical framework",
      d: "Technical investigation"
    },
    answer: "d",
    explanation: "Technical investigations analyse designs and their operational principles to assess how well they support particular values, and conversely, to develop new designs that meet morally relevant values particularly well."
  },
  {
    id: "dfv_12",
    module: "Design for Values",
    topic: "Value Sensitive Design (VSD) — Three Investigations",
    question: "Which VSD investigation is primarily concerned with making trade-offs between values?",
    options: {
      a: "Empirical investigation, which is primarily concerned with gathering data about how affected people experience a technology and what values matter to them",
      b: "Conceptual investigation",
      c: "Technical investigation, which is primarily concerned with evaluating and redesigning the technical architecture of a system to better support identified values",
      d: "Stakeholder investigation, which maps out who the direct and indirect stakeholders are and what formal or informal roles they play in the design context"
    },
    answer: "b",
    explanation: "According to the reader, conceptual investigations aim at clarifying the values at stake and at making trade-offs between the various values. (This also matches the practice exam answer for the equivalent question.)"
  },
  {
    id: "dfv_13",
    module: "Design for Values",
    topic: "Value Sensitive Design (VSD) — Three Investigations",
    question: "A research team conducts surveys and interviews with elderly users of a new home-monitoring sensor to understand what values they consider important and how the technology affects their daily lives. This is an example of:",
    options: {
      a: "A technical investigation in VSD, which would instead analyse the sensor's architecture and data-processing logic to see how well the design structurally supports identified values",
      b: "An empirical investigation in VSD",
      c: "A conceptual investigation in VSD, which would instead focus on clarifying the meaning of values such as privacy and autonomy and making reasoned trade-offs between them",
      d: "A value specification exercise, which is the step at which agreed values are translated into concrete, testable design requirements for the engineering team"
    },
    answer: "b",
    explanation: "Collecting information about the experiences and contexts of affected people is the hallmark of empirical investigations in VSD."
  },
  {
    id: "dfv_14",
    module: "Design for Values",
    topic: "Value Sensitive Design (VSD) — Three Investigations",
    question: "VSD has been described as \"a conscious effort to design technologies that preserve human dignity, justice, welfare and human rights.\" What type of approach is VSD most closely related to?",
    options: {
      a: "Technology-push innovation, where the development of new technical capabilities drives the search for commercial applications without starting from societal needs",
      b: "Efficiency-based engineering optimisation, where design decisions are evaluated primarily by whether they reduce cost and maximise technical performance within given constraints",
      c: "Design for Values / ethics-by-design",
      d: "Market-pull product development, where consumer demand and commercial viability are the primary criteria guiding which products are developed and how"
    },
    answer: "c",
    explanation: "The reader explicitly states that VSD represents a conscious effort in the Design for Values tradition, alongside other approaches like value-based design, ethically aligned design, privacy-by-design, and safety-by-design."
  },
  {
    id: "dfv_15",
    module: "Design for Values",
    topic: "Stakeholders: Direct and Indirect",
    question: "Which of the following is the best definition of a direct stakeholder in Design for Values?",
    options: {
      a: "Anyone who will be affected by the technology, including future generations and non-human entities whose interests may be impacted over the long term",
      b: "Someone who directly uses or interacts with the technology, or who has a formal role in the project or process (such as a regulator)",
      c: "Only the end users who purchase and operate the technology, excluding any third parties who may encounter it incidentally",
      d: "Stakeholders whose values should always take priority in design decisions because they bear the most direct personal consequences of any design failure"
    },
    answer: "b",
    explanation: "Direct stakeholders are those who directly use or interact with the technology, or who have a formal role in the project, decision, or process — such as regulatory authorities. Indirect stakeholders are those merely affected by it."
  },
  {
    id: "dfv_16",
    module: "Design for Values",
    topic: "Stakeholders: Direct and Indirect",
    question: "A city deploys a new waste-sorting robot at a recycling plant. Which of the following would be classified as an indirect stakeholder?",
    options: {
      a: "The plant operators who load waste into the machine daily and adjust its sorting parameters",
      b: "The environmental regulator who certifies the equipment and oversees its compliance with emission rules",
      c: "Residents of a nearby neighbourhood whose air quality may be affected by the plant's operations",
      d: "The maintenance engineers who service the robot and keep it operating within specification"
    },
    answer: "c",
    explanation: "Nearby residents are indirectly affected — they do not use or have a formal role regarding the machine, but they experience its consequences. Operators, the regulator, and maintenance engineers all interact with or have formal roles regarding the technology."
  },
  {
    id: "dfv_17",
    module: "Design for Values",
    topic: "Stakeholders: Direct and Indirect",
    question: "When designing cybersecurity tools, the reader notes that hackers and cybercriminals are technically indirect stakeholders. What does the reader say about how their values should be treated?",
    options: {
      a: "Their values should be given equal weight to those of legitimate users, since understanding adversarial perspectives leads to more robust and secure system design",
      b: "Their perspective is irrelevant and should be completely ignored, because including criminal viewpoints in the design process would compromise the ethical integrity of the project",
      c: "It may be useful to understand their practices to design better tools, but their criminal values need not be accommodated in the design",
      d: "They should be included as direct stakeholders because they interact with the technology, even though their interaction is unauthorised and contrary to the use plan"
    },
    answer: "c",
    explanation: "The reader states that while knowing the viewpoint and practices of cybercriminals may help design better tools, you would not necessarily want to accommodate their (criminal) values in your design."
  },
  {
    id: "dfv_18",
    module: "Design for Values",
    topic: "Stakeholders: Direct and Indirect",
    question: "A persona is used in stakeholder analysis when:",
    options: {
      a: "There are too many direct stakeholders to interview efficiently, so a random sample is selected and a statistical profile is constructed to represent the whole group's range of needs",
      b: "It is not possible to talk to stakeholders directly, and a fictional character is created to represent a stakeholder group and explore how the technology might affect them",
      c: "The design team wants to avoid the influence of real stakeholder opinions, ensuring that design decisions remain technically neutral and free from subjective user preferences",
      d: "Regulatory requirements mandate the use of fictional test cases to demonstrate that the design has been evaluated against a representative range of hypothetical user profiles"
    },
    answer: "b",
    explanation: "The reader defines a persona as a fictional character representing a stakeholder or group, used when direct contact is not possible, to think about how a technology will be used and what values are relevant."
  },
  {
    id: "dfv_19",
    module: "Design for Values",
    topic: "Stakeholders: Direct and Indirect",
    question: "Which of the following is NOT typically a direct stakeholder in the development of a new public transport app?",
    options: {
      a: "Commuters who will use the app to plan their journeys",
      b: "The transport authority that regulates public transit services",
      c: "Software developers building the application",
      d: "Future generations who may benefit from reduced car use"
    },
    answer: "d",
    explanation: "Future generations are indirectly affected (they do not use or have a formal role in the project now) — this mirrors the practice exam example. Commuters, the regulator, and developers all have direct use or formal roles."
  },
  {
    id: "dfv_20",
    module: "Design for Values",
    topic: "Stakeholders: Direct and Indirect",
    question: "The reader mentions that crash test dummies used for decades were modelled on an average male body. This is cited as an example of:",
    options: {
      a: "Deliberate moralization of technology to favour male drivers, in which engineers intentionally embedded a gendered value into the testing protocol to meet manufacturer preferences",
      b: "A bias in design resulting from failure to consider all relevant stakeholders — specifically women",
      c: "An embedded value of efficiency at the expense of safety, where testing costs were minimised by using a single standardised dummy rather than a more representative test suite",
      d: "A value conflict between safety and cost that was resolved using thresholds, where regulators set minimum protection standards without requiring dummies representing all body types"
    },
    answer: "b",
    explanation: "The reader presents the crash dummy example in the \"sexist and racial bias in design\" box to illustrate how failing to properly consider all relevant stakeholders (women) leads to biased designs with real safety consequences."
  },
  {
    id: "dfv_21",
    module: "Design for Values",
    topic: "Value Hierarchy: Values, Norms, and Design Requirements",
    question: "According to Van de Poel's values hierarchy, which is the correct order of the three layers from most abstract (top) to most concrete (bottom)?",
    options: {
      a: "Norms → Values → Design requirements, moving from prescriptive rules up to abstract principles",
      b: "Design requirements → Norms → Values, moving from concrete specifications up to abstract goals",
      c: "Values → Norms → Design requirements",
      d: "Values → Design requirements → Norms, skipping the intermediate prescriptive layer entirely"
    },
    answer: "c",
    explanation: "The values hierarchy (Figure 3 in the reader) has Values at the top, Norms in the middle, and Design requirements at the bottom. This is the standard three-layer structure from Van de Poel (2013)."
  },
  {
    id: "dfv_22",
    module: "Design for Values",
    topic: "Value Hierarchy: Values, Norms, and Design Requirements",
    question: "In a values hierarchy, the bottom-up relation between layers is described as:",
    options: {
      a: "Specification — lower elements specify higher elements, translating abstract values into measurable criteria at each successive level",
      b: "\"For the sake of\" — lower elements are strived for for the sake of higher elements",
      c: "Derivation — each layer is logically derived from the one above through a formal inference procedure that guarantees consistency across levels",
      d: "Commensuration — each layer translates values into monetary terms so that trade-offs between different levels can be calculated in a cost-benefit analysis"
    },
    answer: "b",
    explanation: "The reader explicitly states that bottom-up, the relation is \"for the sake of\": lower-level elements are strived for for the sake of higher-level elements. Top-down, the relation is specification."
  },
  {
    id: "dfv_23",
    module: "Design for Values",
    topic: "Value Hierarchy: Values, Norms, and Design Requirements",
    question: "A design team working on a chicken housing system writes: \"Each hen must have at least 450 cm² of floor area.\" In a values hierarchy, this statement is best classified as a:",
    options: {
      a: "Value, representing the ultimate ethical goal that gives meaning and justification to all lower-level decisions in the design process",
      b: "Norm, which is a more specific prescriptive statement that lies between the abstract value and the concrete technical specification",
      c: "Design requirement",
      d: "Use plan, which is the document specifying how the technology is intended to be operated and for what purposes during normal use"
    },
    answer: "c",
    explanation: "The reader uses this exact example (from EU Directive 88/116/EEC) to illustrate a design requirement — a concrete, measurable specification at the bottom of the values hierarchy, strived for for the sake of the norm \"enough living space,\" which in turn is for the sake of the value \"animal welfare.\""
  },
  {
    id: "dfv_24",
    module: "Design for Values",
    topic: "Value Hierarchy: Values, Norms, and Design Requirements",
    question: "A norm in the values hierarchy for a chemical plant states: \"The design must minimise explosion risk.\" This norm is a specification of which underlying value?",
    options: {
      a: "Environmental sustainability, which would instead be specified by norms concerning emissions, waste handling, and long-term ecological impact of plant operations",
      b: "Efficiency, which would instead be specified by norms concerning energy use, throughput, and the ratio of inputs to outputs in the production process",
      c: "Safety",
      d: "Justice, which would instead be specified by norms concerning fair distribution of risks and benefits among the plant's workers, neighbours, and the wider public"
    },
    answer: "c",
    explanation: "The reader uses safety in chemical plant design as an example, noting it may be specified in terms of minimising explosion risks. The norm is a specification (top-down) of the value of safety."
  },
  {
    id: "dfv_25",
    module: "Design for Values",
    topic: "Value Hierarchy: Values, Norms, and Design Requirements",
    question: "The quality criterion for a values hierarchy specification states that:",
    options: {
      a: "The design requirements must be the cheapest solution available, so that cost-effectiveness is embedded as a constraint at the bottom of the hierarchy",
      b: "Meeting the design requirements must count as an instance of properly meeting the specified value in the given context",
      c: "All stakeholders must unanimously agree on every layer of the hierarchy before the design can proceed to the next phase of development",
      d: "The norms must be expressed in quantitative, measurable terms so that compliance can be objectively verified against numerical targets"
    },
    answer: "b",
    explanation: "The reader states that a values hierarchy meets its quality criterion if meeting the design requirements would count as an instance of properly meeting the value you are specifying for the specific context."
  },
  {
    id: "dfv_26",
    module: "Design for Values",
    topic: "Value Hierarchy: Values, Norms, and Design Requirements",
    question: "Which of the following best describes the top-down direction of a values hierarchy?",
    options: {
      a: "Design requirements justify the norms above them by demonstrating that concrete technical choices provide a rational basis for the more abstract principles",
      b: "Values are specified into norms, which are further specified into design requirements",
      c: "Design requirements are aggregated to reconstruct underlying values by grouping measurable criteria until an abstract principle becomes visible",
      d: "Norms are derived empirically from observed user behaviour, so that what people actually do in practice is elevated into a prescriptive standard for future designs"
    },
    answer: "b",
    explanation: "Top-down in a values hierarchy is the relation of specification: values are specified into norms, and norms are further specified into concrete design requirements."
  },
  {
    id: "dfv_27",
    module: "Design for Values",
    topic: "Value Incommensurability",
    question: "Two values are said to be incommensurable when:",
    options: {
      a: "They are equally important and therefore cancel each other out, making it impossible to prefer one over the other regardless of the design context",
      b: "They cannot be expressed or measured on a common scale or in terms of a common value measure",
      c: "They conflict and one must always be sacrificed for the other, so that satisfying either value fully makes it structurally impossible to satisfy the other at all",
      d: "They can only be compared using monetary units, which means a cost-benefit analysis is required before any design trade-off can be made between them"
    },
    answer: "b",
    explanation: "The reader's definition: \"Two or more values are incommensurable if they cannot be expressed or measured on a common scale or in terms of a common value measure.\""
  },
  {
    id: "dfv_28",
    module: "Design for Values",
    topic: "Value Incommensurability",
    question: "Value incommensurability poses a challenge for cost-benefit analysis (CBA) primarily because:",
    options: {
      a: "CBA cannot use discount rates to compare future and present costs when the values in question have no market price and no observable willingness-to-pay figure",
      b: "CBA is only applicable to private companies, not public projects, because government agencies are not permitted to assign monetary values to human rights or dignity",
      c: "CBA requires all values to be expressed on a common (usually monetary) scale, which presupposes commensurability that may not exist",
      d: "CBA ignores the views of indirect stakeholders by treating only the preferences of paying customers as legitimate inputs into the valuation calculation"
    },
    answer: "c",
    explanation: "The reader explains that CBA expresses all values in monetary units, which presupposes a common scale. If values are incommensurable, this presupposition is problematic — some values may resist being traded off against money."
  },
  {
    id: "dfv_29",
    module: "Design for Values",
    topic: "Value Incommensurability",
    question: "\"Protected\" or \"sacred\" values are relevant to incommensurability because:",
    options: {
      a: "They are legally protected and therefore cannot be included in any engineering decision or cost-benefit calculation without prior approval from a judicial authority",
      b: "They are constitutive of certain goods or relationships, and accepting a trade-off for them may undermine the very thing being valued",
      c: "They can only be measured on a ratio scale and are therefore more reliable in Multi-Criteria Analysis than values that admit only an ordinal ranking",
      d: "They are values that all stakeholders in a design project agree are most important, which means they must be satisfied first before any other design criterion is addressed"
    },
    answer: "b",
    explanation: "The reader states that incommensurability and resistance to trade-offs may be constitutive of certain values or goods. For example, accepting money for betraying a friend may undermine the very value of friendship. Such values are \"protected\" or \"sacred.\""
  },
  {
    id: "dfv_30",
    module: "Design for Values",
    topic: "Value Incommensurability",
    question: "A philosopher who argues that all moral values can ultimately be expressed in terms of one overarching super-value (such as human happiness) is known as a:",
    options: {
      a: "Value pluralist, who holds instead that there are multiple irreducible values that cannot all be ranked or reduced to a single common currency",
      b: "Value monist",
      c: "Contingent validator, who holds that a value is only valid if it can be empirically confirmed as something people are willing to pay for under market conditions",
      d: "Threshold analyst, who holds that each value should be protected up to a minimum acceptable level and that further trade-offs are only permissible above that floor"
    },
    answer: "b",
    explanation: "The reader defines value monism as the position that all values can ultimately be expressed in terms of one overarching value, and that value conflicts can be solved by recourse to this super value."
  },
  {
    id: "dfv_31",
    module: "Design for Values",
    topic: "Value Incommensurability",
    question: "Contingent valuation is a technique used in cost-benefit analysis that:",
    options: {
      a: "Sets minimum acceptable thresholds for each value independently, so that a design must meet every threshold before any trade-off between values is considered permissible",
      b: "Asks people how much they are willing to pay for a certain level of safety or sustainability in order to assign a monetary value to it",
      c: "Ranks design alternatives on an ordinal scale across multiple criteria, assigning relative scores rather than monetary values to each option's performance on each dimension",
      d: "Resolves value conflicts through philosophical reasoning and respecification by reconceiving a norm so that two previously conflicting values can both be satisfied"
    },
    answer: "b",
    explanation: "The reader defines contingent valuation as an approach to express values like safety or sustainability in monetary units by asking people how much they are willing to pay for a certain level of that value."
  },
  {
    id: "dfv_32",
    module: "Design for Values",
    topic: "Technological Mediation",
    question: "Technological mediation refers to the idea that:",
    options: {
      a: "Technologies act as neutral channels connecting users with their environment, transmitting intentions and information without introducing any distortion or value effects",
      b: "Technologies are impactful mediators that shape how people perceive the world and act in it",
      c: "Technologies always realize the values their designers intended, so long as users follow the use plan without deviation",
      d: "Technologies mediate economic transactions between producers and consumers by setting the terms under which goods and services are exchanged in a market"
    },
    answer: "b",
    explanation: "The reader defines technological mediation (following Latour, Ihde, Verbeek) as technologies being impactful mediators that shape how people use technologies, how they experience the world, and what they do — not neutral intermediaries."
  },
  {
    id: "dfv_33",
    module: "Design for Values",
    topic: "Technological Mediation",
    question: "A chainsaw is designed with a lock-out switch that requires the user to press two separate controls simultaneously before the blade activates. This is an example of which form of technological mediation?",
    options: {
      a: "Nudging, which would instead place the safer operating mode as the default option while still allowing the user to override it with a conscious additional action",
      b: "Feedback, which would instead provide the user with information about the physical forces or dangers involved without constraining which actions are available",
      c: "Forcing",
      d: "Persuasion, which would instead present the user with messages or warnings designed to change their attitude toward safe operation through reasoned argument"
    },
    answer: "c",
    explanation: "The reader uses the chainsaw lock-out switch as the explicit example of forcing — the design forces users to use two hands, making it structurally impossible to operate the saw unsafely in that respect."
  },
  {
    id: "dfv_34",
    module: "Design for Values",
    topic: "Technological Mediation",
    question: "A canteen places healthy food items at eye level and at the front of the serving counter, while unhealthy options remain available further back. This design strategy is best described as:",
    options: {
      a: "Forcing, which would instead make it structurally impossible to select unhealthy food, for example by removing it from the menu entirely or behind a locked display case",
      b: "Nudging",
      c: "Feedback, which would instead present diners with information about the caloric or nutritional content of each item at the point of selection to influence their choice through data",
      d: "Moralization, which is the broader concept of intentionally shaping user behaviour through design, of which nudging, forcing, and feedback are all specific subcategories"
    },
    answer: "b",
    explanation: "The reader explicitly gives this example (healthy food in front in the canteen) as an illustration of nudging — adapting the choice environment to steer people in a certain direction without banning options."
  },
  {
    id: "dfv_35",
    module: "Design for Values",
    topic: "Technological Mediation",
    question: "A fitness app shows users their daily step count and a graph of their activity over the week. Users become more aware of how sedentary they are and begin walking more. What type of technological mediation is this?",
    options: {
      a: "Forcing, which would instead use technical means to compel the user to exercise, for example by locking certain phone functions until a step-count target is reached",
      b: "Nudging, which would instead structure the choice environment — for instance by making it easier to select a walking route — without displaying information or consequences",
      c: "Feedback",
      d: "Ethical governance, which is a broader institutional process of oversight and accountability rather than a specific design mechanism embedded in a product"
    },
    answer: "c",
    explanation: "The reader describes apps that show you daily distances walked or give insights into carbon footprints as examples of technologies that give users feedback on their behaviour or show consequences of their behaviour."
  },
  {
    id: "dfv_36",
    module: "Design for Values",
    topic: "Technological Mediation",
    question: "A car's engine will not start unless the driver's seatbelt is fastened. What type of technological mediation does this represent?",
    options: {
      a: "Nudging — it steers the driver towards safety without banning alternatives",
      b: "Forcing — it makes it physically impossible to drive without wearing the seatbelt",
      c: "Feedback — it informs the driver about the safety consequences of not buckling up",
      d: "Respecification — it redefines what counts as safe driving by changing the underlying norm from passive belt availability to mandatory belt engagement before ignition"
    },
    answer: "b",
    explanation: "By making it impossible to start the car without the seatbelt, the design forces a particular behaviour. Nudging would be a warning signal; feedback would be information. The automatic seatbelt case in the reader is discussed in the context of forcing and the value conflict with freedom."
  },
  {
    id: "dfv_37",
    module: "Design for Values",
    topic: "Technological Mediation",
    question: "One ethical concern raised about the moralization of technology is that it may undermine the moral autonomy of users. This means:",
    options: {
      a: "Users lose financial independence when they rely on expensive moralizing devices, which creates an economic barrier that disproportionately affects lower-income groups",
      b: "Users may be prevented from making their own reasoned moral choices, since the technology enforces behaviour instead",
      c: "Moral values are no longer relevant once they are built into a device, because the built-in constraints substitute for personal ethical reflection and make it redundant",
      d: "Designers are no longer morally responsible for technology once it is deployed, since responsibility transfers to users as soon as they accept the product's terms of use"
    },
    answer: "b",
    explanation: "The reader explicitly identifies the concern that moralizing technologies may undermine users' moral autonomy — their ability to make their own reasoned moral choices — and raises paternalism as a related concern."
  },
  {
    id: "dfv_38",
    module: "Design for Values",
    topic: "Responsible Innovation — Four Process Criteria",
    question: "Which of the following is NOT one of the four process criteria for responsible innovation as described in the reader?",
    options: {
      a: "Anticipation — proactively identifying possible consequences and risks before deployment",
      b: "Inclusiveness — ensuring all relevant stakeholders have a voice in the innovation process",
      c: "Profitability",
      d: "Reflexivity — prompting actors to reflect on the values and goals the innovation should serve"
    },
    answer: "c",
    explanation: "The four criteria are anticipation, inclusiveness, reflexivity, and responsiveness. Profitability is not among them — it is an instrumental concern that responsible innovation explicitly goes beyond."
  },
  {
    id: "dfv_39",
    module: "Design for Values",
    topic: "Responsible Innovation — Four Process Criteria",
    question: "The anticipation criterion for responsible innovation requires that:",
    options: {
      a: "All stakeholders reach consensus on the desired outcomes of an innovation before the development process begins, ensuring alignment from the first stage onward",
      b: "Innovation processes are organised so that possible consequences — including side-effects and risks — are anticipated and fed back into the innovation process",
      c: "Innovators adapt immediately to any new societal concern, even if it contradicts earlier design decisions, because responsiveness to emerging values takes priority over continuity",
      d: "Innovators predict the future impacts of technology with complete accuracy by using scenario analysis and quantitative modelling before committing to a development path"
    },
    answer: "b",
    explanation: "The reader's definition: an innovation process is anticipatory if it is organised so that possible consequences, including side-effects and risks, are anticipated and fed back into the innovation process. It is about anticipation, not prediction."
  },
  {
    id: "dfv_40",
    module: "Design for Values",
    topic: "Responsible Innovation — Four Process Criteria",
    question: "The Collingridge dilemma describes the problem that:",
    options: {
      a: "Stakeholders always disagree about which values matter most in early-stage innovation, making it impossible to build a shared normative framework until the technology is already deployed and tested",
      b: "In early phases of technological development we know too little to direct technology in desirable directions, while at later stages technology is already too embedded in society to change",
      c: "Cost-benefit analysis cannot account for incommensurable values, so decision-makers are forced to use qualitative methods that introduce subjective bias into the overall evaluation process",
      d: "Designers cannot simultaneously satisfy both direct and indirect stakeholders because their interests diverge in ways that no technical solution or respecification can ever fully resolve"
    },
    answer: "b",
    explanation: "The reader defines the Collingridge dilemma as the tension between early-phase ignorance (we don't yet know the consequences) and late-phase lock-in (it's too embedded to change). Responsible innovation tries to address this through anticipation and responsiveness."
  },
  {
    id: "dfv_41",
    module: "Design for Values",
    topic: "Responsible Innovation — Four Process Criteria",
    question: "An innovation process is reflexive if:",
    options: {
      a: "It responds immediately to market feedback and adjusts the product accordingly, so that commercial indicators serve as the primary signal for when and how to change direction",
      b: "It involves only those stakeholders who are directly affected by the technology, ensuring that all consultations remain relevant and focused on people with skin in the game",
      c: "It stimulates the involved actors to reflect on the values, goals, assumptions, and needs that the innovation is meant to serve",
      d: "It predicts all possible social consequences before deployment by requiring a mandatory impact assessment covering every likely use case and misuse scenario"
    },
    answer: "c",
    explanation: "The reader's definition of reflexivity: an innovation process is reflexive if it stimulates (first- and second-order) reflection on relevant goals, values, and underlying assumptions."
  },
  {
    id: "dfv_42",
    module: "Design for Values",
    topic: "Responsible Innovation — Four Process Criteria",
    question: "Second-order learning in the context of reflexivity means:",
    options: {
      a: "Learning technical skills to better implement an already-defined design goal, such as mastering a new manufacturing technique that reduces production costs",
      b: "Learning about the goals and values themselves that the innovation process should aim for, which may result in new or changed goals",
      c: "Learning from second-hand sources such as published studies rather than direct user feedback, so that the team's knowledge base is grounded in peer-reviewed evidence",
      d: "Learning how to better achieve established goals and values without questioning the goals themselves, which corresponds to first-order learning in the distinction drawn by the reader"
    },
    answer: "b",
    explanation: "The reader distinguishes first-order learning (how to better achieve given goals) from second-order learning (learning about what goals and values to aim for). Second-order learning can change the goals themselves."
  },
  {
    id: "dfv_43",
    module: "Design for Values",
    topic: "Responsible Innovation — Four Process Criteria",
    question: "A technology company developing a new social media platform holds workshops with disability advocates, elderly users, journalists, and policymakers — groups not typically involved in their development process — to gather diverse perspectives early in the design phase. This best exemplifies:",
    options: {
      a: "Anticipation, because the company is proactively identifying potential societal consequences and risks before the platform is deployed to its full user base",
      b: "Reflexivity, because the workshops prompt the development team to question their underlying assumptions about who uses social media and for what purposes",
      c: "Inclusiveness",
      d: "Responsiveness, because the company is adapting its development approach in reaction to concerns that have been raised by underrepresented groups outside the organisation"
    },
    answer: "c",
    explanation: "Inclusiveness means all relevant stakeholders are involved in the innovation process and have a say. Including under-represented groups (elderly users, disability advocates) early in the process directly addresses the inclusiveness criterion."
  },
  {
    id: "dfv_44",
    module: "Design for Values",
    topic: "Responsible Innovation — Four Process Criteria",
    question: "A pharmaceutical company, after observing unexpected side-effects in post-marketing surveillance (Phase 4 trials), reformulates its drug and updates its prescribing guidelines. This is an example of which responsible innovation criterion?",
    options: {
      a: "Anticipation, because the company had a Phase 4 surveillance programme in place designed to detect exactly this kind of unforeseen consequence before widespread harm occurs",
      b: "Inclusiveness, because updating the prescribing guidelines ensures that patient groups previously underrepresented in clinical trials are now explicitly accounted for in the dosing advice",
      c: "Reflexivity, because the company is questioning its original assumptions about the drug's safety profile and revising its understanding of the values the product should serve",
      d: "Responsiveness"
    },
    answer: "d",
    explanation: "Responsiveness requires that the innovation process responds to the values and needs of society and to new insights gained along the innovation pathway. Adapting the drug after real-world evidence emerges is a paradigm case of responsiveness."
  },
  {
    id: "dfv_45",
    module: "Design for Values",
    topic: "Responsible Innovation — Four Process Criteria",
    question: "Which of the following is a principled (non-consequentialist) argument for responsible innovation?",
    options: {
      a: "Responsible innovation will increase the market acceptance of new products by building public trust and reducing the risk of consumer boycotts or reputational damage",
      b: "Responsible innovation leads to more efficient use of research resources by identifying value conflicts early, before expensive late-stage redesigns become necessary",
      c: "Since technological innovations affect society to the same degree that laws and governmental policies do, democratic control over them is warranted",
      d: "Responsible innovation prevents costly recalls and liability claims by ensuring that potential harms are identified and mitigated before products reach the market"
    },
    answer: "c",
    explanation: "The reader presents the democratic control argument as the principled argument for responsible innovation: because technologies affect society comparably to laws, the same democratic safeguards should apply. Options a, b, and d are consequentialist/instrumental arguments."
  },
  {
    id: "dfv_46",
    module: "Design for Values",
    topic: "Value Conflict Resolution",
    question: "Which of the following methods for handling value conflicts does NOT assume the commensurability of values?",
    options: {
      a: "Cost-benefit analysis",
      b: "Multiple criteria analysis",
      c: "Setting thresholds",
      d: "Both a and b"
    },
    answer: "c",
    explanation: "CBA and MCA both presuppose that the value of options can be measured and compared (commensurability). Setting thresholds avoids direct trade-offs between values — each value is evaluated independently against a minimum acceptable level."
  },
  {
    id: "dfv_47",
    module: "Design for Values",
    topic: "Value Conflict Resolution",
    question: "A key disadvantage of Multiple Criteria Analysis (MCA) compared to Cost-Benefit Analysis is that:",
    options: {
      a: "MCA cannot handle more than two values simultaneously, which limits its usefulness for complex design decisions involving a broad range of competing criteria",
      b: "MCA results can depend on the measurement scale chosen, leading to potentially arbitrary outcomes",
      c: "MCA requires expressing all values in monetary terms, which introduces the same commensurability assumption that makes cost-benefit analysis controversial in the first place",
      d: "MCA does not allow different values to be weighted differently, so all criteria are treated as equally important regardless of their moral priority in the design context"
    },
    answer: "b",
    explanation: "The reader demonstrates with the refrigerant coolant example (Tables 2 and 3) that changing from an ordinal to an interval scale can reverse the outcome in MCA — the result depends on the scale chosen rather than the inherent properties of the options."
  },
  {
    id: "dfv_48",
    module: "Design for Values",
    topic: "Value Conflict Resolution",
    question: "In the context of the alternative refrigerant design case, the switch from specifying safety as \"non-flammability of coolant\" to \"low explosion risk of the whole refrigerator\" is an example of:",
    options: {
      a: "Cost-benefit analysis, where the monetary cost of using a flammable refrigerant is weighed against the monetary benefit of improved efficiency and lower production costs",
      b: "Setting a threshold, where the explosion risk is capped at a maximum acceptable level independently of how the other design criteria perform",
      c: "Respecification",
      d: "Technical innovation, where an entirely new chemical compound is synthesised that is both non-flammable and has better thermodynamic performance than existing refrigerants"
    },
    answer: "c",
    explanation: "The reader describes this exact case as the paradigm example of respecification: the safety value was respecified from a requirement for non-flammable coolant to a requirement for low overall explosion risk, allowing flammable coolants like isobutane to become acceptable."
  },
  {
    id: "dfv_49",
    module: "Design for Values",
    topic: "Value Conflict Resolution",
    question: "The Eastern Scheldt storm surge barrier in the Netherlands — a barrier that is normally open but can be closed during floods — is cited as an example of which method for resolving value conflicts?",
    options: {
      a: "Cost-benefit analysis — calculating the monetary value of flood prevention against the economic cost of ecological disruption and then choosing the option with the highest net benefit",
      b: "Thresholds — setting a minimum safety level that all designs must meet independently of ecological concerns, then selecting the cheapest option that clears that threshold",
      c: "Innovation — developing a new technical option that satisfied both safety and ecological values simultaneously",
      d: "Respecification — redefining what counts as adequate flood protection so that a design involving tidal exchange could qualify as meeting the safety norm"
    },
    answer: "c",
    explanation: "The reader uses the Eastern Scheldt barrier as the main example of the innovation method: a creative technical solution that resolved the conflict between safety (flood protection) and ecological values (preserving the tidal estuary) by developing a new option that neither original position had considered."
  },
  {
    id: "dfv_50",
    module: "Design for Values",
    topic: "Value Conflict Resolution",
    question: "Which of the following is a key advantage of the respecification approach to value conflicts over cost-benefit analysis?",
    options: {
      a: "It is faster and requires less stakeholder involvement, making it suitable for time-pressured design decisions where consultation would cause costly delays",
      b: "It may resolve a conflict while still doing justice to all conflicting values, without needing to make them commensurable or define thresholds",
      c: "It always produces a unique and definitive solution to any value conflict, eliminating the need for further deliberation once the new norm formulation has been agreed upon",
      d: "It is mandated by most national engineering codes and standards, which require designers to attempt respecification before resorting to trade-off methods such as CBA"
    },
    answer: "b",
    explanation: "The reader states that respecification's advantage is that it might solve a value conflict while still doing justice to the conflicting values and without the need to make values commensurable or define thresholds — unlike CBA or MCA."
  },
  {
    id: "dfv_51",
    module: "Design for Values",
    topic: "Value Conflict Resolution",
    question: "A discount rate in cost-benefit analysis refers to:",
    options: {
      a: "A reduction in design costs achieved through economies of scale, where larger production volumes lower the unit cost and therefore change the relative attractiveness of design alternatives",
      b: "The rate used to discount future benefits or costs, reflecting that money now is worth more than the same amount in the future",
      c: "The percentage by which one value must be reduced to make another value feasible, representing the rate of trade-off between two competing design criteria in an MCA",
      d: "A threshold below which design alternatives are considered too costly to pursue, removing them from further consideration before the main value trade-off analysis is conducted"
    },
    answer: "b",
    explanation: "The reader defines the discount rate as the rate used in CBA to discount future benefits (or costs), because 1 dollar now is worth more than 1 dollar in 10 years' time."
  },
  {
    id: "dfv_52",
    module: "Design for Values",
    topic: "Value Conflict Resolution",
    question: "A government sets a legal minimum noise level for residential areas near an airport — all designs must stay below this level, but no trade-offs are made between noise and other values like cost. This is an example of resolving a value conflict through:",
    options: {
      a: "Cost-benefit analysis, where the monetised harm of noise exposure is compared to the monetised benefit of airport operations and an optimal noise level is calculated",
      b: "Multiple criteria analysis, where noise is scored against other criteria such as cost and connectivity and the design with the highest weighted total score is selected",
      c: "Thresholds",
      d: "Respecification, where the concept of acceptable noise is redefined so that new sound-insulation technology allows higher decibel levels to be treated as equivalent to the old lower levels"
    },
    answer: "c",
    explanation: "Setting a threshold is defining a minimum (or maximum) acceptable level for a value — in this case noise — below which a design must fall to be acceptable, without making direct trade-offs between noise and other values."
  },
  {
    id: "dfv_53",
    module: "Design for Values",
    topic: "Moralization of Technology",
    question: "The \"moralization of technology\" refers to:",
    options: {
      a: "The process by which engineers adopt a personal moral code during their professional training, guided by professional societies and ethics courses embedded in engineering curricula",
      b: "The deliberate design of technologies to shape the moral actions and decisions of their users",
      c: "The tendency of technology companies to issue public statements about their corporate values, signalling ethical commitments to consumers and regulators without changing product design",
      d: "The legal requirement for technologies to comply with ethical standards before receiving market certification, as enforced by regulatory bodies in sectors such as healthcare and aviation"
    },
    answer: "b",
    explanation: "The reader defines the moralization of technology as the deliberate use of design to shape the (moral) actions and decisions of users — going beyond passive mediation to intentional moral steering."
  },
  {
    id: "dfv_54",
    module: "Design for Values",
    topic: "Moralization of Technology",
    question: "Military robots equipped with an \"ethical governor\" — software that suppresses unethical lethal behaviour and can refuse commands that violate the laws of war — exemplify the moralization of technology. A potential concern with such systems is that:",
    options: {
      a: "They make military operations more expensive and less efficient, since the additional computing overhead required for real-time ethical reasoning slows targeting decisions",
      b: "Soldiers may treat the ethical governor as a \"moral buffer,\" allowing them to avoid taking personal moral responsibility for their actions",
      c: "They prevent any use of force, making military operations impossible, because the ethical constraints are set so conservatively that almost every engagement is prohibited",
      d: "They violate the principle of democratic control over technology, since the moral rules embedded in the governor were chosen by engineers rather than by elected representatives"
    },
    answer: "b",
    explanation: "The reader explicitly raises this concern: with ethical governors, humans simply exhibit behaviour desired by the designers rather than explicitly choosing to act morally, and they may tell themselves \"the robot made the decision,\" reducing personal moral reflection."
  },
  {
    id: "dfv_55",
    module: "Design for Values",
    topic: "Moralization of Technology",
    question: "Which of the following best explains why the moralization of technology may raise concerns about paternalism?",
    options: {
      a: "It increases the cost of products, disadvantaging lower-income users who cannot afford premium moralizing features and are therefore effectively excluded from safe use of the technology",
      b: "It assumes that designers know better than users how users should behave, potentially overriding users' own moral judgement",
      c: "It makes technologies less reliable because moral constraints add technical complexity, increasing the number of components that can fail and reducing overall system robustness",
      d: "It concentrates decision-making power in government regulators rather than engineers, who are better placed to understand the practical trade-offs involved in designing moral constraints"
    },
    answer: "b",
    explanation: "The reader states that moralization of technology raises questions about paternalism because it seems to suggest that designers know better how users should behave than the users themselves."
  },
  {
    id: "dfv_56",
    module: "Design for Values",
    topic: "Moralization of Technology",
    question: "According to the reader, a counter-argument to concerns about technological moralization is that:",
    options: {
      a: "Users always benefit from being guided by good design choices, so any reduction in individual freedom is outweighed by the aggregate improvement in user outcomes",
      b: "Technologies already mediate user behaviour anyway, so it is better to make deliberate choices about how they do so rather than leaving it to chance",
      c: "Engineers have a professional obligation to maximise user well-being by any available means, which includes overriding user preferences when those preferences lead to harmful outcomes",
      d: "Democratic processes have already approved the values embedded in moralizing technologies, so concerns about illegitimate imposition are answered by the prior political legitimation"
    },
    answer: "b",
    explanation: "The reader presents this counter-argument: technologies mediate behaviour regardless, so making this mediation deliberate and value-conscious is preferable to allowing it to happen accidentally."
  },
  {
    id: "dfv_57",
    module: "Design for Values",
    topic: "Moralization of Technology",
    question: "Prototyping and monitoring in the design process serve which of the following purposes in Design for Values?",
    options: {
      a: "They are primarily used to reduce production costs before full-scale manufacturing by identifying cheap component substitutions and streamlining the assembly process",
      b: "They help verify whether the designed artefact embeds the intended values, whether it realizes them in actual use, and whether additional values need to be considered",
      c: "They replace the need for empirical stakeholder investigations in VSD, since testing a prototype reveals all relevant user values without requiring separate interviews or surveys",
      d: "They are only relevant in the final certification stage and not during the design process itself, serving as a compliance check rather than a feedback mechanism for redesign"
    },
    answer: "b",
    explanation: "The reader lists three purposes for prototyping/testing/monitoring: (1) Does the artefact embed the intended values? (2) Does it realize them in actual use? (3) Are there additional values to consider or adjustments needed? All three go beyond mere cost reduction."
  },
  {
    id: "dfv_58",
    module: "Design for Values",
    topic: "Moralization of Technology",
    question: "The concept of a use plan is central to understanding embedded value because:",
    options: {
      a: "It is the legal contract between a designer and their client specifying design requirements, making it the binding document that determines whether the final product is accepted or rejected",
      b: "It describes how a technology is to be used and for what purposes, and embedded value is defined as the value realised when the technology is used according to this plan under normal circumstances",
      c: "It specifies the manufacturing process by which values are incorporated into physical products, providing step-by-step instructions for ensuring that each value is measurably present in the artefact",
      d: "It is equivalent to a values hierarchy and contains all norms and design requirements, serving as the single master document from which all design decisions at every level can be derived"
    },
    answer: "b",
    explanation: "The reader introduces the use plan as a key concept: designers design not just a material artefact but also, at least implicitly, a use plan. Embedded value is defined specifically as the value realised when the technology is used according to its use plan under normal circumstances."
  },
  {
    id: "dfv_59",
    module: "Design for Values",
    topic: "Moralization of Technology",
    question: "Four sources of value can be identified in a design project. Which of the following is NOT one of the four sources described in the reader?",
    options: {
      a: "The design brief and its explicit or implicit values, which set out the client's intentions and the constraints within which the design team must work",
      b: "The values of direct and indirect stakeholders, who are identified through stakeholder analysis and consulted through empirical investigations in the VSD process",
      c: "The market price signals from consumers at the time of sale",
      d: "Technical codes, standards, and general laws, which express shared societal values in the form of enforceable requirements that all designs in a given sector must satisfy"
    },
    answer: "c",
    explanation: "The reader identifies four sources: (1) the design brief, (2) stakeholder values, (3) the values of designers and the engineering profession, and (4) general social values expressed in laws, technical codes, and standards. Market price signals are not listed as a source."
  },
  {
    id: "dfv_60",
    module: "Design for Values",
    topic: "Moralization of Technology",
    question: "Responsible innovation is described as related to \"market pull\" rather than \"technology push.\" What does this mean in the context of responsible innovation?",
    options: {
      a: "Responsible innovation is primarily driven by what technologies are scientifically possible to build, starting from emerging capabilities and then searching for societal applications",
      b: "Responsible innovation extends market pull beyond economic demand to broader societal needs, challenges, and stakeholder values",
      c: "Responsible innovation relies on consumer price signals to determine which values to design for, using market data as a proxy for what society considers important",
      d: "Responsible innovation is driven by competitive pressures in the marketplace rather than ethical considerations, with societal concerns treated as constraints rather than goals"
    },
    answer: "b",
    explanation: "The reader states that responsible innovation is more in line with market pull but extends it beyond economic demand and direct users to a broader range of stakeholders and ultimately to societal challenges — moving from market demand to societal need."
  }
];

const techStrategiesQuestions = [
  {
    id: "ts_1",
    module: "Tech Strategies",
    topic: "Intellectual Property Overview",
    question: "Which of the following is NOT one of the five main types of intellectual property?",
    options: {
      a: "Trade secret — protecting confidential business information from competitors",
      b: "Copyright — automatically protecting original creative and literary works",
      c: "Trade union membership",
      d: "Design right — protecting the visual appearance or shape of a product"
    },
    answer: "c",
    explanation: "The five IP types are patent, copyright, design right, trademark, and trade secret. Trade union membership is not a category of IP."
  },
  {
    id: "ts_2",
    module: "Tech Strategies",
    topic: "Intellectual Property Overview",
    question: "A company's logo and brand name are best protected by which type of intellectual property?",
    options: {
      a: "Patent, which would require demonstrating that the logo represents a novel and inventive technical solution to a technical problem",
      b: "Design right, which protects the visual appearance of products but is typically used for the shape of physical objects rather than word marks or logos",
      c: "Copyright, which arises automatically but protects creative expression rather than identity signals and does not grant the exclusive right to use a mark in commerce",
      d: "Trademark"
    },
    answer: "d",
    explanation: "Trademarks protect brand names and logos. They can be renewed indefinitely, making them suitable for long-lived brand identifiers."
  },
  {
    id: "ts_3",
    module: "Tech Strategies",
    topic: "Intellectual Property Overview",
    question: "Which IP type is obtained automatically upon creation, without any registration or application?",
    options: {
      a: "Patent, which requires a formal application, examination, and grant procedure before any exclusive right is established",
      b: "Trademark, which must be registered with the relevant national or regional office to obtain the full range of exclusive rights",
      c: "Copyright",
      d: "Design right, which in many jurisdictions requires registration with an intellectual property office before it can be enforced against third parties"
    },
    answer: "c",
    explanation: "Copyright arises automatically at the moment a work is created. No application or registration is required, unlike patents, trademarks, and design rights."
  },
  {
    id: "ts_4",
    module: "Tech Strategies",
    topic: "Intellectual Property Overview",
    question: "Which of the following correctly pairs an IP type with its typical maximum duration of protection?",
    options: {
      a: "Patent — renewable indefinitely, as long as the owner continues to pay the annual renewal fees and the patent is not successfully challenged",
      b: "Trademark — 20 years from filing, after which the mark enters the public domain and can be freely used by any competitor",
      c: "Trade secret — infinite, as long as secrecy is maintained",
      d: "Copyright — exactly 50 years from creation, regardless of whether the author is still alive or how long ago the work was first published"
    },
    answer: "c",
    explanation: "A trade secret lasts as long as the information is kept confidential; there is no fixed expiry. Patents last 20 years; trademarks are renewable indefinitely; copyright lasts at least 50 years after the author's death (not after creation)."
  },
  {
    id: "ts_5",
    module: "Tech Strategies",
    topic: "Intellectual Property Overview",
    question: "An engineer invents a new manufacturing process and wants exclusive control over it for a limited period while publicly disclosing the details. Which IP type best fits this goal?",
    options: {
      a: "Trade secret, which would protect the process indefinitely but would require maintaining confidentiality and would provide no protection against independent discovery by a competitor",
      b: "Patent",
      c: "Design right, which protects the visual or ornamental appearance of a product rather than the technical method by which it is produced",
      d: "Trademark, which protects the brand name or logo associated with a product rather than the underlying process used to manufacture it"
    },
    answer: "b",
    explanation: "A patent grants exclusive rights for 20 years in exchange for full public disclosure of the invention. A trade secret would keep the process secret but provides no guaranteed exclusivity if independently discovered."
  },
  {
    id: "ts_6",
    module: "Tech Strategies",
    topic: "Intellectual Property Overview",
    question: "Which IP type specifically protects the visual appearance or shape of a product?",
    options: {
      a: "Patent, which instead protects the technical function or inventive concept underlying a product rather than its ornamental or aesthetic characteristics",
      b: "Copyright, which instead protects original creative expression such as written works, music, and software code rather than the shape of manufactured products",
      c: "Trademark, which instead protects brand names and logos used to distinguish the goods or services of one company from those of competitors",
      d: "Design right"
    },
    answer: "d",
    explanation: "Design rights protect the ornamental or aesthetic appearance of a product, including its shape, lines, colours, and contours. Patents protect the functional technical invention, not the appearance."
  },
  {
    id: "ts_7",
    module: "Tech Strategies",
    topic: "Intellectual Property Overview",
    question: "Which of the following is true about how a trademark differs from all other IP types?",
    options: {
      a: "A trademark is obtained automatically without registration, arising at the moment the mark is first used in commerce in the relevant territory",
      b: "A trademark has a fixed duration of 20 years, after which it must be re-examined before a further term of protection can be granted",
      c: "A trademark can be maintained indefinitely through renewal",
      d: "A trademark requires disclosure of a technical invention, because the registration process involves submitting a full technical specification of how the mark is used in products"
    },
    answer: "c",
    explanation: "Trademarks are unique in that they can last forever as long as renewal fees are paid and the mark remains in use. All other IP types either expire or depend on continuous secrecy."
  },
  {
    id: "ts_8",
    module: "Tech Strategies",
    topic: "Patents: Conditions of Patentability",
    question: "Which of the following is NOT a condition of patentability?",
    options: {
      a: "Novelty — the invention must not be publicly known before filing",
      b: "Disclosure — the specification must enable a skilled person to reproduce it",
      c: "Industrial applicability — the invention must have a practical use in industry",
      d: "Published articles about the invention"
    },
    answer: "d",
    explanation: "The five conditions are novelty, inventive step, industrial applicability, patentable subject matter, and disclosure. Published articles are not a condition — in fact, prior publications can destroy novelty and prevent a patent from being granted."
  },
  {
    id: "ts_9",
    module: "Tech Strategies",
    topic: "Patents: Conditions of Patentability",
    question: "A researcher publicly presents their invention at a conference before filing a patent application. Which condition of patentability is most directly threatened by this action?",
    options: {
      a: "Disclosure, which requires that the patent application itself describes the invention in sufficient detail for a skilled person to reproduce it without undue experimentation",
      b: "Industrial applicability, which requires that the invention can be used or produced in some form of industry rather than remaining a purely theoretical concept",
      c: "Novelty",
      d: "Patentable subject matter, which requires that the invention falls into a category that is eligible for patent protection rather than being excluded as a discovery or abstract idea"
    },
    answer: "c",
    explanation: "Novelty requires that the invention is not already publicly known at the time of filing. A public presentation creates prior art, which could invalidate novelty and make the invention unpatentable."
  },
  {
    id: "ts_10",
    module: "Tech Strategies",
    topic: "Patents: Conditions of Patentability",
    question: "An inventor creates a device that is new and useful, but a patent examiner argues that any skilled engineer in the field would have arrived at the same solution given the existing state of the art. Which condition of patentability is the examiner questioning?",
    options: {
      a: "Industrial applicability, which requires that the invention can be used or produced in some kind of industry rather than being a purely theoretical construct",
      b: "Inventive step",
      c: "Disclosure, which requires that the patent specification describes the invention clearly enough for a skilled person to reproduce it without undue experimentation",
      d: "Novelty, which requires that the invention was not publicly known before the filing date through any prior publication, use, or other disclosure"
    },
    answer: "b",
    explanation: "Inventive step (also called non-obviousness) requires that the invention is not obvious to a person skilled in the relevant field. If the solution is a trivial combination of known elements, this condition fails."
  },
  {
    id: "ts_11",
    module: "Tech Strategies",
    topic: "Patents: Conditions of Patentability",
    question: "Which of the following is explicitly excluded from patentable subject matter?",
    options: {
      a: "A new chemical compound that has been synthesised for the first time and demonstrated to have an industrial application",
      b: "A new surgical tool that incorporates an inventive mechanical solution for minimally invasive procedures",
      c: "A mathematical algorithm as such",
      d: "A new manufacturing process that applies a previously known physical principle in a novel and non-obvious combination of steps"
    },
    answer: "c",
    explanation: "Discoveries, laws of nature, mathematical methods, and business methods as such are excluded from patentable subject matter. A mathematical algorithm implemented in a technical device can sometimes be patentable, but the algorithm itself in pure abstract form is not."
  },
  {
    id: "ts_12",
    module: "Tech Strategies",
    topic: "Patents: Conditions of Patentability",
    question: "The \"disclosure\" condition of patentability requires that:",
    options: {
      a: "The invention has been published in a peer-reviewed journal before the patent application is filed, providing independent scientific validation of its novelty and utility",
      b: "The patent applicant discloses the invention to at least three competitors under a non-disclosure agreement before the application is submitted to the patent office",
      c: "The patent describes the invention clearly enough that a skilled person could reproduce it",
      d: "The invention is disclosed to the public within 12 months of filing, after which it enters the public domain regardless of whether the patent has been granted"
    },
    answer: "c",
    explanation: "Disclosure (sufficiency) means the patent specification must describe the invention in enough detail that someone skilled in the art could reproduce it without undue experimentation. This is the public benefit side of the patent bargain."
  },
  {
    id: "ts_13",
    module: "Tech Strategies",
    topic: "Patents: Conditions of Patentability",
    question: "A startup files a patent for a new enzyme it has discovered in nature, unchanged. The patent office rejects it. What is the most likely reason?",
    options: {
      a: "The enzyme lacks industrial applicability because the startup has not yet demonstrated a specific practical use for the enzyme in any commercial or industrial context",
      b: "The enzyme is a discovery, not an invention — it fails the patentable subject matter condition",
      c: "The enzyme has not been disclosed adequately because the application does not describe the isolation process in enough detail for a skilled person to reproduce it",
      d: "The enzyme is obvious to skilled persons because its chemical structure could be predicted from well-known families of naturally occurring proteins"
    },
    answer: "b",
    explanation: "Naturally occurring substances and discoveries of what already exists in nature are excluded from patentable subject matter. Only a modified or isolated form with a specific practical application may potentially qualify."
  },
  {
    id: "ts_14",
    module: "Tech Strategies",
    topic: "Patents: Conditions of Patentability",
    question: "Which condition of patentability ensures that a patent cannot be granted for something that is purely theoretical with no practical use?",
    options: {
      a: "Novelty, which requires that the invention was not publicly known before the filing date but does not address whether it has any practical application",
      b: "Inventive step, which requires that the invention is not obvious to a skilled person but does not address whether the invention serves any useful purpose",
      c: "Industrial applicability",
      d: "Patentable subject matter, which excludes abstract ideas and discoveries but does not independently require that the eligible subject matter has a demonstrated practical use"
    },
    answer: "c",
    explanation: "Industrial applicability (or utility) requires that the invention can be used or produced in some kind of industry. Purely theoretical constructs with no practical application fail this condition."
  },
  {
    id: "ts_15",
    module: "Tech Strategies",
    topic: "Patent Documents and Timeline",
    question: "Which \"kind code\" indicates a published European patent application (not yet granted)?",
    options: {
      a: "A",
      b: "B — the kind code for a granted European patent",
      c: "G — a code used in some national patent offices for utility models",
      d: "P — a code used for plant patents in certain jurisdictions"
    },
    answer: "a",
    explanation: "Kind code A is used for published patent applications (e.g., EP2136473 A2). Kind code B indicates a granted patent. This is the standard European Patent Office convention."
  },
  {
    id: "ts_16",
    module: "Tech Strategies",
    topic: "Patent Documents and Timeline",
    question: "A company discovers a European patent document with kind code B. What does this tell them?",
    options: {
      a: "The application has been filed but not yet examined, so no substantive assessment of novelty or inventive step has been carried out by the patent office",
      b: "The patent has been published as an application at 18 months, making it publicly available but not yet conferring any enforceable exclusive right on the applicant",
      c: "The patent has been granted and is enforceable",
      d: "The patent has been abandoned by the applicant, so the underlying technology is now in the public domain and free for anyone to use"
    },
    answer: "c",
    explanation: "Kind code B means the patent has been granted. The patent holder now has an enforceable exclusive right. Kind code A indicates an application that may or may not proceed to grant."
  },
  {
    id: "ts_17",
    module: "Tech Strategies",
    topic: "Patent Documents and Timeline",
    question: "At what point in the patent process does the legal right to exclude others from using the invention first arise?",
    options: {
      a: "On the filing date, which establishes the applicant's priority but does not yet create any enforceable right against third parties",
      b: "When the application is published at 18 months, which makes the invention public but confers only provisional protection in some jurisdictions pending grant",
      c: "When the examiner issues a positive examination opinion, which indicates that the patent office intends to grant the patent but does not yet finalise the legal right",
      d: "When the grant is published (kind code B issued)"
    },
    answer: "d",
    explanation: "The enforceable legal right arises when the patent grant is published. The filing date establishes priority, and the 18-month publication date makes the application public, but neither confers an enforceable right."
  },
  {
    id: "ts_18",
    module: "Tech Strategies",
    topic: "Patent Documents and Timeline",
    question: "A patent application is filed on 1 January 2020. Approximately when will the application first be made publicly available?",
    options: {
      a: "Immediately upon filing, so that the public can begin reviewing the application and any interested party can submit prior art to the examiner",
      b: "After 6 months, once the patent office has completed a preliminary formalities check and confirmed that the application meets the basic filing requirements",
      c: "After 18 months, around July 2021",
      d: "Only when the patent is granted, so that competitors are not alerted to the applicant's technology until the exclusive right is fully established"
    },
    answer: "c",
    explanation: "Under standard patent procedure, applications are published 18 months after the filing (or priority) date. This is when the application document with kind code A becomes publicly accessible."
  },
  {
    id: "ts_19",
    module: "Tech Strategies",
    topic: "Patent Documents and Timeline",
    question: "A patent for a pharmaceutical compound was granted in 2005. In which year would this patent ordinarily expire?",
    options: {
      a: "2015, if the filing date was 10 years before grant and the 20-year term is calculated from the filing rather than the grant date",
      b: "2025",
      c: "2030, if the company qualified for a supplementary protection certificate extending exclusivity by up to 5 years in the pharmaceutical sector",
      d: "2055, if the trademark on the brand name is maintained and continues to provide commercial exclusivity after the underlying compound patent lapses"
    },
    answer: "b",
    explanation: "Patents have a maximum term of 20 years from the filing date. If filed and granted around 2005, the 20-year term runs from the filing date, putting expiry around 2025."
  },
  {
    id: "ts_20",
    module: "Tech Strategies",
    topic: "Patent Documents and Timeline",
    question: "What is the purpose of \"evergreening\" in the pharmaceutical industry?",
    options: {
      a: "To disclose new safety data about an approved drug to the regulatory authority so that the prescribing information can be updated and patient risk minimised",
      b: "To file continuation or improvement patents to extend effective market exclusivity beyond the original patent term",
      c: "To register a drug's brand name as a trademark before generic manufacturers can adopt it, thereby maintaining brand recognition even after the compound patent expires",
      d: "To publish updated clinical trial data as open-access articles, increasing the scientific visibility of the drug and supporting its reputation in the medical community"
    },
    answer: "b",
    explanation: "Evergreening involves filing new patents on minor modifications (new formulations, dosages, delivery mechanisms) of a drug approaching patent expiry, thereby extending effective exclusivity well beyond the original 20-year term. Pfizer's Lipitor is a textbook example."
  },
  {
    id: "ts_21",
    module: "Tech Strategies",
    topic: "Copyright",
    question: "Which of the following is protected by copyright?",
    options: {
      a: "The idea behind a novel, such as the plot concept of a detective who solves crimes through deduction alone",
      b: "An industrial manufacturing process, which must instead be protected by a patent if the inventor wants exclusive rights over its use",
      c: "A product name, which must instead be protected by trademark registration to grant the owner the right to use it exclusively in commerce",
      d: "A motion picture"
    },
    answer: "d",
    explanation: "Copyright protects expressions of ideas — including literary, musical, artistic works, motion pictures, software, and photographs. It does not protect ideas themselves, industrial processes, or product names."
  },
  {
    id: "ts_22",
    module: "Tech Strategies",
    topic: "Copyright",
    question: "A software developer writes a new application. Without taking any formal legal steps, which IP protection automatically covers the code she has written?",
    options: {
      a: "Patent, which would require a formal application demonstrating that the code implements a novel and non-obvious technical solution to a technical problem",
      b: "Design right, which protects the visual appearance of products rather than the functional logic or text of software source code",
      c: "Copyright",
      d: "Trademark, which requires registration and protects the brand identity associated with a product rather than the creative expression of the product itself"
    },
    answer: "c",
    explanation: "Copyright arises automatically upon creation of the work. The developer's source code is a literary work and is immediately protected without registration."
  },
  {
    id: "ts_23",
    module: "Tech Strategies",
    topic: "Copyright",
    question: "Which of the following is NOT covered by copyright?",
    options: {
      a: "A photograph, which is protected as an artistic work as soon as it is taken, without any requirement for registration",
      b: "A piece of music, including both the musical composition and the specific recorded performance",
      c: "The concept of a story (the underlying idea)",
      d: "A film, which is protected as an audiovisual work including its script, soundtrack, and cinematography"
    },
    answer: "c",
    explanation: "Copyright protects the expression, not the underlying idea. You cannot copyright the concept of \"a detective who solves crimes by deduction,\" but you can copyright the specific text, dialogue, and scenes you write."
  },
  {
    id: "ts_24",
    module: "Tech Strategies",
    topic: "Copyright",
    question: "A student quotes two paragraphs from a textbook in her thesis, with proper attribution. She is most likely protected by:",
    options: {
      a: "The patent disclosure requirement, which mandates that technical inventions be made publicly available but does not apply to academic quotation of published texts",
      b: "The fair use / fair dealing exception in copyright law",
      c: "The fact that educational material cannot be copyrighted, which is incorrect because textbooks are protected by copyright from the moment of creation",
      d: "The requirement that copyright only lasts 50 years after creation, which is incorrect because copyright lasts for the author's life plus at least 50 years"
    },
    answer: "b",
    explanation: "Most copyright systems include a fair use (or fair dealing) exception that permits limited quotation for purposes such as education, research, commentary, and criticism, provided the source is properly acknowledged."
  },
  {
    id: "ts_25",
    module: "Tech Strategies",
    topic: "Copyright",
    question: "A musician composes and records a song. Under international copyright standards, the copyright on this work lasts at minimum:",
    options: {
      a: "20 years from the recording date, after which the song enters the public domain and may be performed or reproduced by anyone without licence",
      b: "50 years from the date of public release, so that the protection runs from first commercial distribution rather than from the moment of creation or the author's death",
      c: "At least 50 years after the author's death",
      d: "As long as the musician renews the registration annually with the relevant collecting society or national copyright office"
    },
    answer: "c",
    explanation: "International copyright conventions (Berne Convention) set a minimum term of the life of the author plus 50 years. Many jurisdictions (e.g., the EU, USA) extend this to life plus 70 years. Copyright does not require renewal."
  },
  {
    id: "ts_26",
    module: "Tech Strategies",
    topic: "Copyright",
    question: "A competitor company copies the visual style of a rival's user interface but does not copy any of the actual code. Which statement is most accurate?",
    options: {
      a: "They have infringed copyright because the visual style is automatically protected as an artistic work from the moment the interface was first rendered on screen",
      b: "They have not infringed copyright because copyright only protects the expression (the code), not the look and feel as an idea",
      c: "They have infringed the rival's patent on the user interface, assuming the interface incorporates a novel and non-obvious technical solution that was registered before the copying occurred",
      d: "They have infringed trademark because the look and feel constitutes a brand element that consumers associate exclusively with the originating company in the marketplace"
    },
    answer: "b",
    explanation: "Copyright protects the specific expression (code, graphics, text) but not the underlying idea or concept of a visual style. This is the idea-expression dichotomy. The competitor may need to be careful about design rights or trade dress, but pure copyright does not cover ideas."
  },
  {
    id: "ts_27",
    module: "Tech Strategies",
    topic: "Trade Secrets",
    question: "Which of the following represents the greatest risk to a company relying on trade-secret protection for its core formula?",
    options: {
      a: "A competitor filing a patent on a similar product, which could block the company from continuing to use its own formula if the patent is granted and successfully enforced",
      b: "A government agency requiring disclosure under safety regulations, which would force the company to reveal the formula to regulators even if it remains confidential from the public",
      c: "An employee independently creating the same formula at a different company, which would be treated as a breach of fiduciary duty rather than independent discovery",
      d: "Independent discovery or reverse engineering by a competitor"
    },
    answer: "d",
    explanation: "The two specific risks for trade secrets are independent discovery and reverse engineering. Both are legal and, if they occur, allow the competitor to use the information freely. Unlike patent infringement, there is no recourse against a party who independently arrives at the same result."
  },
  {
    id: "ts_28",
    module: "Tech Strategies",
    topic: "Trade Secrets",
    question: "Coca-Cola has chosen to protect its syrup formula as a trade secret rather than patenting it. What is the most significant advantage of this decision?",
    options: {
      a: "Coca-Cola cannot be sued for patent infringement by competitors, because by keeping the formula secret it avoids creating a public record that rivals could use to design around",
      b: "The formula can remain protected for more than 20 years as long as secrecy is maintained",
      c: "Competitors cannot legally manufacture a similar-tasting cola, because trade-secret law prohibits any product that achieves the same flavour profile even if independently developed",
      d: "The formula is automatically registered with the World Intellectual Property Organization, giving Coca-Cola enforceable rights in all WIPO member states without further action"
    },
    answer: "b",
    explanation: "Trade secrets have no fixed expiry — Coca-Cola's formula has been secret for over 130 years. A patent would have expired after 20 years, after which any competitor could freely use the formula."
  },
  {
    id: "ts_29",
    module: "Tech Strategies",
    topic: "Trade Secrets",
    question: "A competitor legally purchases a commercially available product, subjects it to chemical analysis in their lab, and successfully works out the manufacturing process. They then begin producing the same product. Under trade-secret law, this is:",
    options: {
      a: "Illegal, because it constitutes theft of a trade secret, which is defined as acquiring confidential information through improper means regardless of how the underlying product was obtained",
      b: "Illegal, because reverse engineering violates copyright in the product's design documentation even when the physical product is lawfully purchased",
      c: "Legal, because reverse engineering is a recognized risk of relying on trade-secret protection",
      d: "Legal only if the competitor obtained permission via an NDA, because without such written consent any use of information derived from analysis of another company's product is prohibited"
    },
    answer: "c",
    explanation: "Reverse engineering of a lawfully acquired product is generally legal. This is one of the two main risks of trade-secret protection (the other being independent discovery). An NDA would not be relevant here — NDAs bind employees or partners, not the general public."
  },
  {
    id: "ts_30",
    module: "Tech Strategies",
    topic: "Trade Secrets",
    question: "Which of the following measures is a company most likely to use to maintain trade-secret protection?",
    options: {
      a: "Filing a patent application at the EPO, which would publicly disclose the process in exchange for a 20-year exclusive right rather than maintaining it as a secret",
      b: "Registering the secret process as a trademark, which protects brand names and logos but does not cover technical methods or formulations",
      c: "Requiring employees with access to sign non-disclosure agreements (NDAs)",
      d: "Publishing a technical report to establish prior art, which would destroy the secret and prevent any future competitor from patenting the same process"
    },
    answer: "c",
    explanation: "Trade-secret protection depends on taking adequate measures to maintain secrecy. NDAs with employees (and business partners) are the primary contractual mechanism. Filing a patent would publicly disclose the information; publishing a report would destroy the secret."
  },
  {
    id: "ts_31",
    module: "Tech Strategies",
    topic: "Patent Trolls",
    question: "Which of the following best defines a \"patent troll\"?",
    options: {
      a: "A company that files patents on inventions that other companies are already using, seeking to retroactively claim ownership over technologies that are already embedded in commercial products",
      b: "An entity that enforces patents without itself using or commercialising the protected invention",
      c: "A patent examiner who rejects valid applications to protect incumbent companies, thereby preventing new entrants from obtaining the IP protection they need to compete",
      d: "A company that declares competitors' patents invalid through court proceedings, using inter partes review to clear blocking patents from its development path"
    },
    answer: "b",
    explanation: "A patent troll (non-practising entity) acquires patents not to produce products but solely to collect licensing fees or sue for infringement. The defining characteristic is enforcing patents without using the invention."
  },
  {
    id: "ts_32",
    module: "Tech Strategies",
    topic: "Patent Trolls",
    question: "Why do patent trolls typically wait until a company is already commercialising a technology before asserting a patent claim?",
    options: {
      a: "Patent law only allows claims after 18 months from the application date, since the patent must be published before any infringement action can be initiated against a third party",
      b: "Patent trolls need to wait for the kind code B to be issued before suing, because a patent application that has not yet been granted does not confer any enforceable exclusive right",
      c: "By waiting until the company is locked in to the technology, switching costs make settlement cheaper than defending litigation",
      d: "The statute of limitations on patent infringement begins only when the product is sold commercially, so earlier assertion would be premature and procedurally inadmissible in court"
    },
    answer: "c",
    explanation: "The classic troll strategy is to wait until companies have invested heavily in a technology (become \"locked in\"), then demand fees. At that point, the cost of redesigning or switching away from the technology exceeds the cost of simply paying the licensing fee, coercing settlement."
  },
  {
    id: "ts_33",
    module: "Tech Strategies",
    topic: "Patent Trolls",
    question: "A company receives a letter from an entity claiming that a product the company has been selling for three years infringes a patent the entity holds, and demanding a large licensing fee. The entity does not manufacture any products. This situation most closely describes:",
    options: {
      a: "A cross-licensing dispute, where two companies with overlapping patent portfolios are negotiating mutual access rather than purely one-sided enforcement",
      b: "A defensive patenting scenario, where the entity filed the patent in order to deter litigation rather than to generate revenue from licensing fees",
      c: "A patent troll asserting a non-practising entity claim",
      d: "An example of evergreening, where the entity is filing improvement patents to extend exclusivity over a product that is approaching the end of its original protection period"
    },
    answer: "c",
    explanation: "The entity holds a patent, does not use the invention itself, and is demanding fees from a company that has become established with the technology — the hallmarks of a patent troll (non-practising entity)."
  },
  {
    id: "ts_34",
    module: "Tech Strategies",
    topic: "De-Facto Standards",
    question: "What is a de-facto standard?",
    options: {
      a: "A standard mandated by national law that all companies must adopt, with penalties for non-compliance enforced by a regulatory authority",
      b: "A standard published by an official body such as ISO after a formal consensus process involving representatives from industry, government, and other stakeholders",
      c: "A market-adopted practice or specification that becomes widely used without being formalised through a standardisation body",
      d: "A standard that has been withdrawn but is still widely used in industry because switching costs prevent companies from migrating to its official replacement"
    },
    answer: "c",
    explanation: "De-facto standards emerge from market dominance or widespread adoption rather than through a formal Standards-Setting Organisation (SSO) process. They are not mandated by law and are not the result of a formal consensus procedure."
  },
  {
    id: "ts_35",
    module: "Tech Strategies",
    topic: "De-Facto Standards",
    question: "The QWERTY keyboard layout has been used universally for over a century, yet it was never formally approved by any standardisation body. This is an example of:",
    options: {
      a: "An open standard, which would instead be a specification developed through a transparent and inclusive process by a recognised body and freely available for any party to implement",
      b: "A de-facto standard",
      c: "A formal SSO standard, which would instead have been developed through a deliberate consensus process by an organisation such as ISO, IEC, or ETSI",
      d: "A regulatory requirement, which would instead be a legally mandated technical rule imposed by a government or intergovernmental body on all market participants"
    },
    answer: "b",
    explanation: "QWERTY became the dominant layout through historical market adoption, not through a formal standardisation process. This makes it a de-facto standard."
  },
  {
    id: "ts_36",
    module: "Tech Strategies",
    topic: "De-Facto Standards",
    question: "Adobe's PDF format was originally a proprietary specification controlled exclusively by Adobe. This type of de-facto standard is best described as:",
    options: {
      a: "An open standard, which would instead be freely available for any party to implement without requiring permission or payment to the originating company",
      b: "A consensus standard, which would instead have been developed through a formal multi-stakeholder negotiation process rather than by a single company's internal decision",
      c: "A voluntary SSO standard, which would instead have been published by a recognised standardisation body after a transparent and inclusive drafting process",
      d: "A proprietary or closed standard"
    },
    answer: "d",
    explanation: "When a de-facto standard is controlled by a single company and others must comply with its terms to interoperate, it is called a proprietary or closed standard. PDF was later formalised as ISO 32000, transitioning it toward an open standard."
  },
  {
    id: "ts_37",
    module: "Tech Strategies",
    topic: "De-Facto Standards",
    question: "A de-facto standard differs from a formal SSO standard primarily because:",
    options: {
      a: "De-facto standards are legally enforceable; SSO standards are not, so companies can ignore SSO standards without penalty whereas de-facto standards carry implicit market sanctions",
      b: "De-facto standards emerge from market adoption without a formal consensus process, whereas SSO standards result from deliberate, inclusive negotiation",
      c: "SSO standards are free to use; de-facto standards always require licence fees, making them economically costly for smaller companies wishing to achieve interoperability",
      d: "De-facto standards only apply within a single country, whereas SSO standards published by bodies like ISO or IEC have international applicability across all member states"
    },
    answer: "b",
    explanation: "The key distinction is process: formal SSO standards are created through transparent, inclusive, consensus-based procedures. De-facto standards arise organically through market forces, with no formal process and no guarantee of openness or fairness."
  },
  {
    id: "ts_38",
    module: "Tech Strategies",
    topic: "Standardisation and SSOs",
    question: "Which of the following is a characteristic of standards produced by formal Standards-Setting Organisations (SSOs)?",
    options: {
      a: "They are legally mandatory for all companies in the relevant sector, so that any product placed on the market must comply with the relevant SSO standard before sale",
      b: "They are adopted by consensus among voluntary participants",
      c: "They are always freely available to implement without any licence fees, because SSOs prohibit the inclusion of patented technology in their published specifications",
      d: "They are developed exclusively by government agencies, with industry participation limited to providing technical data rather than having a vote on the final specification"
    },
    answer: "b",
    explanation: "SSO standards are defined by consensus among voluntary participants. They are typically not legally mandatory (though regulation may reference them), may involve licensing fees for SEPs (standard-essential patents), and are developed by industry and technical experts, not solely governments."
  },
  {
    id: "ts_39",
    module: "Tech Strategies",
    topic: "Standardisation and SSOs",
    question: "Which of the following organisations is classified as a formal standardisation body?",
    options: {
      a: "Bluetooth Special Interest Group, which is an industry consortium that develops and certifies Bluetooth technology but does not have the treaty-level status of formal SSOs",
      b: "Wi-Fi Alliance, which certifies interoperability of Wi-Fi products but is a membership organisation rather than a formal treaty-based standardisation body",
      c: "International Organization for Standardization (ISO)",
      d: "World Wide Web Consortium (W3C), which follows open and consensus-based processes but is classified as a quasi-formal body rather than a treaty-level organisation"
    },
    answer: "c",
    explanation: "ISO, IEC, and ITU are formal (treaty-based or internationally recognised) standardisation bodies. The W3C and IEEE are quasi-formal bodies; the Bluetooth SIG and Wi-Fi Alliance are fora/consortia."
  },
  {
    id: "ts_40",
    module: "Tech Strategies",
    topic: "Standardisation and SSOs",
    question: "The IEEE and W3C are best classified as which type of standardisation organisation?",
    options: {
      a: "Formal bodies (like ISO or IEC), with full treaty-level international recognition and mandatory national adoption procedures",
      b: "Quasi-formal bodies",
      c: "Regulatory agencies, which derive their authority from government mandate rather than voluntary industry participation",
      d: "Patent pools, which are arrangements where multiple patent holders aggregate their standard-essential patents for joint licensing to implementers"
    },
    answer: "b",
    explanation: "IEEE and W3C are quasi-formal bodies — they follow open and consensus-based processes similar to formal SSOs, but they do not have the same treaty-level status as ISO, IEC, or ITU."
  },
  {
    id: "ts_41",
    module: "Tech Strategies",
    topic: "Standardisation and SSOs",
    question: "Which of the following is NOT one of the six WTO principles of open standards?",
    options: {
      a: "Transparency — open access to the standard-setting process and its documents",
      b: "Impartiality and consensus — all interested parties have equal standing in deliberations",
      c: "Mandatory adoption by member states",
      d: "Coherence — standards should be consistent with each other and with related frameworks"
    },
    answer: "c",
    explanation: "The six WTO open standards principles are: transparency, openness, impartiality and consensus, effectiveness and relevance, coherence, and development dimension. Mandatory adoption is not a principle of open standards — SSO standards are characteristically voluntary."
  },
  {
    id: "ts_42",
    module: "Tech Strategies",
    topic: "Standardisation and SSOs",
    question: "A company discovers that a patent it holds is essential to implement a formal SSO standard. This type of patent is called:",
    options: {
      a: "A blocking patent, which is a patent filed to prevent competitors from accessing a technological route rather than because the holder intends to practise the invention",
      b: "A continuation patent, which is a patent application that claims priority from an earlier application and adds claims covering improvements or different aspects of the same invention",
      c: "A standard-essential patent (SEP)",
      d: "A defensive patent, which is filed primarily to deter litigation rather than to generate revenue or establish exclusivity over a commercial product"
    },
    answer: "c",
    explanation: "A standard-essential patent (SEP) is one whose implementation is required to comply with a standard. SEP holders are typically required by SSOs to license their patents on FRAND (fair, reasonable, and non-discriminatory) terms."
  },
  {
    id: "ts_43",
    module: "Tech Strategies",
    topic: "Six IP Strategies",
    question: "Philips holds patents on its rotary shaving-head technology and refuses to license them to any competitor, manufacturing and selling the shavers exclusively itself. Which IP strategy is Philips applying?",
    options: {
      a: "Licensing out, which would involve granting other manufacturers the right to use the patented shaving-head technology in exchange for royalty payments",
      b: "Defensive patenting, which would involve accumulating the patents primarily as a deterrent against infringement suits rather than to maintain exclusive commercial use",
      c: "Cross-licensing, which would involve exchanging access to the shaving-head patents with a competitor in return for access to that competitor's own patent portfolio",
      d: "Preserving exclusivity"
    },
    answer: "d",
    explanation: "Preserving exclusivity means keeping your patent and exploiting the invention solely yourself, preventing any competitor from entering that space. Philips's rotary shaver patents are the canonical course example."
  },
  {
    id: "ts_44",
    module: "Tech Strategies",
    topic: "Six IP Strategies",
    question: "Gore-Tex licenses its patented waterproof fabric technology to dozens of clothing manufacturers in exchange for royalties. Which IP strategy does this illustrate?",
    options: {
      a: "Defensive patenting, which would instead involve accumulating the fabric patents primarily to deter competitors from suing Gore-Tex for infringement of their own patents",
      b: "Licensing out",
      c: "Blocking technological routes, which would instead involve filing patents around the waterproofing technology to prevent competitors from finding any viable alternative solution",
      d: "Creating intangible assets, which would instead involve using the patent portfolio to raise the company's valuation for investment or acquisition purposes"
    },
    answer: "b",
    explanation: "Licensing out (or licensing) means allowing others to use your patented technology in exchange for fees or royalties. Gore-Tex generates revenue from its IP without having to manufacture all the end products itself."
  },
  {
    id: "ts_45",
    module: "Tech Strategies",
    topic: "Six IP Strategies",
    question: "Nokia and OPPO resolved a long-running patent dispute by agreeing that each company would grant the other access to its 5G patent portfolio, with OPPO paying a net royalty to Nokia. Which IP strategy does this illustrate?",
    options: {
      a: "Defensive patenting, which would instead describe a strategy of accumulating patents primarily to deter litigation rather than to generate licensing revenue or resolve a dispute",
      b: "Licensing out, which would instead describe Nokia unilaterally granting OPPO a licence in exchange for royalties without receiving any reciprocal access to OPPO's patents",
      c: "Cross-licensing",
      d: "Blocking technological routes, which would instead involve Nokia filing patents that prevent OPPO from accessing any viable 5G implementation path without Nokia's permission"
    },
    answer: "c",
    explanation: "Cross-licensing is the mutual exchange of patent rights between two companies. The Nokia-OPPO 5G agreement (2024) is the course's primary example: both parties grant each other access, resolving litigation and enabling both to continue operating."
  },
  {
    id: "ts_46",
    module: "Tech Strategies",
    topic: "Six IP Strategies",
    question: "A large technology company files hundreds of patents every year not because it intends to license or enforce all of them, but because it knows that if any competitor sues it for infringement, it can threaten counter-suits using its own portfolio. Which IP strategy does this describe?",
    options: {
      a: "Licensing out, which would instead involve actively granting licences to competitors or third parties in exchange for royalty payments or other commercial consideration",
      b: "Evergreening, which would instead involve filing improvement patents on existing products approaching expiry in order to extend effective market exclusivity",
      c: "Blocking technological routes, which would instead involve filing patents specifically to deny competitors access to particular development paths rather than to build a litigation deterrent",
      d: "Defensive patenting"
    },
    answer: "d",
    explanation: "Defensive patenting (sometimes called \"mutual assured destruction\") is about accumulating patents primarily as a deterrent. The threat of counter-litigation discourages competitors from filing infringement suits."
  },
  {
    id: "ts_47",
    module: "Tech Strategies",
    topic: "Six IP Strategies",
    question: "A startup in the medical-device sector has developed a novel sensor technology. Rather than manufacturing products immediately, it files patents on the technology to make the company more attractive to venture-capital investors. Which IP strategy is this?",
    options: {
      a: "Preserving exclusivity, which would instead involve manufacturing and selling the patented sensor technology exclusively without licensing it to any other company",
      b: "Creating intangible assets",
      c: "Blocking technological routes, which would instead involve filing patents around the sensor to prevent competitors from developing any viable alternative sensor architecture",
      d: "Defensive patenting, which would instead involve filing patents primarily to deter infringement suits rather than to increase company valuation for investment purposes"
    },
    answer: "b",
    explanation: "Creating intangible assets means using your patent portfolio to increase the perceived or actual value of your company — particularly for attracting investment or financing. Startups frequently pursue this strategy before they have a product on the market."
  },
  {
    id: "ts_48",
    module: "Tech Strategies",
    topic: "Six IP Strategies",
    question: "A semiconductor company files a dense cluster of patents covering all possible circuit architectures around a key processing technique, making it practically impossible for competitors to find an alternative design route. Which IP strategy does this describe?",
    options: {
      a: "Licensing out, which would instead involve granting competitors access to the processing-technique patents in exchange for royalty payments rather than using them to foreclose design routes",
      b: "Cross-licensing, which would instead involve exchanging access to the cluster of circuit patents with a competitor in return for access to that competitor's own patent portfolio",
      c: "Blocking technological routes",
      d: "Creating intangible assets, which would instead involve using the patent portfolio to increase the company's valuation for fundraising or acquisition purposes"
    },
    answer: "c",
    explanation: "Blocking technological routes involves \"blanketing\" (filing many patents around a technology area) or \"fencing\" (filing along a development path) to prevent competitors from reaching viable solutions. The goal is to close off alternative routes rather than to license or exploit the patents directly."
  },
  {
    id: "ts_49",
    module: "Tech Strategies",
    topic: "Six IP Strategies",
    question: "Which of the following is NOT one of the six basic IP strategies discussed in the course?",
    options: {
      a: "Defensive patenting",
      b: "Patent pooling",
      c: "Licensing out",
      d: "Cross-licensing"
    },
    answer: "b",
    explanation: "The six strategies are: preserve exclusivity, licensing out, cross-licensing, defensive patenting, create intangible assets, and blocking technological routes. Patent pooling (multiple companies placing patents into a shared pool) is a related concept but is NOT listed as one of the six basic strategies in the course."
  },
  {
    id: "ts_50",
    module: "Tech Strategies",
    topic: "Six IP Strategies",
    question: "Dolby licenses its audio processing technology to Apple, Samsung, and other device manufacturers, who pay royalties per product sold. Which IP strategy best describes Dolby's approach?",
    options: {
      a: "Preserve exclusivity, which would instead involve Dolby manufacturing all audio-processing products itself without granting any licences to third-party device manufacturers",
      b: "Blocking technological routes, which would instead involve Dolby filing patents around audio processing to prevent competitors from developing any viable alternative audio standard",
      c: "Licensing out",
      d: "Defensive patenting, which would instead involve Dolby accumulating audio patents primarily to deter infringement suits rather than to generate royalty revenue from device manufacturers"
    },
    answer: "c",
    explanation: "Dolby's business model is based on licensing out — it does not manufacture consumer electronics but generates revenue by allowing others to implement its patented audio technology in exchange for royalties. This is the same strategy as Gore-Tex."
  },
  {
    id: "ts_51",
    module: "Tech Strategies",
    topic: "Classification and Application Scenarios",
    question: "Which IP type would best protect the unique bottle shape of a premium cosmetics brand?",
    options: {
      a: "Patent, which would require demonstrating that the bottle shape solves a novel technical problem in a non-obvious way rather than being primarily ornamental",
      b: "Copyright, which arises automatically but is better suited to artistic works such as illustrations and does not typically cover the industrial design of manufactured containers",
      c: "Design right",
      d: "Trade secret, which would require the bottle shape to be kept confidential, an impractical approach given that the product is sold openly on the consumer market"
    },
    answer: "c",
    explanation: "Design rights protect the appearance, shape, and aesthetic elements of a product. The distinctive shape of a bottle is a classic design-right subject. A patent would require a technical function; copyright covers artistic expression not typically registered for industrial products."
  },
  {
    id: "ts_52",
    module: "Tech Strategies",
    topic: "Classification and Application Scenarios",
    question: "A musician composes an original symphony. A software developer writes an original program. A filmmaker produces an original documentary. Which IP type automatically and immediately protects all three works?",
    options: {
      a: "Design right, which protects the ornamental appearance of physical products rather than original creative works in musical, literary, or audiovisual form",
      b: "Patent, which requires a formal application process and protects technical inventions rather than creative expressions regardless of how original the work is",
      c: "Trade secret, which would require all three creators to keep their works confidential, making it impossible to publish, perform, or screen them for an audience",
      d: "Copyright"
    },
    answer: "d",
    explanation: "Copyright automatically protects original creative works — literary, musical, artistic, and audiovisual. No registration is needed. Software is also covered as a literary work under most copyright frameworks."
  },
  {
    id: "ts_53",
    module: "Tech Strategies",
    topic: "Classification and Application Scenarios",
    question: "Which of the following scenarios involves the correct IP type?",
    options: {
      a: "A chemical company patents the natural organism it discovered in a rainforest, which is incorrect because naturally occurring organisms are excluded from patentable subject matter",
      b: "A fashion brand registers a copyright on its logo to prevent competitors from using it, which is incorrect because logos are protected by trademark rather than copyright",
      c: "A pharmaceutical company maintains the synthesis route for a new drug as a trade secret during clinical trials before deciding whether to file a patent",
      d: "A tech company relies on design rights to protect the algorithm powering its recommendation engine, which is incorrect because algorithms are not protectable by design rights"
    },
    answer: "c",
    explanation: "Keeping a synthesis route confidential during trials is a legitimate use of trade-secret protection. (A) fails because a naturally occurring organism is not patentable subject matter. (B) is incorrect — logos are protected by trademark, not copyright. (D) is wrong — an algorithm is not protectable by design rights."
  },
  {
    id: "ts_54",
    module: "Tech Strategies",
    topic: "Classification and Application Scenarios",
    question: "A company's product uses a novel technical function (patented), has a distinctive visual appearance (registered), carries a well-known brand name (registered), and is manufactured using a process not disclosed to outsiders (protected by NDAs). In order, which IP types are described?",
    options: {
      a: "Copyright, design right, trademark, trade secret",
      b: "Patent, design right, trademark, trade secret",
      c: "Patent, trademark, design right, copyright",
      d: "Trade secret, patent, copyright, trademark"
    },
    answer: "b",
    explanation: "The novel technical function = patent; distinctive visual appearance = design right; brand name = trademark; undisclosed process protected by NDAs = trade secret. This illustrates how a single product can be surrounded by multiple overlapping IP protections."
  },
  {
    id: "ts_55",
    module: "Tech Strategies",
    topic: "Classification and Application Scenarios",
    question: "A pharmaceutical company's blockbuster drug patent is approaching its 20-year expiry. The company files new patents on a modified-release tablet formulation of the same drug, a new dosage strength, and a new indication. What strategy is being deployed?",
    options: {
      a: "Cross-licensing, which would instead involve exchanging access to the drug patents with another pharmaceutical company in return for access to that company's own patent portfolio",
      b: "Defensive patenting, which would instead involve filing the new patents primarily to deter litigation rather than to extend the period of market exclusivity over the original drug",
      c: "Blocking technological routes, which would instead involve filing patents to prevent generic manufacturers from developing any alternative formulation of the active compound",
      d: "Evergreening"
    },
    answer: "d",
    explanation: "Evergreening involves filing continuation or improvement patents around an existing drug to extend effective market exclusivity beyond the original patent term, delaying generic competition. Pfizer's strategies around Lipitor (atorvastatin) are frequently cited as a course example."
  },
  {
    id: "ts_56",
    module: "Tech Strategies",
    topic: "Classification and Application Scenarios",
    question: "Two competing telecom companies have each accumulated large 4G and 5G patent portfolios. Rather than litigating, they agree to grant each other licences, with the company holding the larger and more valuable portfolio receiving a net royalty payment. This arrangement is best described as:",
    options: {
      a: "Defensive patenting, which would instead describe a strategy where both companies filed patents primarily to deter each other from initiating litigation in the first place",
      b: "Cross-licensing",
      c: "Licensing out, which would instead describe one company unilaterally granting the other a licence in exchange for royalties without receiving any reciprocal access to patents",
      d: "Creating intangible assets, which would instead involve both companies using their patent portfolios to attract investment or improve their balance-sheet valuation"
    },
    answer: "b",
    explanation: "Cross-licensing is the bilateral exchange of patent licences. Where portfolios are unequal in value, a net payment (royalty) flows from the company with the weaker portfolio to the company with the stronger one. The Nokia-OPPO case follows this exact structure."
  },
  {
    id: "ts_57",
    module: "Tech Strategies",
    topic: "Classification and Application Scenarios",
    question: "A software startup has no products on the market yet but has filed 15 patents on its core machine-learning algorithms. It uses these patents as part of its pitch to Series A investors, who value the company partly on the basis of its IP portfolio. Which IP strategy is the startup employing?",
    options: {
      a: "Defensive patenting, which would instead involve filing the patents primarily to deter infringement suits from larger competitors rather than to raise the company's valuation",
      b: "Blocking technological routes, which would instead involve filing the patents specifically to prevent rivals from accessing any viable machine-learning architecture in the same domain",
      c: "Licensing out, which would instead involve the startup generating revenue by granting third parties the right to implement the patented algorithms in their own products",
      d: "Creating intangible assets"
    },
    answer: "d",
    explanation: "Creating intangible assets is about using the patent portfolio to increase company value for purposes such as attracting investment, securing loans, or enabling mergers and acquisitions. Startups routinely build patent portfolios before they have revenue precisely for this reason."
  },
  {
    id: "ts_58",
    module: "Tech Strategies",
    topic: "Classification and Application Scenarios",
    question: "Which of the following is the best example of a de-facto standard that was later formalised by an official standards body?",
    options: {
      a: "The QWERTY keyboard layout, which became dominant through market adoption but has never been formalised by any body such as ISO or IEC",
      b: "The PDF file format (proprietary to Adobe; later published as ISO 32000)",
      c: "The Wi-Fi standard (IEEE 802.11), which was developed through a quasi-formal standardisation process from the outset rather than emerging first as a proprietary de-facto standard",
      d: "The Bluetooth standard (Bluetooth SIG), which was developed by an industry consortium using a formal specification process rather than arising from spontaneous market adoption"
    },
    answer: "b",
    explanation: "PDF began as a proprietary closed standard controlled by Adobe. After widespread market adoption, Adobe worked with ISO to publish it as an open standard (ISO 32000 in 2008). QWERTY remains a de-facto standard with no formal ISO counterpart. Wi-Fi and Bluetooth were developed through consortium/quasi-formal processes from the start."
  },
  {
    id: "ts_59",
    module: "Tech Strategies",
    topic: "Classification and Application Scenarios",
    question: "Under European patent law, a company finds that a competitor's published patent application (kind code A) describes technology that the company has been using internally for two years. The company's internal use predates the filing date by six months. Which statement is most accurate?",
    options: {
      a: "The competitor's patent is automatically invalid because the company used the technology first, and any prior use regardless of whether it was public or secret destroys the novelty of a subsequent application",
      b: "The company's prior use may constitute prior art that challenges the novelty of the competitor's application",
      c: "The kind code A document means the patent has already been granted and is immediately enforceable, so the company must either obtain a licence or cease using the technology",
      d: "The competitor's patent will be valid because internal use does not constitute public disclosure, and only publicly available prior art can be relied upon to challenge novelty"
    },
    answer: "b",
    explanation: "Prior art that predates the filing date can be used to challenge novelty. The company's prior use, if it can be evidenced, may constitute prior art. However, internal secret use may or may not count depending on jurisdiction — this is a nuanced question. The key correction for (C) is that kind code A = application, not grant."
  },
  {
    id: "ts_60",
    module: "Tech Strategies",
    topic: "Classification and Application Scenarios",
    question: "A company relies on trade-secret protection for a key ingredient ratio in its product. A university research team, working entirely independently with no contact with the company, publishes a paper correctly identifying the same ratio. What is the most accurate legal consequence?",
    options: {
      a: "The company can sue the university for misappropriation of trade secrets, because even independent discovery constitutes an actionable violation when the disclosed information was previously confidential",
      b: "The company retains its trade-secret protection because the university had no access to the secret, and independent discovery does not affect the legal status of the company's confidential information",
      c: "The trade-secret protection is compromised; the information is now public, and any competitor can use it",
      d: "The university must apply for a patent before any other party can use the information, because the publication establishes the university's priority over the ingredient ratio"
    },
    answer: "c",
    explanation: "Independent discovery is one of the two main risks of trade-secret protection. Once the information is published, it enters the public domain. The company cannot stop others from using it, and cannot sue the university (which acted independently). This illustrates the fundamental vulnerability of trade secrets compared to patents."
  }
];
