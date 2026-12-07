export interface InfoRow {
  label: string;
  value: string | number;
};

export interface InfoGroup {
  label: string;
  rows: InfoRow[];
  image?: string;
};

export type DetailRow = [label: string, value: string | number | undefined];

export interface Groups {
    label: string; 
    rows: DetailRow[]; 
    image?: string;
};
