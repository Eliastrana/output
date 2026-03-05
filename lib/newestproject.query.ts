import {makeImageUrl} from "@/lib/sanity.image";

export type UrlFor = ReturnType<typeof makeImageUrl>;
export type ImageSource = Parameters<UrlFor>[0];

export type NewestUtgave = {
    _id: string;
    title: string;
    slug: string;
    date: string | null;
    description: string | null;
    forsidebilde?: ImageSource;
    coverImage?: ImageSource;
};

export const newestUtgaveQuery = `
*[_type == "utgave" && defined(slug.current)]
| order(coalesce(date, _createdAt) desc)[0]{
  _id,
  title,
  "slug": slug.current,
  date,
  description,
  forsidebilde,
  coverImage
}
`;