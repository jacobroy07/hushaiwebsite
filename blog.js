// Blog posts data with Lorem ipsum content
const blogPosts = [
  {
    id: 3,
    slug: "complete-migration-mca-website-v2-to-v3",
    title: 'Complete Migration of MCA website, from "V2" to "V3"',
    excerpt:
      "Ministry of Corporate Affairs announces final phase migration of 38 e-forms from MCA V2 to V3 portal. Key timeline and major changes for businesses.",
    content: `
      <div class="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6">
        <p class="text-blue-800 font-medium">In its ongoing efforts to promote ease of doing business, the Ministry of Corporate Affairs (MCA) has announced the final phase of migration of e-forms from the MCA V2 portal to the MCA V3 portal. This migration represents a significant step toward digitization and simplification of corporate compliance procedures.</p>
      </div>
      
      <p class="mb-6">In this phase, a total of <strong>38 forms</strong> are planned for migration. The Ministry has already successfully migrated several key forms, including DPT-3 (Return of Deposits), PAS-3 (Return of Allotment), and various charge-related forms to the V3 portal. Following this, the MCA is now set to migrate annual filing forms such as AOC-4, MGT-7, MGT-7A, along with several other e-forms, to the V3 platform.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">📅 Critical Migration Timeline</h2>
      <div class="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
        <h3 class="text-lg font-semibold text-red-800 mb-4">Important Dates to Remember:</h3>
        <ul class="space-y-3">
          <li class="flex items-start space-x-3">
            <span class="bg-red-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">June 8, 2025</span>
            <span><strong>Pay Later facility on the MCA V2 portal will be disabled.</strong></span>
          </li>
          <li class="flex items-start space-x-3">
            <span class="bg-red-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">June 18, 2025</span>
            <span><strong>Filing of forms on MCA V2 will be fully disabled.</strong> Stakeholders must ensure that all pending SRNs are paid and/or resubmitted.</span>
          </li>
          <li class="flex items-start space-x-3">
            <span class="bg-orange-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">July 9-13, 2025</span>
            <span><strong>The MCA V3 portal will remain non-operational.</strong> All urgent filings must be completed before July 9, 2025.</span>
          </li>
          <li class="flex items-start space-x-3">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">July 14, 2025</span>
            <span><strong>All forms mentioned will go live on the MCA V3 portal.</strong></span>
          </li>
        </ul>
      </div>
      
      <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">📋 Forms Being Migrated</h2>
      <p class="mb-4">The list of 38 forms includes 13 annual filing forms and 6 audit/cost audit forms. This migration will render the V2 portal obsolete for these forms. The new forms will be available on the V3 portal starting July 14, 2025.</p>
      
      <div class="grid md:grid-cols-2 gap-6 mb-6">
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 class="font-semibold text-blue-800 mb-3">📊 Annual Filing Forms:</h3>
          <p class="text-sm text-blue-700">AOC-4, AOC-4 CFS, AOC-4 (XBRL), AOC-1, AOC-2, MGT-7, MGT-7A, and CSR-2.</p>
        </div>
        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 class="font-semibold text-green-800 mb-3">🔍 Audit/Cost Audit Forms:</h3>
          <p class="text-sm text-green-700">ADT-1, ADT-2, ADT-3, ADT-4, CRA-2.</p>
        </div>
      </div>
      
      <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">💼 Key Changes in Filing of Financial Statements (AOC-4/AOC-4 XBRL)</h2>
      <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
        <ul class="space-y-4">
          <li class="flex items-start space-x-3">
            <span class="bg-yellow-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">NEW</span>
            <div>
              <strong>Mandatory Annexures:</strong> The Board's Report and Auditor's Report, earlier filed as separate attachments, must now be submitted as linked forms. Signed copies must still be attached.
            </div>
          </li>
          <li class="flex items-start space-x-3">
            <span class="bg-yellow-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">CHANGE</span>
            <div>
              <strong>AOC-1 and AOC-2:</strong> These are now annexures within AOC-4 rather than attachments. They become active only upon meeting applicable thresholds (e.g., AOC-1 activates if the company has subsidiaries or associates).
            </div>
          </li>
          <li class="flex items-start space-x-3">
            <span class="bg-yellow-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">UPDATE</span>
            <div>
              <strong>Editable Previous Year Figures:</strong> Pre-filled figures of the previous year can now be edited, subject to providing a valid justification.
            </div>
          </li>
          <li class="flex items-start space-x-3">
            <span class="bg-yellow-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">XBRL</span>
            <div>
              <strong>XBRL Filing:</strong> In AOC-4 XBRL, the signed financial statements must be submitted along with the XBRL instance. The existing XBRL taxonomy continues to apply.
            </div>
          </li>
          <li class="flex items-start space-x-3">
            <span class="bg-yellow-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">MERGE</span>
            <div>
              <strong>Standalone vs Consolidated Forms:</strong> Instead of separate AOC-4 and AOC-4 CFS forms, there will now be a single form with a field to indicate whether consolidation is applicable. This change also applies to AOC-4 NBFC and AOC-4 NBFC CFS.
            </div>
          </li>
          <li class="flex items-start space-x-3">
            <span class="bg-yellow-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">CIRP</span>
            <div>
              <strong>Companies Under CIRP:</strong> Companies undergoing Corporate Insolvency Resolution Process (CIRP) can now also file AOC-4 and MGT-7 e-forms on the V3 portal.
            </div>
          </li>
        </ul>
      </div>
      
      <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">📝 Filing of Annual Return (MGT-7)</h2>
      <div class="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
        <ul class="space-y-4">
          <li class="flex items-start space-x-3">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">EXCEL</span>
            <div>
              <strong>Excel Format Uploads:</strong> Lists of shareholders and debenture holders, previously submitted as PDF attachments, must now be provided in a downloadable Excel format. This list includes classifications such as promoters, non-promoters, foreign institutional investors, and gender of individual shareholders. For data privacy reasons, these details will not be visible in the final PDF version of the form.
            </div>
          </li>
          <li class="flex items-start space-x-3">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">MEETINGS</span>
            <div>
              <strong>Meeting Details:</strong> Information regarding meetings of the Board, its committees, and general meetings must also be submitted in Excel format.
            </div>
          </li>
          <li class="flex items-start space-x-3">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">TRANSFER</span>
            <div>
              <strong>Share Transfer Details:</strong> Any share transfers are to be reported using the prescribed Excel format.
            </div>
          </li>
          <li class="flex items-start space-x-3">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">MGT-8</span>
            <div>
              <strong>Integration of MGT-8:</strong> Previously a separate PDF attachment issued by a Practising Company Secretary, MGT-8 is now incorporated within the MGT-7 form. Its contents are fixed and cannot be edited. Any qualifications or observations must be reported directly within MGT-7.
            </div>
          </li>
          <li class="flex items-start space-x-3">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">PHOTO</span>
            <div>
              <strong>Verification of Registered Office:</strong> A photograph showing the external view of the registered office with the company name prominently displayed is now mandatory. The form also requires the registered office address, along with latitude and longitude, as on the last date of the financial year and as on the date of filing.
            </div>
          </li>
          <li class="flex items-start space-x-3">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded-full font-bold min-w-fit">LIAISON</span>
            <div>
              <strong>Beneficial Ownership Liaison:</strong> A new section requires disclosure of the designated person responsible for liaising with beneficial owners. Though mandated earlier via notification dated 27th October 2023, this field is now included within the MGT-7 e-form.
            </div>
          </li>
        </ul>
      </div>
      
      <div class="bg-blue-600 text-white rounded-lg p-6 mt-8">
        <h3 class="text-lg font-semibold mb-2">📞 Need Help with MCA V3 Migration?</h3>
        <p class="text-blue-100">Our compliance experts are ready to assist you with the transition. Contact us for personalized guidance and support.</p>
      </div>
    `,
    date: "August 16, 2025",
    author: "MCA Compliance Team",
    category: "MCA Updates",
    readTime: "12 min read",
    featured: true,
  },
  {
    id: 1,
    slug: "ev-policy-india-manufacturing-destination",
    title: "Government approves E-Vehicle policy to promote India as a manufacturing destination for EVs",
    excerpt:
      "Major Takeaways: Minimum Investment Rs 4150 Cr required with no cap on maximum Investment. 3 years timeline for setting up manufacturing facilities in India, and start commercial production of EVs. 50% domestic value addition to be reached within 5 years at the maximum.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Key Policy Highlights</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.</p>
      
      <p>Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
      
      <h3>Investment Requirements</h3>
      <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.</p>
      
      <p>Nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur.</p>
      
      <h3>Timeline and Implementation</h3>
      <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi.</p>
      
      <p>Id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus.</p>
    `,
    date: "January 15, 2025",
    author: "Policy Team",
    category: "Policy Updates",
    readTime: "8 min read",
    featured: true,
  },
  {
    id: 2,
    slug: "fdi-policy-changes-businesses-need-to-know",
    title: "FDI Policy Changes: What Businesses Need to Know",
    excerpt:
      "Comprehensive guide to recent FDI policy modifications and their implications for foreign investments in India.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Recent Policy Changes</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
      
      <h3>Impact on Foreign Investments</h3>
      <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.</p>
      
      <p>Consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.</p>
    `,
    date: "January 10, 2025",
    author: "Priya Sharma",
    category: "FDI & FEMA",
    readTime: "6 min read",
    featured: true,
  },
  {
    id: 4,
    slug: "xbrl-filing-requirements-complete-guide",
    title: "XBRL Filing Requirements: A Complete Guide",
    excerpt:
      "Everything you need to know about XBRL filing requirements for different types of companies and compliance deadlines.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>XBRL Filing Requirements</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "February 28, 2024",
    author: "Sneha Gupta",
    category: "XBRL Services",
    readTime: "7 min read",
  },
  {
    id: 5,
    slug: "private-equity-funding-regulatory-compliance-checklist",
    title: "Private Equity Funding: Regulatory Compliance Checklist",
    excerpt: "A comprehensive checklist for ensuring regulatory compliance during private equity funding rounds.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Compliance Checklist</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "February 25, 2024",
    author: "Vikram Singh",
    category: "Private Equity",
    readTime: "9 min read",
  },
  {
    id: 6,
    slug: "digital-signature-requirements-corporate-filings",
    title: "Digital Signature Requirements for Corporate Filings",
    excerpt:
      "Understanding the mandatory digital signature requirements for various corporate filings and compliance documents.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Signature Requirements</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "February 20, 2024",
    author: "Meera Joshi",
    category: "Corporate Law",
    readTime: "5 min read",
  },
  {
    id: 7,
    slug: "rbi-guidelines-foreign-exchange-transactions",
    title: "RBI Guidelines for Foreign Exchange Transactions",
    excerpt: "Latest RBI guidelines affecting foreign exchange transactions and their impact on businesses.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>RBI Guidelines</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "February 15, 2024",
    author: "Arjun Reddy",
    category: "FDI & FEMA",
    readTime: "8 min read",
  },
  {
    id: 8,
    slug: "company-incorporation-process-step-by-step-guide",
    title: "Company Incorporation Process: Step-by-Step Guide",
    excerpt:
      "A detailed walkthrough of the company incorporation process, required documents, and timeline expectations.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Incorporation Process</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "February 10, 2024",
    author: "Kavya Nair",
    category: "Formation & Incorporation",
    readTime: "12 min read",
  },
  {
    id: 9,
    slug: "llp-vs-company-choosing-right-business-structure",
    title: "LLP vs Company: Choosing the Right Business Structure",
    excerpt:
      "Comparative analysis of Limited Liability Partnership and Company structures to help you make the right choice.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>LLP vs Company</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "February 5, 2024",
    author: "Rohit Agarwal",
    category: "Formation & Incorporation",
    readTime: "6 min read",
  },
  {
    id: 10,
    slug: "stock-exchange-compliance-listed-companies",
    title: "Stock Exchange Compliance for Listed Companies",
    excerpt: "Essential compliance requirements for companies listed on Indian stock exchanges and best practices.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Stock Exchange Compliance</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "January 30, 2024",
    author: "Deepika Rao",
    category: "SEBI Compliance",
    readTime: "9 min read",
  },
  {
    id: 11,
    slug: "trust-registration-legal-requirements-process",
    title: "Trust Registration: Legal Requirements and Process",
    excerpt:
      "Complete guide to trust registration, including legal requirements, documentation, and regulatory compliance.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Trust Registration</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "January 25, 2024",
    author: "Suresh Kumar",
    category: "Formation & Incorporation",
    readTime: "7 min read",
  },
  {
    id: 12,
    slug: "merger-acquisition-compliance-framework",
    title: "Merger and Acquisition Compliance Framework",
    excerpt:
      "Understanding the regulatory framework for mergers and acquisitions in India and compliance requirements.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Merger and Acquisition Compliance</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "January 20, 2024",
    author: "Anita Desai",
    category: "Corporate Law",
    readTime: "11 min read",
  },
  {
    id: 13,
    slug: "depositories-act-compliance-key-requirements",
    title: "Depositories Act Compliance: Key Requirements",
    excerpt:
      "Essential compliance requirements under the Depositories Act and their implications for market participants.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Depositories Act Compliance</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "January 15, 2024",
    author: "Manoj Tiwari",
    category: "SEBI Compliance",
    readTime: "8 min read",
  },
  {
    id: 14,
    slug: "partnership-firm-formation-legal-tax-implications",
    title: "Partnership Firm Formation: Legal and Tax Implications",
    excerpt: "Comprehensive guide to partnership firm formation, including legal requirements and tax implications.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Partnership Firm Formation</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "January 10, 2024",
    author: "Ravi Krishnan",
    category: "Formation & Incorporation",
    readTime: "6 min read",
  },
  {
    id: 15,
    slug: "foreign-branch-office-setup-india",
    title: "Foreign Branch Office Setup in India",
    excerpt: "Step-by-step guide to setting up foreign branch offices in India and compliance requirements.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Foreign Branch Office Setup</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "January 5, 2024",
    author: "Sanjay Mehta",
    category: "FDI & FEMA",
    readTime: "10 min read",
  },
  {
    id: 16,
    slug: "corporate-governance-best-practices-2024",
    title: "Corporate Governance Best Practices 2024",
    excerpt:
      "Latest corporate governance best practices and their implementation for better compliance and transparency.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Corporate Governance Best Practices</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "December 30, 2023",
    author: "Pooja Bansal",
    category: "Corporate Law",
    readTime: "9 min read",
  },
  {
    id: 17,
    slug: "investor-protection-guidelines-recent-updates",
    title: "Investor Protection Guidelines: Recent Updates",
    excerpt:
      "Recent updates to investor protection guidelines and their impact on market participants and compliance requirements.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Investor Protection Guidelines</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "December 25, 2023",
    author: "Rahul Gupta",
    category: "SEBI Compliance",
    readTime: "7 min read",
  },
  {
    id: 18,
    slug: "society-registration-complete-legal-framework",
    title: "Society Registration: Complete Legal Framework",
    excerpt:
      "Understanding the legal framework for society registration, including documentation and compliance requirements.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Society Registration</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "December 20, 2023",
    author: "Nisha Agarwal",
    category: "Formation & Incorporation",
    readTime: "8 min read",
  },
  {
    id: 19,
    slug: "fipb-approval-process-what-you-need-to-know",
    title: "FIPB Approval Process: What You Need to Know",
    excerpt:
      "Detailed guide to the Foreign Investment Promotion Board approval process for non-automatic route investments.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>FIPB Approval Process</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "December 15, 2023",
    author: "Kiran Jain",
    category: "FDI & FEMA",
    readTime: "9 min read",
  },
  {
    id: 20,
    slug: "capital-increase-procedures-companies",
    title: "Capital Increase Procedures for Companies",
    excerpt:
      "Step-by-step procedures for increasing company capital, including regulatory approvals and documentation.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Capital Increase Procedures</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "December 10, 2023",
    author: "Ashok Sharma",
    category: "Corporate Law",
    readTime: "6 min read",
  },
  {
    id: 21,
    slug: "takeover-regulations-compliance-essentials",
    title: "Takeover Regulations: Compliance Essentials",
    excerpt:
      "Essential compliance requirements under securities takeover regulations and best practices for acquirers.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Takeover Regulations</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "December 5, 2023",
    author: "Sunita Yadav",
    category: "SEBI Compliance",
    readTime: "10 min read",
  },
  {
    id: 22,
    slug: "winding-up-procedures-legal-practical-aspects",
    title: "Winding Up Procedures: Legal and Practical Aspects",
    excerpt:
      "Comprehensive guide to company winding up procedures, including legal requirements and practical considerations.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Winding Up Procedures</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "November 30, 2023",
    author: "Vinod Kumar",
    category: "Corporate Law",
    readTime: "11 min read",
  },
  {
    id: 23,
    slug: "nominee-services-foreign-entities",
    title: "Nominee Services for Foreign Entities",
    excerpt:
      "Understanding nominee services for foreign branch and liaison offices in India and compliance requirements.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Nominee Services</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "November 25, 2023",
    author: "Geeta Pillai",
    category: "FDI & FEMA",
    readTime: "7 min read",
  },
  {
    id: 24,
    slug: "director-identification-number-din-complete-guide",
    title: "Director Identification Number (DIN): Complete Guide",
    excerpt:
      "Everything you need to know about obtaining and maintaining Director Identification Numbers for corporate compliance.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Director Identification Number</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "November 20, 2023",
    author: "Rajiv Malhotra",
    category: "Corporate Law",
    readTime: "5 min read",
  },
  {
    id: 25,
    slug: "listed-company-suspension-revocation-process",
    title: "Listed Company Suspension Revocation Process",
    excerpt: "Detailed process for revocation of suspension for listed companies and regulatory requirements.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Listed Company Suspension Revocation</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "November 15, 2023",
    author: "Madhuri Singh",
    category: "SEBI Compliance",
    readTime: "8 min read",
  },
  {
    id: 26,
    slug: "corporate-secretarial-services-best-practices",
    title: "Corporate Secretarial Services: Best Practices",
    excerpt:
      "Best practices for corporate secretarial services and maintaining compliance with regulatory requirements.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Corporate Secretarial Services</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "November 10, 2023",
    author: "Arun Khanna",
    category: "Corporate Law",
    readTime: "9 min read",
  },
  {
    id: 27,
    slug: "foreign-exchange-management-key-compliance-areas",
    title: "Foreign Exchange Management: Key Compliance Areas",
    excerpt: "Key compliance areas under Foreign Exchange Management Act and practical implementation strategies.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Foreign Exchange Management</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "November 5, 2023",
    author: "Shweta Pandey",
    category: "FDI & FEMA",
    readTime: "8 min read",
  },
  {
    id: 28,
    slug: "share-transfer-procedures-documentation",
    title: "Share Transfer Procedures and Documentation",
    excerpt: "Complete guide to share transfer procedures, required documentation, and regulatory compliance.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Share Transfer Procedures</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "October 30, 2023",
    author: "Naveen Choudhary",
    category: "Corporate Law",
    readTime: "6 min read",
  },
  {
    id: 29,
    slug: "xbrl-taxonomy-updates-implementation",
    title: "XBRL Taxonomy Updates and Implementation",
    excerpt: "Latest XBRL taxonomy updates and their implementation for different types of corporate entities.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>XBRL Taxonomy Updates</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "October 25, 2023",
    author: "Rekha Iyer",
    category: "XBRL Services",
    readTime: "7 min read",
  },
  {
    id: 30,
    slug: "statutory-governance-private-equity-investments",
    title: "Statutory Governance for Private Equity Investments",
    excerpt: "Statutory and regulatory governance requirements for private equity investments and portfolio companies.",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      
      <h3>Statutory Governance</h3>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    `,
    date: "October 20, 2023",
    author: "Sunil Verma",
    category: "Private Equity",
    readTime: "10 min read",
  },
]

// Initialize blog functionality
document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("blog.html")) {
    initBlogPage()
  }
})

function initBlogPage() {
  let currentCategory = "All"
  let currentSearchTerm = ""

  // Declare variables before using them
  const lucide = window.lucide // Assuming lucide is available globally
  const initScrollAnimations = window.initScrollAnimations // Assuming initScrollAnimations is available globally

  // Render initial posts
  renderFeaturedPosts()
  renderAllPosts()

  // Search functionality
  const searchInput = document.getElementById("search-input")
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearchTerm = e.target.value.toLowerCase()
      filterAndRenderPosts()
    })
  }

  // Category filter functionality
  const categoryButtons = document.querySelectorAll(".category-btn")
  categoryButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      categoryButtons.forEach((btn) => {
        btn.classList.remove("active", "bg-blue-600", "text-white", "shadow-lg", "scale-105")
        btn.classList.add("bg-white", "text-gray-700", "border", "border-gray-200")
      })

      // Add active class to clicked button
      this.classList.add("active", "bg-blue-600", "text-white", "shadow-lg", "scale-105")
      this.classList.remove("bg-white", "text-gray-700", "border", "border-gray-200")

      currentCategory = this.dataset.category
      filterAndRenderPosts()
    })
  })

  // Clear filters functionality
  const clearFiltersBtn = document.getElementById("clear-filters")
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", () => {
      currentCategory = "All"
      currentSearchTerm = ""

      // Reset search input
      if (searchInput) {
        searchInput.value = ""
      }

      // Reset category buttons
      categoryButtons.forEach((btn) => {
        btn.classList.remove("active", "bg-blue-600", "text-white", "shadow-lg", "scale-105")
        btn.classList.add("bg-white", "text-gray-700", "border", "border-gray-200")
      })

      // Activate "All" button
      const allButton = document.querySelector('[data-category="All"]')
      if (allButton) {
        allButton.classList.add("active", "bg-blue-600", "text-white", "shadow-lg", "scale-105")
        allButton.classList.remove("bg-white", "text-gray-700", "border", "border-gray-200")
      }

      filterAndRenderPosts()
    })
  }

  function filterAndRenderPosts() {
    renderAllPosts()
  }

  function renderFeaturedPosts() {
    const featuredContainer = document.getElementById("featured-posts")
    if (!featuredContainer) return

    const featuredPosts = blogPosts.filter((post) => post.featured)

    featuredContainer.innerHTML = featuredPosts
      .map(
        (post, index) => `
            <div class="animate-on-scroll opacity-0 translate-y-12 transition-all duration-1500 ease-out bg-white rounded-2xl shadow-lg border border-gray-200 hover:border-blue-300 hover:shadow-xl group overflow-hidden" style="transition-delay: ${index * 200}ms;">
                <div class="p-8">
                    <div class="flex items-center justify-between mb-4">
                        <div class="flex items-center space-x-2">
                            <i data-lucide="tag" class="h-4 w-4 text-blue-600"></i>
                            <span class="text-blue-600 text-sm font-medium">${post.category}</span>
                        </div>
                        <span class="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">Featured</span>
                    </div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors line-clamp-2">${post.title}</h3>
                    <p class="text-gray-600 leading-relaxed mb-6 line-clamp-3">${post.excerpt}</p>
                    <div class="flex items-center justify-between text-sm text-gray-500 mb-6">
                        <div class="flex items-center space-x-4">
                            <div class="flex items-center space-x-2">
                                <i data-lucide="user" class="h-4 w-4"></i>
                                <span>${post.author}</span>
                            </div>
                            <div class="flex items-center space-x-2">
                                <i data-lucide="calendar" class="h-4 w-4"></i>
                                <span>${post.date}</span>
                            </div>
                        </div>
                        <div class="flex items-center space-x-2">
                            <i data-lucide="clock" class="h-4 w-4"></i>
                            <span>${post.readTime}</span>
                        </div>
                    </div>
                    <button onclick="showBlogPost('${post.slug}')" class="text-blue-600 hover:text-blue-700 font-semibold flex items-center space-x-2 transition-all duration-300 hover:scale-105">
                        <span>Read Article</span>
                        <i data-lucide="arrow-right" class="h-4 w-4"></i>
                    </button>
                </div>
            </div>
        `,
      )
      .join("")

    // Reinitialize icons
    if (lucide) {
      lucide.createIcons()
    }
  }

  function renderAllPosts() {
    const allPostsContainer = document.getElementById("all-posts")
    const resultsCount = document.getElementById("results-count")
    const noResults = document.getElementById("no-results")

    if (!allPostsContainer) return

    const filteredPosts = blogPosts.filter((post) => {
      const matchesSearch =
        currentSearchTerm === "" ||
        post.title.toLowerCase().includes(currentSearchTerm) ||
        post.excerpt.toLowerCase().includes(currentSearchTerm) ||
        post.category.toLowerCase().includes(currentSearchTerm)
      const matchesCategory = currentCategory === "All" || post.category === currentCategory
      return matchesSearch && matchesCategory
    })

    // Update results count
    if (resultsCount) {
      const searchText = currentSearchTerm ? ` matching "${currentSearchTerm}"` : ""
      const categoryText = currentCategory !== "All" ? ` in ${currentCategory}` : ""
      resultsCount.textContent = `${filteredPosts.length} article${filteredPosts.length !== 1 ? "s" : ""} found${categoryText}${searchText}`
    }

    // Show/hide no results message
    if (filteredPosts.length === 0) {
      allPostsContainer.innerHTML = ""
      if (noResults) {
        noResults.classList.remove("hidden")
      }
      return
    } else {
      if (noResults) {
        noResults.classList.add("hidden")
      }
    }

    // Render posts
    allPostsContainer.innerHTML = filteredPosts
      .map(
        (post, index) => `
            <div class="animate-on-scroll opacity-0 translate-y-12 transition-all duration-1500 ease-out bg-white rounded-xl shadow-lg border border-gray-200 hover:border-blue-300 hover:shadow-xl group overflow-hidden" style="transition-delay: ${index * 100}ms;">
                <div class="p-6">
                    <div class="flex items-center space-x-2 mb-4">
                        <i data-lucide="tag" class="h-4 w-4 text-blue-600"></i>
                        <span class="text-blue-600 text-sm font-medium">${post.category}</span>
                    </div>
                    <h3 class="text-lg font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">${post.title}</h3>
                    <p class="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">${post.excerpt}</p>
                    <div class="flex items-center justify-between text-xs text-gray-500 mb-4">
                        <div class="flex items-center space-x-2">
                            <i data-lucide="user" class="h-3 w-3"></i>
                            <span>${post.author}</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <i data-lucide="calendar" class="h-3 w-3"></i>
                            <span>${post.date}</span>
                        </div>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center space-x-2 text-xs text-gray-500">
                            <i data-lucide="clock" class="h-3 w-3"></i>
                            <span>${post.readTime}</span>
                        </div>
                        <button onclick="showBlogPost('${post.slug}')" class="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center space-x-1 transition-all duration-300 hover:scale-105">
                            <span>Read</span>
                            <i data-lucide="arrow-right" class="h-3 w-3"></i>
                        </button>
                    </div>
                </div>
            </div>
        `,
      )
      .join("")

    // Reinitialize icons and scroll animations
    if (lucide) {
      lucide.createIcons()
    }
    if (initScrollAnimations) {
      initScrollAnimations()
    }
  }
}

function showBlogPost(slug) {
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) {
    alert("Article not found. Please try again.")
    return
  }

  // Create blog post modal
  const modal = document.createElement("div")
  modal.className = "fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
  modal.innerHTML = `
    <div class="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6 border-b border-gray-200">
        <div class="flex justify-between items-start">
          <div class="flex-1">
            <div class="flex items-center space-x-2 mb-2">
              <i data-lucide="tag" class="h-4 w-4 text-blue-600"></i>
              <span class="text-blue-600 text-sm font-medium">${post.category}</span>
            </div>
            <h1 class="text-2xl font-bold text-gray-900 mb-4">${post.title}</h1>
            <div class="flex items-center space-x-4 text-sm text-gray-500">
              <div class="flex items-center space-x-2">
                <i data-lucide="user" class="h-4 w-4"></i>
                <span>${post.author}</span>
              </div>
              <div class="flex items-center space-x-2">
                <i data-lucide="calendar" class="h-4 w-4"></i>
                <span>${post.date}</span>
              </div>
              <div class="flex items-center space-x-2">
                <i data-lucide="clock" class="h-4 w-4"></i>
                <span>${post.readTime}</span>
              </div>
            </div>
          </div>
          <button onclick="closeBlogPost()" class="text-gray-400 hover:text-gray-600 p-2">
            <i data-lucide="x" class="h-6 w-6"></i>
          </button>
        </div>
      </div>
      <div class="p-6">
        <div class="prose max-w-none text-gray-700 leading-relaxed">
          ${post.content}
        </div>
        <div class="mt-8 pt-6 border-t border-gray-200">
          <button onclick="openWhatsApp()" class="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-all duration-300">
            <i data-lucide="message-circle" class="h-4 w-4"></i>
            <span>Discuss on WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  `

  document.body.appendChild(modal)

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeBlogPost()
    }
  })

  // Initialize icons
  if (window.lucide) {
    window.lucide.createIcons()
  }
}

function closeBlogPost() {
  const modal = document.querySelector(".fixed.inset-0.bg-black")
  if (modal) {
    modal.remove()
  }
}

function openWhatsApp() {
  const phoneNumber = "919820113322"
  const message = "Hi, I would like to discuss about your blog article and services."
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
  window.open(whatsappURL, "_blank")
}
