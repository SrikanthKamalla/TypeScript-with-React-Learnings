type ListProp<T> = {
  list: T[];
  onClick: (item: T) => void;
};

const List = <T extends { key: string }>({ list, onClick }: ListProp<T>) => {
  return (
    <div>
      {list.map((item) => (
        <div onClick={() => onClick(item)}>{item.key}</div>
      ))}
    </div>
  );
};

export default List;
