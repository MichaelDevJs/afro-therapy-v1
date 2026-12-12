export const collections = [
  ["XR_ORIGINALS", "XR Originals"],
  ["SOUND_IDENTITY", "Sound Identity"],
  ["CULTURAL_IDENTITY", "Cultural Identity"],
  ["LIFESTYLE", "Lifestyle"],
  ["FOUNDING", "Founding Collection"],
  ["LIMITED", "Limited Editions"],
];

export const availabilityLabels = {
  COMING_SOON: "Coming soon",
  PREORDER: "Preorder",
  IN_STOCK: "In stock",
  LOW_STOCK: "Low stock",
  SOLD_OUT: "Sold out",
  DISCONTINUED: "Discontinued",
};

export const fulfilmentMethods = [
  ["INTERNAL_FULFILMENT", "Fulfil from Germany"],
  ["THIRD_PARTY_LOGISTICS", "Third-party logistics"],
  ["SUPPLIER_FULFILMENT", "Supplier fulfilment"],
  ["PREORDER_BATCH", "Preorder batch"],
];

export function collectionLabel(id) {
  return collections.find(([value]) => value === id)?.[1] || "";
}

export function availabilityLabel(id) {
  return availabilityLabels[id] || "";
}
