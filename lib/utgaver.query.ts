export type UtgaveListItem = {
    _id: string;
    title: string;
    date: string;
    slug: string;
    coverImage: {
        asset: {
            _ref: string;
        };
        alt?: string;
    };
};

export const utgaverListQuery = `
*[_type == "utgave"] | order(date desc) {
  _id,
  title,
  date,
  "slug": slug.current,
  coverImage {
    alt,
    asset {
      _ref
    }
  }
}
`;