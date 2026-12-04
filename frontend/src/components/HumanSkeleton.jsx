import { Suspense, useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import {
    ANATOMY_STRUCTURES,
    ANATOMY_BY_KEY,
    SYSTEMS,
    SYSTEM_LABELS,
    ATTRIBUTION,
    modelUrl,
    jointAnchor
} from "open-anatomy-3d";
import "../components/HumanSkeleton.css";

const SYSTEM_COLORS = {
    skin: "#e9b596",
    skeleton: "#efe6d2",
    joints: "#a78bfa",
    muscles: "#b5463d",
    organs: "#e4aaa6",
    vessels: "#c0392b",
    nerves: "#f2c14e"
};

const DETAILED_EXPLANATIONS = {
    skin: {
        whatItIs: "The outer protective covering of the human body and its largest organ.",
        function: "Acts as a barrier against pathogens, regulates body temperature, and senses touch, heat, and pain.",
        howItWorks: "Layers of epidermal and dermal cells work with sweat glands, blood vessels, and sensory receptors to protect and balance internal conditions.",
        interestingFact: "Human skin sheds and renews tens of thousands of dead surface cells every minute."
    },
    heart: {
        whatItIs: "A muscular, four-chambered organ located slightly left of the center of the chest.",
        function: "Pumps oxygen-rich blood to the body and oxygen-poor blood to the lungs.",
        howItWorks: "Electrical signals trigger rhythmic contractions of the atria and ventricles while valves keep blood flowing in one direction.",
        interestingFact: "Even at rest, the heart beats roughly 60 to 100 times per minute—over 100,000 times a day."
    },
    brain: {
        whatItIs: "The central command organ of the nervous system housed inside the skull.",
        function: "Processes sensory input, controls movement, and supports thought, memory, emotion, and vital body regulation.",
        howItWorks: "Billions of neurons communicate via electrical impulses and neurotransmitters across specialized networks.",
        interestingFact: "Although it makes up about 2% of body weight, the brain uses roughly 20% of the body's oxygen and energy."
    },
    lung_l: {
        whatItIs: "The left lung, positioned in the left side of the thoracic cavity alongside the heart.",
        function: "Facilitates gas exchange by bringing inhaled oxygen into the bloodstream and expelling carbon dioxide.",
        howItWorks: "Air travels down bronchial branches into tiny alveoli surrounded by capillaries where oxygen and carbon dioxide diffuse.",
        interestingFact: "The left lung is slightly smaller than the right lung and has a cardiac notch to make room for the heart."
    },
    lung_r: {
        whatItIs: "The right lung, located in the right side of the thoracic cavity.",
        function: "Supports breathing and gas exchange between inhaled air and circulating blood.",
        howItWorks: "Diaphragm and chest muscles expand the thoracic cavity to draw air in, then relax to push air out.",
        interestingFact: "The right lung has three lobes (superior, middle, and inferior), whereas the left lung has two."
    },
    liver: {
        whatItIs: "A large, wedge-shaped metabolic organ in the upper right abdomen.",
        function: "Processes nutrients, breaks down toxins and medications, stores energy, and produces bile.",
        howItWorks: "Blood from the digestive tract passes through liver lobules where hepatocytes filter substances and regulate metabolic compounds.",
        interestingFact: "The liver is one of the few human organs capable of regenerating lost tissue."
    },
    stomach: {
        whatItIs: "A muscular, J-shaped digestive organ in the upper left abdomen.",
        function: "Begins protein digestion and churns food into a semi-liquid mixture called chyme.",
        howItWorks: "Smooth muscle layers mix food with hydrochloric acid and digestive enzymes such as pepsin.",
        interestingFact: "A thick layer of mucus protects the stomach lining from digesting itself with its own acid."
    },
    bladder: {
        whatItIs: "A hollow, muscular sac in the pelvis that stores urine produced by the kidneys.",
        function: "Holds urine temporarily and releases it voluntarily during urination.",
        howItWorks: "Stretching of the bladder wall signals the nervous system, coordinating detrusor muscle contraction with sphincter relaxation.",
        interestingFact: "An adult bladder typically holds about 300 to 500 milliliters comfortably before signaling fullness."
    },
    colon: {
        whatItIs: "The main section of the large intestine framing the lower digestive tract.",
        function: "Absorbs remaining water and electrolytes from indigestible food matter and compacts waste.",
        howItWorks: "Slow muscular contractions (peristalsis) move waste along while helpful gut bacteria aid fermentation and vitamin synthesis.",
        interestingFact: "Trillions of beneficial microbes live in the large intestine and play a major role in digestion and immunity."
    },
    skull: {
        whatItIs: "The bony framework of the head that encases the brain and supports facial features.",
        function: "Protects the brain, eyes, and inner ears while providing attachment points for chewing and neck muscles.",
        howItWorks: "Interlocking cranial bones joined by fibrous sutures form a rigid shield around delicate neural tissue.",
        interestingFact: "The human skull consists of 22 bones (excluding the tiny middle-ear bones), most fused together in adulthood."
    },
    spine_cervical: {
        whatItIs: "The upper neck segment of the vertebral column (typically seven vertebrae, C1–C7).",
        function: "Supports the weight of the head, protects the upper spinal cord, and enables head rotation and tilt.",
        howItWorks: "Vertebrae separated by intervertebral discs articulate with facet joints and ligaments to balance stability and mobility.",
        interestingFact: "The first two cervical vertebrae—atlas (C1) and axis (C2)—are specially shaped to let you nod 'yes' and shake your head 'no'."
    },
    ribs_l: {
        whatItIs: "The left set of curved bones forming part of the thoracic rib cage.",
        function: "Protects the heart, lungs, and major vessels on the left side while assisting chest expansion during breathing.",
        howItWorks: "Ribs attach posteriorly to thoracic vertebrae and connect anteriorly via costal cartilage to the sternum (or float).",
        interestingFact: "Most people have 12 pairs of ribs, with the bottom two pairs called 'floating ribs' because they do not attach directly to the sternum."
    },
    ribs_r: {
        whatItIs: "The right set of curved bones forming part of the thoracic rib cage.",
        function: "Shields the right lung, liver, and thoracic structures while supporting respiratory movement.",
        howItWorks: "Intercostal muscles between ribs lift and expand the rib cage on inhalation and lower it on exhalation.",
        interestingFact: "Despite their tough appearance, ribs are slightly flexible to absorb everyday movement and breathing motion."
    },
    femur_l: {
        whatItIs: "The thigh bone on the left leg, extending from the hip to the knee.",
        function: "Bears upper-body weight and enables walking, running, jumping, and standing.",
        howItIs: "Its long shaft and angled neck transmit forces between the pelvis and lower leg across hip and knee joints.",
        interestingFact: "The femur is the longest, heaviest, and strongest bone in the human body."
    },
    femur_r: {
        whatItIs: "The thigh bone on the right leg, extending from the hip to the knee.",
        function: "Supports body weight and provides leverage for right-leg locomotion and posture.",
        howItWorks: "Works with hip and knee joint capsules, ligaments, and major leg muscles to transfer load smoothly.",
        interestingFact: "Compact bone along the femur shaft is dense enough to withstand substantial compressive forces."
    },
    quadriceps_l: {
        whatItIs: "The large extensor muscle group on the front of the left thigh.",
        function: "Straightens (extends) the knee and assists with hip flexion during walking, climbing, and kicking.",
        howItIs: "Four muscle heads converge into a strong tendon crossing the kneecap (patella) to pull on the tibia.",
        interestingFact: "The name 'quadriceps' comes from its four distinct muscle heads working together as a team."
    },
    quadriceps_r: {
        whatItIs: "The large extensor muscle group on the front of the right thigh.",
        function: "Extends the right knee and stabilizes posture and forward motion.",
        howItIs: "Contracts to straighten the leg and decelerates knee bending when landing or stepping down.",
        interestingFact: "Quadriceps muscles are among the largest and most powerful muscles in the human body."
    },
    calf_l: {
        whatItIs: "The prominent muscle group on the back of the left lower leg.",
        function: "Points the foot downward (plantarflexion) and helps propel the body forward when walking or running.",
        howItIs: "Pulls upward on the heel via the Achilles tendon when contracting.",
        interestingFact: "Calf muscles act like a 'second heart' pump by squeezing deep leg veins to push blood upward."
    },
    calf_r: {
        whatItIs: "The prominent muscle group on the back of the right lower leg.",
        function: "Supports push-off, balance, and ankle extension on the right side.",
        howItIs: "Works with ankle stabilizers to keep you upright and push off the ground with each step.",
        interestingFact: "Sprinters and jumpers rely heavily on rapid force generation from the calf and Achilles complex."
    },
    carotid_l: {
        whatItIs: "A major artery on the left side of the neck supplying oxygenated blood to the head and brain.",
        function: "Delivers oxygen-rich blood to the left brain hemisphere, face, and neck tissues.",
        howItWorks: "Carries high-pressure blood from the aortic arch upward through the neck and branches into internal and external carotid arteries.",
        interestingFact: "You can feel the carotid pulse gently along the side of the neck just beside the windpipe."
    },
    carotid_r: {
        whatItIs: "A major artery on the right side of the neck supplying oxygenated blood to the head and brain.",
        function: "Delivers oxygen-rich blood to the right side of the head and neck.",
        howItWorks: "Branches from the brachiocephalic trunk and travels up the neck to nourish brain and facial vessels.",
        interestingFact: "Baroreceptors near the carotid bifurcation help sense blood pressure and keep circulation steady."
    },
    vena_cava_superior: {
        whatItIs: "The large vein returning deoxygenated blood from the upper body to the right atrium of the heart.",
        function: "Collects blood from the head, neck, arms, and upper chest and brings it back to the heart.",
        howItWorks: "Formed by the left and right brachiocephalic veins, it drains downward directly into the upper right atrium.",
        interestingFact: "Unlike most arteries, major systemic veins carry low-pressure, oxygen-depleted blood back toward the heart."
    },
    vena_cava_inferior: {
        whatItIs: "The largest vein in the body, carrying deoxygenated blood from the lower body to the heart.",
        function: "Returns blood from the legs, pelvis, and abdomen up to the right atrium.",
        howItWorks: "Ascends along the right side of the spine through the diaphragm to empty into the lower right atrium.",
        interestingFact: "Because it pushes blood upward from lower body regions, breathing and leg muscle movement assist its flow."
    },
    spinal_cord: {
        whatItIs: "The long bundle of nervous tissue running through the vertebral canal from the brainstem down.",
        function: "Transmits motor and sensory signals between the brain and body and coordinates fast reflexes.",
        howItWorks: "Ascending sensory tracts carry signals up to the brain while descending motor pathways send commands down.",
        interestingFact: "Some protective reflexes—like pulling away from a hot surface—are processed at the spinal cord level for speed."
    }
};

function buildExplanation(structure) {
    if (!structure) return null;

    const custom = DETAILED_EXPLANATIONS[structure.key];
    if (custom) {
        return custom;
    }

    const systemName = SYSTEM_LABELS[structure.system] || structure.system;
    const categoryName = structure.category || systemName;

    return {
        whatItIs: `${structure.label} is an anatomical structure classified under ${categoryName} within the ${systemName} system.`,
        function: `Contributes to ${systemName.toLowerCase()} support, protection, transport, or coordination in its region of the body.`,
        howItWorks: `Operates alongside neighboring tissues, bones, vessels, or nerves as part of the ${systemName.toLowerCase()} network.`,
        interestingFact: `Each structure in the ${systemName.toLowerCase()} system is positioned in a specific anatomical arrangement to keep body systems working together.`
    };
}

function findStructureForObject(obj) {
    let current = obj;

    while (current) {
        if (current.name) {
            if (ANATOMY_BY_KEY[current.name]) {
                return ANATOMY_BY_KEY[current.name];
            }

            const stripped = current.name.replace(/_\d+$/, "");
            if (ANATOMY_BY_KEY[stripped]) {
                return ANATOMY_BY_KEY[stripped];
            }
        }

        current = current.parent;
    }

    return null;
}

function AnatomyModel({ sex, activeSystems, selected, onSelect }) {
    const { scene } = useGLTF(modelUrl(sex), false, true);

    const model = useMemo(() => {
        const cloned = scene.clone(true);

        cloned.traverse((node) => {
            if (node.isMesh && node.material) {
                node.material = Array.isArray(node.material)
                    ? node.material.map((material) => material.clone())
                    : node.material.clone();

                node.castShadow = true;
                node.receiveShadow = true;
            }
        });

        return cloned;
    }, [scene]);

    useEffect(() => {
        model.traverse((node) => {
            const structure = findStructureForObject(node);

            if (structure) {
                node.visible = activeSystems.includes(structure.system);
            }
        });

        model.traverse((node) => {
            if (!node.isMesh || !node.material) return;

            const materials = Array.isArray(node.material)
                ? node.material
                : [node.material];

            const matchedStructure = findStructureForObject(node);
            const isSelected = Boolean(
                selected && matchedStructure && matchedStructure.key === selected.key
            );

            materials.forEach((material) => {
                if (material.emissive) {
                    if (isSelected) {
                        material.emissive.set("#8b5cf6");
                        material.emissiveIntensity = 0.8;
                    } else {
                        material.emissive.set("#000000");
                        material.emissiveIntensity = 0;
                    }
                }
            });
        });
    }, [model, activeSystems, selected]);

    const handleClick = (event) => {
        event.stopPropagation();

        const primaryStructure = findStructureForObject(event.object);

        if (primaryStructure && primaryStructure.key !== "skin") {
            onSelect(primaryStructure);
            return;
        }

        if (event.intersections && event.intersections.length > 0) {
            for (const hit of event.intersections) {
                const hitStructure = findStructureForObject(hit.object);
                if (
                    hitStructure &&
                    hitStructure.key !== "skin" &&
                    activeSystems.includes(hitStructure.system)
                ) {
                    onSelect(hitStructure);
                    return;
                }
            }
        }

        if (primaryStructure && activeSystems.includes(primaryStructure.system)) {
            onSelect(primaryStructure);
        }
    };

    return (
        <primitive
            object={model}
            onClick={handleClick}
            position={[0, 0, 0]}
        />
    );
}

function JointMarkers({ sex, activeSystems, onSelect }) {
    const joints = ANATOMY_STRUCTURES.filter(
        (structure) => structure.system === "joints"
    );

    if (!activeSystems.includes("joints")) return null;

    return (
        <>
            {joints.map((joint) => {
                const position = jointAnchor(joint, sex);

                if (!position) return null;

                return (
                    <mesh
                        key={joint.key}
                        position={position}
                        onClick={(event) => {
                            event.stopPropagation();
                            onSelect(joint);
                        }}
                    >
                        <sphereGeometry args={[0.025, 16, 16]} />
                        <meshStandardMaterial
                            color="#a78bfa"
                            emissive="#8b5cf6"
                            emissiveIntensity={0.7}
                        />
                    </mesh>
                );
            })}
        </>
    );
}

function ModelScene({ sex, activeSystems, selected, onSelect }) {
    return (
        <>
            <ambientLight intensity={1.5} />

            <directionalLight
                position={[5, 8, 5]}
                intensity={2}
                castShadow
            />

            <directionalLight
                position={[-5, 3, -4]}
                intensity={1}
            />

            <Suspense fallback={null}>
                <AnatomyModel
                    sex={sex}
                    activeSystems={activeSystems}
                    selected={selected}
                    onSelect={onSelect}
                />

                <JointMarkers
                    sex={sex}
                    activeSystems={activeSystems}
                    onSelect={onSelect}
                />
            </Suspense>

            <OrbitControls
                enablePan={true}
                enableZoom={true}
                minDistance={1}
                maxDistance={8}
                autoRotate={false}
                rotateSpeed={0.7}
            />
        </>
    );
}

function HumanSkeleton() {
    const [sex, setSex] = useState("male");
    const [activeSystems, setActiveSystems] = useState(["skeleton"]);
    const [selected, setSelected] = useState(null);

    const toggleSystem = (system) => {
        setActiveSystems((previous) => {
            if (previous.includes(system)) {
                return previous.filter((item) => item !== system);
            }

            return [...previous, system];
        });

        setSelected(null);
    };

    const showAllSystems = () => {
        setActiveSystems([...SYSTEMS]);
        setSelected(null);
    };

    const hideAllSystems = () => {
        setActiveSystems([]);
        setSelected(null);
    };

    const selectedExplanation = useMemo(
        () => buildExplanation(selected),
        [selected]
    );

    const emptyMessage =
        "Select a body structure in the 3D model to explore its name, anatomical system and function.";

    return (
        <div className="skeleton-experience">

            <section className="anatomy-main">

                <div className="anatomy-toolbar">
                    <div>
                        <span className="anatomy-eyebrow">
                            MUSEUM • SCIENCE EXHIBITION
                        </span>
                        <h2>Human Anatomy Explorer</h2>
                    </div>

                    <div className="sex-switch">
                        <button
                            className={sex === "male" ? "active" : ""}
                            onClick={() => {
                                setSex("male");
                                setSelected(null);
                            }}
                        >
                            Male
                        </button>

                        <button
                            className={sex === "female" ? "active" : ""}
                            onClick={() => {
                                setSex("female");
                                setSelected(null);
                            }}
                        >
                            Female
                        </button>
                    </div>
                </div>

                <div className="anatomy-viewer">

                    <Canvas
                        camera={{
                            position: [0, 1.2, 3.5],
                            fov: 38
                        }}
                        shadows
                    >
                        <color attach="background" args={["#090d1d"]} />

                        <ModelScene
                            sex={sex}
                            activeSystems={activeSystems}
                            selected={selected}
                            onSelect={setSelected}
                        />
                    </Canvas>

                    <div className="viewer-instructions">
                        DRAG TO ROTATE • SCROLL TO ZOOM • CLICK TO EXPLORE
                    </div>

                </div>

                <div className="anatomy-layer-panel">
                    <div className="layer-heading">
                        <span>BODY SYSTEMS</span>

                        <div>
                            <button onClick={showAllSystems}>Show all</button>
                            <button onClick={hideAllSystems}>Hide all</button>
                        </div>
                    </div>

                    <div className="anatomy-system-list">
                        {SYSTEMS.map((system) => (
                            <button
                                key={system}
                                className={
                                    activeSystems.includes(system)
                                        ? "system-chip selected"
                                        : "system-chip"
                                }
                                onClick={() => toggleSystem(system)}
                            >
                                <span
                                    className="system-dot"
                                    style={{
                                        background: SYSTEM_COLORS[system]
                                    }}
                                />

                                {SYSTEM_LABELS[system]}
                            </button>
                        ))}
                    </div>
                </div>

            </section>

            <aside className="anatomy-info-panel">

                <span className="info-label">
                    EXHIBIT INFORMATION
                </span>

                {selected && selectedExplanation ? (
                    <>
                        <span className="selected-category">
                            {selected.category}
                        </span>

                        <h2>{selected.label}</h2>

                        <p>
                            <strong>1. What it is:</strong> {selectedExplanation.whatItIs}
                        </p>
                        <p>
                            <strong>2. Function:</strong> {selectedExplanation.function}
                        </p>
                        <p>
                            <strong>3. How it works:</strong> {selectedExplanation.howItWorks}
                        </p>
                        <p>
                            <strong>4. Interesting fact:</strong> {selectedExplanation.interestingFact}
                        </p>

                        <div className="anatomy-detail-row">
                            <span>System</span>
                            <strong>
                                {SYSTEM_LABELS[selected.system] || selected.system}
                            </strong>
                        </div>

                        <div className="anatomy-detail-row">
                            <span>Structure ID</span>
                            <strong>{selected.key}</strong>
                        </div>

                        <button
                            className="clear-selection"
                            onClick={() => setSelected(null)}
                        >
                            Clear selection
                        </button>
                    </>
                ) : (
                    <>
                        <div className="anatomy-info-icon">✦</div>

                        <h2>Explore the human body</h2>

                        <p>{emptyMessage}</p>

                        <div className="selection-status">
                            {activeSystems.length} SYSTEM LAYERS ACTIVE
                        </div>
                    </>
                )}

                <div className="anatomy-legend">
                    <span className="legend-title">EXPLORATION GUIDE</span>
                    <p>01 — Select a body system</p>
                    <p>02 — Rotate the 3D model</p>
                    <p>03 — Select an anatomical structure</p>
                    <p>04 — Read its information</p>
                </div>

                <div className="anatomy-attribution">
                    {ATTRIBUTION}
                </div>

            </aside>

        </div>
    );
}

export default HumanSkeleton;