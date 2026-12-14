# UNIT 4 — Food Engineering and Packaging

**5 Marks Questions**

## Q84. [5 Marks]

### Question

What is modified/controlled atmospheric storage of foods.

### Answer

Atmospheric storage preserves food by modifying the gaseous environment surrounding it.

**Controlled atmosphere storage (CAS):**

- Oxygen and carbon dioxide concentrations are continuously monitored and regulated.
- Gas composition is maintained at predetermined levels.
- Commonly used for long-term storage of apples and other fruits.

**Modified atmosphere storage (MAS):**

- The initial atmospheric composition is altered.
- Gas concentrations may subsequently change due to respiration and gas exchange.
- Commonly used for fresh vegetables and packaged foods.

**Advantages:**

- Reduces respiration and ripening.
- Delays microbial spoilage.
- Extends shelf life.
- Maintains colour, texture and freshness.

**Reference:** Food Science Unit IV, slides 34–35; Campbell-Platt, PDF pp. 280–281, 306.

---

**8 Marks Questions**

## Q85. [8 Marks]

### Question

Discuss about general processes for canning of food.

### Answer

Canning preserves food by hermetically sealing it in suitable containers and applying a validated thermal treatment.

**Process flowchart:**

```text
Selection and grading
         ↓
Washing and preparation
         ↓
Blanching, where required
         ↓
Filling into containers
         ↓
Exhausting / air removal
         ↓
Hermetic sealing
         ↓
Thermal processing
         ↓
Cooling
         ↓
Inspection and storage
```

**Major operations:**

- **Preparation:** Removes damaged portions and impurities.
- **Blanching:** Inactivates enzymes and removes trapped gases.
- **Filling:** Food and suitable packing medium are added with adequate headspace.
- **Exhausting:** Reduces trapped air and oxygen.
- **Sealing:** Prevents microbial recontamination.
- **Thermal processing:** Achieves the required microbial destruction.
- **Cooling:** Prevents excessive cooking.
- **Inspection:** Detects container defects, leakage and seal failure.

Applications include canned fruits, vegetables, fish, meat and soups.

**Reference:** Campbell-Platt, PDF pp. 249–251; supplementary standard canning operations.

---

**10 Marks Questions**

## Q86. [10 Marks]

### Question

Explain feedback control system with a block diagram.

### Answer

A **feedback control system** automatically regulates a process variable by comparing its measured value with the desired setpoint and correcting the deviation.

![Feedback control system](figures/q86.svg)

**Components:**

- **Setpoint:** Desired value of the process variable.
- **Sensor:** Measures the actual process variable.
- **Comparator:** Calculates error.
- **Controller:** Determines corrective action.
- **Control element:** Adjusts the manipulated variable.
- **Process:** Produces the controlled output.

$$
e(t)=r(t)-y(t)
$$

Where $r(t)$ is the setpoint and $y(t)$ is the measured output.

**Example: Temperature control in a food-heating tank**

1. A temperature sensor measures food temperature.
2. The controller compares it with the setpoint.
3. If the temperature is low, the steam valve opens further.
4. If the temperature is high, the valve closes partially.
5. The cycle repeats to maintain the required temperature.

**Advantages:** Improved product consistency, reduced manual intervention and automatic disturbance correction.

**Reference:** Food Science Unit IV, slides 9–15.

---

## Q87. [10 Marks]

### Question

Write short notes on: i) Interaction between packaging materials and food ii) Modified atmosphere packaging.

### Answer

**i) Interaction between packaging materials and food**

Food and packaging may interact through chemical reactions and mass transfer.

| Interaction | Description |
|---|---|
| Corrosion | Food acids and salts react with metallic packaging |
| Migration | Packaging constituents transfer into food |
| Scalping | Packaging absorbs food aroma or flavour compounds |
| Permeation | Oxygen, moisture and gases pass through packaging |
| Chemical interaction | Packaging and food constituents react, affecting quality |

