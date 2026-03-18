import { mutation, query } from './_generated/server'
import { v } from 'convex/values'

const stockItemSeeds = [
  {
    legacyId: '1',
    code: 'HPSPP 25KLS',
    name: '(HPS PREM. 25KLS.) PRE-STARTER PELLET PREMIUM',
    categoryName: 'FEEDS/B-MEG',
    categoryGroupName: 'B-MEG',
    unit: '0',
    latestCost: 1396,
    minInventory: 0,
    quantityOnHand: 0,
    description: '',
    fixedRunningCost: 'Capital',
    encoder: 'Albert dela Cerna (SERVER2)',
    lastUpdateAt: '04/15/2025 08:31 AM',
    lastUpdateBy: 'Albert dela Cerna (SERVER2)',
    isActive: true,
  },
  {
    legacyId: '2',
    code: 'XP GESTPRO',
    name: 'ELITE XP GESTAPRO, PELLET 50KG',
    categoryName: 'FEEDS/ELITE',
    categoryGroupName: 'ELITE',
    unit: '50KG',
    latestCost: 1519,
    minInventory: 30,
    quantityOnHand: 132,
    description: 'Moving stock for purchases and stock transfer entries.',
    fixedRunningCost: 'Capital',
    encoder: 'Iezi (DESKTOP8)',
    lastUpdateAt: '04/11/2025 11:04 AM',
    lastUpdateBy: 'Iezi (DESKTOP8)',
    isActive: true,
  },
  {
    legacyId: '3',
    code: 'XP LACT',
    name: 'ELITE XP LACTATE, PELLET 50KG',
    categoryName: 'FEEDS/ELITE',
    categoryGroupName: 'ELITE',
    unit: '50KG',
    latestCost: 1755,
    minInventory: 20,
    quantityOnHand: 88,
    description: 'Frequently paired with gestapro orders.',
    fixedRunningCost: 'Capital',
    encoder: 'Iezi (DESKTOP8)',
    lastUpdateAt: '04/11/2025 11:04 AM',
    lastUpdateBy: 'Iezi (DESKTOP8)',
    isActive: true,
  },
  {
    legacyId: '4',
    code: 'INT 2000',
    name: 'INTEGRA 2000',
    categoryName: 'MEDS/INTEGRA',
    categoryGroupName: 'MEDS',
    unit: 'PCS',
    latestCost: 1926.98,
    minInventory: 10,
    quantityOnHand: 6,
    description: 'Shown in the stock in sample from the PDF.',
    fixedRunningCost: 'Capital',
    encoder: 'Kristoffer Ian Lapaz (IAN)',
    lastUpdateAt: '04/15/2025 09:10 AM',
    lastUpdateBy: 'Kristoffer Ian Lapaz (IAN)',
    isActive: true,
  },
  {
    legacyId: '5',
    code: 'GALLIMAX 1',
    name: 'GALLIMAX 1 BOOSTER CRUMBLE, 50KG',
    categoryName: 'FEEDS/GALLIMAX',
    categoryGroupName: 'GALLIMAX',
    unit: '50KG',
    latestCost: 1883,
    minInventory: 25,
    quantityOnHand: 120,
    description: 'Legacy sample item used in purchases.',
    fixedRunningCost: 'Capital',
    encoder: 'Albert dela Cerna (WHITEHEAD)',
    lastUpdateAt: '04/12/2025 10:42 AM',
    lastUpdateBy: 'Albert dela Cerna (WHITEHEAD)',
    isActive: true,
  },
  {
    legacyId: '6',
    code: 'PELAYER',
    name: 'P.E. LAYER FEED',
    categoryName: 'FEEDS/LAYER',
    categoryGroupName: 'LAYER',
    unit: '50KG',
    latestCost: 1894,
    minInventory: 15,
    quantityOnHand: 54,
    description: 'Used by direct stock out entries.',
    fixedRunningCost: 'Capital',
    encoder: 'Warehouse Desk',
    lastUpdateAt: '03/17/2025 02:11 PM',
    lastUpdateBy: 'Warehouse Desk',
    isActive: true,
  },
] as const

const branchSeeds = [
  {
    legacyId: '1',
    code: '04',
    name: 'HERNANS BANSALAN',
    inCharge: 'GONZAGA, DEAN',
    aps: 'ALFECHE, RICKS MICHAEL',
    farmCustomer: false,
    remarks: 'OPENING 2001',
    encoder: 'Albert dela Cerna (USER1)',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Albert dela Cerna (USER1)',
    isActive: true,
  },
  {
    legacyId: '2',
    code: '05',
    name: 'HERNANS DIGOS',
    inCharge: 'LAPAZ, KRISTOFFER IAN',
    aps: 'ALFECHE, RICKS MICHAEL',
    farmCustomer: false,
    remarks: 'MAIN BODEGA',
    encoder: 'Iezi (DESKTOP8)',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Iezi (DESKTOP8)',
    isActive: true,
  },
  {
    legacyId: '3',
    code: '06',
    name: 'HERNANS MATANAO',
    inCharge: 'DELA CERNA, ALBERT',
    aps: 'WAREHOUSE DESK',
    farmCustomer: true,
    remarks: 'FARM CUSTOMER ENABLED',
    encoder: 'Warehouse Desk',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Warehouse Desk',
    isActive: true,
  },
  {
    legacyId: '4',
    code: '07',
    name: 'HERNANS STA. CRUZ',
    inCharge: 'GONZAGA, DEAN',
    aps: 'GONZALES, MAY',
    farmCustomer: false,
    remarks: 'FOR POS ONLY',
    encoder: 'Albert dela Cerna (USER1)',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Albert dela Cerna (USER1)',
    isActive: true,
  },
] as const

const entryPermissionSeeds = [
  { workspaceId: 'purchases-file', label: 'Purchases File' },
  { workspaceId: 'sales-file', label: 'Sales File' },
  { workspaceId: 'stock-transfer', label: 'Stock Transaction File' },
  { workspaceId: 'ap-credit-file', label: 'AP Credit File' },
  { workspaceId: 'ap-debit-file', label: 'AP Debit File' },
  { workspaceId: 'ar-credit-file', label: 'AR Credit File' },
  { workspaceId: 'ar-debit-file', label: 'AR Debit File' },
  { workspaceId: 'rebates-file', label: 'Rebates Entry File' },
  { workspaceId: 'expenses-file', label: 'Expenses File' },
  { workspaceId: 'stock-in', label: 'Stock In' },
  { workspaceId: 'stock-out', label: 'Stock Out' },
  { workspaceId: 'checks-in', label: 'Checks In' },
  { workspaceId: 'other-income-file', label: 'Other Income File' },
] as const

function buildEntryPermissions(
  overrides: Record<
    string,
    Partial<{
      canView: boolean
      canAdd: boolean
      canEdit: boolean
      canDelete: boolean
    }>
  > = {},
) {
  return entryPermissionSeeds.map((permission) => ({
    workspaceId: permission.workspaceId,
    label: permission.label,
    canView: false,
    canAdd: false,
    canEdit: false,
    canDelete: false,
    ...overrides[permission.workspaceId],
  }))
}

const userSeeds = [
  {
    legacyId: '1',
    clerkUserId: 'user_seed_admin',
    username: 'admin',
    fullName: 'Gabriel Nieve',
    email: 'admin@sorongon-agrivet.local',
    role: 'Administrator',
    canAdd: true,
    canEdit: true,
    canDelete: true,
    canViewReports: true,
    entryPermissions: buildEntryPermissions(
      Object.fromEntries(
        entryPermissionSeeds.map((permission) => [
          permission.workspaceId,
          { canView: true, canAdd: true, canEdit: true, canDelete: true },
        ]),
      ),
    ),
    remarks: 'Full access for system administration.',
    encoder: 'System Seed',
    lastUpdateAt: '03/18/2026 09:00 AM',
    lastUpdateBy: 'System Seed',
    isActive: true,
  },
  {
    legacyId: '2',
    clerkUserId: 'user_seed_encoder',
    username: 'encoder',
    fullName: 'May Gonzales',
    email: 'encoder@sorongon-agrivet.local',
    role: 'Encoder',
    canAdd: true,
    canEdit: true,
    canDelete: false,
    canViewReports: true,
    entryPermissions: buildEntryPermissions(
      Object.fromEntries(
        entryPermissionSeeds.map((permission) => [
          permission.workspaceId,
          { canView: true, canAdd: true, canEdit: true, canDelete: false },
        ]),
      ),
    ),
    remarks: 'May encode and adjust records but cannot remove them.',
    encoder: 'System Seed',
    lastUpdateAt: '03/18/2026 09:00 AM',
    lastUpdateBy: 'System Seed',
    isActive: true,
  },
  {
    legacyId: '3',
    clerkUserId: 'user_seed_viewer',
    username: 'viewer',
    fullName: 'Warehouse Viewer',
    email: 'viewer@sorongon-agrivet.local',
    role: 'Viewer',
    canAdd: false,
    canEdit: false,
    canDelete: false,
    canViewReports: true,
    entryPermissions: buildEntryPermissions(),
    remarks: 'Read-only report access.',
    encoder: 'System Seed',
    lastUpdateAt: '03/18/2026 09:00 AM',
    lastUpdateBy: 'System Seed',
    isActive: true,
  },
] as const

