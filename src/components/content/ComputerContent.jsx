export function ComputerContent() {
  return <>
    <h2>Software &amp; machine learning</h2>
    <p>From a coffee forum to this interactive room, my software work connects user-facing experiences with the systems behind them.</p>
    <article>
      <h3>CoffeeHeads</h3>
      <p className="note">2026 · Full-stack coffee forum · Java, Spring Boot, React, PostgreSQL, Redis</p>
      <p>A place for coffee discussions, with categories, tags, threads, and a news feed. I developed the application through Codex-driven agentic coding, connecting a React client to a Spring Boot REST API.</p>
      <ul>
        <li><strong>Accounts and moderation:</strong> JWT authentication, protected routes, and role-based controls aligned with backend permissions.</li>
        <li><strong>Caching and traffic control:</strong> expiring cache entries reduce repeated database queries; a Redis sliding-window rate limiter works by user or IP and allows requests through if Redis is unavailable.</li>
        <li><strong>Delivery:</strong> Docker Compose runs the API, PostgreSQL, and Redis together. I compiled, packaged, and integration-tested backend changes against running database and cache services.</li>
      </ul>
    </article>
    <article>
      <h3>SiliSpace</h3>
      <p className="note">2026 · The room you are exploring · React 19, JavaScript, CSS, Vite</p>
      <p>I built and deployed this portfolio through Codex-driven agentic workflows, translating product requirements into seven interactive destinations and 78 independent assets.</p>
      <ul>
        <li><strong>Coordinated interactions:</strong> separate controllers manage navigation, animation, and audio. Character journeys can be cancelled, outdated selections cannot open dialogs, and paused music keeps its progress.</li>
        <li><strong>A shared room:</strong> two autonomous cats use surface reservations, depth sorting, and window-access rules across 12 elevated stops.</li>
        <li><strong>Validation:</strong> 65 Vitest unit and integration tests, Playwright checks across browser engines and mobile emulation, and automated checks and builds before GitHub Pages deployment.</li>
      </ul>
    </article>
    <article>
      <h3>Biomedical machine learning</h3>
      <p className="note">October 2024 - May 2025 · Machine Learning Engineering Intern · UNMC, Wan Lab · Remote</p>
      <p>At the University of Nebraska Medical Center, I worked on models for high-dimensional biomedical data, with a focus on performance, reproducibility, and reliable experiments.</p>
      <ul>
        <li>Developed and optimized models with Python and PyTorch, and built data-processing pipelines for training, evaluation, and experimental analysis.</li>
        <li>Investigated and debugged architectures including Mamba, analyzed model behavior, and discussed findings and technical challenges in lab research meetings.</li>
      </ul>
    </article>
  </>;
}
