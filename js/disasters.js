const disasterList = document.getElementById("disasterList");

const disasters = [
  {
    year: "2001",
    title: "Drought in Balochistan and Sindh",
    type: "Drought",
    regions: "Balochistan, Sindh",
    impact: "Water scarcity, crop losses, and livestock stress in arid districts.",
    lesson: "Improve water storage, drought‑resistant crops, and early warning." 
  },
  {
    year: "2002",
    title: "Quetta Earthquake",
    type: "Earthquake",
    regions: "Quetta, Balochistan",
    impact: "Moderate earthquake damaged buildings and infrastructure in Quetta region.",
    lesson: "Strengthen building codes in seismic zones and conduct regular drills." 
  },
  {
    year: "2003",
    title: "Islamabad Margalla Hotel Collapse",
    type: "Infrastructure Failure",
    regions: "Islamabad",
    impact: "Building collapse during construction caused multiple casualties.",
    lesson: "Enforce construction safety standards and regular inspections." 
  },
  {
    year: "2005",
    title: "Kashmir Earthquake",
    type: "Earthquake",
    regions: "Azad Jammu & Kashmir, Khyber Pakhtunkhwa, Islamabad",
    impact: "Magnitude 7.6 earthquake killed over 73,000 people, severe damage to Muzaffarabad, Balakot, and Islamabad.",
    lesson: "Enforce seismic building codes and community drills nationwide." 
  },
  {
    year: "2007",
    title: "Cyclone Yemyin Impact",
    type: "Cyclone",
    regions: "Coastal Sindh and Balochistan",
    impact: "Storm surge, flooding, and wind damage to coastal infrastructure and communities.",
    lesson: "Strengthen coastal defenses and cyclone warning systems." 
  },
  {
    year: "2008",
    title: "Lahore Bombing Attacks",
    type: "Man-made Disaster",
    regions: "Lahore, Punjab",
    impact: "Multiple terrorist attacks caused casualties and strained emergency services.",
    lesson: "Enhance security measures and emergency medical response capacity." 
  },
  {
    year: "2010",
    title: "Nationwide Monsoon Floods",
    type: "Flood",
    regions: "Across Pakistan - Punjab, Sindh, KPK, Balochistan",
    impact: "Worst floods in Pakistan's history affecting 20 million people, extensive damage in Multan, Sukkur, and Nowshera.",
    lesson: "Strengthen river management, flood‑plain planning, and evacuation systems." 
  },
  {
    year: "2011",
    title: "Sindh and Punjab Floods",
    type: "Flood",
    regions: "Sindh, Punjab",
    impact: "Extended inundation affecting crops, homes in Badin, Thatta, and southern Punjab districts.",
    lesson: "Improve drainage systems and emergency shelter capacity." 
  },
  {
    year: "2012",
    title: "Balochistan and KPK Earthquakes",
    type: "Earthquake",
    regions: "Balochistan, Khyber Pakhtunkhwa",
    impact: "Series of earthquakes damaged remote communities and infrastructure.",
    lesson: "Build earthquake-resistant structures in vulnerable areas." 
  },
  {
    year: "2013",
    title: "Awaran Earthquake",
    type: "Earthquake",
    regions: "Awaran, Balochistan",
    impact: "Magnitude 7.7 earthquake destroyed villages, remote communities suffered housing collapse.",
    lesson: "Reinforce rural structures and improve emergency road access." 
  },
  {
    year: "2014",
    title: "Peshawar School Attack",
    type: "Man-made Disaster",
    regions: "Peshawar, Khyber Pakhtunkhwa",
    impact: "Terrorist attack on Army Public School caused massive casualties requiring extensive emergency response.",
    lesson: "Strengthen security protocols and trauma care facilities." 
  },
  {
    year: "2015",
    title: "Nationwide Heatwave Crisis",
    type: "Heatwave",
    regions: "Karachi, Lahore, Multan, other cities",
    impact: "Extreme heat over 45°C killed over 2,000 people across major cities, hospitals overwhelmed.",
    lesson: "Establish cooling centers, heat action plans, and public awareness campaigns." 
  },
  {
    year: "2016",
    title: "Lahore Park Bombing",
    type: "Man-made Disaster",
    regions: "Lahore, Punjab",
    impact: "Explosion in Gulshan-e-Iqbal Park caused mass casualties and emergency response mobilization.",
    lesson: "Enhance public safety measures and emergency medical services." 
  },
  {
    year: "2017",
    title: "Seasonal Monsoon Flooding",
    type: "Flood",
    regions: "Punjab, Khyber Pakhtunkhwa",
    impact: "Heavy rains caused flooding in Sialkot, Narowal, and KPK districts with crop damage.",
    lesson: "Community preparedness and rapid drainage response systems." 
  },
  {
    year: "2018",
    title: "Rawalpindi Gas Pipeline Explosion",
    type: "Industrial Disaster",
    regions: "Rawalpindi, Punjab",
    impact: "Gas pipeline explosion caused casualties and property damage in residential area.",
    lesson: "Regular pipeline inspections and safety infrastructure upgrades." 
  },
  {
    year: "2019",
    title: "Urban Flooding in Major Cities",
    type: "Urban Flooding",
    regions: "Karachi, Lahore, Islamabad, Peshawar",
    impact: "Record rainfall overwhelmed drainage systems across major cities causing traffic chaos and property damage.",
    lesson: "Invest in storm‑water infrastructure and urban planning nationwide." 
  },
  {
    year: "2020",
    title: "Lahore Plane Crash",
    type: "Aviation Disaster",
    regions: "Karachi (affected Lahore-bound flight)",
    impact: "PIA aircraft crash in Model Colony caused casualties in residential area.",
    lesson: "Improve aviation safety protocols and emergency response readiness." 
  },
  {
    year: "2021",
    title: "Murree Snow Tragedy",
    type: "Weather Disaster",
    regions: "Murree, Punjab",
    impact: "Heavy snowfall trapped thousands of tourists in vehicles, causing 23 deaths from hypothermia.",
    lesson: "Implement tourist capacity limits and winter emergency protocols." 
  },
  {
    year: "2022",
    title: "Historic Monsoon Floods",
    type: "Flood",
    regions: "Sindh, Balochistan, Punjab, KPK",
    impact: "Catastrophic flooding affecting 33 million people, severe damage in Dadu, Jaffarabad, Rajanpur, and Swat districts.",
    lesson: "Climate-resilient housing, flood early warning systems, and disaster preparedness." 
  },
  {
    year: "2023",
    title: "Peshawar Mosque Blast",
    type: "Man-made Disaster",
    regions: "Peshawar, Khyber Pakhtunkhwa",
    impact: "Explosion at police mosque caused significant casualties and emergency response.",
    lesson: "Strengthen security measures and trauma care capabilities." 
  },
  {
    year: "2023",
    title: "Faisalabad Industrial Fires",
    type: "Fire Disaster",
    regions: "Faisalabad, Punjab",
    impact: "Multiple factory fires caused casualties due to inadequate safety measures in industrial zone.",
    lesson: "Enforce building safety codes and fire escape regulations." 
  },
  {
    year: "2024",
    title: "Nationwide Power Crisis and Heatwave",
    type: "Infrastructure / Heatwave",
    regions: "Major cities nationwide",
    impact: "Extended blackouts during extreme heat affected millions across Lahore, Karachi, Multan, causing health emergencies.",
    lesson: "Stabilize national power grid and establish emergency cooling centers." 
  },
  {
    year: "2024",
    title: "Quetta Water Shortage Crisis",
    type: "Infrastructure / Drought",
    regions: "Quetta, Balochistan",
    impact: "Severe water scarcity affected millions, hospitals and essential services struggled.",
    lesson: "Develop sustainable water management and storage infrastructure." 
  },
  {
    year: "2025",
    title: "Islamabad Flash Floods",
    type: "Urban Flooding",
    regions: "Islamabad, Rawalpindi",
    impact: "Sudden heavy rainfall caused flash floods damaging infrastructure and displacing residents.",
    lesson: "Upgrade storm drainage systems and early warning mechanisms." 
  },
  {
    year: "2025",
    title: "Multan Dengue and Health Crisis",
    type: "Health Emergency",
    regions: "Multan, Southern Punjab",
    impact: "Severe dengue outbreak during monsoon overwhelmed healthcare facilities.",
    lesson: "Intensify vector control measures and healthcare capacity building." 
  }
];

function renderDisasters() {
  if (!disasterList) return;
  disasterList.innerHTML = "";

  disasters.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${item.year} • ${item.title}</h3>
      <p><span class="tag">${item.type}</span> <span class="tag">${item.regions}</span></p>
      <p><strong>Impact:</strong> ${item.impact}</p>
      <p><strong>Preparedness note:</strong> ${item.lesson}</p>
    `;
    disasterList.appendChild(card);
  });
}

renderDisasters();