const supplierSeeds = [
  {
    legacyId: '1',
    code: '05-00010',
    company: '1ST SUNDAY MARKETING',
    lastName: 'NA',
    firstName: 'NA',
    middleName: '',
    phoneNumber: '',
    address: '',
    balance: 0,
    remarks: '',
    encoder: 'Jack Antipala (VIRTUALXP-76997)',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Jack Antipala (VIRTUALXP-76997)',
    isActive: true,
  },
  {
    legacyId: '2',
    code: '05-00011',
    company: 'PILMICO FOODS CORP.',
    lastName: 'NA',
    firstName: 'NA',
    middleName: '',
    phoneNumber: '(082) 221-1000',
    address: 'Davao City',
    balance: 0,
    remarks: '',
    encoder: 'Albert dela Cerna (USER1)',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Albert dela Cerna (USER1)',
    isActive: true,
  },
  {
    legacyId: '3',
    code: '05-00012',
    company: 'B-MEG FEEDS',
    lastName: 'NA',
    firstName: 'NA',
    middleName: '',
    phoneNumber: '(082) 222-2222',
    address: 'Panacan, Davao City',
    balance: 12500,
    remarks: '',
    encoder: 'Warehouse Desk',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Warehouse Desk',
    isActive: true,
  },
  {
    legacyId: '4',
    code: '05-00013',
    company: 'ELITE AGRIVET SUPPLY',
    lastName: 'NA',
    firstName: 'NA',
    middleName: '',
    phoneNumber: '',
    address: 'Digos City',
    balance: 0,
    remarks: '',
    encoder: 'Iezi (DESKTOP8)',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Iezi (DESKTOP8)',
    isActive: true,
  },
] as const

const customerSeeds = [
  {
    legacyId: '1',
    code: '1981',
    company: '18 AGRIVET SUPPLY/DIOGS',
    lastName: '18 AGRIVET SUPPLY',
    firstName: '18 AGRIVET SUPPLY',
    middleName: '',
    phoneNumber: '',
    address: '',
    balance: 0,
    creditTerm: '',
    creditLimit: 0,
    aps: '',
    farmCustomer: false,
    encoder: 'Albert dela Cerna (WHITEHEAD)',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Albert dela Cerna (WHITEHEAD)',
    isActive: true,
  },
  {
    legacyId: '2',
    code: '1982',
    company: 'GLOBAL STORE',
    lastName: 'GLOBAL STORE',
    firstName: 'GLOBAL STORE',
    middleName: '',
    phoneNumber: '(082) 233-1000',
    address: 'Digos City',
    balance: 12500,
    creditTerm: '30 DAYS',
    creditLimit: 50000,
    aps: 'MAY GONZALES',
    farmCustomer: false,
    encoder: 'Iezi (DESKTOP8)',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Iezi (DESKTOP8)',
    isActive: true,
  },
  {
    legacyId: '3',
    code: '1983',
    company: 'ALFA FARM SUPPLY',
    lastName: 'ALFA FARM SUPPLY',
    firstName: 'ALFA FARM SUPPLY',
    middleName: '',
    phoneNumber: '',
    address: 'Bansalan',
    balance: 0,
    creditTerm: '15 DAYS',
    creditLimit: 15000,
    aps: 'ALFECHE, RICKS MICHAEL',
    farmCustomer: true,
    encoder: 'Warehouse Desk',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Warehouse Desk',
    isActive: true,
  },
  {
    legacyId: '4',
    code: '1984',
    company: 'DIGOS AGRIVET CENTER',
    lastName: 'DIGOS AGRIVET CENTER',
    firstName: 'DIGOS AGRIVET CENTER',
    middleName: '',
    phoneNumber: '(082) 245-0000',
    address: 'Digos City',
    balance: 2400,
    creditTerm: '',
    creditLimit: 0,
    aps: '',
    farmCustomer: false,
    encoder: 'Albert dela Cerna (USER1)',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Albert dela Cerna (USER1)',
    isActive: true,
  },
] as const

const expenseChartSeeds = [
  {
    legacyId: '1',
    code: '242',
    name: '13TH MONTH PAY (DAILY SALES EXP)',
    notIncludedInDailySalesAndCollection: false,
    forDailySalesAndCollectionOnly: true,
    description: '',
    encoder: 'Albert dela Cerna (SPARE3-PC)',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Albert dela Cerna (SPARE3-PC)',
    isActive: true,
  },
  {
    legacyId: '2',
    code: '243',
    name: 'DELIVERY ALLOWANCE',
    notIncludedInDailySalesAndCollection: false,
    forDailySalesAndCollectionOnly: true,
    description: 'For daily sales and collection report only.',
    encoder: 'albert (SPARE3-PC)',
    lastUpdateAt: undefined,
    lastUpdateBy: 'albert (SPARE3-PC)',
    isActive: true,
  },
  {
    legacyId: '3',
    code: '244',
    name: 'OFFICE SUPPLIES',
    notIncludedInDailySalesAndCollection: true,
    forDailySalesAndCollectionOnly: false,
    description: 'Administrative office expense item.',
    encoder: 'Warehouse Desk',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Warehouse Desk',
    isActive: true,
  },
  {
    legacyId: '4',
    code: '245',
    name: 'CASH SHORT / OVER',
    notIncludedInDailySalesAndCollection: false,
    forDailySalesAndCollectionOnly: true,
    description: 'Collection-only reporting adjustment.',
    encoder: 'Iezi (DESKTOP8)',
    lastUpdateAt: undefined,
    lastUpdateBy: 'Iezi (DESKTOP8)',
    isActive: true,
  },
] as const

const stockCategoryGroupSeeds = [
  {
    legacyId: '1',
    name: 'AQUAMAX',
    groupName: 'AQUAMAX',
    showInApsMonitorStockReports: true,
    encoder: 'albert (SPARE3-PC)',
    lastUpdateAt: '2016-05-27 09:41:37 AM',
    lastUpdateBy: 'albert (SPARE3-PC)',
    isActive: true,
  },
  {
    legacyId: '2',
    name: 'B-MEG',
    groupName: 'B-MEG',
    showInApsMonitorStockReports: true,
    encoder: 'Albert dela Cerna (USER1)',
    lastUpdateAt: '2017-01-14 10:15:00 AM',
    lastUpdateBy: 'Albert dela Cerna (USER1)',
    isActive: true,
  },
  {
    legacyId: '3',
    name: 'ELITE',
    groupName: 'ELITE',
    showInApsMonitorStockReports: true,
    encoder: 'Iezi (DESKTOP8)',
    lastUpdateAt: '2017-03-02 02:10:44 PM',
    lastUpdateBy: 'Iezi (DESKTOP8)',
    isActive: true,
  },
  {
    legacyId: '4',
    name: 'INTEGRA',
    groupName: 'MEDS',
    showInApsMonitorStockReports: false,
    encoder: 'Warehouse Desk',
    lastUpdateAt: '2018-04-07 08:25:10 AM',
    lastUpdateBy: 'Warehouse Desk',
    isActive: true,
  },
] as const

const purchaseEntrySeeds = [
  {
    legacyId: '1',
    entryDate: '03/14/2026',
    purchaseDate: '03/14/2026',
    orCiNumber: 'DR 044570',
    supplierLegacyId: '2',
    supplierName: 'PILMICO FOODS CORP.',
    isCash: false,
    encoder: 'Kristoffer Ian Lapaz (IAN)',
    detailRows: [
      {
        lineNo: 1,
        stockItemLegacyId: '5',
        stockCode: 'GALLIMAX 1',
        stockName: 'GALLIMAX 1 BOOSTER CRUMBLE, 50KG',
        qty: 10,
        unitCost: 1175,
        amount: 11750,
      },
    ],
    discountRows: [
      {
        lineNo: 1,
        particulars: '',
        qty: 0,
        price: 0,
        amount: 0,
      },
    ],
    additionalRows: [
      {
        lineNo: 1,
        particulars: '',
        qty: 0,
        price: 0,
        amount: 0,
      },
    ],
    lastUpdateAt: '03/14/2026 01:10 PM',
    lastUpdateBy: 'Ian (DESKTOP-7)',
    isActive: true,
  },
] as const

const salesEntrySeeds = [
  {
    legacyId: '1',
    entryDate: '03/14/2026',
    salesDate: '03/14/2026',
    orCiNumber: 'CHG 005976',
    customerLegacyId: '1',
    customerName: '18 AGRIVET SUPPLY/DIOGS',
    isCash: false,
    encoder: 'Ian (DESKTOP-710C152)',
    detailRows: [
      {
        lineNo: 1,
        stockItemLegacyId: '1',
        stockCode: 'HPSPP 25KLS',
        stockName: '(HPS PREM. 25KLS.) PRE-STARTER PELLET PREMIUM',
        qty: 2,
        unitCost: 1650,
        amount: 3300,
        discountAmount: 0,
        otherDiscountAmount: 0,
        netAmount: 3300,
        capitalAmount: 2792,
        markupAmount: 508,
        markupPercent: 18.19,
      },
      {
        lineNo: 2,
        stockItemLegacyId: '2',
        stockCode: 'XP GESTPRO',
        stockName: 'ELITE XP GESTAPRO, PELLET 50KG',
        qty: 5,
        unitCost: 1835,
        amount: 9175,
        discountAmount: 0,
        otherDiscountAmount: 0,
        netAmount: 9175,
        capitalAmount: 7595,
        markupAmount: 1580,
        markupPercent: 20.8,
      },
      {
        lineNo: 3,
        stockItemLegacyId: '3',
        stockCode: 'XP LACT',
        stockName: 'ELITE XP LACTATE, PELLET 50KG',
        qty: 5,
        unitCost: 1994,
        amount: 9970,
        discountAmount: 0,
        otherDiscountAmount: 0,
        netAmount: 9970,
        capitalAmount: 8775,
        markupAmount: 1195,
        markupPercent: 13.62,
      },
      {
        lineNo: 4,
        stockItemLegacyId: '5',
        stockCode: 'GALLIMAX 1',
        stockName: 'GALLIMAX 1 BOOSTER CRUMBLE, 50KG',
        qty: 2,
        unitCost: 1868,
        amount: 3736,
        discountAmount: 0,
        otherDiscountAmount: 0,
        netAmount: 3736,
        capitalAmount: 3766,
        markupAmount: -30,
        markupPercent: -0.8,
      },
    ],
    discountRows: [
      {
        lineNo: 1,
        particulars: '',
        qty: 0,
        price: 0,
        amount: 0,
      },
    ],
    additionalRows: [
      {
        lineNo: 1,
        particulars: '',
        qty: 0,
        price: 0,
        amount: 0,
      },
    ],
    lastUpdateAt: '03/14/2026 01:10 PM',
    lastUpdateBy: 'Ian (DESKTOP-710C152)',
    isActive: true,
  },
] as const

