interface ProjectSchematicProps {
  type: 'hybrid-rag' | 'doc-extraction';
}

export function ProjectSchematic({ type }: ProjectSchematicProps) {
  if (type === 'hybrid-rag') {
    return (
      <div className="overflow-hidden rounded-xl border border-[#1E2433] bg-[#0D1018] p-5 arch-grid-dark">
        <svg
          viewBox="0 0 520 200"
          className="h-auto w-full"
          role="img"
          aria-label="Schematic of Local Hybrid RAG architecture showing ChromaDB dense vectors, BM25 keyword search, Cross-Encoder re-ranker, and Llama 3.2"
        >
          {/* Left input */}
          <rect x="12" y="70" width="94" height="60" rx="8" fill="#141926" stroke="rgba(255,255,255,0.16)" />
          <text x="59" y="96" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="9.5">/ingest · /ask</text>
          <text x="59" y="114" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="12" fontWeight="600">PDF Query</text>

          {/* Split connectors */}
          <path d="M 106 90 C 132 90, 130 50, 152 50" stroke="#60A5FA" strokeWidth="1.5" fill="none" />
          <path d="M 106 110 C 132 110, 130 150, 152 150" stroke="#94A3B8" strokeWidth="1.5" fill="none" />

          {/* Dual retrieval branches */}
          <rect x="152" y="20" width="128" height="60" rx="8" fill="#172038" stroke="#3B82F6" strokeWidth="1.2" />
          <text x="216" y="45" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="9">Dense Vectors</text>
          <text x="216" y="64" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="12.5" fontWeight="600">ChromaDB</text>

          <rect x="152" y="120" width="128" height="60" rx="8" fill="#141926" stroke="rgba(255,255,255,0.22)" />
          <text x="216" y="145" textAnchor="middle" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="9">Sparse Keywords</text>
          <text x="216" y="164" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="12.5" fontWeight="600">BM25 Match</text>

          {/* Merge connectors */}
          <path d="M 280 50 C 304 50, 302 100, 326 100" stroke="#60A5FA" strokeWidth="1.5" fill="none" />
          <path d="M 280 150 C 304 150, 302 100, 326 100" stroke="#94A3B8" strokeWidth="1.5" fill="none" />

          {/* Cross-Encoder */}
          <rect x="326" y="64" width="84" height="72" rx="8" fill="#1D4ED8" stroke="#93C5FD" strokeWidth="1.2" />
          <text x="368" y="92" textAnchor="middle" fill="#DBEAFE" fontFamily="JetBrains Mono, monospace" fontSize="8.5">Filter</text>
          <text x="368" y="109" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="11.5" fontWeight="600">Cross-</text>
          <text x="368" y="123" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="11.5" fontWeight="600">Encoder</text>

          {/* Output connector */}
          <line x1="410" y1="100" x2="428" y2="100" stroke="#93C5FD" strokeWidth="1.5" />

          {/* Local LLM + RAGAS */}
          <rect x="428" y="34" width="80" height="58" rx="8" fill="#141926" stroke="rgba(255,255,255,0.22)" />
          <text x="468" y="59" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="8.5">Ollama</text>
          <text x="468" y="76" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="11.5" fontWeight="600">Llama 3.2</text>

          <line x1="468" y1="92" x2="468" y2="112" stroke="rgba(255,255,255,0.26)" strokeDasharray="3 3" />

          <rect x="428" y="112" width="80" height="54" rx="8" fill="#141926" stroke="rgba(255,255,255,0.16)" />
          <text x="468" y="135" textAnchor="middle" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="8.5">Benchmark</text>
          <text x="468" y="152" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="11.5" fontWeight="600">RAGAS</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#1E2433] bg-[#0D1018] p-5 arch-grid-dark">
      <svg
        viewBox="0 0 520 200"
        className="h-auto w-full"
        role="img"
        aria-label="Schematic of Structured Document Intelligence pipeline showing pdfplumber parsing, Pydantic extraction, validation retry gate, and PostgreSQL persistence"
      >
        {/* Step 1 */}
        <rect x="12" y="58" width="108" height="84" rx="8" fill="#141926" stroke="rgba(255,255,255,0.18)" />
        <text x="66" y="84" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="9">PDF Parser</text>
        <text x="66" y="106" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="12" fontWeight="600">pdfplumber</text>
        <text x="66" y="124" textAnchor="middle" fill="#94A3B8" fontFamily="DM Sans, sans-serif" fontSize="9.5">Text &amp; Tables</text>

        <line x1="120" y1="100" x2="146" y2="100" stroke="#60A5FA" strokeWidth="1.5" />

        {/* Step 2 */}
        <rect x="146" y="58" width="112" height="84" rx="8" fill="#172038" stroke="#3B82F6" strokeWidth="1.2" />
        <text x="202" y="84" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="9">Local LLM</text>
        <text x="202" y="106" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="12" fontWeight="600">Ollama</text>
        <text x="202" y="124" textAnchor="middle" fill="#CBD5E1" fontFamily="DM Sans, sans-serif" fontSize="9.5">Pydantic Schema</text>

        <line x1="258" y1="100" x2="284" y2="100" stroke="#60A5FA" strokeWidth="1.5" />

        {/* Step 3: Retry Gate */}
        <rect x="284" y="58" width="108" height="84" rx="8" fill="#1D4ED8" stroke="#93C5FD" strokeWidth="1.2" />
        <text x="338" y="84" textAnchor="middle" fill="#DBEAFE" fontFamily="JetBrains Mono, monospace" fontSize="9">Gatekeeper</text>
        <text x="338" y="106" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="12" fontWeight="600">Validator</text>
        <text x="338" y="124" textAnchor="middle" fill="#EFF6FF" fontFamily="DM Sans, sans-serif" fontSize="9.5">Retry Checks</text>

        {/* Retry loop arrow */}
        <path
          d="M 338 142 L 338 168 L 202 168 L 202 146"
          stroke="#93C5FD"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          fill="none"
        />
        <text x="270" y="182" textAnchor="middle" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
          retry on malformed JSON
        </text>

        <line x1="392" y1="100" x2="416" y2="100" stroke="#93C5FD" strokeWidth="1.5" />

        {/* Step 4 */}
        <rect x="416" y="34" width="92" height="58" rx="8" fill="#141926" stroke="rgba(255,255,255,0.22)" />
        <text x="462" y="58" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="8.5">Clean SQL</text>
        <text x="462" y="76" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="11.5" fontWeight="600">PostgreSQL</text>

        <line x1="462" y1="92" x2="462" y2="112" stroke="rgba(255,255,255,0.26)" strokeDasharray="3 3" />

        <rect x="416" y="112" width="92" height="54" rx="8" fill="#141926" stroke="rgba(255,255,255,0.16)" />
        <text x="462" y="135" textAnchor="middle" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="8.5">Verify UI</text>
        <text x="462" y="152" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="11.5" fontWeight="600">Streamlit</text>
      </svg>
    </div>
  );
}
