// Mock data for SAIL Procurement Intelligence Platform

export const mockTenders = [
  {
    id: "SAIL/PROC/2024-25/1876",
    title: "Supply of Coking Coal (Hard) for SAIL Plants",
    shortTitle: "Coal Procurement",
    category: "Raw Materials",
    estimatedValue: "152.48 Cr",
    dueDateTime: "28 May 2024 | 15:00 IST",
    dueDate: "28 May 2024",
    dueTime: "15:00 IST",
    tenderType: "Open Tender",
    status: "Active",
    createdBy: "Amit Kumar",
    createdOn: "20 May 2024, 10:15 AM",
    lastUpdated: "20 May 2024, 11:20 AM",
    complianceScore: 85,
    riskScore: 62,
    riskLevel: "Medium Risk",
    riskColor: "#E28743", // Orange/Amber
    
    // AI Summary
    aiSummary: [
      "Scope: Supply of Coking Coal (Hard) for SAIL Plants as per technical specification.",
      "Key Terms: Delivery in lots, 90% payment within 30 days, LD applicable @ 0.5% per week of delay.",
      "Documents: 42 documents analyzed (ITB, GCC, SCC, BOQ, Specs, Annexures, Corrigenda).",
      "Commercials: 7 price schedules identified; evaluation on Total Landed Cost basis.",
      "Risks: 3 high-priority compliance gaps; 2 vendor risks flagged."
    ],
    
    // Compliance Checklist
    complianceChecklist: [
      { id: 1, name: "Pre-Qualification", status: "Compliant" },
      { id: 2, name: "Technical Compliance", status: "Compliant" },
      { id: 3, name: "Financial Compliance", status: "Partial", details: "Audited financials for FY 22-23 pending for one consortium partner" },
      { id: 4, name: "Legal & Contractual", status: "Compliant" },
      { id: 5, name: "ESG & Sustainability", status: "Partial", details: "Carbon offset pledge documentation missing" },
      { id: 6, name: "Other Declarations", status: "Compliant" }
    ],
    
    // Vendor Risk Flags
    vendorRisk: {
      score: 62,
      level: "Medium Risk",
      flags: [
        { label: "Litigation history found", status: "Warning", desc: "Active arbitration case with RINL" },
        { label: "Payment delay incidents", status: "Warning", desc: "2 delays flagged in last 12 months" },
        { label: "Blacklisted / Debarred", status: "Success", desc: "None" },
        { label: "Financial Stability", status: "Success", desc: "Stable" },
        { label: "Past Performance", status: "Warning", desc: "Average" }
      ]
    },
    
    // Committee Note
    committeeNote: "The tender is critical for uninterrupted production. Technical specifications are aligned with plant requirements. While the vendor has adequate capability, certain financial compliance documents are pending. It is recommended to seek clarification and proceed subject to submission of pending documents and approval from Competent Authority.",
    
    // Highlights for Approval
    highlights: [
      { type: "success", text: "Technical fitment confirmed" },
      { type: "success", text: "Competitive pricing observed" },
      { type: "warning", text: "Pending bank guarantee format" },
      { type: "warning", text: "IT Return (FY 22-23) pending" },
      { type: "success", text: "Risk score within acceptable limits" }
    ],
    
    // Document Intel Repository
    documents: [
      { name: "Supply Agreement - ABC Pvt Ltd.pdf", status: "Processed", pages: 12, size: "2.4 MB", time: "Today, 10:12 AM" },
      { name: "Technical Specification - Coal.pdf", status: "Processed", pages: 48, size: "8.1 MB", time: "Today, 09:47 AM" },
      { name: "NDA - Global Mining Inc.pdf", status: "Processing", pages: 5, size: "1.1 MB", time: "Today, 09:10 AM" },
      { name: "PO Terms & Conditions.pdf", status: "Queued", pages: 18, size: "3.7 MB", time: "Today, 08:42 AM" },
      { name: "Service Level Agreement.pdf", status: "Processed", pages: 14, size: "2.8 MB", time: "Yesterday, 06:21 PM" }
    ],
    
    // Clause Extraction
    clauses: [
      { id: "3.1", name: "Delivery", text: "The Supplier shall deliver the Goods within 30 days from the date of Purchase Order. Delay in delivery will attract Liquidated Damages (LD) as per clause 7.2.", tag: "Delivery", confidence: "95%" },
      { id: "4.2", name: "Payment Terms", text: "Payment shall be made within 30 days from the date of receipt of invoice, subject to satisfactory delivery and acceptance of goods.", tag: "Payment", confidence: "92%" },
      { id: "6.1", name: "Termination", text: "Either party may terminate this Agreement by giving 30 days written notice to the other party in case of material breach or default.", tag: "Termination", confidence: "90%" },
      { id: "8.3", name: "Indemnity", text: "The Supplier shall indemnify and hold harmless SAIL from and against any third-party claims arising out of negligence, copyright infringement or breach of contract.", tag: "Liability", confidence: "91%" },
      { id: "9.2", name: "Governing Law", text: "This Agreement shall be governed by the laws of India and subject to the exclusive jurisdiction of the courts at New Delhi.", tag: "Legal", confidence: "93%" }
    ],
    
    // Citations
    citations: [
      { doc: "Supply Agreement - ABC Pvt Ltd.pdf", clause: "4.2 Payment Terms", page: 4, text: '"Payment shall be made within 30 days from the date of receipt of invoice..."', confidence: "92%" },
      { doc: "PO Terms & Conditions.pdf", clause: "2.4 Payment", page: 5, text: '"Invoices will be settled within thirty (30) days from the date of receipt..."', confidence: "90%" }
    ]
  },
  {
    id: "SAIL/PROC/2024-25/1842",
    title: "Supply of High-Grade Iron Ore Fines for Bokaro Steel Plant",
    shortTitle: "Iron Ore Raw Materials",
    category: "Raw Materials",
    estimatedValue: "98.60 Cr",
    dueDateTime: "05 June 2024 | 14:00 IST",
    dueDate: "05 June 2024",
    dueTime: "14:00 IST",
    tenderType: "Open Tender",
    status: "Active",
    createdBy: "Neha Singh",
    createdOn: "18 May 2024, 11:30 AM",
    lastUpdated: "28 May 2024, 09:55 AM",
    complianceScore: 92,
    riskScore: 28,
    riskLevel: "Low Risk",
    riskColor: "#10B981", // Green
    
    // AI Summary
    aiSummary: [
      "Scope: Supply of 120,000 MT High-Grade Iron Ore Fines (Fe 63.5% min) for Bokaro Steel Plant.",
      "Key Terms: Shipping terms FOR/FOB, payment within 45 days, late delivery penalty 1% per week capped at 10%.",
      "Documents: 29 documents analyzed including QA plan, logistics path, tender conditions.",
      "Commercials: 3 price schedules identified; freight costs are a key evaluation factor.",
      "Risks: Logistical route risk flagged due to monsoon season rail congestion."
    ],
    
    // Compliance Checklist
    complianceChecklist: [
      { id: 1, name: "Pre-Qualification", status: "Compliant" },
      { id: 2, name: "Technical Compliance", status: "Compliant" },
      { id: 3, name: "Financial Compliance", status: "Compliant" },
      { id: 4, name: "Legal & Contractual", status: "Partial", details: "Dispute resolution clause has non-standard arbitration seat proposal (Kolkata vs Delhi)" },
      { id: 5, name: "ESG & Sustainability", status: "Compliant" },
      { id: 6, name: "Other Declarations", status: "Compliant" }
    ],
    
    // Vendor Risk Flags
    vendorRisk: {
      score: 28,
      level: "Low Risk",
      flags: [
        { label: "Litigation history found", status: "Success", desc: "None" },
        { label: "Payment delay incidents", status: "Success", desc: "None" },
        { label: "Blacklisted / Debarred", status: "Success", desc: "None" },
        { label: "Financial Stability", status: "Success", desc: "Excellent (AAA rated)" },
        { label: "Past Performance", status: "Success", desc: "Good (SLA compliance 96%)" }
      ]
    },
    
    // Committee Note
    committeeNote: "The technical bid is fully compliant with Bokaro's steel plant raw material specification. The vendor M/s Orissa Mining Corp is a regular supplier with excellent credit rating and zero delivery defaults in past. Minor legal deviation on arbitration seat can be resolved through discussion before final contract signing. Highly recommended.",
    
    // Highlights for Approval
    highlights: [
      { type: "success", text: "Verified Fe content > 63.5%" },
      { type: "success", text: "Logistics plan approved by rail division" },
      { type: "success", text: "Competitor prices within 3% range" },
      { type: "success", text: "Low risk rating (28/100)" },
      { type: "warning", text: "Minor arbitration seat dispute pending" }
    ],
    
    // Document Intel Repository
    documents: [
      { name: "Orissa Mining Supply proposal.pdf", status: "Processed", pages: 20, size: "3.5 MB", time: "27 May 2024, 02:15 PM" },
      { name: "Iron Ore Specification Fines.pdf", status: "Processed", pages: 15, size: "2.1 MB", time: "25 May 2024, 11:30 AM" },
      { name: "Railway Freight Approval.pdf", status: "Processed", pages: 4, size: "0.8 MB", time: "24 May 2024, 04:20 PM" },
      { name: "HSE Compliance Certificate.pdf", status: "Processed", pages: 8, size: "1.5 MB", time: "24 May 2024, 09:30 AM" }
    ],
    
    // Clause Extraction
    clauses: [
      { id: "2.1", name: "Scope of Supply", text: "Supply of 120,000 Metric Tonnes of Iron Ore Fines with minimum Fe content of 63.5% as per ASTM standards.", tag: "Delivery", confidence: "98%" },
      { id: "4.5", name: "Arbitration", text: "Any disputes arising shall be settled under Indian Arbitration Act, with the seat of arbitration residing in Kolkata.", tag: "Legal", confidence: "88%" },
      { id: "5.1", name: "Quality Assurance", text: "Third-party inspection by SGS prior to dispatch at loading point. Rejection threshold set at Fe < 62.0%.", tag: "Quality", confidence: "96%" },
      { id: "7.1", name: "LD Penalty", text: "In case of delay, 1% of value of delayed cargo will be charged per week, capped at 10% maximum.", tag: "Termination", confidence: "94%" }
    ],
    
    // Citations
    citations: [
      { doc: "Orissa Mining Supply proposal.pdf", clause: "4.5 Arbitration", page: 12, text: '"...seat of arbitration residing in Kolkata."', confidence: "88%" },
      { doc: "Iron Ore Specification Fines.pdf", clause: "5.1 QA", page: 3, text: '"Third-party inspection by SGS prior to dispatch..."', confidence: "96%" }
    ]
  },
  {
    id: "SAIL/PROC/2024-25/1795",
    title: "Engineering & Maintenance Services for Blast Furnace 5 Overhaul",
    shortTitle: "Blast Furnace BF5 Revamp",
    category: "Engineering Services",
    estimatedValue: "42.15 Cr",
    dueDateTime: "12 June 2024 | 16:00 IST",
    dueDate: "12 June 2024",
    dueTime: "16:00 IST",
    tenderType: "Open Tender",
    status: "Active",
    createdBy: "Rakesh Verma",
    createdOn: "12 May 2024, 09:00 AM",
    lastUpdated: "28 May 2024, 09:08 AM",
    complianceScore: 78,
    riskScore: 78,
    riskLevel: "High Risk",
    riskColor: "#EF4444", // Red
    
    // AI Summary
    aiSummary: [
      "Scope: Modernization and structural overhaul of Blast Furnace 5 at Bhilai Steel Plant.",
      "Key Terms: Milestone-based payments, safety penalty rules, SLA breach fine up to ₹ 5 Lakhs per day.",
      "Documents: 58 documents including structural engineering drawings, project schedules, HSE guidelines.",
      "Commercials: Lump sum pricing with detailed bill of quantities (BOQ) for extra works.",
      "Risks: High schedule execution risk; potential impact on plant hot metal production."
    ],
    
    // Compliance Checklist
    complianceChecklist: [
      { id: 1, name: "Pre-Qualification", status: "Compliant" },
      { id: 2, name: "Technical Compliance", status: "Partial", details: "Detailed project execution chart missing critical path node details" },
      { id: 3, name: "Financial Compliance", status: "Compliant" },
      { id: 4, name: "Legal & Contractual", status: "Compliant" },
      { id: 5, name: "ESG & Sustainability", status: "Compliant", details: "HSE Safety certificate submitted" },
      { id: 6, name: "Other Declarations", status: "Partial", details: "Conflict of interest self-declaration pending signatures from consortium head" }
    ],
    
    // Vendor Risk Flags
    vendorRisk: {
      score: 78,
      level: "High Risk",
      flags: [
        { label: "Litigation history found", status: "Warning", desc: "Subcontractor dispute pending in High Court" },
        { label: "Payment delay incidents", status: "Warning", desc: "3 project delays in steel plants" },
        { label: "Blacklisted / Debarred", status: "Success", desc: "None" },
        { label: "Financial Stability", status: "Danger", desc: "High Debt-to-Equity Ratio" },
        { label: "Past Performance", status: "Danger", desc: "Below Average (SLA delay history)" }
      ]
    },
    
    // Committee Note
    committeeNote: "Crucial project for Bhilai hot metal capacity expansion. The vendor possesses unique technical competence, but past project delay history and financial debt levels pose significant execution risk. It is recommended to establish a strict penalty clause for project delays and obtain a higher performance bank guarantee (15% vs standard 10%).",
    
    // Highlights for Approval
    highlights: [
      { type: "success", text: "Advanced engineering credentials verified" },
      { type: "warning", text: "High execution risk due to schedule tightness" },
      { type: "warning", text: "Conflict of interest form pending signature" },
      { type: "warning", text: "Re-negotiated liquidated damages recommended" },
      { type: "warning", text: "Escrow account setup recommended for subcontractors" }
    ],
    
    // Document Intel Repository
    documents: [
      { name: "BF5 Modernization Bid.pdf", status: "Processed", pages: 35, size: "5.4 MB", time: "22 May 2024, 02:40 PM" },
      { name: "Bhilai BF5 Structural Drawings.pdf", status: "Processed", pages: 80, size: "15.2 MB", time: "20 May 2024, 10:10 AM" },
      { name: "Project Scheduling Critical Path.pdf", status: "Processed", pages: 12, size: "3.1 MB", time: "18 May 2024, 11:15 AM" },
      { name: "HSE Guidelines BF5.pdf", status: "Processed", pages: 24, size: "4.5 MB", time: "15 May 2024, 09:30 AM" }
    ],
    
    // Clause Extraction
    clauses: [
      { id: "1.1", name: "BF5 Execution Schedule", text: "All structural revamping activities must be completed within 120 shutdown days. Delays impact daily production of hot metal.", tag: "Delivery", confidence: "92%" },
      { id: "3.4", name: "Milestone Payments", text: "Payments are tied to completion of 4 key milestones: Site prep (10%), Hearth rebuild (40%), Cooling staves (30%), Commissioning (20%).", tag: "Payment", confidence: "95%" },
      { id: "8.1", name: "Safety Penalties", text: "Zero tolerance for safety violations. Any Category-A incident leads to immediate stop-work and ₹ 5 Lakhs penalty.", tag: "Liability", confidence: "97%" }
    ],
    
    // Citations
    citations: [
      { doc: "BF5 Modernization Bid.pdf", clause: "3.4 Payments", page: 8, text: '"Milestone payments: Site prep 10%, Hearth rebuild 40%..."', confidence: "95%" },
      { doc: "HSE Guidelines BF5.pdf", clause: "8.1 Safety", page: 19, text: '"Zero tolerance... Category-A incident leads to ₹ 5 Lakhs fine..."', confidence: "97%" }
    ]
  }
];

