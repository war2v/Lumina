"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { renderResource } from "./renderResource";
import { Resource } from "@/app/types";
import { wrapSlideIndex } from "@/lib/slideState";

interface CurrentResourceProps {
  resources: Resource[] | null;
  title: string;
  className?: string;
}
const CurrentLocalResource = ({
  resources,
  title,
  className
}: CurrentResourceProps) => {

   const [localId, setLocalId] = useState(0);
   
  if (!resources?.length) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 items-center justify-center">
          No Resources
        </CardContent>
      </Card>
    );
  }

  const incrementCurrentResourceItem = () => {
    setLocalId((index) => wrapSlideIndex(index + 1, resources.length));
  };
  const decrementCurrentResourceItem = () => {
    setLocalId((index) => wrapSlideIndex(index - 1, resources.length));
  };

  const userCurrentResource = resources[wrapSlideIndex(localId, resources.length)];


  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className={`flex flex-col gap-4 items-center justify-center h-[600px] ${className}`}>
        <div className={`w-full h-full  flex items-center justify-center bg-gray-100 rounded-md overflow-hidden relative `}>
          {renderResource(userCurrentResource)}
        </div>
        <div className="flex items-center justify-between w-full mt-4">
          <Button
            onClick={decrementCurrentResourceItem}
            type="button"
            size="lg"
          >
            Back
          </Button>
          <p className="text-sm text-muted-foreground">
            {userCurrentResource
              ? `${wrapSlideIndex(localId, resources.length) + 1} of ${resources.length}`
              : `0 of ${resources.length}`}
          </p>
          <Button
            onClick={incrementCurrentResourceItem}
            type="button"
            size="lg"
          >
            Next
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CurrentLocalResource;
