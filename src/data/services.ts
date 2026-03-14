export interface ServiceData {
  slug: string;
  title: string;
  description: string;
  image: string;
  heroImage: string;
  tagline: string;
  introduction: string;
  idealFor: string;
  treatmentTime: string;
  steps: { title: string; detail: string }[];
  benefits: string[];
  faqs: { q: string; a: string }[];
}

export const servicesData: ServiceData[] = [
  {
    slug: 'braces',
    title: 'Braces',
    description: 'Straighten misaligned teeth and improve bite alignment for a perfect smile.',
    image: '/images/service_braces.png',
    heroImage: '/images/service_braces.png',
    tagline: 'Straighten Your Smile with Confidence',
    introduction:
      'Braces are one of the most effective orthodontic treatments to correct misaligned teeth, crowded teeth, and bite issues. Using brackets and wires, they apply consistent pressure over time to guide teeth into their ideal position. At Toothluxe, we offer metal, ceramic, and self-ligating braces customized to each patient\'s needs.',
    idealFor: 'Children, teenagers, and adults with crowded, gapped, or misaligned teeth or bite problems.',
    treatmentTime: '12–24 months depending on severity.',
    steps: [
      { title: 'Initial Consultation', detail: 'We assess your bite, jaw structure, and tooth alignment through X-rays and models.' },
      { title: 'Treatment Planning', detail: 'A customized orthodontic plan is designed.' },
      { title: 'Bracket Placement', detail: 'Brackets are bonded to teeth and wires inserted.' },
      { title: 'Regular Adjustments', detail: 'Monthly visits to tighten and monitor progress.' },
      { title: 'Retainer Phase', detail: 'After removal, a retainer maintains your new smile.' },
    ],
    benefits: ['Corrects bite and alignment', 'Improves oral hygiene', 'Enhances facial aesthetics', 'Long-lasting results', 'Suitable for all ages'],
    faqs: [
      { q: 'Do braces hurt?', a: 'There is mild discomfort after adjustments, which subsides within a few days.' },
      { q: 'Can adults get braces?', a: 'Absolutely. Orthodontic treatment is effective at any age.' },
      { q: 'Are ceramic braces visible?', a: 'Ceramic braces blend with tooth color and are much less noticeable than metal braces.' },
    ],
  },
  {
    slug: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    description: 'Pain-free treatment to save your natural tooth and eliminate infection.',
    image: '/images/service_root_canal.png',
    heroImage: '/images/service_root_canal.png',
    tagline: 'Save Your Tooth, End the Pain',
    introduction:
      'Root canal treatment (endodontic therapy) is used to remove infection from inside the tooth while preserving the natural tooth structure. At Toothluxe, we use advanced rotary instruments and digital imaging to ensure a painless, precise procedure. The infected pulp is carefully cleaned, shaped, and sealed to relieve pain and prevent further damage.',
    idealFor: 'Patients with severe tooth pain, tooth sensitivity, abscess, or deep decay reaching the nerve.',
    treatmentTime: 'Usually 1–2 visits of 60–90 minutes each.',
    steps: [
      { title: 'Diagnosis & X-Ray', detail: 'Digital X-rays help assess the degree of infection.' },
      { title: 'Local Anesthesia', detail: 'The area is fully numbed for a pain-free experience.' },
      { title: 'Pulp Removal', detail: 'Infected pulp tissue is carefully removed using rotary instruments.' },
      { title: 'Cleaning & Shaping', detail: 'The root canals are cleaned, shaped, and disinfected.' },
      { title: 'Filling & Sealing', detail: 'Canals are filled with biocompatible material and sealed.' },
      { title: 'Crown Placement', detail: 'A custom crown restores strength and appearance to the tooth.' },
    ],
    benefits: ['Eliminates tooth pain', 'Saves natural tooth', 'Prevents infection spread', 'Restores normal function', 'Highly predictable success'],
    faqs: [
      { q: 'Is root canal treatment painful?', a: 'Modern techniques and anesthesia make the procedure virtually painless.' },
      { q: 'How long does recovery take?', a: 'Most patients recover within 1–2 days after the procedure.' },
      { q: 'Is a crown always needed after RCT?', a: 'Yes, a crown is recommended to protect and strengthen the treated tooth.' },
    ],
  },
  {
    slug: 'dental-implant',
    title: 'Dental Implant',
    description: 'Permanent, natural-looking tooth replacements that restore function and beauty.',
    image: '/images/service_implants.png',
    heroImage: '/images/service_implants.png',
    tagline: 'Permanent Teeth. Permanent Confidence.',
    introduction:
      'Dental implants are the gold standard for replacing missing teeth. A titanium post is surgically placed into the jawbone, acting as an artificial root. Once integrated, a lifelike porcelain crown is attached, restoring full chewing ability and a natural appearance. At Toothluxe, Dr. Rajal Raol is a certified implantologist with over 1200 successful implant placements.',
    idealFor: 'Patients with one or more missing teeth who want a permanent, stable, and natural-looking solution.',
    treatmentTime: '3–6 months for full osseointegration and crown placement.',
    steps: [
      { title: 'Consultation & Imaging', detail: '3D CBCT scan to evaluate bone density and implant positioning.' },
      { title: 'Treatment Plan', detail: 'Personalized implant plan including type and placement angle.' },
      { title: 'Implant Surgery', detail: 'Titanium implant is placed into the jawbone under local anesthesia.' },
      { title: 'Healing Period', detail: '3–6 months for osseointegration (bone fusing with implant).' },
      { title: 'Abutment & Crown', detail: 'Abutment is attached and a custom porcelain crown is placed.' },
    ],
    benefits: ['Permanent tooth replacement', 'Natural appearance & feel', 'Prevents bone loss', 'Improved chewing & speaking', 'No damage to adjacent teeth'],
    faqs: [
      { q: 'Are dental implants painful?', a: 'The procedure is done under local anesthesia; post-surgery discomfort is mild and manageable.' },
      { q: 'How long do implants last?', a: 'With proper care, dental implants can last a lifetime.' },
      { q: 'Am I a candidate for implants?', a: 'Most adults with good general health and adequate bone density are candidates.' },
    ],
  },
  {
    slug: 'denture',
    title: 'Denture',
    description: 'Custom-fitted, comfortable full or partial dentures for a complete smile.',
    image: '/images/service_dentures.png',
    heroImage: '/images/service_dentures.png',
    tagline: 'Restore Your Smile. Restore Your Life.',
    introduction:
      'Dentures are removable prosthetics designed to replace missing teeth and surrounding tissue. At Toothluxe, we craft highly aesthetic, comfortable, and well-fitting full and partial dentures that restore your ability to eat, speak, and smile with confidence. We use premium materials and digital wax-ups for accurate fit.',
    idealFor: 'Patients who have lost multiple teeth or all teeth due to decay, gum disease, or injury.',
    treatmentTime: '3–5 weeks for fabrication and fitting.',
    steps: [
      { title: 'Evaluation', detail: 'Assessment of remaining teeth and gum structure.' },
      { title: 'Impressions', detail: 'Precise impressions of your mouth are taken.' },
      { title: 'Wax Try-In', detail: 'A trial denture is tested for fit, bite, and aesthetics.' },
      { title: 'Fabrication', detail: 'Final dentures are crafted using premium acrylic and teeth.' },
      { title: 'Fitting & Adjustment', detail: 'Dentures are fitted and refined for comfort.' },
    ],
    benefits: ['Restores full smile', 'Improves chewing and speech', 'Affordable tooth replacement', 'Custom-fitted for comfort', 'Boosts self-confidence'],
    faqs: [
      { q: 'Are dentures comfortable?', a: 'Modern dentures are well-fitted and become comfortable with adaptation over a few weeks.' },
      { q: 'How do I care for dentures?', a: 'Clean daily with a soft brush and soak overnight in denture solution.' },
      { q: 'Can I eat normally with dentures?', a: 'Yes, though some harder foods may need to be cut into smaller pieces initially.' },
    ],
  },
  {
    slug: 'crowns-and-bridges',
    title: 'Crowns & Bridges',
    description: 'Restore damaged or missing teeth with custom porcelain crowns and bridges.',
    image: '/images/service_crowns_bridges.png',
    heroImage: '/images/service_crowns_bridges.png',
    tagline: 'Reclaim Strength. Restore Beauty.',
    introduction:
      'Dental crowns are caps placed over damaged, decayed, or weakened teeth to restore their shape, strength, and appearance. A bridge uses crowns on adjacent teeth as anchors to replace one or more missing teeth. At Toothluxe, we use all-ceramic and zirconia materials for a natural-looking result that matches your existing teeth.',
    idealFor: 'Patients with cracked, broken, or heavily decayed teeth, or those missing one or more teeth.',
    treatmentTime: '2 visits over 1–2 weeks.',
    steps: [
      { title: 'Examination', detail: 'Assessment of the damaged tooth and adjacent teeth.' },
      { title: 'Tooth Preparation', detail: 'The tooth is shaped to accommodate the crown.' },
      { title: 'Impression', detail: 'Impressions are sent to a lab for custom fabrication.' },
      { title: 'Temporary Crown', detail: 'A temporary crown protects the tooth while the permanent one is made.' },
      { title: 'Permanent Placement', detail: 'The final crown or bridge is cemented in place.' },
    ],
    benefits: ['Restores tooth strength', 'Natural appearance', 'Durable long-lasting solution', 'Prevents further damage', 'Improves bite function'],
    faqs: [
      { q: 'How long do crowns last?', a: 'With good oral hygiene, crowns typically last 10–15 years or more.' },
      { q: 'Is the procedure painful?', a: 'The tooth is numbed during preparation; mild sensitivity may follow for a few days.' },
      { q: 'What material is best for crowns?', a: 'Zirconia and all-ceramic crowns offer the best combination of strength and aesthetics.' },
    ],
  },
  {
    slug: 'full-mouth-reconstruction',
    title: 'Full Mouth Reconstruction',
    description: 'Comprehensive restorative overhaul to rebuild heavily damaged smiles.',
    image: '/images/service_full_mouth.png',
    heroImage: '/images/service_full_mouth.png',
    tagline: 'A Complete Smile. A New Beginning.',
    introduction:
      'Full mouth reconstruction combines restorative and cosmetic dentistry to rebuild all teeth in both the upper and lower jaws. It is a highly personalized treatment plan designed for patients with extensive dental damage. At Toothluxe, we use digital smile design technology, 3D imaging, and a team approach to deliver transformative results.',
    idealFor: 'Patients with severe tooth decay, multiple missing teeth, worn-down teeth from grinding, or trauma affecting the whole mouth.',
    treatmentTime: 'Varies from 3 months to over 1 year depending on complexity.',
    steps: [
      { title: 'Comprehensive Evaluation', detail: 'Full clinical exam, CBCT scan, and photos.' },
      { title: 'Digital Smile Design', detail: 'A preview of the final result is created digitally.' },
      { title: 'Treatment Plan', detail: 'Staged plan covering all required procedures.' },
      { title: 'Restorative Phase', detail: 'Implants, crowns, bridges, dentures, or other treatments as planned.' },
      { title: 'Cosmetic Finishing', detail: 'Veneers, whitening, or contouring for final aesthetics.' },
      { title: 'Maintenance Plan', detail: 'Regular hygiene and follow-up visits.' },
    ],
    benefits: ['Total smile transformation', 'Restores full function', 'Improves appearance and confidence', 'Addresses multiple issues at once', 'Long-lasting results'],
    faqs: [
      { q: 'Is full mouth reconstruction painful?', a: 'Each procedure is done under local anesthesia. Sedation is available for comfort.' },
      { q: 'How do I know if I need full mouth reconstruction?', a: 'If you have multiple dental issues affecting function and aesthetics, this may be the right approach.' },
      { q: 'What is the cost?', a: 'Costs vary widely. We provide a full treatment plan with cost breakdown at your consultation.' },
    ],
  },
  {
    slug: 'children-dentistry',
    title: 'Children Dentistry',
    description: 'Gentle, fearful-free pediatric dental care tailored specifically for kids.',
    image: '/images/service_pediatric.png',
    heroImage: '/images/service_pediatric.png',
    tagline: 'Where Little Smiles Shine Bright',
    introduction:
      'Children\'s dental care at Toothluxe is designed to be fun, gentle, and stress-free. We believe healthy dental habits start early. Our team is specially trained to work with children of all ages, from their first tooth to teenage years, providing preventive care, fluoride treatments, and orthodontic monitoring in a calming, child-friendly environment.',
    idealFor: 'Infants, toddlers, children, and teenagers.',
    treatmentTime: 'Routine visits every 6 months; individual treatments vary.',
    steps: [
      { title: 'First Visit', detail: 'Introduction to the dental environment, friendly and fun.' },
      { title: 'Exam & Cleaning', detail: 'Gentle cleaning and fluoride application.' },
      { title: 'X-Rays if Needed', detail: 'Low-dose digital X-rays to check development.' },
      { title: 'Preventive Treatment', detail: 'Pit and fissure sealants to protect molars.' },
      { title: 'Guidance to Parents', detail: 'Oral hygiene tips and diet advice for parents.' },
    ],
    benefits: ['Prevents early childhood decay', 'Builds positive dental habits', 'Monitors tooth development', 'Painless and fun environment', 'Fluoride and sealant protection'],
    faqs: [
      { q: 'When should my child first visit a dentist?', a: 'By their first birthday or within 6 months of the first tooth appearing.' },
      { q: 'How do you handle a scared child?', a: 'Our team uses the "tell-show-do" technique and a gentle, reassuring approach.' },
      { q: 'Are dental X-rays safe for children?', a: 'Yes, we use low-dose digital X-rays that are extremely safe.' },
    ],
  },
  {
    slug: 'teeth-whitening',
    title: 'Teeth Whitening',
    description: 'Professional grade laser whitening for a dazzling, bright smile in one visit.',
    image: '/images/service_whitening.png',
    heroImage: '/images/service_whitening.png',
    tagline: 'Brighten Your Smile. Elevate Your Confidence.',
    introduction:
      'Professional teeth whitening at Toothluxe delivers dramatic results safely and quickly. Using advanced LED/laser whitening systems, we can lighten your teeth by several shades in a single appointment. Unlike over-the-counter products, our treatments are customized, stronger, and monitored by dental professionals for optimal results.',
    idealFor: 'Anyone looking to brighten stained or yellowed teeth for a more youthful, vibrant smile.',
    treatmentTime: '45–90 minutes (in-office); 2–3 weeks (take-home kits).',
    steps: [
      { title: 'Shade Assessment', detail: 'Your current shade is recorded for comparison.' },
      { title: 'Gum Protection', detail: 'A barrier is applied to protect gums during treatment.' },
      { title: 'Gel Application', detail: 'Professional-grade whitening gel is applied to teeth.' },
      { title: 'Laser Activation', detail: 'LED or laser light activates the gel to break stains.' },
      { title: 'Post-Treatment Review', detail: 'Final shade is assessed and care instructions given.' },
    ],
    benefits: ['Up to 8 shades lighter', 'Results visible immediately', 'Safe and painless', 'Boosts confidence', 'Long-lasting with good habits'],
    faqs: [
      { q: 'Is teeth whitening safe?', a: 'Yes, professional whitening is safe when done under dental supervision.' },
      { q: 'How long do results last?', a: 'Results last 6–18 months with proper maintenance.' },
      { q: 'Will whitening work on crowns or veneers?', a: 'Whitening only affects natural teeth, not restorations.' },
    ],
  },
  {
    slug: 'aligners',
    title: 'Aligners',
    description: 'Clear, removable aligners for a discreet way to beautifully straighten teeth.',
    image: '/images/service_aligners.png',
    heroImage: '/images/service_aligners.png',
    tagline: 'Invisible Treatment. Visible Results.',
    introduction:
      'Clear aligners are a modern, discreet alternative to traditional braces. A series of custom-made transparent trays gradually shift teeth into alignment. They are removable for eating and cleaning, making them highly convenient. At Toothluxe, we provide branded aligner solutions with digital treatment planning and progress monitoring.',
    idealFor: 'Adults and teens with mild to moderate misalignment who prefer a nearly invisible treatment.',
    treatmentTime: '6–18 months depending on complexity.',
    steps: [
      { title: 'Digital Scan', detail: 'A 3D scan of your teeth is taken — no messy impressions.' },
      { title: 'ClinCheck / Preview', detail: 'You see a digital simulation of your final smile.' },
      { title: 'Aligner Fabrication', detail: 'Custom aligner series is manufactured.' },
      { title: 'Aligner Delivery', detail: 'You receive your aligners and begin wearing them 22 hrs/day.' },
      { title: 'Progress Checks', detail: 'Regular check-ins every 6–8 weeks.' },
    ],
    benefits: ['Nearly invisible', 'Removable for eating & cleaning', 'Comfortable, no sharp metal', 'Predictable results', 'Digital progress tracking'],
    faqs: [
      { q: 'How many hours per day must I wear aligners?', a: '22 hours per day for best results.' },
      { q: 'Can I eat with aligners?', a: 'Remove them before eating or drinking anything other than water.' },
      { q: 'Are aligners as effective as braces?', a: 'For mild to moderate cases, aligners achieve comparable results to braces.' },
    ],
  },
  {
    slug: 'veneer-and-componeers',
    title: 'Veneer & Componeers',
    description: 'Customized porcelain or composite overlays for the perfect Hollywood smile.',
    image: '/images/service_smile_design.png',
    heroImage: '/images/service_smile_design.png',
    tagline: 'Your Dream Smile. Made Real.',
    introduction:
      'Veneers are ultra-thin custom shells of porcelain or composite bonded to the front of teeth to transform color, shape, and size. Componeers are pre-fabricated composite veneers that require minimal tooth reduction. Together, these treatments offer stunning smile makeovers. At Toothluxe, our smile design process ensures results that look natural and luxurious.',
    idealFor: 'Anyone wanting to improve the color, shape, size, or overall appearance of their smile.',
    treatmentTime: 'Porcelain veneers: 2 visits over 2 weeks. Componeers: same day.',
    steps: [
      { title: 'Smile Analysis', detail: 'Digital smile design to preview your result.' },
      { title: 'Tooth Preparation', detail: 'A thin layer of enamel is removed if needed.' },
      { title: 'Impression / Shade Selection', detail: 'Shade is matched precisely to surrounding teeth.' },
      { title: 'Temporary Veneers', detail: 'Temps placed while the lab crafts your veneers.' },
      { title: 'Bonding', detail: 'Final veneers are bonded and refined for a perfect fit.' },
    ],
    benefits: ['Dramatic smile transformation', 'Stain resistant (porcelain)', 'Minimal tooth reduction', 'Natural-looking results', 'Long-lasting (10–15+ years for porcelain)'],
    faqs: [
      { q: 'Do veneers damage your teeth?', a: 'Minimal enamel removal is required; it is a conservative technique in skilled hands.' },
      { q: 'What is the difference between veneers and componeers?', a: 'Porcelain veneers are lab-made and very durable. Componeers are prefab composite and faster/cheaper.' },
      { q: 'How long do veneers last?', a: 'Porcelain veneers last 10–20 years with good care.' },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return servicesData.find((s) => s.slug === slug);
}
