import { Children, isValidElement, type ReactNode } from "react";

// Preserve the approved words while grouping headings and their paragraphs.
export function ReadingLayout({ children }: { children: ReactNode }) {
  const intro: ReactNode[] = [];
  const sections: { id: string; title: ReactNode; content: ReactNode[] }[] = [];
  Children.forEach(children, (child) => {
    if (isValidElement<{ children: ReactNode }>(child) && child.type === "h2") {
      sections.push({
        id: `reading-section-${sections.length + 1}`,
        title: child.props.children,
        content: [],
      });
    } else if (sections.length) {
      sections[sections.length - 1].content.push(child);
    } else {
      intro.push(child);
    }
  });
  return (
    <div className="reading-layout">
      {intro.length > 0 && <div className="reading-intro">{intro}</div>}
      <nav className="reading-nav" aria-label="On this page">
        <p className="section-label">On this page</p>
        <ol>
          {sections.map((section, index) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="reading-main">
        {sections.map((section, index) => (
          <section
            className="reading-section"
            id={section.id}
            key={section.id}
            aria-labelledby={`${section.id}-title`}
          >
            <header>
              <span className="reading-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
            </header>
            <div className="reading-copy">{section.content}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