These interactions can cause flavour changes, contamination, discolouration and reduced shelf life.

**Control:** Use suitable food-contact materials, protective coatings, appropriate barrier properties and compatible storage conditions.

**ii) Modified atmosphere packaging (MAP)**

MAP encloses food within a package containing an altered gaseous atmosphere.

**Common gases:**

- **Carbon dioxide:** Inhibits many spoilage microorganisms.
- **Nitrogen:** Inert filler gas that displaces oxygen.
- **Oxygen:** Maintained or adjusted according to product requirements.

**Methods:**

- Active modification by gas flushing.
- Passive modification through food respiration and film permeability.

**Advantages:** Delays spoilage, maintains freshness and extends shelf life.

**Limitations:** Requires suitable packaging, product-specific gas composition and appropriate temperature control.

**Reference:** Food Science Unit IV, slides 32–35; Campbell-Platt, PDF pp. 305–306.

---

## Q88. [10 Marks]

### Question

What are the various modes of process control employed in the food industry? Explain.

### Answer

Process control involves manipulating processing variables to maintain desired product characteristics.

The major control modes are:

| Control mode | Working principle |
|---|---|
| On–off | Controller switches fully on or off according to the setpoint |
| Proportional (P) | Corrective action is proportional to present error |
| Proportional–Integral (PI) | Combines present error with accumulated error |
| Proportional–Integral–Derivative (PID) | Combines present, accumulated and rate of change of error |

**1. On–off control**

Simple switching control, commonly used in refrigeration thermostats.

**2. Proportional control**

$$
u(t)=K_pe(t)
$$

Provides smooth correction but may leave steady-state error.

**3. Proportional–Integral control**

$$
u(t)=K_pe(t)+K_i\int_0^t e(\tau)d\tau
$$

Integral action helps eliminate steady-state error.

**4. PID control**

$$
u(t)=K_pe(t)+K_i\int_0^t e(\tau)d\tau
+K_d\frac{de(t)}{dt}
$$

Derivative action responds to the rate of error change and may improve transient response.

Here $K_p,K_i,K_d$ are controller gains.

**Applications:** Temperature, pressure, flow rate, liquid level, pH and moisture control in food-processing operations.

**Reference:** Food Science Unit IV, slides 9–15; supplementary standard controller equations.

---

## Q89. [10 Marks]

### Question

Why are the materials used in the construction of food processing equipment crucial for ensuring hygienic food processing? Explain in detail.

### Answer

Construction materials directly influence food safety, contamination control, equipment durability and cleaning efficiency.

**Requirements of hygienic construction materials:**

1. **Non-toxic:** Must not release harmful substances into food.
2. **Corrosion-resistant:** Must withstand food acids, salts and cleaning chemicals.
3. **Chemically inert:** Should not react with food constituents.
4. **Smooth and non-porous:** Prevents accumulation of food residues.
5. **Non-absorbent:** Prevents moisture absorption and microbial harbourage.
6. **Mechanical strength:** Withstands operating pressure and mechanical loads.
7. **Thermal resistance:** Withstands processing and sanitation temperatures.
8. **Cleanability:** Allows effective cleaning and sanitization.
9. **Suitable joints and seals:** Prevent leakage and microbial accumulation.
10. **Durability:** Maintains hygienic properties throughout service life.

**Common materials:**

| Material | Application |
|---|---|
| Stainless steel | Tanks, pipes, heat exchangers |
| Food-grade plastics | Conveyors, containers |
| Food-grade elastomers | Gaskets and seals |
| Glass | Inspection windows and containers |

Stainless steel is widely used because of its strength, corrosion resistance and ease of cleaning. Hygienic design must also avoid inaccessible areas, cracks and dead spaces.

**Reference:** Food Science Unit IV, slides 3–8.

---

## Q90. [10 Marks]

### Question

Explain the different design aspects to be considered for handling and storing liquid foods.

### Answer

