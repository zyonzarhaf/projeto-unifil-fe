import SortToggle from "./SortToggle";

type DefaultSortComponentProps = {
  sorted: false | "asc" | "desc";
  onToggle: () => void;
};

const DefaultSortComponent = ({
  sorted,
  onToggle,
}: DefaultSortComponentProps) => <SortToggle sorted={sorted} onToggle={onToggle} />;

export default DefaultSortComponent;
