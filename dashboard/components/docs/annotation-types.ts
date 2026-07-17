export interface Annotation {
  id: string;
  exact: string;
  prefix: string;
  suffix: string;
  note: string;
  tags: string[];
  createdAt: string;
}

export type AnnotationStore = Record<string, Annotation[]>;
