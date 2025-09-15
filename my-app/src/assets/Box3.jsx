import Dog from "./Dog";

const Box3 = () => {
  return (
    <div className="flex h-64 p-4 m-4 border-2 border-purple-400 flex-col items-end justify-between">
      <Dog />
      <Dog />
      <Dog />
    </div>
  );
};

export default Box3;