const stockTransactionEntrySeeds = [
  {
    legacyId: '1',
    entryDate: '03/14/2026',
    transferDate: '03/14/2026',
    transferId: 'ST 23763',
    transactionName: '0 - Stock Transfer',
    branchLegacyId: '1',
    transacteeName: 'HERNANS BANSALAN',
    remarks: 'SO#275457/YFE-407',
    encoder: 'Ian (DESKTOP-710C152)',
    detailRows: [
      {
        lineNo: 1,
        stockItemLegacyId: '2',
        stockCode: 'XP GESTPRO',
        stockName: 'ELITE XP GESTAPRO, PELLET 50KG',
        qty: 5,
        unitCost: 1650,
        amount: 8250,
        capitalAmount: 7595,
        markupAmount: 655,
        markupPercent: 8.62,
      },
      {
        lineNo: 2,
        stockItemLegacyId: '3',
        stockCode: 'XP LACT',
        stockName: 'ELITE XP LACTATE, PELLET 50KG',
        qty: 5,
        unitCost: 1775,
        amount: 8875,
        capitalAmount: 8775,
        markupAmount: 100,
        markupPercent: 1.14,
      },
      {
        lineNo: 3,
        stockItemLegacyId: '5',
        stockCode: 'GALLIMAX 1',
        stockName: 'GALLIMAX 1 BOOSTER CRUMBLE, 50KG',
        qty: 10,
        unitCost: 2035,
        amount: 20350,
        capitalAmount: 18830,
        markupAmount: 1520,
        markupPercent: 8.07,
      },
    ],
    discountRows: [
      {
        lineNo: 1,
        particulars: '',
        qty: 0,
        price: 0,
        amount: 0,
      },
    ],
    additionalRows: [
      {
        lineNo: 1,
        particulars: '',
        qty: 0,
        price: 0,
        amount: 0,
      },
    ],
    lastUpdateAt: '03/14/2026 01:18 PM',
    lastUpdateBy: 'Ian (DESKTOP-710C152)',
    isActive: true,
  },
] as const

const stockInEntrySeeds = [
  {
    legacyId: '1',
    entryDate: '04/15/2025',
    remarks: 'OVERSTOCK',
    encoder: 'Kristoffer Ian Lapaz (IAN)',
    detailRows: [
      {
        lineNo: 1,
        stockItemLegacyId: '4',
        stockCode: 'INT 2000',
        stockName: 'INTEGRA 2000',
        qty: 6,
        unitCost: 1926.98,
        amount: 11561.88,
      },
    ],
    lastUpdateAt: '04/15/2025 09:10 AM',
    lastUpdateBy: 'Kristoffer Ian Lapaz (IAN)',
    isActive: true,
  },
] as const

const stockOutEntrySeeds = [
  {
    legacyId: '1',
    entryDate: '03/17/2025',
    remarks: 'DIRECT STOCK OUT OF P.E. LAYER FROM PILMICO',
    encoder: 'Warehouse Desk',
    detailRows: [
      {
        lineNo: 1,
        stockItemLegacyId: '6',
        stockCode: 'PELAYER',
        stockName: 'P.E. LAYER FEED',
        qty: 3,
        unitCost: 1894,
        amount: 5682,
      },
    ],
    lastUpdateAt: '03/17/2025 02:11 PM',
    lastUpdateBy: 'Warehouse Desk',
    isActive: true,
  },
] as const

const apCreditEntrySeeds = [
  {
    legacyId: '1',
    purchaseLegacyId: '1',
    supplierLegacyId: '2',
    companyName: 'PILMICO FOODS CORP.',
    entryDate: '03/14/2026',
    reference: 'CV004',
    encoder: 'Ian (DESKTOP-7)',
    cashAmount: 0,
    detailRows: [
      {
        lineNo: 1,
        checkNumber: '0388',
        checkDate: '03/16/2026',
        bankName: 'RCBC',
        amount: 5000,
      },
    ],
    lastUpdateAt: '03/14/2026 01:20 PM',
    lastUpdateBy: 'Ian (DESKTOP-7)',
    isActive: true,
  },
] as const

const apDebitEntrySeeds = [
  {
    legacyId: '1',
    purchaseLegacyId: '1',
    supplierLegacyId: '2',
    companyName: 'PILMICO FOODS CORP.',
    entryDate: '03/15/2026',
    amount: 799.89,
    remarks: 'Supplier adjustment from purchase discrepancy.',
    encoder: 'Grace Tañeza (SPARE2-PC)',
    lastUpdateAt: '03/15/2026 09:30 AM',
    lastUpdateBy: 'Grace Tañeza (SPARE2-PC)',
    isActive: true,
  },
] as const

const arCreditEntrySeeds = [
  {
    legacyId: '1',
    saleLegacyId: '1',
    customerLegacyId: '1',
    companyName: '18 AGRIVET SUPPLY/DIOGS',
    entryDate: '03/14/2026',
    reference: '',
    encoder: 'Ian (DESKTOP-710C152)',
    cashAmount: 0,
    detailRows: [],
    lastUpdateAt: '03/14/2026 01:20 PM',
    lastUpdateBy: 'Ian (DESKTOP-710C152)',
    isActive: true,
  },
] as const

const rebateEntrySeeds = [
  {
    legacyId: '1',
    supplierLegacyId: '2',
    companyName: 'PILMICO FOODS CORP.',
    entryDate: '02/08/2025',
    reference: 'rebates dec. 2024',
    remarks: 'rebates dec. 2024',
    encoder: 'Grace Tañeza (DESKTOP-04)',
    cashAmount: 0,
    detailRows: [
      {
        lineNo: 1,
        checkNumber: '1119073984',
        checkDate: '01/22/2025',
        bankName: 'unionbank',
        amount: 161182.5,
      },
    ],
    lastUpdateAt: '02/08/2025 08:15 AM',
    lastUpdateBy: 'Grace Tañeza (DESKTOP-04)',
    isActive: true,
  },
] as const

const arDebitEntrySeeds = [
  {
    legacyId: '1',
    saleLegacyId: '1',
    customerLegacyId: '1',
    companyName: '18 AGRIVET SUPPLY/DIOGS',
    entryDate: '03/15/2026',
    amount: 0,
    remarks: '',
    encoder: 'Albert dela Cerna (WHITEHEAD)',
    lastUpdateAt: '03/15/2026 08:15 AM',
    lastUpdateBy: 'Albert dela Cerna (WHITEHEAD)',
    isActive: true,
  },
] as const

const checkEntrySeeds = [
  {
    legacyId: '1',
    entryDate: '03/28/2017',
    remarks: 'ROLDAN RTL CHECKS',
    encoder: 'Henry L. Sorogon (SPARE4-PC)',
    detailRows: [
      { lineNo: 1, checkNumber: '1004985', checkDate: '04/10/2017', bankName: 'RBDI', amount: 41500, nature: 'O - Incoming Check' },
      { lineNo: 2, checkNumber: '1004986', checkDate: '05/10/2017', bankName: 'RBDI', amount: 41500, nature: 'O - Incoming Check' },
      { lineNo: 3, checkNumber: '1004987', checkDate: '06/10/2017', bankName: 'RBDI', amount: 41500, nature: 'O - Incoming Check' },
      { lineNo: 4, checkNumber: '1004988', checkDate: '07/10/2017', bankName: 'RBDI', amount: 41500, nature: 'O - Incoming Check' },
      { lineNo: 5, checkNumber: '1004989', checkDate: '08/10/2017', bankName: 'RBDI', amount: 41500, nature: 'O - Incoming Check' },
      { lineNo: 6, checkNumber: '1004990', checkDate: '09/10/2017', bankName: 'RBDI', amount: 41500, nature: 'O - Incoming Check' },
      { lineNo: 7, checkNumber: '1004991', checkDate: '10/10/2017', bankName: 'RBDI', amount: 41500, nature: 'O - Incoming Check' },
      { lineNo: 8, checkNumber: '1004992', checkDate: '11/10/2017', bankName: 'RBDI', amount: 41500, nature: 'O - Incoming Check' },
      { lineNo: 9, checkNumber: '1004993', checkDate: '12/10/2017', bankName: 'RBDI', amount: 41500, nature: 'O - Incoming Check' },
      { lineNo: 10, checkNumber: '1004994', checkDate: '01/10/2018', bankName: 'RBDI', amount: 41500, nature: 'O - Incoming Check' },
      { lineNo: 11, checkNumber: '1004995', checkDate: '02/10/2018', bankName: 'RBDI', amount: 41500, nature: 'O - Incoming Check' },
      { lineNo: 12, checkNumber: '1004996', checkDate: '03/10/2018', bankName: 'RBDI', amount: 41500, nature: 'O - Incoming Check' },
    ],
    lastUpdateAt: '03/28/2017 10:00 AM',
    lastUpdateBy: 'Henry L. Sorogon (SPARE4-PC)',
    isActive: true,
  },
] as const

