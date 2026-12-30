import type { Project } from "@/types/portfolio";
const inventory: Project[] = [
  {
    slug: "nutrition-deficiency-detection",
    title: "AI-Based Nutrition Deficiency Detection",
    subtitle: "A Comparative Study Using CNN and Machine Learning Models",
    start: "2026-01",
    end: "2026-05",
    category: "Master's Capstone · Machine Learning & Computer Vision",
    categories: ["Machine Learning", "Computer Vision"],
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "MobileNetV2",
      "scikit-learn",
    ],
    description:
      "Two input paths for academic anemia screening: eye images and structured hematological measurements.",
    details: [
      "The final scope of this master's capstone focused on anemia screening. One approach used transfer learning with MobileNetV2 on eye images. A separate approach used hematological measurements with Decision Tree, Random Forest, and Support Vector Machine classifiers.",
      "Classification performance was evaluated using accuracy, precision, and recall. The image and structured-data approaches have different inputs and must be interpreted separately.",
    ],
    contribution:
      "Investigated and compared the image-based and structured-data classification approaches in an academic capstone.",
    outcomes: [
      "Random Forest achieved 96.89% accuracy on the structured blood test dataset.",
    ],
    limitations: [
      "Academic research, not a clinically validated screening tool.",
      "The reported accuracy is not presented as independently verified test accuracy. Evaluation split and dataset details are not available here.",
      "Performance on hematological measurements does not establish performance on eye images.",
    ],
    featured: true,
    visual: "nutrition",
  },
  {
    slug: "early-disease-detection",
    title: "Early Disease Detection Using Machine Learning",
    start: "2025-08",
    end: "2025-12",
    category: "Academic Project · Machine Learning",
    categories: ["Machine Learning"],
    technologies: [],
    description:
      "An academic exploration of classification related to COVID-19, heart attack, and diabetes.",
    details: [
      "Explored machine learning classification related to COVID-19, heart attack, and diabetes in an academic project.",
    ],
    contribution: "Implemented the project code.",
    outcomes: [],
    limitations: [
      "Dataset details, model choices, and evaluation results are not documented here. No clinical validation is claimed.",
    ],
  },
  {
    slug: "molecular-property-prediction",
    title: "Molecular Property Prediction Using Graph Neural Networks",
    start: "2025-08",
    end: "2025-12",
    category: "Academic Project · Graph Neural Networks",
    categories: ["Machine Learning"],
    technologies: [],
    description:
      "Exploring graph neural networks for molecular property prediction.",
    details: [
      "An academic project exploring molecular property prediction using graph neural networks.",
    ],
    outcomes: [],
    limitations: [
      "Architecture, datasets, frameworks, and results have not been supplied for this overview.",
    ],
  },
  {
    slug: "multi-tenant-saas-frontend",
    title: "Multi-Tenant SaaS Frontend",
    start: "2025-08",
    end: "2025-10",
    category: "Code IT Consulting · Frontend Development",
    categories: ["Web Development"],
    technologies: ["JavaScript", "React", "Next.js", "Git", "GitHub", "Vercel"],
    description:
      "One shared frontend. Client-specific configurations. Routing verified across nine subdomains.",
    details: [
      "Built the frontend of a multi-tenant SaaS application for Code IT Consulting, a company supporting more than 60 client websites.",
      "Dynamic subdomain routing selected client-specific configurations. Reusable React components rendered the corresponding interface from a shared codebase.",
      "Deployed a frontend prototype on Vercel, collaborated with developers and stakeholders to resolve UI issues, and delivered the frontend for backend and database integration.",
    ],
    contribution:
      "Frontend development: reusable components, dynamic subdomain routing, prototype deployment, and UI issue resolution.",
    outcomes: [
      "Verified correct routing and content across all nine configured subdomains.",
      "Delivered the frontend for backend and database integration.",
    ],
    limitations: [
      "Responsibility covered the frontend, not the production backend or database.",
      "The company's 60+ client websites describe organizational context, not personal production deployments.",
      "All interactive examples on this site use fictional tenants and reserved example domains.",
    ],
    featured: true,
    visual: "tenant",
  },
  {
    slug: "d4-rotation-equivariance",
    title: "Rotation Equivariance in CNNs Using the D4 Group",
    start: "2025-05",
    end: "2025-08",
    category: "Academic Project · Deep Learning",
    categories: ["Machine Learning", "Computer Vision"],
    technologies: [],
    description:
      "Exploring rotation and reflection equivariance with satellite imagery and the D4 symmetry group.",
    details: [
      "Explored rotation and reflection equivariance in convolutional neural networks using the D4 symmetry group and the UC Merced satellite imagery dataset.",
    ],
    outcomes: [],
    limitations: ["No performance metrics are reported in this overview."],
  },
  {
    slug: "parallel-sorting",
    title: "Parallel Sorting: Implementation, Profiling and Analysis",
    start: "2025-01",
    end: "2025-05",
    category: "Academic Project · Parallel Computing",
    categories: ["Systems Programming"],
    technologies: [
      "C",
      "C++",
      "OpenMP",
      "MPI",
      "POSIX Threads",
      "Python",
      "gprof",
      "htop",
      "Valgrind",
    ],
    description:
      "Serial and parallel merge sort and quicksort, examined through profiling and runtime analysis.",
    details: [
      "Implemented serial and parallel versions of merge sort and quicksort and compared different parallel computing approaches.",
      "Profiled execution, monitored system resources, and visualized runtime comparisons using Python.",
    ],
    contribution:
      "Implemented sorting variants, profiled execution, and visualized runtime comparisons.",
    outcomes: [],
    limitations: [
      "No benchmark times or speedup ratios are reported here.",
      "The interactive merge-sort diagram is a sequential illustration of divide-and-merge behavior, not a parallel execution benchmark.",
    ],
    featured: true,
    visual: "sorting",
  },
  {
    slug: "brain-tumor-classification",
    title: "Brain Tumor Classification Using CNN and Grad-CAM",
    start: "2025-01",
    end: "2025-05",
    category: "Academic Project · Explainable AI",
    categories: ["Machine Learning", "Computer Vision"],
    technologies: ["Python", "VGG16", "CNN", "Grad-CAM"],
    description:
      "An academic transfer-learning image classifier with Grad-CAM interpretability.",
    details: [
      "Developed an academic image classification project using transfer learning and explored model interpretability using Grad-CAM.",
    ],
    contribution:
      "Developed the academic classification project and explored Grad-CAM explanations.",
    outcomes: [],
    limitations: [
      "No performance metrics are reported. This work does not imply clinical deployment or medical validation.",
    ],
  },
  {
    slug: "software-defects-classification",
    title: "Software Defects Classification",
    start: "2024-08",
    end: "2024-12",
    category: "Academic Project · Software Engineering",
    categories: ["Machine Learning"],
    technologies: [],
    description:
      "A two-person academic project exploring automated software defect classification.",
    details: [
      "Worked on a two-person academic project exploring automated software defect classification.",
    ],
    outcomes: [],
    limitations: [
      "Algorithms, datasets, metrics, and individual responsibilities are not specified in the available information.",
    ],
  },
  {
    slug: "product-authentication",
    title: "Product Authentication and Counterfeit Detection Using Blockchain",
    start: "2024-08",
    end: "2024-12",
    category: "Academic Project · Product Verification",
    categories: ["Other"],
    technologies: ["Python", "Blockchain", "QR Codes", "Digital Signatures"],
    description:
      "An academic application exploring product verification through blockchain, QR codes, and digital signatures.",
    details: [
      "Developed an academic product authentication application exploring blockchain, QR codes, and digital signatures for product verification and counterfeit identification.",
    ],
    contribution: "Developed the academic product authentication application.",
    outcomes: [],
    limitations: [
      "This overview makes no independent security or counterfeit-prevention guarantees.",
    ],
  },
  {
    slug: "linux-system-call-logging",
    title: "Linux Kernel Module for System Call Logging",
    subtitle: "System Call Logging and nproc Utilization Tracking",
    start: "2024-08",
    end: "2024-12",
    category: "Academic Project · Linux",
    categories: ["Systems Programming"],
    technologies: ["C", "Linux", "Kernel Programming"],
    description:
      "An academic kernel module focused on system call logging and resource utilization tracking.",
    details: [
      "Developed an academic Linux kernel module focused on system call logging and resource utilization tracking.",
    ],
    contribution: "Developed the academic kernel module.",
    outcomes: [],
    limitations: [
      "This is a high-level overview. Captured logs and machine-specific information are not published.",
    ],
  },
  {
    slug: "plant-disease-identification",
    title:
      "Plant Disease Identification and Pesticide Recommendation Using CNN",
    start: "2023-11",
    end: "2024-06",
    category: "Academic Project · Full-Stack & Machine Learning",
    categories: ["Web Development", "Machine Learning", "Computer Vision"],
    technologies: ["Python", "Django", "PostgreSQL", "VGG16", "CNN"],
    description:
      "A Django application connecting image uploads to plant disease classification and matching recommendations.",
    details: [
      "Developed a Django web application backed by PostgreSQL with user authentication and image upload functionality.",
      "Integrated a VGG16 classifier into the Django backend to identify plant diseases and display matching pesticide recommendations.",
    ],
    contribution:
      "Developed the web application and integrated the classifier into the Django backend.",
    outcomes: [
      "Associated with a published research paper in IJIRCCE, June 2024.",
    ],
    limitations: [
      "No classification metrics or field-validation results are provided here. Recommendations describe application behavior, not agricultural guidance.",
    ],
    publicationUrl:
      "https://ijircce.com/admin/main/storage/app/pdf/fGL5m6R2DNR1KNtQXtOMoDHYgRVmmjgHQXTa2g1p.pdf",
    featured: true,
    visual: "plant",
  },
  {
    slug: "movie-recommendation",
    title: "Content-Based Movie Recommendation System Using Machine Learning",
    start: "2023-07",
    end: "2023-09",
    category: "Academic Project · Application Development",
    categories: ["Machine Learning"],
    technologies: [
      "Python",
      "Tkinter",
      "PostgreSQL",
      "TF-IDF",
      "Cosine Similarity",
    ],
    description:
      "A content-based desktop application using TF-IDF and cosine similarity for movie recommendations.",
    details: [
      "Developed a content-based movie recommendation application using TF-IDF and cosine similarity.",
      "Implemented dataset ingestion, user authentication, database integration, and movie information retrieval.",
    ],
    contribution:
      "Developed the application, ingestion workflow, authentication, and database integration.",
    outcomes: [],
    limitations: [],
  },
];
// Completion month descending; slug ascending breaks ties deterministically.
export const projects = [...inventory].sort(
  (a, b) => b.end.localeCompare(a.end) || a.slug.localeCompare(b.slug, "en"),
);
export const featuredProjects = [
  "multi-tenant-saas-frontend",
  "nutrition-deficiency-detection",
  "parallel-sorting",
  "plant-disease-identification",
].flatMap((slug) => projects.filter((project) => project.slug === slug));
export const categories = [
  "All",
  "Web Development",
  "Machine Learning",
  "Computer Vision",
  "Systems Programming",
  "Other",
] as const;
export function dateLabel(date: string) {
  const [year, month] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1)));
}
export function duration(project: Project) {
  return `${dateLabel(project.start)} – ${dateLabel(project.end)}`;
}
