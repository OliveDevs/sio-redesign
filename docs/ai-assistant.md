# A student assistant for SIO

Research checked December 4, 2026. This is an implementation proposal, not an active integration or a security certification. The current demo has no AI service and sends no records to a model.

## Recommendation

For a no-inference-fee prototype, evaluate WebLLM running a small, appropriately licensed model on the student's device. WebLLM uses WebGPU, so device/browser support, memory, model download size, battery use and answer quality need testing. Local inference avoids a hosted inference bill; it does not make hosting, bandwidth, maintenance, or institutional review free. Model/runtime downloads still contact their hosts, even when prompt processing stays local.

For real SIO, work with Enrollment Systems and Computing Services to evaluate CMU's AI Gateway through a server-side adapter. CMU describes it as an OpenAI-compatible API with vetted providers and contract protections. It is pay-as-you-go, requires a departmental Oracle string, and faculty/staff manage teams. University-provided ChatGPT Edu, Gemini or Copilot Chat access does not establish entitlement to a free embedded API.

## Start with useful, limited assistance

- Find the right SIO page from a question such as “Where can I get proof of enrollment?”
- Explain terms such as QPA, anticipated aid and waitlist using reviewed source material.
- Explain the demo planner's deterministic conflict results; use the planner, not a language model, to calculate overlaps.
- Return clickable sources and a contact when the answer is absent or uncertain.

Do not invent deadlines, eligibility, degree completion, or refund dates. Do not autonomously register/drop, pay, change permissions, or submit forms. Link to the normal reviewed workflow instead.

## Prototype architecture

1. A labeled “Ask SIO” page offers navigation help and explains the local model download before starting it. Download only after an explicit user action. Preserve ordinary search as a fast fallback on unsupported or low-memory devices.
2. Load a pinned WebLLM runtime/model in a worker. Do not load analytics or an external inference service with the chat.
3. Retrieve only relevant entries from the route inventory and a small, reviewed public guidance collection. Each entry carries an identifier, official URL, reviewer and review date. Do not scrape the signed-in page or pass the entire demo store into prompts.
4. Generate an answer grounded in those entries. Resolve citation IDs through the trusted inventory; do not render arbitrary generated HTML or treat generated text as actions.
5. Keep chat in memory by default, with a visible clear button. Handle download failures, WebGPU unavailability, cancellation and model errors without losing access to SIO.

For the production adapter, replace local inference with a CMU-owned backend; keep keys off GitHub Pages and out of browser bundles. The backend authenticates the Andrew session and authorizes each read against the student and permitted record scope. Retrieval must enforce that access before material reaches the model. Public guidance and personal record access should be separate capabilities. Log operational metrics with minimal content, define retention, apply quotas, and evaluate answers and access isolation before launch. Local inference alone is not a claim of FERPA compliance.

## Sources

- WebLLM documentation: https://webllm.mlc.ai/docs/
- CMU protected tools and access/cost comparison: https://www.cmu.edu/computing/services/ai/tools/index.html
- CMU AI Gateway eligibility, contract protections and fees: https://www.cmu.edu/computing/services/ai/tools/ai-gateway/index.html

Recheck the official sources and model licensing before selecting or deploying a runtime.
