// ---------------------------------------------------------------------------
// AusX Security — single source of truth for brand + content.
//
// Body copy below is the client's own supplied text. Contact details are the
// real ones. The security licence number is still a PLACEHOLDER and is
// marked as such.
// ---------------------------------------------------------------------------

export const site = {
  name: 'AusX Security',
  shortName: 'AusX',
  tagline: 'Your Protection, Our Command',
  domain: 'ausxsecurity.com.au',
  state: 'Victoria',
  phone: '1800 241 323',
  phoneHref: 'tel:1800241323',
  // Direct mobile. Also the WhatsApp number: wa.me wants the international
  // form with no plus and no spaces.
  mobile: '+61 433 310 090',
  mobileHref: 'tel:+61433310090',
  whatsapp: 'https://wa.me/61433310090',
  email: 'info@ausxsecurity.com.au',
  address: '8 Serenade St, Donnybrook VIC 3064',
  abn: 'ABN 93 703 763 893',
  hours: '24/7 security solutions tailored to your needs',
  social: {
    linkedin: '#',
    facebook: '#',
    instagram: '#',
  },
};

// Acknowledgement of Country shown at the foot of every page.
// PLACEHOLDER: `nations` must name the Traditional Custodians of the land AusX
// actually works on. Leave it null and a generic wording is used instead.
export const acknowledgement = {
  nations: null, // e.g. 'the Wurundjeri Woi-wurrung and Bunurong Peoples'
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Sectors', href: '/sectors/' },
  // Careers is switched off until the client approves its copy. To put it
  // back: restore this line and rename app/_careers back to app/careers.
  // { label: 'Careers', href: '/careers/' },
  { label: 'Contact', href: '/contact/' },
];

// PLACEHOLDER licence number. AusX operates across Victoria, so this is the
// one that matters — verify it with the regulator before publishing.
export const licences = [
  { state: 'VIC', number: '000-000-00S' },
];

// Shown in the credential bar directly under the hero on the home page.
// The licence number comes from `licences` above and is STILL A PLACEHOLDER.
// The insurance figure is the client's own stated cover — confirm it against
// the certificate of currency before this page is indexed.
export const credentials = [
  { icon: 'shield', value: licences[0].number, label: 'Security Business Licence' },
  { icon: 'check', value: '$20M', label: 'Public Liability Insurance' },
  { icon: 'building', value: site.abn.replace(/^ABN\s*/, ''), label: 'ABN' },
];

/* ----------------------------------------------------------- service areas ---
   The places AusX actually covers, from the client's own copy. Picking one on
   the page re-points the Google map at it; the map is searched by name, so no
   coordinates are kept here. */
export const serviceAreas = {
  eyebrow: 'Our service areas',
  title: 'Local expertise. Security across Victoria.',
  lead:
    'AusX Security provides professional, reliable, and tailored security solutions across metropolitan Melbourne and regional Victoria. From commercial properties and construction sites to retail facilities and industrial operations, we deliver security services designed around the unique requirements of each location.',
  areas: [
    {
      key: 'melbourne',
      title: 'Melbourne',
      body: 'Providing professional security services across metropolitan Melbourne, including the northern suburbs and surrounding growth corridors.',
    },
    {
      key: 'regional',
      title: 'Regional Victoria',
      body: 'Delivering tailored security solutions to regional businesses, construction sites, commercial properties, and communities across Victoria.',
    },
    {
      key: 'donnybrook',
      title: 'Donnybrook',
      body: 'Supporting growing residential developments, construction projects, and local businesses.',
    },
    {
      key: 'wallan',
      title: 'Wallan',
      body: 'Reliable security services for commercial properties, construction sites, and local operations.',
    },
    {
      key: 'kilmore',
      title: 'Kilmore',
      body: 'Professional security solutions for businesses, retail premises, and construction projects.',
    },
    {
      key: 'broadford',
      title: 'Broadford',
      body: 'Dependable security services for construction sites, businesses, and industrial properties.',
    },
    {
      key: 'seymour',
      title: 'Seymour',
      body: 'Tailored security coverage for commercial, industrial, and regional facilities.',
    },
    {
      key: 'shepparton',
      title: 'Shepparton',
      body: 'Professional security solutions for regional businesses, retail facilities, and industrial operations.',
    },
  ],
};

// Capability statements drawn from the supplied copy — NOT accreditation
// claims. Add real memberships (ASIAL, ISO, insurances) only once confirmed.
export const capabilities = [
  'Across Victoria',
  'Static security officers',
  'Mobile patrols',
  'CCTV installation',
  'Construction site security',
  'Crowd control & events',
];

// Non-numeric highlights. These sit directly under the hero, so they say
// something the hero does not: how the work is staffed and when it runs,
// rather than listing the same site types again.
export const highlights = [
  {
    label: 'Directly employed officers',
    body: 'Our own licensed, vetted and trained people on your site. No subcontractors, and one point of accountability.',
  },
  {
    label: 'Day, night and after hours',
    body: 'A static officer through the shift, or patrols that check a site once the workforce has gone.',
  },
];

