// Result display card
import { FaStar } from "react-icons/fa";

export default function ResultCard({ item }) {
  return (
    <div className="card mb-3 shadow-sm">

      <div className="card-body">

        {/* Product name */}
        <h5 className="card-title">
          {item.product_name}
        </h5>

        {/* Similarity score */}
        <p className="card-text text-muted">
          <FaStar className="text-warning me-2" />
          Similarity Score: {item.score.toFixed(3)}
        </p>

      </div>
    </div>
  );
}
