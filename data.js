const experimentCategories = [
  { name: 'All', icon: '🌌', count: 11 },
  { name: 'Mechanics', icon: '⚙️', count: 4 },
  { name: 'Measurement', icon: '📏', count: 2 },
  { name: 'Electricity', icon: '⚡', count: 2 },
  { name: 'Waves & Sound', icon: '🌊', count: 1 },
  { name: 'Optics', icon: '🔭', count: 1 },
];

const experiments = [
  {
    id: 'simple-pendulum',
    name: 'Simple Pendulum',
    category: 'Mechanics',
    icon: '⏳',
    color: 'from-blue-500 to-cyan-500',
    difficulty: 'Beginner',
    duration: '15 mins',
    description: 'Determine the acceleration due to gravity (g) using a simple pendulum and plot the L-T² graph.',
    objectives: [
      'Understand the relationship between the length of a pendulum and its time period.',
      'Calculate the acceleration due to gravity (g) in the laboratory.',
      'Learn how to plot and interpret an L vs T² graph.'
    ],
    apparatus: ['Metallic Bob', 'Inextensible String', 'Split Cork', 'Retort Stand', 'Digital Stopwatch', 'Meter Scale'],
    formula: 'T = 2π √(L/g)',
    formulaDescription: 'Where T is time period, L is effective length, and g is acceleration due to gravity.',
    procedure: [
      'Measure the radius (r) of the bob using a vernier caliper.',
      'Set up the pendulum with a specific string length (l). Effective length L = l + r.',
      'Displace the bob by a small angle (less than 15 degrees) and release it.',
      'Use the stopwatch to record the time taken for 20 oscillations.',
      'Calculate the time period (T) for one oscillation.',
      'Repeat the experiment for different lengths and plot L vs T² graph.'
    ]
  },
  {
    id: 'projectile-motion',
    name: 'Projectile Motion',
    category: 'Mechanics',
    icon: '🚀',
    color: 'from-orange-500 to-red-500',
    difficulty: 'Intermediate',
    duration: '20 mins',
    description: 'Analyze the parabolic trajectory of a projectile and determine its range, max height, and time of flight.',
    objectives: [
      'Observe the independence of horizontal and vertical motions.',
      'Calculate theoretical range and compare it with experimental results.',
      'Understand the effect of launch angle and initial velocity on the trajectory.'
    ],
    apparatus: ['Spring Launcher', 'Steel Ball', 'Digital Angle Gauge', 'Measuring Tape', 'Carbon Paper'],
    formula: 'R = (v₀² sin 2θ) / g',
    formulaDescription: 'Where R is horizontal range, v₀ is initial velocity, θ is launch angle, and g is gravity.',
    procedure: [
      'Set the launcher to a specific angle (e.g., 30°).',
      'Select the initial velocity (spring tension).',
      'Launch the ball and record the distance where it lands (Range).',
      'Repeat for different angles (15°, 45°, 60°, 75°).',
      'Observe that maximum range occurs at 45°.'
    ]
  },
  {
    id: 'free-fall',
    name: 'Free Fall Analysis',
    category: 'Mechanics',
    icon: '☄️',
    color: 'from-slate-400 to-gray-600',
    difficulty: 'Beginner',
    duration: '10 mins',
    description: 'Study the motion of a freely falling body and verify the equations of motion under gravity.',
    objectives: [
      'Verify that acceleration is constant during free fall.',
      'Calculate the value of acceleration due to gravity (g).',
      'Observe the effect of air resistance by toggling a vacuum chamber.'
    ],
    apparatus: ['Drop Tower', 'Electromagnet Release', 'Photogate Sensors', 'Digital Timer'],
    formula: 's = ut + ½gt²',
    formulaDescription: 'Where s is displacement, u is initial velocity (0), t is time, and g is gravity.',
    procedure: [
      'Set the drop height using the adjustable slider.',
      'Ensure the vacuum mode is enabled for ideal free fall.',
      'Release the ball and record the time taken to hit the ground.',
      'Repeat for various heights.',
      'Plot a graph of height (s) vs time squared (t²).'
    ]
  },
  {
    id: 'vernier-caliper',
    name: 'Vernier Caliper',
    category: 'Measurement',
    icon: '📏',
    color: 'from-emerald-500 to-teal-500',
    difficulty: 'Beginner',
    duration: '15 mins',
    description: 'Measure the diameter of a small spherical/cylindrical body using a Vernier Caliper.',
    objectives: [
      'Learn how to calculate the least count of a vernier caliper.',
      'Identify and correct zero errors.',
      'Accurately measure the dimensions of given objects.'
    ],
    apparatus: ['Vernier Caliper', 'Spherical Bob', 'Cylindrical Block'],
    formula: 'Reading = MSR + (VSD × LC)',
    formulaDescription: 'MSR: Main Scale Reading, VSD: Vernier Scale Division coinciding, LC: Least Count.',
    procedure: [
      'Calculate the Least Count (LC) of the caliper.',
      'Check for any zero error by closing the jaws completely.',
      'Place the object between the lower jaws and grip gently.',
      'Note the Main Scale Reading (MSR) just before the zero of the vernier scale.',
      'Find the Vernier Scale Division (VSD) that perfectly coincides with a main scale line.',
      'Calculate total reading and apply zero error correction if needed.'
    ]
  },
  {
    id: 'meter-bridge',
    name: 'Meter Bridge',
    category: 'Electricity',
    icon: '⚡',
    color: 'from-yellow-400 to-orange-500',
    difficulty: 'Intermediate',
    duration: '25 mins',
    description: 'Find the resistance of a given wire using a meter bridge based on Wheatstone bridge principle.',
    objectives: [
      'Understand the principle of a balanced Wheatstone bridge.',
      'Determine the unknown resistance of a wire.',
      'Calculate the specific resistance (resistivity) of the material.'
    ],
    apparatus: ['Meter Bridge', 'Galvanometer', 'Resistance Box', 'Jockey', 'Unknown Resistance Wire', 'Battery Eliminator'],
    formula: 'X = R × L / (100 - L)',
    formulaDescription: 'Where X is unknown resistance, R is known resistance, L is balance length from zero end.',
    procedure: [
      'Connect the circuit: known resistance in left gap, unknown in right gap.',
      'Introduce a suitable resistance (R) from the resistance box.',
      'Slide the jockey along the wire to find the null point (zero deflection in galvanometer).',
      'Record the balance length (L) from the zero end.',
      'Calculate the unknown resistance X using the formula.',
      'Repeat with different values of R.'
    ]
  },
  {
    id: 'torsional-pendulum',
    name: 'Torsional Pendulum',
    category: 'Mechanics',
    icon: '🔄',
    color: 'from-purple-500 to-pink-500',
    difficulty: 'Intermediate',
    duration: '20 mins',
    description: 'Determine the moment of inertia of a regular body and the rigidity modulus of the suspension wire.',
    objectives: [
      'Understand the concept of torsional oscillations.',
      'Calculate the restoring couple per unit twist (C).',
      'Determine the moment of inertia of a disc or cylinder.'
    ],
    apparatus: ['Torsional Pendulum', 'Stopwatch', 'Vernier Caliper', 'Screw Gauge', 'Meter Scale'],
    formula: 'T = 2π √(I/C)',
    formulaDescription: 'Where T is period, I is moment of inertia, and C is torsional constant.',
    procedure: [
      'Measure the radius and mass of the suspended disc.',
      'Twist the disc by a small angle and release it to start torsional oscillations.',
      'Record the time for 10 oscillations using the stopwatch.',
      'Calculate the time period (T).',
      'Use the formula to find the rigidity modulus or moment of inertia.'
    ]
  }
];