export const services = [
  {
    slug: 'static-security',
    title: 'Static Security',
    short: 'An officer on the ground, through the day or the night.',
    body: 'Some locations need someone there, on the ground, throughout the day or night. Our static security officers provide an on-site presence for businesses, properties, entrances, facilities and other locations that require continuous attention. Depending on the assignment, an officer may monitor people entering and leaving, check authorised access, watch activity around the property, assist with site procedures and deal with security concerns as they arise.',
    points: ['Entry and exit monitoring', 'Authorised access checks', 'Assistance with site procedures'],
    icon: 'shield',
  },
  {
    slug: 'mobile-patrol',
    title: 'Mobile Patrol',
    short: 'Scheduled checks on a site that does not need a full shift.',
    body: 'A property does not always need a guard standing there for an entire shift. Mobile patrols provide another way to keep an eye on a site at selected times. Our patrol officers visit nominated locations and carry out checks based on the agreed requirements. This can be useful for construction sites, commercial premises, warehouses, vacant properties and businesses that need attention after hours.',
    points: ['Checks at agreed times', 'Nominated locations', 'After-hours attention'],
    icon: 'route',
  },
  {
    slug: 'cctv-installation',
    title: 'CCTV Installation',
    short: 'Cameras positioned around the layout and purpose of the site.',
    body: 'Knowing what is happening around a property can be just as important as having someone physically present. Our CCTV installation service is designed around the layout and purpose of the site. We can help position cameras in areas where visibility is important and set up a system that supports day-to-day monitoring and security requirements. CCTV can also provide recorded footage that may be useful when reviewing an incident.',
    points: ['Camera placement for visibility', 'Systems set up for daily monitoring', 'Recorded footage for incident review'],
    icon: 'cctv',
  },
  {
    slug: 'construction-site-security',
    title: 'Construction Site Security',
    short: 'Control of the site once the workforce has gone home.',
    body: 'An unfinished building site can contain valuable equipment, materials, machinery and tools, while often having fewer people around outside working hours. Our construction security solutions are designed to help control who enters the site and keep attention on the property when the workforce has gone home. Depending on the project, security may include on-site officers, patrols, entry monitoring and other arrangements suited to the site.',
    points: ['Control over who enters', 'On-site officers or patrols', 'Entry monitoring'],
    icon: 'hardhat',
  },
  {
    slug: 'concierge-security',
    title: 'Concierge Security',
    short: 'Security and front-of-house working together.',
    body: 'Security can be professional without feeling unwelcoming. Our concierge security service is suited to locations where security duties and front-of-house responsibilities need to work together. Officers can welcome visitors, manage entry, assist with enquiries, monitor the reception area and carry out security-related duties while maintaining the standard of presentation expected by the property or business.',
    points: ['Visitor welcome and entry', 'Reception area monitoring', 'Presentation standards maintained'],
    icon: 'concierge',
  },
  {
    slug: 'shopping-centre-security',
    title: 'Shopping Centre Security',
    short: 'Cover for a property that goes from quiet to very busy.',
    body: 'A shopping centre can change from quiet to extremely busy within a short period of time. Customers, workers, deliveries and visitors are constantly moving through different areas of the property. Our shopping centre security teams can support centre operations through regular observation, entry management, patrols, incident handling, assistance to visitors and other duties agreed with the centre management team.',
    points: ['Regular observation and patrols', 'Entry management', 'Assistance to visitors'],
    icon: 'cart',
  },
  {
    slug: 'retail-security',
    title: 'Retail Security',
    short: 'Protecting stock, staff and the shopping experience at once.',
    body: 'Retail businesses need to look after their products, employees and customers while continuing to provide a positive shopping experience. Our retail security officers work within the environment of the store and carry out duties according to the needs of the business. Their role may include watching activity within the premises, helping manage security concerns, monitoring entrances and exits and responding appropriately when an issue occurs.',
    points: ['Activity watch within the premises', 'Entrance and exit monitoring', 'Appropriate incident response'],
    icon: 'store',
  },
  {
    slug: 'crowd-control',
    title: 'Crowd Control',
    short: 'Managing movement when a lot of people gather at once.',
    body: 'When a large number of people gather in one place, movement needs to be managed carefully. Our crowd control personnel can assist venues and event organisers with entry points, queues, restricted areas, pedestrian movement and general site control. The aim is to help keep the environment organised while allowing staff and visitors to move through the venue safely.',
    points: ['Entry points and queues', 'Restricted areas', 'Pedestrian movement'],
    icon: 'crowd',
  },
  {
    slug: 'building-security',
    title: 'Building Security',
    short: 'Cover shaped around the building’s routine and hours.',
    body: 'Buildings can have different security requirements depending on who uses them, how they operate and when they are occupied. Our building security services can support commercial, residential and other properties with duties such as reception security, visitor checks, entry management, patrols, monitoring and incident response. The security arrangement can be adjusted around the building’s daily routine and operating hours.',
    points: ['Reception security and visitor checks', 'Entry management and patrols', 'Adjusted to operating hours'],
    icon: 'building',
  },
  {
    slug: 'event-security',
    title: 'Event Security',
    short: 'Planned before the first person walks through the entrance.',
    body: 'An event can involve hundreds or thousands of people arriving, moving around and leaving within a limited period. Good planning is important before the first person walks through the entrance. Our event security teams can assist with entry points, crowd movement, restricted areas, venue monitoring and situations that require security attention. We work alongside organisers and venue staff to keep security responsibilities clear throughout the event.',
    points: ['Entry points and crowd movement', 'Venue monitoring', 'Clear responsibilities with organisers'],
    icon: 'event',
  },
  {
    slug: 'security-response',
    title: 'Alarm & Security Response',
    short: 'A physical check when something triggers concern.',
    body: 'When something triggers concern at a property, a quick and appropriate response can make a difference. Our security response services can be arranged for locations that require a physical check following an alarm, reported issue or other security concern. The response plan can be organised around the property, its operating hours and the type of risk involved.',
    points: ['Physical check after an alarm', 'Response to reported issues', 'Plan organised around the property'],
    icon: 'bell',
  },
  {
    slug: 'solar-powered-cctv',
    title: 'Solar-Powered CCTV',
    short: 'Smart security, reliable monitoring, no mains power required.',
    body: 'We provide solar-powered CCTV surveillance solutions designed to protect remote locations, construction sites, vacant properties, and areas where access to conventional power infrastructure is limited. Our solar-powered security camera systems combine renewable energy, battery storage, and modern surveillance technology to provide flexible, reliable site monitoring without relying on a permanent mains electricity connection. Ideal for temporary and long-term security requirements, these systems can support remote viewing, motion detection, and incident recording, depending on the equipment and connectivity available. Whether securing a construction project, monitoring valuable equipment, or protecting an isolated property, we offer practical CCTV solutions tailored to your site’s operational and security needs.',
    points: ['Renewable power and battery storage', 'Remote viewing and motion detection', 'Temporary or long-term installations'],
    tag: 'Flexible installation, smarter site protection',
    icon: 'solar',
  },
];

