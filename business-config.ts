/**
 * BUSINESS CONFIGURATION FILE
 * 
 * This file contains all the customizable business information and demo data.
 * Simply update the values below to customize the app for your business.
 * 
 * Instructions:
 * 1. Replace all business information with your company details
 * 2. Update demo data with your real data (or keep for testing)
 * 3. Save the file and rebuild the app
 */

// ========================================
// BUSINESS INFORMATION
// ========================================

export const BUSINESS_INFO = {
  // Company Details
  name: "Nerho.com",
  legalName: "Nerho.com Inc.",
  
  // Contact Information
  address: "123 Solar Way, Lagos, Nigeria",
  phone: "+234 123 456 7890",
  email: "info@nerho.com",
  website: "www.nerho.com",
  
  // Tax & Registration
  taxId: "TAX-123456789",
  registrationNumber: "RC-987654321",
  
  // Banking Details (for invoices)
  bankName: "First Bank",
  accountName: "Nerho.com Inc.",
  accountNumber: "1234567890",
  
  // Invoice Settings
  invoicePrefix: "INV",
  invoiceTerms: "Payment is due within 30 days. Late payments may incur fees.",
  invoiceNotes: "Thank you for your business!",
  
  // Branding
  primaryColor: "#4A90E2",
  logo: null, // Set to image URL if you have a logo
};

// ========================================
// USER ACCOUNTS (DEFAULT LOGIN)
// ========================================

export const DEFAULT_USERS = [
  {
    id: 1,
    username: "admin",
    password: "admin123", // CHANGE THIS IN PRODUCTION!
    role: "admin",
    name: "Admin User"
  },
  {
    id: 2,
    username: "manager",
    password: "manager123", // CHANGE THIS IN PRODUCTION!
    role: "manager",
    name: "Manager User"
  },
  {
    id: 3,
    username: "sales",
    password: "sales123", // CHANGE THIS IN PRODUCTION!
    role: "sales",
    name: "Sales User"
  }
];

// ========================================
// DEMO DATA CONFIGURATION
// ========================================

export const DEMO_CONFIG = {
  // Set to false to start with empty data
  useDemoData: true,
  
  // Demo customers count
  customerCount: 10,
  
  // Demo invoices count
  invoiceCount: 8,
  
  // Demo inventory items count
  inventoryCount: 20,
  
  // Demo employees count
  employeeCount: 6,
};

// ========================================
// DEMO CUSTOMERS DATA
// ========================================

export const DEMO_CUSTOMERS = [
  { id: 1, name: "Acme Corporation", email: "contact@acme.com", phone: "+1-555-0101", address: "123 Business Ave, New York, NY", status: "active", totalSpent: 125000 },
  { id: 2, name: "TechStart Ltd", email: "info@techstart.io", phone: "+1-555-0102", address: "456 Innovation Dr, San Francisco, CA", status: "active", totalSpent: 89000 },
  { id: 3, name: "Global Solutions Inc", email: "sales@globalsol.com", phone: "+1-555-0103", address: "789 Enterprise Blvd, Austin, TX", status: "active", totalSpent: 210000 },
  { id: 4, name: "Bright Ideas Co", email: "hello@brightideas.com", phone: "+1-555-0104", address: "321 Creative Lane, Seattle, WA", status: "active", totalSpent: 45000 },
  { id: 5, name: "Metro Services", email: "contact@metroservices.net", phone: "+1-555-0105", address: "654 Urban Street, Chicago, IL", status: "inactive", totalSpent: 12000 },
  { id: 6, name: "Future Tech", email: "info@futuretech.ai", phone: "+1-555-0106", address: "987 Tomorrow Road, Boston, MA", status: "active", totalSpent: 178000 },
  { id: 7, name: "Prime Industries", email: "sales@primeindustries.com", phone: "+1-555-0107", address: "147 Industry Park, Detroit, MI", status: "active", totalSpent: 95000 },
  { id: 8, name: "Swift Logistics", email: "ops@swiftlog.com", phone: "+1-555-0108", address: "258 Transport Way, Denver, CO", status: "active", totalSpent: 67000 },
  { id: 9, name: "Green Earth Solutions", email: "contact@greenearth.org", phone: "+1-555-0109", address: "369 Eco Drive, Portland, OR", status: "active", totalSpent: 134000 },
  { id: 10, name: "Digital Dynamics", email: "hello@digitaldyn.com", phone: "+1-555-0110", address: "741 Tech Plaza, Miami, FL", status: "active", totalSpent: 56000 },
];