Liquid-food storage equipment must maintain product quality and prevent contamination.

![Liquid-food storage equipment](figures/q90.svg)

**Design considerations:**

- Appropriate tank capacity based on production requirements.
- Smooth stainless-steel food-contact surfaces.
- Insulation to maintain storage temperature.
- Gentle agitation to prevent separation and sedimentation.
- Sloped tank bottom for complete drainage.
- Sanitary inlet, outlet and vent connections.
- Level sensors to prevent overflow and protect agitators.
- Temperature monitoring and control.
- Clean-in-place (CIP) arrangements.
- Hygienic seals and prevention of dead spaces.
- Suitable pumps and pipelines for liquid transfer.

Example: Raw milk tanks use insulated construction and gentle agitation to minimize cream separation.

**Reference:** Food Science Unit IV, slides 16–17.

---

## Q91. [10 Marks]

### Question

What are the requirements of packaging materials? Explain.

### Answer

Food packaging materials must protect food throughout storage, transportation and distribution.

**Major requirements:**

| Requirement | Importance |
|---|---|
| Containment | Holds the product without leakage |
| Mechanical protection | Prevents crushing, vibration and impact damage |
| Moisture barrier | Controls moisture gain or loss |
| Gas barrier | Restricts unwanted oxygen and gas exchange |
| Microbial protection | Prevents external contamination |
| Chemical compatibility | Prevents harmful migration and reactions |
| Thermal resistance | Withstands processing and storage temperatures |
| Sealability | Maintains package integrity |
| Convenience | Facilitates handling, opening and storage |
| Communication | Displays product information and instructions |
| Economic suitability | Balances material cost and protection |
| Environmental suitability | Supports waste reduction and appropriate recycling |

**Common packaging materials:** Glass, metals, paper, paperboard, plastics and multilayer laminates.

Selection depends on food characteristics, processing conditions, required shelf life and distribution requirements.

**Reference:** Food Science Unit IV, slides 25–31.

---

## Q92. [10 Marks]

### Question

Explain the principle and process of modified atmospheric storage of foods.

### Answer

Modified atmosphere storage preserves food by altering oxygen, carbon dioxide and nitrogen concentrations surrounding the product.

**Principle:**

- Reduced oxygen slows respiration and oxidative reactions.
- Increased carbon dioxide can inhibit many spoilage microorganisms.
- Nitrogen displaces oxygen and acts as an inert filler gas.
- Product-specific gas composition delays deterioration.

**Process:**

```text
Food selection and preparation
              ↓
           Precooling
              ↓
Placement in suitable package or chamber
              ↓
       Atmosphere modification
              ↓
             Sealing
              ↓
       Controlled-temperature storage
              ↓
         Quality monitoring
```

**Types:**

1. **Active modification:** Air is replaced with a selected gas mixture.
2. **Passive modification:** Respiration and gas exchange through packaging establish the atmosphere.

**Factors affecting effectiveness:**

- Food respiration rate.
- Packaging permeability.
- Gas composition.
- Temperature and humidity.
- Initial microbial load.

**Advantages:** Reduced respiration, delayed ripening, maintained freshness and extended shelf life.

**Limitations:** Unsuitable gas mixtures can cause anaerobic respiration, tissue injury or microbial safety problems. MAP does not replace refrigeration where required.

**Reference:** Food Science Unit IV, slides 34–35; Campbell-Platt, PDF pp. 280–281, 306.

---

## Q93. [10 Marks]

### Question

Explain the detailed process of canning and discuss its applications.

### Answer

Canning is a thermal preservation technique in which food is hermetically sealed and heat processed to achieve the required microbial stability.

**Detailed process:**