// Used as the lead under the services page heading, which already says
// "Every site has something different to protect" — so this no longer
// repeats that sentence back.
export const servicesIntro =
  'A workplace, a building, a retail store, a construction project, a shopping centre or a busy event. AusX Security provides security personnel and security solutions to help clients manage those environments with greater control and confidence. We look at the way a site operates, understand what support is required and provide security around that need.';

// The closing band on the services page. The home page has its own wording in
// components/Sections.jsx; running the identical block on both pages was the
// most obvious repetition on the site.
/* Questions for the contact page. The six FAQs on the home page are about
   the service; these are about enquiring, so the two sets no longer repeat
   each other. No response-time promise is made here — AusX has not stated
   one, and inventing it would be a commitment the client never gave. */
export const enquiryFaqs = [
  {
    q: 'What happens after I send an enquiry?',
    a: 'We get in touch to talk through the site: where it is, how it operates, what is on it and what you are concerned about. From there we can either quote on what you have described or arrange a time to walk the site with you.',
  },
  {
    q: 'Does a quote or a site inspection cost anything?',
    a: 'No. Both the quote and the on-site consultation are free and carry no obligation. If our recommendation is not what you were after, you are under no commitment to proceed.',
  },
  {
    q: 'What should I have ready for the inspection?',
    a: 'Nothing formal. It helps if you can tell us the access points, the hours the site operates, what is kept on site and anything that has already gone wrong — a break-in, trespassing, damage or a near miss. We work the rest out on the walk-through.',
  },
  {
    q: 'Can you quote without visiting the site?',
    a: 'For a straightforward requirement, yes. For anything involving multiple access points, several buildings or a changing site, we would rather walk it first. A quote written from a description can miss the thing that matters.',
  },
  {
    q: 'Do you cover my area?',
    a: 'We work across metropolitan Melbourne and regional Victoria, with regular coverage through Donnybrook, Wallan, Kilmore, Broadford, Seymour and Shepparton. If your site sits outside those, ask anyway — it is usually a question of scheduling.',
  },
];

export const servicesClosing = {
  eyebrow: 'Get started',
  title: 'Not sure which of these your site needs?',
  body: [
    'That is the normal starting point, and it is what a site inspection is for. We look at the access points, the hours, what is on the site and what has gone wrong before, then tell you what the site actually needs.',
    'Sometimes that is an officer at the entrance. Sometimes it is a patrol twice a night and a camera on the gate. You get the recommendation and the quote either way, free and with no obligation.',
  ],
};

