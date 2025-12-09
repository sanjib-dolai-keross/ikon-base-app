"use client";
import { useSearchParams } from "next/navigation";
import React, { use, useEffect, useState, useTransition } from "react";

import EnlargedPicture from "@/app/(protected)/app-store/[softwareId]/components/enlargedPic";
import Image from "next/image";
import { Button } from "@/shadcn/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shadcn/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/shadcn/ui/carousel";
import { Badge } from "@/shadcn/ui/badge";
import { Progress } from "@/shadcn/ui/progress";
import {
  Ban,
  Check,
  CheckCircle,
  ChevronRight,
  CircleCheck,
  Cog,
  Edit,
  Plus,
  Share2,
  Star,
} from "lucide-react";
import { Navigation, } from "swiper/modules";
import ShowReview from "@/app/(protected)/app-store/[softwareId]/components/showReview";
import "swiper/css";
import "swiper/css/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import "@/app/(protected)/app-store/[softwareId]/components/customeSwiper.css";
import {
  requestForFinalSubscription,
  requestForTrial,
  unsubscribeSoftware,
} from "@/ikon/utils/api/softwareRequest";
import {
  IconButtonWithTooltip,
  IconTextButton,
  IconTextButtonWithTooltip,
} from "@/ikon/components/buttons";
import CreateAppModal from "@/app/(protected)/app-store/(apps-type)/components/create-app-modal";
import { toast } from "sonner";
import {
  activateSoftware,
  deactivateSoftware,
  getSoftwareDetailsFromSoftwareId,
} from "@/ikon/utils/api/softwareService";
import { useRouter } from "next/navigation";
import { revalidateData } from "@/ikon/utils/actions/common/revalidate";
import { getAllSubscribedSoftwaresForClient } from "@/ikon/utils/api/softwareSubscriptionService";
import { getActiveAccountId } from "@/ikon/utils/actions/account";
import { URL_PREFIX } from "@/ikon/utils/config/const";
import { getFileResourcePlatform } from "@/ikon/utils/api/file-upload";
import {
  addReviewForSoftware,
  getAverageAndTotalRatingForSoftware,
} from "@/ikon/utils/api/softwareReviewService";
import Loading from "../loading";
import AddSoftwareReviewModal from "./add-software-review-modal";
import { Pagination } from "@/shadcn/ui/pagination";

const appImagePath = `${URL_PREFIX}/assets/images/apps/`;

const imageMap = {
  "Document Management": appImagePath + "document-management.webp",
  "Sales CRM": appImagePath + "sales-crm.webp",
  "Resource Management": appImagePath + "resource-management.webp",
  "Task Management": appImagePath + "task-management.webp",
  "Customer Support": appImagePath + "customer-support.webp",
  "Deployment Management": appImagePath + "deployment-management.webp",
  ITSM: appImagePath + "itsm.webp",
  "Project Management": appImagePath + "project-management.webp",
  "Supplier Management": appImagePath + "supplier-management.webp",
  HCM: appImagePath + "hcm.webp",
  CCC: appImagePath + "ccc.webp",
  SSD: appImagePath + "ssd.webp",
  "Release Management": appImagePath + "release-management.webp",
  "AI ML Workbench": appImagePath + "ai.webp",
  "Digital Twin": appImagePath + "digital-twin.webp",
  Default: appImagePath + "release-management.webp",
};

const screenShowImg: string[] = [
  `${URL_PREFIX}/assets/images/apps/resource-management.webp`,
  `${URL_PREFIX}/assets/images/apps/ai.webp`,
  `${URL_PREFIX}/assets/images/apps/digital-twin.webp`,
  `${URL_PREFIX}/assets/images/apps/ccc.webp`,
  `${URL_PREFIX}/assets/images/apps/itsm.webp`,
];

