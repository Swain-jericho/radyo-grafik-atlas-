// Content database for the radiology atlas

export const categories = [
  {
    id: 'radiation-physics',
    number: 'I',
    title: 'Radiation Physics, Techniques, and Image Quality',
    description: 'Understanding the fundamentals of radiation physics, imaging techniques, and factors affecting image quality.',
    icon: '⚛️',
    topics: [
      { id: 'radiation-basics', title: 'Radiation Basics and Safety', type: 'basic' },
      { id: 'imaging-techniques', title: 'Radiographic Imaging Techniques', type: 'basic' },
      { id: 'image-quality', title: 'Image Quality Factors', type: 'basic' },
      { id: 'digital-radiography', title: 'Digital Radiography', type: 'basic' },
      { id: 'cbct', title: 'Cone Beam CT', type: 'basic' },
    ]
  },
  {
    id: 'interpretation-diagnosis',
    number: 'II',
    title: 'Radiographic Interpretation and Differential Diagnosis',
    description: 'Systematic approaches to interpreting radiographs and distinguishing between similar pathologies.',
    icon: '🔍',
    topics: [
      { id: 'white-lesions', title: 'White Lesions Diagnosis', type: 'flowchart' },
      { id: 'internal-external-resorption', title: 'Internal vs External Resorption', type: 'comparison' },
      { id: 'radiolucent-lesions', title: 'Radiolucent Lesion Analysis', type: 'basic' },
      { id: 'radiopaque-lesions', title: 'Radiopaque Lesion Analysis', type: 'basic' },
      { id: 'mixed-lesions', title: 'Mixed Density Lesions', type: 'basic' },
    ]
  },
  {
    id: 'pathologies',
    number: 'III',
    title: 'Pathologies: Developmental, Inflammatory, and Neoplastic Conditions',
    description: 'Comprehensive coverage of dental and maxillofacial pathologies with radiographic presentations.',
    icon: '🦷',
    topics: [
      { id: 'dentinogenesis-imperfecta', title: 'Dentinogenesis Imperfecta', type: 'hotspot' },
      { id: 'amelogenesis-imperfecta', title: 'Amelogenesis Imperfecta', type: 'basic' },
      { id: 'pagets-disease', title: "Paget's Disease", type: 'tabs' },
      { id: 'developmental-anomalies', title: 'Developmental Anomalies of Teeth', type: 'basic' },
      { id: 'infectious-conditions', title: 'Infectious and Inflammatory Conditions', type: 'basic' },
      { id: 'cysts-tumors', title: 'Cysts and Tumors', type: 'basic' },
      { id: 'bone-diseases', title: 'Bone Diseases and Dysplasias', type: 'basic' },
    ]
  },
  {
    id: 'clinical-examination',
    number: 'IV',
    title: 'Clinical Examination and Systemic Conditions',
    description: 'Integration of clinical findings with radiographic interpretation for comprehensive diagnosis.',
    icon: '📋',
    topics: [
      { id: 'clinical-protocols', title: 'Clinical Examination Protocols', type: 'basic' },
      { id: 'systemic-manifestations', title: 'Systemic Disease Manifestations', type: 'basic' },
      { id: 'trauma-assessment', title: 'Trauma Assessment', type: 'basic' },
      { id: 'tmj-evaluation', title: 'TMJ Evaluation', type: 'basic' },
      { id: 'implant-assessment', title: 'Dental Implant Assessment', type: 'basic' },
    ]
  },
];

