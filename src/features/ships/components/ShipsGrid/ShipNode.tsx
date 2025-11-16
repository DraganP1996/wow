import type { FC } from "react";
import type { ShipNodeType } from "../../types";

type ShipNodeProps = {
  node: ShipNodeType;
} & React.ComponentPropsWithoutRef<"div">;

export const ShipNode: FC<ShipNodeProps> = ({ node, ...props }) => {
  return <div {...props}>{node.ship.name} </div>;
};
