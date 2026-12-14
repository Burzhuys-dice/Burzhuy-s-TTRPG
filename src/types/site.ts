export interface TextRun {
  text: string;
  bold: boolean;
  italic: boolean;
  href: string | null;
}

export type ContentBlock =
  | {
      type: 'heading';
      level: number;
      id: string;
      text: string;
      runs: TextRun[];
    }
  | {
      type: 'paragraph';
      runs: TextRun[];
    }
  | {
      type: 'list';
      ordered: boolean;
      items: TextRun[][];
    }
  | {
      type: 'image';
      src: string;
      alt: string;
    }
  | {
      type: 'button';
      text: string;
      href: string;
    }
  | {
      type: 'collapsible';
      title: string;
      blocks: ContentBlock[];
    };

export interface SiteSection {
  id: string;
  classes: string[];
  bgImage: string | null;
  rows: ContentBlock[][][];
}

export interface TalentItem {
  name: string;
  requirements: string;
  description: string;
  categories: string[];
}

export interface MiracleItem {
  name: string;
  god: string;
  cost: string;
  target: string;
  range: string;
  duration: string;
  description: string;
}

export type NavigateFn = (route: string, anchorId?: string) => void;