const otherIncomeChartSeeds = [
  {
    legacyId: '1',
    code: '5',
    name: 'investment',
    description: '',
    encoder: 'Jack Antipala (VIRTUALXP-76997)',
    lastUpdateAt: '04/16/2025 08:00 AM',
    lastUpdateBy: 'Jack Antipala (VIRTUALXP-76997)',
    isActive: true,
  },
  {
    legacyId: '2',
    code: '12',
    name: 'Delivery Income',
    description: 'Delivery and hauling related income.',
    encoder: 'Albert dela Cerna (WHITEHEAD)',
    lastUpdateAt: '04/16/2025 08:10 AM',
    lastUpdateBy: 'Albert dela Cerna (WHITEHEAD)',
    isActive: true,
  },
] as const

const otherIncomeEntrySeeds = [
  {
    legacyId: '1',
    entryDate: '04/16/2025',
    branchLegacyId: '1',
    branchName: 'HERNANS BANSALAN',
    remarks: '',
    encoder: 'Albert dela Cerna (WHITEHEAD)',
    detailRows: [
      {
        lineNo: 1,
        otherIncomeChartLegacyId: '1',
        code: '5',
        name: 'investment',
        reference: 'OR 1001',
        cashAmount: 1000,
        checkAmount: 0,
        totalAmount: 1000,
      },
    ],
    lastUpdateAt: '04/16/2025 08:00 AM',
    lastUpdateBy: 'Albert dela Cerna (WHITEHEAD)',
    isActive: true,
  },
] as const

const expenseEntrySeeds = [
  {
    legacyId: '1',
    entryDate: '04/15/2025',
    remarks: 'CV 21251 LABOR FEE, DRIVER ALLOWANCE, TICKETS AND SALARIES',
    encoder: 'Albert dela Cerna (WHITEHEAD)',
    detailRows: [
      {
        lineNo: 1,
        expenseChartLegacyId: '1',
        code: '024',
        name: 'LABOR CHARGES',
        reference: 'CV21251',
        cashAmount: 4031,
        checkAmount: 0,
        totalAmount: 4031,
      },
      {
        lineNo: 2,
        expenseChartLegacyId: '2',
        code: '069',
        name: 'ALLOWANCE',
        reference: 'CV21251',
        cashAmount: 1430,
        checkAmount: 0,
        totalAmount: 1430,
      },
      {
        lineNo: 3,
        expenseChartLegacyId: '3',
        code: '140',
        name: 'TICKETS (PARKING FEES)',
        reference: 'CV21251',
        cashAmount: 240,
        checkAmount: 0,
        totalAmount: 240,
      },
      {
        lineNo: 4,
        expenseChartLegacyId: '4',
        code: '117',
        name: 'NET SALARIES',
        reference: 'CV21251',
        cashAmount: 110817.46,
        checkAmount: 0,
        totalAmount: 110817.46,
      },
    ],
    lastUpdateAt: '04/15/2025 09:00 AM',
    lastUpdateBy: 'Albert dela Cerna (WHITEHEAD)',
    isActive: true,
  },
] as const

export const seedStatus = query({
  args: {},
  handler: async (ctx) => {
    const [
      users,
      stockItems,
      branches,
      suppliers,
      customers,
      expenseCharts,
      stockCategoryGroups,
      purchaseEntries,
      salesEntries,
      stockTransactionEntries,
      stockInEntries,
      stockOutEntries,
      apCreditEntries,
      apDebitEntries,
      arCreditEntries,
      rebateEntries,
      arDebitEntries,
      checkEntries,
      otherIncomeCharts,
      otherIncomeEntries,
      expenseEntries,
    ] = await Promise.all([
      ctx.db.query('users').collect(),
      ctx.db.query('stockItems').collect(),
      ctx.db.query('branches').collect(),
      ctx.db.query('suppliers').collect(),
      ctx.db.query('customers').collect(),
      ctx.db.query('expenseCharts').collect(),
      ctx.db.query('stockCategoryGroups').collect(),
      ctx.db.query('purchaseEntries').collect(),
      ctx.db.query('salesEntries').collect(),
      ctx.db.query('stockTransactionEntries').collect(),
      ctx.db.query('stockInEntries').collect(),
      ctx.db.query('stockOutEntries').collect(),
      ctx.db.query('apCreditEntries').collect(),
      ctx.db.query('apDebitEntries').collect(),
      ctx.db.query('arCreditEntries').collect(),
      ctx.db.query('rebateEntries').collect(),
      ctx.db.query('arDebitEntries').collect(),
      ctx.db.query('checkEntries').collect(),
      ctx.db.query('otherIncomeCharts').collect(),
      ctx.db.query('otherIncomeEntries').collect(),
      ctx.db.query('expenseEntries').collect(),
    ])

    return {
      hasMasterData:
        users.length > 0 &&
        stockItems.length > 0 &&
        branches.length > 0 &&
        suppliers.length > 0 &&
        customers.length > 0 &&
        expenseCharts.length > 0 &&
        stockCategoryGroups.length > 0 &&
        purchaseEntries.length > 0 &&
        salesEntries.length > 0 &&
        stockTransactionEntries.length > 0 &&
        stockInEntries.length > 0 &&
        stockOutEntries.length > 0 &&
        apCreditEntries.length > 0 &&
        apDebitEntries.length > 0 &&
        arCreditEntries.length > 0 &&
        rebateEntries.length > 0 &&
        arDebitEntries.length > 0 &&
        checkEntries.length > 0 &&
        otherIncomeCharts.length > 0 &&
        otherIncomeEntries.length > 0 &&
        expenseEntries.length > 0,
      idsNormalized:
        hasSequentialLegacyIds(users) &&
        hasSequentialLegacyIds(stockItems) &&
        hasSequentialLegacyIds(branches) &&
        hasSequentialLegacyIds(suppliers) &&
        hasSequentialLegacyIds(customers) &&
        hasSequentialLegacyIds(expenseCharts) &&
        hasSequentialLegacyIds(stockCategoryGroups) &&
        hasSequentialLegacyIds(purchaseEntries) &&
        hasSequentialLegacyIds(salesEntries) &&
        hasSequentialLegacyIds(stockTransactionEntries) &&
        hasSequentialLegacyIds(stockInEntries) &&
        hasSequentialLegacyIds(stockOutEntries) &&
        hasSequentialLegacyIds(apCreditEntries) &&
        hasSequentialLegacyIds(apDebitEntries) &&
        hasSequentialLegacyIds(arCreditEntries) &&
        hasSequentialLegacyIds(rebateEntries) &&
        hasSequentialLegacyIds(arDebitEntries) &&
        hasSequentialLegacyIds(checkEntries) &&
        hasSequentialLegacyIds(otherIncomeCharts) &&
        hasSequentialLegacyIds(otherIncomeEntries) &&
        hasSequentialLegacyIds(expenseEntries),
      counts: {
        users: users.length,
        stockItems: stockItems.length,
        branches: branches.length,
        suppliers: suppliers.length,
        customers: customers.length,
        expenseCharts: expenseCharts.length,
        stockCategoryGroups: stockCategoryGroups.length,
        purchaseEntries: purchaseEntries.length,
        salesEntries: salesEntries.length,
        stockTransactionEntries: stockTransactionEntries.length,
        stockInEntries: stockInEntries.length,
        stockOutEntries: stockOutEntries.length,
        apCreditEntries: apCreditEntries.length,
        apDebitEntries: apDebitEntries.length,
        arCreditEntries: arCreditEntries.length,
        rebateEntries: rebateEntries.length,
        arDebitEntries: arDebitEntries.length,
        checkEntries: checkEntries.length,
        otherIncomeCharts: otherIncomeCharts.length,
        otherIncomeEntries: otherIncomeEntries.length,
        expenseEntries: expenseEntries.length,
      },
    }
  },
})

