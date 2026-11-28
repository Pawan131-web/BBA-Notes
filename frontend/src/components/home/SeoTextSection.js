// SeoTextSection.js
// Hidden-from-visual-design but fully Google-crawlable SEO content block.
// Renders real, semantic HTML that Googlebot indexes for all major BBA search terms.
// Styled to blend into the page bottom without being "hidden text" (white on white).

export default function SeoTextSection() {
  return (
    <section
      aria-label="About BBA Easy Notes"
      className="bg-slate-50 border-t border-slate-100 py-10 sm:py-14"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Main heading */}
        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-3">
          BBA Easy Notes — Nepal&apos;s Free BBA Study Hub
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
          <strong>BBA Easy Notes</strong> (bbaeasynotes.com) is Nepal&apos;s most comprehensive free study resource for{" "}
          <strong>Bachelor of Business Administration (BBA)</strong> students. Whether you need{" "}
          <strong>BBA notes</strong>, <strong>BBA syllabus</strong>, or{" "}
          <strong>BBA past question papers</strong>, we have you covered — completely free.
        </p>

        {/* Grid of topic blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm text-slate-600">

          {/* What is BBA */}
          <div>
            <h3 className="font-semibold text-slate-800 mb-1.5 text-base">What is BBA?</h3>
            <p className="leading-relaxed">
              <strong>BBA full form</strong> is <strong>Bachelor of Business Administration</strong>. It is a 4-year (8-semester) undergraduate degree in Nepal offered by{" "}
              <strong>Tribhuvan University (TU)</strong>, <strong>Pokhara University (PU)</strong>,{" "}
              <strong>Kathmandu University (KU)</strong>, and <strong>Purbanchal University</strong>.
              BBA covers subjects like Financial Accounting, Principles of Management, Business Statistics, Marketing, Economics, and more.
            </p>
          </div>

          {/* BBA Notes Nepal */}
          <div>
            <h3 className="font-semibold text-slate-800 mb-1.5 text-base">BBA Notes Nepal</h3>
            <p className="leading-relaxed">
              We provide <strong>free BBA notes</strong> for all 8 semesters — Semester 1 through Semester 8. Our{" "}
              <strong>chapter-wise BBA notes</strong> cover every subject in detail for{" "}
              <strong>TU BBA</strong>, <strong>PU BBA</strong>, <strong>KU BBA</strong>, and{" "}
              <strong>Purbanchal University BBA</strong> programs. Download or read online — no sign-up required.
            </p>
          </div>

          {/* BBA Syllabus */}
          <div>
            <h3 className="font-semibold text-slate-800 mb-1.5 text-base">BBA Syllabus</h3>
            <p className="leading-relaxed">
              Find the official <strong>BBA syllabus</strong> for all universities in Nepal. We publish the latest{" "}
              <strong>TU BBA syllabus</strong>, <strong>PU BBA syllabus</strong>,{" "}
              <strong>KU BBA syllabus</strong>, and <strong>Purbanchal BBA syllabus</strong> — including credit hours, course outlines, and subject-wise marking schemes for each semester.
            </p>
          </div>

          {/* BBA Past Questions */}
          <div>
            <h3 className="font-semibold text-slate-800 mb-1.5 text-base">BBA Past Question Papers</h3>
            <p className="leading-relaxed">
              Practice with authentic <strong>BBA past question papers</strong> and <strong>BBA model questions</strong>. We organize{" "}
              <strong>TU BBA question papers</strong> and other university exam papers by semester and subject so you can focus on what matters most for your board exams.
            </p>
          </div>

          {/* Universities */}
          <div>
            <h3 className="font-semibold text-slate-800 mb-1.5 text-base">BBA in Nepal — Universities</h3>
            <p className="leading-relaxed">
              Nepal&apos;s major BBA universities include <strong>Tribhuvan University (TU BBA)</strong>,{" "}
              <strong>Pokhara University (PU BBA)</strong>, <strong>Kathmandu University (KU BBA)</strong>, and{" "}
              <strong>Purbanchal University BBA</strong>. Each has its own curriculum, syllabus, and exam pattern — all covered here.
            </p>
          </div>

          {/* Key Subjects */}
          <div>
            <h3 className="font-semibold text-slate-800 mb-1.5 text-base">Popular BBA Subjects</h3>
            <p className="leading-relaxed">
              Notes and materials for top BBA subjects: <strong>Financial Accounting</strong>,{" "}
              <strong>Principles of Management</strong>, <strong>Business Statistics</strong>,{" "}
              <strong>Marketing Management</strong>, <strong>Business Communication</strong>,{" "}
              <strong>Organizational Behavior</strong>, <strong>Business Mathematics</strong>,{" "}
              <strong>Microeconomics</strong>, <strong>Macroeconomics</strong>,{" "}
              <strong>Financial Management</strong>, <strong>Human Resource Management</strong>, and more.
            </p>
          </div>
        </div>

        {/* Footer tagline */}
        <p className="mt-8 text-xs text-slate-400 text-center">
          BBA Easy Notes · Free BBA Notes Nepal · BBA Syllabus · BBA Past Papers · TU PU KU Purbanchal University
        </p>
      </div>
    </section>
  );
}
