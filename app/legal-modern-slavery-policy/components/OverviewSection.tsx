import SectionHead from "./SectionHead";

export default function OverviewSection() {
  return (
    <section className="alt" id="overview" aria-labelledby="ms-01">
      <div className="w">
        <SectionHead n="01" label="Overview" id="ms-01" title="A policy," hl="not a statement"
          intro="Two different documents — here’s what each one is and where it stands." />
        <div className="ov">
          <article className="ov-now">
            <small>This page</small>
            <h3>Modern Slavery Policy</h3>
            <p>Our standing commitments and approach to preventing modern slavery and human trafficking.</p>
            <span className="pill gr"><i />Current policy</span>
            <dl>
              <div><dt>Approved</dt><dd>4 May 2024, by management (as stated on the current policy)</dd></div>
              <div><dt>Latest review</dt><dd>A newer review hasn’t been confirmed</dd></div>
            </dl>
          </article>
          <article className="ov-sep">
            <small>Separate document</small>
            <h3>Annual statement</h3>
            <p>A yearly statement is only required for some organisations. We’ll publish one here if it applies and once it’s approved.</p>
            <span className="pill am"><i />Requirement not yet confirmed</span>
            <dl>
              <div><dt>Published here</dt><dd>None yet</dd></div>
              <div><dt>Covers</dt><dd>A financial year — shown once published</dd></div>
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
