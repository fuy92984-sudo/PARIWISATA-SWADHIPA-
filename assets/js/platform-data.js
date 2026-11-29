(function () {
  "use strict";

  var destinationSource = window.EL_DESTINATIONS;
  var productSource = window.EL_DATA;
  if (!destinationSource || !productSource) {
    throw new Error("Explore Lampung destination and local product sources did not load.");
  }

  var destinations = [
    { source: "pahawang", id: "pahawang", slug: "pulau-pahawang", category: "Ocean & Island", image: "assets/img/penginapan-pesisir-drive.jpg", alt: "Penginapan panggung di atas perairan Pulau Pahawang", experiences: ["ocean", "adventure", "family", "food"] },
    { source: "kiluan", id: "kiluan", slug: "teluk-kiluan", category: "Ocean & Island", image: "assets/img/teluk-kiluan-drive.jpg", alt: "Perahu wisata di pantai Teluk Kiluan", experiences: ["ocean", "nature", "adventure"] },
    { source: "way-kambas", id: "way-kambas", slug: "taman-nasional-way-kambas", category: "Nature & Wildlife", image: "assets/img/gajah-tanda-bintang-drive.jpg", alt: "Gajah melintas di padang rumput kawasan Way Kambas", experiences: ["nature", "family"] },
    { source: "siger", id: "siger", slug: "menara-siger", category: "Culture & Heritage", image: "assets/img/menara-siger.jpg", alt: "Menara Siger di Bakauheni", experiences: ["culture", "food", "family"] },
    { source: "gigi-hiu", id: "gigi-hiu", slug: "pantai-gigi-hiu", category: "Adventure", image: "assets/img/perairan-lampung-drive.jpg", alt: "Formasi batu karang dan ombak di Pantai Gigi Hiu", experiences: ["nature", "adventure"] },
    { source: "ranau", id: "ranau", slug: "danau-ranau", category: "Nature & Wildlife", image: "assets/img/danau-ranau.jpg", alt: "Pemandangan Danau Ranau", experiences: ["nature", "family"] },
    { source: "mutun", id: "mutun", slug: "pantai-mutun", category: "Ocean & Island", image: "assets/img/perahu-pesisir-drive.jpg", alt: "Perahu wisata bersandar di pesisir Pantai Mutun", experiences: ["ocean", "family", "food"] },
    { source: "krakatau", id: "krakatau", slug: "gunung-anak-krakatau", category: "Nature & Wildlife", image: "assets/img/anak-krakatau.jpg", alt: "Gunung Anak Krakatau", experiences: ["nature", "adventure"] },
  ].map(function (definition) {
    var source = destinationSource[definition.source];
    if (!source || !source.activities || !source.localSupport) {
      throw new Error("Destination data is incomplete for " + definition.source + ".");
    }
    return {
      id: definition.id,
      slug: definition.slug,
      name: source.title,
      location: source.location.replace(/^Kabupaten /, ""),
      category: definition.category,
      image: definition.image,
      alt: definition.alt,
      href: "destinations/" + definition.slug + ".html",
      mapQuery: source.mapQuery,
      activities: source.activities,
      localSupport: source.localSupport,
      experiences: definition.experiences,
    };
  });

  window.EL_PLATFORM_DATA = {
    destinations: destinations,
    categories: [
      "Ocean & Island",
      "Nature & Wildlife",
      "Culture & Heritage",
      "Food & Gastronomy",
      "Adventure",
      "Family Travel",
    ],
    experiences: [
      { id: "ocean", label: "Ocean Escape" },
      { id: "nature", label: "Nature & Wildlife" },
      { id: "culture", label: "Cultural Journey" },
      { id: "food", label: "Food Discovery" },
      { id: "adventure", label: "Adventure Trip" },
      { id: "family", label: "Family Getaway" },
    ],
    localCategories: [
      "Local Food",
      "Coffee & Culinary",
      "Handmade Crafts",
      "Homestay",
      "Local Guides",
      "Tour Operators",
      "Souvenirs",
    ],
    localProducts: [
      {
        id: "pisang",
        name: productSource.prod.keripik.title,
        category: "Local Food",
        image: "assets/img/keripik-pisang-drive.jpg",
        alt: "Kemasan keripik pisang Lampung",
        description: productSource.prod.keripik.body[0],
      },
      {
        id: "kopi",
        name: productSource.prod.kopi.title,
        category: "Coffee & Culinary",
        image: "assets/img/kopi-lampung-drive.jpg",
        alt: "Kopi Lampung",
        description: productSource.prod.kopi.body[0],
      },
      {
        id: "tapis",
        name: productSource.prod.tapis.title,
        category: "Handmade Crafts",
        image: "assets/img/kerajinan-tapis-drive.jpg",
        alt: "Kerajinan kain tapis Lampung",
        description: productSource.prod.tapis.body[0],
      },
    ],
  };
})();
