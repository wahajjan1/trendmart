"use client";

import { Star } from "lucide-react";

import useShop from "../useShop";

const ratings = [5, 4, 3, 2, 1];

export default function RatingFilter() {
  const {
    selectedRating,
    setSelectedRating,
    setCurrentPage,
  } = useShop();

  const handleRatingChange = (rating) => {
    if (selectedRating === rating) {
      setSelectedRating(0);
    } else {
      setSelectedRating(rating);
    }

    setCurrentPage(1);
  };

  return (
    <div>

      {/* Heading */}

      <h3 className="mb-5 text-lg font-bold text-slate-900">
        Customer Rating
      </h3>

      {/* Rating List */}

      <div className="space-y-3">

        {ratings.map((rating) => (

          <label
            key={rating}
            className="group flex cursor-pointer items-center justify-between rounded-xl border border-transparent px-3 py-2 transition-all duration-300 hover:border-slate-200 hover:bg-slate-50"
          >

            <div className="flex items-center gap-3">

              <input
                type="checkbox"
                checked={selectedRating === rating}
                onChange={() => handleRatingChange(rating)}
                className="h-4 w-4 cursor-pointer rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />

              <div className="flex items-center gap-1">

                {[1, 2, 3, 4, 5].map((star) => (

                  <Star
                    key={star}
                    size={16}
                    className={
                      star <= rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-300"
                    }
                  />

                ))}

              </div>

            </div>

            <span className="text-xs font-medium text-slate-400">
              & Up
            </span>

          </label>

        ))}

      </div>

    </div>
  );
}