export const servicesOutro = {
  title: 'Security built around the job',
  body: 'You may need one officer at an entrance, a team protecting a construction site, regular patrols across several properties or security personnel managing a busy event. Whatever the requirement, the starting point is understanding the site and the reason security is needed. AusX Security works with clients to put the right people in the right place, with clear responsibilities and a straightforward approach.',
};

/* ---------------------------------------------------------------- sectors ---
   The twelve industries, from the client's own copy. The home page shows the
   first six; the sectors page shows all twelve. */
export const sectorsIntro = {
  title: 'Different environments. Different risks. Tailored protection.',
  // Shown on the home page, where only six of the twelve industries appear.
  // The full lead below belongs to the sectors page.
  teaser:
    'A construction site, a shopping centre and a hospital do not face the same risks, and they should not be given the same security. These are the industries we work in most.',
  lead:
    'At AusX Security, we provide security solutions designed around the specific risks and operational requirements of each industry. From construction sites and commercial properties to healthcare facilities and private events, our focus is on protecting people, assets, and business operations.',
  closing: {
    title: "Don't see your industry listed?",
    body:
      'Every environment has different security requirements. Contact AusX Security to discuss your location, operational needs, and suitable protection options.',
  },
};

export const sectors = [
  {
    title: 'Construction Sites',
    icon: 'hardhat',
    body: 'Protecting construction sites, machinery, equipment, and materials through site security, access monitoring, mobile patrols, and surveillance solutions.',
  },
  {
    title: 'Retail Stores',
    icon: 'cart',
    body: 'Supporting loss prevention, theft deterrence, incident management, and a safer environment for customers and employees.',
  },
  {
    title: 'Shopping Centres',
    icon: 'store',
    body: 'Providing security coverage across retail precincts, common areas, entrances, and car parks to support public safety and effective incident response.',
  },
  {
    title: 'Commercial & Corporate Buildings',
    icon: 'building',
    body: 'Supporting secure business environments through visitor management, entry supervision, building patrols, and front-of-house security.',
  },
  {
    title: 'Residential & Apartment Complexes',
    icon: 'home',
    body: 'Enhancing security within residential developments through common-area patrols, access monitoring, and visitor management.',
  },
  {
    title: 'Warehouses, Industrial & Logistics Facilities',
    icon: 'warehouse',
    body: 'Protecting stock, equipment, and operational assets through perimeter security, vehicle access supervision, and scheduled patrols.',
  },
  {
    title: 'Vacant & Unoccupied Properties',
    icon: 'lock',
    body: 'Reducing the risks of trespassing, theft, vandalism, and property damage through security inspections, mobile patrols, and CCTV surveillance.',
  },
  {
    title: 'Public Events & Entertainment Venues',
    icon: 'crowd',
    body: 'Supporting safe and organised events through crowd management, entry supervision, incident response, and venue security.',
  },
  {
    title: 'Private Events & Functions',
    icon: 'event',
    body: 'Providing discreet security for weddings, private celebrations, corporate functions, and exclusive gatherings, including guest access and crowd supervision.',
  },
  {
    title: 'Education & Training Facilities',
    icon: 'graduation',
    body: 'Supporting safer learning environments through visitor management, campus patrols, access supervision, and incident response.',
  },
  {
    title: 'Hospitals & Healthcare Facilities',
    icon: 'medical',
    body: 'Supporting the safety of patients, visitors, and healthcare professionals through access supervision, conflict de-escalation, and security incident management.',
  },
  {
    title: 'Hotels & Hospitality Venues',
    icon: 'bed',
    body: 'Providing security solutions for hotels, accommodation facilities, and hospitality venues, with a focus on guest safety, entry supervision, and incident prevention.',
  },
];

