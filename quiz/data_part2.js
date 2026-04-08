const systemsThinkingQuestions = [
  {
    id: "st_1",
    module: "Systems Thinking",
    topic: "Analysis vs. Synthesis",
    question: "What is the fundamental difference between analysis and synthesis as paradigms?",
    options: {
      a: "Analysis focuses on people and social aspects while synthesis focuses exclusively on technical hardware components",
      b: "Analysis isolates and studies parts independently; synthesis understands entities through their relations within a whole",
      c: "Analysis draws conclusions about the overall system while synthesis deliberately avoids reaching any conclusions",
      d: "Analysis is used for engineering design problems while synthesis is reserved exclusively for scientific research contexts"
    },
    answer: "b",
    explanation: "Analysis (reductionism) breaks a system down into its constituent parts and studies them in isolation. Synthesis works in the reverse direction — it tries to understand an entity through the context of its relations within a whole that it is part of. (Reader, Module 3)"
  },
  {
    id: "st_2",
    module: "Systems Thinking",
    topic: "Analysis vs. Synthesis",
    question: "Which philosophical concept is the foundation of the analytical (non-systems) paradigm?",
    options: {
      a: "Holism, which holds that systems can only be understood by examining the whole rather than its isolated parts",
      b: "Constructivism, which argues that knowledge is generated internally by cognitive systems rather than absorbed from reality",
      c: "Reductionism",
      d: "Emergentism, which claims that all system properties arise unexpectedly from interactions that cannot be studied in isolation"
    },
    answer: "c",
    explanation: "Reductionism is the process of breaking down systems into their constituent parts and describing the whole primarily as the sum of those parts. It is the fundamental method behind modern (analytical) science. (Reader, p. 20)"
  },
  {
    id: "st_3",
    module: "Systems Thinking",
    topic: "Analysis vs. Synthesis",
    question: "According to the reader, analysis works best when:",
    options: {
      a: "The system has many feedback loops between its elements that amplify or dampen behavior over time",
      b: "There is a high level of interconnectivity and interdependency within the system, creating emergent behaviors",
      c: "There is a low level of interconnectivity and interdependency within the system",
      d: "The system contains non-linear causal relationships that produce disproportionate effects from small inputs"
    },
    answer: "c",
    explanation: "The reductionist/analytical approach implicitly treats the whole as nothing more than the sum of its parts. It works well when interconnectivity and interdependencies within the system are low. (Reader, p. 20)"
  },
  {
    id: "st_4",
    module: "Systems Thinking",
    topic: "Analysis vs. Synthesis",
    question: "In the reductionist three-step process, what is the correct order of steps?",
    options: {
      a: "Analyze elements in isolation → break the system down into parts → recombine all elements into a description",
      b: "Identify the whole system and its boundaries → understand its function and purpose → map all interconnections between parts",
      c: "Break the system down into elements → analyze elements in isolation → recombine to describe the whole",
      d: "Build a causal loop diagram capturing all feedback → simulate behavior under different scenarios → validate against historical data"
    },
    answer: "c",
    explanation: "The reductionist process first breaks the system into its most elementary components, then analyzes those components in isolation to describe their properties, and lastly recombines them into the original system described by its individual elements. (Reader, p. 20)"
  },
  {
    id: "st_5",
    module: "Systems Thinking",
    topic: "Analysis vs. Synthesis",
    question: "Which of the following statements best characterizes synthesis (systems thinking) compared to analysis?",
    options: {
      a: "Synthesis stresses the properties of individual parts over their relationships, assuming the whole equals the sum of its components",
      b: "Synthesis assumes linear causation between variables, meaning that doubling an input always doubles the resulting output",
      c: "Synthesis emphasizes relationships between parts and understands entities through the context of the whole",
      d: "Synthesis is only applicable to technical engineering systems and cannot be used for social or ecological problems"
    },
    answer: "c",
    explanation: "According to Table 2 in the reader, systems thinking (synthesis) is characterized by holism, non-linear causation, and relationships between parts being more important than the parts themselves. (Reader, p. 21)"
  },
  {
    id: "st_6",
    module: "Systems Thinking",
    topic: "Analysis vs. Synthesis",
    question: "A team of engineers wants to understand why their complex supply chain keeps failing. They decide to study each supplier, warehouse, and logistics partner in complete isolation. Which paradigm are they applying, and what is its key limitation here?",
    options: {
      a: "Synthesis; it ignores individual component performance and focuses too narrowly on collective behavior",
      b: "Analysis; it systematically demotes the relationships between components",
      c: "Systems thinking; it is too quantitative and data-intensive for a practical supply chain problem",
      d: "Holism; it focuses too much on emergent properties and neglects the performance of individual units"
    },
    answer: "b",
    explanation: "They are applying the analytical/reductionist paradigm. Because the supply chain's behavior emerges from interconnections between components, studying parts in isolation systematically demotes precisely the relationships that drive system failure. (Reader, p. 20)"
  },
  {
    id: "st_7",
    module: "Systems Thinking",
    topic: "Analysis vs. Synthesis",
    question: "According to Table 2 in the reader, which pairing correctly contrasts systems thinking with analysis?",
    options: {
      a: "Systems thinking: linear causation and proportional effects vs. Analysis: non-linear causation and emergent outcomes",
      b: "Systems thinking: parts more important than relationships vs. Analysis: relationships more important than parts",
      c: "Systems thinking: holism and synthesis vs. Analysis: reductionism and analysis",
      d: "Systems thinking: reductionism and decomposition vs. Analysis: constructivism and model-building"
    },
    answer: "c",
    explanation: "Table 2 directly contrasts the two paradigms: Systems Thinking = Holism, Synthesis, Non-linear causation, Relationships more important. Analysis = Reductionism, Analysis, Linear causation, Parts more important. (Reader, p. 21)"
  },
  {
    id: "st_8",
    module: "Systems Thinking",
    topic: "Classical (Realist) Paradigm vs. Systems Thinking",
    question: "The classical (realist) paradigm assumption of \"equivalence\" states that:",
    options: {
      a: "All elements of a system are interchangeable and can substitute for one another without altering system behavior",
      b: "The effect is always equal to the cause, both quantitatively and qualitatively",
      c: "A small cause can produce a disproportionately large effect, particularly near critical tipping points in a system",
      d: "The system as a whole is equal to the arithmetic sum of all its individual constituent parts"
    },
    answer: "b",
    explanation: "The equivalence assumption holds that in causal processes, the effect is always equal to the cause, both quantitatively and qualitatively. The idea of linear relations is a consequence of this assumption (e.g., twice the eczema → twice the medicine). (Reader, p. 22)"
  },
  {
    id: "st_9",
    module: "Systems Thinking",
    topic: "Classical (Realist) Paradigm vs. Systems Thinking",
    question: "Systems thinking replaces the classical \"equivalence\" assumption with the concept of:",
    options: {
      a: "Continuity, which describes how a process changes smoothly over time without sudden jumps or breaks",
      b: "Self-interaction, which holds that components of dynamical systems interact with themselves to produce autonomous states",
      c: "Bifurcations",
      d: "Constructivism, which argues that cognitive systems generate knowledge internally rather than absorbing it from reality"
    },
    answer: "c",
    explanation: "According to Table 3, the systems thinking counterpart to the classical \"Equivalence\" assumption is \"Bifurcations\" — the recognition that a small cause can sometimes trigger a critical tipping point leading to a disproportionately large, non-linear effect. (Reader, p. 24)"
  },
  {
    id: "st_10",
    module: "Systems Thinking",
    topic: "Classical (Realist) Paradigm vs. Systems Thinking",
    question: "A dam breaks. A classical (realist) modeler would expect that slightly more water causes slightly more downstream damage. A systems thinker would warn about:",
    options: {
      a: "The continuity of water flow following smooth and predictable gradients across the riverbed",
      b: "A bifurcation — a tipping point where the system shifts abruptly from stability to collapse",
      c: "The mechanistic behavior of the dam structure responding proportionally to incremental load increases",
      d: "Linear scaling of damage with water volume, which is already assumed by the classical paradigm"
    },
    answer: "b",
    explanation: "Systems thinking recognizes that the effect is not always equal to the cause. A bit more water at a critical point can trigger a bifurcation — a shift from no casualties to many casualties — illustrating why the equivalence assumption fails. (Reader, p. 23)"
  },
  {
    id: "st_11",
    module: "Systems Thinking",
    topic: "Classical (Realist) Paradigm vs. Systems Thinking",
    question: "The classical \"continuity\" assumption holds that:",
    options: {
      a: "A system will continue operating indefinitely without external intervention as long as its inputs remain stable",
      b: "A process or relationship is stable, or changes smoothly over time without sudden jumps",
      c: "Cause and effect are always continuous functions of time with no phase transitions or discontinuities possible",
      d: "System stocks continuously accumulate over time without ever being depleted by outflows or shocks"
    },
    answer: "b",
    explanation: "The continuity assumption is the idea that a process or relationship is stable, or changes smoothly over time or across situations, without sudden, unpredictable jumps or breaks. (Reader, p. 22)"
  },
  {
    id: "st_12",
    module: "Systems Thinking",
    topic: "Classical (Realist) Paradigm vs. Systems Thinking",
    question: "The systems thinking counterpart to the classical \"continuity\" assumption is the concept of:",
    options: {
      a: "Bifurcations, which describe sudden tipping points where a small cause triggers a disproportionately large effect",
      b: "Self-interaction, which holds that system components produce autonomous states of order without external imposition",
      c: "Phases",
      d: "Constructivism, which holds that reality is generated internally by cognitive systems rather than absorbed from the environment"
    },
    answer: "c",
    explanation: "Table 3 shows that the systems thinking model replaces \"Continuity\" with \"Phases.\" Phase transitions (like water changing from liquid to ice to gas) generate entirely new order structures — erratic changes that the continuity assumption cannot capture. (Reader, p. 24)"
  },
  {
    id: "st_13",
    module: "Systems Thinking",
    topic: "Classical (Realist) Paradigm vs. Systems Thinking",
    question: "The \"mechanistic\" presupposition in the classical paradigm interprets organismic processes as:",
    options: {
      a: "Self-organizing and adaptive processes that reorganize in response to changing environmental context",
      b: "Interlocking parts of a machine that turn input into output according to fixed flows",
      c: "Emergent properties arising from micro-level interactions that cannot be explained by examining individual components",
      d: "Collective behaviors shaped by feedback loops that cannot be attributed to any single individual component"
    },
    answer: "b",
    explanation: "The mechanistic presupposition interprets organisms like machines — turning specific inputs into outputs according to fixed flows — but NOT as something that can \"grow\" or \"adapt itself to a changing context.\" The human brain has historically been seen as a clock or computer under this view. (Reader, p. 22)"
  },
  {
    id: "st_14",
    module: "Systems Thinking",
    topic: "Classical (Realist) Paradigm vs. Systems Thinking",
    question: "Systems thinking replaces the \"mechanistic\" assumption with \"self-interaction.\" This means that:",
    options: {
      a: "Systems are driven entirely by external inputs that determine output through a fixed and predictable transformation function",
      b: "Components of dynamical systems interact with themselves and produce autonomous states of order without external imposition",
      c: "Machines can detect failures and repair themselves automatically without any human intervention or redesign",
      d: "A system's purpose and function are determined solely by the decisions of its most powerful or dominant component"
    },
    answer: "b",
    explanation: "Against the mechanistic assumption, systems theory knows that the components of dynamical systems interact with themselves and, given initial and boundary conditions, produce autonomous states of order — like the brain adapting when people perform (or do not perform) certain exercises. (Reader, p. 23)"
  },
  {
    id: "st_15",
    module: "Systems Thinking",
    topic: "Classical (Realist) Paradigm vs. Systems Thinking",
    question: "The \"elementaristic\" presupposition assumes that a complex system can be understood by:",
    options: {
      a: "Observing its emergent collective behavior at the macro level and inferring the micro-level structure from patterns",
      b: "Breaking it down into elements and explaining the whole through the composition of those elementary processes",
      c: "Mapping the feedback loops between its subsystems and identifying which loops dominate system behavior",
      d: "Identifying phase transitions in its behavioral patterns and determining which boundary conditions trigger them"
    },
    answer: "b",
    explanation: "The elementaristic presupposition holds that a complex system can be analyzed by breaking it down into elements and examining those elements' functioning; the whole is then explained by the composition of detailed processes in the elements. (Reader, p. 22)"
  },
  {
    id: "st_16",
    module: "Systems Thinking",
    topic: "Classical (Realist) Paradigm vs. Systems Thinking",
    question: "Against the elementaristic assumption, systems thinking argues that:",
    options: {
      a: "Individual elements are always more important than the connections between them, since all observable system behavior originates exclusively and directly at the component level",
      b: "Elementary micro-processes do not run independently; they cooperate and generate new qualities at the macroscopic level that cannot be explained by individual processes",
      c: "Complex systems can always be fully reduced to the behavior of their smallest components, provided that sufficient computational power and sufficiently detailed measurement are available",
      d: "Collective system behavior is simply the linear sum of all individual component behaviors and is therefore fully and precisely predictable from the known properties of those components"
    },
    answer: "b",
    explanation: "Systems thinking counters the elementaristic presupposition by showing that micro-processes cooperate with each other and generate new qualities on a macroscopic level that cannot be explained by the individual elementary processes alone — this is the phenomenon of emergence. (Reader, p. 23)"
  },
  {
    id: "st_17",
    module: "Systems Thinking",
    topic: "Classical (Realist) Paradigm vs. Systems Thinking",
    question: "The \"realist\" notion in the classical paradigm assumes that:",
    options: {
      a: "Reality is constructed internally by cognitive systems, which generate their own models of the world rather than passively recording it",
      b: "Knowledge is always incomplete and all models are merely approximations that can never fully capture underlying reality",
      c: "The physical world surrounding us is actually as it looks to us; scientific laws describe reality as it is",
      d: "Engineers must constantly question whether their quantitative models accurately reflect the true structure of reality"
    },
    answer: "c",
    explanation: "The realist notion holds that the physical world is as it looks to us. In this view, the law of Ohm describes the real world as it is, independently of what we might take it to be. (Reader, p. 22)"
  },
  {
    id: "st_18",
    module: "Systems Thinking",
    topic: "Classical (Realist) Paradigm vs. Systems Thinking",
    question: "The systems thinking counterpart to the classical \"realist\" notion is:",
    options: {
      a: "The mechanistic view, which interprets all processes as fixed input-output transformations driven by external forces",
      b: "The elementaristic view, which holds that knowledge of the whole can be derived from the properties of its parts",
      c: "The constructivist view",
      d: "The equivalence view, which assumes that effects are always proportional and equal to the causes that produce them"
    },
    answer: "c",
    explanation: "Table 3 shows the systems thinking model replaces \"Realistic\" with \"Constructivist.\" In the constructivist view, cognitive systems do not absorb information from their environment but generate it internally; a scientist describing nature gives only a model of reality, not reality itself. (Reader, p. 23–24)"
  },
  {
    id: "st_19",
    module: "Systems Thinking",
    topic: "Stocks and Flows",
    question: "Which of the following best defines a \"stock\" in systems thinking?",
    options: {
      a: "A rule or policy that governs how other system elements adjust and change their behavior over time",
      b: "An input or output measured per time unit that increases or decreases accumulated quantities in the system",
      c: "An accumulation of material or information that can increase or decrease over time",
      d: "A directed flow of materials or energy transferring quantities from one system component to another"
    },
    answer: "c",
    explanation: "A stock is an entity that can be accumulated or depleted — a store, a quantity, an accumulation of material or information that has built up over time (e.g., water in a bathtub, population, money in a bank). (Reader, p. 27)"
  },
  {
    id: "st_20",
    module: "Systems Thinking",
    topic: "Stocks and Flows",
    question: "Which of the following is a \"flow\" rather than a \"stock\"?",
    options: {
      a: "The number of employees currently on payroll in a company at a given point in time",
      b: "The volume of water currently sitting in a bathtub at a specific moment",
      c: "The rate of new hires per month",
      d: "The total inventory of finished goods sitting in a warehouse at a given point in time"
    },
    answer: "c",
    explanation: "Flows are inputs and outputs per time unit that increase or decrease stocks. \"New hires per month\" is a rate — a flow that increases the stock of \"employees.\" (Reader, p. 27–28)"
  },
  {
    id: "st_21",
    module: "Systems Thinking",
    topic: "Stocks and Flows",
    question: "An easy technique to distinguish stocks from flows is to imagine time stopping. What happens?",
    options: {
      a: "Both stocks and flows disappear simultaneously, leaving only the underlying system structure visible",
      b: "Stocks persist (they are accumulations); flows disappear (they are actions or movements per time period)",
      c: "Flows persist unchanged while stocks disappear, since flows represent the ongoing energy driving the system",
      d: "Neither stocks nor flows change at all, since all system dynamics simply halt without altering any quantities"
    },
    answer: "b",
    explanation: "If time were to stop, stocks — as accumulations — would continue to exist. Flows, however, are actions or movements per time period, and as such would disappear. (Reader, p. 28)"
  },
  {
    id: "st_22",
    module: "Systems Thinking",
    topic: "Stocks and Flows",
    question: "The balance equation for a stock states that:",
    options: {
      a: "The rate of change of a stock equals its outflows minus its inflows, so net growth occurs when outflows dominate",
      b: "The sum of incoming flows equals outgoing flows plus accumulation in the subsystem",
      c: "A stock is always equal to the mathematical ratio of the inflow rate to the outflow rate at any moment",
      d: "Inflows and outflows must always be exactly equal for a stock to remain in a stable steady state"
    },
    answer: "b",
    explanation: "The balance equation states that the sum of incoming flows equals the amount of outgoing flows plus the accumulation of matter or energy in the subsystem considered. (Reader, p. 28)"
  },
  {
    id: "st_23",
    module: "Systems Thinking",
    topic: "Stocks and Flows",
    question: "In the bathtub archetype, the water level in the tub is the:",
    options: {
      a: "Inflow, representing the rate at which water enters the system from the tap per unit of time",
      b: "Outflow, representing the rate at which water drains out of the system per unit of time",
      c: "Stock",
      d: "Valve, representing the control mechanism that adjusts the rate of water movement in the system"
    },
    answer: "c",
    explanation: "The bathtub system is defined by the accumulation of water in the tub (the stock) and two flows: an inflow (from a source) and an outflow (to a sink). (Reader, p. 28)"
  },
  {
    id: "st_24",
    module: "Systems Thinking",
    topic: "Stocks and Flows",
    question: "In a forest system stock-flow diagram, \"tree deaths\" and \"logging\" are both:",
    options: {
      a: "Stocks that accumulate over time and represent the total number of trees lost historically",
      b: "Outflows that decrease the stock of living trees",
      c: "Inflows that increase the stock of living trees by contributing new biomass to the system",
      d: "Valves that control the inflow rate of tree growth by modulating how quickly new trees establish"
    },
    answer: "b",
    explanation: "In the forest system described (Figure 7), \"logging\" and \"tree deaths\" are the outflow arrows — they decrease the stock of living trees. \"Tree growth\" is the inflow. (Reader, p. 29)"
  },
  {
    id: "st_25",
    module: "Systems Thinking",
    topic: "Stocks and Flows",
    question: "Which of the following statements about stocks is correct?",
    options: {
      a: "Stocks change instantaneously in response to external shocks, jumping to a new level without any delay",
      b: "Stocks can only be physical, tangible quantities such as water, material goods, or measurable energy",
      c: "Stocks are usually slow to change; they can only change through the actions of a flow",
      d: "Stocks disappear entirely and reset to zero when the flows that fill them temporarily stop"
    },
    answer: "c",
    explanation: "Stocks are usually slow to change. They can only change over time through the actions of a flow. Stocks do not have to be physical — self-confidence and goodwill are also stocks. (Reader, p. 27)"
  },
  {
    id: "st_26",
    module: "Systems Thinking",
    topic: "Dynamic Indicators",
    question: "The harvest-regeneration ratio is best described as:",
    options: {
      a: "A dynamic stock indicator measuring the total time needed for a fully depleted renewable resource to return to its original level",
      b: "A dynamic flow indicator measuring the sustainable use of a renewable resource; a value > 1.0 means the resource is being depleted",
      c: "A static indicator of total biomass or standing stock present in an ecosystem at a single point in time, used for inventory purposes",
      d: "A ratio measuring current annual emission levels relative to the total available absorption capacity of the receiving environment"
    },
    answer: "b",
    explanation: "The harvest/regeneration ratio is a dynamic flow indicator and an essential measure of the sustainable use of renewable resources (fish, water, forest, soil). If the index > 1.0, the harvest exceeds regeneration and the resource stock is depleting. (Reader, p. 30)"
  },
  {
    id: "st_27",
    module: "Systems Thinking",
    topic: "Dynamic Indicators",
    question: "A fishing company harvests cod at a rate of 1,200 tonnes/year. The ocean's cod population regenerates at 800 tonnes/year. What does this imply?",
    options: {
      a: "The harvest-regeneration ratio is 0.67, meaning fishing is sustainable and the cod stock is slowly growing",
      b: "The harvest-regeneration ratio is 1.5, meaning the cod stock is being depleted",
      c: "The emission-absorption ratio is 1.5, meaning pollution is accumulating faster than the ocean can neutralize it",
      d: "The coverage time is 1.5 years, meaning current cod reserves can sustain this harvest rate for only 18 months"
    },
    answer: "b",
    explanation: "Harvest-regeneration ratio = 1200/800 = 1.5. Since the index > 1.0, the harvest is not sustainable and the resource stock is depleting. (Reader, p. 30)"
  },
  {
    id: "st_28",
    module: "Systems Thinking",
    topic: "Dynamic Indicators",
    question: "The \"emission-absorption ratio\" is used as:",
    options: {
      a: "An indicator of how quickly industrial capital stock depreciates and must be replaced through new investment",
      b: "A measure of the sustainability of a waste stream; if > 1.0, the pollution sink is filling up",
      c: "A measure of how quickly surface water flushes dissolved pollutants out of a river or lake system",
      d: "An indicator of whether fossil fuel reserve levels are adequate relative to current annual consumption rates"
    },
    answer: "b",
    explanation: "Emission/absorption is a dynamic flow indicator. Absorption is any process that renders a pollutant harmless. If the index > 1.0, the level of emission is not sustainable — the pollution sink is filling. (Reader, p. 30)"
  },
  {
    id: "st_29",
    module: "Systems Thinking",
    topic: "Dynamic Indicators",
    question: "\"Turnover time\" is classified as a dynamic stock indicator. It measures:",
    options: {
      a: "The ratio of current harvest to annual regeneration for a given renewable resource stock",
      b: "How many days current food supply stocks can cover consumption before supplies are fully exhausted",
      c: "Stock size relative to stock change rate — e.g., the time for industrial capital stocks to be replaced",
      d: "The ratio of annual emissions produced to the total annual absorption capacity of the receiving environment"
    },
    answer: "c",
    explanation: "Turnover time is a dynamic stock indicator defined as stock size relative to stock change rate. It indicates, for example, the time it takes for industrial capital stocks to be replaced (e.g., the fossil-fuel automobile fleet by electric cars). (Reader, p. 30)"
  },
  {
    id: "st_30",
    module: "Systems Thinking",
    topic: "Dynamic Indicators",
    question: "\"Coverage time\" as a dynamic stock indicator is most relevant for assessing:",
    options: {
      a: "The rate at which a renewable biological resource replenishes itself after harvesting or depletion",
      b: "The adequacy of supply — e.g., how many days current food supplies can cover consumption",
      c: "The cumulative speed at which emissions accumulate and fill a limited pollution absorption sink",
      d: "The average turnover rate of capital investments across all firms within a specific industry sector"
    },
    answer: "b",
    explanation: "Coverage time is defined as stock size relative to the drain on the stock. It is relevant for calculating adequacy of supply — for example, fossil fuel reserve divided by consumption rate, or days of food supply available during a strike. (Reader, p. 30)"
  },
  {
    id: "st_31",
    module: "Systems Thinking",
    topic: "Feedback Loops",
    question: "Which of the following best describes a reinforcing (positive) feedback loop?",
    options: {
      a: "A loop that opposes change and keeps the system within a desired range or toward a goal state",
      b: "A loop where a change in one part causes other parts to change in a way that amplifies the original change",
      c: "A loop that always leads to system stability and homeostasis by counteracting all deviations from equilibrium",
      d: "A loop characterized by at least one negative polarity arrow that reverses the direction of causal influence"
    },
    answer: "b",
    explanation: "There is reinforcing feedback whenever A has a positive effect on B, and B has a positive effect on A — when one part increases, another part changes in a way that makes the first part increase even more. Reinforcing feedback is a source of instability and a force for change. (Reader, p. 31)"
  },
  {
    id: "st_32",
    module: "Systems Thinking",
    topic: "Feedback Loops",
    question: "What type of behavior does a reinforcing feedback loop typically generate?",
    options: {
      a: "Oscillating behavior that cycles around a goal value as the system alternately overshoots and undershoots",
      b: "Exponential growth or exponential decline (collapse)",
      c: "Linear and proportional change, where outputs increase at the same constant rate regardless of current stock size",
      d: "Stable equilibrium that returns the system to a fixed set point after any external perturbation"
    },
    answer: "b",
    explanation: "Exponential growth is an example of reinforcing feedback. However, reinforcing feedback does not only lead to growth — it can also result in exponential decline toward collapse (e.g., an endangered species losing the ability to find mates). (Reader, p. 31)"
  },
  {
    id: "st_33",
    module: "Systems Thinking",
    topic: "Feedback Loops",
    question: "Which of the following best describes a balancing (negative) feedback loop?",
    options: {
      a: "A circular chain of effects that amplifies change over time, pushing the system further from its initial state",
      b: "A feedback mechanism that keeps things the same by opposing change",
      c: "A loop that always produces exponential growth in system stocks if left completely unchecked over time",
      d: "A loop in which every single causal arrow in the chain carries a positive polarity sign"
    },
    answer: "b",
    explanation: "Balancing feedback is a circular chain of effects that opposes change — it keeps things the same. When part of a system changes too much, other parts change in a way that reverses the change in the first part. (Reader, p. 32)"
  },
  {
    id: "st_34",
    module: "Systems Thinking",
    topic: "Feedback Loops",
    question: "Human body temperature regulation around 37°C is a classic example of:",
    options: {
      a: "Reinforcing feedback, because small deviations from 37°C are systematically amplified over time",
      b: "Balancing feedback, because the body's response counteracts deviations from the set point",
      c: "A stock-flow dynamic, because body heat is a stock that accumulates through metabolic processes",
      d: "A bifurcation, because temperature either rises or falls and never returns to exactly the same set point"
    },
    answer: "b",
    explanation: "Body temperature control is the canonical example of balancing feedback. If temperature rises above 37°C, balancing feedback reduces it (sweating, vasodilation). If it drops, balancing feedback increases it (shivering). The loop opposes the deviation. (Reader, p. 32)"
  },
  {
    id: "st_35",
    module: "Systems Thinking",
    topic: "Feedback Loops",
    question: "A company grows its market share. More market share → more revenue → more investment in production → lower costs → more customers → even more market share. This describes:",
    options: {
      a: "A balancing feedback loop, because the company is actively trying to reach and maintain a specific market goal",
      b: "A reinforcing feedback loop, because each step amplifies the original increase",
      c: "A coverage-time indicator, because growing supply is beginning to exceed aggregate market demand",
      d: "A phase transition, because the company crosses a market-share threshold that fundamentally changes its competitive dynamics"
    },
    answer: "b",
    explanation: "This describes economics of scale as a reinforcing feedback loop. More market share leads to more revenue, which enables lower costs, which attracts more customers, which further increases market share — a self-amplifying cycle. (Reader, p. 32)"
  },
  {
    id: "st_36",
    module: "Systems Thinking",
    topic: "Feedback Loops",
    question: "In a Causal Loop Diagram, a loop is labeled \"B\" (balancing). What does this indicate about the net polarity of the loop?",
    options: {
      a: "All arrows in the loop carry positive polarity, collectively creating a self-reinforcing amplifying cycle",
      b: "All arrows in the loop carry negative polarity, so every variable in the chain moves opposite to the previous one",
      c: "The loop contains an odd number of negative polarity arrows",
      d: "The loop contains only one single arrow that carries a positive polarity sign"
    },
    answer: "c",
    explanation: "In a CLD, a balancing (B) loop contains an odd number of negative polarity arrows, meaning the loop as a whole opposes and counteracts change. A reinforcing (R) loop has an even number of negative arrows (including zero). (Reader, Module 5)"
  },
  {
    id: "st_37",
    module: "Systems Thinking",
    topic: "Feedback Loops",
    question: "A population of an endangered species is so small that individuals rarely find mates. Fewer matings → fewer births → even smaller population → even fewer matings. This scenario illustrates:",
    options: {
      a: "A balancing feedback loop that is gradually driving the population back toward a stable long-run equilibrium",
      b: "A reinforcing feedback loop driving exponential decline toward extinction",
      c: "A coverage-time problem, because the current population stock has simply fallen below the minimum viable threshold",
      d: "A phase transition from a growth phase to a stable plateau in the species population trajectory"
    },
    answer: "b",
    explanation: "Reinforcing feedback does not only cause growth — it can cause decline. Here, smaller population → fewer mates → fewer births → smaller population is a self-reinforcing downward spiral that can lead to extinction. (Reader, p. 31)"
  },
  {
    id: "st_38",
    module: "Systems Thinking",
    topic: "Feedback Delays",
    question: "What is the main effect of delays in feedback loops on a system?",
    options: {
      a: "They make cause and effect easier to identify because they slow the system down enough for careful observation",
      b: "They help reveal the deeper structural architecture of the system by spreading effects across longer time periods",
      c: "They obscure the connection between cause and effect, making control more difficult",
      d: "They permanently eliminate reinforcing loops from the system by breaking the causal chain between variables"
    },
    answer: "c",
    explanation: "Feedback delays obscure cause and effect. When the delay between an action and its consequence is long, it is difficult to connect the two, leading to poor decisions and potential oscillation or overcorrection. (Reader, p. 10–11; practice exam reference)"
  },
  {
    id: "st_39",
    module: "Systems Thinking",
    topic: "Feedback Delays",
    question: "A company notices that customer complaints are rising, but the root cause — a change in product quality introduced 18 months ago — is not immediately obvious. This illustrates:",
    options: {
      a: "The realist assumption, because observable facts about quality changes are difficult to measure objectively",
      b: "A reinforcing loop, because rising complaints are amplifying further quality deterioration over time",
      c: "A feedback delay making it difficult to trace cause and effect",
      d: "A phase transition in customer satisfaction that crosses a critical threshold of tolerance"
    },
    answer: "c",
    explanation: "Feedback delays mean the time between an action (quality change) and its observable consequence (rising complaints) is long enough that the connection is difficult to see. This is the core problem caused by delays in feedback loops. (Reader, p. 10–11)"
  },
  {
    id: "st_40",
    module: "Systems Thinking",
    topic: "Feedback Delays",
    question: "Frequent sun exposure in youth leading to skin damage decades later is given in the reader as an example of:",
    options: {
      a: "A bifurcation in biological aging systems, where a threshold of UV exposure triggers irreversible cell damage",
      b: "A reinforcing feedback loop in health behavior that compounds sun-seeking patterns over successive summers",
      c: "A long feedback delay that makes it difficult to trace the origin of the problem",
      d: "A balancing feedback loop in cellular repair mechanisms that gradually neutralizes accumulated UV damage"
    },
    answer: "c",
    explanation: "The reader explicitly uses this example to illustrate that delays in feedback can be so long that the cause (sun exposure in youth) and effect (skin damage decades later) are very hard to connect. (Reader, p. 11)"
  },
  {
    id: "st_41",
    module: "Systems Thinking",
    topic: "Rule of 70",
    question: "What does the \"Rule of 70\" state?",
    options: {
      a: "Any system growing at a constant rate will double in exactly 70 time periods regardless of the specific growth rate",
      b: "After 70% cumulative growth, a system transitions from linear expansion to non-linear exponential behavior",
      c: "Dividing 70 by the constant percentage growth rate gives an approximation of the doubling time",
      d: "A system growing at exactly 70% per year will always double in value within a single calendar year"
    },
    answer: "c",
    explanation: "The Rule of 70 is a rule of thumb for exponential growth: divide the magic number 70 by the constant growth percentage to obtain a proxy for the doubling time. For example, 2% yearly growth → doubling every 35 years (70/2). (Reader, p. 16–17)"
  },
  {
    id: "st_42",
    module: "Systems Thinking",
    topic: "Rule of 70",
    question: "A country's GDP grows at 5% per year. Using the Rule of 70, approximately how long will it take for GDP to double?",
    options: {
      a: "5 years",
      b: "14 years",
      c: "35 years",
      d: "70 years"
    },
    answer: "b",
    explanation: "Doubling time = 70 / growth rate = 70 / 5 = 14 years. (Reader, p. 17)"
  },
  {
    id: "st_43",
    module: "Systems Thinking",
    topic: "Rule of 70",
    question: "China's economy grew at approximately 10% per year for an extended period. Using the Rule of 70, the economy doubled approximately every:",
    options: {
      a: "3.5 years",
      b: "7 years",
      c: "10 years",
      d: "14 years"
    },
    answer: "b",
    explanation: "Doubling time = 70 / 10 = 7 years. This is the exact example given in the reader: \"In China, the growth of the economy was 10% per year over long periods, resulting in a doubling of the economy every 7 years (=70/10)!\" (Reader, p. 17)"
  },
  {
    id: "st_44",
    module: "Systems Thinking",
    topic: "Rule of 70",
    question: "A water hyacinth population doubles every month. Using the Rule of 70, what is the approximate monthly growth rate?",
    options: {
      a: "35% per month",
      b: "70% per month",
      c: "100% per month",
      d: "140% per month"
    },
    answer: "b",
    explanation: "Rearranging: growth rate = 70 / doubling time = 70 / 1 month = 70% per month. The water hyacinth example in the reader features a doubling every month. (Reader, p. 15–16)"
  },
  {
    id: "st_45",
    module: "Systems Thinking",
    topic: "Rule of 70",
    question: "Politicians often consider 2–3% GDP growth per year as ideal. According to the Rule of 70, a 2% growth rate results in a doubling every:",
    options: {
      a: "14 years",
      b: "23 years",
      c: "35 years",
      d: "70 years"
    },
    answer: "c",
    explanation: "Doubling time = 70 / 2 = 35 years. The reader notes that 2% growth results in a doubling every 35 years — and over 105 years, an eight-fold increase, which puts significant stress on the environment. (Reader, p. 17)"
  },
  {
    id: "st_46",
    module: "Systems Thinking",
    topic: "Rule of 70",
    question: "An investment portfolio grows at 3.5% per year. Approximately when will the portfolio have doubled in value?",
    options: {
      a: "After 10 years",
      b: "After 20 years",
      c: "After 35 years",
      d: "After 70 years"
    },
    answer: "b",
    explanation: "Doubling time = 70 / 3.5 = 20 years. (Reader, p. 17)"
  },
  {
    id: "st_47",
    module: "Systems Thinking",
    topic: "CLDs vs. SFDs",
    question: "A Causal Loop Diagram (CLD) is best described as:",
    options: {
      a: "A quantitative simulation model that tracks exactly how stocks change over time through mathematical inflow and outflow equations",
      b: "A qualitative model that represents variables as nodes connected by arrows with polarity (+/−) to visualize feedback structures",
      c: "A diagram that explicitly distinguishes between stocks and flows using valve symbols and double-line arrows",
      d: "A statistical regression model used to calculate doubling times, turnover rates, and coverage time indicators"
    },
    answer: "b",
    explanation: "A CLD is a qualitative model. Variables are connected by arrows with + or − polarity indicating the direction of causal influence. No actual quantities or equations are used. CLDs are especially useful for brainstorming, mapping mental models, and identifying feedback structures. (Reader, p. 25)"
  },
  {
    id: "st_48",
    module: "Systems Thinking",
    topic: "CLDs vs. SFDs",
    question: "What is the primary purpose of a Stock and Flow Diagram (SFD), distinguishing it from a CLD?",
    options: {
      a: "To visualize qualitative feedback structures and identify whether loops are reinforcing or balancing in nature",
      b: "To quantitatively model the accumulation and flow of quantities over time, enabling simulation",
      c: "To map the subjective mental models that different stakeholders hold about how a system behaves",
      d: "To identify which classical paradigm assumptions are embedded in the structure of a given system"
    },
    answer: "b",
    explanation: "An SFD is a quantitative model that distinguishes between stocks (accumulated quantities) and flows (rates of change). It includes equations and enables simulation modeling to test how systems evolve under different scenarios. (Reader, p. 25)"
  },
  {
    id: "st_49",
    module: "Systems Thinking",
    topic: "CLDs vs. SFDs",
    question: "According to Table 5 in the reader, which statement correctly differentiates CLDs from SFDs?",
    options: {
      a: "CLDs track how quantities change over time through inflows and outflows; SFDs visualize qualitative feedback",
      b: "CLDs are designed for simulation requiring numerical inputs and parameter estimation; SFDs are used primarily for conceptual thinking",
      c: "CLDs make no distinction between stocks and flows; SFDs explicitly distinguish between stocks (levels) and flows (rates)",
      d: "CLDs use valve symbols and auxiliary variables; SFDs use only variables, arrows, and polarity annotations"
    },
    answer: "c",
    explanation: "Table 5 states that CLDs make \"no distinction between stocks and flows,\" while SFDs feature an \"explicit distinction between stocks (levels) and flows (rates of change).\" (Reader, p. 26)"
  },
  {
    id: "st_50",
    module: "Systems Thinking",
    topic: "CLDs vs. SFDs",
    question: "A systems analyst wants to understand why employee burnout is increasing in a team and sketch the causal relationships. Which tool is most appropriate at this stage?",
    options: {
      a: "A Stock and Flow Diagram, to simulate the exact burnout rates and predict when all employees will be affected",
      b: "A Causal Loop Diagram, to map the qualitative feedback structure causing burnout",
      c: "A dynamic stock indicator, to calculate the coverage time before the remaining healthy employees are also affected",
      d: "A Rule of 70 calculation, to estimate how many months until the number of burned-out employees doubles"
    },
    answer: "b",
    explanation: "The reader's example in Table 5 uses the stress → productivity → mistakes → stress loop as a CLD usage example. CLDs are for \"understanding why things are happening,\" while SFDs are for quantifying how much and how fast. (Reader, p. 25–26)"
  },
  {
    id: "st_51",
    module: "Systems Thinking",
    topic: "CLDs vs. SFDs",
    question: "In a CLD, a positive (+) polarity arrow between two variables means:",
    options: {
      a: "The relationship between the two variables is beneficial and desirable for the overall functioning of the system",
      b: "When the cause increases, the effect increases too; when the cause decreases, the effect decreases too",
      c: "When the cause increases, the effect decreases proportionally; when the cause decreases, the effect increases",
      d: "The causal link between the two variables is certain, with no statistical uncertainty or time delay involved"
    },
    answer: "b",
    explanation: "A positive causal link (+) means the dependent variable changes in the same direction as the independent variable: cause up → effect up; cause down → effect down. A negative link (−) means they move in opposite directions. (Reader, p. 34)"
  },
  {
    id: "st_52",
    module: "Systems Thinking",
    topic: "CLDs vs. SFDs",
    question: "In the chicken-eggs-road crossings CLD example from the reader, the loop between Chickens and Road crossings is labeled \"B\" (balancing). This is because:",
    options: {
      a: "More chickens lead to more road crossings, which in turn attract even more chickens to that side of the road",
      b: "More road crossings lead to fewer chickens (negative link), creating a loop that opposes unbounded growth",
      c: "The loop contains only positive polarity arrows, making the overall loop effect self-amplifying and reinforcing",
      d: "Road crossings have no causal effect whatsoever on the chicken population, making the loop neutral"
    },
    answer: "b",
    explanation: "The Chickens → Road crossings link has positive polarity (more chickens → more road crossings), but Road crossings → Chickens has negative polarity (more crossings → fewer chickens, because not all survive). The odd number of negative links makes it a balancing loop. (Reader, p. 35)"
  },
  {
    id: "st_53",
    module: "Systems Thinking",
    topic: "Events–Patterns–Structure Pyramid",
    question: "In the Events–Patterns–Structure pyramid, what does the \"Events\" level represent?",
    options: {
      a: "The underlying rules, policies, and feedback loops that drive the system's long-run behavior",
      b: "The recurring trends visible over extended time periods that hint at deeper structural forces at work",
      c: "The visible, immediate occurrences that grab our attention at a single moment in time",
      d: "The quantitative stock-and-flow model used to simulate system behavior under various scenarios"
    },
    answer: "c",
    explanation: "Events are \"the tip of the iceberg\" — visible, immediate occurrences such as a fire erupting, a project falling behind schedule, or a machine breaking down. They are snapshots in time. Focusing only on events leads to reactive, symptom-level responses. (Reader, p. 11–12)"
  },
  {
    id: "st_54",
    module: "Systems Thinking",
    topic: "Events–Patterns–Structure Pyramid",
    question: "Why does the reader argue that focusing solely on events is insufficient for understanding a system?",
    options: {
      a: "Events are too rare and infrequent to provide meaningful, statistically reliable information about system behavior",
      b: "Events are too complex to measure accurately with instruments currently available to practitioners",
      c: "Solutions aimed only at the event level offer temporary relief — they address symptoms, not underlying causes",
      d: "Events represent the deepest level of system structure and therefore leave no conceptual room for deeper analysis"
    },
    answer: "c",
    explanation: "Focusing only on events \"limits us to reacting instead of anticipating or influencing outcomes.\" Solutions at the event level address symptoms, not causes. Only by moving to the pattern and structure levels can lasting change be achieved. (Reader, p. 12)"
  },
  {
    id: "st_55",
    module: "Systems Thinking",
    topic: "Events–Patterns–Structure Pyramid",
    question: "In the Events–Patterns–Structure pyramid, \"structure\" refers to:",
    options: {
      a: "The physical components and hardware of a technical system, including all its machines, pipes, sensors, wiring, and physical connections between parts",
      b: "The overall pattern of relationships among a system's components — the underlying arrangement of interconnections, rules, and processes that shape behavior over time",
      c: "The statistical distribution of observable events recorded in historical data, used to extrapolate trends and predict the expected frequency of future occurrences",
      d: "The formal organizational hierarchy of managers and engineers in an institution, which establishes all official reporting lines and decision-making authority structures"
    },
    answer: "b",
    explanation: "Structure is the underlying framework that shapes how a system functions. It is not defined by the components themselves but by how the parts interact. Structure is largely invisible, yet determines how the system behaves and generates the patterns we observe. (Reader, p. 11–13)"
  },
  {
    id: "st_56",
    module: "Systems Thinking",
    topic: "Events–Patterns–Structure Pyramid",
    question: "A company observes that several senior engineers have left in the past six months (event). They then notice that engineer departures have been increasing steadily for three years (pattern). Finally, they discover a policy change that increased workloads, creating a self-reinforcing departure loop (structure). At which level should lasting intervention be targeted?",
    options: {
      a: "The event level — by reacting quickly and individually each time another engineer leaves the organization",
      b: "The pattern level — by carefully tracking departure rates over time and reporting trends to senior management",
      c: "The structure level — by addressing the policy and feedback loop that drives the pattern",
      d: "The stock level — by measuring the remaining stock of engineers and setting minimum headcount thresholds"
    },
    answer: "c",
    explanation: "Systems thinking directs us to address the structure — the underlying arrangement that generates repeated patterns and events. Only by identifying and addressing these deeper structures can we interrupt harmful cycles and design lasting solutions. (Reader, p. 12–13)"
  },
  {
    id: "st_57",
    module: "Systems Thinking",
    topic: "Non-Linearity and Emergence",
    question: "Which of the following principles characterizes a linear system?",
    options: {
      a: "The output is not proportional to the input; small inputs can unexpectedly cause disproportionately large outputs",
      b: "Interactions between elements create emergent properties that are not present in any of the individual parts",
      c: "Additivity: the net response to multiple stimuli is the sum of the individual responses",
      d: "The system's behavior depends primarily on the structure of its feedback loops rather than on individual component properties"
    },
    answer: "c",
    explanation: "Linear systems adhere to additivity (the net response equals the sum of individual responses) and homogeneity (the output is always proportional to the input). No interaction or scaling effects are assumed. (Reader, p. 13)"
  },
  {
    id: "st_58",
    module: "Systems Thinking",
    topic: "Non-Linearity and Emergence",
    question: "Which of the following is a real-world example of non-linearity described in the reader?",
    options: {
      a: "Doubling the dose of a single pharmaceutical drug reliably doubles its therapeutic effect in all patient populations across clinical trials",
      b: "Increasing highway car density causes car speed to drop slightly over a wide range, then suddenly plunge to zero as a traffic jam forms",
      c: "Increasing agricultural food production always results in proportionally higher caloric output per hectare of cultivated farmland",
      d: "The total cost of manufacturing widgets always scales in a perfectly linear and predictable fashion with the volume of units produced"
    },
    answer: "b",
    explanation: "The reader explicitly lists this as an example of non-linearity: traffic speed is affected only slightly by increasing car density over a wide range, but then small further increases in density can produce a rapid drop-off in speed and a traffic jam. (Reader, p. 15)"
  },
  {
    id: "st_59",
    module: "Systems Thinking",
    topic: "Non-Linearity and Emergence",
    question: "\"Emergence\" in systems thinking refers to:",
    options: {
      a: "The sudden appearance of a newly organized system when it is first transplanted or deliberately introduced into an unfamiliar and challenging environment",
      b: "The idea that the full function of the whole system can be completely predicted in advance solely from the known properties of each of its individual elements",
      c: "Novel and surprising properties that arise from the interactions between elements, which could not be predicted from studying the elements individually",
      d: "The gradual and cumulative process by which a system stock increases progressively in size due to the sustained and continuous action of a reinforcing feedback loop"
    },
    answer: "c",
    explanation: "Non-linear interactions often create novel and surprising new phenomena through emergence. The reader gives the example of hydrogen and oxygen producing water with the property of wetness — something neither element possesses individually. (Reader, p. 15)"
  },
  {
    id: "st_60",
    module: "Systems Thinking",
    topic: "Non-Linearity and Emergence",
    question: "Why do linear models fail to capture the behavior of many real-world systems?",
    options: {
      a: "Linear models are mathematically too complex and computationally too expensive to implement in most real-world practical settings",
      b: "Linear models fail to capture feedback between elements, or between a system and its environment, and cannot represent interaction effects",
      c: "Linear models are only technically valid when applied to systems that contain fewer than ten individual components or interacting variables",
      d: "Linear models require non-linear differential equations to accurately describe how system stocks change over time through inflows and outflows"
    },
    answer: "b",
    explanation: "The reader states that \"linear systems models fail to capture feedback between elements, or between a system and its environment.\" They also cannot capture interaction effects (violating additivity) or scaling effects (violating homogeneity). (Reader, p. 14)"
  },
  {
    id: "st_61",
    module: "Systems Thinking",
    topic: "Non-Linearity and Emergence",
    question: "The homogeneity principle in linear systems states that:",
    options: {
      a: "All elements of the system behave identically under the same input conditions, regardless of their position in the structure",
      b: "The output of a linear system is always proportional to the input — twice the input yields twice the output",
      c: "The sum of all inflows entering a system must always equal the sum of all outflows leaving it at every moment",
      d: "Each component's function remains constant and homogeneous across all time periods regardless of system state"
    },
    answer: "b",
    explanation: "The homogeneity principle states that the output of a linear system is always proportional to the input. If we put twice as much into the system, we get out twice as much. In a non-linear system, twice the push could produce one-sixth the response, or the response squared. (Reader, p. 13)"
  },
  {
    id: "st_62",
    module: "Systems Thinking",
    topic: "Non-Linearity and Emergence",
    question: "The water hyacinth plant doubles every month. Starting from 1 plant, after 30 months the lake is 13% covered. Based on the Rule of 70 and the non-linearity of exponential growth, which statement is correct?",
    options: {
      a: "The lake will be fully covered after another 30 months, because the gradual and steady growth observed so far will simply continue at the same rate",
      b: "The lake will be fully covered after only about 3 more months, because the doubling-time logic means coverage accelerates sharply near the end",
      c: "Growth will slow down automatically because a balancing feedback loop activates precisely at the 13% coverage threshold and prevents further spread",
      d: "The lake will never achieve full coverage because the harvest-regeneration ratio will naturally self-correct and stabilize below 1.0 over time"
    },
    answer: "b",
    explanation: "The reader explicitly states this: after 30 months at 13% coverage, with hyacinths doubling every month, the lake will be covered entirely after only three more months. This illustrates how exponential growth \"fools our linear expectations.\" (Reader, p. 16)"
  },
  {
    id: "st_63",
    module: "Systems Thinking",
    topic: "Systems Definition and Characteristics",
    question: "According to Meadows (2008), a system must consist of three essential kinds of things. Which answer correctly lists all three?",
    options: {
      a: "Stocks, flows, and feedback loops that together create the system's dynamic behavior over time",
      b: "Elements, interconnections, and a function or purpose",
      c: "Events, patterns, and structure that together form the three levels of the systems understanding pyramid",
      d: "Inflows, outflows, and accumulations that together determine how quantities change in the system"
    },
    answer: "b",
    explanation: "Meadows (2008, p. 11) defines a system as \"an interconnected set of elements that is coherently organized in a way that achieves something,\" consisting of elements, interconnections, and a function or purpose. (Reader, p. 6)"
  },
  {
    id: "st_64",
    module: "Systems Thinking",
    topic: "Systems Definition and Characteristics",
    question: "According to the reader, which component of a system is often the most crucial determinant of the system's behavior, even though it is the least obvious?",
    options: {
      a: "The elements, which are the visible and tangible parts that most observers immediately notice and discuss",
      b: "The interconnections, which are the relationships and information flows linking parts together within the system",
      c: "The function or purpose of the system",
      d: "The size of the system's dominant stock, which sets upper bounds on how quickly the system can respond to change"
    },
    answer: "c",
    explanation: "The reader states: \"The least obvious part of the system, its function or purpose, is often the most crucial determinant of the system's behavior.\" Changing purpose — for instance from \"winning\" to \"losing\" in a game — drastically alters system behavior. (Reader, p. 9)"
  },
  {
    id: "st_65",
    module: "Systems Thinking",
    topic: "Systems Definition and Characteristics",
    question: "According to Anderson and Johnson (1997), which of the five key characteristics of systems states that a system's parts must all be present for the system to carry out its purpose optimally?",
    options: {
      a: "Systems rely on feedback, meaning that information about outputs is used to adjust inputs and guide behavior",
      b: "Systems maintain their stability through ongoing fluctuations and continuous internal adjustments over time",
      c: "Systems have specific purposes within larger systems, contributing to goals beyond their own boundaries",
      d: "A system's parts must all be present for the system to carry out its purpose optimally"
    },
    answer: "d",
    explanation: "This is the first of five key characteristics listed by Anderson and Johnson. If removing a component doesn't alter the functioning of the whole, it is not a system but a collection. (Reader, p. 9)"
  }
];

