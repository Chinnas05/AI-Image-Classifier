
'use client';

import { useState } from 'react';
import NextImage from 'next/image';
import { ImageUploader } from '@/components/image-uploader';
import { ClassificationResult } from '@/components/classification-result';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getEnhancedDetailsAction } from './actions';
import { useToast } from '@/hooks/use-toast';
import { Bot, Image as ImageIcon } from 'lucide-react';

interface Classification {
  classification: string;
  confidence: number;
}

export default function Home() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [classificationResult, setClassificationResult] =
    useState<Classification | null>(null);
  const [enhancedDetails, setEnhancedDetails] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const { toast } = useToast();

  const classifyImage = async (
    image: File | string
  ): Promise<Classification> => {
    // Simulate network delay and processing time
    await new Promise((resolve) => setTimeout(resolve, 1500));
    // In a real app, this would use a model like TensorFlow.js
    // For this demo, we'll return a mock result.
    const mockClassifications = [
      { classification: 'Golden Retriever', confidence: 0.95 },
      { classification: 'Siberian Husky', confidence: 0.92 },
      { classification: 'Eiffel Tower', confidence: 0.98 },
      { classification: 'Monarch Butterfly', confidence: 0.96 },
      { classification: 'Pizza', confidence: 0.89 },
      { classification: 'Laptop', confidence: 0.99 },
    ];
    return mockClassifications[
      Math.floor(Math.random() * mockClassifications.length)
    ];
  };

  const handleImageSelect = async (image: File | string) => {
    setIsLoading(true);
    setClassificationResult(null);
    setEnhancedDetails(null);

    if (typeof image === 'string') {
      setImagePreview(image);
    } else {
      setImagePreview(URL.createObjectURL(image));
    }

    try {
      const result = await classifyImage(image);
      setClassificationResult(result);
    } catch (error) {
      toast({
        title: 'Classification Failed',
        description: 'Could not classify the image. Please try another one.',
        variant: 'destructive',
      });
      setImagePreview(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEnhance = async () => {
    if (!classificationResult) return;
    setIsEnhancing(true);

    try {
      const result = await getEnhancedDetailsAction(
        classificationResult.classification
      );
      if (result.error) {
        toast({
          title: 'Enhancement Failed',
          description: result.error,
          variant: 'destructive',
        });
        setEnhancedDetails(null);
      } else if (result.enhancedDetails) {
        setEnhancedDetails(result.enhancedDetails);
      }
    } catch (error) {
      toast({
        title: 'Enhancement Failed',
        description: 'An unexpected error occurred.',
        variant: 'destructive',
      });
      setEnhancedDetails(null);
    } finally {
      setIsEnhancing(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b shrink-0">
        <div className="flex items-center gap-3">
          <Bot className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight">
            AI Image Classifier
          </h1>
        </div>
      </header>
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="grid gap-8 lg:grid-cols-2 max-w-7xl mx-auto">
          <div className="space-y-8">
            <ImageUploader
              onImageSelect={handleImageSelect}
              isLoading={isLoading}
            />
            <Card>
              <CardContent className="p-2">
                <div className="aspect-video w-full flex items-center justify-center bg-muted/30 rounded-lg overflow-hidden border border-dashed">
                  {isLoading ? (
                    <Skeleton className="w-full h-full" />
                  ) : imagePreview ? (
                    <NextImage
                      src={imagePreview}
                      alt="Uploaded preview"
                      width={600}
                      height={400}
                      className="object-contain w-full h-full"
                      data-ai-hint="uploaded image"
                      onError={() => {
                        toast({
                          title: 'Error loading image URL',
                          description:
                            'Please check the URL and try again.',
                          variant: 'destructive',
                        });
                        setImagePreview(null);
                      }}
                    />
                  ) : (
                    <div className="text-center text-muted-foreground p-8">
                      <ImageIcon className="mx-auto h-12 w-12" />
                      <p className="mt-4 font-medium">
                        Your image will be displayed here
                      </p>
                      <p className="text-sm mt-1">
                        Upload a file or provide a URL to get started.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex items-start">
            {isLoading ? (
              <div className="w-full space-y-4">
                <Skeleton className="h-48 w-full rounded-lg" />
                <Skeleton className="h-12 w-full rounded-lg" />
              </div>
            ) : classificationResult ? (
              <ClassificationResult
                classification={classificationResult.classification}
                confidence={classificationResult.confidence}
                enhancedDetails={enhancedDetails}
                isEnhancing={isEnhancing}
                onEnhance={handleEnhance}
              />
            ) : (
              <Card className="w-full flex flex-col items-center justify-center min-h-[400px] text-center bg-muted/30 border-dashed">
                <CardContent className="p-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <Bot className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">
                    Awaiting Image
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Upload an image to see the AI classification results.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