// ========================================
// DEMO INVENTORY CATEGORIES
// ========================================

export const DEMO_INVENTORY = {
  categories: [
    {
      id: 'solar-panels',
      name: 'Solar Panels',
      description: 'High-efficiency solar panels',
      totalItems: 8,
      subcategories: [
        { id: 'monocrystalline', name: 'Monocrystalline Panels', itemCount: 4 },
        { id: 'polycrystalline', name: 'Polycrystalline Panels', itemCount: 4 },
      ]
    },
    {
      id: 'inverters',
      name: 'Inverters',
      description: 'Power conversion systems',
      totalItems: 5,
      subcategories: [
        { id: 'string', name: 'String Inverters', itemCount: 3 },
        { id: 'micro', name: 'Micro Inverters', itemCount: 2 },
      ]
    },
    {
      id: 'batteries',
      name: 'Batteries',
      description: 'Energy storage solutions',
      totalItems: 4,
      subcategories: [
        { id: 'lithium', name: 'Lithium-Ion Batteries', itemCount: 2 },
        { id: 'lead-acid', name: 'Lead-Acid Batteries', itemCount: 2 },
      ]
    },
    {
      id: 'accessories',
      name: 'Accessories',
      description: 'Installation and mounting equipment',
      totalItems: 3,
      subcategories: [
        { id: 'mounting', name: 'Mounting Kits', itemCount: 2 },
        { id: 'cables', name: 'Cables & Connectors', itemCount: 1 },
      ]
    },
  ],
  
  items: [
    // Solar Panels - Monocrystalline
    { id: 101, name: "Premium Mono 400W", category: "solar-panels", subcategory: "monocrystalline", sku: "SP-M400", quantity: 45, price: 250, status: "in-stock" },
    { id: 102, name: "Mono 350W Standard", category: "solar-panels", subcategory: "monocrystalline", sku: "SP-M350", quantity: 60, price: 200, status: "in-stock" },
    { id: 103, name: "Mono 450W Pro", category: "solar-panels", subcategory: "monocrystalline", sku: "SP-M450", quantity: 12, price: 300, status: "low-stock" },
    { id: 104, name: "Mono 300W Economy", category: "solar-panels", subcategory: "monocrystalline", sku: "SP-M300", quantity: 80, price: 180, status: "in-stock" },
    
    // Solar Panels - Polycrystalline
    { id: 105, name: "Poly 380W Standard", category: "solar-panels", subcategory: "polycrystalline", sku: "SP-P380", quantity: 50, price: 190, status: "in-stock" },
    { id: 106, name: "Poly 340W Budget", category: "solar-panels", subcategory: "polycrystalline", sku: "SP-P340", quantity: 70, price: 160, status: "in-stock" },
    { id: 107, name: "Poly 420W Premium", category: "solar-panels", subcategory: "polycrystalline", sku: "SP-P420", quantity: 8, price: 220, status: "low-stock" },
    { id: 108, name: "Poly 280W Entry", category: "solar-panels", subcategory: "polycrystalline", sku: "SP-P280", quantity: 0, price: 140, status: "out-of-stock" },
    
    // Inverters - String
    { id: 201, name: "String Inverter 5kW", category: "inverters", subcategory: "string", sku: "INV-S5K", quantity: 25, price: 800, status: "in-stock" },
    { id: 202, name: "String Inverter 10kW", category: "inverters", subcategory: "string", sku: "INV-S10K", quantity: 15, price: 1500, status: "in-stock" },
    { id: 203, name: "String Inverter 3kW", category: "inverters", subcategory: "string", sku: "INV-S3K", quantity: 30, price: 600, status: "in-stock" },
    
    // Inverters - Micro
    { id: 204, name: "Micro Inverter 300W", category: "inverters", subcategory: "micro", sku: "INV-M300", quantity: 100, price: 150, status: "in-stock" },
    { id: 205, name: "Micro Inverter 500W", category: "inverters", subcategory: "micro", sku: "INV-M500", quantity: 50, price: 200, status: "in-stock" },
    
    // Batteries
    { id: 301, name: "Li-Ion 10kWh Storage", category: "batteries", subcategory: "lithium", sku: "BAT-LI10", quantity: 10, price: 3500, status: "low-stock" },
    { id: 302, name: "Li-Ion 15kWh Pro", category: "batteries", subcategory: "lithium", sku: "BAT-LI15", quantity: 5, price: 5000, status: "low-stock" },
    { id: 303, name: "Lead-Acid 200Ah", category: "batteries", subcategory: "lead-acid", sku: "BAT-LA200", quantity: 40, price: 400, status: "in-stock" },
    { id: 304, name: "Lead-Acid 150Ah", category: "batteries", subcategory: "lead-acid", sku: "BAT-LA150", quantity: 60, price: 300, status: "in-stock" },
    
    // Accessories
    { id: 401, name: "Roof Mount Kit", category: "accessories", subcategory: "mounting", sku: "ACC-RMK", quantity: 100, price: 80, status: "in-stock" },
    { id: 402, name: "Ground Mount Kit", category: "accessories", subcategory: "mounting", sku: "ACC-GMK", quantity: 50, price: 120, status: "in-stock" },
    { id: 403, name: "Cable Set 20m", category: "accessories", subcategory: "cables", sku: "ACC-CAB20", quantity: 200, price: 50, status: "in-stock" },
  ]
};

