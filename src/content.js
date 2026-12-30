// All page copy lives here. Edit this file to change text, numbers or areas.

export const business = {
  name: 'Green World Relocators',
  phone: '9087944214',
  whatsapp: '919087944214',
  url: 'https://coimbatore.gwrelocator.com/',
};

export const telLink = `tel:+${business.whatsapp}`;
export const whatsappLink = (message) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
export const greeting = 'Hello Green World Relocators, I am planning a move in Coimbatore and would like a quotation.';

export const navLinks = [
  ['Services', '#services'],
  ['Quotation', '#quotation'],
  ['How it works', '#process'],
  ['Areas', '#areas'],
  ['FAQ', '#faq'],
];

export const highlights = ['Home & Household Moves', 'Office Relocation Enquiries', 'Local & Intercity Moving'];

export const estimateChecklist = [
  'Your pickup location',
  'Your destination',
  'House size or type of goods',
  'Your preferred moving date',
  'Packing or additional service needs',
];

export const shiftingOptions = [
  'Home shifting',
  '1BHK household goods',
  '2BHK household goods',
  '3BHK household goods',
  'Independent house',
  'Office relocation',
  'Local shifting within Coimbatore',
  'Intercity moving',
  'Car or bike transport',
  'Packing and unpacking',
  'Loading and unloading',
  'Something else',
];

// `shifting` is the option preselected in the enquiry form.
export const services = [
  { title: 'Home Shifting Services', image: 'home', shifting: 'Home shifting', alt: 'Movers wrapping a dining chair and packing cartons in a living room', text: 'Discuss relocation of household furniture, appliances, kitchen items, cartons and personal belongings for your new home.' },
  { title: 'House Shifting Services', image: 'furniture', shifting: '2BHK household goods', alt: 'Mover wrapping a carved wooden cabinet in protective film', text: 'Plan your 1BHK, 2BHK, 3BHK or independent-house move according to the quantity of goods and destination.' },
  { title: 'Office Relocation', image: 'office', shifting: 'Office relocation', alt: 'Team packing monitors and files in an office', text: 'Coordinate the movement of office furniture, workstations, computers, files and business equipment.' },
  { title: 'Local Shifting', image: 'local', shifting: 'Local shifting within Coimbatore', alt: 'Movers loading cartons into a truck on a residential street', text: 'Discuss moving between Coimbatore neighbourhoods, with arrangements based on your pickup and delivery locations.' },
  { title: 'Intercity Moving', image: 'intercity', shifting: 'Intercity moving', alt: 'Wrapped appliances and labelled cartons beside a truck', text: 'Enquire about household relocation from Coimbatore to Chennai, Bengaluru, Kerala and other destinations.' },
  { title: 'Car & Bike Transport', image: 'vehicle', shifting: 'Car or bike transport', alt: 'Scooter being wrapped and strapped down for transport', text: 'Share your vehicle type, pickup and delivery locations to discuss available vehicle transportation arrangements.' },
  { title: 'Packing & Unpacking', image: 'packing', shifting: 'Packing and unpacking', alt: 'Team packing household items in a dining room', text: 'Discuss packing support for furniture, kitchenware, electronics, fragile goods and everyday household items.' },
  { title: 'Loading & Unloading', image: 'loading', shifting: 'Loading and unloading', alt: 'Movers lowering cartons from a truck onto a trolley', text: 'Ask about loading and unloading assistance as part of your selected relocation service.' },
];

export const quotationFactors = [
  'Size of your home and quantity of goods',
  'Pickup and delivery distance',
  'Packing materials and packing requirements',
  'Vehicle and transportation needs',
  'Additional services requested',
];

export const reasons = [
  'Moving enquiries for different household sizes',
  'Home, office and local relocation requirements',
  'Discussion of packing and transportation needs',
  'Quotation based on the details you provide',
  'Direct phone and WhatsApp contact',
];

export const steps = [
  { title: 'Contact Us', text: `Call or WhatsApp Green World Relocators at ${business.phone}.` },
  { title: 'Share Your Locations', text: 'Tell us your pickup point, destination and preferred moving date.' },
  { title: 'Explain Your Goods', text: 'Share your house size, item quantity and any special requirements.' },
  { title: 'Discuss the Quotation', text: 'Review the estimated charges and confirm the services included.' },
  { title: 'Confirm the Schedule', text: 'Agree on the moving date and the arrangements with the team.' },
  { title: 'Coordinate the Move', text: 'Packing, transportation and delivery are coordinated according to the agreed service.' },
];

export const areas = [
  'Gandhipuram', 'RS Puram', 'Saibaba Colony', 'Peelamedu', 'Singanallur', 'Saravanampatti',
  'Vadavalli', 'Ganapathy', 'Race Course', 'Ramanathapuram', 'Kalapatti', 'Hope College',
  'Avinashi Road', 'Kuniyamuthur', 'Podanur', 'Sundarapuram', 'Thudiyalur', 'Kovaipudur',
  'Ukkadam', 'Perur',
];

export const faqs = [
  { q: 'How much do packers and movers charge in Coimbatore?', a: 'The estimate depends on house size, quantity of goods, moving distance, packing requirements, transportation and additional services. Share your details to request a quotation.' },
  { q: 'Do you provide 1BHK, 2BHK and 3BHK house shifting?', a: 'You can enquire about different household sizes, including 1BHK, 2BHK, 3BHK and independent houses. The arrangements depend on your goods, locations and moving date.' },
  { q: 'Can I enquire about local shifting within Coimbatore?', a: 'Yes. Share your pickup and delivery areas with our team to check local shifting availability.' },
  { q: 'Can I move from Coimbatore to Chennai or Bengaluru?', a: 'You can enquire about intercity relocation to Chennai, Bengaluru, Kerala and other destinations. Share your route and moving details for an estimate.' },
  { q: 'How can I get a free moving quotation?', a: `Call ${business.phone} or submit the enquiry form on this page. Include your pickup location, destination, shifting type and preferred moving date.` },
  { q: 'How early should I contact packers and movers?', a: 'Contact the moving team a few days before your planned move where possible. This gives time to discuss requirements and check availability for your preferred date.' },
  { q: 'Do you provide packing and unpacking assistance?', a: 'Tell us what needs to be packed and unpacked. The available assistance and service inclusions can be discussed when requesting your quotation.' },
];
