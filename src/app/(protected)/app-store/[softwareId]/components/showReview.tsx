"use client";
import {
  getAllReviewsForSoftware,
  updateSoftwareReviewFeedbackByUser,
} from "@/ikon/utils/api/softwareReviewService";
import { Button } from "@/shadcn/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shadcn/ui/dialog";
import { ThumbsDown, ThumbsUp } from "lucide-react";
import React, { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import Loading from "../loading";
import { Star } from "lucide-react";
type Review = {
  reviewId: string;
  reviewTitle: string;
  reviewDescription: string;
  createdBy: string;
  createdOn: string;
  rating: number;
  likesCount: number;
  dislikesCount: number;
  userFeedbackType: "LIKE" | "DISLIKE" | null;
};

function getTimeAgoString(dateString: string): string {
  const formatted = formatDistanceToNow(new Date(dateString), {
    addSuffix: true,
  });

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export default function ShowReview({
  open,
  setOpen,
  softwareId,
}: {
  open: boolean;
  setOpen: VoidFunction;
  softwareId: string;
}) {
  const [allReviewsForSoftware, setAllReviewsForSoftware] = useState<Review[]>(
    []
  );

  const [isLoading, setIsLoading] = useState(false);
  // console.log(allCommentslike + " " + allCommentsDislike);
  useEffect(() => {
    const innitailSoftwareReviewData = async () => {
      if (open) {
        setIsLoading(true);
        const res = await getAllReviewsForSoftware(softwareId);
        if (res.status === "success") {
          const formattedReviews = res.text.map((review: any) => ({
            ...review,
            userFeedbackType: review.userFeedbackType || null, // force default null if missing
          }));
          setAllReviewsForSoftware(formattedReviews);
        }

        setIsLoading(false);
      }
    };

    innitailSoftwareReviewData();
  }, [open]);

  const handleFeedbackClick = async (
    reviewId: string,
    currentType: "LIKE" | "DISLIKE" | null,
    newType: "LIKE" | "DISLIKE"
  ) => {
    if (currentType === newType) return; // no change, do nothing

    try {
      const res = await updateSoftwareReviewFeedbackByUser({
        reviewId,
        newType,
      });
      if ((res.status = "success")) {
        setAllReviewsForSoftware((prev) =>
          prev.map((review) => {
            if (review.reviewId !== reviewId) return review;

            let updatedLikes = review.likesCount;
            let updatedDislikes = review.dislikesCount;

            if (currentType === "LIKE") updatedLikes--;
            if (currentType === "DISLIKE") updatedDislikes--;

            if (newType === "LIKE") updatedLikes++;
            if (newType === "DISLIKE") updatedDislikes++;

            return {
              ...review,
              likesCount: updatedLikes,
              dislikesCount: updatedDislikes,
              userFeedbackType: newType,
            };
          })
        );
      }
    } catch (error) {
      console.error("Failed to update feedback", error);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="md:max-w-4xl md:max-h-[90%] sm:max-w-[445px] sm:max-h-[100vh]"
          onInteractOutside={(e) => {
            e.preventDefault();
          }}
        >
          <DialogHeader>
            <DialogTitle className="pl-4">Rating and Reviews</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-5 max-h-[50vh] overflow-y-auto p-4">
            {isLoading ? (
              <div className="h-[50vh]">
                <Loading></Loading>
              </div>
            ) : (
              <>
                {allReviewsForSoftware.map((review, index) => (
                  <div className="flex flex-col gap-2" key={index}>
                    <h1 className="text-l font-semibold ">
                      {review.reviewTitle}
                    </h1>
                    <p>{review.reviewDescription}</p>
                    <div className="flex justify-between">
                      <div className="flex flex-row gap-3">
                        <p className="text-sm">{review.createdBy}</p>
                        <p className="text-sm italic">
                          {getTimeAgoString(review.createdOn)}
                        </p>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, index) => (
                            <Star
                              key={index}
                              height={18}
                              width={18}
                              fill={index < review.rating ? "gold" : "grey"}
                              color={index < review.rating ? "gold" : "grey"}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-row gap-3">
                        <div
                          className={`flex items-center gap-1 cursor-pointer ${
                            review.userFeedbackType === "LIKE"
                              ? "text-green-600"
                              : "text-gray-600"
                          }`}
                          onClick={() =>
                            handleFeedbackClick(
                              review.reviewId,
                              review.userFeedbackType,
                              "LIKE"
                            )
                          }
                        >
                          <ThumbsUp
                            className={`w-5 h-5 ${
                              review.userFeedbackType === "LIKE"
                                ? "stroke-green-600"
                                : "stroke-gray-600"
                            }`}
                            fill="none" // always outline only
                          />
                          <span>{review.likesCount}</span>
                        </div>

                        <div
                          className={`flex items-center gap-1 cursor-pointer ${
                            review.userFeedbackType === "DISLIKE"
                              ? "text-red-600"
                              : "text-gray-600"
                          }`}
                          onClick={() =>
                            handleFeedbackClick(
                              review.reviewId,
                              review.userFeedbackType,
                              "DISLIKE"
                            )
                          }
                        >
                          <ThumbsDown
                            className={`w-5 h-5 ${
                              review.userFeedbackType === "DISLIKE"
                                ? "stroke-red-600"
                                : "stroke-gray-600"
                            }`}
                            fill="none" // always outline only
                          />
                          <span>{review.dislikesCount}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