// ========================================
// DEMO EMPLOYEES
// ========================================

export const DEMO_EMPLOYEES = [
  { id: 1, name: "John Smith", position: "Installation Manager", phone: "+1-555-1001", email: "john.smith@company.com", status: "available" },
  { id: 2, name: "Sarah Johnson", position: "Senior Technician", phone: "+1-555-1002", email: "sarah.j@company.com", status: "on-job" },
  { id: 3, name: "Mike Davis", position: "Solar Technician", phone: "+1-555-1003", email: "mike.d@company.com", status: "available" },
  { id: 4, name: "Emily Chen", position: "Electrical Engineer", phone: "+1-555-1004", email: "emily.c@company.com", status: "on-job" },
  { id: 5, name: "Robert Brown", position: "Installation Technician", phone: "+1-555-1005", email: "robert.b@company.com", status: "on-leave" },
  { id: 6, name: "Lisa Anderson", position: "Quality Inspector", phone: "+1-555-1006", email: "lisa.a@company.com", status: "available" },
];

// ========================================
// CURRENCY & LOCALE SETTINGS
// ========================================

export const LOCALE_SETTINGS = {
  currency: "USD",
  currencySymbol: "$",
  locale: "en-US",
  dateFormat: "MM/DD/YYYY",
  timezone: "America/New_York",
};

// ========================================
// HELPER FUNCTION TO FORMAT CURRENCY
// ========================================

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat(LOCALE_SETTINGS.locale, {
    style: 'currency',
    currency: LOCALE_SETTINGS.currency,
  }).format(amount);
};

// ========================================
// HELPER TO UPDATE BUSINESS INFO
// ========================================

export const updateBusinessInfo = (newInfo: Partial<typeof BUSINESS_INFO>) => {
  Object.assign(BUSINESS_INFO, newInfo);
};
