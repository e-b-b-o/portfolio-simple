import type { EngineeringNote } from '@/types/portfolio';

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    slug: 'grounding-rag-citations-in-source-passages',
    category: 'AI & RAG',
    title: 'Grounding RAG tutors so citations match real passages',
    excerpt:
      'How delimiter isolation and citation validation keep document-first AI tutoring tied strictly to retrieved chunks.',
    readTime: '3 MIN READ',
    projectContext: 'From Lernivox',
    coverImage: '/images/notes/lernivox-rag.webp',
    coverAlt: 'Lernivox AI document study workspace interface preview',
    leadParagraphs: [
      'When learners upload their own textbooks or lecture notes into an AI study workspace, an unverified citation destroys trust immediately. Even capable models can invent page references or follow instructions embedded inside raw document text if passages are concatenated directly into system prompts.',
      'While building Lernivox, I treated citation verification as a deterministic backend step rather than relying on prompt wording alone.',
    ],
    sections: [
      {
        number: '01',
        heading: 'Isolate retrieved text inside explicit delimiters',
        paragraphs: [
          'Retrieved chunks from PostgreSQL and pgvector are wrapped inside strict source delimiters before being passed to Gemini. Treating uploaded book content as untrusted data keeps system rules separated from textbook wording.',
          'Each retrieved passage carries an explicit identifier so the model can reference exact chunks rather than guessing section numbers.',
        ],
      },
      {
        number: '02',
        heading: 'Process ingestion asynchronously with BullMQ',
        paragraphs: [
          'Parsing multi-hundred-page PDFs and generating 768-dimensional embeddings inline inside HTTP requests stalls uploads. Queuing ingestion jobs on BullMQ with Redis decouples upload responsiveness from background chunking and vector indexing.',
        ],
      },
      {
        number: '03',
        heading: 'Validate returned citations against retrieved IDs',
        paragraphs: [
          'Before returning a tutor response to the Next.js workspace, a verification step checks referenced [S#] markers against the passages actually returned by semantic search, stripping fabricated markers and attaching real source snippets.',
        ],
      },
    ],
  },
  {
    slug: 'eliminating-pos-checkout-deadlocks-in-postgresql',
    category: 'DATABASES',
    title: 'Preventing POS checkout deadlocks in multi-branch inventory',
    excerpt:
      'Why deterministic row locking and server-side discount apportionment keep concurrent retail transactions consistent.',
    readTime: '4 MIN READ',
    projectContext: 'From Gelana Inventory & POS',
    coverImage: '/images/notes/gelana-ledger.webp',
    coverAlt: 'Gelana multi-branch inventory and POS owner dashboard preview',
    leadParagraphs: [
      'Multi-branch point-of-sale systems run into subtle database bugs as soon as two cashiers check out overlapping items at the same time. If Transaction A locks Product 1 then Product 2 while Transaction B locks Product 2 then Product 1, PostgreSQL aborts one checkout with an AB/BA deadlock.',
      'In Gelana Inventory & Sales Management System, checkout correctness depended on enforcing lock ordering and exact cent-level math inside PostgreSQL transactions.',
    ],
    sections: [
      {
        number: '01',
        heading: 'Sort product IDs before acquiring row locks',
        paragraphs: [
          'Before deducting inventory inside a checkout transaction, incoming cart items are deduplicated and sorted lexicographically by product ID. Every transaction then acquires row-level SELECT ... FOR UPDATE locks in the exact same global order.',
        ],
        codeSnippet: {
          filename: 'sales/service.ts',
          language: 'typescript',
          code: `const sortedProductIds = Array.from(
  new Set(input.items.map((item) => item.productId))
).sort();

for (const productId of sortedProductIds) {
  const [lockedBalance] = await tx
    .select()
    .from(inventoryBalances)
    .where(and(
      eq(inventoryBalances.branchId, input.branchId),
      eq(inventoryBalances.productId, productId)
    ))
    .for('update');
}`,
        },
      },
      {
        number: '02',
        heading: 'Reconcile proportional discount remainders',
        paragraphs: [
          'When a sale-wide discount is split across multiple line items, naive rounding leaves fractional drift between line totals and the receipt total. Tracking the running sum and assigning any remainder cent to the highest-net item keeps orders and return ceilings balanced.',
        ],
      },
    ],
  },
  {
    slug: 'role-scoped-rag-and-workflows-in-wedonate',
    category: 'BACKEND',
    title: 'Role-scoped RAG and workflow checks for civic platforms',
    excerpt:
      'Lessons from building WeDonate during my ASTO internship: combining role-based aid workflows with pgvector filtering.',
    readTime: '3 MIN READ',
    projectContext: 'From WeDonate (ASTO)',
    coverImage: '/images/notes/wedonate-civic.webp',
    coverAlt: 'WeDonate community donation platform and AI assistant preview',
    leadParagraphs: [
      'A municipal community-support platform serves very different users at once: donors checking campaigns, residents requesting help, organizations, and local administrators verifying cases. Both workflow transitions and AI assistance must respect those role boundaries.',
      'During my internship at Adama Smart City (ASTO) building WeDonate, role isolation needed to apply in both REST controllers and vector similarity queries.',
    ],
    sections: [
      {
        number: '01',
        heading: 'Enforce role and conflict checks on state changes',
        paragraphs: [
          'Campaign approvals and support-request updates run through server-side role verification so assisted submissions and administrative reviews follow clear accountability rules rather than relying only on hidden UI buttons.',
        ],
      },
      {
        number: '02',
        heading: 'Filter pgvector retrieval by user role in SQL',
        paragraphs: [
          'Instead of filtering AI knowledge chunks after fetching embeddings into Node.js, the pgvector similarity query itself scopes rows to general knowledge plus the caller’s authorized role scope.',
        ],
        codeSnippet: {
          filename: 'rag/retrieval.service.ts',
          language: 'typescript',
          code: `const results = await prisma.$queryRaw\`
  SELECT id, content, 1 - (embedding <=> \${vectorLiteral}::vector) AS similarity
  FROM "KnowledgeChunk"
  WHERE ("roleScope" = 'GENERAL' OR "roleScope" = \${userRole}::"RoleScope")
  ORDER BY embedding <=> \${vectorLiteral}::vector ASC
  LIMIT \${topK};
\`;`,
        },
      },
    ],
  },
  {
    slug: 'atomic-checkouts-in-ecommerce-and-repair-portals',
    category: 'FULL-STACK',
    title: 'Keeping e-commerce orders and stock atomic without an ORM',
    excerpt:
      'Structuring multi-table PostgreSQL checkout transactions, Zod validation, and repair bookings in Express 5.',
    readTime: '3 MIN READ',
    projectContext: 'From Gelana Stationary & Repair',
    coverImage: '/images/notes/gelana-commerce.webp',
    coverAlt: 'Gelana Stationary and Repair e-commerce storefront preview',
    leadParagraphs: [
      'Combining online product retail with device-repair booking under one backend means orders, cart items, stock levels, and service tickets all live in the same relational database. Client-computed prices or non-atomic stock updates quickly create inconsistent orders.',
      'In Gelana Stationary & Repair, checkout runs inside an explicit PostgreSQL transaction over parameterized node-postgres queries.',
    ],
    sections: [
      {
        number: '01',
        heading: 'Compute prices and verify stock on the server',
        paragraphs: [
          'Inside a BEGIN/COMMIT/ROLLBACK transaction block, the backend reads live catalog prices, verifies available stock, snapshots price_at_purchase onto order items, and rolls back automatically if any item lacks quantity.',
        ],
      },
      {
        number: '02',
        heading: 'Validate every boundary with Zod and JWT RBAC',
        paragraphs: [
          'Before any SQL query executes, request payloads for product orders, customer accounts, and repair bookings pass through Zod validation schemas alongside JWT authentication and role-based access guards.',
        ],
      },
    ],
  },
];
