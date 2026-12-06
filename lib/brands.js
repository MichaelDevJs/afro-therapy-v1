export const brandCategories = [
  { value: "FOOD_AND_DRINK", label: "Food and drink" },
  { value: "FASHION", label: "Fashion" },
  { value: "BEAUTY", label: "Beauty" },
  { value: "MUSIC", label: "Music" },
  { value: "MEDIA", label: "Media" },
  { value: "WELLNESS", label: "Wellness" },
  { value: "TECHNOLOGY", label: "Technology" },
  { value: "HOME", label: "Home" },
  { value: "ART_AND_DESIGN", label: "Art and design" },
  { value: "OTHER", label: "Other" },
];

export const participationTypes = [
  { value: "PHYSICAL_SHOWCASE", label: "Physical Brand Showcase" },
  { value: "DIGITAL_SCREEN", label: "Digital Screen Recognition" },
  { value: "COMMERCIAL_PARTNERSHIP", label: "Commercial Brand Partnership" },
];

export const attendanceOptions = [
  { value: "YES", label: "Yes, we can attend" },
  { value: "NO", label: "No, we cannot attend" },
  { value: "UNSURE", label: "Not sure yet" },
];

export const brandStatuses = [
  { value: "PENDING_REVIEW", label: "Pending Review" },
  { value: "SHORTLISTED", label: "Shortlisted" },
  { value: "PHYSICAL_SHOWCASE_SELECTED", label: "Physical Showcase Selected" },
  { value: "DIGITAL_RECOGNITION_SELECTED", label: "Digital Recognition Selected" },
  { value: "COMMERCIAL_PARTNER", label: "Commercial Partner" },
  { value: "DECLINED", label: "Declined" },
];

export const publishableStatuses = [
  "PHYSICAL_SHOWCASE_SELECTED",
  "DIGITAL_RECOGNITION_SELECTED",
  "COMMERCIAL_PARTNER",
];

export function labelFor(options, value) {
  return options.find((option) => option.value === value)?.label || value || "—";
}
