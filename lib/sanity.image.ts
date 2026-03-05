import imageUrlBuilder from "@sanity/image-url";
import type { SanityClient } from "@sanity/client";

type SanityImageAssetRef = {
    _ref: string;
};

type SanityImage = {
    asset: SanityImageAssetRef;
};

export function makeImageUrl(client: SanityClient) {
    const builder = imageUrlBuilder(client);
    return (source: SanityImage) => builder.image(source);
}