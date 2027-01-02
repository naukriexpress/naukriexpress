export type ServiceDocumentGroup = {
  title: string;
  rule: string;
  documents: string[];
};

export type AapleSarkarService = {
  slug: string;
  name: string;
  department: string;
  officialUrl: string;
  officialDetailUrl?: string;
  checklistUrl?: string;
  documents?: ServiceDocumentGroup[];
  documentNote?: string;
};

const PORTAL = "https://aaplesarkar.mahaonline.gov.in/en/Login/Login";
const VIEW_ALL = "https://aaplesarkar.mahaonline.gov.in/en/CommonForm/ViewAllServices";
const SERVICE = "https://aaplesarkar.mahaonline.gov.in/en/Login/Certificate_Documents?ServiceId=";

const catalogue: Array<{ department: string; names: string[] }> = [
  { department: "Revenue Department", names: [
    "Age, Nationality and Domicile Certificate", "Income Certificate", "Temporary Residence Certificate",
    "Senior Citizen Certificate", "Solvency Certificate", "Cultural Programme Permission", "Certified Copy",
    "Small Land Holder Farmer Certificate", "Landless Certificate", "Agriculturist Certificate", "General Affidavit",
    "Certificate of Residence in Hilly Area", "Non Creamy Layer Certificate", "Caste Certificate",
    "Permission for digging land (Minor mineral Extraction) for industrial purpose",
    "Permission to cut any non-scheduled tree for making use of land for industrial purpose"
  ]},
  { department: "Rural Development and Panchayat Raj Department", names: [
    "Birth Certificate", "Death Certificate", "Certificate of Registration of Marriage", "Below Poverty Line Certificate",
    "No Dues Certificate", "Old Age Certificate for Niradhar", "Assessment Certificate"
  ]},
  { department: "Labour Department", names: [
    "Registration of Shop and Establishment", "Renewal of Registration Shop and Establishment",
    "Registration for Principal Employer", "Contract Labour License New Registration",
    "Contract Labour License Renewal", "Beedi and Cigar License", "Registration of Factory", "Factory Renewal",
    "Transfer of Ownership of Steam Boiler within Maharashtra",
    "Issue of Duplicate Certificate for Boiler / Economiser / Welders Certificate",
    "Building and Other Construction Registration", "Motor Transport Workers Registration",
    "Boiler and Economiser Registration Inspection", "Renewal of Certificate of Boilers and Economiser",
    "Approval for Boiler Manufacturer", "Renewal of Approval for Boiler Manufacturer",
    "Approval for Erection of Boiler/Economiser", "Renewal of Approval for Erection of Boiler/Economiser",
    "Approval for Economiser Manufacturer", "Renewal of Approval for Economiser Manufacturer",
    "Approval for Pressure Vessel Manufacturer", "Renewal of Approval for Pressure Vessel Manufacturer",
    "Approval for Pressure Part Manufacturer", "Renewal of Approval for Pressure Part Manufacturer",
    "Approval for Heat Exchanger Manufacturer", "Renewal of Approval for Heat Exchanger Manufacturer",
    "Approval for Small Industrial Boiler Manufacturer", "Renewal of Approval for Small Industrial Boiler Manufacturer",
    "Approval for Boiler/Economiser Repairer", "Renewal of Approval for Boiler/Economiser Repairer",
    "Approval for Pipe Fabricator", "Renewal of Approval for Pipe Fabricator",
    "Registration of Establishment Employing Migrant Workmen",
    "Registration of Establishment Employing Migrant Workmen Amendment",
    "Licence for Recruitment", "Licence for Recruitment of Labourers by Agents Outside Maharashtra",
    "Licence for Employment", "Licence (Old User) for Renewal and Amendment"
  ]},
  { department: "Water Resources Department", names: [
    "Permission for Domestic and Drinking Use of Water for Grampanchayat, Nagar-Palika, Nagar Parishad, Nagarpanchayat and Cantonment Board",
    "Domestic and Industrial Water Permits to Corporations, Private Developers and Special Townships",
    "Sanction of Water Entitlement to WUA", "Certificate of Arrears for Irrigation Water Charges to WUA",
    "Certificate of Arrears of Non-Irrigation Water Charges", "Command Area Certificate",
    "Distance Certificate from Notified River / Reservoir", "Permission for Long Term Lift Irrigation",
    "Industrial Water Permission"
  ]},
  { department: "Industries Department", names: [
    "Gazette Part 2 for Change of Name", "Gazette Part 2 for Change of Date of Birth",
    "Gazette Part 2 for Change of Religion", "Part Two - Sankirna Information and Advertising",
    "IT Park Letter of Intent", "IT Park Unit Registration", "Bio-Tech Park Letter of Intent",
    "Bio-Tech Unit Registration", "Under Incentive Scheme Stamp Duty Certificate",
    "Certificate of Eligibility under Incentive Plan", "Industrial Promotion Subsidy"
  ]},
  { department: "Skill, Employment, Entrepreneurship and Innovation Department", names: [
    "Jobseeker Registration", "Employer Registration",
    "Document Verification of Candidates/Trainees - CTS/ATS Scheme"
  ]},
  { department: "Forest Department", names: [
    "Registration of Tendu Traders / Manufacturers", "Registration of Burad Community for Supply of Bamboo",
    "Compensation for Cattle Kill Caused by Wildlife",
    "Financial Assistance for Human Death or Disability Caused by Wildlife",
    "Compensation for Crop Damage Caused by Wildlife",
    "Permission for Photography in Protected Area during Tourist Season (Circle Level)",
    "Permission for Photography in Protected Area during Tourist Season (More than One Circle)",
    "Communication of Decision Regarding Renewal of Sawmill License",
    "Application for Certifying Non-Forest Land", "Application for Certifying Boundary of a Land from Forest",
    "Registration for Industrial Transit Pass"
  ]},
  { department: "Department of Registration and Stamps (IGR)", names: [
    "e-Search (Free View)", "Valuation Report for Assessment of Stamp Duty (eASR)",
    "Refund of Registration Fee paid by e-Payment System in case of Non-Registration of Document",
    "Certified Copy of Index", "Certified Copy of Document", "Filing of Notice of Intimation",
    "Registration of Document", "Certified Copy of Index at JDR Office",
    "Marriage Celebrated in Other Forms under Special Marriage Act, 1954",
    "Visit Outside Office Regarding Registration", "Authentication of Special Power of Attorney",
    "Certified Copy of Document Registered at Joint District Registrar Office",
    "Deposit, Withdrawal and Opening of Sealed Cover of Will",
    "Solemnization of Marriage under Special Marriage Act, 1954",
    "Certified Copy of Document at JDR Office"
  ]},
  { department: "Co-operation, Marketing and Textiles Department", names: [
    "Deemed Conveyance", "Society Name Registration", "Bye Laws Amendment",
    "Money Lending License Issuance", "Money Lending License Renewal", "Farmer Registration",
    "Chawki Registration", "Reeling Registration"
  ]},
  { department: "Law and Judiciary Department", names: [
    "Registration of Partnership Firms", "Free Legal Aid and Legal Assistance",
    "Registration of Trust as per Bombay Public Trust Act"
  ]},
  { department: "Home Department", names: [
    "Granting Permission to Performance of Foreign Artists in Maharashtra",
    "Attestation of Documents by Home Department", "License for Amplified Sound System",
    "NOC for License for Amusement", "Permission for Peaceful Assembly and Procession",
    "Character Verification for Semi-Government / Private Jobs",
    "NOC for Petrol Pump, Gas Agency, Hotel, Bar etc.", "NOC Arms License Verification",
    "Police Clearance Certificate for Indian Nationals Going Abroad",
    "Police Clearance Certificate for Foreign Nationals",
    "Maharashtra Cinemas (Regulation) Rules, 1966 - Rule 6 (Fixation of Cinemas)",
    "Maharashtra Cinemas (Regulation) Rules, 1966 - Rule 101 (Cinemas Licensing)",
    "Maharashtra Theaters (Regulation) Rules, 1966 - Rule 105 (Renewal of Theater Licenses)",
    "Renewal of Licenses for Places of Public Entertainment",
    "Providing a Copy of the First Information Report (FIR) to the Complainant",
    "Licensing and Regulating Public and Entertainment Programs"
  ]},
  { department: "Transport Department", names: [
    "Issue of Duplicate Driving License", "Issue of Duplicate Registration Certificate",
    "Making Entry of Agreement (Form 34)", "New Vehicle Registration and Delivery of Registration Certificate",
    "Noting of Transfer of Ownership of Vehicle", "Noting of Transfer of Ownership after Death",
    "Issue of NOC for Transfer of Ownership", "Intimation of Change of Address",
    "Notice of Termination of Hire Purchase / Lease / Hypothecation Agreement (Form 35)",
    "Renewal of Driving License", "Temporary Registration", "Registration of Vehicle from Other State (Form 27)",
    "Issue of Learner's License", "Issue of Permanent Driving License",
    "Change of Learner License Address", "Issue of Secondary Learner License",
    "Change of Permanent License", "Change of Biometrics in Permanent License",
    "Permanent License Information", "Approval to Drive a Vehicle Carrying Dangerous Goods",
    "Renewal of Conductor Licence", "Issue of Secondary Conductor Licence",
    "Change of Address in Conductor's Licence / NOC for Change of Address",
    "Correction in Date of Birth in License", "Addition of Class in License",
    "Clubbing of Driving License", "International Driving License (IDP)",
    "New Conductor Badge", "New PSVA - Auto Rickshaw / Taxi / Bus Badge",
    "Driving School License New Application / Certificate Transfer (Form 5)",
    "Renewal of Driving School Certificate", "Obtaining Registration of Certificate Details",
    "Issue of Secondary Permit", "Permanent Surrender of Permit", "Application for Special Permit",
    "Application for Temporary Permit", "Updating Mobile Number on Record for Transport Services",
    "Online Payment of Motor Vehicle Tax", "Online Payment of Environment Tax",
    "Payment of Motor Vehicle Tax by Fleet Owner",
    "Online Application for Transportation of Goods Exceeding Prescribed Measurement",
    "Renewal of Registration", "Noting Non-Use of Vehicle", "Withdrawal of Non-Use of Vehicle",
    "Citizen Self Backlog Module", "Issue / Renewal of Certificate of Fitness",
    "Issue of Duplicate Certificate of Fitness",
    "Application for New Trade Certificate for Dealer, Bank, Retrofitter and Manufacturer",
    "Alteration in Motor Vehicle (Colour, Chassis, Engine, CNG/LPG, Dual Control, Seating)",
    "Application for New PUC Centre", "Conversion of Vehicle from Transport to Non-Transport / City Taxi",
    "Cancellation of Vehicle Registration", "Transfer of Permit / Transfer of Permit to Successor",
    "New Passenger Contract Carriage Permit", "Renewal of Passenger Contract Carriage Permit",
    "Replacement of Passenger Contract Carriage Permit",
    "New State Permit / New Stage Carriage Permit at RTO Office",
    "Renewal of State Permit / Stage Carriage Permit",
    "New National Permit", "Replacement of National Permit",
    "Renewal Authorization of National Permit", "Renewal of National Permit",
    "Permission to Display Advertisements", "Duplicate National Goods Carriage Permit",
    "Checkpost Tax Collection for Vehicles of Other State",
    "New Permit under Reciprocal Agreement including MSRTC (Passenger Stage Carriage)",
    "Renewal of Permit under Reciprocal Agreement (Passenger Stage Carriage)",
    "Replacement of Permit under Reciprocal Agreement (Passenger Stage Carriage)",
    "New Counter Signature for Other States Vehicles (Passenger Stage Carriage)",
    "Renewal of Counter Signature for Other States Vehicles (Passenger Stage Carriage)",
    "Duplicate Counter Signature for Other States Vehicles (Passenger Stage Carriage)",
    "New Counter Signature Permit (Goods Carriage)", "Renewal of Counter Signature Permit (Goods Carriage)",
    "Replacement of Counter Signature Permit (Goods Carriage)",
    "New Sanction Order of Reciprocal Agreement (Passenger Contract Carriage)",
    "New Permit of Reciprocal Agreement (Passenger Contract Carriage)",
    "Renewal of Permit of Reciprocal Agreement (Passenger Contract Carriage)",
    "New Application of All Maharashtra AC Contract Carriage Permit (Sleeper)",
    "Renewal of All Maharashtra AC Contract Carriage Permit (Sleeper)",
    "New Application of All Maharashtra AC Contract Carriage Permit (Sitting)",
    "Renewal of All Maharashtra AC Contract Carriage Permit (Sitting)",
    "New Application of All India Tourist Permit (Only Seater)",
    "Renewal of All India Tourist Permit Authorization (Only Seater)"
  ]},
  { department: "Housing Department - MHADA", names: [
    "Transfer of Tenement (Residential)", "Transfer of Tenement (Non-Residential)",
    "Regularization (Residential)", "Regularization (Non-Residential)", "No Dues Certificate",
    "No Objection Certificate for Mortgage", "Sale Permission for Tenement and Commercial Tenement",
    "Sale Permission for Plot", "BPP Letter", "HPS Letter", "Attested Copy of File",
    "No Objection Certificate for Rent"
  ]},
  { department: "Slum Rehabilitation Authority (SRA) - Mumbai", names: [
    "Services Related to Transfer of Inheritance of Eligible Slum Dwellers",
    "Transfer of Occupancy Certificate of Apartment after 10 Years of Residency",
    "Society Name Registration", "Providing Certified Copies of Rent Deposited in Bank Accounts of Slum Dwellers",
    "Providing Certified Copies of NOC Issued for SRA Proposals",
    "Providing Certified Copies of Annexure VI", "Providing Certified Copies of Opinions on Land Acquisition Proposals",
    "Disposal of Complaints of Slum Dwellers Regarding Rent",
    "Providing Certified Copies of Allotment Orders of PAP Tenements",
    "Providing Certified Copy of Annexure II", "Verification of Survey Slip of Brihanmumbai Slum Survey 2000",
    "Providing Certified Copies of Decision on 3C Proposals",
    "Providing Certified Copies of Occupation Certificate / Approved Plan"
  ]},
  { department: "Slum Rehabilitation Authority (SRA) - Pune", names: [
    "Heir Transfer Services", "Tenement Transfer after 5 Years of Occupancy Certificate",
    "Registration of Co-operative Housing Societies under Slum Rehabilitation Scheme",
    "Decision on Appendix 3 and Appendix 4 Submitted by Ineligible Slum Dwellers",
    "Certified Copy of NOC Issued for Annexure I", "Certified Copy of NOC Issued for Annexure II"
  ]},
  { department: "Maharashtra Jeevan Pradhikaran / Urban Water Services", names: [
    "New Water Connection", "Change Ownership Rights of Water Connection",
    "Change Size of Water Connection", "Disconnect Temporary / Permanent Water Connection",
    "Reconnect Water Connection", "Change in Use of Water Connection", "Prepare Water Bill",
    "Plumber License", "Renewal of Plumber License", "No Dues Certificate",
    "Shifting of Water Connection", "Complaint about Faulty Meter", "Unauthorized Water Connection",
    "Complaint about Water Pressure", "Complaint about Quality of Water"
  ]},
  { department: "Groundwater Surveys and Development Agency", names: [
    "Chemical and Bacteriological Analysis", "Bore / Well Site Survey (Hydrological and Geophysical)"
  ]},
  { department: "Maharashtra Pollution Control Board", names: [
    "Renewal of Consent to Operate (Water Act and Air Act)", "Consent to Establish (Water Act and Air Act)",
    "Consent to Operate (Water Act and Air Act)", "Authorization under Solid Waste Management Rules, 2016",
    "Authorization under Construction and Demolition Waste Management Rules, 2016",
    "Registration under Batteries Waste Management Rules",
    "Application for Amendment in Consent Application",
    "Authorization for Processing / Recycling / Recovery of Hazardous Waste",
    "Combined Consent and Biomedical Waste Authorization for Health Care Establishments",
    "Plastic EPR Registration under Plastic Waste Management Rules, 2016"
  ]},
  { department: "Maharashtra Industrial Development Corporation (MIDC)", names: [
    "Building Maps Approval / Fire NOC", "Final Approval of Fire Brigade",
    "Industrial Building Occupation Certificate", "Permanent Water Connection",
    "NOC for IT Industry in Mumbai Metropolitan Region", "Letter of Intent for IT Industry",
    "Registration of IT Industry"
  ]},
  { department: "Nagpur Municipal Corporation", names: [
    "Marriage Certificate", "Fire NOC"
  ]},
  { department: "Social Justice and Special Assistance Department", names: [
    "Disability Identity Card to Person with Disability", "Senior Citizen Certificate",
    "Scholarship within India", "Financial Assistance to Victim under SC/ST (POA) Act",
    "Admission to Special Schools / Workshop for Person with Disability",
    "Sanjay Gandhi Niradhar Yojana / Shravan Bal Yojana"
  ]},
  { department: "Medical Education and Drug Department - AYUSH", names: [
    "Issue of Character Certificate", "Issue of Study Certificate", "Issue of No Objection Certificate",
    "Issue of No Dues Certificate", "Issue of Minor Wound Certificate",
    "Issue of Discharge Certificate", "Issue of Medical Certificate"
  ]},
  { department: "Medical Education and Drug Department - MIMH / DMER", names: [
    "Issue of MIMH NOC Certificate", "Issue of MIMH Pass Certificate",
    "Issue of MIMH Internship Certificate", "Issue of MIMH Bonafide Certificate",
    "Issue of MIMH No Dues Certificate", "Issue of MIMH Experience Certificate",
    "Issue of DMER Discharge Certificate", "Issue of DMER Character Certificate",
    "Issue of DMER Bonafide Certificate", "Issue of DMER Medical Certificate",
    "Issue of DMER NOC Certificate", "Issue of DMER No Dues Certificate",
    "Issue of DMER Minor Wound Certificate"
  ]},
  { department: "Home Department - Maharashtra Maritime Board", names: [
    "Registration of Vessel", "New Passenger Transport License and Renewal",
    "Permission for Shooting (Films / Ads / Serials)", "Permission for Long Distance Swimming in Creek or Open Sea",
    "Vessel Survey", "Sale of Tide Table", "Sale of Hydrographic Survey Chart"
  ]},
  { department: "Tourism and Cultural Affairs - Gazetteers Department", names: [
    "Provide Gazetteer E-book (CD) Published by Gazetteer Department"
  ]},
  { department: "Tourism and Cultural Affairs - Directorate of Archives", names: [
    "Attested Copies of Preserved Records of Historical Importance",
    "Permission to National and International Research Scholars for Research",
    "CD of Scanned Record", "Photocopies of Preserved Records", "Preserved Records for Research"
  ]},
  { department: "Women and Child Development Department", names: [
    "Providing Orphan Certificates to Orphaned Children"
  ]},
  { department: "Public Health Department", names: [
    "Disability Certificate", "Registration of Genetic Counseling Centre / Genetic Laboratory / Genetic Clinic",
    "Re-registration / Renewal of Genetic Clinic / Ultrasound Clinic / Imaging Centre",
    "Nursing Home Registration", "Registration / Re-registration of Hospital under Human Organ Transplantation Act"
  ]},
  { department: "Tribal Development Department", names: [
    "Government Hostel Facilities to Tribal Boys and Girls", "Pandit Dindayal Upadhyay Swayam Yojna"
  ]},
  { department: "Animal Husbandry and Dairying Department", names: [
    "Compartmentalisation of Poultry Farm", "Certificate for Export of SPF Eggs from Poultry Farm",
    "Proximate Analysis of Nutrients in Animal Feed (1 to 6 Parameters)",
    "Proximate Analysis of Nutrients in Animal Feed (1 to 9 Parameters)",
    "Micronutrients and Heavy Metals in Animal Feed", "Crude Fibers NDF, ADF and ADL",
    "Urea in Animal Feed", "Energy in Animal Feed", "Registration of Pet Shop",
    "Registration of Dog Breeding and Marketing Centre", "Fungal Examination in Animal and Poultry Feed",
    "Health Certificate to Animal for Export", "Supply of Fodder Sapling",
    "Chemical Examination of Meat and Meat Products for Export"
  ]},
  { department: "Department of Fisheries", names: [
    "Fishing Permit to Fishermen", "Registration of Fisheries Society",
    "Online Registration Certificate to Fresh Water Farms / Hatchery",
    "Fishing Vessel Registration", "Fishing License for Fishing Vessels",
    "Taraporewala Fisheries Online Ticketing Service"
  ]},
  { department: "School Education and Sports Department", names: [
    "Sports Marks to Students of 10th and 12th Standard",
    "Verification of Certificates under 5% Reservation Quota for Meritorious Sportsperson",
    "Certificates to Sportspersons for Sports Competitions",
    "D.Ed Mark Sheet Second Copy",
    "Second Mark Sheet and Certificates of Secondary and Higher Secondary Examination",
    "Provisional Certificate of Secondary and Higher Secondary Examination",
    "Marks Verification of Secondary and Higher Secondary Examination",
    "Photocopy of Answer Sheet - Secondary and Higher Secondary Examination",
    "Private Candidate Appearing for Examination",
    "Affiliation of Institution for Government Commercial Certificate Examination",
    "Government Commercial Examination Certificate Correction",
    "Second Copy of Government Commercial Examination Certificate"
  ]},
  { department: "Agriculture Department", names: [
    "Soil and Water Sample Testing", "Testing of Seed Sample", "Testing of Fertilizer Sample",
    "Testing of Insecticide Sample", "License to Deal in Seed (State Level)",
    "License to Manufacture / Deal in Fertilizer (State Level)",
    "License to Manufacture / Deal in Insecticide (State Level)",
    "Registration of Micro-Irrigation System (Drip / Sprinkler) Manufacturer",
    "Issue of Grower Certificate for Import of Planting Material", "Testing of Pesticide Residue",
    "License for Sale of Grafts / Seedlings of Fruit Tree",
    "Duplicate PhD / MSc / UG / PG Degree Certificate", "Duplicate PhD / MSc / UG / PG Marksheet",
    "Duplicate Provisional Passing Certificate", "Duplicate Agri Technical Diploma Certificate",
    "Duplicate Agri Technical Diploma Marksheet", "Duplicate Mali Training Certificate",
    "Registration and Renewal of Mango Farm for Export to European Union (MANGONET)",
    "Registration and Renewal of Pomegranate Farm for Export (ANARNET)",
    "Registration and Renewal of Pomegranate Farm for Export (VEGNET)"
  ]},
  { department: "Finance Department", names: [
    "e-Registration under Maharashtra Value Added Tax Act / Central Sales Tax Act / Profession Tax Act"
  ]},
  { department: "Food, Civil Supplies and Consumer Protection Department", names: [
    "Demand for New Ration Card", "Issue of Manufacturer License", "Renewal of Manufacturer License",
    "Issue of Dealer License", "Renewal of Dealer License", "Issue of Repairer License",
    "Issue of Packaged Goods Registration Certificate", "Issue of Nomination Certificate",
    "Issue of Package Registration Certificate - Importer", "Renewal of Repairer License",
    "Issuance of New Ration Card", "Correction of Name in Ration Card",
    "Inclusion of Names in Ration Card", "Removal of Name in Ration Card",
    "Change of Address in Ration Card", "Duplicate Ration Card (Defective / Torn)",
    "Duplicate Ration Card (Lost)", "Permission for New Ration Shop", "Renewal of Ration Shop License",
    "Retail Kerosene Sales License", "Renewal of Retail Kerosene Sale License",
    "Amendment in Weight or Measure Manufacturer License", "Amendment in Weight or Measure Dealer License",
    "Amendment in Weight or Measure Repairer License",
    "Registration as Manufacturer / Packer / Importer of Package Commodities",
    "Stamping, Verification and Issue Certificates of Weights and Measures"
  ]},
  { department: "Tourism and Cultural Affairs - Directorate of Cultural Affairs", names: [
    "Railway Concession Certificate", "Artist Certificate",
    "Rajshri Shahu Maharaj Senior Literary and Artist Honorarium Scheme"
  ]},
  { department: "Tourism and Cultural Affairs - MTDC", names: [
    "NOC for Stamp Duty", "Registration and Renewal of Mahabhraman Services",
    "Eligibility Certificate", "Registration and Renewal of Bed and Breakfast Services"
  ]},
  { department: "Tourism and Cultural Affairs - Stage Performances Scrutiny Board", names: [
    "Certificate for Organizing Orchestra / Tamasha / Mela / Drama",
    "One Day Program NOC", "Drama Script Approval"
  ]},
  { department: "Land Record Department", names: [
    "Certified Copy of Property Card", "Certified Copy of Property Card - Mumbai Suburban District",
    "Certified Copy of Tippen / Area Book / Field Book / Measurement Map / Gut Map",
    "Certified Copy of Appeal Decisions", "Measurement Case - Very Urgent",
    "Measurement Case - Urgent", "Measurement Case - Ordinary", "Measurement Case - Very Very Urgent",
    "Supply of C Copy after Completion of Measurement", "Sanction of Akarphod in Ripe Pot-Hissa Measurement Cases",
    "Sanction of KJP in Ripe Non-Agriculture Measurement Cases", "Mutation Entry (Undisputed)",
    "Mutation Entry in Missing Link Cases", "Mutation Entry for Road / Reservation / Authority Name",
    "Disputed Mutation Entry", "Separate Property Card after Sub-Division"
  ]},
  { department: "Energy Department", names: [
    "License to Operate Lift", "Permission for Erection of Lift",
    "Permission for Charging of Electrical Installation", "Generating Set Plan Approval",
    "Generating Set Energization", "Generating Set Registration",
    "Application for Plan Approval of Electrical Installation"
  ]},
  { department: "Minority Development Department", names: [
    "Minority Status Certificate to Educational Institution"
  ]},
  { department: "Divyang Kalyan Department", names: [
    "Renewal of Registration Certificate for Aided Special Schools / Workshops / Children's Homes",
    "NOC to NGOs for Filling Vacancies in Aided Schools / Workshops for Persons with Disabilities"
  ]},
  { department: "Soil and Water Conservation Department", names: [
    "Sanction of Water Entitlement to WUAs", "Bill for Arrears of Irrigation Water",
    "Bill for Arrears of Non-Irrigation Water", "Command Area Certificate",
    "Domestic and Drinking Water Permission to Local Bodies and Cantonment Board",
    "Domestic and Industrial Water Permission to Corporations and Private Developers",
    "Industrial Water Permission"
  ]},
  { department: "Brihanmumbai Municipal Corporation", names: [
    "New Water Connection (Non-Slum) (Paid)", "Change in Ownership of Connection (Free)",
    "Change in Size of Connection (Free)", "Temporary / Permanent Disconnection (Free)",
    "Restoration of Connection (Free)", "Change in Use of Connection (Free)",
    "New Plumber License (Paid)", "No Dues Certificate (Free)",
    "Complaint of Non-working Water Meter (Free)", "Complaint of Unauthorized Water Connection (Free)",
    "Complaint of Water Pressure (Free)", "Complaint of Quality of Water (Free)",
    "New Water Connection (Slum) (Paid)", "Generation of Water Bill (Free)",
    "Renewal License of Plumber (Paid)", "Property Division into Sub-divisions (Free)",
    "Property Demolition and Reconstruction Tax (Free)", "Building Permit (IOD) (Paid)",
    "NOC under Health Department for Small Area / LPG Cylinders (Paid)",
    "Tree Trimming Application (Paid)", "Shop and Establishment Registration (Form A)",
    "Notice of Change in Shops and Establishment (Form I)", "Intimation Application for 0 to 9 Employees (Form F)",
    "Cancellation of Shops and Establishment (Form J)", "Overall Complaints (Free)",
    "Murtikar Pandal Permission (Free)", "Nursing Home Registration (Paid)",
    "Nursing Home Renewal (Paid)", "New Health License Application (Paid)",
    "Health License Renewal (Paid)", "New Trade License Application (Paid)",
    "Trade License Renewal (Paid)", "Change in Constitution (Trade License) (Paid)",
    "Duplicate Trade License (Paid)", "Change in Name of Business (Trade License) (Free)",
    "Transfer in Name of Permittee / Partner (Trade License) (Paid)",
    "Change in Number of Partners (Trade License) (Paid)",
    "Cancellation of Trade License (Free)", "Annexure of Property (Free)",
    "Demand Notice (Free)", "Re-assessment (Free)", "New Assessment (Free)", "Marriage Application (Paid)"
  ]},
  { department: "Brihanmumbai Municipal Corporation - IT", names: [
    "Changing the Name of Business (Health)", "Cancellation of License (Health)",
    "Cancellation of License (Projection)", "Cancellation of License (Advertisement)",
    "Change in Name of Business (Glow Sign)", "Cancellation of License (Glow Sign)"
  ]},
  { department: "Directorate of Arts", names: [
    "Re-verification of Rank - Elementary and Intermediate Examination",
    "Provisional Certificate of Line Art Examination", "Duplicate Certificate of Line Art Examination",
    "Correction of Name on Line Art Examination Certificate",
    "Re-verification of Marks in Higher Art Diploma Examination",
    "Duplicate Certificate of Higher Art Diploma Examination",
    "Correction of Name in Marksheet of Higher Arts Diploma Course",
    "Correction of Name in Certificate of Higher Arts Diploma Course",
    "Artist Certificate", "Approval of Clay Model of Statue",
    "No-Objection Certificate for Further Education",
    "Transcripts for Higher Art Diploma Course",
    "Education / Bonafide Certificate", "Character Certificate", "Identity Card",
    "Transcripts for B.F.A. Degree Course"
  ]},
  { department: "Directorate of Technical Education", names: [
    "Library No Due Certificate", "No Due Certificate", "Study / Bonafide Certificate",
    "Character Certificate", "Distribution of Identity Cards", "Return of Original Documents",
    "Leaving Certificate", "Name Correction in Mark Card",
    "Removal of Withheld Remark from Marksheet", "Duplicate Copies of Documents",
    "Revaluation of Marksheet"
  ]},
  { department: "Maharashtra State Board of Technical Education (MSBTE)", names: [
    "MSBTE Transcript Certificate", "MSBTE Duplicate Marksheet", "MSBTE Duplicate Certificate",
    "MSBTE Migration Certificate", "MSBTE Eligibility Certificate (Diploma)",
    "MSBTE Revaluation of Answer Sheet", "MSBTE Corrected Diploma Certificate",
    "MSBTE Corrected Diploma Marksheet", "MSBTE Syllabus Certification"
  ]},
  { department: "University Services", names: [
    "Duplicate Degree Certificate", "Duplicate Marksheet", "Retotaling of Marks",
    "Document Verification", "CET Score Card", "Migration Eligibility Certificate",
    "Distribution of Scholarship", "Admission Extract", "Degree Certificate",
    "Duplicate Migration Certificate", "Removal of Non-completion of Lower Examination",
    "Removal of Withheld from Marksheet", "Duplicate Copies of Documents",
    "Photocopy of Answer Scripts", "Revaluation of Answer Scripts", "Syllabus Certification",
    "Eligibility Certificate (SSLC)", "Consolidated Marksheet", "Passing Certificate",
    "Identity Card", "Original Document", "Provisional Degree Certificate",
    "Verification of Genuineness of Marksheet / Degree Certificate",
    "Re-admission", "Distribution of Marksheet"
  ]},
  { department: "Public Works Department", names: [
    "NOC for Channels (Optical Fiber Cable / Gas / Water Pipeline) across or Parallel to Road",
    "NOC for Road Digging for Utility Infrastructure",
    "NOC for Approach Road to Petrol Pump", "NOC for Building on Roadside",
    "Filling of Potholes under Public Works Department",
    "Registration and Renewal of Contractors in Class 4 and 4A",
    "Registration and Renewal of Contractors in Class 5, 5A and 6",
    "Classification of Contractors in Class 7, 8 and 9"
  ]},
  { department: "State GST Department", names: [
    "e-Registration under Maharashtra VAT / Central Sales Tax / Profession Tax Acts",
    "Returns", "Payment", "e-CST Declaration"
  ]}
];

