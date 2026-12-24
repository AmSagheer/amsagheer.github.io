export type Publication = {
  authors: string;
  title: string;
  venue: string;
  year: number;
  doi?: string;
  url?: string; // only for papers without a DOI
  kind: 'journal' | 'conference';
  topic: 'braces' | 'concrete' | 'walls';
};

export const paperLink = (p: Publication) => (p.doi ? `https://doi.org/${p.doi}` : p.url);

export const publications: Publication[] = [
  {
    authors: 'A. M. Sagheer, M. AlHamaydeh, J. Fayaz, Z. A. Al-Sadoon',
    title: 'Deep learning-based modeling of the cyclic behavior of replaceable fuse buckling-restrained braces (BRBs)',
    venue: 'Structures, vol. 63', year: 2024, doi: '10.1016/j.istruc.2024.106484', kind: 'journal', topic: 'braces',
  },
  {
    authors: 'A. M. Sagheer, S. W. Tabsh, S. Yehia',
    title: 'The structural behavior of reinforced concrete beams made with locally produced recycled aggregate in the UAE',
    venue: 'Buildings, vol. 13, 2597', year: 2023, doi: '10.3390/buildings13102597', kind: 'journal', topic: 'concrete',
  },
  {
    authors: 'A. M. Sagheer, S. W. Tabsh',
    title: 'Shear strength of concrete beams without stirrups made with recycled coarse aggregate',
    venue: 'Buildings, vol. 13, no. 1, 75', year: 2022, doi: '10.3390/buildings13010075', kind: 'journal', topic: 'concrete',
  },
  {
    authors: 'A. S. Karzad, Z. A. Al-Sadoon, A. Sagheer, M. AlHamaydeh',
    title: 'Experimental and nonlinear finite element analysis data for an innovative buckling restrained bracing system to rehabilitate seismically deficient structures',
    venue: 'Data, vol. 7, no. 12, 171', year: 2022, doi: '10.3390/data7120171', kind: 'journal', topic: 'braces',
  },
  {
    authors: 'Z. A. Al-Sadoon, A. S. Karzad, A. Sagheer, M. AlHamaydeh',
    title: 'Replaceable fuse buckling-restrained brace (BRB): Experimental cyclic qualification testing and NLFEA modeling',
    venue: 'Structures, vol. 39, pp. 997–1015', year: 2022, doi: '10.1016/j.istruc.2022.03.081', kind: 'journal', topic: 'braces',
  },
  {
    authors: 'Z. A. Al-Sadoon, A. S. Karzad, A. Sagheer, M. AlHamaydeh',
    title: 'Proof-of-concept and experimental qualification for a repairable buckling-restrained brace (BRB)',
    venue: '3rd Coordinating Engineering for Sustainability and Resilience', year: 2022,
    url: 'https://www.researchgate.net/publication/363011645_Proof-of-Concept_and_Experimental_Qualification_for_a_Repairable_Buckling-Restrained_Brace_BRB', kind: 'conference', topic: 'braces',
  },
  {
    authors: 'A. Sagher, F. Abed',
    title: 'Finite element parametric study of the shear behavior of GFRP-RC short beams',
    venue: '7th International Conference on Modeling, Simulation, and Applied Optimization (ICMSAO)', year: 2017, doi: '10.1109/ICMSAO.2017.7934912', kind: 'conference', topic: 'concrete',
  },
  {
    authors: 'M. AlHamaydeh, A. Sagher',
    title: 'Key parameters influencing the behavior of steel plate shear walls (SPSW)',
    venue: '7th International Conference on Modeling, Simulation, and Applied Optimization (ICMSAO)', year: 2017, doi: '10.1109/ICMSAO.2017.7934868', kind: 'conference', topic: 'walls',
  },
];