// Our approach — the five-stage process, as supplied by the client.
export const approach = {
  eyebrow: 'Our approach to security',
  title: 'A structured approach. Protection built around you.',
  intro: [
    'At AusX Security, effective protection begins with understanding what matters most to our clients. We go beyond simply deploying security personnel, taking a considered approach to risk management, operational planning, and ongoing service delivery.',
    'Our five-stage process is designed to provide clarity, accountability, and security solutions that align with your environment, operations, and expectations.',
  ],
  stages: [
    {
      step: '01',
      title: 'Consultation & Site Assessment',
      icon: 'pin',
      body: [
        'Every successful security arrangement begins with a thorough understanding of the site. We work closely with our clients to assess their operational requirements, identify potential vulnerabilities, and evaluate factors such as access points, site activity, and operating hours.',
        'This allows us to establish a clear understanding of the risks involved and the level of protection required.',
      ],
    },
    {
      step: '02',
      title: 'Security Strategy & Planning',
      icon: 'shield',
      body: [
        'Using the findings from our initial assessment, we develop a tailored security strategy that balances operational requirements, identified risks, and budget considerations.',
        'Whether your site requires static guarding, mobile patrols, CCTV solutions, or a combination of services, we outline a practical security plan with clearly defined responsibilities, coverage, and service expectations.',
      ],
    },
    {
      step: '03',
      title: 'Deployment & Site Integration',
      icon: 'crowd',
      body: [
        'A successful security operation depends on effective preparation and a smooth transition.',
        'We allocate appropriately licensed and qualified security personnel based on the specific requirements of your site. Our deployment process includes site-specific inductions, operational briefings, and familiarisation with relevant procedures, ensuring officers understand their responsibilities from the outset.',
        'Our focus is on establishing a reliable security presence with minimal disruption to your daily operations.',
      ],
    },
    {
      step: '04',
      title: 'Ongoing Operational Oversight',
      icon: 'clock',
      body: [
        'Effective security requires consistent supervision, clear accountability, and proactive management.',
        'At AusX Security, we focus on maintaining service standards through operational oversight, regular communication, and performance monitoring. Our management approach is designed to ensure security personnel remain attentive, responsive, and aligned with site-specific requirements.',
        'We work closely with clients to address operational concerns, review security arrangements, and adapt to changing site conditions, supporting consistent and dependable service delivery.',
      ],
    },
    {
      step: '05',
      title: 'GPS Tracking & Incident Reporting',
      icon: 'route',
      body: [
        'Transparency and accountability are essential to effective security management.',
        'AusX Security incorporates GPS-enabled monitoring and structured incident reporting into its operational approach to support visibility, accurate documentation, and accountability across security assignments.',
        'GPS technology can assist with monitoring mobile patrol movements, verifying site attendance, and maintaining records of patrol activity. Our incident reporting procedures are designed to document security events, observations, and actions taken, providing clients with clear and relevant information.',
        'By combining technology with effective communication, we aim to improve operational transparency, support timely responses, and provide greater confidence in the security services we deliver.',
      ],
    },
  ],
};

/* ---------------------------------------------------------------- careers ---
   WRITTEN FOR THE CLIENT TO APPROVE, not supplied by them. Everything here is
   drawn from what AusX already says about itself elsewhere on the site —
   direct employment, licence verification, training, safety and equipment —
   so the page makes no promise the rest of the site does not already make.

   Deliberately absent: pay rates, shift guarantees, hours, benefits and any
   reply time. Those are commitments only AusX can make. The licence wording
   below describes the Victorian requirement and should be confirmed against
   the regulator's current terms before launch. */
