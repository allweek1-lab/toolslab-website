type Props = {
  eyebrow: string;
  product: string;
  title: string;
  subtitle: string;
  effective?: boolean;
  content: { ko: string[]; en: string[] };
};

export function YunseulSajuDocument({ eyebrow, product, title, subtitle, effective, content }: Props) {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <a className="brand" href="https://toolslab.co.kr/" aria-label="툴스랩 회사 홈페이지 열기">
          <span className="brand-mark">✺</span>
          <span>ToolsLab</span>
        </a>
        <span className="policy-product">{product}</span>
      </header>
      <article className="legal-document">
        <div className="legal-intro">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        <div className="legal-content">
          {effective ? (
            <div className="policy-meta">
              <span>Jae Ho Min · ToolsLab</span>
              <span>시행일 / Effective date: 2026-12-22</span>
            </div>
          ) : null}
          <section lang="ko">
            <h2>한국어</h2>
            {content.ko.map((text) => <p key={text}>{text}</p>)}
          </section>
          <section lang="en">
            <h2>English</h2>
            {content.en.map((text) => <p key={text}>{text}</p>)}
          </section>
          <p><a href="mailto:allweek1@gmail.com">allweek1@gmail.com</a></p>
        </div>
      </article>
      <footer className="legal-footer">
        <span>© 2026 ToolsLab</span>
        <a href="https://toolslab.co.kr/">회사 홈페이지</a>
      </footer>
    </main>
  );
}
