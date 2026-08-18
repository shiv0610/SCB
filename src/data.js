export const initialDraft = {
  personal: {
    fullName: 'Priya Sharma',
    dob: '1990-08-15',
    mobile: '+91 98765 43210',
    email: 'priya.sharma@gmail.com',
    pan: 'ABCOE1234F',
    aadhaar: '1234 5678 9012',
    address: '123, MG Road, Bangalore, Karnataka',
    city: 'Bangalore',
    state: 'Karnataka',
    pin: '560001',
  },
  employment: {
    type: 'Salaried',
    company: 'Standard Chartered Bank',
    designation: 'Software Engineer',
    experience: '3 Years',
    monthlyIncome: '₹ 85,000',
    annualIncome: '₹ 10,20,000',
    officeAddress: 'Prestige Tech Park, Marathahalli, Bangalore, Karnataka',
    workEmail: 'priya.sharma@sc.com',
  },
  loan: {
    loanType: 'Personal Loan',
    amount: '₹ 5,00,000',
    purpose: 'Home Renovation',
    tenure: '36 Months',
    source: '',
  },
  eligibility: {
    fullName: 'Priya Sharma',
    pan: 'ABCOE1234F',
    dob: '1992-06-15',
    mobile: '98765 43210',
    email: 'priya.sharma@gmail.com',
    authorised: true,
  },
  documents: {
    identity: true,
    address: false,
    income: false,
    bank: false,
    photo: false,
  },
};

export const loanTypes = [
  {
    id: 'personal',
    name: 'Personal Loan',
    description: 'For personal expenses, travel, medical emergencies and more.',
    rate: '10.49% p.a.',
    icon: 'user',
  },
  {
    id: 'home',
    name: 'Home Loan',
    description: 'For buying, building or renovating your dream home.',
    rate: '8.65% p.a.',
    icon: 'home',
  },
  {
    id: 'car',
    name: 'Car Loan',
    description: 'For buying your new or used car with ease.',
    rate: '9.25% p.a.',
    icon: 'car',
  },
];

export const personalSteps = ['Personal Info', 'Employment', 'Loan Details', 'Documents', 'Review'];
export const loanSteps = ['Loan Details', 'Personal Details', 'Employment Details', 'Documents', 'Review & Submit', 'Confirmation'];

export const applications = [
  {
    id: 'SCBPLN20240517001',
    shortId: 'LA20240001',
    type: 'Personal Loan',
    amount: '₹5,00,000',
    status: 'Under Review',
    dashboardStatus: 'In Progress',
    appliedOn: '17 May 2024',
  },
  {
    id: 'SCBHLN20240415002',
    shortId: 'LA20240002',
    type: 'Home Loan',
    amount: '₹25,00,000',
    status: 'Approved',
    dashboardStatus: 'Approved',
    appliedOn: '15 May 2024',
  },
  {
    id: 'SCBCLN20240310003',
    type: 'Car Loan',
    amount: '₹8,00,000',
    status: 'Rejected',
    appliedOn: '10 Mar 2024',
  },
  {
    id: 'SCBELN20240205004',
    type: 'Education Loan',
    amount: '₹12,00,000',
    status: 'Document Pending',
    appliedOn: '05 Feb 2024',
  },
];

export const documentTypes = [
  { id: 'identity', title: 'Identity Proof (Aadhaar / PAN)', subtitle: 'Upload Front & Back' },
  { id: 'address', title: 'Address Proof', subtitle: 'Electricity Bill / Passport / Driving License' },
  { id: 'income', title: 'Income Proof', subtitle: 'Salary Slip / Form 16 / ITR' },
  { id: 'bank', title: 'Bank Statement', subtitle: 'Last 6 Months' },
  { id: 'photo', title: 'Photograph', subtitle: 'Passport Size Photo' },
];