export const careers = {
  eyebrow: 'Careers',
  title: 'Security work, done properly.',
  lead:
    'AusX Security employs its officers directly. If you hold a current Victorian security licence and you take the work seriously, we would like to hear from you.',

  intro: [
    'Security is not a job you can do well on your own. It depends on being briefed properly, knowing what the site expects, having the right equipment, and being backed by a company that answers the phone when something happens at two in the morning.',
    'That is the standard we hold ourselves to as an employer, and it is the standard we ask of the people who wear our uniform.',
  ],

  why: {
    eyebrow: 'Working at AusX',
    title: 'What you can expect from us',
    lead:
      'The commitments we make to clients are the same ones that shape how we treat the people doing the work.',
    items: [
      {
        icon: 'crowd',
        title: 'Employed directly',
        body: 'You are employed by AusX, not placed through a labour hire agency or passed to a subcontractor. You know who you work for, and so does the client.',
      },
      {
        icon: 'check',
        title: 'Paid what you are owed',
        body: 'Wages and employment entitlements under Australian workplace legislation. No arrangement that leaves you chasing someone else for your pay.',
      },
      {
        icon: 'pin',
        title: 'Briefed before you start',
        body: 'A site-specific induction before your first shift: the access points, the procedures, who to call and what the client expects. You are not sent somewhere cold.',
      },
      {
        icon: 'hardhat',
        title: 'Equipped for the job',
        body: 'A professional uniform, appropriate personal protective equipment, and reliable communication suited to the duties you are assigned.',
      },
      {
        icon: 'star',
        title: 'Training that continues',
        body: 'Development in the areas the work actually turns on: risk assessment, conflict resolution, emergency response, incident management and customer service.',
      },
      {
        icon: 'route',
        title: 'Supervision you can reach',
        body: 'Operational oversight and direct communication with management, so an issue on site reaches someone who can act on it.',
      },
    ],
  },

  looking: {
    eyebrow: 'What we look for',
    title: 'Judgement first.',
    lead:
      'A licence makes you eligible. These are the things that make an officer worth sending to a client site.',
    items: [
      'Sound judgement under pressure, and the sense to escalate rather than improvise',
      'Clear, calm communication with clients, the public and your own team',
      'Reliability: on site, on time, for the shift you accepted',
      'Presentation that reflects the client and the company',
      'Accurate reporting — what happened, when, and what you did about it',
      'A willingness to keep learning as sites and requirements change',
    ],
  },

  roles: [
    'Static Security Officers',
    'Mobile Patrol Officers',
    'Construction Site Security',
    'Concierge Officers',
    'Retail Security Officers',
    'Shopping Centre Security',
    'Crowd Controllers',
    'Event Security',
  ],

  need: {
    eyebrow: 'Before you apply',
    title: 'What you will need',
    lead:
      'Requirements vary by role. These are the ones that apply before we can consider an application.',
    items: [
      {
        icon: 'shield',
        title: 'A current Victorian security licence',
        body: 'A Private Security Individual Licence or Registration issued by Victoria Police, valid and covering the activities you are applying for. Crowd control and guarding are separate activities on the licence.',
      },
      {
        icon: 'check',
        title: 'The right to work in Australia',
        body: 'Citizenship, permanent residency, or a visa that permits the work and the hours. Tell us what you hold and we will tell you what we can offer.',
      },
      {
        icon: 'route',
        title: 'A driver licence and a vehicle, for patrol roles',
        body: 'Mobile patrol work means driving between nominated sites through the night. Static and venue roles do not require this.',
      },
      {
        icon: 'medical',
        title: 'First aid, and an RSA for some venues',
        body: 'A current first aid certificate is an advantage in every role. Licensed venues may require Responsible Service of Alcohol depending on the assignment.',
      },
    ],
  },

  process: [
    {
      step: '01',
      title: 'Send your details',
      body: 'The form below, or an email with your licence details and what you are looking for.',
    },
    {
      step: '02',
      title: 'We verify the licence',
      body: 'Every officer goes through licence verification, background screening and eligibility checks before deployment. It is the same process for everyone, and it is not a formality.',
    },
    {
      step: '03',
      title: 'A conversation',
      body: 'Where you can get to, when you can work, what you have done before and what you would rather not do. It is better for both of us if this is honest.',
    },
    {
      step: '04',
      title: 'Induction, then your first shift',
      body: 'A site-specific briefing before you start: procedures, access, reporting and who to call.',
    },
  ],

  equal:
    'We consider every application on merit. Applicants from all backgrounds are welcome, including people returning to the industry after time away.',

  closing: {
    eyebrow: 'Apply',
    title: 'Tell us what you hold and where you can work.',
    body: [
      'If you are licensed, reliable and looking for work with a company that employs its own people, send your details through. If there is nothing suitable now, we keep applications on file.',
    ],
  },
};

