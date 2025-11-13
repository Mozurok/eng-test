type ColumnTitleProps = {
  title: string;
};

export function ColumnTitle({ title }: ColumnTitleProps) {
  return <h2 className="text-black text-2xl font-medium mb-4">{title}</h2>;
}
