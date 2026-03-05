export type Utgave = {
    title: string;
    description: string;
    redaktor: string;
    date: string;
    pdfUrl: string;
};

export const utgaveBySlugQuery = `
*[_type == "utgave" && slug.current == $slug][0]{
  title,
  description,
  redaktor,
  date,
  "pdfUrl": pdf.asset->url
}
`;