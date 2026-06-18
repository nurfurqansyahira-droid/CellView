import { CellItem, MicroscopeImage, MicroscopeVideo, MicroscopeType, AnnotationPoint } from '../types';

export const CELLS_DATA: CellItem[] = [
  {
    id: 'neuron',
    name: 'Neuron (Motor Neuron)',
    category: 'cell_type',
    description: 'Highly specialized, electrically excitable cells that process and transmit signals throughout the nervous system. Characterized by a large soma (cell body), dendrites for receiving signals, and a single long axon for propagating action potentials.',
    function: 'Transmission of electrochemical nerve impulses, synaptic transmission, sensory integration, and motor control.',
    size: 'Cell body is 10–50 µm; axon can span from 100 µm up to 1 meter in length.',
    location: 'Central nervous system (brain, spinal cord) and peripheral nerve bundles.'
  },
  {
    id: 'red-blood-cell',
    name: 'Red Blood Cell (Erythrocyte)',
    category: 'cell_type',
    description: 'Anucleate, biconcave disc-shaped cells packed with hemoglobin. Due to the lack of a nucleus and organelles, erythrocytes have optimized space for efficient gas diffusion and flexibility to squeeze through fine capillary beds.',
    function: 'Transport of oxygen from lungs to systemic tissues, and retro-transport of carbon dioxide.',
    size: '6.0–8.0 µm in diameter; 2.0 µm thickness at the rim.',
    location: 'Sparing circulation throughout the cardiovascular blood vessel networks.'
  },
  {
    id: 'macrophage',
    name: 'White Blood Cell (Macrophage)',
    category: 'cell_type',
    description: 'A critical sentinel cell of the innate immune system. Macrophages are highly motile, amoeboid phagocytes that crawl through tissues to engulf cellular debris, pathogens, and foreign microbes.',
    function: 'Phagocytosis, antigen presentation to helper T-cells, cytokine secretion, and tissue remodeling.',
    size: '10–30 µm in diameter depending on maturity level.',
    location: 'Spleen, lymph nodes, lungs, liver (Kupffer cells), connective tissues, and blood vessels.'
  },
  {
    id: 'mitochondria',
    name: 'Mitochondrion (Organelle)',
    category: 'organelle',
    description: 'Double-membrane-bound energy producing structures found in almost all eukaryotic cells. Possess their own circular mitochondrial DNA (mtDNA) and replicate independently via binary fission.',
    function: 'Site of the Citric Acid Cycle (Krebs Cycle) and oxidative phosphorylation, generating ATP (energy currency). Also participates in apoptosis signaling and calcium homeostasis.',
    size: '0.5–1.0 µm in width; up to 7.0 µm in length.',
    location: 'Cytoplasm of eukaryotic cells, elevated density in high energy-demand sites like muscles and axons.'
  },
  {
    id: 'cancer-cell',
    name: 'Cancer Cell (HeLa / Carcinoma)',
    category: 'cell_type',
    description: 'Malignant, uncontrollably proliferating cells characterized by loss of contact inhibition, modified chromosomal architecture (aneuploidy), prominent nucleoli, and mutated cytoskeletons.',
    function: 'Sustained cell division bypasses cell-cycle checkpoints, evading apoptosis, and driving angiogenesis and metastasis.',
    size: '15–40 µm; highly variable and irregular morphology.',
    location: 'Tumor sites, metastatic lymphatic networks, and cell culture lines.'
  },
  {
    id: 'bacteria-ecoli',
    name: 'Escherichia coli (Bacteria)',
    category: 'cell_type',
    description: 'Gram-negative, rod-shaped, facultative anaerobic bacterium. Lacks internal membrane-bound systems, wrapping its circular chromosome inside a flagellated prokaryotic cell wall.',
    function: 'Model organism in microbiology; aids digestion in gut microbiomes, though specific strains generate toxins.',
    size: '1.0–2.0 µm in length; ~0.5 µm diameter.',
    location: 'Lower intestines of warm-blooded organisms; environmental soil/water channels.'
  },
  {
    id: 'muscle-cell',
    name: 'Skeletal Muscle Cell (Myofiber)',
    category: 'cell_type',
    description: 'Elongated, multinucleated cylindrical syncytium. Formed by the embryonic fusion of individual myoblasts, myofibers are packed with highly aligned repeating sarcomeres comprising actin and myosin filaments.',
    function: 'Generation of mechanical force and contraction-induced movement via action potentials.',
    size: '10–100 µm in diameter; length can reach up to several centimeters.',
    location: 'Skeletal muscle complexes connected directly and indirectly to bones.'
  },
  {
    id: 'stem-cell',
    name: 'Pluripotent Stem Cell (iPSC)',
    category: 'cell_type',
    description: 'Undifferentiated biological cells that possess the remarkable capacity to self-renew and differentiate into any of the three primary germ layers: ectoderm, endoderm, and mesoderm.',
    function: 'Developmental progenitors, lineage differentiation catalysts, and regenerative tissue repair engines.',
    size: '10–15 µm in diameter; spherical cell morphology in colonies.',
    location: 'Embryonic blastocysts, or artificially induced from somatic somatic lineages (iPSCs).'
  },
  {
    id: 'mitosis',
    name: 'Mitosis (Cell Division)',
    category: 'process',
    description: 'The eukaryotic process of somatic cell nuclear division, partitioned into five highly regulated phases: prophase, prometaphase, metaphase, anaphase, and telophase.',
    function: 'Segregation of replicated sister chromatids into two daughter cell nuclei to sustain growth, tissue repair, and genetic stability.',
    size: 'Typically spans 20–30 µm during division spindle assembly.',
    location: 'Actively proliferating somatic tissue layers (e.g., basal skin layers, root apical meristems).'
  },
  {
    id: 'endocytosis',
    name: 'Endocytosis',
    category: 'process',
    description: 'Active cellular transport mechanism by which cells engulf extracellular materials, fluids, and macromolecular ligands via vesicular invagination of the lipid plasma membrane.',
    function: 'Nutrient uptake, receptor signaling down-regulation, synaptic vesicle recycling, and antigen defense (phagocytosis).',
    size: 'Vesicle diameters range from 50 nm (clathrin pits) up to several micrometers (phagosomes).',
    location: 'Eukaryotic cell membrane interface.'
  },
  {
    id: 'plant-cell',
    name: 'Eukaryotic Plant Cell (Focus)',
    category: 'cell_type',
    description: 'Eukaryotic plant cells are characterized by rigid protective cell walls made of cellulose, large turgor-maintaining central vacuoles, and photosynthetic chloroplasts that synthesize light into chemical sugars. They feature double-membrane organelles and advanced cytoskeleton arrays.',
    function: 'Photosynthesis, physical support and skeletal integrity, storage of nutrients, and growth via cell division.',
    size: '10–100 µm (typically much larger and blockier than animal cells).',
    location: 'All botanical structures including leaves, stems, roots apical meristems, and woody bark cords.'
  }
];

