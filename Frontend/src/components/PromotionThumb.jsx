import { useState } from "react";

const PromotionThumb = ({ product }) => {
  const [failed, setFailed] = useState(false);
  if (!product.image || failed) return <>{product.name[0]}</>;
  return <img src={product.image} alt="" onError={() => setFailed(true)} />;
};

export default PromotionThumb;
