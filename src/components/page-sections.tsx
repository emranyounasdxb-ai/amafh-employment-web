import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { EditorialImage as Image } from "@/components/editorial-image";
import { scene } from "@/lib/imagery";
import type { ContentSection } from "@/lib/page-depth";

export function PageSections({ sections }: { sections: ContentSection[] }) {
  return (
    <div className="content-sections">
      {sections.map((section, index) => {
        const image = scene(section.image);
        return (
          <section
            className={`content-story ${index % 2 ? "story-reverse" : ""}`}
            key={section.title}
          >
            <div className="content-story-image" data-reveal="scale">
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 100vw, 42vw" />
              <span className="content-image-corner" aria-hidden="true" />
            </div>
            <div className="content-story-copy" data-reveal="up">
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
              {section.points && (
                <ul>
                  {section.points.map((point) => (
                    <li key={point}>
                      <BrandMark className="brand-list-mark" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function PageQuestions({
  questions,
  image = "contact",
}: {
  questions: [string, string][];
  image?: string;
}) {
  const photo = scene(image);
  return (
    <section className="page-questions">
      <div data-reveal="up">
        <div className="question-image">
          <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 32vw" />
        </div>
        <h2>A few practical questions.</h2>
        <p>Need to discuss your own situation? Talk to the AMAFH team.</p>
        <Link className="text-link" href="/contact">
          Start a conversation
          <ArrowUpRight size={20} aria-hidden="true" />
        </Link>
      </div>
      <div className="page-question-list" data-reveal="up">
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>
              {question}
              <BrandMark className="disclosure-mark" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