// Section headings from the supplied About copy.
export const about = {
  eyebrow: 'About us',
  title: 'Built on professionalism. Driven by responsibility.',
  intro: [
    'At AusX Security, we believe effective security is built on more than visibility and presence. It requires sound judgement, careful preparation, and a genuine commitment to protecting people, property, and business operations.',
    'As a Victorian security services provider, we deliver tailored security solutions for commercial properties, construction sites, retail environments, industrial facilities, and businesses across metropolitan Melbourne and regional Victoria.',
    'We understand that no two environments face exactly the same challenges. Our approach centres on understanding each client\u2019s operations, identifying potential risks, and establishing practical security arrangements that reflect their specific requirements.',
    'We aim to build lasting client relationships through clear communication, responsible management, and consistent service delivery.',
  ],

  difference: {
    eyebrow: 'The AusX difference',
    title: 'We don\u2019t just provide security. We take responsibility for it.',
    body: [
      'At AusX Security, we believe the true measure of a security provider is not simply the number of officers deployed, but the standards maintained, the decisions made, and the responsibility demonstrated throughout every assignment.',
      'Security should never be treated as a routine staffing arrangement. It requires preparation, sound judgement, operational awareness, and a clear understanding of the environment being protected.',
      'This philosophy guides how we approach our work, from personnel selection and site-specific planning to workforce supervision and client communication.',
      'Behind every assignment is a business to protect, people who depend on a safe environment, and a client who expects their security provider to deliver on its commitments.',
    ],
    claim: 'For AusX Security, accountability isn\u2019t an added feature. It\u2019s the foundation of our service.',
  },

  /* Vision and mission sit side by side on the page. */
  pillars: [
    {
      eyebrow: 'Our vision',
      icon: 'star',
      title: 'Raising the standard of security.',
      body: [
        'Our vision is to become one of Victoria\u2019s most respected security service providers, recognised for professional conduct, responsible operations, and a commitment to meaningful client relationships.',
        'We aspire to contribute to higher industry standards by developing capable security professionals, embracing practical innovation, and promoting a culture where integrity, safety, and accountability guide every decision.',
        'We envision safer environments where businesses operate with confidence and people can rely on security services that are prepared, responsive, and professionally managed.',
      ],
    },
    {
      eyebrow: 'Our mission',
      icon: 'shield',
      title: 'Protecting what matters. Delivering what counts.',
      body: [
        'Our mission is to deliver dependable, proactive, and tailored security solutions that protect people, property, and business operations.',
        'We focus on achieving this through careful personnel selection, strict licence verification, continuous professional development, effective operational management, and clear communication with our clients.',
        'By understanding the risks and responsibilities associated with each assignment, we aim to provide practical security arrangements that support safer workplaces, reduce vulnerabilities, and maintain operational continuity.',
        'Our purpose extends beyond maintaining a security presence. We strive to provide clients with confidence in the people, procedures, and standards supporting their protection.',
      ],
    },
  ],

  people: {
    eyebrow: 'Our people & culture',
    title: 'Stronger teams. Higher standards. Better security.',
    body: [
      'We recognise that the effectiveness of any security operation depends on the people delivering it.',
      'At AusX Security, our workforce philosophy centres on responsibility, competence, professional development, and respect.',
      'We believe security personnel perform at their best when they understand their responsibilities, receive appropriate guidance, and operate within a culture that values safety and accountability.',
      'Our approach emphasises professional conduct, sound decision-making, effective communication, and continuous improvement.',
      'By investing in workforce capability and maintaining clear operational expectations, we aim to develop security professionals who represent both AusX Security and our clients with confidence and integrity.',
    ],
  },

  practice: {
    eyebrow: 'Our commitments in practice',
    title: 'Our standards are reflected in how we operate.',
    lead: 'We believe professional standards should be demonstrated through practical actions, not simply promised.',
    items: [
      { n: '01', icon: 'check', title: 'Verified & qualified personnel', body: 'We prioritise security licence verification, relevant qualifications, and regulatory eligibility to ensure personnel are appropriately authorised for their assigned duties.' },
      { n: '02', icon: 'pin', title: 'Site-specific preparation', body: 'We recognise that effective deployment requires an understanding of each site\u2019s environment, operational procedures, potential risks, and client expectations.' },
      { n: '03', icon: 'crowd', title: 'Direct workforce accountability', body: 'Our approach to workforce management emphasises clear responsibilities, consistent supervision, and direct communication between security personnel, management, and clients.' },
      { n: '04', icon: 'hardhat', title: 'Safety & operational readiness', body: 'We place strong emphasis on workplace safety, appropriate equipment, hazard awareness, and the preparation required to perform security duties responsibly.' },
      { n: '05', icon: 'cctv', title: 'Transparency & reporting', body: 'We value accurate incident documentation, effective communication, and operational visibility to support informed decisions and maintain client confidence.' },
      { n: '06', icon: 'route', title: 'Continuous improvement', body: 'We encourage ongoing learning, performance development, and the review of operational practices to strengthen service quality and respond to evolving security requirements.' },
    ],
  },

  everyClient: {
    eyebrow: 'Our commitment to every client',
    title: 'Your security requirements deserve our full attention.',
    body: [
      'Whether supporting a single commercial property, a construction project, or multiple operational sites, AusX Security approaches every assignment with the same fundamental objective: to provide security services that are practical, accountable, and aligned with the client\u2019s needs.',
      'We understand that security requirements can change as businesses grow, projects progress, and new risks emerge.',
      'That\u2019s why we value open communication, adaptable service arrangements, and long-term working relationships built on mutual understanding and consistent performance.',
    ],
    claim: 'Our commitment is simple: to take our responsibilities seriously, maintain professional standards, and deliver security services our clients can depend on.',
  },

  closing: {
    eyebrow: 'Let\u2019s build a safer environment together',
    title: 'The right protection starts with understanding your needs.',
    body: [
      'Every business deserves security arrangements that reflect its environment, risks, and operational priorities.',
      'Whether you require security personnel, mobile patrols, construction site protection, or electronic surveillance solutions, AusX Security is ready to discuss your requirements and help identify a suitable approach.',
    ],
  },
};

// Answered strictly from the supplied copy — nothing claimed beyond it.
export const faqs = [
  {
    q: 'What areas do you cover?',
    a: 'AusX Security provides security solutions for businesses, properties, construction sites, retail spaces, shopping centres, buildings and events across Victoria.',
  },
  {
    q: 'Do I need an officer on site, or will patrols do?',
    a: 'It depends on the site. Some locations need someone there on the ground throughout the day or night. Others do not need a guard standing there for an entire shift, and mobile patrols at selected times are enough. We look at how the site operates and recommend what actually suits it.',
  },
  {
    q: 'How do you decide what a site needs?',
    a: 'We look at what is happening at the site, where the risks are and what type of security support is required. Services are then arranged around the needs of the client, rather than forcing every site into the same model.',
  },
  {
    q: 'Can you cover a site after hours?',
    a: 'Yes. Mobile patrols are useful for construction sites, commercial premises, warehouses, vacant properties and businesses that need attention after hours, and security response can be arranged for locations that require a physical check following an alarm or reported issue.',
  },
  {
    q: 'Do you only provide security personnel?',
    a: 'No. Alongside security officers, patrols and crowd control, we provide CCTV installation designed around the layout and purpose of the site, including systems that support day-to-day monitoring and recorded footage for reviewing an incident.',
  },
];

