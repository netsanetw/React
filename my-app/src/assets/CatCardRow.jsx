const CatCardRow = (props) => {
  const {label, value} = props;
  
  return <div className="flex items-center text-gray-600">
    <div className="w-24 text-lg font-medium">{label}</div>
    <div>{value}</div>
  </div>
};

export default CatCardRow