export const IMAGES_DATA: MicroscopeImage[] = [
  {
    id: 'neuron-fluorescence',
    cell_id: 'neuron',
    title: 'Hippocampal Neurons showing Dendritic Arborization',
    image_url: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1200',
    microscope_type: 'Fluorescence Microscopy',
    magnification: '400x',
    stain_used: 'Phalloidin (Green for F-Actin), Anti-MAP2 (Red for Dendrites), DAPI (Blue for Nuclei)',
    source: 'National Institutes of Health (NIH) Image Library',
    date_uploaded: '2025-11-12',
    explanation: {
      what_observed: 'Primary culture of mouse hippocampal neurons growing on a cover slip. The image clearly captures a tangled neuronal network showing dendritic branching and connections.',
      biological_significance: 'MAP2 specifically stabilizes microtubules within dendritic shafts. Zooming reveals dendritic spines which form the postsynaptic density necessary for synaptic plasticity.',
      visible_structures: ['Dendrites', 'Axon Hillock', 'Cell Bodies', 'Nuclei', 'F-Actin Spines'],
      technique_explanation: 'Fluorescence microscopy exposes fluorophores to precise wavelengths of light, exciting electrons before they emit longer, visible wavelengths detected by camera sensors.',
      stains_markers: 'DAPI stains double-stranded DNA by binding directly to AT-rich regions. Phalloidin selectively binds F-actin microfilaments with high affinity.',
      learning_notes: 'Undergraduate study tip: Focus on the green actin-rich protrusions. These are dendritic spines—the physical coordinates where synapses receive neural information!'
    },
    annotations: [
      { id: 'n-f-1', label: 'Soma (Cell Body)', description: 'The metabolic hub containing the nucleus and major biosynthetic organelles.', x: 42, y: 35 },
      { id: 'n-f-2', label: 'Nucleus (DAPI-stained)', description: 'Stained vibrant blue with DAPI. Contains genomic DNA.', x: 43, y: 32 },
      { id: 'n-f-3', label: 'Dendritic Tree', description: 'Stained red via MAP2. Highly branched to receive synaptic inputs from neighboring axons.', x: 65, y: 25 },
      { id: 'n-f-4', label: 'Actin Protrusions', description: 'Stained green with Phalloidin. Helps study cytoskeleton assembly during cell growth.', x: 25, y: 70 }
    ]
  },
  {
    id: 'neuron-sem',
    cell_id: 'neuron',
    title: 'Purkinje Neuron Connection under SEM',
    image_url: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=1200',
    microscope_type: 'SEM (Scanning Electron Microscopy)',
    magnification: '4,500x',
    stain_used: 'Gold-palladium sputter coating (pseudocolorized gray-bronze)',
    source: 'University Imaging Core Facility, Dept of Neurobiology',
    date_uploaded: '2026-01-05',
    explanation: {
      what_observed: 'High-resolution surface architecture of a Purkinje cell body nestled next to cerebellar axons and synaptic boutons.',
      biological_significance: 'SEM displays 3D-like topographical detail demonstrating physical contact points of axonal terminals directly on the cerebellar neuronal body.',
      visible_structures: ['Synaptic Boutons', 'Axon terminal', 'Myelin envelope rugae', 'Neuron surface membrane'],
      technique_explanation: 'Scanning Electron Microscopes scan a focused electron beam over the specimen. Secondary electrons emitted from surface atoms are measured, creating high depth-of-field 3D surface maps.',
      stains_markers: 'Specimens are dehydrated and sputter-coated in standard heavy metals (gold, palladium) to establish electrical conductivity.',
      learning_notes: 'Note the incredible high resolution of SEM compared to light microscopes. This lets biologists physically map and measure individual synapse junctions at the nanometer scale!'
    },
    annotations: [
      { id: 'n-s-1', label: 'Synaptic Boutons', description: 'Bulbous axon endings that form physical neurotransmitter release zones on the soma.', x: 50, y: 48 },
      { id: 'n-s-2', label: 'Axonal Cable', description: 'Narrow tube running down, carrying the action potential signal with myelin wrapping.', x: 28, y: 30 },
      { id: 'n-s-3', label: 'Metal-Coated Soma Wall', description: 'The outer boundary of the neuron body showing smooth curves under gold sputter coating.', x: 72, y: 65 }
    ]
  },
  {
    id: 'rbc-brightfield',
    cell_id: 'red-blood-cell',
    title: 'Human Peripheral Blood Smear',
    image_url: 'https://images.unsplash.com/photo-1606166325012-009f09a5829b?auto=format&fit=crop&q=80&w=1200',
    microscope_type: 'Brightfield Microscopy',
    magnification: '1,000x (Oil Immersion)',
    stain_used: 'Wright-Giemsa Stain (Leishman equivalent)',
    source: 'Clinical Hematology Repository',
    date_uploaded: '2025-10-20',
    explanation: {
      what_observed: 'Numerous mature erythrocytes exhibiting central pallor due to their biconcave, anucleat shape. A few smaller platelets are scattered in the peripheral background.',
      biological_significance: 'Biconcave shape increases the surface-area-to-volume ratio by 40% compared to a sphere, facilitating rapid oxygen loading and unloading through the membrane.',
      visible_structures: ['Erythrocytes', 'Central Pallor area', 'Blood Platelet'],
      technique_explanation: 'Standard Brightfield trans-illuminates light directly through a thin specimen smear. Darker colored stains absorb light, showing up against the glowing background.',
      stains_markers: 'Wright-Giemsa stains erythrocytes pinkish-bronze, while nuclei of white particles absorb methylene blue and azure stains.',
      learning_notes: 'The central pallor is the lighter region in the middle of these red cells. Since they lack a nucleus, they are thinner in the center (~1 µm) than at the rim (~2 µm)!'
    },
    annotations: [
      { id: 'r-b-1', label: 'Central Pallor', description: 'The thinner central area of the biconcave disc which transmits more light from below.', x: 48, y: 52 },
      { id: 'r-b-2', label: 'Erythrocyte Border', description: 'Flexible outer membrane. Rich in spectrin protein networks to allow elasticity.', x: 58, y: 41 },
      { id: 'r-b-3', label: 'Hematologist Platelet', description: 'Anucleate cell fragments responsible for initiating blood coagulation at lesions.', x: 75, y: 78 }
    ]
  },
  {
    id: 'rbc-sem',
    cell_id: 'red-blood-cell',
    title: 'Erythrocytes in Fibrin Meshwork under SEM',
    image_url: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=1200',
    microscope_type: 'SEM (Scanning Electron Microscopy)',
    magnification: '6,200x',
    stain_used: 'Glutaraldehyde fixed, heavy metal sputter (colorized crimson)',
    source: 'Harvard Medical School Microscopy Lab',
    date_uploaded: '2025-08-30',
    explanation: {
      what_observed: 'Magnificent 3D topographical demonstration of classic biconcave human red blood cells trapped within a network of thin fibrous strings during early blood clot formation.',
      biological_significance: 'Reveals the physiological mechanism of coagulation. Thrombin cleaves soluble fibrinogen into insoluble fibrin fibers that entrap red cells, stopping blood loss.',
      visible_structures: ['Fibrin Network', 'Biconcave Erythrocytes', 'Interlocking clotting nodes'],
      technique_explanation: 'Electron scanning details the physical scaffold of the fibrin threads with great depth of field, which would look like messy lines under standard light microscopes.',
      stains_markers: 'Colorized post-scanning using professional imaging software to help undergraduates differentiate organic cells from fibrin matrix fibers.',
      learning_notes: 'Observe the shape distortions on some of these cells. Red blood cells are incredibly plastic and bendable, which prevents them from ripping open in microcapillaries.'
    },
    annotations: [
      { id: 'r-s-1', label: 'Biconcave Erythrocyte', description: 'A perfect doughnut-like shape with distinct central depression and no nucleus.', x: 45, y: 35 },
      { id: 'r-s-2', label: 'Fibrin Thread', description: 'Insoluble protein cords polymerizing to create a stable biological bandage.', x: 67, y: 62 },
      { id: 'r-s-3', label: 'Micro-coagulation interface', description: 'Points where cell walls mechanically entangle on fibrin lattices.', x: 26, y: 52 }
    ]
  },
  {
    id: 'mitochondria-tem',
    cell_id: 'mitochondria',
    title: 'Mitochondrial Cristae Ultrastructure',
    image_url: 'https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?auto=format&fit=crop&q=80&w=1200',
    microscope_type: 'TEM (Transmission Electron Microscopy)',
    magnification: '45,000x',
    stain_used: 'Osmium tetroxide / Uranyl acetate negative staining contrast',
    source: 'Eukaryotic Cell Ultrastructure Project',
    date_uploaded: '2025-12-01',
    explanation: {
      what_observed: 'Ultra-thin sagittal section of a single mitochondrion. Highly detailed internal double membranes mapping individual cristae channels and intermembrane matrices.',
      biological_significance: 'The folding of the inner mitochondrial membrane into cristae massively increases the surface area for the Electron Transport Chain and ATP Synthase complexes, boosting energy capacity.',
      visible_structures: ['Outer Membrane', 'Inner Membrane', 'Cristae folds', 'Matrix core pool', 'Intermembrane space'],
      technique_explanation: 'In TEM, electrons pass DIRECTLY through an extremely thin slice of tissue (60-90 nm). Heavy metal salts block or scatter electrons, casting highly magnified shadows on digital detectors.',
      stains_markers: 'Osmium tetroxide selectively binds cellular lipid membranes, ensuring lipid bilayers scatter electrons and appear highly contrasting.',
      learning_notes: 'Notice how TEM is completely different from SEM. While SEM looks at surface structures, TEM lets us look inside the cell at internal organelles with atomic precision!'
    },
    annotations: [
      { id: 'm-t-1', label: 'Outer Membrane', description: 'Smooth exterior selective lipid bilayer containing large channel proteins called porins.', x: 25, y: 32 },
      { id: 'm-t-2', label: 'Cristae fold', description: 'Invaginated shelves of the inner membrane host to oxidative phosphorylation assembly.', x: 52, y: 45 },
      { id: 'm-t-3', label: 'Mitochondrial Matrix', description: 'The inner aqueous region. Houses mitochondrial DNA, ribosomes, and the enzymes of the citric acid cycle.', x: 62, y: 65 },
      { id: 'm-t-4', label: 'Inner Membrane', description: 'Sits immediately under outer lipids, folded into internal space.', x: 42, y: 28 }
    ]
  },
  {
    id: 'macrophage-confocal',
    cell_id: 'macrophage',
    title: 'Phagocytosing Macrophage ingesting Bacterial Cells',
    image_url: 'https://images.unsplash.com/photo-1579154767071-460d3d2e33f3?auto=format&fit=crop&q=80&w=1200',
    microscope_type: 'Confocal Microscopy',
    magnification: '630x (Laser scanning)',
    stain_used: 'FITC (Green for Lysosomes), AlexaFluor 594 (Red for F-Actin), Hoechst (Blue for Nuclei)',
    source: 'Cell Image Library, Initiative on Innate Immunity',
    date_uploaded: '2026-02-14',
    explanation: {
      what_observed: 'A polarized, activated macrophage sending out long actin-rich pseudopodia to grab fluorescently labeled target cells in cell culture.',
      biological_significance: 'Demonstrates active phagocytosis. Phagocytosis is a key mechanism of the immune defense, where foreign bodies are taken into a vacuole (phagosome) and fused with acidic lysosomes.',
      visible_structures: ['Phagocytic Cup', 'Macrophage Nucleus', 'Lysosomes (Green)', 'Pseudopodia (Red)'],
      technique_explanation: 'Confocal microscopes use a pinhole aperture to block out-of-focus light from above and below the focal plane. By assembling optical sections stacked with high precision, it produces razor-sharp 3D z-stack renders.',
      stains_markers: 'AlexaFluor-594 conjugates with phalloidin to light up cytoskeletal actin rings tracking cell motion and phagocytic ingestion.',
      learning_notes: 'Undergraduate study tip: Pay attention to the green glowing spots. These represent acidic lysosomes loaded with hydrolytic enzymes. They migrate to fuse with phagosomes to degrade engulfed particles!'
    },
    annotations: [
      { id: 'mac-c-1', label: 'Phagocytic Cup', description: 'An actin-rich collar formed by the cell membrane to engulf foreign bodies.', x: 30, y: 42 },
      { id: 'mac-c-2', label: 'Lysosomes', description: 'Vibrant green dots. Cellular garbage disposals rich in acid hydrolases.', x: 55, y: 55 },
      { id: 'mac-c-3', label: 'Hoechst Nucleus', description: 'Multi-lobed nucleus stained blue, verifying eukaryotic immune lineage.', x: 65, y: 35 },
      { id: 'mac-c-4', label: 'Pseudopodia extension', description: 'Plasma membrane fingers driven by actin polymerization to probe tissues.', x: 22, y: 68 }
    ]
  },
  {
    id: 'cancer-sem',
    cell_id: 'cancer-cell',
    title: 'Cancer Cell Morphology under High Magnification',
    image_url: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&q=80&w=1200',
    microscope_type: 'SEM (Scanning Electron Microscopy)',
    magnification: '8,000x',
    stain_used: 'Vacuum chromium coating (pseudocolored cyan-green)',
    source: 'National Cancer Institute (NCI) Archive',
    date_uploaded: '2025-07-15',
    explanation: {
      what_observed: 'A highly distorted, pleomorphic cervical cancer cell displaying aggressive cell wall blebbing and extensive filopodia threads anchoring to surrounding extracellular plates.',
      biological_significance: 'Highlights the physical alterations cancer cells undergo to promote metastasis. These micro-filopodia let mutated cells grip and move through tissues, entering circulation.',
      visible_structures: ['Membrane Blebs', 'Filopodia extensions', 'Anchor points', 'Disorganized cellular surface'],
      technique_explanation: 'High resolution surface topology details mutated surface rugae and uncontrolled blebbing, exposing how membrane plasticity is compromised in tumor cells.',
      stains_markers: 'Post-capture false-coloring maps the primary malignant cell in cyan against a dead substrate background to clearly visualize shape mutation.',
      learning_notes: 'Undergraduate biology context: Filopodia are rich in actin filaments. Healthy cells utilize filopodia for sensing, but cancer cells hijack this machinery to crawl away from native tumors and spread.'
    },
    annotations: [
      { id: 'c-s-1', label: 'Surface Membrane Blebs', description: 'Irregular spherical expansions of the plasma membrane caused by decoupled cytoskeletal support.', x: 50, y: 40 },
      { id: 'c-s-2', label: 'Invasive Filopodia', description: 'Fine spikes projecting outward. Chemotactic sensors that let HeLa cells crawl across tissues.', x: 74, y: 62 },
      { id: 'c-s-3', label: 'Adherent footprints', description: 'Points where membrane receptors (integrins) lock onto target plastic flasks.', x: 34, y: 80 }
    ]
  },
  {
    id: 'mitosis-phase',
    cell_id: 'mitosis',
    title: 'Prophase of Mitosis in Endothelial Cell',
    image_url: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=1200',
    microscope_type: 'Phase Contrast Microscopy',
    magnification: '600x',
    stain_used: 'Unstained (Standard digital phase shift contrast)',
    source: 'Cell Division Research Center',
    date_uploaded: '2025-09-18',
    explanation: {
      what_observed: 'An active dividing endothelial cell. The chromosome chromatids have condensed inside the expanding nucleus, showing clear threads, with mitotic spindle cones assembling nearby.',
      biological_significance: 'Phase contrast reveals mitosis events in dynamically LIVING, unstained cells. Staining often kills cells, so phase contrast is the premier technique for tracking real-time mitotic progression.',
      visible_structures: ['Condensed Chromosomes', 'Developing Mitotic Spindles', 'Nuclear Envelope demarcation', 'Cleavage furrow precursors'],
      technique_explanation: 'Phase contrast microscopes translate tiny differences in light phase shifts (caused by refractive differences inside cell structures) into visible amplitude/contrast changes.',
      stains_markers: 'No biochemical stains used. Avoids chemical cell toxicity to record live motion cycles.',
      learning_notes: 'Since no stains are toxic, live recording shows a 45-minute mitosis process. Notice the high contrast rings around the cells—this is a typical artifact called a "halo" in phase contrast microscopy.'
    },
    annotations: [
      { id: 'mit-p-1', label: 'Chromosomal Condensation', description: 'Chromatin fibers coiling tightly around histones, preparing for metaphase plate sorting.', x: 48, y: 46 },
      { id: 'mit-p-2', label: 'Cytoplasm Boundary', description: 'Intact outer boundary without chemical fixation shrinkage artifacts.', x: 24, y: 35 },
      { id: 'mit-p-3', label: 'Halo Artifact', description: 'Bright white outline rings created at steep phase-step boundaries, typical of phase rigs.', x: 70, y: 65 }
    ]
  },
  {
    id: 'plant-cell-brightfield',
    cell_id: 'plant-cell',
    title: 'Elodea Leaf Cells showing rigid Cell Walls',
    image_url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200',
    microscope_type: 'Brightfield Microscopy',
    magnification: '400x',
    stain_used: 'Iodine Potassium Iodide (stains cellular starches dark blue-purple)',
    source: 'Botany Department Research Archive',
    date_uploaded: '2025-06-20',
    explanation: {
      what_observed: 'Arranged layers of brick-like Elodea leaf cells. Clear cell boundaries, large central spaces representing the vacuole presses, and countless peripheral green plates.',
      biological_significance: 'Demonstrates eukaryotic plant structural layout. The cell wall prevents cell lysis in hypotonic aquatic environments.',
      visible_structures: ['Cell Wall', 'Cell Membrane boundary', 'Chloroplast granules', 'Cytoplasm channels'],
      technique_explanation: 'Standard light transmission with iodine staining brings out intracellular membrane boundaries and highlights starch granules normally invisible under blank light.',
      stains_markers: 'Iodine binds to amylose starch molecules creating a dark triiodide complex.',
      learning_notes: 'Undergraduate tip: Starch grain localization proves the cell is actively storing glucose products synthesized inside the chloroplasts!'
    },
    annotations: [
      { id: 'p-b-1', label: 'Cell Wall (Cellulose)', description: 'Thick outer rigid barrier that maintains structural skeleton.', x: 15, y: 30 },
      { id: 'p-b-2', label: 'Chloroplasts', description: 'Tiny green discs moving in circles due to active cellular cytoplasmic streaming.', x: 45, y: 25 },
      { id: 'p-b-3', label: 'Large Central Vacuole Area', description: 'Occupies up to 90% of total volume, filled with sap to maintain internal turgor pressure.', x: 55, y: 55 }
    ]
  }
];

