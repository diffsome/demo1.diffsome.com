import { useState } from "react";
import { useCreateReview } from "@/core/hooks/useProductReviews";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, Loader2 } from "lucide-react";
import { useToast } from "@/core/hooks/use-toast";

interface ReviewFormProps {
  productSlug: string;
  productName: string;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const RatingInput = ({
  value,
  onChange,
}: {
  value: number;
  onChange: (rating: number) => void;
}) => {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHoverRating(star)}
          onMouseLeave={() => setHoverRating(0)}
          className="p-1 transition-transform hover:scale-110"
        >
          <Star
            className={`w-8 h-8 ${
              star <= (hoverRating || value)
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-300"
            }`}
          />
        </button>
      ))}
      <span className="ml-2 text-lg font-medium self-center">
        {value > 0 ? `${value} star${value > 1 ? 's' : ''}` : "Select rating"}
      </span>
    </div>
  );
};

export const ReviewForm = ({
  productSlug,
  productName,
  onSuccess,
  onCancel,
}: ReviewFormProps) => {
  const { toast } = useToast();
  const createReview = useCreateReview(productSlug);

  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (rating === 0) {
      toast({
        variant: "destructive",
        title: "Please select a rating",
        description: "Choose between 1 and 5 stars.",
      });
      return;
    }

    if (!content.trim()) {
      toast({
        variant: "destructive",
        title: "Please enter review content",
        description: "Share your honest opinion about this product.",
      });
      return;
    }

    try {
      await createReview.mutateAsync({
        rating,
        title: title.trim() || undefined,
        content: content.trim(),
      });

      toast({
        title: "Review submitted",
        description: "Thank you for your feedback!",
      });

      // Reset form
      setRating(0);
      setTitle("");
      setContent("");

      onSuccess?.();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Failed to submit review",
        description: error.message || "Please try again later.",
      });
    }
  };

  return (
    <Card className="border-primary/20">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Write a Review</CardTitle>
        <p className="text-sm text-muted-foreground">
          Share your honest review of {productName}.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Rating */}
          <div>
            <Label className="mb-2 block">Rating *</Label>
            <RatingInput value={rating} onChange={setRating} />
          </div>

          {/* Title */}
          <div>
            <Label htmlFor="review-title">Title (Optional)</Label>
            <Input
              id="review-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter review title"
              maxLength={100}
              className="mt-1"
            />
          </div>

          {/* Content */}
          <div>
            <Label htmlFor="review-content">Content *</Label>
            <Textarea
              id="review-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share your honest opinion about this product."
              rows={4}
              maxLength={2000}
              className="mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {content.length}/2000 characters
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-2">
            <Button
              type="submit"
              disabled={createReview.isPending}
              className="flex-1"
            >
              {createReview.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Review"
              )}
            </Button>
            {onCancel && (
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={createReview.isPending}
              >
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
