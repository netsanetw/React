import CatCardRow from "./CatCardRow";

const CatCard = (props) => {
  const { cat } = props;

  return (
    <div className="flex flex-col m-8 border border-gray-300 rounded-lg">
      <img className="rounded-t-lg object-cover w-[280px] h-[200px]" src={cat.imageUrl} />
      <div className="p-4 border-t border-gray-300">
        <CatCardRow label="Name" value={cat.name} />
        <CatCardRow label="Age" value={cat.age} />
        <CatCardRow label="Breed" value={cat.breed} />
        <CatCardRow label="Location" value={cat.location} />
      </div>
    </div>
  );
};

export default CatCard;
