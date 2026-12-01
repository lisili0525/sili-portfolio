export function NotebookContent() {
  return <>
    <h2>Mathematics &amp; modeling</h2>
    <p>These projects explore how mathematical ideas become computational tools: representing images with fewer dimensions and modeling the growth of cloud droplets.</p>
    <article>
      <h3>SVD &amp; PCA</h3>
      <p className="note">2026 · Image compression and dimensionality reduction · Python, NumPy, SciPy, scikit-image</p>
      <p>How much of an image can we keep with a smaller mathematical representation? I explored this through singular value decomposition (SVD) and principal component analysis (PCA).</p>
      <ul>
        <li><strong>Image compression:</strong> implemented truncated SVD to reconstruct images at different ranks and compare how much detail each approximation retains.</li>
        <li><strong>A numerical check:</strong> verified the Eckart-Young theorem by comparing reconstruction error with the next singular value, with agreement within 9.70 × 10<sup>-14</sup>.</li>
        <li><strong>Leaf morphology:</strong> built a PCA pipeline using 143 training images, then examined component projections and reconstruction accuracy to study variation in leaf shape.</li>
      </ul>
    </article>
    <article>
      <h3>Cloud microphysics modeling</h3>
      <p className="note">2025 · Numerical framework design &amp; GPU feasibility study</p>
      <p>How do turbulent fluctuations in supersaturation affect whether aerosol particles activate into cloud droplets? I designed a framework connecting large-eddy simulation (LES) turbulence fields with individually tracked particles.</p>
      <ul>
        <li><strong>Droplet physics:</strong> formulated a Lagrangian particle model using κ-Köhler theory, condensational growth equations, and trilinear interpolation of velocity and thermodynamic fields.</li>
        <li><strong>Numerical stability:</strong> investigated stiffness near activation thresholds and proposed adaptive time-stepping strategies for droplet growth integration.</li>
        <li><strong>Computational feasibility:</strong> studied GPU-parallel particle tracking, memory organization, and scalability, targeting 100,000-1,000,000 particles in a 512 × 512 × 1,000 m domain.</li>
      </ul>
      <p className="note">The particle count is a design target from the feasibility study, rather than a reported completed simulation or measured GPU speedup.</p>
    </article>
  </>;
}
