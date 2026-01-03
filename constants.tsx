import React from 'react';
import { GlossaryItem, HistoricalEvent, ToolItem } from './types';
import { Hammer, Search, Brush, Notebook, Glasses, ShieldAlert, Map, Pickaxe } from 'lucide-react';

export const GLOSSARY_DATA: GlossaryItem[] = [
  { term: 'Ammonite', definition: 'An extinct group of marine mollusc animals that are closely related to living coleoids (i.e., octopuses, squid, and cuttlefish).', category: 'Biology' },
  { term: 'Bedding Plane', definition: 'The surface that separates one layer of compressed rock from another.', category: 'Geology' },
  { term: 'Coprolite', definition: 'Fossilized feces. These give evidence for the animal\'s diet.', category: 'Biology' },
  { term: 'Dinosaur', definition: 'A diverse group of reptiles of the clade Dinosauria. They first appeared during the Triassic period.', category: 'Biology' },
  { term: 'Era', definition: 'A long and distinct period of history with a particular feature or characteristic.', category: 'Geology' },
  { term: 'Formation', definition: 'The fundamental unit of lithostratigraphy. A body of rock having a consistent set of physical characteristics.', category: 'Geology' },
  { term: 'Gastrolith', definition: 'A stone which was held inside the gastrointestinal tract of an animal to aid in digestion.', category: 'Biology' },
  { term: 'Holotype', definition: 'A single physical example (or illustration) of an organism, known to have been used when the species (or lower-ranking taxon) was formally described.', category: 'General' },
  { term: 'Igneous Rock', definition: 'Rock formed through the cooling and solidification of magma or lava. Rarely contains fossils.', category: 'Geology' },
  { term: 'Jurassic', definition: 'A geologic period and stratigraphic system that spanned from 201.3 million to 145 million years ago.', category: 'Geology' },
  { term: 'K-Pg Extinction', definition: 'The Cretaceous–Paleogene extinction event, a sudden mass extinction of three-quarters of the plant and animal species on Earth.', category: 'General' },
  { term: 'Lagerstätte', definition: 'A sedimentary deposit that exhibits extraordinary fossils with exceptional preservation—sometimes including preserved soft tissues.', category: 'Geology' },
  { term: 'Matrix', definition: 'The rock in which a fossil is embedded.', category: 'General' },
  { term: 'Nodule', definition: 'A rounded lump of mineral or rock that is harder than the sediment around it, often containing a fossil at its center.', category: 'Geology' },
  { term: 'Outcrop', definition: 'A visible exposure of bedrock or ancient superficial deposits on the surface of the Earth.', category: 'Geology' },
  { term: 'Paleontology', definition: 'The scientific study of life that existed prior to, and sometimes including, the start of the Holocene epoch.', category: 'General' },
  { term: 'Quarry', definition: 'A place, typically a large, deep pit, from which stone or other materials are or have been extracted.', category: 'General' },
  { term: 'Sedimentary Rock', definition: 'Rock formed by the accumulation or deposition of mineral or organic particles. The most common rock type for finding fossils.', category: 'Geology' },
  { term: 'Trace Fossil', definition: 'Geological records of biological activity. Trace fossils may be impressions made on the substrate by an organism: for example, burrows, borings (bioerosion), urolites (erosion caused by evacuation of liquid wastes), footprints and feeding marks.', category: 'Biology' },
  { term: 'Trilobite', definition: 'A group of extinct marine arachnomorph arthropods that form the class Trilobita.', category: 'Biology' },
  { term: 'Vertebrate', definition: 'An animal of a large group distinguished by the possession of a backbone or spinal column.', category: 'Biology' },
  { term: 'Weathering', definition: 'The breaking down of rocks, soil, and minerals as well as wood and artificial materials through contact with the Earth\'s atmosphere, waters, and biological organisms.', category: 'Geology' },
  { term: 'Xiphactinus', definition: 'A genus of large, predatory marine bony fish that lived during the Late Cretaceous.', category: 'Biology' },
  { term: 'Zircon', definition: 'A mineral belonging to the group of nesosilicates. Used for radiometric dating of rocks.', category: 'Geology' },
];

export const HISTORY_DATA: HistoricalEvent[] = [
  { year: '1666', title: 'Tongue Stones', description: 'Nicholas Steno dissects a shark head and realizes that "tongue stones" found in rocks are actually ancient shark teeth, laying the groundwork for stratigraphy.' },
  { year: '1796', title: 'Extinction Proven', description: 'Georges Cuvier presents a paper on living and fossil elephants, proving that extinction is a reality, a radical concept at the time.' },
  { year: '1811', title: 'Mary Anning\'s Discovery', description: '12-year-old Mary Anning and her brother Joseph discover the first complete Ichthyosaur skeleton in Lyme Regis, England.' },
  { year: '1824', title: 'First Dinosaur Named', description: 'William Buckland formally describes Megalosaurus, the first dinosaur to be scientifically named.' },
  { year: '1842', title: 'Dinosauria Coined', description: 'Sir Richard Owen coins the term "Dinosauria" (terrible lizard) to classify the large extinct reptiles being discovered.' },
  { year: '1859', title: 'Origin of Species', description: 'Charles Darwin publishes "On the Origin of Species", providing a framework (Natural Selection) that explains the fossil record.' },
  { year: '1877', title: 'The Bone Wars', description: 'A heated and ruthless rivalry begins between paleontologists Othniel Charles Marsh and Edward Drinker Cope, leading to the discovery of over 130 dinosaur species.' },
  { year: '1902', title: 'T-Rex Discovered', description: 'Barnum Brown discovers the first partial skeleton of Tyrannosaurus rex in Montana.' },
  { year: '1990', title: 'Sue the T. rex', description: 'Sue Hendrickson discovers the largest, most extensive, and best-preserved Tyrannosaurus rex specimen ever found.' },
];

export const TOOLS_DATA: ToolItem[] = [
  { name: 'Rock Hammer', description: 'The primary tool for breaking rock. Use a chisel-edge hammer for sedimentary rock and a crack hammer for harder tasks.', icon: <Hammer className="w-6 h-6" />, essential: true },
  { name: 'Chisels', description: 'Cold chisels of various sizes are used with a hammer to split rock layers precisely.', icon: <Pickaxe className="w-6 h-6" />, essential: true },
  { name: 'Safety Goggles', description: 'Crucial for protecting your eyes from flying rock shards. Never strike rock without them.', icon: <Glasses className="w-6 h-6" />, essential: true },
  { name: 'Brush', description: 'Paintbrushes or toothbrushes for gently clearing away dust and debris from a find.', icon: <Brush className="w-6 h-6" />, essential: false },
  { name: 'Hand Lens', description: 'A magnifying glass (10x) for examining small details and identifying microfossils.', icon: <Search className="w-6 h-6" />, essential: false },
  { name: 'Field Notebook', description: 'For recording location data, sketches, and details of the find immediately.', icon: <Notebook className="w-6 h-6" />, essential: true },
  { name: 'Topographic Map', description: 'Essential for navigation and understanding the geological context of the area.', icon: <Map className="w-6 h-6" />, essential: true },
  { name: 'First Aid Kit', description: 'Accidents happen. Be prepared for cuts, scrapes, or insect bites.', icon: <ShieldAlert className="w-6 h-6" />, essential: true },
];