const scbaQuestions = [
  {
    id: "scba_1",
    module: "Social Cost-Benefit Analysis",
    topic: "SCBA Fundamentals",
    question: "What is the primary purpose of Social Cost-Benefit Analysis (SCBA)?",
    options: {
      a: "To maximize a firm's private profit from a public investment by systematically identifying all available cost-saving opportunities",
      b: "To assess whether a project improves overall social welfare by comparing all costs and benefits to society",
      c: "To ensure that government budgets remain balanced and fiscally sustainable over the full operational lifetime of the project",
      d: "To measure only the direct environmental impacts of infrastructure projects while deliberately excluding all broader economic effects"
    },
    answer: "b",
    explanation: "SCBA shifts away from the individual or firm perspective and evaluates a project's total impact on society — including third-party and external effects — to determine whether it yields a net social benefit."
  },
  {
    id: "scba_2",
    module: "Social Cost-Benefit Analysis",
    topic: "SCBA Fundamentals",
    question: "In SCBA, the Net Social Benefit (NSB) is defined as:",
    options: {
      a: "NSB = C − B, which yields the net cost imposed on society by the project",
      b: "NSB = B × C, which multiplies total benefits by total costs to produce a composite social value index",
      c: "NSB = B − C",
      d: "NSB = B / C, which expresses how many euros of benefit are produced per euro of cost incurred"
    },
    answer: "c",
    explanation: "The basic identity is NSB = B − C, where B is total aggregate benefits and C is total aggregate costs. A positive NSB indicates the project is socially beneficial."
  },
  {
    id: "scba_3",
    module: "Social Cost-Benefit Analysis",
    topic: "SCBA Fundamentals",
    question: "Which of the following best distinguishes SCBA from a standard private financial analysis?",
    options: {
      a: "SCBA uses discounting to convert future values to present value; private analysis does not apply any discounting",
      b: "SCBA includes only monetary market impacts that are traded at observable prices; private analysis also captures non-market impacts",
      c: "SCBA considers costs and benefits for all stakeholders in society, including third parties and externalities",
      d: "SCBA focuses on short-term planning horizons while private financial analysis considers the full project lifespan"
    },
    answer: "c",
    explanation: "Unlike private CBA, which focuses on firm-level profitability, SCBA takes a broader view that captures impacts on users, non-users, the public, and the environment — including effects not reflected in market prices."
  },
  {
    id: "scba_4",
    module: "Social Cost-Benefit Analysis",
    topic: "SCBA Fundamentals",
    question: "Which of the following is an example of an intangible impact in SCBA?",
    options: {
      a: "Construction costs for a new highway, which are directly observable and precisely contractually defined",
      b: "Fuel savings from a more efficient vehicle fleet, which are calculated from measurable fuel price and volume data",
      c: "Tax revenue generated by increased economic activity surrounding a new infrastructure project",
      d: "Improved air quality resulting from reduced car use"
    },
    answer: "d",
    explanation: "Intangible impacts are harder to directly observe and monetize. Improved air quality is a real societal benefit but lacks a direct market price, making it intangible — unlike construction costs or fuel savings, which are directly measurable."
  },
  {
    id: "scba_5",
    module: "Social Cost-Benefit Analysis",
    topic: "SCBA Fundamentals",
    question: "A key reason SCBA is used in the public-sector policy process is that it:",
    options: {
      a: "Guarantees the chosen project will generate positive cash flows for the government throughout its operational lifetime",
      b: "Provides a transparent, evidence-based framework for comparing costs and benefits across stakeholders",
      c: "Eliminates all residual uncertainty about future project outcomes by requiring precise probabilistic forecasting",
      d: "Replaces the need for stakeholder consultation by capturing all relevant preferences through monetization"
    },
    answer: "b",
    explanation: "SCBA enhances transparency and accountability in public decision-making by explicitly documenting assumptions, monetizing impacts where possible, and providing a systematic basis for comparing alternatives."
  },
  {
    id: "scba_6",
    module: "Social Cost-Benefit Analysis",
    topic: "SCBA Fundamentals",
    question: "The \"zero option\" or \"no action alternative\" in SCBA represents:",
    options: {
      a: "A project variant with zero initial investment cost, requiring only ongoing operational expenditures",
      b: "The scenario where all project-related costs are formally waived or absorbed by the funding institution",
      c: "The baseline of what happens if no intervention is made, representing the opportunity cost benchmark",
      d: "A project design that has been calculated to yield exactly zero net social benefit over its lifetime"
    },
    answer: "c",
    explanation: "The no-action alternative establishes what society's situation would be without the project. All costs and benefits of proposed alternatives are measured relative to this baseline, embodying the concept of opportunity cost."
  },
  {
    id: "scba_7",
    module: "Social Cost-Benefit Analysis",
    topic: "SCBA Fundamentals",
    question: "Which of the following stakeholder groups would typically be classified as a \"non-user\" in an SCBA of a new urban tramline?",
    options: {
      a: "Passengers who ride the tram daily and directly pay fares for each trip they make",
      b: "The construction company contracted to design and build the physical infrastructure of the tram system",
      c: "Local households who benefit from reduced car traffic and noise even though they do not use the tram",
      d: "The municipal transport authority that operates the tram and collects fare revenue from passengers"
    },
    answer: "c",
    explanation: "Non-users are members of the broader society who are affected by a project but do not directly use it. Households that experience lower traffic noise and better air quality are a classic example of non-user beneficiaries."
  },
  {
    id: "scba_8",
    module: "Social Cost-Benefit Analysis",
    topic: "Time Value of Money and Discounting",
    question: "Why does SCBA require discounting future costs and benefits to their present value?",
    options: {
      a: "Because inflation consistently erodes the purchasing power and real value of money over time at a predictable and stable rate",
      b: "Because a euro today is worth more than a euro in the future, reflecting the productive opportunity cost of money",
      c: "Because government accounting and auditing standards legally require all project values to be expressed in current-year prices",
      d: "Because future costs are always arithmetically larger than present costs as a direct result of ongoing compound interest accumulation"
    },
    answer: "b",
    explanation: "The time value of money reflects the fact that money available today can be invested to earn a return. Discounting converts future values to a common present-value basis so that costs and benefits occurring at different times can be meaningfully compared."
  },
  {
    id: "scba_9",
    module: "Social Cost-Benefit Analysis",
    topic: "Time Value of Money and Discounting",
    question: "What is the present value (PV) of a benefit of €500 received two years from now, using a discount rate of 5%?",
    options: {
      a: "€476.19",
      b: "€453.51",
      c: "€500.00",
      d: "€550.00"
    },
    answer: "b",
    explanation: "PV = 500 / (1.05)² = 500 / 1.1025 ≈ €453.51. The two-period discount factor reduces the future value more than a single-period factor would."
  },
  {
    id: "scba_10",
    module: "Social Cost-Benefit Analysis",
    topic: "Time Value of Money and Discounting",
    question: "If the discount rate used in an SCBA is increased from 3% to 8%, the effect on the NPV of a long-term environmental project (with benefits mainly accruing in years 30–50) will most likely be:",
    options: {
      a: "NPV increases significantly, because higher discount rates reward and amplify the value of distant future benefits",
      b: "NPV is essentially unchanged, because discounting has only a negligible effect on distant cash flows",
      c: "NPV decreases significantly, because higher rates reduce the present value of far-future benefits more severely",
      d: "NPV decreases only slightly, because the bulk of the project's total value lies in the early operational years"
    },
    answer: "c",
    explanation: "A higher discount rate reduces the present value of all future benefits, but the reduction is exponentially larger for benefits that occur far in the future. Long-horizon environmental projects are therefore especially sensitive to discount rate choice."
  },
  {
    id: "scba_11",
    module: "Social Cost-Benefit Analysis",
    topic: "Time Value of Money and Discounting",
    question: "In the context of climate-change SCBA, a low social discount rate is considered more appropriate because:",
    options: {
      a: "It makes infrastructure projects appear considerably cheaper to build by reducing the weight given to construction costs",
      b: "It places greater emphasis on near-term benefits by reducing the weight assigned to distant future outcomes",
      c: "It assigns higher present value to future benefits, better reflecting intergenerational equity concerns",
      d: "It eliminates the need to account for inflation when converting nominal benefits to real terms"
    },
    answer: "c",
    explanation: "A low discount rate signals that we assign significant weight to the well-being of future generations. For climate-change policy, where many benefits (avoided damages) accrue decades away, a low rate ensures those distant benefits are not effectively discounted to near zero."
  },
  {
    id: "scba_12",
    module: "Social Cost-Benefit Analysis",
    topic: "Time Value of Money and Discounting",
    question: "The standard present-value formula for a single future cash flow is:",
    options: {
      a: "PV = FV × (1 + r)^t, which compounds the future value forward to find the present value",
      b: "PV = FV / (1 + r)^t",
      c: "PV = FV × r × t, which multiplies the future value by the product of rate and time periods",
      d: "PV = FV − r × t, which subtracts a simple interest amount from the future value"
    },
    answer: "b",
    explanation: "To convert a future value (FV) to its present value, divide by the compound discount factor (1 + r)^t, where r is the discount rate and t is the number of periods."
  },
  {
    id: "scba_13",
    module: "Social Cost-Benefit Analysis",
    topic: "Net Present Value (NPV)",
    question: "According to the NPV decision rule in SCBA, a project should be accepted if:",
    options: {
      a: "NPV = 0, because the project exactly covers all its costs and leaves society in an indifferent position",
      b: "NPV < 0, because negative NPV indicates that costs are being efficiently minimized by the project design",
      c: "NPV > 0, because benefits outweigh costs in present-value terms",
      d: "NPV > 1, in analogy to the Benefit-Cost Ratio rule which uses 1 as its acceptance threshold"
    },
    answer: "c",
    explanation: "NPV > 0 means the present value of all benefits exceeds the present value of all costs, indicating the project adds net value to society and should be undertaken."
  },
  {
    id: "scba_14",
    module: "Social Cost-Benefit Analysis",
    topic: "Net Present Value (NPV)",
    question: "[CALCULATION] A project has an initial investment of €1,000 at Year 0 and generates net benefits of €300 per year for 3 years. Using a discount rate of 6%, what is the approximate NPV?",
    options: {
      a: "−€331.75",
      b: "€53.09",
      c: "€800.00",
      d: "−€100.00"
    },
    answer: "a",
    explanation: "The project has net annual benefits of €300 − €50 (ongoing costs) = €250 per year. PV of net benefits over 3 years at 6%: 235.85 + 222.50 + 209.90 = 668.25. NPV = 668.25 − 1,000 = −€331.75 (matching Table 2.3 in the reader). The short time horizon excludes the value generated in years 4 and 5, producing a negative NPV."
  },
  {
    id: "scba_15",
    module: "Social Cost-Benefit Analysis",
    topic: "Net Present Value (NPV)",
    question: "Which of the following is identified in the reader as the main limitation of NPV?",
    options: {
      a: "NPV cannot be calculated using standard spreadsheet software such as Excel or similar tools",
      b: "NPV is expressed as a percentage return, which makes it difficult to compare with absolute monetary cost figures",
      c: "NPV ignores the time value of money by treating all cash flows as if they occur at the same point in time",
      d: "NPV is sensitive to the choice of discount rate, which can significantly alter the result"
    },
    answer: "d",
    explanation: "A small change in the discount rate can swing an NPV from positive to negative (or vice versa), as demonstrated by the reader's example where raising the rate from 6% to 8% turns NPV from +€53.09 to −€1.82 for the same project."
  },
  {
    id: "scba_16",
    module: "Social Cost-Benefit Analysis",
    topic: "Net Present Value (NPV)",
    question: "An NPV of zero means:",
    options: {
      a: "The project generates absolutely no benefits whatsoever, meaning all public investment committed to it is entirely wasted",
      b: "The project's benefits exactly cover its costs at the chosen discount rate, leaving the analyst indifferent",
      c: "The project must be immediately rejected because a zero net return is categorically insufficient to justify any public expenditure",
      d: "The project has an Internal Rate of Return of exactly zero percent, indicating it produces no financial return above inflation"
    },
    answer: "b",
    explanation: "NPV = 0 is the indifference point: the project just recovers its costs including the time value of money at the applied discount rate. It neither adds nor destroys social value."
  },
  {
    id: "scba_17",
    module: "Social Cost-Benefit Analysis",
    topic: "Excel NPV Function",
    question: "When using Excel's NPV() function to calculate the net present value of a project, the Year 0 initial investment should be:",
    options: {
      a: "Included as the first value inside the NPV() range so that Excel automatically discounts it along with all other cash flows",
      b: "Ignored entirely, because Year 0 cash flows are always assumed to be zero in standard SCBA spreadsheet practice",
      c: "Added or subtracted separately outside the NPV() function, because Excel assumes cash flows start from period 1",
      d: "Multiplied by the factor (1 + r) before entering it into the NPV() function to correct for Excel's period-1 assumption"
    },
    answer: "c",
    explanation: "Excel's NPV() function discounts the first value in the range as if it occurs at the end of period 1. A Year 0 cost is not discounted (it is already in present value), so it must be handled separately: e.g., =NPV(rate, B3:B17) − C2."
  },
  {
    id: "scba_18",
    module: "Social Cost-Benefit Analysis",
    topic: "Excel NPV Function",
    question: "For a wind farm with an initial investment of $10 million (Year 0) and annual net benefits of $3 million for 15 years at a 5% discount rate, the correct Excel formula is:",
    options: {
      a: "=NPV(5%, C2:C17), which includes the Year 0 investment cell inside the range",
      b: "=NPV(5%, B3:B17) + C2, which incorrectly adds the initial cost instead of subtracting it",
      c: "=NPV(5%, B3:B17) − C2",
      d: "=NPV(5%, B2:B17), which includes Year 0 inside the range and causes Excel to discount it incorrectly"
    },
    answer: "c",
    explanation: "The NPV() function covers Years 1–15 (cells B3:B17 in the reader's layout). The initial investment in C2 (Year 0) is not discounted by NPV(), so it must be subtracted separately: =NPV(G3, B3:B17) − C2."
  },
  {
    id: "scba_19",
    module: "Social Cost-Benefit Analysis",
    topic: "Excel NPV Function",
    question: "In Excel, the individual present-value formula for a cash flow in year t is written as:",
    options: {
      a: "= B3 * (1 + $G$3)^A3, which compounds the cash flow forward rather than discounting it back",
      b: "= B3 / (1 + $G$3)^A3",
      c: "= B3 − $G$3 * A3, which applies a simple linear deduction rather than compound discounting",
      d: "= B3 + (1 + $G$3)^A3, which adds the compounding factor to the cash flow instead of dividing by it"
    },
    answer: "b",
    explanation: "To discount a cash flow B3 occurring in year A3 at discount rate $G$3, divide by the compound factor (1 + r)^t. The dollar signs lock the rate cell so the formula can be dragged down correctly."
  },
  {
    id: "scba_20",
    module: "Social Cost-Benefit Analysis",
    topic: "Excel NPV Function",
    question: "What does the Excel IRR() function require as its primary input?",
    options: {
      a: "Only the initial investment amount and the single final terminal cash flow of the project",
      b: "The chosen discount rate and the total project duration expressed as a number of periods",
      c: "A series of cash flows beginning at Year 0, including the initial (negative) investment",
      d: "Only the positive annual cash inflows from Year 1 onward, excluding the Year 0 investment outflow"
    },
    answer: "c",
    explanation: "=IRR(B2:B8) computes the discount rate that makes NPV equal to zero. The range must include the Year 0 outflow (a negative value) followed by subsequent period net benefits."
  },
  {
    id: "scba_21",
    module: "Social Cost-Benefit Analysis",
    topic: "Internal Rate of Return (IRR)",
    question: "The Internal Rate of Return (IRR) is best defined as:",
    options: {
      a: "The average annual accounting profit of the project divided by the total initial investment outlay, expressed as a percentage",
      b: "The discount rate at which the project's NPV equals zero, indicating the maximum cost of capital the project can sustain",
      c: "The ratio of total undiscounted lifetime benefits to total undiscounted lifetime costs, calculated without applying any time discounting",
      d: "The minimum acceptable rate of return formally required by the government or funding agency as a condition of project approval"
    },
    answer: "b",
    explanation: "IRR is the break-even discount rate. A project is attractive if its IRR exceeds the applicable discount rate, because at lower actual rates, NPV will be positive."
  },
  {
    id: "scba_22",
    module: "Social Cost-Benefit Analysis",
    topic: "Internal Rate of Return (IRR)",
    question: "According to the IRR decision rule, a project should be accepted when:",
    options: {
      a: "IRR < Discount Rate, because a lower return suggests the project operates efficiently below the cost of capital",
      b: "IRR = NPV, which confirms that the rate-of-return and absolute value metrics are both positive and aligned",
      c: "IRR > Discount Rate",
      d: "IRR > BCR, which ensures the percentage rate of return exceeds the efficiency ratio threshold"
    },
    answer: "c",
    explanation: "If the IRR exceeds the required discount rate (or cost of capital), the project earns more than the minimum acceptable return and should be accepted. If IRR is below the discount rate, the project should be rejected."
  },
  {
    id: "scba_23",
    module: "Social Cost-Benefit Analysis",
    topic: "Internal Rate of Return (IRR)",
    question: "Which of the following is identified as a key limitation of using IRR to compare two mutually exclusive projects?",
    options: {
      a: "IRR inherently requires a considerably longer forecasting time horizon than NPV and therefore cannot be validly used for any short-duration projects",
      b: "IRR does not account for the scale (size) of a project, potentially favouring a small high-return project over a larger project with greater total net benefit",
      c: "IRR can only be calculated manually using a dedicated financial calculator or tables and cannot be directly computed within spreadsheet software like Excel",
      d: "IRR always produces a numerical value exactly equal to NPV whenever discount rates are correctly and consistently applied throughout the complete analysis"
    },
    answer: "b",
    explanation: "IRR expresses return as a percentage, ignoring absolute scale. A small project can show a very high IRR while delivering far less total social value than a larger project with a lower but still acceptable IRR."
  },
  {
    id: "scba_24",
    module: "Social Cost-Benefit Analysis",
    topic: "Internal Rate of Return (IRR)",
    question: "A project has the following cash flows: Year 0: −€1,000; Year 1: +€2,500; Year 2: −€1,500. What issue does this create for IRR analysis?",
    options: {
      a: "The project has no valid IRR because it is not profitable and will always produce a negative NPV at all rates",
      b: "The IRR cannot be calculated in Excel for any project with fewer than five years of cash flow data",
      c: "The alternating signs in the cash flows can produce multiple IRRs, making the result ambiguous",
      d: "The IRR will exactly equal the BCR in this special sign-alternating case, making both metrics redundant"
    },
    answer: "c",
    explanation: "When cash flows change sign more than once (positive, then negative again), the NPV equation can have multiple mathematical solutions. The reader's example of this exact cash flow pattern yields two IRRs (approximately 6.1% and 54.4%), creating ambiguity about which should guide the decision."
  },
  {
    id: "scba_25",
    module: "Social Cost-Benefit Analysis",
    topic: "Internal Rate of Return (IRR)",
    question: "IRR assumes that all interim cash flows are reinvested at the IRR rate itself. Why is this a limitation?",
    options: {
      a: "Because reinvestment at a high IRR (e.g. 18%) is often unrealistically optimistic, causing IRR to overestimate a project's attractiveness",
      b: "Because this reinvestment assumption causes IRR to completely disregard the absolute monetary size of the initial capital investment outlay",
      c: "Because assuming reinvestment at the project's own IRR mathematically forces all competing projects to produce the exact same identical IRR value",
      d: "Because this embedded reinvestment assumption renders IRR mathematically equivalent to NPV in every single case and under all possible analytical conditions"
    },
    answer: "a",
    explanation: "If a project's IRR is, say, 18%, the calculation implicitly assumes interim cash inflows can themselves be reinvested at 18%. In practice, reinvestment opportunities may only yield the market rate (e.g. 5%), so IRR overestimates the true return. NPV assumes reinvestment at the discount rate, which is more conservative and realistic."
  },
  {
    id: "scba_26",
    module: "Social Cost-Benefit Analysis",
    topic: "Benefit-Cost Ratio (BCR)",
    question: "The Benefit-Cost Ratio (BCR) is calculated as:",
    options: {
      a: "BCR = (Total Costs) / (Total Benefits), yielding a ratio below 1.0 for all socially beneficial projects",
      b: "BCR = (Net Benefits) × (Discount Rate), combining the absolute surplus with the time preference parameter",
      c: "BCR = (Present Value of Benefits) / (Present Value of Costs)",
      d: "BCR = NPV / Initial Investment, expressing net benefit as a fraction of the upfront capital outlay"
    },
    answer: "c",
    explanation: "BCR = PV(Benefits) / PV(Costs). It expresses how many euros of benefit are produced per euro spent, making it useful for communicating value for money to non-technical audiences."
  },
  {
    id: "scba_27",
    module: "Social Cost-Benefit Analysis",
    topic: "Benefit-Cost Ratio (BCR)",
    question: "According to the BCR decision rule, a project should be accepted when:",
    options: {
      a: "BCR < 1, because a ratio below 1 indicates that costs are being kept lower than the total benefits generated",
      b: "BCR > 1, because each euro spent generates more than one euro of benefit",
      c: "BCR = NPV, which would confirm that the ratio-based and absolute-value metrics produce consistent recommendations",
      d: "BCR > IRR, ensuring that the efficiency ratio numerically exceeds the project's internal rate of return percentage"
    },
    answer: "b",
    explanation: "BCR > 1 means benefits exceed costs; BCR < 1 means costs exceed benefits (reject); BCR = 1 means indifference."
  },
  {
    id: "scba_28",
    module: "Social Cost-Benefit Analysis",
    topic: "Benefit-Cost Ratio (BCR)",
    question: "Project A has PV of Benefits = €10,000 and PV of Costs = €2,000 (BCR = 5, NPV = €8,000). Project B has PV of Benefits = €500 and PV of Costs = €50 (BCR = 10, NPV = €450). Which project should be preferred if only one can be chosen?",
    options: {
      a: "Project B, because its BCR is higher, indicating it generates more benefit per euro of cost invested",
      b: "Project A, because its NPV is higher, indicating it delivers more total net benefit to society",
      c: "Neither project, because both happen to have a BCR above 1 and cannot be directly compared on this basis",
      d: "Project B, because its lower absolute costs make it easier to finance and implement with limited public funds"
    },
    answer: "b",
    explanation: "BCR can mislead when comparing projects of different sizes. Project A delivers €8,000 of net benefit vs. €450 for Project B. For mutually exclusive projects, NPV — the absolute net benefit — is the superior decision criterion."
  },
  {
    id: "scba_29",
    module: "Social Cost-Benefit Analysis",
    topic: "Benefit-Cost Ratio (BCR)",
    question: "A limitation of BCR is that its value can change depending on:",
    options: {
      a: "The total number of years in the project's operational lifetime, since longer projects naturally accumulate more total discounted cash flows",
      b: "Whether a negative impact is classified as a cost (subtracted from denominator) or a negative benefit (subtracted from numerator)",
      c: "The particular currency used to express all monetary values, since unit conversions through exchange rates alter the ratio calculation",
      d: "Whether the analysis is conducted ex ante before project implementation or ex post after the project has been fully completed"
    },
    answer: "b",
    explanation: "The reader's example shows that treating a €10 million loss as a cost produces BCR = 30/10 = 3, while treating it as a negative benefit produces BCR = 40/20 = 2 — different results for the same underlying project. This accounting ambiguity is a key BCR limitation."
  },
  {
    id: "scba_30",
    module: "Social Cost-Benefit Analysis",
    topic: "Kaldor-Hicks Criterion",
    question: "The Kaldor-Hicks efficiency criterion holds that a policy is welfare-enhancing if:",
    options: {
      a: "Every single stakeholder affected by the policy receives a measurable and meaningful positive benefit, with absolutely no one experiencing any net welfare loss",
      b: "The total benefits to gainers are large enough that they could, in principle, compensate the losers and still be better off, even if compensation is not actually paid",
      c: "The government explicitly and fully redistributes all financial gains to all affected losers before the project begins its operational phase",
      d: "The project generates a strictly positive NPV under every plausible discount rate scenario that is systematically considered in the sensitivity analysis"
    },
    answer: "b",
    explanation: "Kaldor-Hicks is a relaxation of the strict Pareto criterion. It requires only that net benefits be positive (winners could compensate losers), not that compensation actually takes place — which is precisely its main practical limitation."
  },
  {
    id: "scba_31",
    module: "Social Cost-Benefit Analysis",
    topic: "Kaldor-Hicks Criterion",
    question: "What is the most important critical caveat about the Kaldor-Hicks criterion in applied SCBA?",
    options: {
      a: "It automatically and legally ensures that full compensation is paid to all those who are harmed by the project",
      b: "It removes the need to consider distributional or equity effects, making it appropriate only for technically complex projects",
      c: "In practice, compensation to losers is rarely implemented, creating a gap between theoretical efficiency and genuine fairness",
      d: "It formally forbids the inclusion of non-market intangible effects in the benefit-cost accounting framework"
    },
    answer: "c",
    explanation: "The reader explicitly identifies this as the central limitation: actual compensation is rarely given. Those who bear the costs — such as homeowners affected by airport noise — seldom receive the theoretical compensation that justifies the project under Kaldor-Hicks."
  },
  {
    id: "scba_32",
    module: "Social Cost-Benefit Analysis",
    topic: "Kaldor-Hicks Criterion",
    question: "How does the Pareto efficiency criterion differ from the Kaldor-Hicks criterion?",
    options: {
      a: "Pareto requires the project to produce NPV > 0 at every possible discount rate; Kaldor-Hicks requires only that BCR > 1",
      b: "Pareto requires that at least one person benefits and no one is made worse off; Kaldor-Hicks only requires that total gains exceed total losses",
      c: "Pareto explicitly includes all non-market goods and intangible values in its assessment; Kaldor-Hicks formally excludes all non-market impacts",
      d: "Pareto applies distributional equity weights to all project benefits to account for income differences; Kaldor-Hicks treats every euro of benefit as having equal social value"
    },
    answer: "b",
    explanation: "Pareto improvement is the strictest standard: it requires no losers. Kaldor-Hicks is more permissive: some losers are acceptable as long as the winners' gains are large enough to theoretically compensate them."
  },
  {
    id: "scba_33",
    module: "Social Cost-Benefit Analysis",
    topic: "Consumer Surplus and the Rule of Half",
    question: "Consumer surplus is defined as:",
    options: {
      a: "The total revenue earned by a service provider from all consumers paying the prevailing market price",
      b: "The difference between what consumers are willing to pay and what they actually pay",
      c: "The additional tax revenue generated by increased consumption following a price reduction by government",
      d: "The number of new consumers who are attracted to a market as a direct result of a price reduction"
    },
    answer: "b",
    explanation: "Consumer surplus is the welfare gain consumers receive from purchasing at a price below their maximum willingness to pay. It is the area between the demand curve and the market price line."
  },
  {
    id: "scba_34",
    module: "Social Cost-Benefit Analysis",
    topic: "Consumer Surplus and the Rule of Half",
    question: "The Rule of Half is used in SCBA to estimate:",
    options: {
      a: "The average total cost per beneficiary of a public project when benefits are evenly distributed across the entire affected population",
      b: "The welfare loss for existing users when a service price increases, calculated as half the price rise times the original pre-increase quantity",
      c: "The welfare gain for new users induced by a price reduction, approximated as half the product of the price change and the change in quantity",
      d: "The mandatory share of total project benefits that must formally be allocated back to the government as a return on its public investment"
    },
    answer: "c",
    explanation: "When a price falls and new users are attracted, their average benefit is approximated as half the price drop times the increase in demand: ½ × (P₀ − P₁) × (Q₁ − Q₀). This assumes new users are uniformly distributed between the old and new price along a linear demand curve."
  },
  {
    id: "scba_35",
    module: "Social Cost-Benefit Analysis",
    topic: "Consumer Surplus and the Rule of Half",
    question: "[CALCULATION] A bus fare drops from €3.00 to €2.50. Before the reduction, 8,000 people used the bus; afterwards, 10,000 do. Using the Rule of Half, what is the total welfare gain?",
    options: {
      a: "€5,000",
      b: "€8,000",
      c: "€4,000",
      d: "€4,500"
    },
    answer: "d",
    explanation: "Existing users gain: (3.00 − 2.50) × 8,000 = €4,000. New users gain (Rule of Half): ½ × (3.00 − 2.50) × (10,000 − 8,000) = ½ × 0.50 × 2,000 = €500. Total = €4,000 + €500 = €4,500."
  },
  {
    id: "scba_36",
    module: "Social Cost-Benefit Analysis",
    topic: "Consumer Surplus and the Rule of Half",
    question: "[CALCULATION] A metro fare is reduced from €2.00 to €1.50. Ridership increases from 12,000 to 15,000 trips. What is the total consumer surplus gain using the Rule of Half?",
    options: {
      a: "€6,000",
      b: "€6,750",
      c: "€7,500",
      d: "€3,750"
    },
    answer: "b",
    explanation: "Existing users: (2.00 − 1.50) × 12,000 = €6,000. New users (Rule of Half): ½ × 0.50 × (15,000 − 12,000) = ½ × 0.50 × 3,000 = €750. Total = €6,000 + €750 = €6,750."
  },
  {
    id: "scba_37",
    module: "Social Cost-Benefit Analysis",
    topic: "Consumer Surplus and the Rule of Half",
    question: "In the Rule of Half formula — (P₀ − P₁) × Q₀ + ½ × (P₀ − P₁) × (Q₁ − Q₀) — the first term represents:",
    options: {
      a: "The welfare gain for new users who are attracted to the service by the lower price and begin using it",
      b: "The welfare gain for existing users who benefit from paying a lower price on all their current trips",
      c: "The total government revenue loss resulting from the fare subsidy applied to all trips taken after the reduction",
      d: "The producer surplus gained by the transport operator from higher total ridership at the reduced fare level"
    },
    answer: "b",
    explanation: "The rectangular area (P₀ − P₁) × Q₀ represents the cost saving for the Q₀ existing users. Each of them now pays €(P₀ − P₁) less per trip, a direct welfare gain with no quantity adjustment needed."
  },
  {
    id: "scba_38",
    module: "Social Cost-Benefit Analysis",
    topic: "Direct, Indirect, and External Effects",
    question: "Direct effects in SCBA are best described as:",
    options: {
      a: "Any project impact that can be straightforwardly expressed and monetized in market price terms",
      b: "The immediate and intended impacts occurring in the primary market targeted by the intervention",
      c: "Effects that fall entirely outside the scope of all market transactions and have no observable price signal",
      d: "Impacts that arise in secondary markets through economic linkages to the policy's main target market"
    },
    answer: "b",
    explanation: "Direct effects occur where the intervention is intentionally focused — for example, reduced broadband prices and increased internet usage in the telecommunications market when a municipality builds a fibre-optic network."
  },
  {
    id: "scba_39",
    module: "Social Cost-Benefit Analysis",
    topic: "Direct, Indirect, and External Effects",
    question: "A city builds a new public transport line. Local businesses near stations report increased foot traffic and higher sales. This is an example of:",
    options: {
      a: "A direct effect, because it occurs within the same primary transportation market where the project intervention was originally made",
      b: "An external effect, because the businesses never paid for the transport line and never formally agreed to receive any benefit from it",
      c: "An indirect effect, because it occurs in a related market (retail) as a ripple consequence of the transport intervention",
      d: "A double-counting error, because the consumer surplus calculated from transport usage data already fully captures this retail market benefit"
    },
    answer: "c",
    explanation: "Indirect effects occur in secondary or related markets through economic linkages. The retail sales increase is not a direct transport outcome but a knock-on effect transmitted through changed accessibility and consumer behaviour."
  },
  {
    id: "scba_40",
    module: "Social Cost-Benefit Analysis",
    topic: "Direct, Indirect, and External Effects",
    question: "Which of the following is the best example of an external effect (externality) in SCBA?",
    options: {
      a: "Increased total fare revenue earned by the bus operator as a direct and intended result of a government-funded passenger ridership subsidy program",
      b: "Reduced travel time costs experienced daily by the regular commuters who directly use the newly constructed metro line to reach work",
      c: "Air pollution generated by a new road project, affecting the health of nearby residents who did not participate in the road investment decision",
      d: "Construction wages paid to the workers who build the highway, who subsequently circulate their earnings by spending them in nearby local businesses"
    },
    answer: "c",
    explanation: "An externality is an unintended cost or benefit imposed on third parties who are not directly involved in the transaction and whose welfare is not reflected in market prices. Air pollution from traffic is the textbook example of a negative externality."
  },
  {
    id: "scba_41",
    module: "Social Cost-Benefit Analysis",
    topic: "Direct, Indirect, and External Effects",
    question: "In a comprehensive SCBA, the most serious risk when accounting for indirect and external effects alongside direct effects is:",
    options: {
      a: "Applying a discount rate that is too low, thereby overweighting distant future benefits relative to near-term costs",
      b: "Double counting — recording the same underlying benefit more than once under different labels",
      c: "Failing to convert all future benefits and costs into their equivalent present-value terms using discounting",
      d: "Applying the Kaldor-Hicks criterion instead of the stricter Pareto efficiency standard to justify the project"
    },
    answer: "b",
    explanation: "Direct and indirect effects can overlap. For example, if property value increases (an indirect effect via housing markets) already reflect the value of improved internet access, counting consumer surplus from usage data separately would double-count the same benefit."
  },
  {
    id: "scba_42",
    module: "Social Cost-Benefit Analysis",
    topic: "Direct, Indirect, and External Effects",
    question: "Ride-sharing services begin competing with buses in a city, reducing public transport ridership by 15%. Within an SCBA of the city's bus network, this fall in bus demand is best classified as:",
    options: {
      a: "A direct effect that directly reduces the operational profitability and fare revenue of bus services",
      b: "An indirect effect occurring in the primary bus market through substitution from a related service",
      c: "An external cost that ride-sharing companies deliberately impose on bus passengers who lose service quality",
      d: "A direct external benefit for ride-sharing users that should be added as a positive item in the bus SCBA"
    },
    answer: "b",
    explanation: "Ride-sharing and public transport are substitute goods. The reduction in bus ridership is a substitution-driven indirect effect transmitted from the ride-sharing market into the public transport market — exactly the type of ripple effect described in Module 5."
  },
  {
    id: "scba_43",
    module: "Social Cost-Benefit Analysis",
    topic: "Sensitivity Analysis",
    question: "The primary purpose of sensitivity analysis in SCBA is to:",
    options: {
      a: "Eliminate all uncertainty from the analysis so that the NPV can be stated with complete certainty and precision",
      b: "Guarantee that the project will demonstrate a positive NPV under all conceivable conditions and input values",
      c: "Test how robust the conclusions are by examining how outcomes change when key assumptions or inputs are varied",
      d: "Calculate the exact mathematical probability that the project will be beneficial for all affected stakeholders"
    },
    answer: "c",
    explanation: "Sensitivity analysis does not eliminate uncertainty; it reveals which assumptions most strongly influence the outcome and whether the project's viability holds across a plausible range of inputs. This improves transparency and credibility without guaranteeing specific results."
  },
  {
    id: "scba_44",
    module: "Social Cost-Benefit Analysis",
    topic: "Sensitivity Analysis",
    question: "Partial sensitivity analysis differs from worst/best-case analysis in that partial sensitivity analysis:",
    options: {
      a: "Changes all uncertain inputs simultaneously in the most unfavourable direction to construct a worst-case scenario",
      b: "Assigns full probability distributions to each variable and runs thousands of Monte Carlo simulation iterations",
      c: "Varies one input at a time while holding all others constant, isolating the effect of each individual variable",
      d: "Uses only qualitative narrative descriptions rather than precise quantitative changes to uncertain parameters"
    },
    answer: "c",
    explanation: "Partial sensitivity analysis isolates the effect of each variable individually. Worst/best-case analysis sets all inputs simultaneously to their least or most favourable values, while Monte Carlo simulation samples from probability distributions for all variables at once."
  },
  {
    id: "scba_45",
    module: "Social Cost-Benefit Analysis",
    topic: "Sensitivity Analysis",
    question: "According to the reader, the three key components of a comprehensive sensitivity analysis in SCBA are:",
    options: {
      a: "Discounting, IRR analysis, and BCR calculation, which together test financial viability under different assumptions",
      b: "Narratives, sensitivity testing, and scenario construction",
      c: "Ex ante assessment, in medias res assessment, and ex post assessment conducted at different project lifecycle stages",
      d: "Direct effects, indirect effects, and external effects, which together form the complete categorization of impacts"
    },
    answer: "b",
    explanation: "Module 8 identifies narratives (qualitative framing of possible futures), sensitivity (identifying which variables matter most), and scenarios (coherent combinations of assumptions) as the three elements that together make sensitivity analysis analytically rigorous and communicatively effective."
  },
  {
    id: "scba_46",
    module: "Social Cost-Benefit Analysis",
    topic: "Sensitivity Analysis",
    question: "[CALCULATION] A project has an initial cost of €4,500 and generates annual net benefits of €1,100 for 5 years. Using sensitivity analysis with Excel's NPV() function, NPV at 3% ≈ €538, at 5% ≈ €262, at 7% ≈ €10, and at 9% ≈ −€221. At approximately which discount rate does the project become unviable?",
    options: {
      a: "Between 3% and 5%",
      b: "Between 5% and 7%",
      c: "Just above 7%",
      d: "Just above 9%"
    },
    answer: "c",
    explanation: "NPV is positive at 7% (≈€10) and negative at 9% (≈−€221). The project therefore crosses the viability threshold — i.e., reaches NPV = 0 (the IRR) — just above 7%. This illustrates how sensitivity analysis on the discount rate identifies a critical threshold."
  },
  {
    id: "scba_47",
    module: "Social Cost-Benefit Analysis",
    topic: "Sensitivity Analysis",
    question: "Monte Carlo simulation differs from partial sensitivity analysis primarily because it:",
    options: {
      a: "Can only be validly and reliably applied to investment projects with planned durations of fewer than ten years, due to problems of compounding forecast uncertainty",
      b: "Considers the combined uncertainty of multiple variables simultaneously by sampling from probability distributions, generating a distribution of NPV outcomes",
      c: "Systematically examines the net effect of changing exactly one uncertain variable at a time while holding all remaining variables fixed at their base-case values",
      d: "Requires absolutely no prior probability information whatsoever about uncertain inputs, making it uniquely applicable even under conditions of complete deep uncertainty"
    },
    answer: "b",
    explanation: "Monte Carlo assigns probability distributions to all uncertain inputs and runs thousands of iterations, each drawing random values. The output is a distribution of NPVs that shows the probability of positive outcomes and the range of plausible results — far richer than changing one variable at a time."
  },
  {
    id: "scba_48",
    module: "Social Cost-Benefit Analysis",
    topic: "Value of a Statistical Life (VSL)",
    question: "The Value of a Statistical Life (VSL) in SCBA represents:",
    options: {
      a: "The legal compensation amount that civil courts award in wrongful death lawsuits, calculated on the basis of the victim's projected lifetime earnings",
      b: "The monetary equivalent of the guaranteed certain saving of one specific named and identified individual's life",
      c: "The aggregate willingness to pay for a small reduction in mortality risk, scaled to represent the value of one statistical life",
      d: "The average total lifetime earnings calculated for a worker employed in a specific high-risk occupation such as construction or deep-sea fishing"
    },
    answer: "c",
    explanation: "VSL is derived from WTP for marginal risk reductions, not the value of a specific individual's life. For example, if 100,000 people each pay €100 to reduce their annual mortality risk by 1 in 100,000, the implied VSL = €100 / (1/100,000) = €10,000,000."
  },
  {
    id: "scba_49",
    module: "Social Cost-Benefit Analysis",
    topic: "Value of a Statistical Life (VSL)",
    question: "The formula for VSL is:",
    options: {
      a: "VSL = Risk Reduction / WTP, dividing the probability change by the monetary amount people are willing to pay",
      b: "VSL = WTP × Risk Reduction, multiplying willingness to pay by the probability change to get an aggregate value",
      c: "VSL = WTP / Risk Reduction",
      d: "VSL = WTP − Risk Reduction, subtracting the probability change from the willingness-to-pay estimate"
    },
    answer: "c",
    explanation: "VSL = WTP / Risk Reduction. If individuals are willing to pay €100 for a mortality risk reduction of 0.00001 (1 in 100,000), then VSL = €100 / 0.00001 = €10,000,000."
  },
  {
    id: "scba_50",
    module: "Social Cost-Benefit Analysis",
    topic: "Value of a Statistical Life (VSL)",
    question: "[CALCULATION] Workers at a factory face a baseline mortality risk of 4 per 100,000 per year. A safety improvement reduces this to 3 per 100,000 per year. Each worker is willing to pay €80 for this improvement. What is the VSL?",
    options: {
      a: "€4,000,000",
      b: "€8,000,000",
      c: "€10,000,000",
      d: "€2,000,000"
    },
    answer: "b",
    explanation: "Risk reduction = (4 − 3)/100,000 = 1/100,000 = 0.00001. VSL = WTP / Risk Reduction = €80 / 0.00001 = €8,000,000."
  },
  {
    id: "scba_51",
    module: "Social Cost-Benefit Analysis",
    topic: "Value of a Statistical Life (VSL)",
    question: "Which of the following is a stated limitation of VSL in SCBA?",
    options: {
      a: "VSL cannot legitimately be used to compare the cost-effectiveness of safety interventions across different policy sectors such as transport and healthcare",
      b: "VSL represents the monetary worth of a specific identified individual and therefore necessarily assigns fundamentally different values to different people",
      c: "VSL values can vary depending on income levels, cultural values, and how the survey is framed, making comparisons across contexts uncertain",
      d: "VSL can only be legitimately applied to traffic accident fatalities and cannot validly be extended to health screening or environmental mortality risks"
    },
    answer: "c",
    explanation: "VSL is context-specific. Dutch healthcare evaluations use approximately €5.6 million, flood defense uses €6.7 million, and traffic safety uses €7.2 million. Income levels, risk type, and survey framing all influence estimated WTP and hence VSL."
  },
  {
    id: "scba_52",
    module: "Social Cost-Benefit Analysis",
    topic: "Expected Value and Decision Trees",
    question: "The formula for Expected Value (EV) in SCBA is:",
    options: {
      a: "EV = Maximum possible benefit × the probability assigned to the single most likely scenario in the analysis",
      b: "EV = Σ pᵢ × (Bᵢ − Cᵢ), i.e. the probability-weighted sum of net benefits across all possible outcomes",
      c: "EV = Total undiscounted project benefits divided by the total number of discrete scenarios considered in the analysis",
      d: "EV = NPV × discount rate, which scales the net present value of a project by its required minimum rate of return"
    },
    answer: "b",
    explanation: "EV = Σ pᵢ(Bᵢ − Cᵢ), where each possible outcome i has probability pᵢ, benefits Bᵢ and costs Cᵢ. All probabilities must sum to 1 and the outcomes must be mutually exclusive and collectively exhaustive."
  },
  {
    id: "scba_53",
    module: "Social Cost-Benefit Analysis",
    topic: "Expected Value and Decision Trees",
    question: "[CALCULATION] A city is deciding whether to build a flood defense costing €20 million. If severe flooding occurs (probability 25%), damages without the defense are €100 million and with the defense are €10 million. If no flooding (probability 75%), damages are zero either way. What is the expected cost of building the defense?",
    options: {
      a: "€30 million",
      b: "€22.5 million",
      c: "€25 million",
      d: "€20 million"
    },
    answer: "b",
    explanation: "Build defense: EV = 0.25 × (€20M + €10M) + 0.75 × €20M = 0.25 × €30M + 0.75 × €20M = €7.5M + €15M = €22.5M. This matches the reader's flood defense example, where building costs less in expectation (€22.5M) than not building (€25M)."
  },
  {
    id: "scba_54",
    module: "Social Cost-Benefit Analysis",
    topic: "Expected Value and Decision Trees",
    question: "In decision-tree analysis, a \"chance node\" (typically represented as a circle) signifies:",
    options: {
      a: "A point in the tree where the decision-maker must actively and deliberately choose between two or more available strategic policy alternatives",
      b: "A point where an uncertain external event occurs, with branches representing different possible outcomes and their probabilities",
      c: "The final terminal outcome value that is recorded at the very end of a complete decision pathway through the entire tree structure",
      d: "A fixed sunk cost that is certain to be incurred regardless of which particular decision branch the analyst or decision-maker ultimately selects"
    },
    answer: "b",
    explanation: "Decision trees use squares for decision nodes (choices) and circles for chance nodes (uncertain events with assigned probabilities). Terminal nodes show the final net benefit or cost of each pathway."
  },
  {
    id: "scba_55",
    module: "Social Cost-Benefit Analysis",
    topic: "Expected Value and Decision Trees",
    question: "Expected value analysis assumes risk neutrality. What does this mean for a risk-averse decision-maker?",
    options: {
      a: "They will always mechanically select the option with the highest expected value, completely regardless of how large the outcome variance is",
      b: "They may prefer a project with a lower EV but less variance, because they place extra weight on avoiding worst-case outcomes",
      c: "They will automatically reject any project that involves any element of uncertainty, even if its expected value is strongly and clearly positive",
      d: "They should substitute a higher discount rate in place of EV analysis in order to implicitly penalize all uncertain future cash flows"
    },
    answer: "b",
    explanation: "Risk neutrality means indifference between a certain outcome and a gamble with the same EV. A risk-averse decision-maker values certainty — they may sacrifice some expected value to avoid the possibility of very bad outcomes, making EV alone potentially misleading."
  },
  {
    id: "scba_56",
    module: "Social Cost-Benefit Analysis",
    topic: "Expected Value and Decision Trees",
    question: "What distinguishes \"risk\" from \"uncertainty\" in the context of SCBA?",
    options: {
      a: "Risk involves large potential monetary losses that exceed a significance threshold; uncertainty involves only minor and inconsequential potential losses",
      b: "Risk has known possible outcomes with measurable probabilities; uncertainty exists when outcomes or their probabilities cannot be reliably estimated",
      c: "Risk applies exclusively to environmental and public health projects; uncertainty applies only to private financial investment projects",
      d: "Risk is formally handled through IRR analysis in project appraisal, while deep uncertainty is separately handled through NPV sensitivity testing"
    },
    answer: "b",
    explanation: "The distinction is epistemological. With risk, we can assign probabilities (like a coin toss or actuarial mortality rates). With uncertainty, the range of outcomes or their likelihoods are genuinely unknown, as with novel technologies or unprecedented events like pandemics."
  },
  {
    id: "scba_57",
    module: "Social Cost-Benefit Analysis",
    topic: "Distributional Weights",
    question: "In SCBA, distributional weights are applied to account for:",
    options: {
      a: "The time value of money as it differs systematically and significantly between high-income and low-income groups across society",
      b: "The diminishing marginal utility of income, so that a euro of benefit is worth more to a low-income person than to a high-income person",
      c: "Differences in the frequency and intensity with which various stakeholder groups use and depend on public transportation infrastructure",
      d: "The additional administrative overhead costs associated with redistributing project benefits to disadvantaged groups through formal transfer payments"
    },
    answer: "b",
    explanation: "Distributional weighting is grounded in the economic principle of diminishing marginal utility: as income increases, each additional euro generates less additional well-being. Giving higher weights to benefits for lower-income groups makes SCBA more sensitive to equity concerns."
  },
  {
    id: "scba_58",
    module: "Social Cost-Benefit Analysis",
    topic: "Distributional Weights",
    question: "The distributional weight formula is wᵢ = (ȳ / yᵢ)^η. What does η (eta) represent?",
    options: {
      a: "The project's applicable social discount rate, reflecting society's time preference for present over future consumption",
      b: "The absolute income level of group i, determining how far they deviate from the national average income",
      c: "The elasticity of marginal utility of income, reflecting the strength of concern for income inequality",
      d: "The total number of distinct income groups included in the distributional weighting analysis"
    },
    answer: "c",
    explanation: "η captures how rapidly marginal utility declines as income rises. A higher η means greater concern about inequality — benefits to low-income groups receive substantially higher weights. The reader notes η typically ranges from 0.5 to 2.0."
  },
  {
    id: "scba_59",
    module: "Social Cost-Benefit Analysis",
    topic: "Distributional Weights",
    question: "[CALCULATION] Average national income is €40,000. A project benefits an affluent group with income €80,000. Using η = 1, what is the distributional weight for this group?",
    options: {
      a: "2.0",
      b: "1.0",
      c: "0.5",
      d: "0.25"
    },
    answer: "c",
    explanation: "w = (ȳ / yᵢ)^η = (40,000 / 80,000)^1 = 0.5. The affluent group's benefits are weighted at only 0.5, meaning each euro of benefit they receive counts as only half a euro in the social welfare calculation."
  },
  {
    id: "scba_60",
    module: "Social Cost-Benefit Analysis",
    topic: "Distributional Weights",
    question: "Two projects both have an unweighted NPV of €100,000. Project A benefits a group with income €80,000 (weight = 0.5); Project B benefits a group with income €20,000 (weight = 2.0) (using η = 1, average income = €40,000). After applying distributional weights, which project is preferred?",
    options: {
      a: "Project A, because it has the same unweighted NPV as Project B and serves a larger and wealthier population",
      b: "Both are equally preferred because their unweighted NPVs are identical, making the distributional weights irrelevant",
      c: "Project B, because its weighted NPV is €200,000 compared to Project A's €50,000",
      d: "Neither project can be evaluated using distributional weights without also knowing the Benefit-Cost Ratio of each"
    },
    answer: "c",
    explanation: "Weighted NPV(A) = 100,000 × 0.5 = €50,000. Weighted NPV(B) = 100,000 × 2.0 = €200,000. Project B, which benefits the lower-income group, scores four times higher after equity weighting, making it strongly preferred from a social equity perspective."
  },
  {
    id: "scba_61",
    module: "Social Cost-Benefit Analysis",
    topic: "Mixed / Integration Questions",
    question: "A government analyst is evaluating a highway expansion. Construction costs are €500 million; benefits from reduced travel time are €400 million; increased fuel tax revenue is €50 million; increased CO₂ emissions impose a social cost of €80 million. What is the Net Social Benefit?",
    options: {
      a: "−€130 million",
      b: "+€130 million",
      c: "−€30 million",
      d: "+€50 million"
    },
    answer: "a",
    explanation: "Benefits = €400M (travel time savings) + €50M (fuel tax revenue) = €450M. Costs = €500M (construction) + €80M (CO₂ damage) = €580M. NSB = 450 − 580 = −€130 million. The project should be rejected."
  },
  {
    id: "scba_62",
    module: "Social Cost-Benefit Analysis",
    topic: "Mixed / Integration Questions",
    question: "When Excel's NPV() function is used with Year 0 included inside the cell range, the result will be:",
    options: {
      a: "Correct, because Excel automatically and correctly recognises Year 0 cash flows as undiscounted present-value items",
      b: "Incorrect, because Excel will discount the Year 0 value by 1/(1+r)^1, understating the true cost",
      c: "Correct only if the applied discount rate exceeds 5%, above which the distortion becomes negligibly small",
      d: "Incorrect, because Excel will double-count the Year 0 value by applying it twice in the discounting calculation"
    },
    answer: "b",
    explanation: "Excel's NPV() treats the first value in the range as occurring at period 1, not period 0. Including the Year 0 investment inside the range means Excel discounts it by 1/(1+r), treating it as if it occurs one year later — which understates the cost and overstates the NPV."
  },
  {
    id: "scba_63",
    module: "Social Cost-Benefit Analysis",
    topic: "Mixed / Integration Questions",
    question: "Which combination of indicators would give the most complete picture when deciding between two mutually exclusive public investment projects?",
    options: {
      a: "BCR alone, because it is expressed as a simple and intuitive ratio that is straightforward to communicate clearly and accessibly to non-technical audiences",
      b: "IRR alone, because it conveys the project's percentage rate of return entirely and cleanly independently of the absolute monetary scale of the project",
      c: "NPV as the primary decision criterion, supplemented by IRR for rate-of-return communication and BCR for value-for-money assessment, alongside sensitivity analysis",
      d: "Expected Value alone, because it systematically and comprehensively incorporates all sources of probabilistic uncertainty about possible future project outcomes"
    },
    answer: "c",
    explanation: "No single indicator is sufficient. NPV is the primary tool for maximising social welfare; IRR helps stakeholders understand returns; BCR communicates efficiency. Sensitivity analysis tests robustness. Using them together, while being aware of each metric's limitations, leads to the most informed decisions."
  }
];
