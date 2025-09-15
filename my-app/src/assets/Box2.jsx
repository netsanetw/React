import Dog from "./Dog";

const Box2 = () => {
  return (
    <div className="flex h-64 p-4 m-4 border-2 border-orange-400 flex-col justify-end ">
      <Dog />
      <Dog />
      <Dog />
    </div>
  );
};

export default Box2;