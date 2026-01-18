import { ChangeEvent, useEffect, useState } from "react";

import Layout from "@/components/Layout";

const items = [
  {
    name: {
      firstName: "A",
      lastName: "111AA",
    },
    age: 20,
    prop1: {
      subProp1: [1, 2, 3, 4],
      subProp2: {
        x: 1,
        aaa: "bbb",
      },
    },
  },
  {
    name: {
      firstName: "B",
      lastName: "111BB",
    },
    age: 24,
    prop1: {
      subProp1: [1, 2, 3, 4, 5, 6, 7, 8],
      subProp2: {
        x: 111,
        aaa: "ccc",
      },
    },
  },
];

export default function Home() {
  return (
    <Layout>
      <div className="">
        <ItemsMapComponent someItems={items} />
      </div>
    </Layout>
  );
}

interface ISomeItemName {
  firstName: string;
  lastName: string;
}

interface ISomeItemProp1SubProp2 {
  x: number;
  aaa: string;
}

interface ISomeItemProp1 {
  subProp1: number[];
  subProp2: ISomeItemProp1SubProp2;
}

interface ISomeItem {
  name?: ISomeItemName;
  age: number;
  prop1: ISomeItemProp1;
}

interface ItemsMapComponentProps {
  someItems: ISomeItem[];
}

const ItemsMapComponent = (props: ItemsMapComponentProps) => {
  const { someItems } = props;

  const [localState, setLocalState] = useState<number | null>(null);
  const [localName, setLocalName] = useState<ISomeItemName | null>(null);

  const someHandler = (value: number) => {
    setLocalState(value);
  };

  const localChangeName = (val: ISomeItemName | undefined) => {
    val && setLocalName(val);
  };

  useEffect(() => {
    if (localState === 3) {
      console.log("3");
    }
    if (localName?.firstName === "FFF") {
      console.log("OK");
    }
  }, [localState, localName]);

  console.log("st: ", localName);

  return (
    <div>
      {someItems.map((item, i: number) => {
        return (
          <div className="" key={`some-item-${i}`}>
            <div className="">
              <p className="" onClick={() => localChangeName(item.name)}>
                <span>{item.name?.firstName}</span>
                <span>{item.name?.lastName}</span>
              </p>
            </div>
            <div
              className=""
              onClick={() => someHandler(item.prop1.subProp2.x)}
            >
              {item.prop1.subProp2.x}
            </div>
            <div className="">
              {item.prop1.subProp1.map((k, j) => (
                <span key={`some-item-${i}-${j}`}>{k}</span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