export const seedMasterFiles = mutation({
  args: {},
  handler: async (ctx) => {
    if ((await ctx.db.query('users').take(1)).length === 0) {
      for (const user of userSeeds) {
        await ctx.db.insert('users', user)
      }
    }

    if ((await ctx.db.query('stockItems').take(1)).length === 0) {
      for (const stockItem of stockItemSeeds) {
        await ctx.db.insert('stockItems', stockItem)
      }
    }

    if ((await ctx.db.query('branches').take(1)).length === 0) {
      for (const branch of branchSeeds) {
        await ctx.db.insert('branches', branch)
      }
    }

    if ((await ctx.db.query('suppliers').take(1)).length === 0) {
      for (const supplier of supplierSeeds) {
        await ctx.db.insert('suppliers', supplier)
      }
    }

    if ((await ctx.db.query('customers').take(1)).length === 0) {
      for (const customer of customerSeeds) {
        await ctx.db.insert('customers', customer)
      }
    }

    if ((await ctx.db.query('expenseCharts').take(1)).length === 0) {
      for (const expenseChart of expenseChartSeeds) {
        await ctx.db.insert('expenseCharts', expenseChart)
      }
    }

    if ((await ctx.db.query('stockCategoryGroups').take(1)).length === 0) {
      for (const stockCategoryGroup of stockCategoryGroupSeeds) {
        await ctx.db.insert('stockCategoryGroups', stockCategoryGroup)
      }
    }

    if ((await ctx.db.query('purchaseEntries').take(1)).length === 0) {
      for (const purchaseEntry of purchaseEntrySeeds) {
        await ctx.db.insert('purchaseEntries', {
          ...purchaseEntry,
          detailRows: purchaseEntry.detailRows.map((row) => ({ ...row })),
          discountRows: purchaseEntry.discountRows.map((row) => ({ ...row })),
          additionalRows: purchaseEntry.additionalRows.map((row) => ({ ...row })),
        })
      }
    }

    if ((await ctx.db.query('salesEntries').take(1)).length === 0) {
      for (const salesEntry of salesEntrySeeds) {
        await ctx.db.insert('salesEntries', {
          ...salesEntry,
          detailRows: salesEntry.detailRows.map((row) => ({ ...row })),
          discountRows: salesEntry.discountRows.map((row) => ({ ...row })),
          additionalRows: salesEntry.additionalRows.map((row) => ({ ...row })),
        })
      }
    }

    if ((await ctx.db.query('stockTransactionEntries').take(1)).length === 0) {
      for (const stockTransactionEntry of stockTransactionEntrySeeds) {
        await ctx.db.insert('stockTransactionEntries', {
          ...stockTransactionEntry,
          detailRows: stockTransactionEntry.detailRows.map((row) => ({ ...row })),
          discountRows: stockTransactionEntry.discountRows.map((row) => ({ ...row })),
          additionalRows: stockTransactionEntry.additionalRows.map((row) => ({ ...row })),
        })
      }
    }

    if ((await ctx.db.query('stockInEntries').take(1)).length === 0) {
      for (const stockInEntry of stockInEntrySeeds) {
        await ctx.db.insert('stockInEntries', {
          ...stockInEntry,
          detailRows: stockInEntry.detailRows.map((row) => ({ ...row })),
        })
      }
    }

    if ((await ctx.db.query('stockOutEntries').take(1)).length === 0) {
      for (const stockOutEntry of stockOutEntrySeeds) {
        await ctx.db.insert('stockOutEntries', {
          ...stockOutEntry,
          detailRows: stockOutEntry.detailRows.map((row) => ({ ...row })),
        })
      }
    }

    if ((await ctx.db.query('apCreditEntries').take(1)).length === 0) {
      for (const apCreditEntry of apCreditEntrySeeds) {
        await ctx.db.insert('apCreditEntries', {
          ...apCreditEntry,
          detailRows: apCreditEntry.detailRows.map((row) => ({ ...row })),
        })
      }
    }

    if ((await ctx.db.query('apDebitEntries').take(1)).length === 0) {
      for (const apDebitEntry of apDebitEntrySeeds) {
        await ctx.db.insert('apDebitEntries', apDebitEntry)
      }
    }

    if ((await ctx.db.query('arCreditEntries').take(1)).length === 0) {
      for (const arCreditEntry of arCreditEntrySeeds) {
        await ctx.db.insert('arCreditEntries', {
          ...arCreditEntry,
          detailRows: [...arCreditEntry.detailRows],
        })
      }
    }

    if ((await ctx.db.query('rebateEntries').take(1)).length === 0) {
      for (const rebateEntry of rebateEntrySeeds) {
        await ctx.db.insert('rebateEntries', {
          ...rebateEntry,
          detailRows: rebateEntry.detailRows.map((row) => ({ ...row })),
        })
      }
    }

    if ((await ctx.db.query('arDebitEntries').take(1)).length === 0) {
      for (const arDebitEntry of arDebitEntrySeeds) {
        await ctx.db.insert('arDebitEntries', arDebitEntry)
      }
    }

    if ((await ctx.db.query('checkEntries').take(1)).length === 0) {
      for (const checkEntry of checkEntrySeeds) {
        await ctx.db.insert('checkEntries', {
          ...checkEntry,
          detailRows: checkEntry.detailRows.map((row) => ({ ...row })),
        })
      }
    }

    if ((await ctx.db.query('otherIncomeCharts').take(1)).length === 0) {
      for (const otherIncomeChart of otherIncomeChartSeeds) {
        await ctx.db.insert('otherIncomeCharts', otherIncomeChart)
      }
    }

    if ((await ctx.db.query('otherIncomeEntries').take(1)).length === 0) {
      for (const otherIncomeEntry of otherIncomeEntrySeeds) {
        await ctx.db.insert('otherIncomeEntries', {
          ...otherIncomeEntry,
          detailRows: otherIncomeEntry.detailRows.map((row) => ({ ...row })),
        })
      }
    }

    if ((await ctx.db.query('expenseEntries').take(1)).length === 0) {
      for (const expenseEntry of expenseEntrySeeds) {
        await ctx.db.insert('expenseEntries', {
          ...expenseEntry,
          detailRows: expenseEntry.detailRows.map((row) => ({ ...row })),
        })
      }
    }

    return { ok: true }
  },
})

function makeLegacyTimestamp() {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date())
}

function sortByLegacyId<T extends { legacyId: string }>(docs: T[]) {
  return [...docs].sort((left, right) => {
    const leftValue = Number.parseInt(left.legacyId, 10)
    const rightValue = Number.parseInt(right.legacyId, 10)
    if (Number.isNaN(leftValue) || Number.isNaN(rightValue)) {
      return left.legacyId.localeCompare(right.legacyId)
    }
    return leftValue - rightValue
  })
}

function hasSequentialLegacyIds<T extends { legacyId: string }>(docs: T[]) {
  return sortByLegacyId(docs).every((doc, index) => doc.legacyId === String(index + 1))
}

function nextLegacyIdFromDocs<T extends { legacyId: string }>(docs: T[]) {
  const max = docs.reduce((highest: number, doc) => {
    const value = Number.parseInt(doc.legacyId, 10)
    return Number.isNaN(value) ? highest : Math.max(highest, value)
  }, 0)
  return String(max + 1)
}

async function nextLegacyId(
  ctx: any,
  tableName:
    | 'users'
    | 'stockItems'
    | 'branches'
    | 'suppliers'
    | 'customers'
    | 'expenseCharts'
    | 'stockCategoryGroups'
    | 'purchaseEntries'
    | 'salesEntries'
    | 'stockTransactionEntries'
    | 'stockInEntries'
    | 'stockOutEntries'
    | 'apCreditEntries'
    | 'apDebitEntries'
    | 'arCreditEntries'
    | 'rebateEntries'
    | 'arDebitEntries'
    | 'checkEntries'
    | 'otherIncomeCharts'
    | 'otherIncomeEntries'
    | 'expenseEntries',
) {
  const docs = await ctx.db.query(tableName).collect()
  return nextLegacyIdFromDocs(docs)
}

export const nextMasterFileIds = query({
  args: {},
  handler: async (ctx) => {
    const [
      users,
      stockItems,
      branches,
      suppliers,
      customers,
      expenseCharts,
      stockCategoryGroups,
      purchaseEntries,
      salesEntries,
      stockTransactionEntries,
      stockInEntries,
      stockOutEntries,
      apCreditEntries,
      apDebitEntries,
      arCreditEntries,
      rebateEntries,
      arDebitEntries,
      checkEntries,
      otherIncomeCharts,
      otherIncomeEntries,
      expenseEntries,
    ] = await Promise.all([
      ctx.db.query('users').collect(),
      ctx.db.query('stockItems').collect(),
      ctx.db.query('branches').collect(),
      ctx.db.query('suppliers').collect(),
      ctx.db.query('customers').collect(),
      ctx.db.query('expenseCharts').collect(),
      ctx.db.query('stockCategoryGroups').collect(),
      ctx.db.query('purchaseEntries').collect(),
      ctx.db.query('salesEntries').collect(),
      ctx.db.query('stockTransactionEntries').collect(),
      ctx.db.query('stockInEntries').collect(),
      ctx.db.query('stockOutEntries').collect(),
      ctx.db.query('apCreditEntries').collect(),
      ctx.db.query('apDebitEntries').collect(),
      ctx.db.query('arCreditEntries').collect(),
      ctx.db.query('rebateEntries').collect(),
      ctx.db.query('arDebitEntries').collect(),
      ctx.db.query('checkEntries').collect(),
      ctx.db.query('otherIncomeCharts').collect(),
      ctx.db.query('otherIncomeEntries').collect(),
      ctx.db.query('expenseEntries').collect(),
    ])

    return {
      users: nextLegacyIdFromDocs(users),
      stockItems: nextLegacyIdFromDocs(stockItems),
      branches: nextLegacyIdFromDocs(branches),
      suppliers: nextLegacyIdFromDocs(suppliers),
      customers: nextLegacyIdFromDocs(customers),
      expenseCharts: nextLegacyIdFromDocs(expenseCharts),
      stockCategoryGroups: nextLegacyIdFromDocs(stockCategoryGroups),
      purchaseEntries: nextLegacyIdFromDocs(purchaseEntries),
      salesEntries: nextLegacyIdFromDocs(salesEntries),
      stockTransactionEntries: nextLegacyIdFromDocs(stockTransactionEntries),
      stockInEntries: nextLegacyIdFromDocs(stockInEntries),
      stockOutEntries: nextLegacyIdFromDocs(stockOutEntries),
      apCreditEntries: nextLegacyIdFromDocs(apCreditEntries),
      apDebitEntries: nextLegacyIdFromDocs(apDebitEntries),
      arCreditEntries: nextLegacyIdFromDocs(arCreditEntries),
      rebateEntries: nextLegacyIdFromDocs(rebateEntries),
      arDebitEntries: nextLegacyIdFromDocs(arDebitEntries),
      checkEntries: nextLegacyIdFromDocs(checkEntries),
      otherIncomeCharts: nextLegacyIdFromDocs(otherIncomeCharts),
      otherIncomeEntries: nextLegacyIdFromDocs(otherIncomeEntries),
      expenseEntries: nextLegacyIdFromDocs(expenseEntries),
    }
  },
})