const documentOverrides: Record<string, {
  officialDetailUrl: string;
  checklistUrl?: string;
  documents: ServiceDocumentGroup[];
  documentNote: string;
}> = {
  "Age, Nationality and Domicile Certificate": {
    officialDetailUrl: SERVICE + "1253",
    checklistUrl: "https://aaplesarkar.mahaonline.gov.in/pdf/Fees%2C%20Procedure%2C%20Checklist_Domicile%20Certificate.pdf",
    documents: [
      { title: "Proof of Identity", rule: "Any 1 document", documents: [
        "PAN Card", "Passport", "RSBY Card", "Aadhaar Card", "Voter ID Card",
        "Driving Licence", "MNREGA Job Card", "Applicant Photograph", "Applicant Signature",
        "Identity Card issued by Government or Semi-Government Organisation"
      ]},
      { title: "Proof of Address", rule: "Any 1 document", documents: [
        "Passport", "Water Bill", "Ration Card", "Aadhaar Card", "Voter ID Card",
        "Telephone Bill", "Driving Licence", "Electricity Bill", "Property Tax Receipt",
        "7/12 and 8A Extract / Rent Receipt"
      ]},
      { title: "Residence Proof", rule: "Any 1 document", documents: [
        "Residence Proof by Talathi", "Residence Proof by Gram Sevak", "Residence Proof by Bill Collector"
      ]},
      { title: "Age Proof (for minors)", rule: "Any 1 document", documents: [
        "SFC Certificate", "Bonafide Certificate", "School Leaving Certificate",
        "Father's Domicile Certificate", "Extract from Primary School Entry"
      ]},
      { title: "Other Documents", rule: "Mandatory declaration; confirm any additional evidence on the official portal", documents: [
        "Self-Declaration", "Any other supporting document as applicable"
      ]}
    ],
    documentNote: "This checklist is transcribed from the official Aaple Sarkar domicile checklist PDF. The PDF is an older publication; verify the current upload list on the official service page before submitting."
  },
  "Income Certificate": {
    officialDetailUrl: SERVICE + "1251",
    checklistUrl: "https://aaplesarkar.mahaonline.gov.in/pdf/Fees%2C%20Procedure%2C%20Checklist_Income%20Certificate.pdf",
    documents: [
      { title: "Proof of Identity", rule: "Any 1 document", documents: [
        "PAN Card", "Passport", "RSBY Card", "Aadhaar Card", "Voter ID Card",
        "Driving Licence", "MNREGA Job Card", "Applicant Photograph",
        "Identity Card issued by Government or Semi-Government Organisation"
      ]},
      { title: "Proof of Address", rule: "Any 1 document", documents: [
        "Passport", "Water Bill", "Ration Card", "Aadhaar Card", "Voter ID Card",
        "Telephone Bill", "Driving Licence", "Electricity Bill", "Property Tax Receipt",
        "7/12 and 8A Extract / Rent Receipt"
      ]},
      { title: "Age Proof (in case of minor)", rule: "Any 1 document", documents: [
        "SFC Certificate", "Birth Certificate", "Bonafide Certificate",
        "School Leaving Certificate", "Extract from Primary School Entry"
      ]},
      { title: "Other Documents", rule: "As required for the case; self-declaration is listed as mandatory", documents: [
        "Medical / Health Officer Certificate where medical facility is being claimed",
        "Any other supporting document apart from the listed documents", "Self-Declaration"
      ]}
    ],
    documentNote: "This list is based on the official Aaple Sarkar Income Certificate checklist. The official portal may ask for additional income and family-related evidence depending on the application."
  },
  "Caste Certificate": {
    officialDetailUrl: SERVICE + "1284",
    checklistUrl: "https://aaplesarkar.mahaonline.gov.in/pdf/Fees%2C%20Procedure%2C%20Checklist_Caste%20Certificate.pdf",
    documents: [
      { title: "Proof of Identity", rule: "Any 1 document", documents: [
        "PAN Card", "Passport", "RSBY Card", "MNREGA Job Card", "Driving Licence",
        "Applicant Photograph", "Identity Card issued by Government or Semi-Government Organisation"
      ]},
      { title: "Proof of Address", rule: "Any 1 document", documents: [
        "Passport", "Water Bill", "Ration Card", "Aadhaar Card", "Voter ID Card",
        "Telephone Bill", "Driving Licence", "Electricity Bill", "Property Tax Receipt",
        "7/12 and 8A Extract / Rent Receipt"
      ]},
      { title: "Other Caste / Residence Evidence", rule: "Any 1 appropriate supporting document; exact choice depends on applicant's case", documents: [
        "Documentary evidence regarding caste and ordinary place of residence before the caste notification",
        "Affidavit", "8A Extract", "7/12 Extract", "Caste Validity / Relative's Caste Certificate",
        "School Leaving Certificate", "Father's / Grandfather's School Leaving Certificate",
        "Father's Caste Certificate", "Relative's Caste Certificate", "Kotwal Book Extract",
        "Talathi / Gram Panchayat / Nagar Parishad Residence Proof"
      ]}
    ],
    documentNote: "The live official service page contains an extended list of case-specific supporting records. Check the official details page for the complete options and the documents applicable to your caste and family history."
  },
  "Non Creamy Layer Certificate": {
    officialDetailUrl: SERVICE + "1286",
    documents: [
      { title: "Proof of Identity", rule: "Any 1 document", documents: [
        "PAN Card", "Passport", "Aadhaar Card", "Voter ID Card", "Driving Licence"
      ]},
      { title: "Proof of Address", rule: "Any 1 document", documents: [
        "Passport", "Water Bill", "Ration Card", "Aadhaar Card", "Voter ID Card",
        "Driving Licence", "Electricity Bill", "Property Tax Receipt", "7/12 and 8A Extract / Rent Receipt"
      ]},
      { title: "Mandatory Documents", rule: "All listed documents are mandatory", documents: [
        "Income Proof", "Caste Certificate"
      ]}
    ],
    documentNote: "These groups are taken from the official Aaple Sarkar Non Creamy Layer checklist. Check the official service page for any further case-specific requirements."
  }
};

function slugify(value: string) {
  return value.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const seen = new Map<string, number>();
export const AAPLE_SARKAR_SERVICES: AapleSarkarService[] = catalogue.flatMap((group) =>
  group.names.map((name) => {
    const base = slugify(name);
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    const override = documentOverrides[name];
    const slug = count === 1 ? base : base + "-" + count;
    return {
      slug,
      name,
      department: group.department,
      officialUrl: override?.officialDetailUrl ?? PORTAL,
      officialDetailUrl: override?.officialDetailUrl,
      checklistUrl: override?.checklistUrl,
      documents: override?.documents,
      documentNote: override?.documentNote ??
        "A service-specific document checklist was not available in the public page extract during this review. Use the Official Details button to confirm the current requirements before applying."
    };
  })
);

export const AAPLE_SARKAR_PORTAL_URL = PORTAL;
export const AAPLE_SARKAR_CATALOGUE_URL = VIEW_ALL;
