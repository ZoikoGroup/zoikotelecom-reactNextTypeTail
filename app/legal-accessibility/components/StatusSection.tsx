export default function StatusSection() {
  return (
    <section className="status" aria-label="Accessibility status">
      <div className="w">
        <article className="aim">
          <small>Our aim</small>
          <h2>WCAG 2.2 Level AA</h2>
          <p>We design to this standard. Testing isn’t complete, so we don’t claim the website fully meets it yet.</p>
        </article>
        <article>
          <small>Testing</small>
          <h2>Not yet completed</h2>
          <p>Results will be published with dates and methods.</p>
        </article>
        <article>
          <small>Last reviewed</small>
          <h2>Shown once confirmed</h2>
          <p>We won’t show a date we can’t back up.</p>
        </article>
      </div>
    </section>
  );
}