export const normalizeMasterFileIds = mutation({
  args: {},
  handler: async (ctx) => {
    const users = sortByLegacyId(await ctx.db.query('users').collect())
    for (const [index, doc] of users.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const stockItems = sortByLegacyId(await ctx.db.query('stockItems').collect())
    for (const [index, doc] of stockItems.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const branches = sortByLegacyId(await ctx.db.query('branches').collect())
    for (const [index, doc] of branches.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const suppliers = sortByLegacyId(await ctx.db.query('suppliers').collect())
    for (const [index, doc] of suppliers.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const customers = sortByLegacyId(await ctx.db.query('customers').collect())
    for (const [index, doc] of customers.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const expenseCharts = sortByLegacyId(await ctx.db.query('expenseCharts').collect())
    for (const [index, doc] of expenseCharts.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const stockCategoryGroups = sortByLegacyId(
      await ctx.db.query('stockCategoryGroups').collect(),
    )
    for (const [index, doc] of stockCategoryGroups.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const purchaseEntries = sortByLegacyId(
      await ctx.db.query('purchaseEntries').collect(),
    )
    for (const [index, doc] of purchaseEntries.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const salesEntries = sortByLegacyId(await ctx.db.query('salesEntries').collect())
    for (const [index, doc] of salesEntries.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const stockTransactionEntries = sortByLegacyId(
      await ctx.db.query('stockTransactionEntries').collect(),
    )
    for (const [index, doc] of stockTransactionEntries.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const stockInEntries = sortByLegacyId(
      await ctx.db.query('stockInEntries').collect(),
    )
    for (const [index, doc] of stockInEntries.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const stockOutEntries = sortByLegacyId(
      await ctx.db.query('stockOutEntries').collect(),
    )
    for (const [index, doc] of stockOutEntries.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const apCreditEntries = sortByLegacyId(
      await ctx.db.query('apCreditEntries').collect(),
    )
    for (const [index, doc] of apCreditEntries.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const apDebitEntries = sortByLegacyId(
      await ctx.db.query('apDebitEntries').collect(),
    )
    for (const [index, doc] of apDebitEntries.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const arCreditEntries = sortByLegacyId(
      await ctx.db.query('arCreditEntries').collect(),
    )
    for (const [index, doc] of arCreditEntries.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const rebateEntries = sortByLegacyId(
      await ctx.db.query('rebateEntries').collect(),
    )
    for (const [index, doc] of rebateEntries.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const arDebitEntries = sortByLegacyId(
      await ctx.db.query('arDebitEntries').collect(),
    )
    for (const [index, doc] of arDebitEntries.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const checkEntries = sortByLegacyId(await ctx.db.query('checkEntries').collect())
    for (const [index, doc] of checkEntries.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const otherIncomeCharts = sortByLegacyId(
      await ctx.db.query('otherIncomeCharts').collect(),
    )
    for (const [index, doc] of otherIncomeCharts.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const otherIncomeEntries = sortByLegacyId(
      await ctx.db.query('otherIncomeEntries').collect(),
    )
    for (const [index, doc] of otherIncomeEntries.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    const expenseEntries = sortByLegacyId(
      await ctx.db.query('expenseEntries').collect(),
    )
    for (const [index, doc] of expenseEntries.entries()) {
      await ctx.db.patch(doc._id, { legacyId: String(index + 1) })
    }

    return { ok: true }
  },
})

export const upsertStockItem = mutation({
  args: {
    legacyId: v.optional(v.string()),
    code: v.string(),
    name: v.string(),
    categoryName: v.string(),
    categoryGroupName: v.optional(v.string()),
    unit: v.string(),
    latestCost: v.number(),
    minInventory: v.number(),
    quantityOnHand: v.number(),
    description: v.optional(v.string()),
    fixedRunningCost: v.string(),
    encoder: v.string(),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId = args.legacyId?.trim() || (await nextLegacyId(ctx, 'stockItems'))
    const existing = await ctx.db
      .query('stockItems')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      code: args.code,
      name: args.name,
      categoryName: args.categoryName,
      categoryGroupName: args.categoryGroupName,
      unit: args.unit,
      latestCost: args.latestCost,
      minInventory: args.minInventory,
      quantityOnHand: args.quantityOnHand,
      description: args.description,
      fixedRunningCost: args.fixedRunningCost,
      encoder: args.encoder,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }

    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }

    const id = await ctx.db.insert('stockItems', payload)
    return { id, legacyId }
  },
})

export const deleteStockItem = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('stockItems')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const upsertBranch = mutation({
  args: {
    legacyId: v.optional(v.string()),
    code: v.string(),
    name: v.string(),
    inCharge: v.string(),
    aps: v.optional(v.string()),
    farmCustomer: v.boolean(),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId = args.legacyId?.trim() || (await nextLegacyId(ctx, 'branches'))
    const existing = await ctx.db
      .query('branches')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      code: args.code,
      name: args.name,
      inCharge: args.inCharge,
      aps: args.aps,
      farmCustomer: args.farmCustomer,
      remarks: args.remarks,
      encoder: args.encoder,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('branches', payload)
    return { id, legacyId }
  },
})

export const upsertUser = mutation({
  args: {
    legacyId: v.optional(v.string()),
    clerkUserId: v.optional(v.string()),
    username: v.string(),
    fullName: v.string(),
    email: v.string(),
    role: v.string(),
    canAdd: v.boolean(),
    canEdit: v.boolean(),
    canDelete: v.boolean(),
    canViewReports: v.boolean(),
    entryPermissions: v.array(
      v.object({
        workspaceId: v.string(),
        label: v.string(),
        canView: v.boolean(),
        canAdd: v.boolean(),
        canEdit: v.boolean(),
        canDelete: v.boolean(),
      }),
    ),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId = args.legacyId?.trim() || (await nextLegacyId(ctx, 'users'))
    const existing = await ctx.db
      .query('users')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      clerkUserId: args.clerkUserId,
      username: args.username,
      fullName: args.fullName,
      email: args.email,
      role: args.role,
      canAdd: args.canAdd,
      canEdit: args.canEdit,
      canDelete: args.canDelete,
      canViewReports: args.canViewReports,
      entryPermissions: args.entryPermissions,
      remarks: args.remarks,
      encoder: args.encoder,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('users', payload)
    return { id, legacyId }
  },
})

export const deleteUser = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('users')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return existing._id
  },
})

export const deleteBranch = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('branches')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return existing._id
  },
})

export const upsertSupplier = mutation({
  args: {
    legacyId: v.optional(v.string()),
    code: v.string(),
    company: v.string(),
    lastName: v.string(),
    firstName: v.string(),
    middleName: v.optional(v.string()),
    phoneNumber: v.optional(v.string()),
    address: v.optional(v.string()),
    balance: v.number(),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId = args.legacyId?.trim() || (await nextLegacyId(ctx, 'suppliers'))
    const existing = await ctx.db
      .query('suppliers')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      code: args.code,
      company: args.company,
      lastName: args.lastName,
      firstName: args.firstName,
      middleName: args.middleName,
      phoneNumber: args.phoneNumber,
      address: args.address,
      balance: args.balance,
      remarks: args.remarks,
      encoder: args.encoder,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('suppliers', payload)
    return { id, legacyId }
  },
})

export const deleteSupplier = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('suppliers')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return existing._id
  },
})

export const upsertCustomer = mutation({
  args: {
    legacyId: v.optional(v.string()),
    code: v.string(),
    company: v.string(),
    lastName: v.string(),
    firstName: v.string(),
    middleName: v.optional(v.string()),
    phoneNumber: v.optional(v.string()),
    address: v.optional(v.string()),
    balance: v.number(),
    creditTerm: v.optional(v.string()),
    creditLimit: v.number(),
    aps: v.optional(v.string()),
    farmCustomer: v.boolean(),
    encoder: v.string(),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId = args.legacyId?.trim() || (await nextLegacyId(ctx, 'customers'))
    const existing = await ctx.db
      .query('customers')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      code: args.code,
      company: args.company,
      lastName: args.lastName,
      firstName: args.firstName,
      middleName: args.middleName,
      phoneNumber: args.phoneNumber,
      address: args.address,
      balance: args.balance,
      creditTerm: args.creditTerm,
      creditLimit: args.creditLimit,
      aps: args.aps,
      farmCustomer: args.farmCustomer,
      encoder: args.encoder,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('customers', payload)
    return { id, legacyId }
  },
})

export const deleteCustomer = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('customers')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return existing._id
  },
})

export const upsertExpenseChart = mutation({
  args: {
    legacyId: v.optional(v.string()),
    code: v.string(),
    name: v.string(),
    notIncludedInDailySalesAndCollection: v.boolean(),
    forDailySalesAndCollectionOnly: v.boolean(),
    description: v.optional(v.string()),
    encoder: v.string(),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'expenseCharts'))
    const existing = await ctx.db
      .query('expenseCharts')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      code: args.code,
      name: args.name,
      notIncludedInDailySalesAndCollection:
        args.notIncludedInDailySalesAndCollection,
      forDailySalesAndCollectionOnly: args.forDailySalesAndCollectionOnly,
      description: args.description,
      encoder: args.encoder,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('expenseCharts', payload)
    return { id, legacyId }
  },
})

export const deleteExpenseChart = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('expenseCharts')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return existing._id
  },
})

export const upsertStockCategoryGroup = mutation({
  args: {
    legacyId: v.optional(v.string()),
    name: v.string(),
    groupName: v.string(),
    showInApsMonitorStockReports: v.boolean(),
    encoder: v.string(),
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'stockCategoryGroups'))
    const existing = await ctx.db
      .query('stockCategoryGroups')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      name: args.name,
      groupName: args.groupName,
      showInApsMonitorStockReports: args.showInApsMonitorStockReports,
      encoder: args.encoder,
      lastUpdateAt: args.lastUpdateAt || timestamp,
      lastUpdateBy: args.lastUpdateBy || args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('stockCategoryGroups', payload)
    return { id, legacyId }
  },
})

