import { TagIcon } from "@sanity/icons/Tag";
import { StarIcon } from "@sanity/icons/Star";
import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Galvia Motors")
    .items([
      S.listItem()
        .title("All Vehicles")
        .icon(TagIcon)
        .child(
          S.documentTypeList("car")
            .title("All Vehicles")
            .defaultOrdering([{ field: "_createdAt", direction: "desc" }]),
        ),
      S.listItem()
        .title("Available")
        .icon(TagIcon)
        .child(
          S.documentTypeList("car")
            .title("Available Vehicles")
            .filter('_type == "car" && availability != "sold"')
            .defaultOrdering([{ field: "_createdAt", direction: "desc" }]),
        ),
      S.listItem()
        .title("Sold")
        .icon(TagIcon)
        .child(
          S.documentTypeList("car")
            .title("Sold Vehicles")
            .filter('_type == "car" && availability == "sold"')
            .defaultOrdering([{ field: "_createdAt", direction: "desc" }]),
        ),
      S.listItem()
        .title("Featured")
        .icon(StarIcon)
        .child(
          S.documentTypeList("car")
            .title("Featured Vehicles")
            .filter('_type == "car" && isFeatured == true')
            .defaultOrdering([{ field: "_createdAt", direction: "desc" }]),
        ),
      S.divider(),
      S.documentTypeListItem("review").title("Customer Reviews"),
    ]);