export default function AppComponent({
  params,
}: {
  params: { softwareId: string };
}) {
  console.log("AppComponent");
  const param = params;

  const searchParams = useSearchParams();
  const softwareName = searchParams.get("name")?.replace(/-/g, " ");
  const [showMoreDescription, setShowMoreDescription] = useState<boolean>(true);
  const [showMoreFeature, setShowMoreFeature] = useState<boolean>(true);
  const [showMoreRequirements, setShowMoreRequirements] =
    useState<boolean>(true);
  const [openReview, setOpenReview] = useState<boolean>(false);
  const [openScreenshot, setOpenScreenshot] = useState<boolean>(false);
  const [isCreateNewAppModalOpen, setIsCreateNewAppModalOpen] = useState(false);
  const [softwareActive, setSoftwareActive] = useState(true);
  const [subscribedSoftwareList, setSubscribedSoftwareList] = useState([]);
  const [customImageURL, setCustomImageURL] = useState<string | null>(null);
  const [appDetails, setAppDetails] = useState({});
  const [ratingStatus, setRatingStatus] = useState({});
  const [isReviewDataLoading, setIsReviewDataLoading] = useState(false);
  const [addNewReviewOpen, setAddNewReviewOpen] = useState(false);
  const [isSubscribing, setIsSubscribing] = useState(false);
const [isUnsubscribing, setIsUnsubscribing] = useState(false);
const [isTogglingStatus, setIsTogglingStatus] = useState(false);
const [isRequestingTrial, setIsRequestingTrial] = useState(false);



  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const ratings = [
    { stars: 5, percent: 70 },
    { stars: 4, percent: 20 },
    { stars: 3, percent: 5 },
    { stars: 2, percent: 3 },
    { stars: 1, percent: 2 },
  ];

  const features = [
    "Instant answers - Use the[Alt + Space] keyboard shortcut for faster access to ChatGPT",
    "Chat with your computer - Use Advanced Voice to chat with your computer in real - time and get hands - free advice and answers while you work",
    "Search the web - Get fast, timely answers with links to relevant web sources.",
    "Stay productive - Keep ChatGPT easily accessible next to your open apps with the companion window",
    "Take and share screenshots - Ask about anything on your screen",
    "Upload files and photos - Summarize and analyze multiple documents",
    "Get professional input - Brainstorm marketing copy or a business plan",
    "Creative inspiration - Get birthday gift ideas or create a personalized greeting card with DALL - E",
  ];

  const systemRequirements = [
    { "Available on": "PC" },
    { OS: "Windows 10 version 18362.0 or higher" },
    { Architecture: "x64, Arm64" },
  ];

  const additionalInformation = [
    { "Developed by": "OpenAl" },
    {
      "Published by": "OpenAl",
    },
    {
      "Release Date": "9/7/2024",
    },
    {
      Category: "Productivity",
    },
    {
      "Approximate size": "303.7 MB",
    },
    {
      Installation:
        "Get this app while signed in to your Microsoft account and install on up to ten Windows devices.",
    },
    {
      "This app can": [
        "Uses all system resources",
        "Use your webcam Use your microphone",
      ],
    },
    {
      "Supported languages": "English (United States)",
    },
    {
      "Publisher Info": ["ChatGPT website", "Contact information"],
    },
    {
      "Additional terms": [
        "ChatGPT privacy policy",
        "Terms of service & privacy policy: https://openai.com/policies/terms...",
      ],
    },
    {
      "Report this product": [
        "Report this product for violating Microsoft Store Policy ",
        "Report this product for illegal content",
      ],
    },
    {
      "Seizure warnings": "Photosensitive seizure warning",
    },
    {
      "Legal disclaimers":
        "This seller has certified that it will only offer products or services that comply with all applicable laws.",
    },
  ];

  useEffect(() => {
    const fetchSoftwareDetails = async () => {
      if (param.softwareId) {
        try {
          setIsReviewDataLoading(true);

          const appDetails = await getSoftwareDetailsFromSoftwareId(
            param.softwareId
          );
          const accountId = await getActiveAccountId();
          const subscribedApps = await getAllSubscribedSoftwaresForClient(
            accountId
          );

          if (subscribedApps.status == "success") {
            setSubscribedSoftwareList(subscribedApps.text);
          }

          if (appDetails.status == "success") {
            setSoftwareActive(appDetails.text.active);
            if (appDetails.text.logoResourceId) {
              const res = await getFileResourcePlatform(
                // "2641e85f-793b-456d-81ac-3ff88adf5e50"
                // "6aba46ae-d45e-4bcd-be9f-a6380adc2be1"
                appDetails.text.logoResourceId
              );
              const blob = URL.createObjectURL(res.text);
              setCustomImageURL(blob);
            }
            setAppDetails(appDetails.text);
          }
          const avgRatingsData = await getAverageAndTotalRatingForSoftware(
            param.softwareId
          );
          if (avgRatingsData.status == "success") {
            setRatingStatus(avgRatingsData.text);
            console.log(avgRatingsData.text);
          }
          setIsReviewDataLoading(false);
        } catch (error) {
          console.error("Error fetching software details:", error);
        }
      }
    };
    fetchSoftwareDetails();
  }, []);

 const subscribeApp = async () => {
  try {
    setIsSubscribing(true);

    const requestForFinalSubscriptionResult =
      await requestForFinalSubscription(param.softwareId);

    if (requestForFinalSubscriptionResult?.status === "success") {
      toast.success("Subscription request sent successfully!");

      // ✅ INSTANT UI UPDATE (NO REFRESH)
      setSubscribedSoftwareList((prev) => [
        ...prev,
        { softwareId: param.softwareId },
      ]);
    } else {
      toast.error("There was an error in subscribing app ");
    }
  } finally {
    setIsSubscribing(false);
  }
};

const requsetAppTrial = async () => {
  try {
    setIsRequestingTrial(true);

    const requestForFinalTrialResult = await requestForTrial(param.softwareId);

    if (requestForFinalTrialResult?.status === "success") {
      toast.success("Trial request sent successfully !!");

      // ✅ THIS LINE MAKES UI CHANGE IMMEDIATELY LIKE OLD CODE
      setSubscribedSoftwareList((prev) => [
        ...prev,
        { softwareId: param.softwareId },
      ]);
    } else {
      toast.error("There was an error in sending trial request ");
    }
  } finally {
    setIsRequestingTrial(false);
  }
};


const handleShare = () => {
  toast.success("Share feature is under development!");
};

 const unsubscribeApp = async () => {
  try {
    setIsUnsubscribing(true);

    const requestForFinalSubscriptionResult = await unsubscribeSoftware(
      param.softwareId
    );

    if (requestForFinalSubscriptionResult?.status === "success") {
      toast.success("App unsubscribed successfully!");

      // ✅ INSTANT UI UPDATE (NO REFRESH)
      setSubscribedSoftwareList((prev) =>
        prev.filter((item) => item.softwareId !== param.softwareId)
      );
    } else {
      toast.error("There was an error in unsubscribing app ");
    }
  } finally {
    setIsUnsubscribing(false);
  }
};

  const activateDeactivateSoftware = async (isActive: boolean) => {
  try {
    setIsTogglingStatus(true);

    if (isActive) {
      const message = await deactivateSoftware(param.softwareId);

      if (message?.status === "success") {
        toast.success("App deactivated successfully!!");
        setSoftwareActive(false); // ✅ INSTANT UI UPDATE
      } else {
        toast.error("There was an error in deactivating app ");
      }
    } else {
      const message = await activateSoftware(param.softwareId);

      if (message?.status === "success") {
        toast.success("App activated successfully!!");
        setSoftwareActive(true); // ✅ INSTANT UI UPDATE
      } else {
        toast.error("There was an error in activating app ");
      }
    }
  } finally {
    setIsTogglingStatus(false);
  }
};


  const getColorByRating = (stars: number) => {
    switch (stars) {
      case 5:
        return "green";
      case 4:
        return "lime";
      case 3:
        return "yellow";
      case 2:
        return "orange";
      case 1:
        return "red";
      default:
        return "gray";
    }
  };

  const handleOnAddNewReviewModalClose = async (data) => {
    if (data) {
      const reviewData = { ...data };
      reviewData["softwareId"] = param.softwareId;
      reviewData["rating"] = parseInt(data.rating);
      console.log(data);
      const res = await addReviewForSoftware(reviewData);
      if (res.status == "success") {
        setAddNewReviewOpen(false);
        toast.success("Thanks for your review !");
        setIsReviewDataLoading(true);
        const avgRatingsData = await getAverageAndTotalRatingForSoftware(
          param.softwareId
        );
        if (avgRatingsData.status == "success") {
          setRatingStatus(avgRatingsData.text);
          console.log(avgRatingsData.text);
        }
        setIsReviewDataLoading(false);
      } else {
        toast.error("There was some error in adding the review !");
      }
    } else {
      setAddNewReviewOpen(false);
    }

    // getInnitialReviewData();
  };
  return (
    <>
      <ShowReview
        open={openReview}
        setOpen={setOpenReview}
        softwareId={param.softwareId}
      />
      <EnlargedPicture
        open={openScreenshot}
        setOpen={setOpenScreenshot}
        // customImageURL={customImageURL}
      />

      <div className="flex justify-between">
        <div className="flex flex-row gap-3">
          <div className="self-center">
            <Image
              // src='/assets/images/apps/document-management.webp'
              src={
                customImageURL || imageMap[softwareName] || imageMap["Default"]
              }
              width={150}
              height={150}
              alt="Document Management"
              className="rounded-lg"
            />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold">{softwareName}</h1>
            <span>Keross</span>
            <div className="flex flex-row gap-3">
              <div className="flex flex-row gap-1">
                <p> {ratingStatus?.averageRating?.toFixed(1)}</p>
                <Star height={20} width={20} fill="grey" color="grey" />
              </div>

              <p>{ratingStatus?.totalRatings} ratings</p>
              <p>Productivity</p>
            </div>
          </div>
        </div>

        <div className="">
          <div className="flex flex-row gap-2">
          {subscribedSoftwareList.some(
  (item) => item.softwareId === param.softwareId
) ? (
  <Button
    variant="default"
    onClick={unsubscribeApp}
    disabled={isUnsubscribing}
  >
    {isUnsubscribing ? "Unsubscribing..." : "Unsubscribe"}
  </Button>
) : (
  <>
    <Button
      variant="default"
      onClick={subscribeApp}
      disabled={isSubscribing}
    >
      {isSubscribing ? "Subscribing..." : "Subscribe"}
    </Button>

   <Button
  variant="default"
  onClick={requsetAppTrial}
  disabled={isRequestingTrial}
>
  {isRequestingTrial ? "Requesting..." : "Request for trial"}
</Button>
<Button variant="default" onClick={handleShare}>
  Share
</Button>

  </>
)}


            {/* <Button variant="default">Share</Button> */}
            <IconButtonWithTooltip
              tooltipContent="edit"
              onClick={(e) => {
                setIsCreateNewAppModalOpen(true);
              }}
            >
              <Edit />
            </IconButtonWithTooltip>
          {softwareActive ? (
  <IconButtonWithTooltip
    tooltipContent="deactivate"
    onClick={() => activateDeactivateSoftware(true)}
    disabled={isTogglingStatus}
  >
    <Ban />
  </IconButtonWithTooltip>
) : (
  <IconButtonWithTooltip
    tooltipContent="activate"
    onClick={() => activateDeactivateSoftware(false)}
    disabled={isTogglingStatus}
  >
    <CheckCircle />
  </IconButtonWithTooltip>
)}


            <CreateAppModal
              open={isCreateNewAppModalOpen}
              onClose={() => setIsCreateNewAppModalOpen(false)}
              isCalledfromEdit={true}
              softwareId={param.softwareId}
            />
          </div>
        </div>
      </div>

      <div className="mt-3">
        <p>The Official Keross App</p>
      </div>

      <div className="mt-3">
        <Card>
          <CardHeader className="border-b flex flex-row justify-between items-center gap-3 py-2">
            <CardTitle className="text-accent">Preview</CardTitle>
            <Button
              onClick={() => {
                setOpenScreenshot(true);
              }}
              size="sm"
            >
              <ChevronRight width={15} height={15} />
            </Button>
          </CardHeader>
          <CardContent>
            {/* <Carousel>
                                    <CarouselContent className="-ml-1">
                                        {Array.from({ length: 5 }).map((_, index) => (
                                            <CarouselItem key={index} className="pl-1 md:basis-1/2 lg:basis-1/3">
                                                <div className="p-1 h-[250px]">
                                                    <CardContent className="flex flex-row p-6">
                                                        <Image
                                                            // src='/assets/images/apps/document-management.webp'
                                                            src={screenShowImg[index] || "/assets/images/Slider-1-D.svg"}
                                                            width={450}
                                                            height={600}
                                                            alt="Document Management"
                                                            className="rounded-lg"
                                                        />
                                                    </CardContent>
                                                </div>
                                            </CarouselItem>
                                        ))}
                                    </CarouselContent>
                                    <CarouselPrevious className='absolute left-[1rem]' />
                                    <CarouselNext className='absolute right-[1rem]' />
                                </Carousel> */}
            <div className="w-full mt-2">
              <Swiper
                loop={true}
                slidesPerView={3}
                spaceBetween={15}
                navigation={true}
                pagination={{
                  clickable: true,
                }}
                modules={[Navigation, Pagination]}
                onSwiper={(swiper) => console.log(swiper)}
                // className='w-full rounded-lg'
              >
                {/* <SwiperSlide>
                  <div className="flex h-full w-full items-center justify-center">
                    <video
                      src={customImageURL}
                      alt="Swiper Image"
                      width={450}
                      height={600}
                      // className='h-full w-full object-cover'
                    />
                  </div>
                </SwiperSlide> */}
                {Array.from({ length: 5 }).map((_, index) => (
                  <SwiperSlide key={index}>
                    <div className="flex h-full w-full items-center justify-center">
                      <img
                        src={screenShowImg[index] || imageMap["Default"]}
                        alt="Swiper Image"
                        // width={450}
                        // height={600}
                        // className='h-full w-full object-cover'
                      />
                    </div>
                  </SwiperSlide>
                ))}
                {/* <SwiperSlide>
                  <div className="flex h-full w-full items-center justify-center">
                    <video
                      src={customImageURL}
                      alt="Swiper Image"
                      width={450}
                      height={600}
                      // className='h-full w-full object-cover'
                    />
                  </div>
                </SwiperSlide> */}
              </Swiper>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-3">
        <Card>
          <CardHeader className="border-b">
            <CardTitle className="text-accent">Description</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3 pt-2">
              <p>{appDetails?.softwareDescription}</p>
              {/* <p>
                The official ChatGPT desktop app brings you the newest model
                improvements from OpenAI, including access to OpenAI o1-preview,
                our newest and smartest model.
              </p>
              <p>Do more on your PC with ChatGPT:</p>
              <div className="px-8">
                <ul className="list-disc">
                  <li>
                    Instant answers—Use the [Alt + Space] keyboard shortcut for
                    faster access to ChatGPT
                  </li>
                  <li>
                    Chat with your computer—Use Advanced Voice to chat with your
                    computer in real-time and get hands-free advice and answers
                    while you work.
                  </li>
                  <li>
                    Search the web—Get fast, timely answers with links to
                    relevant web sources.
                  </li>
                  <li>
                    Collaborate on writing and code—Use canvas to work with
                    ChatGPT on projects that require editing and revisions.
                  </li>
                  <li>
                    Stay productive—Keep ChatGPT easily accessible next to your
                    open apps with the companion window.
                  </li>
                  <div
                    className={`${showMoreDescription ? "hidden" : "block"}`}
                  >
                    <li>
                      Take and share screenshots—Ask about anything on your
                      screen
                    </li>
                    <li>
                      Upload files and photos—Summarize and analyze multiple
                      documents
                    </li>
                    <li>
                      Get professional input—Brainstorm marketing copy or a
                      business plan
                    </li>
                    <li>
                      Creative inspiration—Get birthday gift ideas or create a
                      personalized greeting card with DALL•E
                    </li>
                  </div>
                </ul>
              </div>

              <p className={`${showMoreDescription ? "hidden" : "block"}`}>
                Join hundreds of millions of users and download ChatGPT today.
              </p> */}
            </div>
          </CardContent>
          {/* <CardFooter>
            <Button
              variant="outline"
              className="mt-2"
              onClick={() => {
                setShowMoreDescription((prev) => !prev);
              }}
            >
              {showMoreDescription ? "Show More" : "Show Less"}
            </Button>
          </CardFooter> */}
        </Card>
      </div>

      <div className="mt-3">
        <Card>
          <CardHeader className="border-b">
            <CardTitle className="text-accent flex justify-between">
              Rating and Reviews
              <IconTextButtonWithTooltip
                tooltipContent="Add a review"
                variant="default"
                onClick={() => setAddNewReviewOpen(true)}
              >
                <Plus></Plus>
              </IconTextButtonWithTooltip>
            </CardTitle>
          </CardHeader>
          {isReviewDataLoading ? (
            <CardContent className="h-32">
              <Loading />
            </CardContent>
          ) : ratingStatus?.totalRatings === 0 ||
            ratingStatus?.totalRatings == undefined ? (
            <CardContent className="h-32 flex items-center justify-center">
              <p className="text-gray-500 text-lg ">
                No ratings available for this software.
              </p>
            </CardContent>
          ) : (
            <>
              <CardContent>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-row gap-14 my-5">
                    <div className="flex flex-col gap-2">
                      <p className="text-8xl">
                        {ratingStatus?.averageRating?.toFixed(1)}
                      </p>
                      <p className="text-center">
                        {ratingStatus?.totalRatings} Rating
                      </p>
                    </div>
                    <div className="space-y-2 w-64">
                      {[5, 4, 3, 2, 1].map((stars) => {
                        const count = ratingStatus[`count${stars}Star`] || 0;
                        const percent = ratingStatus.totalRatings
                          ? (count / ratingStatus.totalRatings) * 100
                          : 0;

                        return (
                          <div key={stars} className="flex items-center gap-2">
                            <span
                              className={`flex items-center ${
                                stars === 1 ? "gap-2" : "gap-1"
                              } text-sm font-medium`}
                            >
                              {stars}{" "}
                              <Star
                                height={18}
                                width={18}
                                fill="gold"
                                color="gold"
                              />
                            </span>
                            <Progress
                              value={percent}
                              className="w-40 h-2 bg-gray-100"
                              indicatorColor={getColorByRating(stars)}
                            />

                            <span className="text-sm italic">
                              {count} of {ratingStatus.totalRatings}
                            </span>
                          </div>
                        );
                      })}

                      {/* {ratings.map((rating) => (
                    <div key={rating.stars} className="flex items-center gap-2">
                      <span
                        className={`flex items-center ${
                          rating.stars === 1 ? "gap-2" : "gap-1"
                        } text-sm font-medium`}
                      >
                        {rating.stars}{" "}
                        <Star height={18} width={18} fill="gold" color="gold" />
                      </span>
                      <Progress
                        value={rating.percent}
                        className="w-40 h-2 bg-orange-100"
                      />
                    </div>
                  ))} */}
                    </div>
                  </div>
                  {/* <h2 className="font-semibold text-2xl my-3">
                    Review Summary Based on{" "}
                    {ratingStatus?.totalRatings
                      ? ratingStatus?.totalRatings
                      : 0}{" "}
                    Reviews
                  </h2>
                  <p>
                    Users rare about ChatGPT's sleek design, powerful search,
                    and human-like Al. Despite minor performance issues, it's a
                    must-have app for anyone who wants to keep up with
                    technology.
                  </p>
                  <h3 className="font-semibold text-lg mb-3">
                    Reviewers like this feature
                  </h3>
                  <div className="flex flex-row gap-3">
                    <Badge>Sleek</Badge>
                    <Badge>Powerful</Badge>
                    <Badge>Human Like</Badge>
                  </div>
                  <p className="mt-3 text-sm">
                    The above summary hase been generated by AI
                  </p> */}
                </div>
              </CardContent>
              <CardFooter>
                <IconTextButton
                  variant="outline"
                  className="mt-2"
                  onClick={() => {
                    setOpenReview(true);
                  }}
                >
                  See All {ratingStatus.totalRatings} Reviews
                  <ChevronRight />
                </IconTextButton>
              </CardFooter>
            </>
          )}
        </Card>
        <AddSoftwareReviewModal
          open={addNewReviewOpen}
          onClose={(data) => handleOnAddNewReviewModalClose(data)}
          softwareId={param.softwareId}
          softwareName={softwareName}
        />
      </div>

      <div className="mt-3">
        <Card>
          <CardHeader className="border-b">
            <CardTitle className="text-accent">Features</CardTitle>
          </CardHeader>
          <CardContent className="pt-1">
            {features.map((feature, index) =>
              index >= 3 ? (
                <p
                  key={index}
                  className={`my-1 ${showMoreFeature ? "hidden" : "block"}`}
                >
                  {feature}
                </p>
              ) : (
                <p key={index} className="my-1">
                  {feature}
                </p>
              )
            )}
            {showMoreFeature && <p>. . .</p>}
          </CardContent>
          <CardFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowMoreFeature((prev) => !prev);
              }}
            >
              {showMoreFeature ? "Show More" : "Show Less"}
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="mt-3">
        <Card>
          <CardHeader className="border-b">
            <CardTitle className="text-accent">System Requirements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2">
              <div className="flex flex-row gap-3 my-3">
                <CircleCheck fill="green" />
                <p>
                  This product should work on your device. Items with a
                  checkmark meet the developers system requirements.
                </p>
              </div>
            </div>
            <div
              className={`flex flex-col gap-1 ${
                showMoreRequirements ? "hidden" : "block"
              } px-1`}
            >
              {systemRequirements.map((requirements, index) => (
                <div key={index} className="flex flex-row gap-3">
                  <Check
                    height={15}
                    width={15}
                    color="green"
                    className="self-center"
                  />
                  <p>
                    <span className="font-semibold">
                      {Object.keys(requirements)}
                    </span>{" "}
                    : {Object.values(requirements)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowMoreRequirements((prev) => !prev);
              }}
            >
              {showMoreFeature ? "Show More" : "Show Less"}
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="mt-3">
        <Card>
          <CardHeader className="border-b">
            <CardTitle className="text-accent">
              Additional Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-10 p-3">
              {additionalInformation.map((additionalInfo, index) => (
                <div key={index} className="flex flex-col">
                  <p className="text-md">{Object.keys(additionalInfo)}</p>
                  <div className="flex flex-col">
                    {Object.values(additionalInfo).map((infoVal, index) => (
                      <p key={index} className="text-lg">
                        {infoVal}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
