import { ConsultButton } from "./Consultation";

/** The last beat of every page: one action, nothing competing with it. */
export function Closing({ title = "Bring us the problem.", children }: { title?: string; children?: React.ReactNode }) {
  return (
    <section className="section closing" aria-labelledby="closing-title">
      <div className="container">
        <div className="closing-inner" data-reveal>
          <h2 className="display-2" id="closing-title">
            {title}
          </h2>
          <p className="lede">
            {children ??
              "Across every domain the approach is the same: start from your problem, build the dataset that fits it, and make the result accurate, verifiable and fairly priced."}
          </p>
          <div className="actions">
            <ConsultButton className="btn btn-solid btn-lg" magnetic>
              Start a conversation
            </ConsultButton>
            <a className="text-link" href="mailto:mosaiclabs17@gmail.com">
              mosaiclabs17@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