/* ------------------------------------------------------------ commitments ---
   The five operating commitments, from the client's own copy. These replace
   the generic "Why AusX" block on the home page: they say something concrete
   that the competitor sites do not say at all. */
export const commitments = {
  eyebrow: 'How we operate',
  title: 'What we commit to',
  lead:
    'Professionalism, integrity and regulatory compliance sit at the core of our operations. These are the standards we hold ourselves to on every site, for every client.',
  items: [
    {
      icon: 'shield',
      title: 'Operational Licences & Regulatory Compliance',
      tagline: 'Your Safety. Our Responsibility.',
      body: [
        'At AusX Security, professionalism, integrity, and regulatory compliance are at the core of our operations.',
        'We are committed to meeting all applicable government licensing requirements and Australian security industry regulations. Our compliance procedures are designed to ensure that our security personnel undergo the necessary background checks, police screening, and industry-specific verification before deployment.',
        'By maintaining rigorous operational standards and prioritising regulatory compliance, we provide our clients with confidence, transparency, and peace of mind.',
      ],
    },
    {
      icon: 'crowd',
      title: 'Direct Employment. No Subcontractors.',
      tagline: 'One Team. Consistent Standards. Complete Accountability.',
      body: [
        'At AusX Security, we believe that delivering exceptional security services starts with building a reliable, skilled, and accountable team.',
        'Rather than relying on third-party subcontractors or external labour hire agencies, our approach is centred on directly employing, vetting, training, and managing our security personnel.',
        'This allows us to maintain greater control over service quality, staff performance, and operational consistency while ensuring our employees receive their lawful wages and employment entitlements under Australian workplace legislation.',
        'For our clients, this means dependable security professionals, familiar faces on-site, clear communication, and a single point of accountability.',
      ],
    },
    {
      icon: 'star',
      title: 'Continuous Training & Professional Development',
      tagline: 'Continuously Trained. Professionally Prepared. Committed to Excellence.',
      body: [
        'At AusX Security, we believe that exceptional security services require more than qualifications and experience. They demand continuous learning, practical skills, and a commitment to professional excellence.',
        'We prioritise ongoing training and professional development to ensure our security officers remain prepared, confident, and capable of responding effectively to evolving security challenges.',
        'Our training approach focuses on essential areas such as risk assessment, conflict resolution, emergency response, incident management, customer service, and workplace health and safety. We also emphasise site-specific procedures to ensure our personnel understand the unique security requirements of every client and location.',
        "By continuously developing our team's knowledge, skills, and operational readiness, AusX Security strives to deliver consistent, proactive, and reliable security solutions across every assignment.",
      ],
    },
    {
      icon: 'hardhat',
      title: 'Safety & Equipment',
      tagline: 'Equipped for Safety. Prepared for Every Challenge. Committed to Protection.',
      body: [
        'At AusX Security, the safety of our clients, personnel, and the wider community is our highest priority. We are committed to maintaining a safe, professional, and well-equipped security workforce capable of operating confidently across a wide range of environments.',
        'Our security officers are equipped with appropriate personal protective equipment (PPE), professional uniforms, reliable communication devices, and essential security equipment suited to their assigned duties and site-specific requirements.',
        'We place strong emphasis on workplace health and safety, regular equipment inspections, hazard identification, and proactive risk management. Our approach ensures that security personnel are prepared to identify potential threats, respond effectively to incidents, and maintain a safe and secure environment.',
        'By combining professional equipment, practical safety procedures, and a strong culture of accountability, AusX Security strives to deliver dependable protection without compromising the wellbeing of our people or those we serve.',
      ],
    },
    {
      icon: 'check',
      title: 'Strict Security Licence Verification & Compliance',
      tagline: 'Verified Credentials. Qualified Professionals. Security You Can Trust.',
      body: [
        'At AusX Security, we uphold rigorous standards when selecting and deploying our security personnel. We believe that professional security begins with properly licensed, qualified, and trustworthy officers.',
        'Every security officer undergoes a comprehensive verification process to ensure they hold a valid security licence, meet applicable regulatory requirements, and possess the necessary qualifications for their assigned duties.',
        'Our strict compliance procedures include verifying security licence validity, relevant accreditations, background screening requirements, and ongoing eligibility to perform security duties. We also monitor licence expiry dates and renewal requirements to help ensure our personnel remain compliant with applicable Australian security regulations.',
        'By maintaining high standards of screening, verification, and accountability, AusX Security is committed to providing clients with dependable, professional, and legally compliant security personnel.',
      ],
    },
  ],
};