export const deleteStockCategoryGroup = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('stockCategoryGroups')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return existing._id
  },
})

export const upsertPurchaseEntry = mutation({
  args: {
    legacyId: v.optional(v.string()),
    entryDate: v.string(),
    purchaseDate: v.string(),
    orCiNumber: v.string(),
    supplierLegacyId: v.optional(v.string()),
    supplierName: v.string(),
    isCash: v.boolean(),
    encoder: v.string(),
    detailRows: v.array(
      v.object({
        lineNo: v.number(),
        stockItemLegacyId: v.optional(v.string()),
        stockCode: v.string(),
        stockName: v.string(),
        qty: v.number(),
        unitCost: v.number(),
        amount: v.number(),
      }),
    ),
    discountRows: v.array(
      v.object({
        lineNo: v.number(),
        particulars: v.string(),
        qty: v.number(),
        price: v.number(),
        amount: v.number(),
      }),
    ),
    additionalRows: v.array(
      v.object({
        lineNo: v.number(),
        particulars: v.string(),
        qty: v.number(),
        price: v.number(),
        amount: v.number(),
      }),
    ),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'purchaseEntries'))
    const existing = await ctx.db
      .query('purchaseEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      entryDate: args.entryDate,
      purchaseDate: args.purchaseDate,
      orCiNumber: args.orCiNumber,
      supplierLegacyId: args.supplierLegacyId,
      supplierName: args.supplierName,
      isCash: args.isCash,
      encoder: args.encoder,
      detailRows: args.detailRows,
      discountRows: args.discountRows,
      additionalRows: args.additionalRows,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('purchaseEntries', payload)
    return { id, legacyId }
  },
})

export const deletePurchaseEntry = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('purchaseEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const upsertSalesEntry = mutation({
  args: {
    legacyId: v.optional(v.string()),
    entryDate: v.string(),
    salesDate: v.string(),
    orCiNumber: v.string(),
    customerLegacyId: v.optional(v.string()),
    customerName: v.string(),
    isCash: v.boolean(),
    encoder: v.string(),
    detailRows: v.array(
      v.object({
        lineNo: v.number(),
        stockItemLegacyId: v.optional(v.string()),
        stockCode: v.string(),
        stockName: v.string(),
        qty: v.number(),
        unitCost: v.number(),
        amount: v.number(),
        discountAmount: v.number(),
        otherDiscountAmount: v.number(),
        netAmount: v.number(),
        capitalAmount: v.number(),
        markupAmount: v.number(),
        markupPercent: v.number(),
      }),
    ),
    discountRows: v.array(
      v.object({
        lineNo: v.number(),
        particulars: v.string(),
        qty: v.number(),
        price: v.number(),
        amount: v.number(),
      }),
    ),
    additionalRows: v.array(
      v.object({
        lineNo: v.number(),
        particulars: v.string(),
        qty: v.number(),
        price: v.number(),
        amount: v.number(),
      }),
    ),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'salesEntries'))
    const existing = await ctx.db
      .query('salesEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      entryDate: args.entryDate,
      salesDate: args.salesDate,
      orCiNumber: args.orCiNumber,
      customerLegacyId: args.customerLegacyId,
      customerName: args.customerName,
      isCash: args.isCash,
      encoder: args.encoder,
      detailRows: args.detailRows,
      discountRows: args.discountRows,
      additionalRows: args.additionalRows,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('salesEntries', payload)
    return { id, legacyId }
  },
})

export const deleteSalesEntry = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('salesEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    const arCreditEntries = await ctx.db
      .query('arCreditEntries')
      .withIndex('by_sale_legacy_id', (q) => q.eq('saleLegacyId', args.legacyId))
      .collect()
    for (const entry of arCreditEntries) {
      await ctx.db.delete(entry._id)
    }
    const arDebitEntries = await ctx.db
      .query('arDebitEntries')
      .withIndex('by_sale_legacy_id', (q) => q.eq('saleLegacyId', args.legacyId))
      .collect()
    for (const entry of arDebitEntries) {
      await ctx.db.delete(entry._id)
    }
    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const upsertStockTransactionEntry = mutation({
  args: {
    legacyId: v.optional(v.string()),
    entryDate: v.string(),
    transferDate: v.string(),
    transferId: v.string(),
    transactionName: v.string(),
    branchLegacyId: v.optional(v.string()),
    transacteeName: v.string(),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    detailRows: v.array(
      v.object({
        lineNo: v.number(),
        stockItemLegacyId: v.optional(v.string()),
        stockCode: v.string(),
        stockName: v.string(),
        qty: v.number(),
        unitCost: v.number(),
        amount: v.number(),
        capitalAmount: v.number(),
        markupAmount: v.number(),
        markupPercent: v.number(),
      }),
    ),
    discountRows: v.array(
      v.object({
        lineNo: v.number(),
        particulars: v.string(),
        qty: v.number(),
        price: v.number(),
        amount: v.number(),
      }),
    ),
    additionalRows: v.array(
      v.object({
        lineNo: v.number(),
        particulars: v.string(),
        qty: v.number(),
        price: v.number(),
        amount: v.number(),
      }),
    ),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'stockTransactionEntries'))
    const existing = await ctx.db
      .query('stockTransactionEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      entryDate: args.entryDate,
      transferDate: args.transferDate,
      transferId: args.transferId,
      transactionName: args.transactionName,
      branchLegacyId: args.branchLegacyId,
      transacteeName: args.transacteeName,
      remarks: args.remarks,
      encoder: args.encoder,
      detailRows: args.detailRows,
      discountRows: args.discountRows,
      additionalRows: args.additionalRows,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('stockTransactionEntries', payload)
    return { id, legacyId }
  },
})

export const deleteStockTransactionEntry = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('stockTransactionEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const upsertStockInEntry = mutation({
  args: {
    legacyId: v.optional(v.string()),
    entryDate: v.string(),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    detailRows: v.array(
      v.object({
        lineNo: v.number(),
        stockItemLegacyId: v.optional(v.string()),
        stockCode: v.string(),
        stockName: v.string(),
        qty: v.number(),
        unitCost: v.number(),
        amount: v.number(),
      }),
    ),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'stockInEntries'))
    const existing = await ctx.db
      .query('stockInEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      entryDate: args.entryDate,
      remarks: args.remarks,
      encoder: args.encoder,
      detailRows: args.detailRows,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('stockInEntries', payload)
    return { id, legacyId }
  },
})

export const deleteStockInEntry = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('stockInEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const upsertStockOutEntry = mutation({
  args: {
    legacyId: v.optional(v.string()),
    entryDate: v.string(),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    detailRows: v.array(
      v.object({
        lineNo: v.number(),
        stockItemLegacyId: v.optional(v.string()),
        stockCode: v.string(),
        stockName: v.string(),
        qty: v.number(),
        unitCost: v.number(),
        amount: v.number(),
      }),
    ),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'stockOutEntries'))
    const existing = await ctx.db
      .query('stockOutEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      entryDate: args.entryDate,
      remarks: args.remarks,
      encoder: args.encoder,
      detailRows: args.detailRows,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('stockOutEntries', payload)
    return { id, legacyId }
  },
})

export const deleteStockOutEntry = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('stockOutEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const upsertApCreditEntry = mutation({
  args: {
    legacyId: v.optional(v.string()),
    purchaseLegacyId: v.optional(v.string()),
    supplierLegacyId: v.optional(v.string()),
    companyName: v.string(),
    entryDate: v.string(),
    reference: v.string(),
    encoder: v.string(),
    cashAmount: v.number(),
    detailRows: v.array(
      v.object({
        lineNo: v.number(),
        checkNumber: v.string(),
        checkDate: v.string(),
        bankName: v.string(),
        amount: v.number(),
      }),
    ),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'apCreditEntries'))
    const existing = await ctx.db
      .query('apCreditEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      purchaseLegacyId: args.purchaseLegacyId,
      supplierLegacyId: args.supplierLegacyId,
      companyName: args.companyName,
      entryDate: args.entryDate,
      reference: args.reference,
      encoder: args.encoder,
      cashAmount: args.cashAmount,
      detailRows: args.detailRows,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('apCreditEntries', payload)
    return { id, legacyId }
  },
})

export const deleteApCreditEntry = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('apCreditEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const upsertApDebitEntry = mutation({
  args: {
    legacyId: v.optional(v.string()),
    purchaseLegacyId: v.optional(v.string()),
    supplierLegacyId: v.optional(v.string()),
    companyName: v.string(),
    entryDate: v.string(),
    amount: v.number(),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'apDebitEntries'))
    const existing = await ctx.db
      .query('apDebitEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      purchaseLegacyId: args.purchaseLegacyId,
      supplierLegacyId: args.supplierLegacyId,
      companyName: args.companyName,
      entryDate: args.entryDate,
      amount: args.amount,
      remarks: args.remarks,
      encoder: args.encoder,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('apDebitEntries', payload)
    return { id, legacyId }
  },
})

