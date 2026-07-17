type valueNumbers = {
  value: number;
};

type PositiveProps = valueNumbers & {
  isPositive: boolean;
  isNegative: never;
  isZero: never;
};

type NegativeProps = valueNumbers & {
  isNegative: boolean;
  isPositive: never;
  isZero: never;
};

type ZeorProps = valueNumbers & {
  isZero: boolean;
  isPositive: never;
  isNegative: never;
};

type NumberCheckProps = PositiveProps | NegativeProps | ZeorProps;
const NumberCheck = ({
  value,
  isPositive,
  isNegative,
  isZero,
}: NumberCheckProps) => {
  return (
    <div>
      {value}
      {isPositive && "is Positive number"}
      {isNegative && "is Negative number"}
      {isZero && "is Zero number"}
    </div>
  );
};

export default NumberCheck;
