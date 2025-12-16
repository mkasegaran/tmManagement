declare module "react-world-flags" {
  import * as React from "react";

  export interface FlagProps extends React.SVGProps<SVGSVGElement> {
    code: string; // ISO 3166-1 alpha-2 country code
    style?: React.CSSProperties;
    className?: string;
  }

  const Flag: React.FC<FlagProps>;
  export default Flag;
}
