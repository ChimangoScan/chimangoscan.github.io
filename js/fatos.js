/* Facts of arXiv:2608.02669 (v1, 2 Aug 2026). Every value is copied from main.tex of the
   arXiv source (arxiv.org/src/2608.02669) or from the labels of the paper's own figures
   (pdftotext of figures/*.pdf). "src" says where. Nothing here is computed for the page. */
window.FATOS = {
  paper: {
    title: "Vulnerabilities, Secrets and Misconfiguration in the Highest-Exposure Docker Hub Images",
    arxiv: "2608.02669",
    absUrl: "https://arxiv.org/abs/2608.02669",
    pdfUrl: "https://arxiv.org/pdf/2608.02669",
    doi: "10.48550/arXiv.2608.02669",
    date: "2026-08-02",
    pages: "12 pages, 10 figures, 10 tables",
    subjects: ["cs.CR", "cs.AI", "cs.CY", "cs.OS", "cs.SE"],
    code: "https://github.com/ChimangoScan/chimangoscan",
    dataset: "https://github.com/ChimangoScan/chimangoscan/releases/tag/dataset-v1",
    datasetSize: "283 GB",
    affiliation: "AI Horizon Labs, Federal University of Pampa (UNIPAMPA), Alegrete, Brazil",
    bibtex: "@misc{kapelinski2026vulnerabilitiessecretsmisconfigurationhighestexposure,\n      title={Vulnerabilities, Secrets and Misconfiguration in the Highest-Exposure Docker Hub Images}, \n      author={Cristhian Kapelinski and Beatriz Machado and Diego Kreutz},\n      year={2026},\n      eprint={2608.02669},\n      archivePrefix={arXiv},\n      primaryClass={cs.CR},\n      url={https://arxiv.org/abs/2608.02669}, \n}"
  },
  authors: [
    { name: "Cristhian Kapelinski", orcid: "0009-0005-5750-022X",
      links: { site: "https://kapelinski.dev", github: "https://github.com/CristhianKapelinski",
        scholar: "https://scholar.google.com/citations?user=lV1lq-0AAAAJ", lattes: "https://lattes.cnpq.br/0100277568164430",
        linkedin: "https://www.linkedin.com/in/cristhiankapelinski", orcid: "https://orcid.org/0009-0005-5750-022X" } },
    { name: "Beatriz Machado", orcid: "0009-0002-2750-0323",
      links: { site: "https://inari18.github.io/", github: "https://github.com/INARI18",
        lattes: "http://buscatextual.cnpq.br/buscatextual/visualizacv.do?id=K1535520A7",
        linkedin: "https://www.linkedin.com/in/beatriz18/", orcid: "https://orcid.org/0009-0002-2750-0323" } },
    { name: "Diego Kreutz", orcid: "0000-0003-0830-0238",
      links: { site: "https://diegokreutz.github.io/", github: "https://github.com/diegokreutz",
        scholar: "https://scholar.google.com/citations?user=JcL8biEAAAAJ", lattes: "http://lattes.cnpq.br/2781747995973774",
        orcid: "https://orcid.org/0000-0003-0830-0238" } }
  ],
  /* Introduction and Sec. III */
  intro: {
    alpineOwnPullsB: 11.8,          // src: intro "alpine draws 11.8 billion pulls of its own"
    alpineDownstreamPullsB: 71,     // src: intro "images built on its layers add roughly 71 billion more"
    alpineReachPullsB: 83           // src: intro "reaches about 83 billion inherited pulls"
  },
  crawl: {
    repositories: 12716568,         // src: Sec. III-A, Table II
    prefixQueries: 2051801,         // src: Sec. III-A
    seeds: 38,                      // src: Sec. III-A, 38 single-character prefixes
    apiCap: 10000,                  // src: Sec. III-A
    totalPulls: 663779362551,       // src: intro (663.8 billion)
    pullMedian: 62,                 // src: Sec. III-A
    top113SharePct: 60.6,           // src: Sec. III-A "113 repositories drawing 60.6% of all pulls"
    below1kPct: 95,                 // src: Sec. III-A "95% pulled fewer than a thousand times"
    resolvedRepos: 5601045,         // src: Sec. III-B
    resolvedPct: 44.05,             // src: Sec. III-B
    tags: 6399608,                  // src: Sec. III-B
    digests: 7416671,               // src: Sec. III-B
    edges: 54382383,                // src: Sec. III-B IS_BASE_OF edges
    layerNodesM: 84.7               // src: Sec. III-B
  },
  exposure: {
    alpineScore: "8.3e10",          // src: Sec. III-C "placing alpine:latest first (E≈8.3×10^10)"
    basesDownstreamShare: "72% to 86%"  // src: Sec. III-C alpine, ubuntu, debian
  },
  scan: {
    repos: 52895,                   // src: Sec. III-E
    pullSharePct: 84.7,             // src: Sec. III-E
    distinctImages: 51751,          // src: Sec. III-E
    scanners: ["Syft", "Trivy", "Grype", "OSV-Scanner", "Dockle", "TruffleHog"],
    workers: 13,                    // src: Sec. III-E
    medianScanS: 117,               // src: Sec. IV-B
    findings: 170373044,            // src: Table III
    pkgFindings: 141683960,         // src: Table III
    sbomComponents: 23151449,       // src: Table III
    secretFindings: 4955892,        // src: Table III
    misconfigFindings: 581743,      // src: Table III
    distinctCves: 52624             // src: Table III
  },
  prevalence: {
    anyVulnPct: 96.3, anyVulnImages: 50957,       // src: Sec. IV-A, Table IV
    criticalPct: 93.4, criticalImages: 49392,     // src: Sec. IV-A, Table IV
    highPct: 95.5, highImages: 50534,             // src: Sec. IV-A, Table IV
    misconfigPct: 98.0, misconfigImages: 51853,   // src: Sec. IV-D
    medianFindings: 885, meanFindings: 2679, p99Findings: 20109, maxFindings: 113166, // src: Sec. IV-A
    severity: [                                   // src: Table IV, % of 141,683,960 findings
      { k: "critical", n: 7377355, pct: 5.2 }, { k: "high", n: 35740343, pct: 25.2 },
      { k: "medium", n: 65727713, pct: 46.4 }, { k: "low", n: 19418002, pct: 13.7 },
      { k: "info", n: 9927589, pct: 7.0 }, { k: "unrated", n: 3492958, pct: 2.5 } ],
    severeM: 43.1                                 // src: Sec. IV-A critical + high
  },
  perScanner: [                     // src: Table V
    { name: "Syft", findings: 23151449, ok: 97.7, what: "inventory" },
    { name: "Trivy", findings: 44957561, ok: 79.9, what: "vuln" },
    { name: "Grype", findings: 59061336, ok: 96.4, what: "vuln" },
    { name: "OSV-Scanner", findings: 38046373, ok: 94.6, what: "vuln" },
    { name: "Dockle", findings: 235029, ok: 98.0, what: "misconfig" },
    { name: "TruffleHog", findings: 4921296, ok: 98.8, what: "secrets" } ],
  trivyErrors: 10614,               // src: Sec. IV-B
  divergence: {
    groupsM: 80.7,                  // src: Sec. IV-C
    onlyOnePct: 66.8, allThreePct: 2.7, bestSinglePct: 66.9, spread: 1.55, // src: Sec. IV-C
    /* region values: labels of Fig. 4(a), in millions of distinct (vulnerability, package) groups */
    venn: { trivy: 16.4, grype: 28.3, osv: 9.2, trivyGrype: 22.2, trivyOsv: 1.0, grypeOsv: 1.4, all: 2.2 }
  },
  secrets: {
    flaggedPct: 76.9, flaggedImages: 40667,       // src: Sec. IV-D
    sample: 1100, plausible: 3, nonCredPct: 99.7, ci: "99.2 to 99.9%", // src: Sec. IV-D (Wilson 95% CI)
    checksumsPct: 60,                             // src: Sec. IV-D "About 60% are package checksums and OS metadata"
    plausibleKinds: ["an application service-account key", "an SSH host key", "an access token in an application log"],
    medianHits: 13, p99Hits: 1230, maxHits: 19856, // src: Sec. IV-D
    credentialInEnv: 10303                        // src: Sec. IV-D, Dockle CIS-DI-0010
  },
  misconfig: [                      // src: Table VI
    { check: "Content trust off", id: "CIS-DI-0005", images: 51847, pct: 98.0 },
    { check: "No HEALTHCHECK", id: "CIS-DI-0006", images: 49792, pct: 94.1 },
    { check: "No dedicated user", id: "CIS-DI-0001", images: 41863, pct: 79.1 },
    { check: "setuid/setgid files", id: "CIS-DI-0008", images: 31785, pct: 60.1 },
    { check: "Credential in env/file", id: "CIS-DI-0010", images: 10303, pct: 19.5 },
    { check: "Empty user password", id: "DKL-LI-0001", images: 4867, pct: 9.2 },
    { check: "sudo present", id: "DKL-DI-0001", images: 4168, pct: 7.9 } ],
  official: {                       // src: Sec. IV-E
    officialCount: 130, communityCount: 52765, officialMedian: 455, communityMedian: 886,
    officialSecretPct: 86.9, communitySecretPct: 76.9 },
  reach: {
    rhoPull: -0.01, rhoExposure: -0.02, rhoCritical: -0.04, topDecileMedian: 369, // src: Sec. IV-F
    topCve: "CVE-2026-27171", topPkg: "zlib", topSev: "High",
    topExposurePct: 47.3, topImagePct: 44.9, topImages: 23726,                     // src: Sec. IV-G, Table VII
    zlibDirect: 23013, zlibDownstream: 1129391, zlibFactor: 49.1,                  // src: Table VIII
    downstreamRangeM: "1.0 to 1.14", factorRange: "39 to 49",                      // src: Sec. IV-G
    reachTable: [                                                                  // src: Table VII
      ["CVE-2026-27171", "zlib", "High", 23726, 47.3], ["CVE-2026-4046", "glibc", "High", 18774, 46.5],
      ["CVE-2026-5928", "glibc", "High", 18599, 46.2], ["CVE-2026-5435", "glibc", "Critical", 18549, 46.1],
      ["CVE-2026-5450", "glibc", "Critical", 18086, 45.6], ["CVE-2026-33814", "stdlib", "High", 12873, 44.6] ],
    propagationTable: [                                                            // src: Table VIII
      ["CVE-2026-28388", "libcrypto3", 28343, 1144010, 40.4], ["CVE-2026-28390", "libcrypto3", 27768, 1134329, 40.9],
      ["CVE-2026-28389", "libcrypto3", 27758, 1134319, 40.9], ["CVE-2026-27171", "zlib", 23013, 1129391, 49.1],
      ["CVE-2026-28387", "libcrypto3", 23819, 1096284, 46.0] ]
  },
  /* Fig. 7 labels (pdftotext of fig_timeline.pdf); Wist left out on purpose: the figure says
     82.2% and the text says 81.8%, so the page does not use it. */
  timeline: [
    { study: "Shu et al.", year: 2017, pct: 80, note: ">80% of images" },
    { study: "Zerouali et al.", year: 2019, pct: 100, note: "essentially every Debian-based container" },
    { study: "Liu et al.", year: 2020, pct: 64, note: ">64% of community images" },
    { study: "Mills et al.", year: 2023, pct: 98.4, note: "374 of 380 images" },
    { study: "Dr. Docker", year: 2025, pct: 93.7, note: "93.7% of images" },
    { study: "This work", year: 2026, pct: 96.3, note: "52,895 images, six scanners" } ],
  staleness: { recentMedian: 414, oldMedian: 1085 },   // src: Sec. IV-I (Reproducing Prior Docker Hub Analyses)
  cvesSince2020Pct: 68.4,                              // src: Sec. IV-I (Reproducing Prior Docker Hub Analyses)
  topPackages: [                                       // src: Table X, % of corpus
    ["zlib", 84.3], ["openssl", 74.1], ["tar", 60.6], ["util-linux", 54.0], ["curl", 53.9] ],
  related: [                        // companion SBSeg 2026 papers on the same pipeline (kapelinski.dev dados.js)
    { title: "A Multi-Scanner Census of the Linux Operating-System Base Images of Docker Hub", venue: "SBSeg 2026",
      paper: "https://chimangoscan.github.io/os-census-page/assets/paper/os-census.pdf", code: "https://github.com/ChimangoScan/os-census" },
    { title: "A Uniform Random-Sample Security Measurement of Docker Hub Images", venue: "SBSeg 2026",
      paper: "https://chimangoscan.github.io/chimango-baseline-page/assets/paper/chimango-baseline.pdf", code: "https://github.com/ChimangoScan/chimango-baseline" } ]
};
