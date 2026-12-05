// A content section: the label hangs in the left gutter, content sits in the
// centred column. On narrow screens the label stacks above the content.
export default function Section({ id, label, children }) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-label`}>
      <h2 className="label" id={`${id}-label`}>{label}</h2>
      <div className="col section-body">{children}</div>
    </section>
  )
}