export const topicsData = {
  'dentinogenesis-imperfecta': {
    id: 'dentinogenesis-imperfecta',
    categoryId: 'pathologies',
    title: 'Dentinogenesis Imperfecta',
    description: 'A hereditary disorder of dentin formation affecting both primary and permanent dentitions.',
    type: 'hotspot',
    content: {
      mainImage: 'https://drgstoothpix.com/wp-content/uploads/2011/08/dentinogenesis-imperfecta-bitewing.jpg',
      hotspots: [
        {
          id: 1,
          x: 30,
          y: 45,
          label: 'Bulbous Crowns',
          description: 'The crowns exhibit a characteristic bulbous, bell-shaped appearance with cervical constriction. This is one of the pathognomonic features of dentinogenesis imperfecta, resulting from abnormal dentin formation during tooth development.'
        },
        {
          id: 2,
          x: 50,
          y: 60,
          label: 'Obliterated Pulp Chambers',
          description: 'Complete or near-complete obliteration of the pulp chambers and root canals is visible. This progressive obliteration occurs due to continued deposition of abnormal dentin throughout life, eventually filling the entire pulp space.'
        },
        {
          id: 3,
          x: 70,
          y: 50,
          label: 'Cervical Constriction',
          description: 'Marked constriction at the cemento-enamel junction (CEJ) is evident, giving the teeth their characteristic bulbous appearance. The enamel tends to chip away at this weak point, leading to rapid wear.'
        },
        {
          id: 4,
          x: 45,
          y: 75,
          label: 'Short Roots',
          description: 'The roots appear proportionally shorter and more slender than normal. This can lead to early tooth loss due to insufficient periodontal support, especially when combined with excessive occlusal wear.'
        }
      ]
    }
  },
  'internal-external-resorption': {
    id: 'internal-external-resorption',
    categoryId: 'interpretation-diagnosis',
    title: 'Internal vs External Resorption',
    description: 'Differential diagnosis between internal and external root resorption using radiographic criteria.',
    type: 'comparison',
    content: {
      leftImage: 'https://cdn.ncbi.nlm.nih.gov/pmc/blobs/a08a/7439852/8ab5e6113e00/in_vivo-34-1876-g0001.jpg',
      leftTitle: 'Internal Resorption',
      leftFeatures: [
        'Radiolucent area within the root canal space',
        'Smooth, symmetrical, balloon-like expansion',
        'Root canal outline is lost in the affected area',
        'Pulp chamber is continuous with the resorptive defect',
        'Does not change with different angulations',
        'Often associated with pulpal inflammation or trauma'
      ],
      rightImage: 'https://pocketdentistry.com/wp-content/uploads/2016/07/ch10_120a.jpg',
      rightTitle: 'External Resorption',
      rightFeatures: [
        'Radiolucent area on the external root surface',
        'Irregular, asymmetrical appearance',
        'Root canal outline remains visible through the defect',
        'Periodontal ligament space is involved',
        'May change appearance with different angulations',
        'Often associated with trauma, orthodontics, or inflammation'
      ]
    }
  },
  'white-lesions': {
    id: 'white-lesions',
    categoryId: 'interpretation-diagnosis',
    title: 'White Lesions Diagnosis',
    description: 'Interactive flowchart for systematic differential diagnosis of oral white lesions.',
    type: 'flowchart',
    content: {
      startNode: {
        id: 'start',
        question: 'Can the white lesion be wiped off?',
        options: [
          {
            label: 'Yes',
            next: 'candidiasis'
          },
          {
            label: 'No',
            next: 'striations'
          }
        ]
      },
      nodes: {
        striations: {
          id: 'striations',
          question: 'Are there white, lace-like striations (Wickham\'s Striae) present?',
          options: [
            {
              label: 'Yes',
              next: 'lichen-planus'
            },
            {
              label: 'No',
              next: 'lateral-tongue'
            }
          ]
        },
        'lateral-tongue': {
          id: 'lateral-tongue',
          question: 'Is the lesion located on the lateral border of the tongue with a hairy appearance?',
          options: [
            {
              label: 'Yes',
              next: 'hairy-leukoplakia'
            },
            {
              label: 'No',
              next: 'leukoplakia'
            }
          ]
        },
        candidiasis: {
          id: 'candidiasis',
          type: 'result',
          diagnosis: 'Pseudomembranous Candidiasis (Oral Thrush)',
          description: 'This is a fungal infection caused by Candida albicans. The white patches can be wiped off, leaving a red, raw surface underneath. It is commonly seen in immunocompromised patients, those taking antibiotics or corticosteroids, or wearing dentures.',
          image: 'https://geekymedics.com/wp-content/uploads/2020/04/Acute-pseudomembranous-candidiasis.jpg',
          treatment: 'Treatment typically involves antifungal medications such as nystatin or fluconazole, along with addressing underlying risk factors.'
        },
        'lichen-planus': {
          id: 'lichen-planus',
          type: 'result',
          diagnosis: 'Oral Lichen Planus',
          description: 'An autoimmune condition characterized by white, lace-like patterns (Wickham\'s striae) on the oral mucosa. It commonly affects the buccal mucosa, tongue, and gingiva. The reticular form is most common, but erosive forms can be painful.',
          image: 'https://geekymedics.com/wp-content/uploads/2020/04/Reticular-lichen-planus-scaled.jpg',
          treatment: 'Management includes topical corticosteroids, good oral hygiene, and regular monitoring due to small malignant transformation risk.'
        },
        'hairy-leukoplakia': {
          id: 'hairy-leukoplakia',
          type: 'result',
          diagnosis: 'Oral Hairy Leukoplakia',
          description: 'Caused by Epstein-Barr virus (EBV), this condition presents as white, corrugated patches on the lateral borders of the tongue with a "hairy" appearance. It is commonly seen in HIV-positive patients and other immunocompromised individuals.',
          image: 'https://geekymedics.com/wp-content/uploads/2020/04/Hairy-leukoplakia.jpg',
          treatment: 'Often requires no treatment but may respond to antiviral therapy. It serves as an important marker of immunosuppression.'
        },
        leukoplakia: {
          id: 'leukoplakia',
          type: 'result',
          diagnosis: 'Leukoplakia',
          description: 'A white patch or plaque that cannot be characterized clinically or pathologically as any other disease. It is considered a potentially malignant disorder, with transformation rates varying from 0.5% to 20% depending on clinical features and dysplasia.',
          image: 'https://images.unsplash.com/photo-1660732205525-eb180e4d29f8',
          treatment: 'Management includes removal of risk factors (smoking, alcohol), biopsy to assess dysplasia, and possible surgical excision. Regular follow-up is essential.'
        }
      }
    }
  },
  'pagets-disease': {
    id: 'pagets-disease',
    categoryId: 'pathologies',
    title: "Paget's Disease of Bone",
    description: 'A chronic disorder characterized by excessive bone remodeling and disorganized bone architecture.',
    type: 'tabs',
    content: {
      mainImage: 'https://cdn.ncbi.nlm.nih.gov/pmc/blobs/7965/9490631/8aba8baddd3e/bcr-2022-251006f01.jpg',
      tabs: [
        {
          id: 'definition',
          title: 'Definition & Overview',
          content: `
            <h3>What is Paget's Disease?</h3>
            <p>Paget's disease of bone (osteitis deformans) is a chronic metabolic bone disorder characterized by excessive and disorganized bone remodeling. It typically affects individuals over 40 years of age, with increased prevalence in those over 55.</p>
            
            <p>The disease results from abnormal osteoclastic activity followed by compensatory osteoblastic activity, leading to the production of structurally weak, enlarged, and deformed bones. When affecting the jaws, it can have significant implications for dental treatment.</p>
            
            <h3>Epidemiology</h3>
            <ul>
              <li>More common in males than females (3:2 ratio)</li>
              <li>Prevalence increases with age</li>
              <li>Geographic variation: more common in Europe, North America, and Australia</li>
              <li>May have a genetic component with familial clustering</li>
              <li>Maxilla is affected more frequently than the mandible</li>
            </ul>
          `
        },
        {
          id: 'clinical',
          title: 'Clinical Findings',
          content: `
            <h3>Clinical Presentation</h3>
            <p>Many patients are asymptomatic, with the disease discovered incidentally on radiographs. When symptomatic, clinical features may include:</p>
            
            <ul>
              <li><strong>Bone pain:</strong> Deep, aching pain in affected areas</li>
              <li><strong>Bone deformity:</strong> Enlargement of the jaw, leading to facial asymmetry</li>
              <li><strong>Increased head size:</strong> When skull is involved</li>
              <li><strong>Hypercementosis:</strong> Widespread involvement of teeth</li>
              <li><strong>Tooth mobility:</strong> Due to bone remodeling around teeth</li>
              <li><strong>Malocclusion:</strong> Progressive changes in occlusion</li>
              <li><strong>Denture problems:</strong> Ill-fitting dentures due to alveolar bone changes</li>
            </ul>
            
            <h3>Associated Complications</h3>
            <ul>
              <li>Pathological fractures</li>
              <li>Nerve compression (especially cranial nerves)</li>
              <li>High-output cardiac failure (in extensive disease)</li>
              <li>Osteosarcoma (rare but serious complication, <1%)</li>
              <li>Increased bleeding during surgical procedures</li>
            </ul>
          `
        },
        {
          id: 'radiographic',
          title: 'Radiographic Findings',
          content: `
            <h3>Radiographic Features by Stage</h3>
            
            <h4>Early Stage (Osteolytic Phase)</h4>
            <ul>
              <li>Circumscribed radiolucent areas</li>
              <li>Loss of normal trabecular pattern</li>
              <li>Osteoporosis circumscripta (in skull)</li>
            </ul>
            
            <h4>Intermediate Stage (Mixed Phase)</h4>
            <ul>
              <li>Mixed radiolucent-radiopaque appearance</li>
              <li>Coarse, irregular trabecular pattern</li>
              <li>Ground-glass appearance</li>
              <li>Loss of lamina dura</li>
              <li>Widening of periodontal ligament space</li>
            </ul>
            
            <h4>Late Stage (Sclerotic Phase)</h4>
            <ul>
              <li>Dense, cotton-wool appearance (pathognomonic)</li>
              <li>Generalized radiopacity</li>
              <li>Loss of distinction between cortical and trabecular bone</li>
              <li>Hypercementosis of teeth (almost all teeth affected)</li>
              <li>Enlargement of affected bone</li>
            </ul>
            
            <h3>Key Diagnostic Features</h3>
            <ul>
              <li><strong>Cotton-wool appearance:</strong> Irregular, dense, sclerotic masses</li>
              <li><strong>Bone expansion:</strong> Visible enlargement of jaw</li>
              <li><strong>Hypercementosis:</strong> Affecting multiple teeth</li>
              <li><strong>Loss of lamina dura:</strong> Around tooth roots</li>
              <li><strong>Altered trabecular pattern:</strong> Thick, irregular trabeculae</li>
            </ul>
          `
        },
        {
          id: 'treatment',
          title: 'Treatment & Management',
          content: `
            <h3>Medical Management</h3>
            
            <h4>Pharmacological Treatment</h4>
            <ul>
              <li><strong>Bisphosphonates:</strong> First-line therapy (e.g., alendronate, risedronate, zoledronic acid)</li>
              <li><strong>Calcitonin:</strong> Alternative when bisphosphonates are contraindicated</li>
              <li><strong>Pain management:</strong> NSAIDs for bone pain</li>
              <li><strong>Calcium and Vitamin D supplementation:</strong> To support bone health</li>
            </ul>
            
            <h3>Dental Management Considerations</h3>
            
            <h4>Pre-operative Considerations</h4>
            <ul>
              <li>Consultation with physician regarding bisphosphonate use</li>
              <li>Assessment of disease activity (alkaline phosphatase levels)</li>
              <li>Evaluation of bleeding risk</li>
              <li>Consider prophylactic antibiotics for invasive procedures</li>
            </ul>
            
            <h4>Treatment Modifications</h4>
            <ul>
              <li><strong>Extractions:</strong> Increased risk of hemorrhage and delayed healing</li>
              <li><strong>Implants:</strong> Generally contraindicated in active disease</li>
              <li><strong>Prosthodontics:</strong> Frequent adjustments may be needed</li>
              <li><strong>Endodontics:</strong> Challenging due to hypercementosis and obliterated canals</li>
              <li><strong>Periodontal surgery:</strong> Increased bleeding risk</li>
            </ul>
            
            <h4>Risk of Medication-Related Osteonecrosis of the Jaw (MRONJ)</h4>
            <p>Patients on bisphosphonate therapy are at risk for MRONJ. Preventive strategies include:</p>
            <ul>
              <li>Optimize oral health before starting bisphosphonates</li>
              <li>Minimize invasive procedures during therapy</li>
              <li>Consider drug holiday for non-oncologic indications (consult with physician)</li>
              <li>Maintain excellent oral hygiene</li>
            </ul>
            
            <h3>Monitoring and Follow-up</h3>
            <ul>
              <li>Regular monitoring of alkaline phosphatase levels</li>
              <li>Periodic radiographic assessment</li>
              <li>Watch for complications (fractures, neurological symptoms)</li>
              <li>Dental follow-up every 3-6 months</li>
            </ul>
          `
        }
      ]
    }
  }
};

// Get all topics with their basic info
export const getAllTopics = () => {
  const allTopics = [];
  categories.forEach(category => {
    category.topics.forEach(topic => {
      const fullTopicData = topicsData[topic.id];
      allTopics.push({
        id: topic.id,
        title: topic.title,
        categoryId: category.id,
        categoryTitle: category.title,
        categoryNumber: category.number,
        type: topic.type,
        description: fullTopicData?.description || ''
      });
    });
  });
  return allTopics;
};

// Get a random topic for "Case of the Day"
export const getRandomTopic = () => {
  const allTopics = getAllTopics();
  const randomIndex = Math.floor(Math.random() * allTopics.length);
  return allTopics[randomIndex];
};

// Search topics
export const searchTopics = (query) => {
  if (!query.trim()) return [];
  
  const allTopics = getAllTopics();
  const lowerQuery = query.toLowerCase();
  
  return allTopics.filter(topic => 
    topic.title.toLowerCase().includes(lowerQuery) ||
    topic.description.toLowerCase().includes(lowerQuery) ||
    topic.categoryTitle.toLowerCase().includes(lowerQuery)
  );
};