
const STAGES = [
  {k:'submission', t:'Request Submission', body:`<p>The request submission stage marks the formal initiation of an equipment or project request for consideration in the annual capital season. It is where departments articulate their clinical or operational need, estimated cost, and expected impact. The quality of information provided at this stage determines how efficiently a request moves through subsequent reviews. Submissions should already include vendor quotations, funding assumptions, and a clear description of what is being requested and why it is needed.</p>
<p>At this point, the BMO team performs a completeness review — confirming that all required fields, documents, and cost details are in place. Each request is categorized by type (Minor, Capital, or Project) and by purpose (New, Upgrade, Replacement, or Expansion). These distinctions are important for tracking and prioritization later in the cycle.</p>
<h3>Key Highlights</h3>
<ul><li>Ensure quotes are current and include all relevant options.</li><li>Apply PHSA tax and contingency rates (7.85% + 10%).</li><li>Confirm that justifications clearly describe the need and consequence of delay.</li><li>Incomplete requests are held for revision before moving to clinical engagement.</li></ul>`},
  {k:'clinical', t:'Clinical Engagement', body:`<p>This stage focuses on validating the clinical relevance and appropriateness of the request. The Program Director or clinical lead reviews each submission to ensure that it aligns with patient care requirements and service priorities. This review often clarifies whether the proposed item replaces existing assets, complements current workflows, or introduces new capabilities that the department can support operationally.</p>
<p>The outcome of this review determines whether the request proceeds or is deferred for further clarification. Comments from clinical leaders are documented within the request record to provide transparency. This stage also serves as a platform for clinical dialogue — aligning the technical, operational, and financial expectations before vendor engagement begins.</p>
<h3>Key Highlights</h3>
<ul><li>Confirms the request’s relevance to patient care and clinical operations.</li><li>Validates configuration, quantity, and space considerations.</li><li>Requires sign-off from the Program Director or equivalent authority.</li><li>Approved requests advance to the vendor engagement stage.</li></ul>`},
  {k:'vendor', t:'Vendor Engagement', body:`<p>Vendor engagement ensures that the organization has accurate, validated, and up-to-date information on the requested item. During this stage, the Project Advisor or assigned coordinator works directly with vendors to confirm pricing, warranty terms, delivery details, and regulatory compliance. It also allows comparison across suppliers when multiple options are available.</p>
<p>This step is vital for risk management — incomplete or outdated vendor data can lead to inaccurate cost forecasting or delays in procurement. The vendor package (quotes, product specifications, and Health Canada information) becomes the technical foundation for support service review and funding evaluation.</p>
<h3>Key Highlights</h3>
<ul><li>Obtain finalized quotes with warranty, installation, and training details.</li><li>Validate Health Canada licensing and product availability.</li><li>Ensure all vendor documentation is uploaded to the centralized record.</li><li>No request progresses until a complete and valid vendor package is on file.</li></ul>`},
  {k:'services', t:'Support Services Engagement', body:`<p>Support Services Engagement is where the organization verifies feasibility, readiness, and compliance across the hospital’s technical and operational teams. Each request is reviewed by the seven core services — Biomed, FMO, PDHIS (Clinical Informatics), IPAC, MDRD, MED, and GMO — to ensure safe integration into the existing infrastructure.</p>
<p>This collaborative review identifies any dependencies such as renovation needs, IT connectivity, infection control measures, or service impacts. Responses from all support services must be received and documented before the request can proceed. This stage plays a central role in identifying cost impacts and mitigating downstream implementation risks.</p>
<h3>Key Highlights</h3>
<ul><li>Engages seven support services for multidisciplinary review.</li><li>Confirms space, utility, IT, and infection control feasibility.</li><li>Tracks engagement status and escalates delayed responses.</li><li>All support services must approve or conditionally endorse before leadership review.</li></ul>`},
  {k:'prior', t:'Approval & Prioritization', body:`<p>At this stage, the focus shifts from technical validation to organizational prioritization and leadership endorsement. Senior leadership reviews each request to confirm alignment with strategic priorities, budget constraints, and operational readiness. Leadership feedback often balances clinical urgency against available resources and broader program objectives.</p>
<p>The approval process consolidates multiple engagement outcomes into a single leadership view — showing costs, funding alignment, and support readiness. Approved items are then assigned a priority level for potential inclusion in the upcoming funding submission package.</p>
<h3>Key Highlights</h3>
<ul><li>Confirms alignment with organizational and program-level priorities.</li><li>Requires Director or MDH approval and recorded decision outcome.</li><li>Incorporates all prior engagement results into leadership review.</li><li>Approved requests advance for funding submission; declined ones are archived.</li></ul>`},
  {k:'funding', t:'Funding Submission & Approval', body:`<p>The final stage consolidates all approved and prioritized requests into formal funding submissions. Depending on the nature and scope of the request, this may include Foundation booklets, Ministry workbooks, or corporate capital summaries. Each submission integrates financial details, justification, and operational endorsements to ensure clarity for the approving bodies.</p>
<p>This phase also finalizes which requests will proceed based on available funding envelopes. Submissions require executive endorsement — typically by the Executive Director, Chief Operating Officer, or Foundation leadership — before being formally lodged for approval. Once approved, funding codes are assigned, transitioning the requests into the Funding Management and Procurement phases.</p>
<h3>Key Highlights</h3>
<ul><li>Packages all approved requests into Foundation or Ministry submissions.</li><li>Verifies cost accuracy, funding alignment, and support documentation.</li><li>Requires final executive endorsement before submission.</li><li>Marks transition into Funding Management – Coding World.</li></ul>`}
];



function renderStages(){
  const chips = document.getElementById('chips');
  const panels = document.getElementById('stagePanels');
  STAGES.forEach((s,idx)=>{
    const c = document.createElement('button'); c.className='stage-chip'; c.textContent = s.t;
    c.addEventListener('click', ()=> activate(idx));
    chips.appendChild(c);
    const p = document.createElement('section'); p.className='card stage-panel'; p.id='p_'+s.k; p.innerHTML = `<h2>${s.t}</h2><div>${s.body}</div>`;
    panels.appendChild(p);
  });
  activate(0);
}
function activate(i){
  document.querySelectorAll('.stage-chip').forEach((el,idx)=> el.classList.toggle('active', idx===i));
  document.querySelectorAll('.stage-panel').forEach((el,idx)=> el.classList.toggle('active', idx===i));
}
renderStages();
