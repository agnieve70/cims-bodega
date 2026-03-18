import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  users: defineTable({
    legacyId: v.string(),
    clerkUserId: v.optional(v.string()),
    username: v.string(),
    fullName: v.string(),
    email: v.string(),
    role: v.string(),
    canAdd: v.boolean(),
    canEdit: v.boolean(),
    canDelete: v.boolean(),
    canViewReports: v.boolean(),
    entryPermissions: v.optional(
      v.array(
      v.object({
        workspaceId: v.string(),
        label: v.string(),
        canView: v.boolean(),
        canAdd: v.boolean(),
        canEdit: v.boolean(),
        canDelete: v.boolean(),
      }),
    )),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_username', ['username'])
    .index('by_email', ['email']),
  stockItems: defineTable({
    legacyId: v.string(),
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
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_code', ['code'])
    .index('by_category_name', ['categoryName']),
  branches: defineTable({
    legacyId: v.string(),
    code: v.string(),
    name: v.string(),
    inCharge: v.string(),
    aps: v.optional(v.string()),
    farmCustomer: v.boolean(),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_code', ['code'])
    .index('by_name', ['name']),
  suppliers: defineTable({
    legacyId: v.string(),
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
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_code', ['code'])
    .index('by_company', ['company']),
  customers: defineTable({
    legacyId: v.string(),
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
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_code', ['code'])
    .index('by_company', ['company']),
  expenseCharts: defineTable({
    legacyId: v.string(),
    code: v.string(),
    name: v.string(),
    notIncludedInDailySalesAndCollection: v.boolean(),
    forDailySalesAndCollectionOnly: v.boolean(),
    description: v.optional(v.string()),
    encoder: v.string(),
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_code', ['code'])
    .index('by_name', ['name']),
  stockCategoryGroups: defineTable({
    legacyId: v.string(),
    name: v.string(),
    groupName: v.string(),
    showInApsMonitorStockReports: v.boolean(),
    encoder: v.string(),
    lastUpdateAt: v.string(),
    lastUpdateBy: v.string(),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_name', ['name'])
    .index('by_group_name', ['groupName']),
  purchaseEntries: defineTable({
    legacyId: v.string(),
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
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_entry_date', ['entryDate'])
    .index('by_supplier_legacy_id', ['supplierLegacyId']),
  salesEntries: defineTable({
    legacyId: v.string(),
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
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_entry_date', ['entryDate'])
    .index('by_customer_legacy_id', ['customerLegacyId']),
  stockTransactionEntries: defineTable({
    legacyId: v.string(),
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
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_entry_date', ['entryDate'])
    .index('by_branch_legacy_id', ['branchLegacyId']),
  stockInEntries: defineTable({
    legacyId: v.string(),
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
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_entry_date', ['entryDate']),
  stockOutEntries: defineTable({
    legacyId: v.string(),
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
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_entry_date', ['entryDate']),
  apCreditEntries: defineTable({
    legacyId: v.string(),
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
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_purchase_legacy_id', ['purchaseLegacyId'])
    .index('by_entry_date', ['entryDate']),
  apDebitEntries: defineTable({
    legacyId: v.string(),
    purchaseLegacyId: v.optional(v.string()),
    supplierLegacyId: v.optional(v.string()),
    companyName: v.string(),
    entryDate: v.string(),
    amount: v.number(),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_purchase_legacy_id', ['purchaseLegacyId'])
    .index('by_entry_date', ['entryDate']),
  arCreditEntries: defineTable({
    legacyId: v.string(),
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
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_sale_legacy_id', ['saleLegacyId'])
    .index('by_entry_date', ['entryDate']),
  rebateEntries: defineTable({
    legacyId: v.string(),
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
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_supplier_legacy_id', ['supplierLegacyId'])
    .index('by_entry_date', ['entryDate']),
  arDebitEntries: defineTable({
    legacyId: v.string(),
    saleLegacyId: v.optional(v.string()),
    customerLegacyId: v.optional(v.string()),
    companyName: v.string(),
    entryDate: v.string(),
    amount: v.number(),
    remarks: v.optional(v.string()),
    encoder: v.string(),
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_sale_legacy_id', ['saleLegacyId'])
    .index('by_entry_date', ['entryDate']),
  checkEntries: defineTable({
    legacyId: v.string(),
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
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_entry_date', ['entryDate']),
  otherIncomeCharts: defineTable({
    legacyId: v.string(),
    code: v.string(),
    name: v.string(),
    description: v.optional(v.string()),
    encoder: v.string(),
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_code', ['code'])
    .index('by_name', ['name']),
  otherIncomeEntries: defineTable({
    legacyId: v.string(),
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
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_entry_date', ['entryDate']),
  expenseEntries: defineTable({
    legacyId: v.string(),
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
    lastUpdateAt: v.optional(v.string()),
    lastUpdateBy: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index('by_legacy_id', ['legacyId'])
    .index('by_entry_date', ['entryDate']),
})
