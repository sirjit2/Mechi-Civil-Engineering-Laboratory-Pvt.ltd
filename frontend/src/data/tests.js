const test = (id, category, name, description, alt) => ({ id, category, name, description, alt })

export const tests = [
  test('proctor', 'Soil', 'Compaction (Proctor) Test', 'Optimum moisture content and maximum dry density for fill and subgrade work.', 'Compacted earthwork at an airport under construction in Baitadi'),
  test('atterberg', 'Soil', 'Atterberg Limits', 'Liquid and plastic limits used to classify fine-grained soils.', 'Excavator working on soil near Janakpur'),
  test('triaxial', 'Soil', 'Triaxial Shear Test', 'Shear strength of soil samples under controlled confining pressure.', 'Excavator beside a cut slope in Myagdi'),
  test('drilling', 'Field', 'Soil Investigation & Drilling', 'Borehole drilling and sampling to understand the ground before design.', 'Crane on the riverbed during Mechi Bridge construction'),
  test('sieve', 'Aggregate', 'Sieve Analysis', 'Particle size distribution of soil, sand and aggregate.', 'River with gravel and sand in Nepal'),
  test('abrasion', 'Aggregate', 'Los Angeles Abrasion', 'Resistance of coarse aggregate to wear and impact.', 'Railway track on crushed stone ballast near Janakpur'),
  test('cube', 'Concrete', 'Concrete Cube Strength', 'Casting and compressive strength testing of concrete cubes.', 'Concrete bridge piers rising beside a mountain river'),
  test('slump', 'Concrete', 'Slump Test', 'Site check of fresh concrete workability and consistency.', 'Concrete works and bridge over a river in Nepal'),
  test('hammer', 'Concrete', 'Rebound Hammer Test', 'Non-destructive estimate of concrete surface hardness and strength.', 'Gorkha Palace under reconstruction'),
  test('utm', 'Steel', 'Steel Tensile Test', 'Yield strength, tensile strength and elongation of reinforcement bars.', 'Steel suspension bridge in Nepal'),
  test('brick', 'Masonry', 'Brick Testing', 'Compressive strength and water absorption of bricks.', 'Stacks of bricks beside a street in Swayambhunath, Kathmandu'),
]

export const categories = ['All', 'Soil', 'Aggregate', 'Concrete', 'Steel', 'Masonry', 'Field']

export const slides = [
  { id: 'karnali', place: 'Karnali Bridge', title: ['Strong ground.', 'Sure structures.'] },
  { id: 'paving', place: 'Road paving', title: ['Better roads', 'begin in the lab.'] },
  { id: 'excavator', place: 'Myagdi', title: ['Know the soil', 'before you dig.'] },
  { id: 'sindhuli', place: 'Sindhuli Highway', title: ['Built for', "Nepal's terrain."] },
  { id: 'mechi', place: 'Mechi Bridge construction, 2011', title: ['Test first.', 'Build with confidence.'] },
]
