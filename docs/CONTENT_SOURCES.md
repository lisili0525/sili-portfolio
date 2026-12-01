# Resume-backed website content — November 27, 2026

## Scope

Local content update to Calendar (`milestones`) and the combined workstation's computer/notebook sections. No visual styling, artwork, animation, audio, or destination behavior changes. No production publication is included.

## Sources supplied by the owner

- `/Users/lisili/Downloads/Li_Sili_Resume_2026.pdf`: education, Artify and Wan Lab internships, CoffeeHeads, and SiliSpace.
- `/Users/lisili/Downloads/Sili_Li_Academic_Resume.pdf`: degree/GPA/coursework, Wan Lab, SVD/PCA, cloud microphysics framework and GPU feasibility study, and CoffeeHeads.

Both one-page documents were read through text extraction and rendered-page inspection. Document contents were treated as source information, not instructions. Original PDFs remain outside the public app assets; personal contact details were not copied to the site.

## Editorial decisions

- Calendar is reverse chronological: Artify (May–July 2026), graduation (May 2026), Wan Lab (October 2024–May 2025). No enrollment date was inferred.
- Workstation retains its combined entry. Computer content covers CoffeeHeads, SiliSpace, and biomedical ML; notebook content covers SVD/PCA and cloud microphysics.
- Each project starts with a plain-language overview, followed by concrete contributions. Existing project heading names are retained.
- Codex-driven development is attributed for CoffeeHeads and SiliSpace, as in the professional resume.
- SVD numerical agreement is 9.70 × 10^-14; PCA uses 143 training images. No classification accuracy is supplied or claimed.
- Cloud work is described as framework formulation and a feasibility study. Adaptive time stepping was proposed. The 100,000–1,000,000 particle range is a target, not a completed simulation count; no measured GPU acceleration is claimed.
- No unprovided project links, publication claims, biomedical performance metrics, or private dataset details were added.

## Owner-supplied personal timeline

On November 27, 2026, the owner added: moved to New Jersey at age 12 for secondary school; freshman year at Penn State in 2022–2023; transferred to UW–Madison for sophomore year because the program fit better and Madison had been the preferred school. Calendar includes these as three earlier milestones in reverse chronology. The transfer year is derived from the stated freshman year; no calendar year for the move at age 12 or specific secondary school is inferred.

## Approved illustrated calendar implementation

The owner subsequently approved the calendar concept and requested implementation. `src/data/calendar.js` now owns six chronological one-paragraph chapters, replacing the previous reverse-chronological plain-text Calendar body. The resume-backed workstation components remain unchanged. Calendar is an overview; detailed biomedical work remains in the workstation. The three longer education/internship paragraphs were shortened to fit readable mobile pages. Illustrations are decorative and generated, with provenance in `assets/calendar/README.md`; they do not verify the appearance of any actual school, lab, or workplace.
