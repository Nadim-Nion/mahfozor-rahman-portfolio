export type Resource = { title: string; url: string; photo?: boolean };
export type Actions = { open: (item: Resource) => void };
