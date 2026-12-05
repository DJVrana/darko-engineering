// Project and service categories, shared by the content schema and the pages.
export const projectCategories = ['eplan', 'bms', 'ind', 'pwr', 'ats', 'pfc', 'relay'] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export const blogCategories = ['eplan', 'ee', 'bms', 'ind', 'plc', 'relay', 'tutorial'] as const;
export type BlogCategory = (typeof blogCategories)[number];
