// import React from 'react'

// export default function ReviewPage() {
//     return (
//         <div className='py-4 space-y-4 w-full'>
//             <h1>Write a review here</h1>

//         </div>
//     )
// }


"use client";
import React, { useEffect, useState } from "react";

// import WorkInProgress from "@/app/(protected)/(base-app)/components/work-in-progress";

// export default function Review() {
//   return <WorkInProgress />;
// }

import { getAverageAndTotalRating } from "@/ikon/utils/api/applicationReviewService";
import { Card, CardContent, CardHeader } from "@/shadcn/ui/card";
import PieChart from "@/ikon/components/charts/piechart";
import Link from "next/link";
// import AddNewReviewForm from "./components/AddNewReviewForm";
import { Button } from "@/shadcn/ui/button";
import AddNewReviewForm from "./components/add-review-modal";
import AddNewQuestionModal from "./components/add-question-modal";
import {
  isPlatformAccount,
  isUserInGroups,
} from "@/ikon/utils/actions/common/accessControl";

interface Question {
  QUESTIONS_ID: string;
  OPTIONS: string;
  QUESTIONS_TYPE: string;
  QUESTIONS_TEXT: string;
  CATEGORY: string;
}

interface Review {
  QUESTIONS_ID: string;
  RATING: number | null;
}

export default function Review() {
  const [averageRatingsByCategory, setAverageRatingsByCategory] = useState([]);
  const [addNewReviewOpen, setAddNewReviewOpen] = useState(false);
  const [addNewQuestionOpen, setAddNewQuestionOpen] = useState(false);
  const [canAddQuestions, setCanAddQuestions] = useState(false);

  useEffect(() => {
    getInnitialReviewData();
  }, []);
  const getInnitialReviewData = async () => {
    // const isClientAdmin = await isUserInGroups(["CLIENTADMIN"]);
    // let isPlatformAcc = await isPlatformAccount();
    // if (isClientAdmin && isPlatformAcc) {
    //   setCanAddQuestions(true);
    // }
    const response = await getAverageAndTotalRating();
    if (response.status == "success") {
      setAverageRatingsByCategory(response.text);
    }
  };

  const handleOnAddNewReviewModalClose = async () => {
    setAddNewReviewOpen(false);
    const response = await getAverageAndTotalRating();
    if (response.status == "success") {
      setAverageRatingsByCategory(response.text);
    }
  };

  const handleOnAddNewQuestionModalClose = async () => {
    setAddNewQuestionOpen(false);
  };

  return (
    <>
      <div className="p-2 flex justify-between">
        <div className="text-xl font-semibold">Reviews</div>
        <div className="gap-2  flex">
          <Button onClick={() => setAddNewReviewOpen(true)}>
            Add a review
          </Button>
          {/* {canAddQuestions ? (
            ""
          ) : (
            <Button onClick={() => setAddNewQuestionOpen(true)}>
              Add a question
            </Button>
          )} */}
          <Button onClick={() => setAddNewQuestionOpen(true)}>
            Add a question
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 ">
        {averageRatingsByCategory.map((item, index) => (
          <Link
            key={`${item.category}Link`}
            href={`/setting/review/${encodeURIComponent(item.category)}`}
          >
            <Card key={item?.category} className="relative">
              <div className="absolute top-2 right-2 h-full w-full"></div>

              <div className="flex justify-between p-4">
                <div>
                  <CardHeader className="text-primary text-lg">
                    {item.category}
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div>
                        <h1 className="truncate">Average Rating</h1>
                        <h1 className="truncate">
                          {Number(item.averageRating).toFixed(1)}/ 5
                        </h1>
                        <div className="flex justify-between items-center text-sm">
                          ( Based on {item.totalRatings} ratings )
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </div>
                <div className="">
                  <PieChart
                    key={item.totalRatings}
                    chartData={[
                      { name: "1 Star", value: item.count1Star },
                      { name: "2 Stars", value: item.count2Star },
                      { name: "3 Stars", value: item.count3Star },
                      { name: "4 Stars", value: item.count4Star },
                      { name: "5 Stars", value: item.count5Star },
                    ]}
                    chartConfiguration={{
                      title: "",
                      showLegend: false,
                      showCursor: false,
                      showoverallTooltip: true,
                      overallTooltip: "{b}: {c} ({d}%)",
                      showToolbox: false, // <-- this disables toolbox
                    }}
                  />
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
      <AddNewReviewForm
        open={addNewReviewOpen}
        onClose={handleOnAddNewReviewModalClose}
      />

      <AddNewQuestionModal
        open={addNewQuestionOpen}
        onClose={handleOnAddNewQuestionModalClose}
      />
    </>
  );
}