// Workflow Dashboard items
export const initialWorkflowQueue = [
  { id: "SAIL/PROC/2024-25/1876", title: "Supply of Coking Coal (Hard)", approver: "Amit Kumar", stage: "Technical Evaluation", dueTime: "Today, 02:30 PM", priority: "High" },
  { id: "SAIL/PROC/2024-25/1842", title: "Supply of High-Grade Iron Ore Fines", approver: "Neha Singh", stage: "Commercial Evaluation", dueTime: "Today, 04:15 PM", priority: "Medium" },
  { id: "SAIL/PROC/2024-25/1795", title: "Engineering Services for BF5 Overhaul", approver: "Rakesh Verma", stage: "Finance Approval", dueTime: "Tomorrow, 10:30 AM", priority: "High" },
  { id: "SAIL/PROC/2024-25/1771", title: "Raw Material Lime Stone Supply", approver: "Pooja Mehta", stage: "Final Approval", dueTime: "29 May 2024, 12:00 PM", priority: "Low" },
  { id: "SAIL/PROC/2024-25/1740", title: "Maintenance Contract for Hot Strip Mill", approver: "Vikram Sinha", stage: "Vendor Onboarding", dueTime: "29 May 2024, 03:45 PM", priority: "Medium" }
];

export const initialExceptions = [
  { id: "SAIL/PROC/2024-25/1712", title: "SLA breached for Technical Evaluation", time: "2h 45m", priority: "High" },
  { id: "SAIL/PROC/2024-25/1765", title: "Missing financial compliance document", time: "High", priority: "High" },
  { id: "SAIL/PROC/2024-25/1705", title: "Vendor risk flagged - High financial risk", time: "High", priority: "High", vendor: "Steel Solutions Pvt. Ltd." },
  { id: "SAIL/PROC/2024-25/1748", title: "Overdue response from vendor", time: "1d 6h", priority: "High" },
  { id: "SAIL/PROC/2024-25/1658", title: "Incomplete bid submission", time: "Medium", priority: "Medium", vendor: "Metal Works India Pvt. Ltd." }
];