export const deleteApDebitEntry = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('apDebitEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const upsertArCreditEntry = mutation({
  args: {
    legacyId: v.optional(v.string()),
    saleLegacyId: v.optional(v.string()),
    customerLegacyId: v.optional(v.string()),
    companyName: v.string(),
    entryDate: v.string(),
    reference: v.string(),
    encoder: v.string(),
    cashAmount: v.number(),
    detailRows: v.array(
      v.object({
        lineNo: v.number(),
        checkNumber: v.string(),
        checkDate: v.string(),
        bankName: v.string(),
        amount: v.number(),
      }),
    ),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'arCreditEntries'))
    const existing = await ctx.db
      .query('arCreditEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      saleLegacyId: args.saleLegacyId,
      customerLegacyId: args.customerLegacyId,
      companyName: args.companyName,
      entryDate: args.entryDate,
      reference: args.reference,
      encoder: args.encoder,
      cashAmount: args.cashAmount,
      detailRows: args.detailRows,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('arCreditEntries', payload)
    return { id, legacyId }
  },
})

export const deleteArCreditEntry = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('arCreditEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const upsertRebateEntry = mutation({
  args: {
    legacyId: v.optional(v.string()),
    supplierLegacyId: v.optional(v.string()),
    companyName: v.string(),
    entryDate: v.string(),
    reference: v.string(),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    cashAmount: v.number(),
    detailRows: v.array(
      v.object({
        lineNo: v.number(),
        checkNumber: v.string(),
        checkDate: v.string(),
        bankName: v.string(),
        amount: v.number(),
      }),
    ),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'rebateEntries'))
    const existing = await ctx.db
      .query('rebateEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      supplierLegacyId: args.supplierLegacyId,
      companyName: args.companyName,
      entryDate: args.entryDate,
      reference: args.reference,
      remarks: args.remarks,
      encoder: args.encoder,
      cashAmount: args.cashAmount,
      detailRows: args.detailRows,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('rebateEntries', payload)
    return { id, legacyId }
  },
})

export const deleteRebateEntry = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('rebateEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const upsertArDebitEntry = mutation({
  args: {
    legacyId: v.optional(v.string()),
    saleLegacyId: v.optional(v.string()),
    customerLegacyId: v.optional(v.string()),
    companyName: v.string(),
    entryDate: v.string(),
    amount: v.number(),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'arDebitEntries'))
    const existing = await ctx.db
      .query('arDebitEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      saleLegacyId: args.saleLegacyId,
      customerLegacyId: args.customerLegacyId,
      companyName: args.companyName,
      entryDate: args.entryDate,
      amount: args.amount,
      remarks: args.remarks,
      encoder: args.encoder,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('arDebitEntries', payload)
    return { id, legacyId }
  },
})

export const deleteArDebitEntry = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('arDebitEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const upsertCheckEntry = mutation({
  args: {
    legacyId: v.optional(v.string()),
    entryDate: v.string(),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    detailRows: v.array(
      v.object({
        lineNo: v.number(),
        checkNumber: v.string(),
        checkDate: v.string(),
        bankName: v.string(),
        amount: v.number(),
        nature: v.string(),
      }),
    ),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'checkEntries'))
    const existing = await ctx.db
      .query('checkEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      entryDate: args.entryDate,
      remarks: args.remarks,
      encoder: args.encoder,
      detailRows: args.detailRows,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('checkEntries', payload)
    return { id, legacyId }
  },
})

export const deleteCheckEntry = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('checkEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const upsertOtherIncomeEntry = mutation({
  args: {
    legacyId: v.optional(v.string()),
    entryDate: v.string(),
    branchLegacyId: v.optional(v.string()),
    branchName: v.optional(v.string()),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    detailRows: v.array(
      v.object({
        lineNo: v.number(),
        otherIncomeChartLegacyId: v.optional(v.string()),
        code: v.string(),
        name: v.string(),
        reference: v.optional(v.string()),
        cashAmount: v.number(),
        checkAmount: v.number(),
        totalAmount: v.number(),
      }),
    ),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'otherIncomeEntries'))
    const existing = await ctx.db
      .query('otherIncomeEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      entryDate: args.entryDate,
      branchLegacyId: args.branchLegacyId,
      branchName: args.branchName,
      remarks: args.remarks,
      encoder: args.encoder,
      detailRows: args.detailRows,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('otherIncomeEntries', payload)
    return { id, legacyId }
  },
})

export const upsertExpenseEntry = mutation({
  args: {
    legacyId: v.optional(v.string()),
    entryDate: v.string(),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    detailRows: v.array(
      v.object({
        lineNo: v.number(),
        expenseChartLegacyId: v.optional(v.string()),
        code: v.string(),
        name: v.string(),
        reference: v.optional(v.string()),
        cashAmount: v.number(),
        checkAmount: v.number(),
        totalAmount: v.number(),
      }),
    ),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'expenseEntries'))
    const existing = await ctx.db
      .query('expenseEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      entryDate: args.entryDate,
      remarks: args.remarks,
      encoder: args.encoder,
      detailRows: args.detailRows,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('expenseEntries', payload)
    return { id, legacyId }
  },
})

export const upsertOtherIncomeChart = mutation({
  args: {
    legacyId: v.optional(v.string()),
    code: v.string(),
    name: v.string(),
    description: v.optional(v.string()),
    encoder: v.string(),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const timestamp = makeLegacyTimestamp()
    const legacyId =
      args.legacyId?.trim() || (await nextLegacyId(ctx, 'otherIncomeCharts'))
    const existing = await ctx.db
      .query('otherIncomeCharts')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', legacyId))
      .unique()
    const payload = {
      legacyId,
      code: args.code,
      name: args.name,
      description: args.description,
      encoder: args.encoder,
      lastUpdateAt: timestamp,
      lastUpdateBy: args.encoder,
      isActive: args.isActive,
    }
    if (existing) {
      await ctx.db.patch(existing._id, payload)
      return { id: existing._id, legacyId }
    }
    const id = await ctx.db.insert('otherIncomeCharts', payload)
    return { id, legacyId }
  },
})

export const deleteOtherIncomeChart = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('otherIncomeCharts')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null

    const relatedEntries = await ctx.db.query('otherIncomeEntries').collect()
    const isInUse = relatedEntries.some((entry) =>
      entry.detailRows.some(
        (row) => row.otherIncomeChartLegacyId === args.legacyId,
      ),
    )
    if (isInUse) {
      throw new Error(
        'This other income chart is already used by Other Income File entries.',
      )
    }

    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const deleteOtherIncomeEntry = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('otherIncomeEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const deleteExpenseEntry = mutation({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('expenseEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
    if (!existing) return null
    await ctx.db.delete(existing._id)
    return { id: existing._id, legacyId: existing.legacyId }
  },
})

export const listStockItems = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('stockItems').withIndex('by_code').collect()
  },
})

export const listUsers = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('users').withIndex('by_username').collect()
  },
})

export const getUserByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('users')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const getStockItemByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('stockItems')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listBranches = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('branches').withIndex('by_code').collect()
  },
})

export const getBranchByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('branches')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listSuppliers = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('suppliers').withIndex('by_code').collect()
  },
})

export const getSupplierByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('suppliers')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listCustomers = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('customers').withIndex('by_code').collect()
  },
})

export const getCustomerByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('customers')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listExpenseCharts = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('expenseCharts').withIndex('by_code').collect()
  },
})

export const getExpenseChartByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('expenseCharts')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listStockCategoryGroups = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query('stockCategoryGroups')
      .withIndex('by_name')
      .collect()
  },
})

export const getStockCategoryGroupByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('stockCategoryGroups')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listPurchaseEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('purchaseEntries').withIndex('by_entry_date').collect()
  },
})

export const getPurchaseEntryByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('purchaseEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listSalesEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('salesEntries').withIndex('by_entry_date').collect()
  },
})

export const getSalesEntryByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('salesEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listStockTransactionEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query('stockTransactionEntries')
      .withIndex('by_entry_date')
      .collect()
  },
})

export const getStockTransactionEntryByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('stockTransactionEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listStockInEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query('stockInEntries')
      .withIndex('by_entry_date')
      .collect()
  },
})

export const getStockInEntryByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('stockInEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listStockOutEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query('stockOutEntries')
      .withIndex('by_entry_date')
      .collect()
  },
})

export const getStockOutEntryByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('stockOutEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listApCreditEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('apCreditEntries').withIndex('by_entry_date').collect()
  },
})

export const getApCreditEntryByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('apCreditEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listApDebitEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('apDebitEntries').withIndex('by_entry_date').collect()
  },
})

export const getApDebitEntryByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('apDebitEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listArCreditEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('arCreditEntries').withIndex('by_entry_date').collect()
  },
})

export const getArCreditEntryByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('arCreditEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listRebateEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('rebateEntries').withIndex('by_entry_date').collect()
  },
})

export const getRebateEntryByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('rebateEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listArDebitEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('arDebitEntries').withIndex('by_entry_date').collect()
  },
})

export const getArDebitEntryByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('arDebitEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listCheckEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('checkEntries').withIndex('by_entry_date').collect()
  },
})

export const getCheckEntryByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('checkEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listOtherIncomeEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query('otherIncomeEntries')
      .withIndex('by_entry_date')
      .collect()
  },
})

export const listOtherIncomeCharts = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('otherIncomeCharts').withIndex('by_code').collect()
  },
})

export const getOtherIncomeChartByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('otherIncomeCharts')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const getOtherIncomeEntryByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('otherIncomeEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})

export const listExpenseEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query('expenseEntries')
      .withIndex('by_entry_date')
      .collect()
  },
})

export const getExpenseEntryByLegacyId = query({
  args: { legacyId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('expenseEntries')
      .withIndex('by_legacy_id', (q) => q.eq('legacyId', args.legacyId))
      .unique()
  },
})
