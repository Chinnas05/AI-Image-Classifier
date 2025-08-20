
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Bot, Lightbulb } from 'lucide-react';

interface ClassificationResultProps {
  classification: string;
  confidence: number;
  enhancedDetails: string | null;
  isEnhancing: boolean;
  onEnhance: () => void;
}

export function ClassificationResult({
  classification,
  confidence,
  enhancedDetails,
  isEnhancing,
  onEnhance,
}: ClassificationResultProps) {
  const confidencePercent = Math.round(confidence * 100);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Classification Result</CardTitle>
        <CardDescription>Analysis of the provided image.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-2xl font-bold text-primary mb-2">
            {classification}
          </h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Confidence</span>
              <span>{confidencePercent}%</span>
            </div>
            <Progress value={confidencePercent} />
          </div>
        </div>

        {isEnhancing && !enhancedDetails ? (
          <div className="space-y-2 pt-4 border-t">
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ) : null}

        {enhancedDetails ? (
          <Alert className="bg-primary/5 border-primary/20">
            <Lightbulb className="h-4 w-4 text-primary" />
            <AlertTitle className="text-primary">Enhanced Details</AlertTitle>
            <AlertDescription className="leading-relaxed text-sm text-foreground/80">
              {enhancedDetails}
            </AlertDescription>
          </Alert>
        ) : null}
      </CardContent>
      <CardFooter>
        <Button
          onClick={onEnhance}
          disabled={isEnhancing}
          className="w-full"
          variant="default"
        >
          {isEnhancing ? (
            <Bot className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Bot className="mr-2 h-4 w-4" />
          )}
          Enhance with AI
        </Button>
      </CardFooter>
    </Card>
  );
}