export const VIDEOS_DATA: MicroscopeVideo[] = [
  {
    id: 'vid-mitosis',
    cell_id: 'mitosis',
    title: 'Mitosis Metaphase to Anaphase Transition',
    video_url: 'https://assets.mixkit.co/videos/preview/mixkit-water-macro-shot-with-bubbles-and-ripples-43180-large.mp4',
    embed_url: 'https://www.youtube.com/embed/L61Gp_d708Y',
    microscope_type: 'Fluorescence Microscopy',
    explanation: 'Time-lapse video recording of mitotic spindle assembly and chromosome separation. Notice how the sister chromatids line up synchronously at the metaphase plate before being pulled rapidly by microtubules toward opposing spindle poles during anaphase.',
    poster_url: 'https://images.unsplash.com/photo-1579154767071-460d3d2e33f3?auto=format&fit=crop&q=80&w=600',
    interactive_annotations: [
      { id: 'v-m-1', label: 'Metaphase Plate Alignment', description: 'Coordinates where chromosome duplicate pairs balance under microtubule tension.', x: 50, y: 50 },
      { id: 'v-m-2', label: 'Spindle Fibers', description: 'Dynamic microtubules (green) radiating outward from mitotic centrioles to capture centrometic kinetochores.', x: 28, y: 48 }
    ],
    learning_objectives: [
      'Observe chromatid alignment on the equatorial metaphase plate.',
      'Track the mechanical separation of sister chromatids via spindle fibers during Anaphase.',
      'Differentiate the physical roles of kinetochore microtubules and polar microtubules.'
    ]
  },
  {
    id: 'vid-migration',
    cell_id: 'macrophage',
    title: 'In-vivo Tissue Macrophage Crawling & Chemotaxis',
    video_url: 'https://assets.mixkit.co/videos/preview/mixkit-transparent-liquid-with-bubbles-flowing-40348-large.mp4',
    embed_url: 'https://www.youtube.com/embed/7V6S0E2C8wA',
    microscope_type: 'Phase Contrast Microscopy',
    explanation: 'Watch an activated macrophage crawling through stromal matrix. It exhibits amoeboid locomotion driven by actin filament polymerization. Extending lamellipodia pull the posterior tail containing organic content in response to cytokine signals.',
    poster_url: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=600',
    interactive_annotations: [
      { id: 'v-c-1', label: 'Leading Edge Lamellipodia', description: 'Broad, flat sheet-like projections driving the motile crawl.', x: 74, y: 42 },
      { id: 'v-c-2', label: 'Uropod (Retracting Tail)', description: 'The back end of the cell detaching from extracellular anchors to glide forward.', x: 24, y: 56 }
    ],
    learning_objectives: [
      'Trace the fast structural assembly of leading edge lamellipodia which helps grasp pathogens.',
      'Analyze cytokine gradient perception prompting directional crawling (Chemotaxis) in innate defense.',
      'Observe the retraction of the trailing uropod tail from extracellular matrix adhesion points.'
    ]
  },
  {
    id: 'vid-streaming',
    cell_id: 'mitochondria',
    title: 'Cytoplasmic Streaming and Organelle Transport',
    video_url: 'https://assets.mixkit.co/videos/preview/mixkit-glowing-green-particles-moving-in-liquid-43093-large.mp4',
    embed_url: 'https://www.youtube.com/embed/8t3vS7i7A2U',
    microscope_type: 'Confocal Microscopy',
    explanation: 'Time-lapse video tracing active mitochondrial streaming. In high energy-demand cells, mitochondria do not remain stationary; they are transported along microtubule railways by kinesin and molecular motors to supply ATP.',
    poster_url: 'https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?auto=format&fit=crop&q=80&w=600',
    interactive_annotations: [
      { id: 'v-s-1', label: 'Microtubule Track', description: 'Long molecular cables organizing cytoplasm routing and traffic flows.', x: 40, y: 35 },
      { id: 'v-s-2', label: 'Mobile Mitochondrion', description: 'Stained fluorescent orange, sliding rapidly down active tubulin shafts.', x: 62, y: 68 }
    ],
    learning_objectives: [
      'Observe active cytoplasmic circulating speeds of up to 50 µm/min.',
      'Understand the mechanical interactions of actin filaments and myosin motor proteins.',
      'Evaluate streaming benefits for distributing nutrients and raw energy across large vegetative plant bodies.'
    ]
  }
];