export const initialAuditTrail = [
  { date: "28 May 2024, 10:32 AM", user: "Amit Kumar", action: "approved Technical Evaluation", tenderId: "SAIL/PROC/2024-25/1889" },
  { date: "28 May 2024, 09:55 AM", user: "Neha Singh", action: "requested additional documents", tenderId: "SAIL/PROC/2024-25/1876" },
  { date: "28 May 2024, 09:08 AM", user: "Rakesh Verma", action: "escalated workflow", tenderId: "SAIL/PROC/2024-25/1674" },
  { date: "28 May 2024, 08:45 AM", user: "Pooja Mehta", action: "reassigned workflow", tenderId: "SAIL/PROC/2024-25/1658" },
  { date: "28 May 2024, 08:12 AM", user: "System", action: "auto-escalated SLA breach", tenderId: "Commercial Evaluation" }
];

// Reports & Analytics Charts Data
export const spendAnalysisData = [
  { name: "Dec 2023", total: 1210, approved: 1050, review: 160 },
  { name: "Jan 2024", total: 1340, approved: 1160, review: 180 },
  { name: "Feb 2024", total: 1480, approved: 1250, review: 230 },
  { name: "Mar 2024", total: 1620, approved: 1380, review: 240 },
  { name: "Apr 2024", total: 1850, approved: 1560, review: 290 },
  { name: "May 2024", total: 1720, approved: 1470, review: 250 }
];

