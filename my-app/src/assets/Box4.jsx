import Dog from "./Dog";

const Box4 = () => {
  return (
    <div className="flex h-64 p-4 m-4 border-2 border-red-400 items-center justify-center">
      <Dog />
      <Dog />
      <Dog />
    </div>
  );
};

export default Box4;