export const MICROSCOPES_INFO = {
  'Brightfield Microscopy': {
    description: 'The standard and simplest microscopy technique, where light passes directly through the specimen, creating a dark target on a light background. Usually requires biochemical staining due to low native cell contrast.',
    specimenType: 'Dead fixed tissue thin smears, bacteria smears, sectioned tissue slabs.',
    advantages: 'Easy to set up, cheap to operate, retains real biological diagnostic pigments.',
    limitations: 'Low contrast on living cells; staining chemicals are often toxic and kill living specimens.'
  },
  'Fluorescence Microscopy': {
    description: 'Uses high-intensity light to excite specific chemical molecules called fluorophores inside the specimen. Excitation light is filtered out, capturing only the emitted longer-wavelength lights.',
    specimenType: 'Immunological structures, specific macromolecular distributions, gene target locations.',
    advantages: 'Incredible structural specificity; detects single proteins or genes; multi-color cell indexing.',
    limitations: 'Photobleaching (stains fade), phototoxicity triggers cell apoptosis, expensive chemical reagents.'
  },
  'Confocal Microscopy': {
    description: 'An advanced laser-scanning fluorescence system. Incorporates pinhole spatial filtering to reject out-of-focus background light, creating razor-sharp planar optical slices.',
    specimenType: 'Thick tissue slices, 3D bio-gels, dynamic structural arrays.',
    advantages: 'Clears out glowing fog; enables 3D tissue spatial volumetric rebuilds; high lateral resolution.',
    limitations: 'Intense laser beams accelerate photobleaching; slow raster-scanning speed.'
  },
  'Phase Contrast Microscopy': {
    description: 'Converts minute differences in light phase shifts (refractive indexes of cytoplasm) into visible intensity (amplitude) shifts. Useful for viewing unstained living cells.',
    specimenType: 'Living cells, organelle kinetics, dividing mitotic cell plaques.',
    advantages: 'Preserves cell life; view processes in real time without cytotoxic stains.',
    limitations: 'Produces artificial glowing outlines (halos); not suited for thick, dense tissue blocks.'
  },
  'SEM (Scanning Electron Microscopy)': {
    description: 'Scans a thin focused beam of electrons over a specimen coated with heavy metals. Emitted secondary and backscattered electrons build a detailed topographical surface projection.',
    specimenType: 'High-detail surfaces, cell interfaces, blood clotting arrays, flagella cables.',
    advantages: 'Incredible magnification ranges (up to 500,000x); deep depth of field; stunning 3D shapes.',
    limitations: 'Requires complete vacuum; specimen must be dead, dehydrated, and metal sputter coated.'
  },
  'TEM (Transmission Electron Microscopy)': {
    description: 'Shoots a high-voltage electron beam directly through ultra-thin slices of cell blocks treated with heavy metal salts. Generates internal cross-sectional projection shadows.',
    specimenType: 'Organelle nanostructures, viral capsids, lipid membrane layers, sarcomere bands.',
    advantages: 'Unmatched theoretical and practical resolution limits (less than 1 nanometer; up to 10,000,000x).',
    limitations: 'Excruciating preparation workflow; tissue must be cut to an extreme thinness of 60-90 nm.'
  }
};
