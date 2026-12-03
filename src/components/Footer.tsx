export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-name">Allison</p>
        <div className="footer-grid">
          <div>
            <h3>This site</h3>
            <p>
              React 19 and Vite. The two films are hand-coded timelines: scenes, seek, chapters,
              captions, and sound cues, with no video files. Reduced motion gets a step-through
              instead of autoplay.
            </p>
          </div>
          <div>
            <h3>Elsewhere</h3>
            <ul>
              <li>
                <a href="https://github.com/mallison031" target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href="https://github.com/accensa" target="_blank" rel="noreferrer">
                  Accensa ↗
                </a>
              </li>
              <li>
                <a href="https://pactwright.github.io/" target="_blank" rel="noreferrer">
                  Pactwright ↗
                </a>
              </li>
              <li>
                <a href="https://tollcraft.github.io/docs/" target="_blank" rel="noreferrer">
                  Tollcraft ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="footer-credit">
          Project images are the live Pactwright and Tollcraft sites, a local Accensa run, and
          Stride&rsquo;s interface specification. Accensa and Pactwright are testnet software;
          Accensa is unaudited.
        </p>
      </div>
    </footer>
  );
}