export const categorySpendData = [
  { name: "Raw Materials", value: 3150, percentage: "34.2%", color: "#0C3E94" },
  { name: "Coal & Coke", value: 2210, percentage: "24.0%", color: "#1E3A8A" },
  { name: "Ferro Alloys", value: 1420, percentage: "15.4%", color: "#0284C7" },
  { name: "Refractories", value: 980, percentage: "10.6%", color: "#F59E0B" },
  { name: "MRO & Spares", value: 760, percentage: "8.2%", color: "#EF4444" },
  { name: "Others", value: 700, percentage: "7.6%", color: "#10B981" }
];

export const topVendors = [
  { rank: 1, name: "Tata Steel Mining Ltd.", score: 92, status: "Excellent", statusColor: "#10B981" },
  { rank: 2, name: "JSW Steel Ltd.", score: 88, status: "Very Good", statusColor: "#059669" },
  { rank: 3, name: "NMDC Limited", score: 84, status: "Very Good", statusColor: "#059669" },
  { rank: 4, name: "Vedanta Limited", score: 78, status: "Good", statusColor: "#6EE7B7" },
  { rank: 5, name: "SAIL RSP Vendor", score: 74, status: "Good", statusColor: "#6EE7B7" }
];

export const cycleTimeTrendsData = [
  { name: "Dec 2023", cycle: 19.5, evaluation: 13.0, turnaround: 6.5 },
  { name: "Jan 2024", cycle: 18.0, evaluation: 12.0, turnaround: 6.0 },
  { name: "Feb 2024", cycle: 18.5, evaluation: 12.2, turnaround: 6.3 },
  { name: "Mar 2024", cycle: 19.0, evaluation: 12.5, turnaround: 6.5 },
  { name: "Apr 2024", cycle: 17.5, evaluation: 11.5, turnaround: 6.0 },
  { name: "May 2024", cycle: 18.6, evaluation: 12.3, turnaround: 6.3 }
];