1. **Selection:** Choose suitable, fresh raw materials.
2. **Sorting and grading:** Remove defective products.
3. **Washing:** Remove dirt and contaminants.
4. **Preparation:** Peeling, trimming and cutting.
5. **Blanching:** Inactivate enzymes and remove trapped gases where required.
6. **Filling:** Add food and suitable syrup, brine or other packing medium.
7. **Exhausting:** Remove excess trapped air.
8. **Sealing:** Hermetically seal containers.
9. **Thermal processing:** Apply validated time–temperature treatment.
10. **Cooling:** Rapidly remove excess heat.
11. **Inspection:** Check seams, container integrity and defects.
12. **Labelling and storage:** Identify batches and maintain appropriate storage conditions.

**Applications:**

| Product | Examples |
|---|---|
| Fruits | Pineapple, peaches |
| Vegetables | Peas, beans |
| Meat | Chicken, processed meat |
| Seafood | Tuna, sardines |
| Prepared foods | Soups, sauces |

**Advantages:** Long shelf life, convenience, reduced spoilage and year-round availability.

Low-acid canned foods require particular attention to control of heat-resistant bacterial spores.

**Reference:** Campbell-Platt, PDF pp. 248–251; supplementary standard canning operations.

---

## Q94. [10 Marks]

### Question

Discuss the process of food respiration and its biochemical basis. Explain its importance in post-harvest storage and handling of perishable foods.

### Answer

Respiration is the biochemical process by which living plant tissues oxidize stored organic substances to obtain energy.

**Aerobic respiration:**

$$
C_6H_{12}O_6+6O_2
\rightarrow6CO_2+6H_2O+\text{Energy}
$$

**Biochemical stages:**

1. **Glycolysis:** Glucose is converted into pyruvate.
2. **Citric acid cycle:** Organic substrates are oxidized, releasing carbon dioxide.
3. **Electron transport chain:** Oxygen acts as the terminal electron acceptor, enabling ATP production.

Under oxygen-deficient conditions, fermentation may occur, producing ethanol and undesirable flavours.

**Importance in post-harvest storage:**

- Respiration continues after harvesting.
- Consumes sugars and other stored nutrients.
- Generates heat that increases refrigeration load.
- Accelerates ripening and senescence.
- Influences texture, flavour and nutritional quality.
- Determines storage life.

**Factors affecting respiration:**

- Temperature.
- Oxygen and carbon dioxide concentrations.
- Commodity type and maturity.
- Mechanical damage.
- Ethylene exposure in sensitive produce.

**Control methods:** Precooling, refrigeration, controlled atmosphere storage, suitable packaging and careful handling.

**Reference:** Campbell-Platt, PDF pp. 278–281; supplementary biochemical explanation of respiration.

---

## Q95. [10 Marks]

### Question

Compare and contrast Controlled atmospheric packaging and Modified atmospheric packaging.

### Answer

Both techniques extend food shelf life by altering the gaseous environment.

| Parameter | Controlled atmosphere (CA) | Modified atmosphere packaging (MAP) |
|---|---|---|
| Principle | Gas composition is actively maintained | Initial gas composition is modified |
| Monitoring | Continuous or periodic monitoring | Usually no continuous active regulation |
| Gas concentration | Maintained near predetermined values | May change during storage |
| Equipment | Sensors, gas regulation and sealed chambers | Packaging films and gas-flushing equipment |
| Control | High degree of atmospheric control | Depends on initial gas mixture and permeability |
| Cost | Higher installation and control cost | Generally lower for individual packages |
| Application scale | Commonly bulk storage and controlled transport | Individual retail packages |
| Storage period | Often suitable for long-term storage | Generally shorter product-specific storage |
| Examples | Apples and pears | Meat, salads and fresh-cut vegetables |

**Similarities:**

- Reduce undesirable respiration or oxidation.
- Delay spoilage.
- Extend shelf life.
- Require appropriate temperature and gas composition.

Controlled atmosphere technology is most commonly implemented as a storage system, whereas MAP is commonly implemented at the individual package level.

**Reference:** Food Science Unit IV, slides 34–35; Campbell-Platt, PDF pp. 280–281, 306.

---
