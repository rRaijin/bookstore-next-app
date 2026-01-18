import { useEffect, useState } from "react";

interface IData {
  y: number;
}

interface ITypescriptPresentProps {
  x: number;
  data?: IData;
}

const TypescriptPresent = (props: ITypescriptPresentProps) => {
  const { x, data } = props;

  const [g, setG] = useState<number>(0);

  useEffect(() => {
    setG(Number(myFunc("4")));
  }, []);

  const myFunc = (b: string) => {
    console.log("b: ", b);
    return b;
  };

  console.log("x: ", x, data?.y);

  return (
    <div>
      <div>{x}</div>
      <div>{data?.y}</div>
      <div>{g}</div>
    </div>
  );
};

export default TypescriptPresent;