// Knowledge Hub items
export const knowledgeRepository = [
  { id: 1, title: "General Conditions of Contract (GCC) - Rev. 9", type: "Policy", department: "Legal", version: "9.0", updated: "24 May 2024", status: "Active" },
  { id: 2, title: "Liquidated Damages Clauses (LD)", type: "Clause", department: "Legal", version: "4.2", updated: "20 May 2024", status: "Active" },
  { id: 3, title: "NIT Template - Supply (Open Tender)", type: "Template", department: "Procurement", version: "3.1", updated: "18 May 2024", status: "Active" },
  { id: 4, title: "Integrity Pact (IP) - Format", type: "Template", department: "Vigilance", version: "2.0", updated: "15 May 2024", status: "Active" },
  { id: 5, title: "Vendor Onboarding Playbook", type: "Playbook", department: "Vendors & Risk", version: "1.3", updated: "14 May 2024", status: "Active" },
  { id: 6, title: "E-Procurement Policy", type: "Policy", department: "IT & Digital", version: "2.1", updated: "10 May 2024", status: "Active" },
  { id: 7, title: "Technical Evaluation Checklist - Works", type: "Checklist", department: "Procurement", version: "5.0", updated: "08 May 2024", status: "Active" },
  { id: 8, title: "Purchase Order Terms & Conditions", type: "Clause", department: "Procurement", version: "3.4", updated: "06 May 2024", status: "Active" }
];

export const aiReferences = [
  { title: "Liquidated Damages Clauses (LD)", type: "Clause", match: "98%" },
  { title: "GCC - Rev. 9", type: "Policy", match: "96%" },
  { title: "Delay & Extension of Time - Clause 22", type: "Clause", match: "92%" },
  { title: "Performance Security Guidelines", type: "Policy", match: "91%" },
  { title: "Payment Terms & Milestones - Template", type: "Template", match: "90%" }
];

export const recentUpdates = [
  { time: "Today, 10:15 AM", user: "Amit Kumar (Legal)", desc: "GCC - Rev. 9 updated to version 9.0" },
  { time: "Today, 09:02 AM", user: "Neha Singh (Legal)", desc: "Added new clause: Force Majeure - Rev. 2.1" },
  { time: "Yesterday, 06:30 PM", user: "Rakesh Verma (Vigilance)", desc: "Updated Integrity Pact (IP) - Format to v2.0" },
  { time: "Yesterday, 04:20 PM", user: "Priya Mehta (Sustainability)", desc: "Added new checklist: ESG Compliance" }
];
